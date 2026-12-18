// Arena Strike - Backend Abstraction Module (v1.3.0)
// Single central place for Account, Friends, and Room Directory operations.
// Works completely locally (localStorage + PeerDirectory P2P) with zero paid servers,
// and exposes a clear API_URL / transport hook so a custom server can be plugged in later.
(function (globalScope) {
  'use strict';

  const BACKEND_STORAGE_KEY = 'arena_strike_backend_v1';

  // Optional custom HTTP backend URL (leave empty to stay 100% client-side / PeerJS P2P)
  const BACKEND_CONFIG = {
    apiUrl: ''
  };

  let peerTransport = null;

  function readStore() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(BACKEND_STORAGE_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          users: parsed.users && typeof parsed.users === 'object' ? parsed.users : {},
          session: parsed.session && typeof parsed.session === 'object' ? parsed.session : null,
          friends: Array.isArray(parsed.friends) ? parsed.friends : [],
          rooms: Array.isArray(parsed.rooms) ? parsed.rooms : [],
          invites: Array.isArray(parsed.invites) ? parsed.invites : []
        };
      }
    } catch (_) {}
    return { users: {}, session: null, friends: [], rooms: [], invites: [] };
  }

  function writeStore(store) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(BACKEND_STORAGE_KEY, JSON.stringify(store));
      }
    } catch (_) {}
  }

  function normalizeId(raw) {
    return String(raw || '').trim().toLowerCase();
  }

  function hashLocalSecret(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'h_' + (h >>> 0).toString(16);
  }

  function makeFriendCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'AS-';
    for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  async function signUp(opts = {}) {
    const emailOrId = normalizeId(opts.emailOrId || opts.email || opts.id);
    const password = String(opts.password || '');
    const nickname = String(opts.nickname || 'Player').trim().slice(0, 12) || 'Player';
    if (!emailOrId || password.length < 4) {
      return { ok: false, error: 'invalid_credentials' };
    }
    const store = readStore();
    if (store.users[emailOrId]) {
      return { ok: false, error: 'account_exists' };
    }
    const user = {
      id: emailOrId,
      nickname,
      friendCode: makeFriendCode(),
      passHash: hashLocalSecret(password),
      createdAt: Date.now()
    };
    store.users[emailOrId] = user;
    store.session = {
      id: user.id,
      nickname: user.nickname,
      friendCode: user.friendCode,
      signedInAt: Date.now()
    };
    writeStore(store);
    return { ok: true, user: { ...store.session } };
  }

  async function signIn(opts = {}) {
    const emailOrId = normalizeId(opts.emailOrId || opts.email || opts.id);
    const password = String(opts.password || '');
    if (!emailOrId || !password) {
      return { ok: false, error: 'invalid_credentials' };
    }
    const store = readStore();
    const user = store.users[emailOrId];
    if (!user || user.passHash !== hashLocalSecret(password)) {
      return { ok: false, error: 'invalid_credentials' };
    }
    store.session = {
      id: user.id,
      nickname: user.nickname,
      friendCode: user.friendCode,
      signedInAt: Date.now()
    };
    writeStore(store);
    return { ok: true, user: { ...store.session } };
  }

  async function signOut() {
    const store = readStore();
    store.session = null;
    writeStore(store);
    return { ok: true };
  }

  async function resetPassword(opts = {}) {
    const emailOrId = normalizeId(opts.emailOrId || opts.email || opts.id);
    const newPassword = String(opts.newPassword || '');
    if (!emailOrId) return { ok: false, error: 'not_found' };
    const store = readStore();
    const user = store.users[emailOrId];
    if (!user) return { ok: false, error: 'not_found' };
    if (newPassword.length >= 4) {
      user.passHash = hashLocalSecret(newPassword);
      user.resetAt = Date.now();
      writeStore(store);
      return { ok: true, updated: true };
    }
    user.resetRequestedAt = Date.now();
    writeStore(store);
    return { ok: true, tokenSent: true };
  }

  function getSession() {
    return readStore().session;
  }

  async function addFriend(opts = {}) {
    const rawCode = typeof opts === 'string' ? opts : (opts.codeOrId || opts.id || opts.code);
    const clean = String(rawCode || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (!clean) return { ok: false, error: 'invalid_friend_code' };
    const name = String((typeof opts === 'object' && opts.name) || clean).trim().slice(0, 16) || clean;
    const store = readStore();
    const exists = store.friends.find((f) => f.id === clean);
    if (exists) return { ok: true, friend: exists, duplicate: true };
    const friend = {
      id: clean,
      name,
      addedAt: Date.now(),
      status: 'offline'
    };
    store.friends.push(friend);
    writeStore(store);
    return { ok: true, friend };
  }

  async function listFriends() {
    const store = readStore();
    return store.friends.slice();
  }

  async function inviteFriend(friendId, payload = {}) {
    const clean = String(friendId || '').trim().toUpperCase();
    if (!clean) return { ok: false, error: 'invalid_friend_code' };
    const store = readStore();
    const invite = {
      friendId: clean,
      kind: payload.kind === 'room' ? 'room' : 'party',
      code: String(payload.code || '').toUpperCase(),
      url: String(payload.url || ''),
      sentAt: Date.now()
    };
    store.invites = [invite, ...store.invites.slice(0, 19)];
    writeStore(store);
    if (peerTransport && typeof peerTransport.sendInvite === 'function') {
      try { await peerTransport.sendInvite(invite); } catch (_) {}
    }
    return { ok: true, invite };
  }

  function setRoomTransport(transport) {
    peerTransport = transport || null;
  }

  async function listRooms() {
    if (peerTransport && typeof peerTransport.listRooms === 'function') {
      try {
        const rooms = await peerTransport.listRooms();
        if (Array.isArray(rooms)) {
          const store = readStore();
          store.rooms = rooms.slice(0, 50);
          writeStore(store);
          return rooms;
        }
      } catch (_) {}
    }
    const now = Date.now();
    const store = readStore();
    const fresh = store.rooms.filter((r) => r && (!r.expiresAt || r.expiresAt > now));
    return fresh;
  }

  async function createRoom(roomOpts = {}) {
    const room = {
      code: String(roomOpts.code || '').trim().toUpperCase(),
      name: String(roomOpts.name || 'Arena Strike Room').slice(0, 22),
      mode: roomOpts.mode === 'sniper_shooter' ? 'sniper_shooter' : 'arena_strike',
      ruleset: roomOpts.ruleset === 'pro' ? 'pro' : 'normal',
      oneShot: Boolean(roomOpts.oneShot),
      mapId: String(roomOpts.mapId || 'yard'),
      maxPlayers: Math.min(10, Math.max(2, Number(roomOpts.maxPlayers) || 10)),
      playerCount: Math.min(10, Math.max(1, Number(roomOpts.playerCount) || 1)),
      isPublic: Boolean(roomOpts.isPublic),
      isPrivate: Boolean(roomOpts.isPrivate ?? (roomOpts.isPublic === false)),
      hostPeerId: String(roomOpts.hostPeerId || ''),
      createdAt: Date.now(),
      expiresAt: Date.now() + 30000
    };

    if (peerTransport && typeof peerTransport.createRoom === 'function') {
      const res = await peerTransport.createRoom(room);
      if (res && res.code) room.code = res.code;
      if (res && res.hostId) room.hostPeerId = res.hostId;
      if (res && res.roomConfig) Object.assign(room, res.roomConfig);
      return { ok: true, room, transportResult: res };
    }

    const store = readStore();
    if (!room.code) room.code = makeFriendCode().replace('AS-', '');
    store.rooms = [room, ...store.rooms.filter((r) => r.code !== room.code)].slice(0, 50);
    writeStore(store);
    return { ok: true, room };
  }

  const api = {
    config: BACKEND_CONFIG,
    signUp,
    signIn,
    signOut,
    resetPassword,
    getSession,
    addFriend,
    listFriends,
    inviteFriend,
    listRooms,
    createRoom,
    setRoomTransport
  };

  globalScope.ArenaBackend = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
