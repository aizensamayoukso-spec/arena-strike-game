// Arena Strike - Single-File Game Bundle (Phases 0-6)
(function () {
  "use strict";

// ===== src/data/weapons.js =====
// Single source of truth for all Arena Strike weapons, armor, and economy.
// All weapon names, models, and stats are original.

const ECONOMY = {
  START_MONEY: 900,
  WIN_REWARD: 2400,
  LOSS_REWARD: 1600,
  LOSS_STREAK_STEP: 300,
  LOSS_STREAK_MAX: 900,
  KILL_REWARD: 150,
  SNIPER_KILL_BONUS: 100,
  SHOTGUN_KILL_BONUS: 200,
  MONEY_CAP: 9000
};

const ARMOR = {
  light: { id: 'light', nameKey: 'armor_light', price: 400, amount: 25, absorb: 0.6 },
  heavy: { id: 'heavy', nameKey: 'armor_heavy', price: 900, amount: 50, absorb: 0.6 }
};

const WEAPON_CATEGORIES = [
  'sidearm', 'smg', 'shotgun', 'rifle', 'sniper', 'mg', 'melee'
];

const WEAPONS = {
  pop: {
    id: 'pop', name: 'Pop', category: 'sidearm', slot: 2,
    price: 0, fireMode: 'semi', magSize: 12, reserve: 48,
    damage: { head: 90, body: 26, leg: 21 },
    fireInterval: 0.20, reloadTime: 1.6, moveSpeedMult: 1.0,
    penetration: 0.5, scopeZooms: [1.0], killBonus: 0,
    spread: { still: 0, walk: 0.35, run: 3.5, air: 6.5 },
    recoil: { pitch: 1.4, yaw: 0.3, recovery: 8 },
    falloff: { start: 22, end: 50, minMult: 0.65 },
    silhouette: 'pistol_compact'
  },
  blink: {
    id: 'blink', name: 'Blink', category: 'sidearm', slot: 2,
    price: 400, fireMode: 'semi', magSize: 15, reserve: 60,
    damage: { head: 80, body: 22, leg: 18 },
    fireInterval: 0.13, reloadTime: 1.5, moveSpeedMult: 1.0,
    penetration: 0.5, scopeZooms: [1.0], killBonus: 0,
    spread: { still: 0, walk: 0.35, run: 3.2, air: 6.0 },
    recoil: { pitch: 1.1, yaw: 0.35, recovery: 9 },
    falloff: { start: 20, end: 45, minMult: 0.6 },
    silhouette: 'pistol_sleek'
  },
  hornet: {
    id: 'hornet', name: 'Hornet', category: 'sidearm', slot: 2,
    price: 500, fireMode: 'burst3', magSize: 18, reserve: 54,
    damage: { head: 70, body: 20, leg: 16 },
    fireInterval: 0.36, burstGap: 0.06, reloadTime: 1.7, moveSpeedMult: 1.0,
    penetration: 0.5, scopeZooms: [1.0], killBonus: 0,
    spread: { still: 0.1, walk: 0.45, run: 4.0, air: 7.0 },
    recoil: { pitch: 1.2, yaw: 0.45, recovery: 8 },
    falloff: { start: 18, end: 42, minMult: 0.58 },
    silhouette: 'pistol_short'
  },
  thunder: {
    id: 'thunder', name: 'Thunder', category: 'sidearm', slot: 2,
    price: 800, fireMode: 'semi', magSize: 7, reserve: 28,
    damage: { head: 190, body: 70, leg: 55 },
    fireInterval: 0.46, reloadTime: 2.0, moveSpeedMult: 0.96,
    penetration: 0.5, scopeZooms: [1.0], killBonus: 0,
    spread: { still: 0, walk: 0.5, run: 5.0, air: 8.5 },
    recoil: { pitch: 4.2, yaw: 0.9, recovery: 6 },
    falloff: { start: 30, end: 65, minMult: 0.72 },
    silhouette: 'pistol_heavy'
  },
  zip: {
    id: 'zip', name: 'Zip', category: 'smg', slot: 1,
    price: 900, fireMode: 'auto', magSize: 30, reserve: 90,
    damage: { head: 70, body: 22, leg: 18 },
    fireInterval: 0.08, reloadTime: 2.0, moveSpeedMult: 0.98,
    penetration: 0.5, scopeZooms: [1.0], killBonus: 0,
    spread: { still: 0.25, walk: 0.5, run: 6.0, air: 7.5 },
    recoil: { pitch: 0.85, yaw: 0.55, recovery: 9 },
    falloff: { start: 16, end: 38, minMult: 0.52 },
    silhouette: 'smg_compact'
  },
  buzz: {
    id: 'buzz', name: 'Buzz', category: 'smg', slot: 1,
    price: 1500, fireMode: 'auto', magSize: 35, reserve: 105,
    damage: { head: 75, body: 24, leg: 19 },
    fireInterval: 0.075, reloadTime: 2.1, moveSpeedMult: 0.97,
    penetration: 0.5, scopeZooms: [1.0], killBonus: 0,
    spread: { still: 0.2, walk: 0.45, run: 5.8, air: 7.2 },
    recoil: { pitch: 0.95, yaw: 0.6, recovery: 8.5 },
    falloff: { start: 18, end: 42, minMult: 0.56 },
    silhouette: 'smg_tactical'
  },
  boom: {
    id: 'boom', name: 'Boom', category: 'shotgun', slot: 1,
    price: 850, fireMode: 'pump', magSize: 6, reserve: 24,
    pellets: 7,
    damage: { head: 22, body: 15, leg: 12 }, // ~105 body close (7x15)
    fireInterval: 0.85, reloadTime: 2.4, moveSpeedMult: 0.95,
    penetration: 0.5, scopeZooms: [1.0], killBonus: 200,
    spread: { still: 2.4, walk: 2.6, run: 3.5, air: 4.5 },
    recoil: { pitch: 4.5, yaw: 1.1, recovery: 6 },
    falloff: { start: 7, end: 18, minMult: 0.2 },
    silhouette: 'shotgun_pump'
  },
  pump: {
    id: 'pump', name: 'Pump', category: 'shotgun', slot: 1,
    price: 1750, fireMode: 'auto', magSize: 8, reserve: 32,
    pellets: 6,
    damage: { head: 22, body: 15, leg: 12 }, // ~90 body close (6x15)
    fireInterval: 0.34, reloadTime: 2.5, moveSpeedMult: 0.93,
    penetration: 0.5, scopeZooms: [1.0], killBonus: 200,
    spread: { still: 2.8, walk: 3.0, run: 4.0, air: 5.0 },
    recoil: { pitch: 3.1, yaw: 0.9, recovery: 6.5 },
    falloff: { start: 8, end: 20, minMult: 0.22 },
    silhouette: 'shotgun_drum'
  },
  oak: {
    id: 'oak', name: 'Oak', category: 'rifle', slot: 1,
    price: 1800, fireMode: 'burst3', magSize: 30, reserve: 90,
    damage: { head: 120, body: 30, leg: 24 },
    fireInterval: 0.38, burstGap: 0.065, reloadTime: 2.2, moveSpeedMult: 0.91,
    penetration: 0.5, scopeZooms: [1.0, 1.35], killBonus: 0,
    spread: { still: 0, walk: 0.4, run: 4.0, air: 7.0 },
    recoil: { pitch: 1.35, yaw: 0.5, recovery: 8 },
    falloff: { start: 32, end: 70, minMult: 0.78 },
    silhouette: 'rifle_burst'
  },
  kestrel: {
    id: 'kestrel', name: 'Kestrel', category: 'rifle', slot: 1,
    price: 2100, fireMode: 'auto', magSize: 25, reserve: 75,
    damage: { head: 145, body: 38, leg: 30 },
    fireInterval: 0.105, reloadTime: 2.3, moveSpeedMult: 0.90,
    penetration: 0.5, scopeZooms: [1.0, 1.25], killBonus: 0,
    spread: { still: 0, walk: 0.4, run: 4.0, air: 7.0 },
    recoil: { pitch: 1.75, yaw: 0.7, recovery: 7.5 },
    falloff: { start: 35, end: 75, minMult: 0.8 },
    silhouette: 'rifle_heavy'
  },
  falcon: {
    id: 'falcon', name: 'Falcon', category: 'rifle', slot: 1,
    price: 2800, fireMode: 'auto', magSize: 30, reserve: 90,
    damage: { head: 140, body: 35, leg: 28 },
    fireInterval: 0.095, reloadTime: 2.2, moveSpeedMult: 0.91,
    penetration: 0.5, scopeZooms: [1.0, 1.4], killBonus: 0,
    spread: { still: 0, walk: 0.4, run: 4.0, air: 7.0 },
    recoil: { pitch: 1.3, yaw: 0.45, recovery: 8.5 },
    falloff: { start: 45, end: 90, minMult: 0.88 },
    silhouette: 'rifle_precision'
  },
  longeye: {
    id: 'longeye', name: 'Longeye', category: 'sniper', slot: 1,
    price: 1000, fireMode: 'bolt', magSize: 5, reserve: 20,
    damage: { head: 190, body: 95, leg: 75 },
    fireInterval: 1.3, reloadTime: 2.5, moveSpeedMult: 0.88,
    penetration: 0.5, scopeZooms: [1.0, 2.5, 4.5], killBonus: 100,
    spread: { still: 0, walk: 0.4, run: 8.0, air: 12.0 },
    recoil: { pitch: 5.0, yaw: 0.6, recovery: 5 },
    falloff: { start: 70, end: 130, minMult: 0.92 },
    silhouette: 'sniper_light'
  },
  skyline: {
    id: 'skyline', name: 'Skyline', category: 'sniper', slot: 1,
    price: 4300, fireMode: 'bolt', magSize: 5, reserve: 15,
    damage: { head: 250, body: 140, leg: 100 },
    fireInterval: 1.8, reloadTime: 2.9, moveSpeedMult: 0.80,
    penetration: 0.5, scopeZooms: [1.0, 2.5, 5.0], killBonus: 100,
    spread: { still: 0, walk: 0.4, run: 8.0, air: 12.0 },
    recoil: { pitch: 6.5, yaw: 0.8, recovery: 4.5 },
    falloff: { start: 85, end: 150, minMult: 0.95 },
    silhouette: 'sniper_heavy'
  },
  vanguard_sniper: {
    id: 'vanguard_sniper', name: 'Vanguard SR', category: 'sniper', slot: 1,
    price: 0, modeOnly: 'sniper_shooter', fireMode: 'bolt', magSize: 5, reserve: 999,
    damage: { head: 200, body: 80, leg: 60 },
    fireInterval: 4.0, reloadTime: 2.2, moveSpeedMult: 0.90,
    penetration: 0.5, scopeZooms: [1.0, 2.5, 5.0], killBonus: 0,
    spread: { still: 0, walk: 0.4, run: 8.0, air: 12.0 },
    recoil: { pitch: 5.2, yaw: 0.5, recovery: 5 },
    falloff: { start: 90, end: 160, minMult: 1.0 },
    silhouette: 'sniper_light'
  },
  rumble: {
    id: 'rumble', name: 'Rumble', category: 'mg', slot: 1,
    price: 2800, fireMode: 'auto', magSize: 60, reserve: 120,
    damage: { head: 120, body: 32, leg: 26 },
    fireInterval: 0.09, reloadTime: 3.3, moveSpeedMult: 0.82,
    penetration: 0.5, scopeZooms: [1.0, 1.2], killBonus: 0,
    spread: { still: 0.3, walk: 0.8, run: 5.2, air: 8.5 },
    recoil: { pitch: 1.4, yaw: 0.85, recovery: 6.5 },
    falloff: { start: 30, end: 70, minMult: 0.72 },
    silhouette: 'mg_box'
  },
  tank: {
    id: 'tank', name: 'Tank', category: 'mg', slot: 1,
    price: 3700, fireMode: 'auto', magSize: 100, reserve: 200,
    damage: { head: 125, body: 36, leg: 28 },
    fireInterval: 0.085, reloadTime: 3.8, moveSpeedMult: 0.76,
    penetration: 0.5, scopeZooms: [1.0, 1.2], killBonus: 0,
    spread: { still: 0.25, walk: 0.8, run: 5.5, air: 9.0 },
    recoil: { pitch: 1.35, yaw: 0.8, recovery: 6.5 },
    falloff: { start: 35, end: 78, minMult: 0.76 },
    silhouette: 'mg_heavy'
  },
  trusty_blade: {
    id: 'trusty_blade', name: 'Trusty Blade', category: 'melee', slot: 3,
    price: 0, fireMode: 'melee', magSize: 0, reserve: 0,
    damage: { head: 100, body: 55, leg: 45 },
    fireInterval: 0.55, reloadTime: 0, moveSpeedMult: 1.05,
    penetration: 0, scopeZooms: [1.0], killBonus: 0,
    spread: { still: 0, walk: 0, run: 0, air: 0 },
    recoil: { pitch: 0, yaw: 0, recovery: 10 },
    falloff: { start: 2.2, end: 2.4, minMult: 0 },
    silhouette: 'knife'
  }
};

function getShopWeapons() {
  return Object.values(WEAPONS).filter((w) => !w.modeOnly && w.slot !== 3);
}

// ===== src/data/maps.js =====
// Metadata and lightweight visual palettes for all 6 original maps.

const MAP_BUDGET = {
  maxVisibleTris: 15000,
  maxDrawCalls: 60,
  atlasSize: 512
};

const MAPS = {
  yard: {
    id: 'yard',
    nameKey: 'map_yard',
    style: 'three_lane',
    size: { x: 64, z: 48 },
    supportsSeed: false,
    day: { sky: '#6db3f2', ground: '#8b9b74', wall: '#c7b8a1', thin: '#a07855', accent: '#d97706' },
    night: { sky: '#0c152b', ground: '#2a333f', wall: '#475569', thin: '#5b4636', accent: '#f59e0b' }
  },
  maze: {
    id: 'maze',
    nameKey: 'map_maze',
    style: 'seeded_grid',
    size: { x: 54, z: 54 },
    wallHeight: 3.0,
    supportsSeed: true,
    day: { sky: '#7ec8e3', ground: '#64748b', wall: '#cbd5e1', thin: '#94a3b8', accent: '#0284c7' },
    night: { sky: '#080e1d', ground: '#1e293b', wall: '#334155', thin: '#475569', accent: '#38bdf8' }
  },
  open_field: {
    id: 'open_field',
    nameKey: 'map_open_field',
    style: 'open_ramps',
    size: { x: 84, z: 68 },
    supportsSeed: false,
    day: { sky: '#87ceeb', ground: '#789c59', wall: '#6b7280', thin: '#9ca3af', accent: '#eab308' },
    night: { sky: '#0a1124', ground: '#243326', wall: '#374151', thin: '#4b5563', accent: '#facc15' }
  },
  warehouse: {
    id: 'warehouse',
    nameKey: 'map_warehouse',
    style: 'crates_catwalks',
    size: { x: 60, z: 46 },
    supportsSeed: false,
    day: { sky: '#94a3b8', ground: '#52525b', wall: '#71717a', thin: '#b45309', accent: '#f97316' },
    night: { sky: '#090d16', ground: '#27272a', wall: '#3f3f46', thin: '#78350f', accent: '#fb923c' }
  },
  rooftops: {
    id: 'rooftops',
    nameKey: 'map_rooftops',
    style: 'platforms_ramps',
    size: { x: 62, z: 50 },
    supportsSeed: false,
    day: { sky: '#60a5fa', ground: '#94a3b8', wall: '#475569', thin: '#cbd5e1', accent: '#ef4444' },
    night: { sky: '#050814', ground: '#1e293b', wall: '#334155', thin: '#475569', accent: '#f43f5e' }
  },
  canyon: {
    id: 'canyon',
    nameKey: 'map_canyon',
    style: 'long_lanes_rock',
    size: { x: 76, z: 52 },
    supportsSeed: false,
    day: { sky: '#f59e0b', ground: '#b4693e', wall: '#8c4a27', thin: '#a86f4c', accent: '#fde047' },
    night: { sky: '#111024', ground: '#3b241a', wall: '#4f2f21', thin: '#6b4431', accent: '#fbbf24' }
  }
};

function getMapList() {
  return Object.values(MAPS);
}

// ===== src/data/ranks.js =====
// Original Arena Strike rank tiers, placement math, and SVG badge helper.

const PLACEMENT_MATCHES = 3;

const RANK_TIERS = [
  { id: 'stone',    nameKey: 'rank_stone',    color: '#78716c', divisions: 3, minRating: 0 },
  { id: 'copper',   nameKey: 'rank_copper',   color: '#c27849', divisions: 3, minRating: 300 },
  { id: 'silver',   nameKey: 'rank_silver',   color: '#cbd5e1', divisions: 3, minRating: 600 },
  { id: 'gold',     nameKey: 'rank_gold',     color: '#facc15', divisions: 3, minRating: 900 },
  { id: 'crystal',  nameKey: 'rank_crystal',  color: '#38bdf8', divisions: 3, minRating: 1200 },
  { id: 'sapphire', nameKey: 'rank_sapphire', color: '#3b82f6', divisions: 3, minRating: 1500 },
  { id: 'mythic',   nameKey: 'rank_mythic',   color: '#c084fc', divisions: 3, minRating: 1800 },
  { id: 'legend',   nameKey: 'rank_legend',   color: '#f97316', divisions: 3, minRating: 2100 },
  { id: 'apex',     nameKey: 'rank_apex',     color: '#f43f5e', divisions: 1, minRating: 2400 }
];

const ROMAN = ['I', 'II', 'III'];

function getRankInfo(rankState) {
  if (!rankState || rankState.placementsPlayed < PLACEMENT_MATCHES) {
    const done = rankState ? rankState.placementsPlayed : 0;
    return {
      tier: RANK_TIERS[0],
      division: '',
      shortCode: `${done}/${PLACEMENT_MATCHES}`,
      unplaced: true,
      progress: done / PLACEMENT_MATCHES,
      rating: rankState ? rankState.rating : 450
    };
  }
  const rating = Math.max(0, rankState.rating || 0);
  let tier = RANK_TIERS[0];
  for (let i = 0; i < RANK_TIERS.length; i++) {
    if (rating >= RANK_TIERS[i].minRating) tier = RANK_TIERS[i];
  }
  if (tier.divisions === 1) {
    return {
      tier,
      division: '',
      shortCode: 'APX',
      unplaced: false,
      progress: 1,
      rating
    };
  }
  const offset = Math.max(0, rating - tier.minRating);
  const divIdx = Math.min(2, Math.floor((offset / 300) * 3));
  const divStart = tier.minRating + divIdx * 100;
  return {
    tier,
    division: ROMAN[divIdx],
    shortCode: `${tier.id.slice(0, 2).toUpperCase()}${divIdx + 1}`,
    unplaced: false,
    progress: Math.min(1, Math.max(0, (rating - divStart) / 100)),
    rating
  };
}

function applyMatchRating(rankState, won, kills = 0) {
  const beforeInfo = getRankInfo(rankState);
  const next = {
    rating: rankState.rating || 450,
    placementsPlayed: (rankState.placementsPlayed || 0) + 1
  };
  const killBonus = Math.min(6, Math.floor(kills / 3));
  const delta = won
    ? 20 + Math.floor(Math.random() * 11) + killBonus
    : -(15 + Math.floor(Math.random() * 11)) + Math.floor(killBonus / 2);
  next.rating = Math.max(0, next.rating + delta);
  const afterInfo = getRankInfo(next);
  const rankedUp = !afterInfo.unplaced && (
    beforeInfo.unplaced ||
    afterInfo.tier.minRating > beforeInfo.tier.minRating ||
    (afterInfo.tier.id === beforeInfo.tier.id && afterInfo.division !== beforeInfo.division && delta > 0)
  );
  return { next, delta, beforeInfo, afterInfo, rankedUp };
}

function renderRankBadgeSvg(rankInfo, size = 32) {
  const col = rankInfo.tier.color;
  return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true">
    <polygon points="18,2 33,10 30,28 18,34 6,28 3,10" fill="${col}" stroke="#0f172a" stroke-width="2"/>
    <text x="18" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0b1020">${rankInfo.shortCode}</text>
  </svg>`;
}

// ===== src/data/skins.js =====
// Original weapon skins, weapon accessories, and character customization catalogs.
// Everything cosmetic is free and auto-saved.

const SKIN_PRESETS = [
  { id: 'default_black', name: 'Matte Black', base: '#111114', accent: '#3f3f46', pattern: 'solid', finish: 'matte', effect: 'none', rarity: '#94a3b8' },
  { id: 'candy_pop', name: 'Candy Pop', base: '#ec4899', accent: '#38bdf8', pattern: 'stripes', finish: 'glossy', effect: 'none', rarity: '#f472b6' },
  { id: 'neon_grid', name: 'Neon Grid', base: '#0f172a', accent: '#22d3ee', pattern: 'grid', finish: 'glossy', effect: 'pulse', rarity: '#22d3ee' },
  { id: 'ice_crystal', name: 'Ice Crystal', base: '#bae6fd', accent: '#ffffff', pattern: 'shards', finish: 'glossy', effect: 'shimmer', rarity: '#38bdf8' },
  { id: 'lava_flow', name: 'Lava Flow', base: '#1c1917', accent: '#f97316', pattern: 'cracks', finish: 'matte', effect: 'lava', rarity: '#fb923c' },
  { id: 'sakura_petals', name: 'Sakura Petals', base: '#fbcfe8', accent: '#be185d', pattern: 'petals', finish: 'matte', effect: 'none', rarity: '#f9a8d4' },
  { id: 'galaxy', name: 'Galaxy', base: '#1e1b4b', accent: '#a855f7', pattern: 'stars', finish: 'glossy', effect: 'shimmer', rarity: '#c084fc' },
  { id: 'golden_royale', name: 'Golden Royale', base: '#ca8a04', accent: '#fef08a', pattern: 'trim', finish: 'metallic', effect: 'shimmer', rarity: '#facc15' },
  { id: 'forest_camo', name: 'Forest Camo', base: '#365314', accent: '#65a30d', pattern: 'camo', finish: 'matte', effect: 'none', rarity: '#84cc16' },
  { id: 'ocean_wave', name: 'Ocean Wave', base: '#0369a1', accent: '#67e8f9', pattern: 'waves', finish: 'glossy', effect: 'none', rarity: '#38bdf8' },
  { id: 'pixel_block', name: 'Pixel Block', base: '#334155', accent: '#22c55e', pattern: 'pixel', finish: 'matte', effect: 'none', rarity: '#4ade80' },
  { id: 'glitch', name: 'Glitch', base: '#18181b', accent: '#f43f5e', pattern: 'glitch', finish: 'metallic', effect: 'glitch', rarity: '#fb7185' },
  { id: 'steampunk_brass', name: 'Steampunk Brass', base: '#78350f', accent: '#d97706', pattern: 'rivets', finish: 'metallic', effect: 'none', rarity: '#f59e0b' }
];

const ACCESSORY_OPTIONS = {
  sight: ['iron', 'reflex', 'holo', 'tactical'],
  barrel: ['standard', 'short', 'long', 'suppressor', 'compensator'],
  magazine: ['standard', 'extended', 'drum_look'],
  grip: ['none', 'angled', 'vertical'],
  charm: ['none', 'star', 'heart', 'duck', 'cube', 'planet'],
  sticker: ['none', 'bolt', 'flame', 'star', 'target']
};

const CHARACTER_OPTIONS = {
  bodies: ['boy', 'girl'],
  skinTones: ['#f4d1b8', '#e5b899', '#d8a47f', '#b57c56', '#8b5a3c', '#5c3a24'],
  faces: [0, 1, 2, 3],
  hairStyles: [0, 1, 2, 3, 4, 5, 6, 7],
  hairColors: ['#111827', '#451a03', '#b45309', '#facc15', '#dc2626', '#cbd5e1', '#38bdf8', '#a855f7'],
  outfits: ['hoodie', 'jacket', 'tracksuit', 'army_uniform', 'tactical_vest', 'suit'],
  outfitColors: ['#334155', '#1e293b', '#365314', '#7c2d12', '#1d4ed8', '#6d28d9', '#be123c', '#0f766e'],
  headwear: ['none', 'cap', 'army_cap', 'beanie', 'helmet'],
  glasses: ['none', 'visor', 'round', 'tactical'],
  mask: ['none', 'half', 'balaclava', 'bandana'],
  shoes: ['#111827', '#475569', '#991b1b', '#f8fafc', '#ca8a04'],
  backpack: ['none', 'compact', 'tactical', 'jetpack_look'],
  auras: ['none', 'fire', 'ice', 'lightning', 'rainbow', 'stars']
};

const KILL_MARKER_SHAPES = [
  'star_burst', 'skull', 'crosshair', 'diamond', 'crown',
  'bolt', 'flame', 'snowflake', 'heart', 'ring'
];

const KILL_MARKER_SOUNDS = ['crisp', 'chime', 'synth', 'heavy', 'bell'];

function getWeaponConfig(save, weaponId) {
  const existing = (save.weaponConfigs && save.weaponConfigs[weaponId]) || {};
  return {
    skinId: existing.skinId || 'default_black',
    customBase: existing.customBase || '#111114',
    customAccent: existing.customAccent || '#f59e0b',
    pattern: existing.pattern || 'solid',
    finish: existing.finish || 'matte',
    useCustom: Boolean(existing.useCustom),
    sight: existing.sight || 'iron',
    barrel: existing.barrel || 'standard',
    magazine: existing.magazine || 'standard',
    grip: existing.grip || 'none',
    charm: existing.charm || 'none',
    sticker: existing.sticker || 'none',
    tracerColor: existing.tracerColor || '#fde047',
    muzzleColor: existing.muzzleColor || '#fb923c',
    killCounter: Boolean(existing.killCounter),
    sensMult: existing.sensMult ?? 1.0,
    scopeSensMult: existing.scopeSensMult ?? 1.0,
    crosshairOverride: existing.crosshairOverride || 'default',
    viewModelPos: existing.viewModelPos || 'right'
  };
}

// ===== src/data/translations.js =====
// Complete English (LTR) and Arabic (RTL) dictionary and rotating tips.

const TIPS = [
  { en: 'Reload only when you are behind cover.', ar: 'أعد التلقيم فقط عندما تكون خلف ساتر.' },
  { en: 'Headshots deal the most damage.', ar: 'إصابات الرأس تُلحق أكبر ضرر.' },
  { en: 'In Pro mode, stop for a moment before you shoot.', ar: 'في وضع المحترفين، توقف للحظة قبل إطلاق النار.' },
  { en: 'Jumping and running make you miss in Pro mode.', ar: 'القفز والجري يُفقدانك الدقة في وضع المحترفين.' },
  { en: 'Keep moving, standing still makes you easy to hit.', ar: 'واصل الحركة، الوقوف ثابتًا يجعلك هدفًا سهلًا.' },
  { en: 'Buy armor in the first rounds.', ar: 'اشترِ درعًا في الجولات الأولى.' },
  { en: 'Some shots can go through thin walls.', ar: 'بعض الطلقات تخترق الجدران الرقيقة.' },
  { en: 'Check Stats any time with the small button.', ar: 'تحقق من الإحصائيات في أي وقت عبر الزر الصغير.' },
  { en: 'Try the Maze map for close fights.', ar: 'جرّب خريطة المتاهة للمواجهات القريبة.' },
  { en: 'Invite a friend with a private room code.', ar: 'ادعُ صديقًا باستخدام رمز غرفة خاصة.' },
  { en: 'A streak gives bonus HP for a few seconds.', ar: 'سلسلة القتل تمنحك صحة إضافية لبضع ثوانٍ.' },
  { en: 'Walk (hold) to stay silent and accurate.', ar: 'امشِ ببطء (اضغط مطولًا) لتبقى صامتًا ودقيقًا.' }
];

const STRINGS = {
  en: {
    original_tag: 'ORIGINAL TACTICAL FPS',
    tip_original: 'Tip: this is an original game.',
    rotate_title: 'Rotate to Landscape',
    rotate_desc: 'Arena Strike is played in landscape mode only.',
    load_storage: 'Checking storage...',
    load_audio: 'Preparing audio...',
    load_assets: 'Preparing 3D engine...',
    load_ready: 'Ready!',
    nick_title: 'Choose Your Callsign',
    nick_desc: 'Max 12 characters. Editable anytime in Settings.',
    nick_continue: 'Continue',
    tut_skip: 'Skip',
    tut_next: 'Next',
    tut_done: 'Finish',
    tut_1_t: 'Move & Look',
    tut_1_d: 'Left joystick moves. Drag anywhere on the right half to aim.',
    tut_2_t: 'Fire, Scope & Manual Reload',
    tut_2_d: 'Drag while holding FIRE to track targets. Weapons NEVER auto-reload—tap RELOAD behind cover.',
    tut_3_t: 'Jump & Normal/Pro Rules',
    tut_3_d: 'JUMP is on the right cluster. Normal is forgiving; Pro rewards stopping, silent walk, and headshots.',
    ruleset_title: 'Choose Your Ruleset',
    ruleset_sub: 'Switchable anytime at the top of the Main Menu.',
    normal_name: 'NORMAL',
    normal_desc: 'Accurate while moving & jumping, soft aim assist, higher jump.',
    pro_name: 'PRO',
    pro_desc: 'Stop to shoot accurately, silent walk, high headshot reward, weaker jump, no aim assist.',
    menu_play: 'PLAY',
    menu_character: 'CHARACTER',
    menu_weapons: 'WEAPONS',
    menu_settings: 'SETTINGS',
    menu_stats: 'STATS',
    install_app: 'Install',
    ios_install_hint: 'iPhone: Share > Add to Home Screen',
    preview_label: '3D Operative',
    back: 'Back',
    close: 'Close',
    confirm: 'Confirm',
    cancel: 'Cancel',
    save_auto: 'Auto-saved',
    // Play & Lobby
    play_title: 'Select Mode',
    mode_sniper: 'SNIPER SHOOTER',
    mode_sniper_desc: '10-player Free-For-All, 3 min, 4s bolt cooldown, +50 streak bonus HP.',
    mode_arena: 'ARENA STRIKE',
    mode_arena_desc: '5 vs 5 tactical elimination rounds, buy phase & economy.',
    single_player: 'Single Player (Bots)',
    multiplayer: 'Multiplayer (Online)',
    rank_locked: 'Rank Locked (Offline)',
    difficulty: 'Bot Difficulty',
    diff_easy: 'Easy', diff_normal: 'Normal', diff_hard: 'Hard', diff_expert: 'Expert',
    bot_count: 'Bots',
    map_label: 'Map',
    queue_type: 'Queue',
    q_ranked: 'Ranked (Pro)',
    q_unranked: 'Unranked',
    q_short: 'Short Game (7R)',
    oneshot_toggle: 'ONE SHOT Mode',
    solo_queue: 'Find Match',
    create_room: 'Invite Friend (Private)',
    join_room: 'Join with Code',
    enter_code: '6-char room code',
    start_match: 'Start Match',
    practice_bots: 'Practice (bots)',
    waiting_players: 'No players in the queue yet. Wait for someone, or invite a friend.',
    online_unavail: 'Online unavailable. Check connection or practice offline.',
    retry: 'Retry',
    share_code: 'Share Code',
    lobby_title: 'Match Lobby',
    starting_in: 'Starting in',
    // HUD & Gameplay
    hud_reload_warn: 'Reload!',
    hud_keep_moving: 'Keep moving!',
    hud_buy_phase: 'BUY PHASE',
    hud_fight_phase: 'FIGHT',
    hud_spectating: 'Spectating',
    hud_leave_confirm: 'Leave match?',
    hud_reconnecting: 'Reconnecting...',
    hud_ping_warn: 'High Ping',
    hud_stats_title: 'Match Scoreboard',
    hud_buy_btn: 'BUY',
    buy_last: 'Buy Last Loadout',
    buy_drop: 'Drop Primary',
    cant_afford: 'Cannot afford',
    armor_light: 'Light Vest (+25)',
    armor_heavy: 'Heavy Vest (+50)',
    team_sun: 'Sun',
    team_moon: 'Moon',
    round_win: 'Round Won',
    round_loss: 'Round Lost',
    match_victory: 'VICTORY',
    match_defeat: 'DEFEAT',
    match_draw: 'DRAW',
    play_again: 'Play Again',
    main_menu: 'Menu',
    // Character & Weapons
    char_title: 'Character Creator',
    char_random: 'Random Look',
    weapons_title: 'Weapons Armory',
    tab_skin: 'Skin',
    tab_acc: 'Accessory',
    tab_wset: 'Settings',
    inspect_btn: 'Inspect',
    test_marker: 'Test Marker',
    // Settings
    settings_title: 'Settings',
    settings_nick: 'Nickname',
    settings_theme: 'Theme',
    settings_day: 'Day', settings_night: 'Night',
    settings_bg: 'Menu Background',
    settings_lang: 'Language',
    settings_hud: 'HUD Scale',
    settings_layout: 'Open HUD Layout Editor',
    settings_replay_tut: 'Replay Tutorial',
    settings_delete: 'Delete My Data',
    settings_delete_confirm: 'Erase all saved settings, cosmetics, and ranks?',
    settings_backup: 'Export / Import Save',
    privacy_link: 'Privacy Info: All saves stay on your device; online matches share only your look, skin, and inputs via WebRTC.',
    // Ranks & Maps
    rank_stone: 'Stone', rank_copper: 'Copper', rank_silver: 'Silver',
    rank_gold: 'Gold', rank_crystal: 'Crystal', rank_sapphire: 'Sapphire',
    rank_mythic: 'Mythic', rank_legend: 'Legend', rank_apex: 'Apex',
    map_yard: 'Yard', map_maze: 'Maze', map_open_field: 'Open Field',
    map_warehouse: 'Warehouse', map_rooftops: 'Rooftops', map_canyon: 'Canyon'
  },
  ar: {
    original_tag: 'لعبة تصويب تكتيكية أصلية',
    tip_original: 'نصيحة: هذه لعبة أصلية بالكامل.',
    rotate_title: 'أدِر الجهاز للوضع الأفقي',
    rotate_desc: 'تُلعب أرينا سترايك في الوضع الأفقي فقط.',
    load_storage: 'جاري فحص التخزين...',
    load_audio: 'جاري تجهيز الصوت...',
    load_assets: 'جاري تجهيز المحرك ثلاثي الأبعاد...',
    load_ready: 'جاهز!',
    nick_title: 'اختر اسمك',
    nick_desc: 'بحد أقصى 12 حرفًا. قابل للتعديل في الإعدادات.',
    nick_continue: 'متابعة',
    tut_skip: 'تخطي',
    tut_next: 'التالي',
    tut_done: 'إنهاء',
    tut_1_t: 'الحركة والتصويب',
    tut_1_d: 'عصا التحكم اليسرى للحركة. اسحب النصف الأيمن للنظر.',
    tut_2_t: 'الإطلاق والتلقيم اليدوي',
    tut_2_d: 'اسحب أثناء الضغط على زر الإطلاق. الأسلحة لا تُلقّم تلقائيًا—اضغط زر التلقيم خلف ساتر.',
    tut_3_t: 'القفز والعادي/المحترفين',
    tut_3_d: 'زر القفز على اليمين. العادي مرن؛ المحترفين يكافئ التوقف، المشي الصامت، وإصابات الرأس.',
    ruleset_title: 'اختر أسلوب اللعب',
    ruleset_sub: 'يمكنك التبديل في أي وقت من أعلى القائمة الرئيسية.',
    normal_name: 'عادي (NORMAL)',
    normal_desc: 'دقة أثناء الحركة والقفز، مساعدة تصويب خفيفة، قفز أعلى.',
    pro_name: 'محترفين (PRO)',
    pro_desc: 'توقف للدقة، مشي صامت، ضرر رأس عالٍ، قفز أضعف، بدون مساعدة تصويب.',
    menu_play: 'العب',
    menu_character: 'الشخصية',
    menu_weapons: 'الأسلحة',
    menu_settings: 'الإعدادات',
    menu_stats: 'الإحصائيات',
    install_app: 'تثبيت',
    ios_install_hint: 'آيفون: مشاركة > إضافة إلى الشاشة الرئيسية',
    preview_label: 'المقاتل ثلاثي الأبعاد',
    back: 'رجوع',
    close: 'إغلاق',
    confirm: 'تأكيد',
    cancel: 'إلغاء',
    save_auto: 'حفظ تلقائي',
    play_title: 'اختر الوضع',
    mode_sniper: 'قناص حر (SNIPER)',
    mode_sniper_desc: '10 لاعبين للجميع، 3 دقائق، 4 ثوانٍ بين الطلقات، +50 صحة إضافية.',
    mode_arena: 'أرينا سترايك (5 ضد 5)',
    mode_arena_desc: 'جولات إقصاء تكتيكية، مرحلة شراء واقتصاد.',
    single_player: 'لعب فردي (بوتات)',
    multiplayer: 'متعدد اللاعبين (أونلاين)',
    rank_locked: 'التصنيف مقفل (أوفلاين)',
    difficulty: 'صعوبة البوتات',
    diff_easy: 'سهل', diff_normal: 'عادي', diff_hard: 'صعب', diff_expert: 'خبير',
    bot_count: 'عدد البوتات',
    map_label: 'الخريطة',
    queue_type: 'الطابور',
    q_ranked: 'مصنّف (محترفين)',
    q_unranked: 'غير مصنّف',
    q_short: 'مباراة قصيرة (7 جولات)',
    oneshot_toggle: 'وضع طلقة واحدة',
    solo_queue: 'بحث عن مباراة',
    create_room: 'دعوة صديق (غرفة خاصة)',
    join_room: 'دخول برمز',
    enter_code: 'رمز من 6 أحرف',
    start_match: 'بدء المباراة',
    practice_bots: 'تدريب (بوتات)',
    waiting_players: 'لا يوجد لاعبون في الطابور بعد. انتظر لاعبًا أو ادعُ صديقًا.',
    online_unavail: 'الاتصال غير متاح. تحقق من الشبكة أو تدرّب أوفلاين.',
    retry: 'إعادة المحاولة',
    share_code: 'مشاركة الرمز',
    lobby_title: 'غرفة الانتظار',
    starting_in: 'تبدأ خلال',
    hud_reload_warn: 'أعد التلقيم!',
    hud_keep_moving: 'واصل الحركة!',
    hud_buy_phase: 'مرحلة الشراء',
    hud_fight_phase: 'قتال',
    hud_spectating: 'مشاهدة',
    hud_leave_confirm: 'مغادرة المباراة؟',
    hud_reconnecting: 'جاري إعادة الاتصال...',
    hud_ping_warn: 'اتصال بطيء',
    hud_stats_title: 'لوحة النتائج',
    hud_buy_btn: 'شراء',
    buy_last: 'شراء آخر عتاد',
    buy_drop: 'إسقاط السلاح',
    cant_afford: 'رصيد غير كافٍ',
    armor_light: 'درع خفيف (+25)',
    armor_heavy: 'درع ثقيل (+50)',
    team_sun: 'الشمس',
    team_moon: 'القمر',
    round_win: 'فوز الجولة',
    round_loss: 'خسارة الجولة',
    match_victory: 'انتصار',
    match_defeat: 'هزيمة',
    match_draw: 'تعادل',
    play_again: 'العب مجددًا',
    main_menu: 'القائمة',
    char_title: 'تخصيص الشخصية',
    char_random: 'مظهر عشوائي',
    weapons_title: 'ترسانة الأسلحة',
    tab_skin: 'المظهر',
    tab_acc: 'الملحقات',
    tab_wset: 'الإعدادات',
    inspect_btn: 'فحص السلاح',
    test_marker: 'تجربة المؤشر',
    settings_title: 'الإعدادات',
    settings_nick: 'الاسم',
    settings_theme: 'المظهر',
    settings_day: 'نهار', settings_night: 'ليل',
    settings_bg: 'خلفية القائمة',
    settings_lang: 'اللغة',
    settings_hud: 'حجم الواجهة',
    settings_layout: 'محرر تخطيط الأزرار',
    settings_replay_tut: 'إعادة الشرح',
    settings_delete: 'حذف بياناتي',
    settings_delete_confirm: 'مسح جميع الإعدادات والمظهر والتصنيف؟',
    settings_backup: 'تصدير / استيراد الحفظ',
    privacy_link: 'الخصوصية: يتم حفظ البيانات محليًا على جهازك؛ اللعب أونلاين يشارك مظهرك وحركتك فقط.',
    rank_stone: 'حجري', rank_copper: 'نحاسي', rank_silver: 'فضي',
    rank_gold: 'ذهبي', rank_crystal: 'كريستال', rank_sapphire: 'ياقوت',
    rank_mythic: 'أسطوري', rank_legend: 'خرافي', rank_apex: 'القمة',
    map_yard: 'الساحة', map_maze: 'المتاهة', map_open_field: 'الحقل المفتوح',
    map_warehouse: 'المستودع', map_rooftops: 'الأسطح', map_canyon: 'الوادي'
  }
};

function t(key, lang = 'en') {
  const dict = STRINGS[lang] || STRINGS.en;
  return dict[key] ?? STRINGS.en[key] ?? key;
}

function applyLanguage(lang) {
  const safe = lang === 'ar' ? 'ar' : 'en';
  document.documentElement.lang = safe;
  document.documentElement.dir = safe === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key, safe);
  });
}

// ===== src/core/storage.js =====
// Auto-saving local storage system with full defaults, HUD layout, and backup export/import.

const SAVE_KEY = 'arena_strike_save_v1';

const DEFAULT_HUD_LAYOUT = {
  joystick:  { x: 12, y: 72, size: 1.0 },
  fire:      { x: 90, y: 68, size: 1.2 },
  fireLeft:  { x: 22, y: 48, size: 1.0 },
  jump:      { x: 80, y: 82, size: 0.95 },
  scope:     { x: 88, y: 44, size: 0.95 },
  reload:    { x: 72, y: 66, size: 0.82 },
  crouch:    { x: 96, y: 90, size: 0.78 },
  walk:      { x: 7,  y: 52, size: 0.82 }
};

const LEFT_HANDED_HUD_LAYOUT = {
  joystick:  { x: 88, y: 72, size: 1.0 },
  fire:      { x: 10, y: 68, size: 1.2 },
  fireLeft:  { x: 78, y: 48, size: 1.0 },
  jump:      { x: 20, y: 82, size: 0.95 },
  scope:     { x: 12, y: 44, size: 0.95 },
  reload:    { x: 28, y: 66, size: 0.82 },
  crouch:    { x: 4,  y: 90, size: 0.78 },
  walk:      { x: 93, y: 52, size: 0.82 }
};

function makeAccountId() {
  return 'AS-' + Math.random().toString(36).slice(2, 10).toUpperCase();
}

function createDefaultSave() {
  return {
    version: 1,
    accountId: makeAccountId(),
    firstRunDone: false,
    nickname: '',
    ruleset: null,
    language: 'en',
    equippedPrimary: 'kestrel',
    equippedSidearm: 'pop',
    seenTips: {},
    character: {
      body: 'boy',
      skinTone: '#d8a47f',
      face: 0,
      hairStyle: 1,
      hairColor: '#1f2937',
      outfit: 'tactical_vest',
      outfitColor: '#334155',
      headwear: 'none',
      glasses: 'none',
      mask: 'none',
      shoes: '#111827',
      backpack: 'none',
      aura: 'none'
    },
    weaponConfigs: {},
    hudLayout: JSON.parse(JSON.stringify(DEFAULT_HUD_LAYOUT)),
    settings: {
      theme: 'day',
      menuBg: 'sunny_field',
      hudScale: 100,
      leftHanded: false,
      doubleFire: false,
      floatingJoystick: false,
      invertY: false,
      gyroEnabled: false,
      sensHip: 1.0,
      sensScope1: 0.7,
      sensScope2: 0.45,
      sensAds: 0.75,
      sensGyro: 1.0,
      fpsTarget: 30,
      perfMode: 'auto',
      reducedEffects: false,
      showFpsPing: false,
      region: 'auto',
      volMaster: 0.85,
      volMusic: 0.5,
      volEffects: 0.9,
      volVoice: 0.8,
      volFootsteps: 0.9,
      haptics: true,
      fillWithBots: false,
      damageNumbers: true,
      killMarker: {
        shape: 'star_burst',
        color: '#f59e0b',
        size: 1.0,
        anim: 'pop',
        sound: 'crisp'
      },
      crosshair: {
        style: 'cross',
        color: '#22c55e',
        size: 8,
        gap: 4,
        dot: true,
        outline: true
      }
    },
    ranks: {
      arena: { rating: 450, placementsPlayed: 0 },
      sniper: { rating: 450, placementsPlayed: 0 }
    },
    stats: {
      kills: 0,
      deaths: 0,
      headshots: 0,
      damage: 0,
      bestStreak: 0,
      matches: 0,
      wins: 0
    }
  };
}

function deepMerge(target, source) {
  if (!source || typeof source !== 'object') return target;
  for (const key of Object.keys(source)) {
    const val = source[key];
    if (val && typeof val === 'object' && !Array.isArray(val) && target[key] && typeof target[key] === 'object') {
      deepMerge(target[key], val);
    } else if (val !== undefined) {
      target[key] = val;
    }
  }
  return target;
}

let cachedSave = null;

function loadSave() {
  if (cachedSave) return cachedSave;
  const base = createDefaultSave();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) deepMerge(base, JSON.parse(raw));
  } catch (err) {
    console.warn('Save parse failed:', err);
  }
  cachedSave = base;
  return cachedSave;
}

function writeSave(saveObj = cachedSave) {
  cachedSave = saveObj || createDefaultSave();
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(cachedSave));
    return true;
  } catch (_) {
    return false;
  }
}

function updateSave(mutator) {
  const save = loadSave();
  mutator(save);
  writeSave(save);
  return save;
}

function exportSaveJson() {
  return JSON.stringify(loadSave(), null, 2);
}

function importSaveJson(rawText) {
  try {
    const parsed = JSON.parse(rawText);
    const merged = deepMerge(createDefaultSave(), parsed);
    writeSave(merged);
    return true;
  } catch (_) {
    return false;
  }
}

function resetAllData() {
  try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
  cachedSave = createDefaultSave();
  return cachedSave;
}

function testStorage() {
  const probeKey = '__as_probe__';
  try {
    localStorage.setItem(probeKey, '1');
    const ok = localStorage.getItem(probeKey) === '1';
    localStorage.removeItem(probeKey);
    return ok;
  } catch (_) {
    return false;
  }
}

// ===== src/core/viewport.js =====
// Landscape-only enforcement, immersive fullscreen helper, safe scaling, and haptics.

function isLandscape() {
  return window.innerWidth >= window.innerHeight;
}

function applyHudScale(hudScalePct = 100) {
  const clamped = Math.max(70, Math.min(150, Number(hudScalePct) || 100));
  const hFactor = Math.max(0.75, Math.min(1.25, window.innerHeight / 420));
  const scale = (clamped / 100) * hFactor;
  document.documentElement.style.setProperty('--ui-scale', scale.toFixed(3));
}

const BG_CLASSES = ['bg-sunny_field', 'bg-city_dusk', 'bg-space', 'bg-beach', 'bg-snow', 'bg-neon'];

function applyTheme(theme = 'day', menuBg = 'sunny_field') {
  document.body.classList.toggle('theme-night', theme === 'night');
  document.body.classList.toggle('theme-day', theme !== 'night');
  BG_CLASSES.forEach((c) => document.body.classList.remove(c));
  document.body.classList.add(`bg-${menuBg || 'sunny_field'}`);
}

function vibratePulse(ms, enabled = true) {
  if (!enabled) return;
  try {
    if (navigator.vibrate) navigator.vibrate(ms);
  } catch (_) {}
}

async function requestLandscapeFullscreen() {
  try {
    const el = document.documentElement;
    if (!document.fullscreenElement && el.requestFullscreen) {
      await el.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    }
    if (screen.orientation && screen.orientation.lock) {
      await screen.orientation.lock('landscape').catch(() => {});
    }
  } catch (_) {}
}

function initViewport(getHudScale) {
  const overlay = document.getElementById('rotate-overlay');
  const sync = () => {
    const land = isLandscape();
    if (overlay) overlay.classList.toggle('hidden', land);
    applyHudScale(getHudScale());
  };

  window.addEventListener('resize', sync);
  window.addEventListener('orientationchange', sync);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) sync();
  });

  const onFirstTouch = () => {
    requestLandscapeFullscreen();
    window.removeEventListener('pointerdown', onFirstTouch);
  };
  window.addEventListener('pointerdown', onFirstTouch, { passive: true });

  sync();
  return sync;
}

// ===== src/core/audio.js =====
// Lightweight procedural WebAudio synthesizer with 3D stereo panning, wall muffling, and randomized layering.

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.noiseBuf = null;
    this.activeVoices = 0;
    this.maxVoices = 12;
    this.vols = { master: 0.85, music: 0.5, effects: 0.9, voice: 0.8, footsteps: 0.9 };
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
        this.buildNoiseBuffer();
      }
    }
    return this.ctx;
  }

  buildNoiseBuffer() {
    if (!this.ctx) return;
    const len = Math.floor(this.ctx.sampleRate * 0.45);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuf = buf;
  }

  attachUnlock() {
    const unlock = () => {
      const ctx = this.ensureContext();
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  setVolumes(s) {
    if (!s) return;
    this.vols.master = s.volMaster ?? 0.85;
    this.vols.music = s.volMusic ?? 0.5;
    this.vols.effects = s.volEffects ?? 0.9;
    this.vols.voice = s.volVoice ?? 0.8;
    this.vols.footsteps = s.volFootsteps ?? 0.9;
  }

  async runSelfTest() {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    try {
      const b = ctx.createBuffer(1, 256, ctx.sampleRate || 44100);
      return b.length === 256;
    } catch (_) {
      return false;
    }
  }

  canSpawnVoice() {
    const ctx = this.ensureContext();
    return Boolean(ctx && ctx.state === 'running' && this.activeVoices < this.maxVoices);
  }

  connectChain(gainNode, pan = 0, muffled = false) {
    const ctx = this.ctx;
    let tail = gainNode;
    if (muffled) {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 650;
      tail.connect(lp);
      tail = lp;
    }
    if (ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, pan));
      tail.connect(panner);
      tail = panner;
    }
    tail.connect(ctx.destination);
  }

  playClick(pitch = 1.0) {
    if (!this.canSpawnVoice()) return;
    const v = 0.08 * this.vols.master * this.vols.effects;
    if (v <= 0.001) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const jit = 0.93 + Math.random() * 0.14;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520 * pitch * jit, now);
    osc.frequency.exponentialRampToValueAtTime(220 * pitch * jit, now + 0.045);
    g.gain.setValueAtTime(v, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(g);
    g.connect(ctx.destination);
    this.activeVoices++;
    osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playDryClick() {
    if (!this.canSpawnVoice()) return;
    const v = 0.14 * this.vols.master * this.vols.effects;
    if (v <= 0.001) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1400 + Math.random() * 140, now);
    g.gain.setValueAtTime(v, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
    osc.connect(g);
    g.connect(ctx.destination);
    this.activeVoices++;
    osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    osc.start(now);
    osc.stop(now + 0.03);
  }

  playShot(category = 'rifle', dist = 0, pan = 0, muffled = false) {
    if (!this.canSpawnVoice() || !this.noiseBuf) return;
    const atten = dist <= 1 ? 1 : Math.max(0, 1 - dist / 65);
    const vol = 0.28 * this.vols.master * this.vols.effects * atten;
    if (vol <= 0.004) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const jit = 0.9 + Math.random() * 0.2;
    const dur = category === 'sniper' ? 0.34 : category === 'shotgun' ? 0.26 : category === 'sidearm' ? 0.13 : 0.16;

    // Noise burst layer
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.playbackRate.value = (category === 'sniper' ? 0.72 : category === 'smg' ? 1.3 : 1.0) * jit;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = (category === 'sniper' ? 420 : category === 'shotgun' ? 520 : 950) * jit;

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(bp);
    bp.connect(g);
    this.connectChain(g, pan, muffled);

    // Low punch layer
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime((category === 'sniper' ? 150 : 210) * jit, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);
    og.gain.setValueAtTime(vol * 0.75, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
    osc.connect(og);
    this.connectChain(og, pan, muffled);

    this.activeVoices += 2;
    src.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    src.start(now);
    src.stop(now + dur + 0.01);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playReload() {
    this.playClick(0.75);
    setTimeout(() => this.playClick(1.25), 220);
  }

  playHit(headshot = false, wallbang = false) {
    if (!this.canSpawnVoice()) return;
    const v = (headshot ? 0.24 : 0.15) * this.vols.master * this.vols.effects;
    if (v <= 0.002) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = headshot ? 'sine' : 'triangle';
    const base = headshot ? 1320 : wallbang ? 340 : 780;
    osc.frequency.setValueAtTime(base * (0.96 + Math.random() * 0.08), now);
    if (headshot) osc.frequency.exponentialRampToValueAtTime(1780, now + 0.09);
    g.gain.setValueAtTime(v, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + (headshot ? 0.14 : 0.06));
    osc.connect(g);
    g.connect(ctx.destination);
    this.activeVoices++;
    osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    osc.start(now);
    osc.stop(now + 0.15);
  }

  playTagChime(tagIndex = 0, style = 'crisp') {
    if (!this.canSpawnVoice()) return;
    const v = 0.18 * this.vols.master * this.vols.effects;
    if (v <= 0.002) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const baseMap = { crisp: 720, chime: 880, synth: 540, heavy: 320, bell: 1040 };
    const freq = (baseMap[style] || 720) + tagIndex * 110;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = style === 'heavy' ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, now + 0.12);
    g.gain.setValueAtTime(v, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g);
    g.connect(ctx.destination);
    this.activeVoices++;
    osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    osc.start(now);
    osc.stop(now + 0.17);
  }

  playFootstep(dist = 0, pan = 0, muffled = false) {
    if (!this.canSpawnVoice()) return;
    const atten = dist <= 1 ? 1 : Math.max(0, 1 - dist / 26);
    const v = 0.11 * this.vols.master * this.vols.footsteps * atten;
    if (v <= 0.002) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115 * (0.9 + Math.random() * 0.2), now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.06);
    g.gain.setValueAtTime(v, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(g);
    this.connectChain(g, pan, muffled);
    this.activeVoices++;
    osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    osc.start(now);
    osc.stop(now + 0.07);
  }
}

const audio = new AudioEngine();

// ===== src/core/physics.js =====
// Capsule movement with axis sliding, 0.35m auto-step, ramps, bounds clamp, and hitscan/wall-penetration raycasts.

const PLAYER_RADIUS = 0.35;
const STAND_HEIGHT = 1.8;
const CROUCH_HEIGHT = 1.2;
const AUTO_STEP_MAX = 0.35;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function resolveFloorAndRamps(world, x, z, footY) {
  let floorY = 0;
  for (let i = 0; i < world.floors.length; i++) {
    const f = world.floors[i];
    if (x >= f.minX - PLAYER_RADIUS && x <= f.maxX + PLAYER_RADIUS &&
        z >= f.minZ - PLAYER_RADIUS && z <= f.maxZ + PLAYER_RADIUS) {
      let top = f.topY;
      if (f.rampAxis === 'x') {
        const t = clamp((x - f.minX) / Math.max(0.01, f.maxX - f.minX), 0, 1);
        top = f.y0 + (f.y1 - f.y0) * t;
      } else if (f.rampAxis === 'z') {
        const t = clamp((z - f.minZ) / Math.max(0.01, f.maxZ - f.minZ), 0, 1);
        top = f.y0 + (f.y1 - f.y0) * t;
      }
      if (top <= footY + AUTO_STEP_MAX + 0.2 && top > floorY) {
        floorY = top;
      }
    }
  }
  return floorY;
}

function overlapsBox(x, y, z, h, b) {
  if (x + PLAYER_RADIUS <= b.minX || x - PLAYER_RADIUS >= b.maxX) return false;
  if (z + PLAYER_RADIUS <= b.minZ || z - PLAYER_RADIUS >= b.maxZ) return false;
  if (y + h <= b.minY || y >= b.maxY) return false;
  return true;
}

function movePlayerCapsule(player, dx, dz, dt, world, gravity = 20) {
  if (!Number.isFinite(player.x) || !Number.isFinite(player.y) || !Number.isFinite(player.z)) {
    const sp = world.safeFallback || { x: 0, y: 0.1, z: 0 };
    player.x = sp.x; player.y = sp.y; player.z = sp.z; player.vy = 0;
    return;
  }

  const h = player.crouched ? CROUCH_HEIGHT : STAND_HEIGHT;
  const boxes = world.boxes;

  // Move X with auto-step & sliding
  player.x += dx;
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    if (!overlapsBox(player.x, player.y, player.z, h, b)) continue;
    const stepNeeded = b.maxY - player.y;
    if (stepNeeded > 0 && stepNeeded <= AUTO_STEP_MAX && !hasHeadBlock(player.x, b.maxY, player.z, h, boxes)) {
      player.y = b.maxY;
    } else if (dx > 0) {
      player.x = b.minX - PLAYER_RADIUS - 0.0005;
    } else if (dx < 0) {
      player.x = b.maxX + PLAYER_RADIUS + 0.0005;
    }
  }

  // Move Z with auto-step & sliding
  player.z += dz;
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    if (!overlapsBox(player.x, player.y, player.z, h, b)) continue;
    const stepNeeded = b.maxY - player.y;
    if (stepNeeded > 0 && stepNeeded <= AUTO_STEP_MAX && !hasHeadBlock(player.x, b.maxY, player.z, h, boxes)) {
      player.y = b.maxY;
    } else if (dz > 0) {
      player.z = b.minZ - PLAYER_RADIUS - 0.0005;
    } else if (dz < 0) {
      player.z = b.maxZ + PLAYER_RADIUS + 0.0005;
    }
  }

  // Vertical integration
  player.vy -= gravity * dt;
  player.y += player.vy * dt;

  const floorY = resolveFloorAndRamps(world, player.x, player.z, player.y);
  let supportY = floorY;
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    if (player.x + PLAYER_RADIUS > b.minX && player.x - PLAYER_RADIUS < b.maxX &&
        player.z + PLAYER_RADIUS > b.minZ && player.z - PLAYER_RADIUS < b.maxZ) {
      if (player.vy <= 0 && player.y <= b.maxY + 0.05 && player.y >= b.maxY - 0.45 && b.maxY > supportY) {
        supportY = b.maxY;
      } else if (player.vy > 0 && player.y + h > b.minY && player.y < b.minY) {
        player.y = b.minY - h - 0.001;
        player.vy = 0;
      }
    }
  }

  if (player.y <= supportY) {
    player.y = supportY;
    player.vy = 0;
    player.grounded = true;
  } else {
    player.grounded = false;
  }

  // Clamp strictly inside map bounds
  const bnd = world.bounds;
  player.x = clamp(player.x, bnd.minX + PLAYER_RADIUS, bnd.maxX - PLAYER_RADIUS);
  player.z = clamp(player.z, bnd.minZ + PLAYER_RADIUS, bnd.maxZ - PLAYER_RADIUS);
  if (player.y < -2) {
    const sp = world.safeFallback || { x: 0, y: 0.1, z: 0 };
    player.x = sp.x; player.y = sp.y; player.z = sp.z; player.vy = 0;
  }
}

function hasHeadBlock(x, y, z, h, boxes) {
  for (let i = 0; i < boxes.length; i++) {
    if (overlapsBox(x, y + 0.02, z, h, boxes[i])) return true;
  }
  return false;
}

function rayIntersectAABB(ox, oy, oz, dx, dy, dz, b, maxDist = 200) {
  let tmin = 0;
  let tmax = maxDist;

  const axes = [
    [ox, dx, b.minX, b.maxX],
    [oy, dy, b.minY, b.maxY],
    [oz, dz, b.minZ, b.maxZ]
  ];
  for (let a = 0; a < 3; a++) {
    const [o, d, minV, maxV] = axes[a];
    if (Math.abs(d) < 1e-7) {
      if (o < minV || o > maxV) return -1;
    } else {
      let t1 = (minV - o) / d;
      let t2 = (maxV - o) / d;
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) return -1;
    }
  }
  return tmin >= 0 && tmin <= maxDist ? tmin : -1;
}

function raycastWorld(ox, oy, oz, dx, dy, dz, world, maxDist = 180) {
  let bestThick = maxDist;
  let firstWall = null;
  let passedThin = false;

  // Find nearest thick wall (blocks bullets) and thin wall (allows penetration)
  const boxes = world.boxes;
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    const t = rayIntersectAABB(ox, oy, oz, dx, dy, dz, b, maxDist);
    if (t > 0.01) {
      if (b.thin) {
        if (!firstWall || t < firstWall.dist) firstWall = { dist: t, box: b, thin: true };
        passedThin = true;
      } else if (t < bestThick) {
        bestThick = t;
      }
    }
  }

  return {
    maxDist: bestThick,
    hitWallDist: firstWall && firstWall.dist < bestThick ? firstWall.dist : (bestThick < maxDist ? bestThick : -1),
    passedThin: Boolean(passedThin && firstWall && firstWall.dist < bestThick)
  };
}

function hasLineOfSight(ax, ay, az, bx, by, bz, world) {
  const vx = bx - ax;
  const vy = by - ay;
  const vz = bz - az;
  const dist = Math.hypot(vx, vy, vz);
  if (dist < 0.05) return true;
  const dx = vx / dist;
  const dy = vy / dist;
  const dz = vz / dist;
  for (let i = 0; i < world.boxes.length; i++) {
    const t = rayIntersectAABB(ax, ay, az, dx, dy, dz, world.boxes[i], dist - 0.15);
    if (t > 0.05) return false;
  }
  return true;
}

function raycastActorHit(ox, oy, oz, dx, dy, dz, actor, maxDist, headScale = 1.0) {
  if (!actor.alive) return null;
  const h = actor.crouched ? CROUCH_HEIGHT : STAND_HEIGHT;
  const headR = 0.19 * headScale;
  const headY = actor.y + h - 0.18;

  // Sphere test for head
  const hx = actor.x - ox;
  const hy = headY - oy;
  const hz = actor.z - oz;
  const proj = hx * dx + hy * dy + hz * dz;
  if (proj > 0 && proj < maxDist) {
    const cx = ox + dx * proj - actor.x;
    const cy = oy + dy * proj - headY;
    const cz = oz + dz * proj - actor.z;
    if (cx * cx + cy * cy + cz * cz <= headR * headR) {
      return { dist: proj, zone: 'head', actor };
    }
  }

  // Cylinder/AABB test for torso & legs
  const bodyBox = {
    minX: actor.x - 0.30, maxX: actor.x + 0.30,
    minY: actor.y,        maxY: actor.y + h - 0.28,
    minZ: actor.z - 0.30, maxZ: actor.z + 0.30
  };
  const bt = rayIntersectAABB(ox, oy, oz, dx, dy, dz, bodyBox, maxDist);
  if (bt > 0) {
    const hitY = oy + dy * bt - actor.y;
    const zone = hitY < h * 0.42 ? 'leg' : 'body';
    return { dist: bt, zone, actor };
  }
  return null;
}

// ===== src/core/perf.js =====
// Dynamic render scale, target FPS pacer, and thermal-aware throttling for 2 GB phones.

class PerfMonitor {
  constructor(renderer, settings) {
    this.renderer = renderer;
    this.settings = settings;
    this.renderScale = 0.85;
    this.frames = 0;
    this.accumTime = 0;
    this.fps = settings.fpsTarget || 30;
    this.slowStreak = 0;
    this.thermalThrottled = false;
    this.applyScale();
  }

  getTargetFrameMs() {
    const target = this.settings.fpsTarget || 30;
    return 1000 / target;
  }

  applyScale() {
    if (!this.renderer) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.renderer.setPixelRatio(Math.max(0.5, dpr * this.renderScale));
  }

  sample(dt) {
    this.frames++;
    this.accumTime += dt;
    if (this.accumTime < 1.5) return false;

    this.fps = Math.round(this.frames / this.accumTime);
    this.frames = 0;
    this.accumTime = 0;

    if (this.settings.perfMode === 'auto') {
      const target = this.settings.fpsTarget || 30;
      if (this.fps < target * 0.82) {
        this.slowStreak++;
        this.renderScale = Math.max(0.5, this.renderScale - 0.1);
        if (this.slowStreak >= 2) this.thermalThrottled = true;
        this.applyScale();
      } else if (this.fps >= target * 0.96 && this.renderScale < 0.9) {
        this.slowStreak = Math.max(0, this.slowStreak - 1);
        this.renderScale = Math.min(0.9, this.renderScale + 0.05);
        this.applyScale();
      }
    }
    return true;
  }

  getMaxParticles() {
    if (this.settings.reducedEffects || this.thermalThrottled) return 24;
    return 80;
  }
}

// ===== src/render/weaponModels.js =====
// Procedural matte-black stylized low-poly weapon models, skin textures (256px), and accessories.

const texCache = new Map();

function resolveSkinColors(cfg) {
  if (!cfg || !cfg.useCustom) {
    const p = SKIN_PRESETS.find((s) => s.id === (cfg?.skinId || 'default_black')) || SKIN_PRESETS[0];
    return { base: p.base, accent: p.accent, pattern: p.pattern, finish: p.finish, effect: p.effect };
  }
  return {
    base: cfg.customBase || '#111114',
    accent: cfg.customAccent || '#f59e0b',
    pattern: cfg.pattern || 'solid',
    finish: cfg.finish || 'matte',
    effect: 'none'
  };
}

function getSkinTexture(THREE, skin) {
  if (!skin || skin.pattern === 'solid') return null;
  const key = `${skin.base}_${skin.accent}_${skin.pattern}`;
  if (texCache.has(key)) return texCache.get(key);

  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = skin.base;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = skin.accent;
  ctx.strokeStyle = skin.accent;

  if (skin.pattern === 'stripes' || skin.pattern === 'waves') {
    for (let i = -128; i < 256; i += 22) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 10, 0);
      ctx.lineTo(i + 74, 128);
      ctx.lineTo(i + 64, 128);
      ctx.closePath();
      ctx.fill();
    }
  } else if (skin.pattern === 'grid') {
    ctx.lineWidth = 2;
    for (let i = 0; i <= 128; i += 16) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 128); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(128, i); ctx.stroke();
    }
  } else if (skin.pattern === 'cracks' || skin.pattern === 'glitch') {
    ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.moveTo((i * 23) % 128, 0);
      ctx.lineTo(((i * 41) + 20) % 128, 64);
      ctx.lineTo(((i * 17) + 40) % 128, 128);
      ctx.stroke();
    }
  } else if (skin.pattern === 'pixel' || skin.pattern === 'camo') {
    for (let y = 0; y < 128; y += 16) {
      for (let x = 0; x < 128; x += 16) {
        if (((x * 3 + y * 5) % 32) === 0) ctx.fillRect(x, y, 16, 16);
      }
    }
  } else {
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.arc((i * 37) % 120 + 4, (i * 53) % 120 + 4, 3 + (i % 4), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  texCache.set(key, tex);
  return tex;
}

function buildWeaponMesh(THREE, weapon, skinCfg = null) {
  const root = new THREE.Group();
  const skin = resolveSkinColors(skinCfg);
  const tex = getSkinTexture(THREE, skin);

  const isMetal = skin.finish === 'metallic';
  const isGloss = skin.finish === 'glossy';
  const matPrimary = new THREE.MeshStandardMaterial({
    color: tex ? '#ffffff' : skin.base,
    map: tex,
    roughness: isGloss ? 0.25 : isMetal ? 0.35 : 0.82,
    metalness: isMetal ? 0.72 : 0.18
  });
  const matDark = new THREE.MeshStandardMaterial({ color: '#1b1b20', roughness: 0.75, metalness: 0.28 });
  const matEdge = new THREE.MeshStandardMaterial({ color: skin.accent || '#52525b', roughness: 0.45, metalness: 0.4 });
  const matGlow = new THREE.MeshBasicMaterial({ color: skin.effect === 'lava' ? '#fb923c' : '#38bdf8' });

  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, name = '') => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    if (name) m.name = name;
    root.add(m);
    return m;
  };

  const sil = weapon.silhouette || 'rifle_heavy';

  if (sil === 'knife') {
    add(new THREE.BoxGeometry(0.025, 0.032, 0.13), matDark, 0, 0, 0);
    add(new THREE.BoxGeometry(0.045, 0.055, 0.015), matEdge, 0, 0.005, 0.07);
    add(new THREE.BoxGeometry(0.014, 0.04, 0.22), matEdge, 0, 0.01, 0.19);
    return root;
  }

  if (sil.startsWith('pistol_')) {
    const long = sil === 'pistol_heavy';
    const short = sil === 'pistol_short';
    const len = long ? 0.30 : short ? 0.18 : 0.22;
    add(new THREE.BoxGeometry(0.042, 0.048, len), matPrimary, 0, 0.03, len * 0.25, 0, 0, 0, 'slide');
    add(new THREE.BoxGeometry(0.038, 0.032, len * 0.85), matDark, 0, -0.005, len * 0.2);
    add(new THREE.BoxGeometry(0.034, 0.11, 0.048), matDark, 0, -0.065, -0.02, 0.22, 0, 0);
    add(new THREE.BoxGeometry(0.028, 0.025, 0.04), matEdge, 0, -0.115, -0.03, 0.22, 0, 0, 'mag');
    add(new THREE.BoxGeometry(0.01, 0.012, 0.012), matGlow, 0, 0.06, len * 0.65);
    if (long) add(new THREE.CylinderGeometry(0.013, 0.013, 0.12, 6), matDark, 0, 0.025, len * 0.85, Math.PI / 2);
  } else if (sil.startsWith('smg_')) {
    add(new THREE.BoxGeometry(0.056, 0.09, 0.34), matPrimary, 0, 0.01, 0.08);
    add(new THREE.CylinderGeometry(0.015, 0.015, 0.16, 6), matDark, 0, 0.02, 0.31, Math.PI / 2);
    add(new THREE.BoxGeometry(0.032, 0.17, 0.038), matEdge, 0, -0.11, 0.11, 0.1, 0, 0, 'mag');
    add(new THREE.BoxGeometry(0.036, 0.10, 0.048), matDark, 0, -0.07, -0.03, 0.2, 0, 0);
    add(new THREE.BoxGeometry(0.036, 0.03, 0.18), matDark, 0, 0.02, -0.16);
  } else if (sil.startsWith('shotgun_')) {
    add(new THREE.BoxGeometry(0.062, 0.095, 0.36), matPrimary, 0, 0, 0.05);
    add(new THREE.CylinderGeometry(0.022, 0.022, 0.44, 7), matDark, 0, 0.03, 0.40, Math.PI / 2);
    add(new THREE.BoxGeometry(0.048, 0.11, 0.22), matDark, 0, -0.02, -0.22, 0.08, 0, 0);
    if (sil === 'shotgun_pump') {
      add(new THREE.BoxGeometry(0.054, 0.045, 0.17), matEdge, 0, -0.02, 0.34, 0, 0, 0, 'pump');
    } else {
      add(new THREE.CylinderGeometry(0.065, 0.065, 0.08, 10), matEdge, 0, -0.09, 0.08, 0, 0, Math.PI / 2, 'mag');
    }
  } else if (sil.startsWith('sniper_')) {
    const heavy = sil === 'sniper_heavy';
    add(new THREE.BoxGeometry(heavy ? 0.075 : 0.058, 0.105, 0.48), matPrimary, 0, 0, 0.08);
    add(new THREE.CylinderGeometry(heavy ? 0.02 : 0.015, heavy ? 0.02 : 0.015, 0.62, 6), matDark, 0, 0.025, 0.58, Math.PI / 2);
    if (heavy) add(new THREE.BoxGeometry(0.05, 0.045, 0.08), matEdge, 0, 0.025, 0.90); // muzzle brake
    // Scope + lens glint
    add(new THREE.CylinderGeometry(0.024, 0.024, 0.24, 8), matDark, 0, 0.09, 0.10, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.02, 0.02, 0.01, 8), matGlow, 0, 0.09, 0.22, Math.PI / 2);
    // Bolt handle + bipod + stock
    add(new THREE.BoxGeometry(0.05, 0.016, 0.02), matEdge, 0.045, 0.02, 0.02, 0, 0, 0, 'bolt');
    add(new THREE.BoxGeometry(0.045, 0.10, 0.24), matDark, 0, -0.02, -0.24);
    add(new THREE.BoxGeometry(0.022, 0.022, 0.18), matEdge, -0.03, -0.04, 0.42);
    add(new THREE.BoxGeometry(0.022, 0.022, 0.18), matEdge, 0.03, -0.04, 0.42);
    add(new THREE.BoxGeometry(0.038, 0.11, 0.09), matDark, 0, -0.08, 0.14, 0, 0, 0, 'mag');
  } else if (sil.startsWith('mg_')) {
    const heavy = sil === 'mg_heavy';
    add(new THREE.BoxGeometry(0.088, 0.13, 0.50), matPrimary, 0, 0.01, 0.10);
    add(new THREE.CylinderGeometry(0.022, 0.022, 0.44, 6), matDark, 0, 0.02, 0.52, Math.PI / 2);
    add(new THREE.BoxGeometry(0.11, 0.14, 0.14), matEdge, 0, -0.10, 0.12, 0, 0, 0, 'mag');
    add(new THREE.BoxGeometry(0.055, 0.11, 0.22), matDark, 0, -0.01, -0.24);
    add(new THREE.BoxGeometry(0.025, 0.05, 0.16), matEdge, 0, 0.10, 0.14); // carry handle
    if (heavy) add(new THREE.BoxGeometry(0.12, 0.03, 0.18), matDark, 0, -0.05, 0.42);
  } else {
    // Rifles (Oak, Kestrel, Falcon)
    const longBarrel = sil === 'rifle_precision';
    add(new THREE.BoxGeometry(0.06, 0.10, 0.44), matPrimary, 0, 0.005, 0.09);
    add(new THREE.BoxGeometry(0.052, 0.075, 0.24), matEdge, 0, 0.01, 0.34);
    add(new THREE.CylinderGeometry(0.015, 0.015, longBarrel ? 0.34 : 0.24, 6), matDark, 0, 0.02, longBarrel ? 0.58 : 0.52, Math.PI / 2);
    add(new THREE.BoxGeometry(0.036, 0.17, 0.068), matDark, 0, -0.11, 0.13, 0.22, 0, 0, 'mag');
    add(new THREE.BoxGeometry(0.042, 0.095, 0.22), matDark, 0, -0.015, -0.21);
    add(new THREE.BoxGeometry(0.034, 0.09, 0.045), matDark, 0, -0.08, -0.04, 0.22, 0, 0);
    add(new THREE.BoxGeometry(0.024, 0.024, 0.06), matEdge, 0, 0.07, 0.08);
  }

  // Optional cosmetic accessories
  if (skinCfg) {
    if (skinCfg.sight && skinCfg.sight !== 'iron' && !sil.startsWith('sniper_')) {
      add(new THREE.BoxGeometry(0.032, 0.034, 0.055), matEdge, 0, 0.082, 0.07);
      add(new THREE.BoxGeometry(0.012, 0.012, 0.006), matGlow, 0, 0.085, 0.07);
    }
    if (skinCfg.barrel === 'suppressor') {
      add(new THREE.CylinderGeometry(0.024, 0.024, 0.18, 7), matDark, 0, 0.02, sil.startsWith('pistol_') ? 0.28 : 0.64, Math.PI / 2);
    } else if (skinCfg.barrel === 'compensator') {
      add(new THREE.BoxGeometry(0.042, 0.042, 0.07), matEdge, 0, 0.02, sil.startsWith('pistol_') ? 0.24 : 0.58);
    }
    if (skinCfg.grip && skinCfg.grip !== 'none' && !sil.startsWith('pistol_')) {
      add(new THREE.BoxGeometry(0.028, 0.08, 0.032), matEdge, 0, -0.07, 0.28, skinCfg.grip === 'angled' ? 0.45 : 0, 0, 0);
    }
    if (skinCfg.charm && skinCfg.charm !== 'none') {
      const charmColor = skinCfg.charm === 'heart' ? '#ef4444' : skinCfg.charm === 'duck' ? '#facc15' : '#38bdf8';
      add(new THREE.BoxGeometry(0.03, 0.03, 0.03), new THREE.MeshBasicMaterial({ color: charmColor }), -0.048, -0.03, 0.02, 0.4, 0.5, 0);
    }
  }

  return root;
}

// ===== src/render/characterModel.js =====
// Stylized low-poly character builder (< 800 triangles) with Pro head target dot and team armband.

function buildCharacterModel(THREE, charLook, options = {}) {
  const ch = charLook || {};
  const teamColor = options.team === 'moon' ? '#38bdf8' : options.team === 'sun' ? '#f59e0b' : '#f59e0b';
  const isGirl = ch.body === 'girl';
  const root = new THREE.Group();

  const matSkin = new THREE.MeshLambertMaterial({ color: ch.skinTone || '#d8a47f' });
  const matOutfit = new THREE.MeshLambertMaterial({ color: ch.outfitColor || '#334155' });
  const matDark = new THREE.MeshLambertMaterial({ color: '#18181b' });
  const matShoes = new THREE.MeshLambertMaterial({ color: ch.shoes || '#111827' });
  const matHair = new THREE.MeshLambertMaterial({ color: ch.hairColor || '#1f2937' });
  const matBand = new THREE.MeshBasicMaterial({ color: teamColor });

  const add = (geo, mat, x, y, z, rx = 0, ry = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0);
    root.add(m);
    return m;
  };

  // Ground blob shadow (zero real-time shadow cost)
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 12),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.28, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  root.add(shadow);

  // Legs + shoes
  const legL = add(new THREE.BoxGeometry(0.17, 0.62, 0.17), matDark, -0.12, 0.43, 0);
  const legR = add(new THREE.BoxGeometry(0.17, 0.62, 0.17), matDark, 0.12, 0.43, 0);
  add(new THREE.BoxGeometry(0.18, 0.12, 0.24), matShoes, -0.12, 0.07, 0.03);
  add(new THREE.BoxGeometry(0.18, 0.12, 0.24), matShoes, 0.12, 0.07, 0.03);

  // Torso (outfit silhouette)
  const torsoW = isGirl ? 0.42 : 0.48;
  add(new THREE.BoxGeometry(torsoW, 0.62, 0.26), matOutfit, 0, 1.06, 0);
  if (ch.outfit === 'tactical_vest' || ch.outfit === 'army_uniform') {
    add(new THREE.BoxGeometry(torsoW + 0.04, 0.42, 0.30), matDark, 0, 1.08, 0);
  } else if (ch.outfit === 'suit') {
    add(new THREE.BoxGeometry(0.08, 0.40, 0.02), matBand, 0, 1.08, 0.14);
  }

  // Arms + Team armband
  add(new THREE.BoxGeometry(0.14, 0.48, 0.14), matOutfit, -(torsoW * 0.5 + 0.09), 1.06, 0.06, -0.35);
  add(new THREE.BoxGeometry(0.15, 0.10, 0.15), matBand, -(torsoW * 0.5 + 0.09), 1.14, 0.04, -0.35);
  add(new THREE.BoxGeometry(0.14, 0.48, 0.14), matOutfit, torsoW * 0.5 + 0.09, 1.04, 0.15, -0.65);

  // Backpack
  if (ch.backpack && ch.backpack !== 'none') {
    const bpCol = ch.backpack === 'jetpack_look' ? '#64748b' : '#27272a';
    add(new THREE.BoxGeometry(0.32, 0.38, 0.14), new THREE.MeshLambertMaterial({ color: bpCol }), 0, 1.08, -0.20);
  }

  // Head + face details
  add(new THREE.BoxGeometry(0.28, 0.28, 0.28), matSkin, 0, 1.54, 0);
  const eyeColor = ch.face === 2 ? '#38bdf8' : ch.face === 3 ? '#f59e0b' : '#0f172a';
  const matEye = new THREE.MeshBasicMaterial({ color: eyeColor });
  add(new THREE.BoxGeometry(0.05, 0.04, 0.02), matEye, -0.06, 1.56, 0.145);
  add(new THREE.BoxGeometry(0.05, 0.04, 0.02), matEye, 0.06, 1.56, 0.145);

  // Mask & Glasses
  if (ch.mask && ch.mask !== 'none') {
    const mCol = ch.mask === 'bandana' ? '#ef4444' : '#18181b';
    add(new THREE.BoxGeometry(0.29, 0.13, 0.29), new THREE.MeshLambertMaterial({ color: mCol }), 0, 1.46, 0.005);
  }
  if (ch.glasses && ch.glasses !== 'none') {
    const gCol = ch.glasses === 'visor' ? '#22d3ee' : '#09090b';
    add(new THREE.BoxGeometry(0.26, 0.07, 0.04), new THREE.MeshBasicMaterial({ color: gCol }), 0, 1.56, 0.155);
  }

  // Hair styles (8 variants)
  const hs = Number(ch.hairStyle) || 0;
  if (ch.headwear !== 'helmet') {
    add(new THREE.BoxGeometry(0.30, 0.09, 0.30), matHair, 0, 1.67, 0);
    if (hs % 4 === 1) add(new THREE.BoxGeometry(0.14, 0.12, 0.26), matHair, 0, 1.73, 0.02);
    if (hs % 4 === 2 || isGirl) add(new THREE.BoxGeometry(0.31, 0.24, 0.12), matHair, 0, 1.52, -0.12);
    if (hs >= 4) add(new THREE.BoxGeometry(0.12, 0.08, 0.16), matHair, 0, 1.68, 0.14);
  }

  // Headwear
  if (ch.headwear === 'cap' || ch.headwear === 'army_cap') {
    const cMat = new THREE.MeshLambertMaterial({ color: ch.headwear === 'army_cap' ? '#365314' : '#1e293b' });
    add(new THREE.BoxGeometry(0.31, 0.09, 0.31), cMat, 0, 1.70, 0);
    add(new THREE.BoxGeometry(0.26, 0.03, 0.16), cMat, 0, 1.67, 0.20);
  } else if (ch.headwear === 'beanie') {
    add(new THREE.BoxGeometry(0.31, 0.13, 0.31), new THREE.MeshLambertMaterial({ color: '#b45309' }), 0, 1.71, 0);
  } else if (ch.headwear === 'helmet') {
    add(new THREE.BoxGeometry(0.34, 0.16, 0.34), new THREE.MeshLambertMaterial({ color: '#334155' }), 0, 1.66, 0);
  }

  // Pro mode small visible head aim dot
  if (options.showProHeadDot) {
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 6, 6),
      new THREE.MeshBasicMaterial({ color: '#fde047' })
    );
    dot.position.set(0, 1.58, 0.16);
    root.add(dot);
  }

  // Lightweight Aura ring
  if (ch.aura && ch.aura !== 'none') {
    const auraMap = { fire: '#f97316', ice: '#38bdf8', lightning: '#facc15', rainbow: '#ec4899', stars: '#c084fc' };
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.42, 0.50, 14),
      new THREE.MeshBasicMaterial({ color: auraMap[ch.aura] || '#f59e0b', side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    ring.name = 'auraRing';
    root.add(ring);
  }

  // Equipped weapon
  const weaponDef = WEAPONS[options.weaponId || 'kestrel'] || WEAPONS.kestrel;
  const gun = buildWeaponMesh(THREE, weaponDef, options.weaponConfig || null);
  gun.position.set(0.18, 1.05, 0.32);
  gun.name = 'heldWeapon';
  root.add(gun);

  root.userData = { legL, legR, walkPhase: 0 };
  return root;
}

function animateCharacterModel(root, isMoving, speed, dt) {
  if (!root || !root.userData) return;
  const { legL, legR } = root.userData;
  if (isMoving) {
    root.userData.walkPhase += dt * Math.max(4, speed * 2.2);
    const s = Math.sin(root.userData.walkPhase) * 0.45;
    legL.rotation.x = s;
    legR.rotation.x = -s;
  } else {
    legL.rotation.x *= 0.8;
    legR.rotation.x *= 0.8;
  }
  const aura = root.getObjectByName('auraRing');
  if (aura) aura.rotation.z += dt * 1.4;
}

// ===== src/render/firstPersonRig.js =====
// First-person gloved hands & sleeves (~600 tris) + animated equipped weapon rig.

class FirstPersonRig {
  constructor(THREE, camera, save) {
    this.THREE = THREE;
    this.camera = camera;
    this.save = save;
    this.root = new THREE.Group();
    this.weaponPivot = new THREE.Group();
    this.leftArm = new THREE.Group();
    this.rightArm = new THREE.Group();
    this.weaponMesh = null;

    this.bobT = 0;
    this.recoilZ = 0;
    this.recoilPitch = 0;
    this.reloadT = 0;
    this.reloadDur = 0;
    this.swapT = 0;
    this.inspectT = 0;
    this.slashT = 0;
    this.boltT = 0;
    this.scopeBlend = 0;
    this.sideOffset = 0.24;

    this.buildHands();
    this.root.add(this.weaponPivot);
    camera.add(this.root);
  }

  buildHands() {
    const THREE = this.THREE;
    const ch = this.save.character || {};
    const matSleeve = new THREE.MeshLambertMaterial({ color: ch.outfitColor || '#334155' });
    const matSkin = new THREE.MeshLambertMaterial({ color: ch.skinTone || '#d8a47f' });
    const matGlove = new THREE.MeshLambertMaterial({ color: '#18181b' });

    const makeArm = (grp, isLeft) => {
      const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.085, 0.30), matSleeve);
      sleeve.position.set(0, 0, 0.16);
      const wrist = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.068, 0.05), matSkin);
      wrist.position.set(0, 0, 0.01);
      const glove = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.072, 0.095), matGlove);
      glove.position.set(0, 0, -0.05);
      grp.add(sleeve, wrist, glove);
      grp.position.set(isLeft ? -0.14 : 0.06, -0.09, 0.06);
      grp.rotation.y = isLeft ? 0.34 : -0.1;
    };

    makeArm(this.leftArm, true);
    makeArm(this.rightArm, false);
    this.weaponPivot.add(this.leftArm, this.rightArm);
  }

  setWeapon(weaponDef, weaponCfg) {
    if (this.weaponMesh) {
      this.weaponPivot.remove(this.weaponMesh);
      this.weaponMesh = null;
    }
    this.weaponMesh = buildWeaponMesh(this.THREE, weaponDef, weaponCfg);
    this.weaponMesh.rotation.y = Math.PI;
    this.weaponMesh.position.set(0, -0.01, -0.22);
    this.weaponPivot.add(this.weaponMesh);

    const pos = weaponCfg?.viewModelPos || 'right';
    this.sideOffset = pos === 'left' ? -0.24 : pos === 'center' ? 0.0 : 0.24;
    this.swapT = 0.3; // Quick 0.3s swap animation
    this.reloadT = 0;
    this.inspectT = 0;
  }

  triggerFire(isBoltOrPump = false) {
    this.recoilZ = 0.075;
    this.recoilPitch = 0.12;
    if (isBoltOrPump) this.boltT = 0.45;
  }

  triggerReload(duration) {
    this.reloadDur = Math.max(0.4, duration);
    this.reloadT = this.reloadDur;
  }

  triggerInspect() {
    this.inspectT = 1.1;
  }

  triggerSlash() {
    this.slashT = 0.38;
  }

  update(dt, moveSpeed, scoped) {
    this.bobT += dt * (moveSpeed > 0.4 ? 10 : 2.2);
    const amp = moveSpeed > 0.4 ? 0.014 : 0.003;

    this.recoilZ = Math.max(0, this.recoilZ - dt * 0.45);
    this.recoilPitch = Math.max(0, this.recoilPitch - dt * 0.8);
    if (this.swapT > 0) this.swapT = Math.max(0, this.swapT - dt);
    if (this.reloadT > 0) this.reloadT = Math.max(0, this.reloadT - dt);
    if (this.inspectT > 0) this.inspectT = Math.max(0, this.inspectT - dt);
    if (this.slashT > 0) this.slashT = Math.max(0, this.slashT - dt);
    if (this.boltT > 0) this.boltT = Math.max(0, this.boltT - dt);

    const targetScope = scoped ? 1 : 0;
    this.scopeBlend += (targetScope - this.scopeBlend) * Math.min(1, dt * 14);
    this.root.visible = this.scopeBlend < 0.85;

    const baseX = this.sideOffset * (1 - this.scopeBlend);
    const baseY = -0.22 - (this.swapT / 0.3) * 0.22;
    const baseZ = -0.34 + this.recoilZ;

    let rotX = this.recoilPitch;
    let rotY = 0;
    let rotZ = 0;

    // Reload animation: off-hand drops & inserts mag, weapon tilts
    if (this.reloadT > 0) {
      const p = Math.sin((1 - this.reloadT / this.reloadDur) * Math.PI);
      rotX -= p * 0.35;
      rotZ += p * 0.25;
      this.leftArm.position.y = -0.09 - p * 0.14;
      this.leftArm.position.z = 0.06 + p * 0.08;
    } else if (this.boltT > 0) {
      const b = Math.sin((this.boltT / 0.45) * Math.PI);
      this.leftArm.position.y = -0.09 + b * 0.06;
      this.leftArm.position.z = 0.06 - b * 0.10;
      rotZ += b * 0.16;
    } else {
      this.leftArm.position.set(-0.14, -0.09, 0.06);
    }

    if (this.inspectT > 0) {
      const ins = Math.sin((this.inspectT / 1.1) * Math.PI);
      rotY += ins * 0.7;
      rotZ -= ins * 0.35;
    }

    if (this.slashT > 0) {
      const sl = Math.sin((this.slashT / 0.38) * Math.PI);
      rotX -= sl * 0.9;
      rotY += sl * 0.6;
    }

    this.weaponPivot.position.set(
      baseX + Math.cos(this.bobT * 0.5) * amp,
      baseY + Math.sin(this.bobT) * amp,
      baseZ
    );
    this.weaponPivot.rotation.set(rotX, rotY, rotZ);
  }
}

// ===== src/render/mapBuilder.js =====
// Procedural low-poly map builder (< 15,000 visible tris, < 60 draw calls) for all 6 maps.

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildGameMap(THREE, scene, mapId, theme = 'day', seed = 1337) {
  const cfg = MAPS[mapId] || MAPS.yard;
  const pal = theme === 'night' ? cfg.night : cfg.day;
  scene.background = new THREE.Color(pal.sky);

  const world = {
    id: cfg.id,
    bounds: { minX: -cfg.size.x / 2, maxX: cfg.size.x / 2, minZ: -cfg.size.z / 2, maxZ: cfg.size.z / 2 },
    boxes: [],
    floors: [],
    spawnsSun: [],
    spawnsMoon: [],
    spawnsFfa: [],
    safeFallback: { x: 0, y: 0.1, z: 0 },
    group: new THREE.Group()
  };

  const matGround = new THREE.MeshLambertMaterial({ color: pal.ground });
  const matWall = new THREE.MeshLambertMaterial({ color: pal.wall });
  const matThin = new THREE.MeshLambertMaterial({ color: pal.thin });
  const matAccent = new THREE.MeshLambertMaterial({ color: pal.accent });

  // Ground plane
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(cfg.size.x, cfg.size.z), matGround);
  ground.rotation.x = -Math.PI / 2;
  world.group.add(ground);

  const addBox = (x, y, z, w, h, d, thin = false, accent = false) => {
    const mat = accent ? matAccent : thin ? matThin : matWall;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y + h / 2, z);
    world.group.add(mesh);
    world.boxes.push({
      minX: x - w / 2, maxX: x + w / 2,
      minY: y, maxY: y + h,
      minZ: z - d / 2, maxZ: z + d / 2,
      thin
    });
  };

  const addRamp = (x, z, w, d, y0, y1, axis = 'z') => {
    const steps = 6;
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const sh = y0 + (y1 - y0) * t;
      const sw = axis === 'x' ? w / steps : w;
      const sd = axis === 'z' ? d / steps : d;
      const sx = axis === 'x' ? x - w / 2 + sw * (i + 0.5) : x;
      const sz = axis === 'z' ? z - d / 2 + sd * (i + 0.5) : z;
      addBox(sx, 0, sz, sw + 0.04, Math.max(0.15, sh), sd + 0.04, false, true);
    }
    world.floors.push({
      minX: x - w / 2, maxX: x + w / 2,
      minZ: z - d / 2, maxZ: z + d / 2,
      topY: Math.max(y0, y1), y0, y1, rampAxis: axis
    });
  };

  // Perimeter walls
  const bx = cfg.size.x;
  const bz = cfg.size.z;
  addBox(0, 0, -bz / 2 - 0.5, bx + 2, 5, 1);
  addBox(0, 0, bz / 2 + 0.5, bx + 2, 5, 1);
  addBox(-bx / 2 - 0.5, 0, 0, 1, 5, bz);
  addBox(bx / 2 + 0.5, 0, 0, 1, 5, bz);

  if (cfg.id === 'yard') {
    // Symmetric three-lane Yard
    [-12, 12].forEach((x) => {
      addBox(x, 0, 0, 4, 3.2, 12);
      addBox(x, 0, -11, 5, 2.2, 2, true);
      addBox(x, 0, 11, 5, 2.2, 2, true);
    });
    addBox(0, 0, 0, 6, 2.6, 4, true, true);
    addBox(-4, 0, -6, 2, 1.4, 2, true);
    addBox(4, 0, 6, 2, 1.4, 2, true);
    addBox(-22, 0, -15, 6, 2.8, 2);
    addBox(22, 0, 15, 6, 2.8, 2);
    world.spawnsSun = [{ x: -24, y: 0, z: -19 }, { x: -16, y: 0, z: -20 }, { x: 0, y: 0, z: -20 }, { x: 16, y: 0, z: -20 }, { x: 24, y: 0, z: -19 }];
    world.spawnsMoon = [{ x: 24, y: 0, z: 19 }, { x: 16, y: 0, z: 20 }, { x: 0, y: 0, z: 20 }, { x: -16, y: 0, z: 20 }, { x: -24, y: 0, z: 19 }];
  } else if (cfg.id === 'maze') {
    // Seeded 9x9 grid maze with 3m walls and open center room
    const rng = mulberry32(seed || 1337);
    const cell = 5.4;
    const half = 4;
    for (let gx = -half; gx <= half; gx++) {
      for (let gz = -half; gz <= half; gz++) {
        if (Math.abs(gx) <= 1 && Math.abs(gz) <= 1) continue; // central open room
        if (Math.abs(gz) === half && Math.abs(gx) <= 1) continue; // team base openings
        if (rng() < 0.42) {
          addBox(gx * cell, 0, gz * cell, cell * 0.85, 3.0, cell * 0.85, rng() < 0.28);
        }
      }
    }
    world.spawnsSun = [{ x: -5, y: 0, z: -22 }, { x: 0, y: 0, z: -22 }, { x: 5, y: 0, z: -22 }, { x: -10, y: 0, z: -22 }, { x: 10, y: 0, z: -22 }];
    world.spawnsMoon = [{ x: 5, y: 0, z: 22 }, { x: 0, y: 0, z: 22 }, { x: -5, y: 0, z: 22 }, { x: 10, y: 0, z: 22 }, { x: -10, y: 0, z: 22 }];
  } else if (cfg.id === 'open_field') {
    // Big open flat arena with a few small ramps
    addRamp(-14, 0, 6, 8, 0.2, 1.5, 'z');
    addRamp(14, 0, 6, 8, 1.5, 0.2, 'z');
    addBox(0, 0, 0, 3, 1.2, 3, true, true);
    world.spawnsSun = [{ x: -24, y: 0, z: -27 }, { x: -12, y: 0, z: -27 }, { x: 0, y: 0, z: -27 }, { x: 12, y: 0, z: -27 }, { x: 24, y: 0, z: -27 }];
    world.spawnsMoon = [{ x: 24, y: 0, z: 27 }, { x: 12, y: 0, z: 27 }, { x: 0, y: 0, z: 27 }, { x: -12, y: 0, z: 27 }, { x: -24, y: 0, z: 27 }];
  } else if (cfg.id === 'warehouse') {
    // Crates & elevated catwalks
    addBox(-16, 0, 0, 6, 2.2, 24, false, false);
    addBox(16, 0, 0, 6, 2.2, 24, false, false);
    addRamp(-16, -15, 4, 6, 0.2, 2.2, 'z');
    addRamp(16, 15, 4, 6, 2.2, 0.2, 'z');
    addBox(-5, 0, -5, 3, 2.0, 3, true, true);
    addBox(5, 0, 5, 3, 2.0, 3, true, true);
    addBox(0, 0, 0, 4, 1.5, 4, true);
    world.spawnsSun = [{ x: -20, y: 0, z: -18 }, { x: -10, y: 0, z: -19 }, { x: 0, y: 0, z: -19 }, { x: 10, y: 0, z: -19 }, { x: 20, y: 0, z: -18 }];
    world.spawnsMoon = [{ x: 20, y: 0, z: 18 }, { x: 10, y: 0, z: 19 }, { x: 0, y: 0, z: 19 }, { x: -10, y: 0, z: 19 }, { x: -20, y: 0, z: 18 }];
  } else if (cfg.id === 'rooftops') {
    // Raised platforms, gaps, and connecting ramps
    addBox(0, 0, 0, 14, 1.8, 12, false, true);
    addRamp(-10, 0, 6, 4, 0.2, 1.8, 'x');
    addRamp(10, 0, 6, 4, 1.8, 0.2, 'x');
    addBox(-14, 0, -10, 8, 2.4, 6, true);
    addBox(14, 0, 10, 8, 2.4, 6, true);
    addBox(0, 1.8, 0, 3, 1.3, 2, true);
    world.spawnsSun = [{ x: -22, y: 0, z: -20 }, { x: -11, y: 0, z: -20 }, { x: 0, y: 0, z: -20 }, { x: 11, y: 0, z: -20 }, { x: 22, y: 0, z: -20 }];
    world.spawnsMoon = [{ x: 22, y: 0, z: 20 }, { x: 11, y: 0, z: 20 }, { x: 0, y: 0, z: 20 }, { x: -11, y: 0, z: 20 }, { x: -22, y: 0, z: 20 }];
  } else {
    // Canyon: long sightlines and stepped rock walls
    addBox(-18, 0, 0, 7, 4.2, 20);
    addBox(18, 0, 0, 7, 4.2, 20);
    addBox(0, 0, -8, 10, 2.2, 3, true);
    addBox(0, 0, 8, 10, 2.2, 3, true);
    addBox(-6, 0, 0, 3, 1.5, 4, true, true);
    addBox(6, 0, 0, 3, 1.5, 4, true, true);
    world.spawnsSun = [{ x: -28, y: 0, z: -21 }, { x: -14, y: 0, z: -21 }, { x: 0, y: 0, z: -21 }, { x: 14, y: 0, z: -21 }, { x: 28, y: 0, z: -21 }];
    world.spawnsMoon = [{ x: 28, y: 0, z: 21 }, { x: 14, y: 0, z: 21 }, { x: 0, y: 0, z: 21 }, { x: -14, y: 0, z: 21 }, { x: -28, y: 0, z: 21 }];
  }

  // FFA spawns (10+ spread across perimeter + mid edges)
  world.spawnsFfa = [
    ...world.spawnsSun,
    ...world.spawnsMoon,
    { x: -bx * 0.38, y: 0, z: 0 },
    { x: bx * 0.38, y: 0, z: 0 }
  ];
  world.safeFallback = world.spawnsSun[2] || { x: 0, y: 0.1, z: 0 };

  scene.add(world.group);
  return world;
}

// ===== src/render/fxPool.js =====
// Pooled tracers, sparks/puffs (no blood), and bullet-hole decals (max 40) to avoid GC spikes.

class FxPool {
  constructor(THREE, scene, perfMonitor) {
    this.THREE = THREE;
    this.scene = scene;
    this.perf = perfMonitor;
    this.particles = [];
    this.tracers = [];
    this.decals = [];
    this.decalIdx = 0;

    const pGeo = new THREE.BoxGeometry(0.06, 0.06, 0.06);
    for (let i = 0; i < 80; i++) {
      const m = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: '#fde047' }));
      m.visible = false;
      scene.add(m);
      this.particles.push({ mesh: m, vx: 0, vy: 0, vz: 0, life: 0 });
    }

    const dGeo = new THREE.PlaneGeometry(0.14, 0.14);
    const dMat = new THREE.MeshBasicMaterial({ color: '#09090b', side: THREE.DoubleSide, depthWrite: false });
    for (let i = 0; i < 40; i++) {
      const m = new THREE.Mesh(dGeo, dMat);
      m.visible = false;
      scene.add(m);
      this.decals.push(m);
    }

    for (let i = 0; i < 16; i++) {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, -1)
      ]);
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.8 }));
      line.visible = false;
      scene.add(line);
      this.tracers.push({ line, life: 0 });
    }
  }

  spawnTracer(ax, ay, az, bx, by, bz, color = '#fde047') {
    for (let i = 0; i < this.tracers.length; i++) {
      const t = this.tracers[i];
      if (t.life <= 0) {
        const pos = t.line.geometry.attributes.position;
        pos.setXYZ(0, ax, ay, az);
        pos.setXYZ(1, bx, by, bz);
        pos.needsUpdate = true;
        t.line.material.color.set(color || '#fde047');
        t.line.visible = true;
        t.life = 0.08;
        return;
      }
    }
  }

  spawnImpact(x, y, z, color = '#facc15', count = 5) {
    const cap = this.perf ? this.perf.getMaxParticles() : 80;
    let spawned = 0;
    for (let i = 0; i < cap && spawned < count; i++) {
      const p = this.particles[i];
      if (p.life <= 0) {
        p.mesh.position.set(x, y, z);
        p.mesh.material.color.set(color);
        p.mesh.visible = true;
        p.vx = (Math.random() - 0.5) * 4.5;
        p.vy = Math.random() * 3.5;
        p.vz = (Math.random() - 0.5) * 4.5;
        p.life = 0.28 + Math.random() * 0.14;
        spawned++;
      }
    }
  }

  spawnDecal(x, y, z, nx = 0, ny = 0, nz = 1) {
    const d = this.decals[this.decalIdx % 40];
    this.decalIdx++;
    d.position.set(x + nx * 0.02, y + ny * 0.02, z + nz * 0.02);
    d.lookAt(x + nx * 2, y + ny * 2, z + nz * 2);
    d.visible = true;
  }

  update(dt) {
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (p.life > 0) {
        p.life -= dt;
        p.vy -= 12 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        if (p.life <= 0) p.mesh.visible = false;
      }
    }
    for (let i = 0; i < this.tracers.length; i++) {
      const t = this.tracers[i];
      if (t.life > 0) {
        t.life -= dt;
        if (t.life <= 0) t.line.visible = false;
      }
    }
  }
}

// ===== src/game/combat.js =====
// Combat ruleset math: Normal vs Pro spread, jump, damage multipliers, armor, and hitscan resolution.

function getMovementRules(ruleset) {
  if (ruleset === 'pro') {
    return {
      jumpVel: 4.7,          // ~0.55 m height (gravity 20)
      jumpCooldown: 0.9,
      airControl: 0.30,
      landSlowTime: 0.30,
      landSlowMult: 0.70,
      walkMult: 0.55,
      crouchMult: 0.40,
      headHitboxScale: 0.85,
      aimAssist: 0
    };
  }
  return {
    jumpVel: 6.65,           // ~1.1 m height
    jumpCooldown: 0.4,
    airControl: 1.0,
    landSlowTime: 0,
    landSlowMult: 1.0,
    walkMult: 0.70,
    crouchMult: 0.55,
    headHitboxScale: 1.2,
    aimAssist: 0.30
  };
}

function computeSpreadDegrees(weapon, state, ruleset) {
  if (weapon.fireMode === 'melee') return 0;
  if (ruleset !== 'pro') {
    // Normal mode: zero spread while moving/jumping, tiny spray bloom only
    return Math.min(1.5, state.sprayCount * 0.12);
  }
  const sp = weapon.spread || { still: 0, walk: 0.4, run: 4.0, air: 7.0 };
  let base = sp.still;
  if (!state.grounded || state.landRecoverT > 0) {
    base = sp.air;
  } else if (state.speed > 2.8) {
    base = sp.run;
  } else if (state.stopRecoverT > 0) {
    base = sp.run * 0.65;
  } else if (state.walking && state.speed > 0.2) {
    base = sp.walk;
  }
  const spray = Math.min(5.0, state.sprayCount * 0.35);
  return base + spray;
}

function applySpreadToDir(dx, dy, dz, spreadDeg) {
  if (spreadDeg <= 0.001) return [dx, dy, dz];
  const rad = (spreadDeg * Math.PI) / 180;
  const rx = (Math.random() - 0.5) * 2 * rad;
  const ry = (Math.random() - 0.5) * 2 * rad;
  const nx = dx + rx;
  const ny = dy + ry;
  const nz = dz - (Math.abs(rx) + Math.abs(ry)) * 0.1;
  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

function computeShotDamage(weapon, zone, dist, passedThin, ruleset, mode, oneShot) {
  if (oneShot) return 999;

  // Sniper Shooter mode exact table: Body 80, Head 200, Wall pen 0.5 -> H100 / B40
  let raw = weapon.damage[zone] ?? weapon.damage.body;

  // Range falloff
  if (weapon.falloff && dist > weapon.falloff.start) {
    const t = Math.min(1, (dist - weapon.falloff.start) / Math.max(1, weapon.falloff.end - weapon.falloff.start));
    const mult = 1 - t * (1 - weapon.falloff.minMult);
    raw *= mult;
  }

  if (ruleset === 'pro' && mode !== 'sniper_shooter') {
    if (zone === 'body') raw *= 0.75;
    else if (zone === 'leg') raw *= 0.70;
  }

  if (passedThin) {
    raw *= (weapon.penetration ?? 0.5);
  }

  return Math.max(1, Math.round(raw));
}

function applyDamageToTarget(target, dmg, zone, mode, ruleset, oneShot) {
  if (!target.alive) return { killed: false, applied: 0 };

  let remaining = dmg;

  // Sniper Shooter bonus HP takes damage first
  if (target.bonusHp > 0) {
    const absorb = Math.min(target.bonusHp, remaining);
    target.bonusHp -= absorb;
    remaining -= absorb;
  }

  // Arena Strike armor absorbs 60% until depleted
  if (remaining > 0 && target.armor > 0) {
    const absorbed = Math.min(target.armor, Math.round(remaining * 0.6));
    target.armor -= absorbed;
    remaining -= absorbed;
  }

  let nextHp = target.hp - remaining;

  // Sniper Shooter + Pro rule: body/leg shots never kill and stop at min 30 HP
  if (!oneShot && mode === 'sniper_shooter' && ruleset === 'pro' && zone !== 'head') {
    nextHp = Math.max(30, nextHp);
  }

  target.hp = Math.max(0, nextHp);
  target.lastDamagedAt = performance.now();

  if (target.hp <= 0) {
    target.alive = false;
    return { killed: true, applied: dmg };
  }
  return { killed: false, applied: dmg };
}

function fireHitscanRay(origin, dir, shooter, actors, world, weapon, ruleset, mode, oneShot) {
  const worldHit = raycastWorld(origin.x, origin.y, origin.z, dir[0], dir[1], dir[2], world, weapon.fireMode === 'melee' ? 2.4 : 180);
  const headScale = ruleset === 'pro' ? 0.85 : 1.2;

  let best = null;
  for (let i = 0; i < actors.length; i++) {
    const a = actors[i];
    if (a.id === shooter.id || !a.alive) continue;
    if (mode === 'arena_strike' && a.team === shooter.team) continue; // No friendly fire
    const hit = raycastActorHit(origin.x, origin.y, origin.z, dir[0], dir[1], dir[2], a, worldHit.maxDist, headScale);
    if (hit && (!best || hit.dist < best.dist)) {
      best = hit;
    }
  }

  if (best) {
    const passedThin = worldHit.passedThin && worldHit.hitWallDist > 0 && worldHit.hitWallDist < best.dist;
    const dmg = computeShotDamage(weapon, best.zone, best.dist, passedThin, ruleset, mode, oneShot);
    return {
      hitActor: best.actor,
      zone: best.zone,
      dist: best.dist,
      passedThin,
      dmg,
      endPos: {
        x: origin.x + dir[0] * best.dist,
        y: origin.y + dir[1] * best.dist,
        z: origin.z + dir[2] * best.dist
      }
    };
  }

  const endD = worldHit.hitWallDist > 0 ? worldHit.hitWallDist : Math.min(80, worldHit.maxDist);
  return {
    hitActor: null,
    dist: endD,
    hitWall: worldHit.hitWallDist > 0,
    endPos: {
      x: origin.x + dir[0] * endD,
      y: origin.y + dir[1] * endD,
      z: origin.z + dir[2] * endD
    }
  };
}

// ===== src/game/hud.js =====
// Multi-touch pointer HUD, customizable crosshair, kill marker SVG, personal kill feed, and closed-by-default Stats panel.

function renderKillMarkerSvg(shape, color = '#f59e0b', size = 48) {
  const shapes = {
    star_burst: `<polygon points="24,2 29,16 44,16 32,25 36,40 24,31 12,40 16,25 4,16 19,16" fill="${color}"/>`,
    skull: `<circle cx="24" cy="20" r="13" fill="${color}"/><rect x="17" y="29" width="14" height="9" rx="2" fill="${color}"/><circle cx="19" cy="19" r="3" fill="#0b1020"/><circle cx="29" cy="19" r="3" fill="#0b1020"/>`,
    crosshair: `<circle cx="24" cy="24" r="14" stroke="${color}" stroke-width="4" fill="none"/><line x1="24" y1="4" x2="24" y2="44" stroke="${color}" stroke-width="3"/><line x1="4" y1="24" x2="44" y2="24" stroke="${color}" stroke-width="3"/>`,
    diamond: `<polygon points="24,3 44,24 24,45 4,24" fill="${color}"/>`,
    crown: `<polygon points="6,36 10,12 18,22 24,8 30,22 38,12 42,36" fill="${color}"/>`,
    bolt: `<polygon points="27,3 11,26 22,26 18,45 37,20 26,20" fill="${color}"/>`,
    flame: `<path d="M24,3 C34,15 39,24 35,35 C32,42 16,42 13,35 C9,25 18,16 24,3 Z" fill="${color}"/>`,
    snowflake: `<g stroke="${color}" stroke-width="3"><line x1="24" y1="4" x2="24" y2="44"/><line x1="7" y1="14" x2="41" y2="34"/><line x1="41" y1="14" x2="7" y2="34"/></g>`,
    heart: `<path d="M24,41 C10,30 6,21 9,14 C12,8 20,9 24,15 C28,9 36,8 39,14 C42,21 38,30 24,41 Z" fill="${color}"/>`,
    ring: `<circle cx="24" cy="24" r="16" stroke="${color}" stroke-width="5" fill="none"/>`
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48">${shapes[shape] || shapes.star_burst}</svg>`;
}

class GameHud {
  constructor(root, save, modeInfo, callbacks) {
    this.root = root;
    this.save = save;
    this.modeInfo = modeInfo; // { mode, ruleset, oneShot }
    this.cb = callbacks;
    this.lang = save.language;
    this.input = {
      moveX: 0, moveY: 0,
      lookDX: 0, lookDY: 0,
      firing: false,
      walking: false
    };
    this.joyPid = null;
    this.lookPid = null;
    this.firePids = new Set();
    this.joyOrigin = { x: 0, y: 0 };
    this.lastLook = new Map();
    this.statsOpen = false;
    this.buildDom();
    this.bindPointers();
  }

  buildDom() {
    const l = this.save.hudLayout || DEFAULT_HUD_LAYOUT;
    const isPro = this.modeInfo.ruleset === 'pro';
    const isArena = this.modeInfo.mode === 'arena_strike';
    const ch = this.save.settings.crosshair;
    const doubleFire = this.save.settings.doubleFire;

    const posStyle = (k, basePx = 56) => {
      const cfg = l[k] || DEFAULT_HUD_LAYOUT[k];
      const sz = Math.round(basePx * (cfg.size || 1));
      return `left:${cfg.x}%;top:${cfg.y}%;width:${sz}px;height:${sz}px;`;
    };

    this.root.innerHTML = `
      <div id="hud-scope-vig" class="hud-scope-vignette hidden"></div>
      <svg id="hud-scope-lines" class="hud-scope-lines hidden" viewBox="0 0 100 100" preserveAspectRatio="none">
        <line x1="50" y1="0" x2="50" y2="100" stroke="#000" stroke-width="0.25"/>
        <line x1="0" y1="50" x2="100" y2="50" stroke="#000" stroke-width="0.25"/>
      </svg>

      <div id="hud-dmg-dir" class="hud-dmg-dir hidden"></div>
      <div id="hud-hitmarker" class="hud-crosshair hidden" style="font-size:24px;font-weight:900;color:#fff;">✕</div>

      <div id="hud-crosshair" class="hud-crosshair"></div>

      <button id="hud-quit" class="hud-quit-btn hud-interactive" aria-label="Quit"><span class="hud-quit-inner">✕</span></button>
      <div id="hud-top-center" class="hud-top-center"></div>
      <button id="hud-stats" class="hud-stats-btn hud-interactive" aria-label="Stats"><span class="hud-stats-inner">☰</span></button>

      <div id="hud-slots" class="hud-slots hud-interactive">
        <button data-slot="1" class="hud-slot-btn active">1</button>
        <button data-slot="2" class="hud-slot-btn">2</button>
        <button data-slot="3" class="hud-slot-btn">3</button>
      </div>

      <div id="hud-killfeed" class="hud-killfeed"></div>
      <div id="hud-banner" class="hud-banner hidden"></div>
      <div id="hud-net-banner" class="hud-net-banner hidden"></div>

      <div class="hud-vitals">
        <div id="hud-bonus-wrap" class="hidden" style="display:flex;align-items:center;gap:6px;">
          <div class="hud-bar-bg" style="height:6px;"><div id="hud-bonus-fill" class="hud-bonus-fill" style="width:0%"></div></div>
          <span id="hud-bonus-sec" style="font-size:11px;color:#38bdf8;font-weight:800;">10s</span>
        </div>
        <div class="hud-bar-bg"><div id="hud-hp-fill" class="hud-hp-fill" style="width:100%"></div></div>
        <div id="hud-hp-text" style="font-size:12px;font-weight:800;">HP 100</div>
        <div id="hud-armor-wrap" class="${isArena ? '' : 'hidden'}">
          <div class="hud-bar-bg" style="height:5px;"><div id="hud-armor-fill" class="hud-armor-fill" style="width:0%"></div></div>
        </div>
        <div id="hud-money-text" class="${isArena ? '' : 'hidden'}" style="font-size:12px;color:#4ade80;font-weight:800;">$900</div>
      </div>

      <div id="hud-ammo" class="hud-ammo">25 / 75</div>
      <div id="hud-perf" class="hud-perf ${this.save.settings.showFpsPing ? '' : 'hidden'}">30 FPS</div>

      <button id="hud-buy-btn" class="btn btn-primary hud-interactive hidden" style="position:absolute;top:54px;left:50%;transform:translateX(-50%);">${t('hud_buy_btn', this.lang)}</button>

      <!-- Touch Controls -->
      <div id="ctrl-joy" class="hud-joystick-base hud-interactive" style="left:${(l.joystick || DEFAULT_HUD_LAYOUT.joystick).x}%;top:${(l.joystick || DEFAULT_HUD_LAYOUT.joystick).y}%;">
        <div id="ctrl-joy-knob" class="hud-joystick-knob"></div>
      </div>
      ${isPro ? `<button id="ctrl-walk" class="hud-ctrl hud-interactive" style="${posStyle('walk', 52)}">WALK</button>` : ''}
      ${doubleFire ? `<button id="ctrl-fire-l" class="hud-ctrl fire hud-interactive" style="${posStyle('fireLeft', 64)}">FIRE</button>` : ''}
      <button id="ctrl-fire" class="hud-ctrl fire hud-interactive" style="${posStyle('fire', 74)}">
        <span id="ctrl-fire-label">FIRE</span>
      </button>
      <button id="ctrl-jump" class="hud-ctrl hud-interactive" style="${posStyle('jump', 54)}">JUMP</button>
      <button id="ctrl-scope" class="hud-ctrl hud-interactive" style="${posStyle('scope', 54)}">SCOPE</button>
      <button id="ctrl-reload" class="hud-ctrl hud-interactive" style="${posStyle('reload', 50)}">RELOAD</button>
      <button id="ctrl-crouch" class="hud-ctrl hud-interactive" style="${posStyle('crouch', 48)}">CROUCH</button>
    `;

    this.drawCrosshair(ch);
  }

  drawCrosshair(ch) {
    const el = document.getElementById('hud-crosshair');
    if (!el || !ch) return;
    const sz = ch.size || 8;
    const gap = ch.gap || 4;
    const col = ch.color || '#22c55e';
    const sh = ch.outline ? 'drop-shadow(0 0 1px #000)' : '';
    const dot = ch.dot ? `<circle cx="24" cy="24" r="1.5" fill="${col}"/>` : '';
    const lines = ch.style === 'dot' ? '' : `
      <line x1="24" y1="${24 - gap - sz}" x2="24" y2="${24 - gap}" stroke="${col}" stroke-width="2"/>
      <line x1="24" y1="${24 + gap}" x2="24" y2="${24 + gap + sz}" stroke="${col}" stroke-width="2"/>
      <line x1="${24 - gap - sz}" y1="24" x2="${24 - gap}" y2="24" stroke="${col}" stroke-width="2"/>
      <line x1="${24 + gap}" y1="24" x2="${24 + gap + sz}" y2="24" stroke="${col}" stroke-width="2"/>
    `;
    el.innerHTML = `<svg width="48" height="48" viewBox="0 0 48 48" style="filter:${sh}">${lines}${dot}</svg>`;
  }

  bindPointers() {
    const root = this.root;
    const joy = document.getElementById('ctrl-joy');
    const knob = document.getElementById('ctrl-joy-knob');

    const updateJoy = (cx, cy) => {
      const dx = cx - this.joyOrigin.x;
      const dy = cy - this.joyOrigin.y;
      const maxR = 42;
      const dist = Math.hypot(dx, dy);
      const scale = dist > maxR ? maxR / dist : 1;
      const nx = (dx * scale) / maxR;
      const ny = (dy * scale) / maxR;
      this.input.moveX = nx;
      this.input.moveY = ny;
      knob.style.transform = `translate(calc(-50% + ${dx * scale}px), calc(-50% + ${dy * scale}px))`;
    };

    joy.onpointerdown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.joyPid = e.pointerId;
      const r = joy.getBoundingClientRect();
      this.joyOrigin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      joy.setPointerCapture?.(e.pointerId);
      updateJoy(e.clientX, e.clientY);
    };

    const bindFire = (btn) => {
      if (!btn) return;
      btn.onpointerdown = (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.firePids.add(e.pointerId);
        this.lastLook.set(e.pointerId, { x: e.clientX, y: e.clientY });
        this.input.firing = true;
        btn.setPointerCapture?.(e.pointerId);
      };
    };
    bindFire(document.getElementById('ctrl-fire'));
    bindFire(document.getElementById('ctrl-fire-l'));

    const walkBtn = document.getElementById('ctrl-walk');
    if (walkBtn) {
      walkBtn.onpointerdown = (e) => { e.preventDefault(); e.stopPropagation(); this.input.walking = true; walkBtn.classList.add('active-toggle'); };
      walkBtn.onpointerup = (e) => { e.stopPropagation(); this.input.walking = false; walkBtn.classList.remove('active-toggle'); };
      walkBtn.onpointercancel = () => { this.input.walking = false; walkBtn.classList.remove('active-toggle'); };
    }

    document.getElementById('ctrl-jump').onpointerdown = (e) => { e.preventDefault(); e.stopPropagation(); this.cb.onJump(); };
    document.getElementById('ctrl-scope').onpointerdown = (e) => { e.preventDefault(); e.stopPropagation(); this.cb.onScope(); };
    document.getElementById('ctrl-reload').onpointerdown = (e) => { e.preventDefault(); e.stopPropagation(); this.cb.onReload(); };
    document.getElementById('ctrl-crouch').onpointerdown = (e) => {
      e.preventDefault(); e.stopPropagation();
      const active = this.cb.onCrouch();
      e.currentTarget.classList.toggle('active-toggle', active);
    };

    root.querySelectorAll('[data-slot]').forEach((b) => {
      b.onpointerdown = (e) => {
        e.preventDefault(); e.stopPropagation();
        const slot = Number(b.getAttribute('data-slot'));
        this.cb.onSlot(slot);
      };
    });

    document.getElementById('hud-quit').onclick = () => this.cb.onQuitRequest();
    document.getElementById('hud-stats').onclick = () => this.cb.onToggleStats();
    document.getElementById('hud-buy-btn').onclick = () => this.cb.onOpenBuy();

    // Right-half drag look + fire-while-dragging
    const gameHost = document.getElementById('game-canvas-host');
    const onGlobalDown = (e) => {
      if (e.target.closest('.hud-interactive')) return;
      if (e.clientX >= window.innerWidth * 0.42 || this.save.settings.leftHanded) {
        this.lookPid = e.pointerId;
        this.lastLook.set(e.pointerId, { x: e.clientX, y: e.clientY });
      } else if (this.save.settings.floatingJoystick && this.joyPid === null) {
        this.joyPid = e.pointerId;
        this.joyOrigin = { x: e.clientX, y: e.clientY };
        updateJoy(e.clientX, e.clientY);
      }
    };

    const onGlobalMove = (e) => {
      if (e.pointerId === this.joyPid) {
        updateJoy(e.clientX, e.clientY);
        return;
      }
      if (e.pointerId === this.lookPid || this.firePids.has(e.pointerId)) {
        const prev = this.lastLook.get(e.pointerId);
        if (prev) {
          this.input.lookDX += e.clientX - prev.x;
          this.input.lookDY += e.clientY - prev.y;
        }
        this.lastLook.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
    };

    const onGlobalUp = (e) => {
      if (e.pointerId === this.joyPid) {
        this.joyPid = null;
        this.input.moveX = 0;
        this.input.moveY = 0;
        knob.style.transform = 'translate(-50%, -50%)';
      }
      if (e.pointerId === this.lookPid) this.lookPid = null;
      if (this.firePids.has(e.pointerId)) {
        this.firePids.delete(e.pointerId);
        if (this.firePids.size === 0) this.input.firing = false;
      }
      this.lastLook.delete(e.pointerId);
    };

    gameHost.addEventListener('pointerdown', onGlobalDown);
    window.addEventListener('pointermove', onGlobalMove);
    window.addEventListener('pointerup', onGlobalUp);
    window.addEventListener('pointercancel', onGlobalUp);

    this.cleanupFns = () => {
      gameHost.removeEventListener('pointerdown', onGlobalDown);
      window.removeEventListener('pointermove', onGlobalMove);
      window.removeEventListener('pointerup', onGlobalUp);
      window.removeEventListener('pointercancel', onGlobalUp);
    };
  }

  consumeLookDelta() {
    const dx = this.input.lookDX;
    const dy = this.input.lookDY;
    this.input.lookDX = 0;
    this.input.lookDY = 0;
    return { dx, dy };
  }

  updateVitals(p, sniperBoltFrac = 1, activeSlot = 1) {
    const hpPct = Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100));
    document.getElementById('hud-hp-fill').style.width = `${hpPct}%`;
    document.getElementById('hud-hp-text').textContent = `HP ${Math.ceil(p.hp)}${p.armor > 0 ? ` (+${Math.ceil(p.armor)})` : ''}`;

    const arFill = document.getElementById('hud-armor-fill');
    if (arFill) arFill.style.width = `${Math.min(100, (p.armor / 50) * 100)}%`;

    const bonusWrap = document.getElementById('hud-bonus-wrap');
    if (p.bonusHp > 0 && p.bonusTimer > 0) {
      bonusWrap.classList.remove('hidden');
      document.getElementById('hud-bonus-fill').style.width = `${(p.bonusHp / 50) * 100}%`;
      document.getElementById('hud-bonus-sec').textContent = `${Math.ceil(p.bonusTimer)}s`;
    } else {
      bonusWrap.classList.add('hidden');
    }

    const moneyEl = document.getElementById('hud-money-text');
    if (moneyEl) moneyEl.textContent = `$${p.money}`;

    const w = p.currentWeapon;
    const ammoEl = document.getElementById('hud-ammo');
    if (w) {
      if (w.fireMode === 'melee') ammoEl.textContent = w.name;
      else if (p.reloadingT > 0) ammoEl.textContent = 'RELOADING...';
      else if (p.mag === 0) ammoEl.innerHTML = `<span style="color:#ef4444">${t('hud_reload_warn', this.lang)}</span> 0 / ${p.reserve}`;
      else ammoEl.textContent = `${p.mag} / ${p.reserve}`;
    }

    this.root.querySelectorAll('[data-slot]').forEach((b) => {
      b.classList.toggle('active', Number(b.getAttribute('data-slot')) === activeSlot);
    });

    const fireLabel = document.getElementById('ctrl-fire-label');
    if (fireLabel) {
      fireLabel.textContent = sniperBoltFrac < 1 ? `${Math.ceil((1 - sniperBoltFrac) * 4)}s` : 'FIRE';
    }
  }

  updateMatchHeader(text) {
    document.getElementById('hud-top-center').textContent = text;
  }

  setScope(zoom) {
    const scoped = zoom > 1.05;
    document.getElementById('hud-scope-vig').classList.toggle('hidden', !scoped);
    document.getElementById('hud-scope-lines').classList.toggle('hidden', !scoped);
  }

  setBuyVisible(vis) {
    document.getElementById('hud-buy-btn').classList.toggle('hidden', !vis);
  }

  pushPersonalKillFeed(line) {
    const kf = document.getElementById('hud-killfeed');
    const div = document.createElement('div');
    div.className = 'killfeed-line';
    div.textContent = line;
    kf.prepend(div);
    while (kf.children.length > 3) kf.lastChild.remove();
    setTimeout(() => div.remove(), 4200);
  }

  showHitMarker(headshot = false, wallbang = false) {
    const el = document.getElementById('hud-hitmarker');
    el.style.color = headshot ? '#ef4444' : wallbang ? '#38bdf8' : '#ffffff';
    el.classList.remove('hidden');
    clearTimeout(this.hmTimer);
    this.hmTimer = setTimeout(() => el.classList.add('hidden'), 140);
  }

  showKillBanner(tags = []) {
    const km = this.save.settings.killMarker;
    const b = document.getElementById('hud-banner');
    const svg = renderKillMarkerSvg(km.shape, km.color, Math.round(48 * (km.size || 1)));
    b.innerHTML = `${svg}<div style="font-weight:900;font-size:13px;color:${km.color}">${tags.slice(0, 3).join(' • ')}</div>`;
    b.classList.remove('hidden');
    clearTimeout(this.kbTimer);
    this.kbTimer = setTimeout(() => b.classList.add('hidden'), 1800);
  }

  showDamageFlash() {
    const el = document.getElementById('hud-dmg-dir');
    el.style.borderColor = 'rgba(239, 68, 68, 0.85)';
    el.classList.remove('hidden');
    clearTimeout(this.dfTimer);
    this.dfTimer = setTimeout(() => el.classList.add('hidden'), 240);
  }

  showDamageNumber(amount, isHead = false) {
    const el = document.createElement('div');
    el.textContent = `-${Math.round(amount)}`;
    el.style.cssText = `position:absolute;left:${50 + (Math.random() - 0.5) * 6}%;top:${43 + (Math.random() - 0.5) * 4}%;transform:translate(-50%,-50%);font-size:${isHead ? 18 : 14}px;font-weight:900;color:${isHead ? '#f87171' : '#facc15'};text-shadow:0 1px 4px #000;pointer-events:none;transition:transform 0.45s ease,opacity 0.45s ease;z-index:26;`;
    this.root.appendChild(el);
    requestAnimationFrame(() => {
      el.style.transform = 'translate(-50%,-150%)';
      el.style.opacity = '0';
    });
    setTimeout(() => el.remove(), 480);
  }

  setNetStatus(msg) {
    const el = document.getElementById('hud-net-banner');
    if (!msg) el.classList.add('hidden');
    else { el.textContent = msg; el.classList.remove('hidden'); }
  }

  setPerfText(text) {
    const el = document.getElementById('hud-perf');
    if (el) el.textContent = text;
  }

  destroy() {
    if (this.cleanupFns) this.cleanupFns();
    this.root.innerHTML = '';
  }
}

// ===== src/game/layoutEditor.js =====
// Interactive HUD Layout Editor: drag & resize every control, Reset, and Left-Handed preset.

const LABELS = {
  joystick: 'MOVE',
  fire: 'FIRE',
  fireLeft: 'FIRE L',
  jump: 'JUMP',
  scope: 'SCOPE',
  reload: 'RELOAD',
  crouch: 'CROUCH',
  walk: 'WALK'
};

function openLayoutEditor(onClose) {
  const modal = document.getElementById('modal-layer');
  const save = loadSave();
  const lang = save.language;
  let selectedKey = 'fire';

  const render = () => {
    const layout = loadSave().hudLayout;
    modal.classList.remove('hidden');
    modal.innerHTML = `
      <div style="position:fixed;inset:0;background:rgba(7,11,22,0.94);display:flex;flex-direction:column;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 24px;background:rgba(15,23,42,0.95);border-bottom:1px solid var(--panel-border);z-index:3;">
          <div style="display:flex;gap:8px;align-items:center;">
            <button id="le-reset" class="btn">Reset</button>
            <button id="le-left" class="btn">Left-Handed</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span style="font-size:12px">Size (${Math.round((layout[selectedKey]?.size || 1) * 100)}%)</span>
            <input id="le-size" type="range" min="70" max="150" value="${Math.round((layout[selectedKey]?.size || 1) * 100)}">
            <button id="le-done" class="btn btn-primary">${t('close', lang)}</button>
          </div>
        </div>
        <div id="le-canvas" style="position:relative;flex:1;overflow:hidden;">
          ${Object.keys(LABELS).map((k) => {
            const it = layout[k] || DEFAULT_HUD_LAYOUT[k];
            const sz = Math.round(56 * (it.size || 1));
            const active = k === selectedKey ? 'border-color:#f59e0b;background:rgba(245,158,11,0.35);' : '';
            return `<div data-key="${k}" class="hud-ctrl" style="left:${it.x}%;top:${it.y}%;width:${sz}px;height:${sz}px;cursor:grab;${active}">${LABELS[k]}</div>`;
          }).join('')}
        </div>
      </div>
    `;

    const canvas = document.getElementById('le-canvas');
    let dragKey = null;

    canvas.querySelectorAll('[data-key]').forEach((el) => {
      el.onpointerdown = (e) => {
        e.preventDefault();
        dragKey = el.getAttribute('data-key');
        selectedKey = dragKey;
        el.setPointerCapture?.(e.pointerId);
      };
    });

    canvas.onpointermove = (e) => {
      if (!dragKey) return;
      const r = canvas.getBoundingClientRect();
      const px = Math.max(4, Math.min(96, ((e.clientX - r.left) / r.width) * 100));
      const py = Math.max(8, Math.min(94, ((e.clientY - r.top) / r.height) * 100));
      updateSave((s) => {
        s.hudLayout[dragKey].x = Math.round(px * 10) / 10;
        s.hudLayout[dragKey].y = Math.round(py * 10) / 10;
      });
      const el = canvas.querySelector(`[data-key="${dragKey}"]`);
      if (el) {
        el.style.left = `${px}%`;
        el.style.top = `${py}%`;
      }
    };

    canvas.onpointerup = () => {
      if (dragKey) {
        dragKey = null;
        render();
      }
    };

    document.getElementById('le-size').oninput = (e) => {
      const val = Number(e.target.value) / 100;
      updateSave((s) => { s.hudLayout[selectedKey].size = val; });
      const el = canvas.querySelector(`[data-key="${selectedKey}"]`);
      if (el) {
        const sz = Math.round(56 * val);
        el.style.width = `${sz}px`;
        el.style.height = `${sz}px`;
      }
    };

    document.getElementById('le-reset').onclick = () => {
      updateSave((s) => {
        s.hudLayout = JSON.parse(JSON.stringify(DEFAULT_HUD_LAYOUT));
        s.settings.leftHanded = false;
      });
      render();
    };

    document.getElementById('le-left').onclick = () => {
      updateSave((s) => {
        s.hudLayout = JSON.parse(JSON.stringify(LEFT_HANDED_HUD_LAYOUT));
        s.settings.leftHanded = true;
      });
      render();
    };

    document.getElementById('le-done').onclick = () => {
      modal.classList.add('hidden');
      if (onClose) onClose();
    };
  };

  render();
}

// ===== src/game/buyMenu.js =====
// Arena Strike Buy Menu: weapon categories, prices, stat bars, armor, Buy Last Loadout, and Drop Primary.

function openBuyMenu(player, lang, teammates, callbacks) {
  const modal = document.getElementById('modal-layer');
  let activeCat = 'rifle';

  const render = () => {
    modal.classList.remove('hidden');
    const cats = WEAPON_CATEGORIES.filter((c) => c !== 'melee');
    const items = getShopWeapons().filter((w) => w.category === activeCat);

    modal.innerHTML = `
      <div class="modal-card" style="width:min(760px,94vw);">
        <div class="row-between">
          <div>
            <strong style="font-size:18px;color:#4ade80">$${player.money}</strong>
            <span style="font-size:12px;color:var(--muted);margin-inline-start:10px">${t('hud_buy_phase', lang)}</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button id="buy-last" class="btn">${t('buy_last', lang)}</button>
            <button id="buy-drop" class="btn" ${player.primaryId ? '' : 'disabled'}>${t('buy_drop', lang)}</button>
            <button id="buy-close" class="btn btn-primary">${t('close', lang)}</button>
          </div>
        </div>

        <div class="tab-row" style="margin:10px 0;">
          ${cats.map((c) => `<button data-cat="${c}" class="btn ${c === activeCat ? 'btn-primary' : ''}">${c.toUpperCase()}</button>`).join('')}
        </div>

        <div class="buy-grid">
          ${items.map((w) => {
            const owned = player.primaryId === w.id || player.sidearmId === w.id;
            const afford = player.money >= w.price;
            const dmgPct = Math.min(100, Math.round((w.damage.head / 250) * 100));
            const rofPct = Math.min(100, Math.round((0.12 / Math.max(0.07, w.fireInterval)) * 60));
            return `
              <button data-wid="${w.id}" class="buy-item ${!afford && !owned ? 'cant-afford' : ''}" ${!afford && !owned ? 'disabled' : ''}>
                <div class="row-between">
                  <strong>${w.name}</strong>
                  <span style="color:${owned ? '#4ade80' : afford ? '#facc15' : '#ef4444'}">${owned ? 'EQUIPPED' : w.price === 0 ? 'FREE' : '$' + w.price}</span>
                </div>
                <div style="font-size:11px;color:var(--muted)">H:${w.damage.head} B:${w.damage.body} • ${w.magSize}</div>
                <div class="stat-mini-bar"><div style="width:${dmgPct}%"></div></div>
                <div class="stat-mini-bar"><div style="width:${rofPct}%;background:#38bdf8"></div></div>
              </button>
            `;
          }).join('')}
        </div>

        <div class="grid-2" style="margin-top:10px;">
          ${Object.values(ARMOR).map((ar) => {
            const afford = player.money >= ar.price && player.armor < ar.amount;
            return `
              <button data-armor="${ar.id}" class="buy-item ${!afford ? 'cant-afford' : ''}" ${!afford ? 'disabled' : ''}>
                <div class="row-between">
                  <strong>${t(ar.nameKey, lang)}</strong>
                  <span style="color:#38bdf8">$${ar.price}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    modal.querySelectorAll('[data-cat]').forEach((b) => {
      b.onclick = () => { activeCat = b.getAttribute('data-cat'); audio.playClick(1.0); render(); };
    });

    modal.querySelectorAll('[data-wid]').forEach((b) => {
      b.onclick = () => {
        const wid = b.getAttribute('data-wid');
        if (callbacks.onBuyWeapon(wid)) { audio.playClick(1.2); render(); }
      };
    });

    modal.querySelectorAll('[data-armor]').forEach((b) => {
      b.onclick = () => {
        const aid = b.getAttribute('data-armor');
        if (callbacks.onBuyArmor(aid)) { audio.playClick(1.15); render(); }
      };
    });

    document.getElementById('buy-last').onclick = () => {
      if (callbacks.onBuyLast()) { audio.playClick(1.2); render(); }
    };

    document.getElementById('buy-drop').onclick = () => {
      if (callbacks.onDropToTeammate(teammates)) { audio.playClick(0.9); render(); }
    };

    document.getElementById('buy-close').onclick = () => {
      modal.classList.add('hidden');
      callbacks.onClose();
    };
  };

  render();
}

// ===== src/game/bots.js =====
// AI bots for Arena Strike (5v5 economy + cover/peek) and Sniper Shooter (noob1.. FFA).
// Bots never see or shoot through walls before spotting a target via raycast LOS.

const DIFF_PARAMS = {
  easy:   { reactMs: 680, aimJitter: 0.14, speedMult: 0.82 },
  normal: { reactMs: 420, aimJitter: 0.09, speedMult: 0.92 },
  hard:   { reactMs: 250, aimJitter: 0.05, speedMult: 1.0 },
  expert: { reactMs: 140, aimJitter: 0.025, speedMult: 1.05 }
};

function botBuyLoadout(bot) {
  if (bot.primaryId && bot.primaryId !== 'pop') {
    if (bot.money >= ARMOR.heavy.price && bot.armor < 50) {
      bot.money -= ARMOR.heavy.price;
      bot.armor = 50;
    }
    return;
  }
  const prefs = ['falcon', 'kestrel', 'oak', 'buzz', 'zip', 'thunder'];
  for (let i = 0; i < prefs.length; i++) {
    const w = WEAPONS[prefs[i]];
    if (bot.money >= w.price) {
      bot.money -= w.price;
      if (w.slot === 1) bot.primaryId = w.id;
      else bot.sidearmId = w.id;
      break;
    }
  }
  if (bot.money >= ARMOR.light.price && bot.armor < 25) {
    bot.money -= ARMOR.light.price;
    bot.armor = 25;
  }
}

function updateBotAI(bot, actors, world, dt, nowMs, config, onFireBot) {
  if (!bot.alive) return;
  const dp = DIFF_PARAMS[config.difficulty || 'normal'] || DIFF_PARAMS.normal;
  if (!bot.ai) {
    bot.ai = { dirAngle: Math.random() * Math.PI * 2, strafeTimer: 0, spottedAt: 0, targetId: null, nextJump: nowMs + 2000 };
  }
  const ai = bot.ai;

  // Find closest visible enemy (strictly LOS-checked, never sees through walls)
  let bestEnemy = null;
  let bestDist = 999;
  for (let i = 0; i < actors.length; i++) {
    const e = actors[i];
    if (!e.alive || e.id === bot.id) continue;
    if (config.mode === 'arena_strike' && e.team === bot.team) continue;
    const d = Math.hypot(e.x - bot.x, e.z - bot.z);
    if (d < bestDist && hasLineOfSight(bot.x, bot.y + 1.5, bot.z, e.x, e.y + 1.4, e.z, world)) {
      bestDist = d;
      bestEnemy = e;
    }
  }

  ai.strafeTimer -= dt;
  if (ai.strafeTimer <= 0) {
    ai.strafeTimer = 1.1 + Math.random() * 1.4;
    ai.dirAngle += (Math.random() - 0.5) * 2.1;
  }

  let moveSpeed = 4.6 * dp.speedMult;
  if (config.freezeInSpawn) moveSpeed = 0;

  let vx = Math.cos(ai.dirAngle) * moveSpeed;
  let vz = Math.sin(ai.dirAngle) * moveSpeed;

  if (bestEnemy) {
    const dx = bestEnemy.x - bot.x;
    const dz = bestEnemy.z - bot.z;
    bot.yaw = Math.atan2(-dx, -dz);
    bot.pitch = Math.atan2((bestEnemy.y + 1.4) - (bot.y + 1.5), Math.max(0.5, bestDist));

    // Strafe sideways while engaging
    const strafe = (Math.floor(nowMs / 900) % 2 === 0 ? 1 : -1) * moveSpeed * 0.65;
    vx = (-dz / Math.max(1, bestDist)) * strafe;
    vz = (dx / Math.max(1, bestDist)) * strafe;

    if (ai.targetId !== bestEnemy.id) {
      ai.targetId = bestEnemy.id;
      ai.spottedAt = nowMs;
    }

    if (!config.freezeInSpawn && nowMs - ai.spottedAt >= dp.reactMs && bot.fireCd <= 0) {
      const wId = bot.primaryId || bot.sidearmId || 'pop';
      const w = WEAPONS[wId] || WEAPONS.pop;
      bot.fireCd = w.fireInterval * (config.mode === 'sniper_shooter' ? 1.05 : 1.35);
      const j = dp.aimJitter;
      const aimDir = [
        dx / Math.max(0.5, bestDist) + (Math.random() - 0.5) * j,
        ((bestEnemy.y + 1.35) - (bot.y + 1.5)) / Math.max(0.5, bestDist) + (Math.random() - 0.5) * j * 0.6,
        dz / Math.max(0.5, bestDist) + (Math.random() - 0.5) * j
      ];
      const len = Math.hypot(aimDir[0], aimDir[1], aimDir[2]) || 1;
      onFireBot(bot, w, [aimDir[0] / len, aimDir[1] / len, aimDir[2] / len]);
    }
  } else {
    ai.targetId = null;
    bot.yaw = Math.atan2(-vx, -vz);
    bot.pitch = 0;
  }

  // Occasional jump in Sniper Shooter
  if (!config.freezeInSpawn && config.mode === 'sniper_shooter' && bot.grounded && nowMs > ai.nextJump) {
    bot.vy = config.ruleset === 'pro' ? 4.7 : 6.5;
    ai.nextJump = nowMs + 2800 + Math.random() * 2500;
  }

  if (bot.fireCd > 0) bot.fireCd -= dt;
  movePlayerCapsule(bot, vx * dt, vz * dt, dt, world);
  bot.moving = !config.freezeInSpawn && (Math.abs(vx) + Math.abs(vz) > 0.2);
}

// ===== src/net/netInterface.js =====
// Swappable Network Layer Interface so PeerJS can be swapped for a dedicated Node.js server later.

class BaseNetAdapter {
  async connect(_profile) { throw new Error('Not implemented'); }
  async join(_queueOpts) { throw new Error('Not implemented'); }
  async createPrivateRoom(_queueOpts) { throw new Error('Not implemented'); }
  async joinPrivateRoom(_code, _queueOpts) { throw new Error('Not implemented'); }
  leave() {}
  send(_msg, _targetId = null) {}
  onMessage(_cb) { return () => {}; }
  isHost() { return false; }
  getPing() { return 0; }
}

// ===== src/net/peerNet.js =====
// PeerJS WebRTC Full-Mesh Multiplayer (max 10 players), queue slots as5-<key>-1..30, private rooms, heartbeat, and host migration.

class PeerNetAdapter extends BaseNetAdapter {
  constructor() {
    super();
    this.peer = null;
    this.myId = '';
    this.sessionToken = Math.random().toString(36).slice(2, 10);
    this.conns = new Map(); // peerId -> DataConnection
    this.peersMeta = new Map(); // peerId -> { name, team, look, lastHb }
    this.msgListeners = new Set();
    this.lobbyListeners = new Set();
    this.hbTimer = 0;
    this.pingMs = 0;
    this.inMatch = false;
    this.myProfile = null;
  }

  buildQueueKey(opts) {
    return `${opts.mode}_${opts.ranked ? 'r' : 'u'}_${opts.shortGame ? 's' : 'f'}_${opts.ruleset}_${opts.oneShot ? '1' : '0'}`;
  }

  onMessage(cb) {
    this.msgListeners.add(cb);
    return () => this.msgListeners.delete(cb);
  }

  onLobbyUpdate(cb) {
    this.lobbyListeners.add(cb);
    return () => this.lobbyListeners.delete(cb);
  }

  emitLobby(evt) {
    this.lobbyListeners.forEach((fn) => fn(evt));
  }

  async connect(profile) {
    this.myProfile = profile;
    if (typeof window.Peer !== 'function') {
      throw new Error('PeerJS missing');
    }
    return true;
  }

  createPeerWithTimeout(desiredId, timeoutMs = 10000) {
    return new Promise((resolve, reject) => {
      const peer = desiredId ? new window.Peer(desiredId) : new window.Peer();
      const timer = setTimeout(() => {
        try { peer.destroy(); } catch (_) {}
        reject(new Error('timeout'));
      }, timeoutMs);

      peer.on('open', (id) => {
        clearTimeout(timer);
        resolve(peer);
      });
      peer.on('error', (err) => {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  async join(queueOpts) {
    this.leave();
    const qKey = this.buildQueueKey(queueOpts);
    let slot = 1;

    while (slot <= 30) {
      const hostId = `as5-${qKey}-${slot}`;
      try {
        const peer = await this.createPeerWithTimeout(hostId, 10000);
        this.attachPeer(peer, true, queueOpts);
        return { role: 'host', peerId: peer.id, queueKey: qKey };
      } catch (err) {
        if (err && err.type === 'unavailable-id') {
          try {
            const clientPeer = await this.createPeerWithTimeout(null, 10000);
            const ok = await this.tryJoinHost(clientPeer, hostId, 6000);
            if (ok) {
              this.attachPeer(clientPeer, false, queueOpts);
              return { role: 'client', peerId: clientPeer.id, hostId, queueKey: qKey };
            }
            clientPeer.destroy();
          } catch (_) {}
          slot++;
        } else {
          throw err;
        }
      }
    }
    throw new Error('No open slots');
  }

  async createPrivateRoom(queueOpts) {
    this.leave();
    const code = Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, 'X').slice(0, 6).padEnd(6, '7');
    const peer = await this.createPeerWithTimeout(`as5-room-${code}`, 10000);
    this.attachPeer(peer, true, queueOpts);
    return { role: 'host', code, peerId: peer.id };
  }

  async joinPrivateRoom(code, queueOpts) {
    this.leave();
    const clean = String(code || '').trim().toUpperCase();
    const hostId = `as5-room-${clean}`;
    const clientPeer = await this.createPeerWithTimeout(null, 10000);
    const ok = await this.tryJoinHost(clientPeer, hostId, 8000);
    if (!ok) {
      clientPeer.destroy();
      throw new Error('Room unreachable');
    }
    this.attachPeer(clientPeer, false, queueOpts);
    return { role: 'client', code: clean, peerId: clientPeer.id, hostId };
  }

  tryJoinHost(peer, hostId, timeoutMs) {
    return new Promise((resolve) => {
      const conn = peer.connect(hostId, { reliable: true });
      const timer = setTimeout(() => {
        try { conn.close(); } catch (_) {}
        resolve(false);
      }, timeoutMs);

      conn.on('open', () => {
        clearTimeout(timer);
        this.registerConn(conn);
        conn.send({
          type: 'hello',
          id: peer.id,
          token: this.sessionToken,
          profile: this.myProfile
        });
        resolve(true);
      });
      conn.on('error', () => {
        clearTimeout(timer);
        resolve(false);
      });
    });
  }

  attachPeer(peer, isHostRole, queueOpts) {
    this.peer = peer;
    this.myId = peer.id;
    this.peersMeta.set(this.myId, {
      id: this.myId,
      name: this.myProfile?.name || 'Player',
      look: this.myProfile?.look || {},
      team: 'sun',
      lastHb: performance.now()
    });

    peer.on('connection', (conn) => {
      this.registerConn(conn);
    });

    peer.on('disconnected', () => {
      this.emitLobby({ type: 'reconnecting' });
      try { peer.reconnect(); } catch (_) {}
    });

    peer.on('open', () => {
      this.emitLobby({ type: 'connected' });
    });

    this.hbTimer = setInterval(() => {
      const now = performance.now();
      this.send({ type: 'hb', ts: Date.now() });
      // Host migration check: drop peers silent > 5s
      for (const [pid, meta] of this.peersMeta.entries()) {
        if (pid === this.myId) continue;
        if (now - meta.lastHb > 5000 && this.conns.has(pid)) {
          this.handlePeerDrop(pid);
        }
      }
    }, 3000);

    if (isHostRole) {
      this.emitLobby({ type: 'roster', players: this.getRoster(), queueOpts });
    }
  }

  registerConn(conn) {
    conn.on('data', (msg) => {
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'hb') {
        const meta = this.peersMeta.get(conn.peer);
        if (meta) meta.lastHb = performance.now();
        if (msg.ts) this.pingMs = Math.max(1, Math.min(999, Date.now() - msg.ts));
        return;
      }
      if (msg.type === 'hello') {
        if (this.peersMeta.size >= 10) {
          conn.send({ type: 'full' });
          setTimeout(() => conn.close(), 150);
          return;
        }
        const sunCount = this.getRoster().filter((p) => p.team === 'sun').length;
        const moonCount = this.getRoster().filter((p) => p.team === 'moon').length;
        const team = sunCount <= moonCount ? 'sun' : 'moon';
        this.conns.set(conn.peer, conn);
        this.peersMeta.set(conn.peer, {
          id: conn.peer,
          name: msg.profile?.name || 'Player',
          look: msg.profile?.look || {},
          team,
          lastHb: performance.now()
        });
        // Broadcast full roster + peer IDs for full-mesh link
        this.send({ type: 'roster', players: this.getRoster() });
        this.emitLobby({ type: 'roster', players: this.getRoster() });
        return;
      }
      if (msg.type === 'roster' && Array.isArray(msg.players)) {
        msg.players.forEach((p) => {
          this.peersMeta.set(p.id, { ...p, lastHb: performance.now() });
          if (p.id !== this.myId && !this.conns.has(p.id) && this.myId < p.id) {
            const c = this.peer.connect(p.id, { reliable: true });
            c.on('open', () => this.registerConn(c));
          }
        });
        this.conns.set(conn.peer, conn);
        this.emitLobby({ type: 'roster', players: this.getRoster() });
        return;
      }
      if (msg.type === 'start') {
        this.inMatch = true;
        this.emitLobby({ type: 'start', payload: msg });
        return;
      }
      this.msgListeners.forEach((fn) => fn(conn.peer, msg));
    });

    conn.on('close', () => this.handlePeerDrop(conn.peer));
    conn.on('error', () => this.handlePeerDrop(conn.peer));
    this.conns.set(conn.peer, conn);
  }

  handlePeerDrop(peerId) {
    this.conns.delete(peerId);
    this.peersMeta.delete(peerId);
    this.emitLobby({ type: 'roster', players: this.getRoster(), leftId: peerId });
  }

  getRoster() {
    return Array.from(this.peersMeta.values());
  }

  isHost() {
    // Lowest connected peer ID is always game host (automatic host migration)
    const ids = Array.from(this.peersMeta.keys()).sort();
    return ids.length === 0 || ids[0] === this.myId;
  }

  getPing() {
    return this.pingMs;
  }

  send(msg, targetId = null) {
    if (targetId) {
      const c = this.conns.get(targetId);
      if (c && c.open) c.send(msg);
      return;
    }
    this.conns.forEach((c) => {
      if (c && c.open) {
        try { c.send(msg); } catch (_) {}
      }
    });
  }

  leave() {
    clearInterval(this.hbTimer);
    this.hbTimer = 0;
    this.conns.forEach((c) => { try { c.close(); } catch (_) {} });
    this.conns.clear();
    this.peersMeta.clear();
    if (this.peer) {
      try { this.peer.destroy(); } catch (_) {}
      this.peer = null;
    }
    this.inMatch = false;
  }
}

// ===== src/game/matchEngine.js =====
// Complete Three.js match engine for Arena Strike (5v5) and Sniper Shooter (FFA).

class MatchEngine {
  constructor(config, net, onExit) {
    this.config = config; // { mode, ruleset, mapId, seed, online, ranked, shortGame, oneShot, difficulty, botCount, players }
    this.net = net;
    this.onExit = onExit;
    this.save = loadSave();
    this.lang = this.save.language;
    this.running = false;
    this.rafId = 0;
    this.actors = [];
    this.meshes = new Map();
    this.nameLabels = new Map();
    this.lastLoadout = { primary: null, sidearm: 'pop', armor: null };
    this.matchStats = { kills: 0, deaths: 0, headshots: 0, damage: 0, bestStreak: 0, streak: 0 };
    this.lastKillerId = null;
    this.multiKill = { count: 0, timer: 0 };
    this.campTimer = 0;
    this.lastPos = { x: 0, z: 0 };
    this.netSendAccum = 0;
    this.burstLeft = 0;
    this.burstTimer = 0;
    this.reconnecting = false;
    this.gyroHandler = null;
  }

  async start() {
    const THREE = await import('./vendor/three.module.min.js');
    this.THREE = THREE;

    const screen = document.getElementById('screen-game');
    const host = document.getElementById('game-canvas-host');
    const hudRoot = document.getElementById('game-hud');
    screen.classList.remove('hidden');

    const w = Math.max(320, host.clientWidth);
    const h = Math.max(200, host.clientHeight);
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'low-power' });
    this.renderer.setSize(w, h, false);
    host.innerHTML = '';
    host.appendChild(this.renderer.domElement);

    this.perf = new PerfMonitor(this.renderer, this.save.settings);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 220);
    this.scene.add(this.camera);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x334155, 1.15);
    const dir = new THREE.DirectionalLight(0xfff4d6, 0.75);
    dir.position.set(16, 28, 12);
    this.scene.add(hemi, dir);

    this.world = buildGameMap(THREE, this.scene, this.config.mapId || 'yard', this.save.settings.theme, this.config.seed || 1337);
    this.fx = new FxPool(THREE, this.scene, this.perf);
    this.fpRig = new FirstPersonRig(THREE, this.camera, this.save);

    this.initRoundState();
    this.initActors();

    this.hud = new GameHud(hudRoot, this.save, this.config, {
      onJump: () => this.tryJump(),
      onScope: () => this.toggleScope(),
      onReload: () => this.startManualReload(),
      onCrouch: () => { this.local.crouched = !this.local.crouched; return this.local.crouched; },
      onSlot: (s) => this.switchSlot(s),
      onQuitRequest: () => this.confirmQuit(),
      onToggleStats: () => this.toggleStatsModal(),
      onOpenBuy: () => this.openArenaBuy()
    });

    this.syncWeaponVisual();
    this.attachGyro();
    this.bindNetMessages();

    this.onResize = () => {
      const nw = Math.max(320, host.clientWidth);
      const nh = Math.max(200, host.clientHeight);
      this.camera.aspect = nw / nh;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(nw, nh, false);
    };
    window.addEventListener('resize', this.onResize);

    if (this.config.ruleset === 'pro') {
      this.hud.pushPersonalKillFeed('RULESET: PRO');
    }

    this.running = true;
    this.lastFrameTime = performance.now();
    this.lastTickTime = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      this.rafId = requestAnimationFrame(loop);
      if (now - this.lastFrameTime < this.perf.getTargetFrameMs()) return;
      const dt = Math.min(0.08, (now - this.lastTickTime) / 1000);
      this.lastFrameTime = now;
      this.lastTickTime = now;
      this.step(dt, now);
      this.renderer.render(this.scene, this.camera);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  initRoundState() {
    const isSniper = this.config.mode === 'sniper_shooter';
    this.roundState = {
      round: 1,
      maxRounds: this.config.shortGame ? 7 : 15,
      winTarget: this.config.shortGame ? 4 : 8,
      overtime: false,
      phase: isSniper ? 'fight' : 'buy',
      timer: isSniper ? 180 : 20,
      sunScore: 0,
      moonScore: 0,
      lossStreakSun: 0,
      lossStreakMoon: 0
    };
  }

  initActors() {
    const isSniper = this.config.mode === 'sniper_shooter';
    const maxHp = isSniper ? 150 : 100;
    const defaultPrim = isSniper ? 'vanguard_sniper' : null;
    const roster = this.config.players && this.config.players.length > 0
      ? this.config.players
      : this.buildOfflineRoster();

    roster.forEach((p, idx) => {
      const actor = {
        id: p.id,
        name: p.name,
        isLocal: Boolean(p.isLocal),
        isBot: Boolean(p.isBot),
        team: p.team || 'sun',
        look: p.look || this.save.character,
        x: 0, y: 0, z: 0, vy: 0,
        yaw: 0, pitch: 0,
        grounded: true,
        crouched: false,
        alive: true,
        hp: maxHp,
        maxHp,
        bonusHp: 0,
        bonusTimer: 0,
        armor: 0,
        money: ECONOMY.START_MONEY,
        primaryId: defaultPrim,
        sidearmId: isSniper ? null : 'pop',
        activeSlot: defaultPrim ? 1 : 2,
        mag: 0,
        reserve: 0,
        reloadingT: 0,
        fireCd: 0,
        boltCooldown: 0,
        jumpCd: 0,
        landRecoverT: 0,
        stopRecoverT: 0,
        sprayCount: 0,
        scopeIdx: 0,
        streak: 0,
        kills: 0,
        deaths: 0,
        damage: 0,
        lastDamagedAt: 0,
        respawnT: 0
      };
      this.resetActorAmmo(actor);
      this.placeAtSpawn(actor, idx);
      this.actors.push(actor);
      if (actor.isLocal) this.local = actor;
      else this.createRemoteMesh(actor);
    });
  }

  buildOfflineRoster() {
    const list = [{ id: 'local', name: this.save.nickname || 'noob123', isLocal: true, isBot: false, team: 'sun', look: this.save.character }];
    if (this.config.mode === 'sniper_shooter') {
      const count = Math.min(9, Math.max(1, this.config.botCount || 9));
      for (let i = 1; i <= count; i++) {
        list.push({ id: `bot_${i}`, name: `noob${i}`, isBot: true, team: `ffa_${i}`, look: this.randomBotLook(i) });
      }
    } else {
      for (let i = 1; i <= 4; i++) {
        list.push({ id: `sun_bot_${i}`, name: `Ally${i}`, isBot: true, team: 'sun', look: this.randomBotLook(i) });
      }
      for (let i = 1; i <= 5; i++) {
        list.push({ id: `moon_bot_${i}`, name: `noob${i}`, isBot: true, team: 'moon', look: this.randomBotLook(i + 5) });
      }
    }
    return list;
  }

  randomBotLook(seed) {
    const outfits = ['#334155', '#365314', '#7c2d12', '#1d4ed8', '#475569'];
    return {
      body: seed % 3 === 0 ? 'girl' : 'boy',
      skinTone: '#d8a47f',
      hairStyle: seed % 8,
      hairColor: '#1f2937',
      outfit: 'tactical_vest',
      outfitColor: outfits[seed % outfits.length],
      headwear: seed % 2 === 0 ? 'helmet' : 'none',
      glasses: 'none', mask: 'none', backpack: 'none', aura: 'none'
    };
  }

  createRemoteMesh(actor) {
    const isEnemy = this.config.mode === 'sniper_shooter' || actor.team !== this.local?.team;
    const mesh = buildCharacterModel(this.THREE, actor.look, {
      team: this.config.mode === 'sniper_shooter' ? 'sun' : actor.team,
      weaponId: actor.primaryId || actor.sidearmId || 'pop',
      showProHeadDot: this.config.ruleset === 'pro' && isEnemy
    });
    mesh.position.set(actor.x, actor.y, actor.z);
    this.scene.add(mesh);
    this.meshes.set(actor.id, mesh);

    // Floating nameplate element (hidden in Ranked for enemies; LOS-checked in Unranked)
    const lbl = document.createElement('div');
    lbl.style.cssText = 'position:absolute;transform:translate(-50%,-100%);font-size:11px;font-weight:800;padding:2px 6px;border-radius:6px;background:rgba(15,23,42,0.75);pointer-events:none;white-space:nowrap;';
    lbl.textContent = actor.name;
    lbl.classList.add('hidden');
    document.getElementById('game-hud').appendChild(lbl);
    this.nameLabels.set(actor.id, lbl);
  }

  placeAtSpawn(actor, idx = 0) {
    if (this.config.mode === 'sniper_shooter') {
      const list = this.world.spawnsFfa;
      // Safe spawn: pick spawn farthest from alive enemies
      let best = list[idx % list.length];
      let bestMinD = -1;
      for (let i = 0; i < list.length; i++) {
        const s = list[i];
        let minD = 999;
        for (let j = 0; j < this.actors.length; j++) {
          const other = this.actors[j];
          if (other.id === actor.id || !other.alive) continue;
          const d = Math.hypot(other.x - s.x, other.z - s.z);
          if (d < minD) minD = d;
        }
        if (minD > bestMinD) { bestMinD = minD; best = s; }
      }
      actor.x = best.x; actor.y = best.y + 0.05; actor.z = best.z;
    } else {
      const pool = actor.team === 'sun' ? this.world.spawnsSun : this.world.spawnsMoon;
      const sp = pool[idx % pool.length] || this.world.safeFallback;
      actor.x = sp.x; actor.y = sp.y + 0.05; actor.z = sp.z;
      actor.yaw = actor.team === 'sun' ? Math.PI : 0;
    }
    actor.vy = 0;
    actor.alive = true;
    actor.hp = actor.maxHp;
    actor.bonusHp = 0;
    actor.bonusTimer = 0;
  }

  getActiveWeapon(actor) {
    if (actor.activeSlot === 1 && actor.primaryId) return WEAPONS[actor.primaryId];
    if (actor.activeSlot === 2 && actor.sidearmId) return WEAPONS[actor.sidearmId];
    return WEAPONS.trusty_blade;
  }

  resetActorAmmo(actor) {
    const w = this.getActiveWeapon(actor);
    actor.currentWeapon = w;
    actor.mag = w.magSize;
    actor.reserve = w.reserve;
    actor.reloadingT = 0;
  }

  syncWeaponVisual() {
    const w = this.getActiveWeapon(this.local);
    this.local.currentWeapon = w;
    const cfg = getWeaponConfig(this.save, w.id);
    this.fpRig.setWeapon(w, cfg);
    this.local.scopeIdx = 0;
    this.camera.fov = 75;
    this.camera.updateProjectionMatrix();
    this.hud.setScope(1.0);
  }

  resetScope() {
    this.local.scopeIdx = 0;
    this.camera.fov = 75;
    this.camera.updateProjectionMatrix();
    this.hud?.setScope(1.0);
  }

  switchSlot(slot) {
    if (slot === 1 && !this.local.primaryId) return;
    if (slot === 2 && !this.local.sidearmId) return;
    this.local.activeSlot = slot;
    this.local.reloadingT = 0;
    this.burstLeft = 0;
    this.resetActorAmmo(this.local);
    this.syncWeaponVisual();
    audio.playClick(1.1);
  }

  toggleScope() {
    const w = this.getActiveWeapon(this.local);
    const zooms = w.scopeZooms || [1.0];
    if (zooms.length <= 1) return;
    this.local.scopeIdx = (this.local.scopeIdx + 1) % zooms.length;
    const z = zooms[this.local.scopeIdx];
    this.camera.fov = Math.round(75 / z);
    this.camera.updateProjectionMatrix();
    this.hud.setScope(z);
    audio.playClick(1.15);
  }

  tryJump() {
    if (!this.local.alive || !this.local.grounded || this.local.jumpCd > 0) return;
    const rules = getMovementRules(this.config.ruleset);
    this.local.vy = rules.jumpVel;
    this.local.grounded = false;
    this.local.jumpCd = rules.jumpCooldown;
    audio.playFootstep(0, 0, false);
  }

  startManualReload() {
    const w = this.getActiveWeapon(this.local);
    if (!this.local.alive || w.fireMode === 'melee') return;
    if (this.local.reloadingT > 0 || this.local.mag >= w.magSize || this.local.reserve <= 0) return;
    this.burstLeft = 0;
    this.local.reloadingT = w.reloadTime;
    this.fpRig.triggerReload(w.reloadTime);
    audio.playReload();
  }

  attachGyro() {
    if (!this.save.settings.gyroEnabled) return;
    this.gyroHandler = (e) => {
      if (!this.running) return;
      const gSens = (this.save.settings.sensGyro || 1.0) * 0.002;
      if (e.rotationRate) {
        this.local.yaw += (e.rotationRate.beta || 0) * gSens;
        this.local.pitch = Math.max(-1.45, Math.min(1.45, this.local.pitch + (e.rotationRate.alpha || 0) * gSens));
      }
    };
    window.addEventListener('devicemotion', this.gyroHandler);
  }

  step(dt, nowMs) {
    this.fx.update(dt);
    this.updateTimers(dt, nowMs);
    if (this.local.alive) {
      this.updateLocalPlayer(dt, nowMs);
    } else {
      this.updateDeadCamera(dt);
    }
    this.updateBotsAndRemotes(dt, nowMs);
    this.updateNameplates();
    this.syncHud(dt);
  }

  updateTimers(dt, nowMs) {
    const rs = this.roundState;
    rs.timer -= dt;

    if (this.config.mode === 'sniper_shooter') {
      if (rs.timer <= 0) {
        this.finishMatch();
        return;
      }
      // Regen + bonus HP countdown + respawn
      for (let i = 0; i < this.actors.length; i++) {
        const a = this.actors[i];
        if (!a.alive) {
          a.respawnT -= dt;
          if (a.respawnT <= 0) {
            this.placeAtSpawn(a, i);
            this.resetActorAmmo(a);
          }
          continue;
        }
        if (a.bonusTimer > 0) {
          a.bonusTimer -= dt;
          if (a.bonusTimer <= 0) { a.bonusHp = 0; a.bonusTimer = 0; }
        }
        if (!this.config.oneShot && a.hp < a.maxHp && nowMs - a.lastDamagedAt > 1000) {
          a.regenAccum = (a.regenAccum || 0) + dt;
          if (a.regenAccum >= 2.0) {
            a.regenAccum = 0;
            a.hp = Math.min(a.maxHp, a.hp + 10);
          }
        }
      }
      this.hud.updateMatchHeader(`${Math.max(0, Math.ceil(rs.timer))}s`);
    } else {
      // Arena Strike Buy / Fight phases
      const isHost = !this.config.online || this.net?.isHost?.();
      this.hud.setBuyVisible(rs.phase === 'buy' && this.local.alive);
      if (rs.phase === 'buy') {
        this.hud.updateMatchHeader(`${t('hud_buy_phase', this.lang)} ${Math.ceil(Math.max(0, rs.timer))}s | ${rs.sunScore} - ${rs.moonScore}`);
        if (rs.timer <= 0 && isHost) {
          rs.phase = 'fight';
          rs.timer = 90;
          this.broadcastRoundState();
        }
      } else {
        this.hud.updateMatchHeader(`${rs.sunScore} | ${Math.ceil(Math.max(0, rs.timer))}s | ${rs.moonScore}`);
        if (isHost) {
          const sunAlive = this.actors.filter((a) => a.team === 'sun' && a.alive);
          const moonAlive = this.actors.filter((a) => a.team === 'moon' && a.alive);
          if (sunAlive.length === 0 || moonAlive.length === 0 || rs.timer <= 0) {
            let winner = 'sun';
            if (sunAlive.length === 0) winner = 'moon';
            else if (moonAlive.length === 0) winner = 'sun';
            else {
              const sunHp = sunAlive.reduce((s, a) => s + a.hp, 0);
              const moonHp = moonAlive.reduce((s, a) => s + a.hp, 0);
              winner = sunHp >= moonHp ? 'sun' : 'moon';
            }
            this.endArenaRound(winner);
          }
        }
      }
    }

    if (this.multiKill.timer > 0) {
      this.multiKill.timer -= dt;
      if (this.multiKill.timer <= 0) this.multiKill.count = 0;
    }
  }

  endArenaRound(winner) {
    const rs = this.roundState;
    if (winner === 'sun') {
      rs.sunScore++;
      rs.lossStreakSun = 0;
      rs.lossStreakMoon = Math.min(ECONOMY.LOSS_STREAK_MAX, rs.lossStreakMoon + ECONOMY.LOSS_STREAK_STEP);
    } else {
      rs.moonScore++;
      rs.lossStreakMoon = 0;
      rs.lossStreakSun = Math.min(ECONOMY.LOSS_STREAK_MAX, rs.lossStreakSun + ECONOMY.LOSS_STREAK_STEP);
    }

    const matchOver = (rs.overtime) ||
      (rs.sunScore >= rs.winTarget || rs.moonScore >= rs.winTarget);
    if (matchOver) {
      this.finishMatch();
      return;
    }

    if (rs.round >= rs.maxRounds && rs.sunScore === rs.moonScore) {
      rs.overtime = true;
    }

    rs.round++;
    const halfRound = Math.ceil(rs.maxRounds / 2) + 1;
    const swapSides = rs.round === halfRound;

    this.actors.forEach((a, idx) => {
      if (swapSides) a.team = a.team === 'sun' ? 'moon' : 'sun';
      const won = a.team === winner;
      const streakBonus = a.team === 'sun' ? rs.lossStreakSun : rs.lossStreakMoon;
      const reward = won ? ECONOMY.WIN_REWARD : ECONOMY.LOSS_REWARD + (streakBonus - ECONOMY.LOSS_STREAK_STEP);
      a.money = Math.min(ECONOMY.MONEY_CAP, a.money + Math.max(ECONOMY.LOSS_REWARD, reward));
      if (!a.alive) {
        a.primaryId = null;
        a.sidearmId = 'pop';
        a.armor = 0;
        a.activeSlot = 2;
      }
      this.placeAtSpawn(a, idx);
      this.resetActorAmmo(a);
      if (a.isBot) botBuyLoadout(a);
    });

    rs.phase = 'buy';
    rs.timer = 20;
    this.syncWeaponVisual();
    this.hud.pushPersonalKillFeed(winner === this.local.team ? t('round_win', this.lang) : t('round_loss', this.lang));
    this.broadcastRoundState();
  }

  broadcastRoundState() {
    if (this.config.online && this.net?.isHost?.()) {
      this.net.send({ type: 'round', rs: this.roundState });
    }
  }

  updateLocalPlayer(dt, nowMs) {
    const p = this.local;
    const w = this.getActiveWeapon(p);
    const rules = getMovementRules(this.config.ruleset);
    const wCfg = getWeaponConfig(this.save, w.id);

    // Look delta + sensitivity + Normal aim assist
    const look = this.hud.consumeLookDelta();
    const zoom = (w.scopeZooms && w.scopeZooms[p.scopeIdx]) || 1.0;
    let sens = (zoom > 2 ? this.save.settings.sensScope2 : zoom > 1 ? this.save.settings.sensScope1 : this.save.settings.sensHip);
    sens *= (wCfg.sensMult || 1.0) * 0.0042;
    if (rules.aimAssist > 0 && this.isAimingNearEnemy()) sens *= (1 - rules.aimAssist);

    const inv = this.save.settings.invertY ? -1 : 1;
    p.yaw -= look.dx * sens;
    p.pitch = Math.max(-1.45, Math.min(1.45, p.pitch - look.dy * sens * inv));

    // Cooldowns & manual reload timer
    if (p.jumpCd > 0) p.jumpCd = Math.max(0, p.jumpCd - dt);
    if (p.fireCd > 0) p.fireCd = Math.max(0, p.fireCd - dt);
    if (p.boltCooldown > 0) p.boltCooldown = Math.max(0, p.boltCooldown - dt);
    if (p.landRecoverT > 0) p.landRecoverT = Math.max(0, p.landRecoverT - dt);
    if (p.stopRecoverT > 0) p.stopRecoverT = Math.max(0, p.stopRecoverT - dt);

    if (p.reloadingT > 0) {
      p.reloadingT -= dt;
      if (p.reloadingT <= 0) {
        p.reloadingT = 0;
        const need = w.magSize - p.mag;
        const take = Math.min(need, p.reserve);
        p.mag += take;
        p.reserve -= take;
      }
    }

    // Movement
    const freezeInSpawn = this.config.mode === 'arena_strike' && this.roundState.phase === 'buy';
    let speed = 5.4 * (w.moveSpeedMult || 1.0);
    if (p.crouched) speed *= rules.crouchMult;
    else if (this.hud.input.walking && this.config.ruleset === 'pro') speed *= rules.walkMult;
    if (p.landRecoverT > 0) speed *= rules.landSlowMult;
    if (!p.grounded) speed *= rules.airControl;
    if (freezeInSpawn) speed = 0;

    const ix = this.hud.input.moveX;
    const iy = this.hud.input.moveY;
    const sinY = Math.sin(p.yaw);
    const cosY = Math.cos(p.yaw);
    const fwdX = -sinY, fwdZ = -cosY;
    const rightX = cosY, rightZ = -sinY;

    const moveX = (rightX * ix - fwdX * iy) * speed;
    const moveZ = (rightZ * ix - fwdZ * iy) * speed;
    const curSpd = Math.hypot(moveX, moveZ);

    if (p.prevSpd > 2.5 && curSpd <= 0.4) p.stopRecoverT = 0.15; // Pro counter-strafe recovery
    p.prevSpd = curSpd;
    p.speed = curSpd;
    p.walking = this.hud.input.walking;

    const wasGrounded = p.grounded;
    movePlayerCapsule(p, moveX * dt, moveZ * dt, dt, this.world);
    if (!wasGrounded && p.grounded) {
      p.landRecoverT = rules.landSlowTime > 0 ? 0.25 : 0;
      audio.playFootstep(0, 0, false);
    }

    // Footstep sound (silent when walking or crouching in Pro)
    if (p.grounded && curSpd > 1.2 && !p.crouched && !(p.walking && this.config.ruleset === 'pro')) {
      p.stepAccum = (p.stepAccum || 0) + dt * curSpd;
      if (p.stepAccum > 2.2) {
        p.stepAccum = 0;
        audio.playFootstep(0, 0, false);
      }
    }

    // Offline Sniper Shooter camping rule
    if (!this.config.online && this.config.mode === 'sniper_shooter') {
      const moved = Math.hypot(p.x - this.lastPos.x, p.z - this.lastPos.z);
      if (moved < 0.04) {
        this.campTimer += dt;
        if (this.campTimer > 8 && Math.floor(this.campTimer) !== Math.floor(this.campTimer - dt)) {
          this.hud.pushPersonalKillFeed(t('hud_keep_moving', this.lang));
        }
        if (this.campTimer > 12) {
          applyDamageToTarget(p, 25 * dt, 'body', this.config.mode, this.config.ruleset, false);
          if (!p.alive) this.onActorKilled(null, p, ['CAMPING']);
        }
      } else {
        this.campTimer = 0;
        this.lastPos.x = p.x;
        this.lastPos.z = p.z;
      }
    }

    // Burst continuation (3-round burst weapons)
    if (this.burstLeft > 0) {
      this.burstTimer -= dt;
      if (this.burstTimer <= 0 && !freezeInSpawn && p.reloadingT <= 0) {
        if (p.mag > 0) {
          this.executeShot(w, wCfg);
          this.burstLeft--;
          this.burstTimer = 0.065;
        } else {
          this.burstLeft = 0;
        }
      }
    }

    // Firing (NEVER auto-reloads!)
    if (!freezeInSpawn && this.hud.input.firing) {
      this.tryLocalFire(w, wCfg);
      if (w.fireMode === 'semi' || w.fireMode === 'bolt' || w.fireMode === 'pump' || w.fireMode === 'burst3') {
        this.hud.input.firing = false;
      }
    } else if (p.sprayCount > 0) {
      p.sprayCount = Math.max(0, p.sprayCount - dt * 10);
    }

    const eyeH = p.crouched ? 1.0 : 1.62;
    this.camera.position.set(p.x, p.y + eyeH, p.z);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = p.yaw;
    this.camera.rotation.x = p.pitch;

    this.fpRig.update(dt, curSpd, zoom > 1.05);

    // Send quantized network state at 12 Hz
    if (this.config.online && this.net) {
      this.netSendAccum += dt;
      if (this.netSendAccum >= 0.083) {
        this.netSendAccum = 0;
        this.net.send({
          type: 'state',
          x: Math.round(p.x * 100), y: Math.round(p.y * 100), z: Math.round(p.z * 100),
          yaw: Math.round(p.yaw * 100), pitch: Math.round(p.pitch * 100),
          c: p.crouched ? 1 : 0, a: p.alive ? 1 : 0, w: w.id
        });
        if (this.net.isHost()) {
          const bots = this.actors.filter((x) => x.isBot).map((b) => ({
            id: b.id, x: Math.round(b.x * 100), y: Math.round(b.y * 100), z: Math.round(b.z * 100),
            yaw: Math.round(b.yaw * 100), a: b.alive ? 1 : 0, m: b.moving ? 1 : 0
          }));
          if (bots.length > 0) this.net.send({ type: 'bot_state', bots });
        }
      }
    }
  }

  tryLocalFire(w, wCfg) {
    const p = this.local;
    if (p.reloadingT > 0 || p.fireCd > 0) return;
    if (this.config.mode === 'sniper_shooter' && p.boltCooldown > 0) return;

    if (w.fireMode !== 'melee' && p.mag <= 0) {
      p.fireCd = 0.25;
      audio.playDryClick();
      return;
    }

    p.fireCd = w.fireInterval;
    if (this.config.mode === 'sniper_shooter') p.boltCooldown = 4.0;
    this.executeShot(w, wCfg);

    if (w.fireMode === 'burst3' && p.mag > 0) {
      this.burstLeft = 2;
      this.burstTimer = 0.065;
    }
  }

  executeShot(w, wCfg) {
    const p = this.local;
    if (w.fireMode !== 'melee') {
      if (p.mag <= 0) return;
      p.mag--;
    }

    this.fpRig.triggerFire(w.fireMode === 'bolt' || w.fireMode === 'pump');
    if (w.fireMode === 'melee') this.fpRig.triggerSlash();
    audio.playShot(w.category, 0, 0, false);
    vibratePulse(18, this.save.settings.haptics);

    const pellets = w.pellets || 1;
    const spreadDeg = computeSpreadDegrees(w, p, this.config.ruleset);
    const origin = { x: p.x, y: p.y + (p.crouched ? 1.0 : 1.62), z: p.z };

    // Forward vector from camera yaw/pitch
    const cp = Math.cos(p.pitch);
    const fwd = [-Math.sin(p.yaw) * cp, Math.sin(p.pitch), -Math.cos(p.yaw) * cp];

    for (let i = 0; i < pellets; i++) {
      const dir = applySpreadToDir(fwd[0], fwd[1], fwd[2], spreadDeg);
      const res = fireHitscanRay(origin, dir, p, this.actors, this.world, w, this.config.ruleset, this.config.mode, this.config.oneShot);

      if (w.fireMode !== 'melee') {
        this.fx.spawnTracer(origin.x, origin.y - 0.08, origin.z, res.endPos.x, res.endPos.y, res.endPos.z, wCfg.tracerColor);
      }

      if (res.hitActor) {
        this.fx.spawnImpact(res.endPos.x, res.endPos.y, res.endPos.z, '#facc15', 6);
        this.hud.showHitMarker(res.zone === 'head', res.passedThin);
        if (this.save.settings.damageNumbers) this.hud.showDamageNumber(res.dmg, res.zone === 'head');
        audio.playHit(res.zone === 'head', res.passedThin);
        vibratePulse(24, this.save.settings.haptics);

        if (this.config.online && !res.hitActor.isBot) {
          this.net.send({ type: 'hit', to: res.hitActor.id, dmg: res.dmg, zone: res.zone, wId: w.id, dist: Math.round(res.dist), thin: res.passedThin });
        } else {
          const out = applyDamageToTarget(res.hitActor, res.dmg, res.zone, this.config.mode, this.config.ruleset, this.config.oneShot);
          this.matchStats.damage += out.applied;
          p.damage += out.applied;
          if (out.killed) {
            const tags = this.computeKillTags(p, res.hitActor, res, w);
            this.onActorKilled(p, res.hitActor, tags);
            if (this.config.online && res.hitActor.isBot) {
              this.net.send({ type: 'kill', killerId: p.id, victimId: res.hitActor.id, zone: res.zone });
            }
          }
        }
      } else if (res.hitWall) {
        this.fx.spawnImpact(res.endPos.x, res.endPos.y, res.endPos.z, '#cbd5e1', 3);
        this.fx.spawnDecal(res.endPos.x, res.endPos.y, res.endPos.z, -dir[0], -dir[1], -dir[2]);
      }
    }

    p.sprayCount++;
    p.pitch = Math.min(1.45, p.pitch + (w.recoil?.pitch || 1) * 0.008);
    p.yaw += (Math.random() - 0.5) * (w.recoil?.yaw || 0.4) * 0.01;
  }

  computeKillTags(killer, victim, res, weapon) {
    const tags = [];
    if (res.zone === 'head') tags.push('HEADSHOT');
    if (killer.scopeIdx === 0 && weapon.category === 'sniper') tags.push('NO SCOPE');
    if (res.passedThin) tags.push('WALLBANG');
    if (res.dist > 40) tags.push('LONG SHOT');
    if (!killer.grounded) tags.push('JUMP SHOT');
    if (killer.speed > 2.5) tags.push('MOVING SHOT');
    if (this.config.mode === 'sniper_shooter' && this.config.ruleset === 'pro' && res.zone === 'head') tags.push('FINISHER');
    if (victim.id === this.lastKillerId) tags.push('REVENGE');
    this.multiKill.count++;
    this.multiKill.timer = 4.0;
    if (this.multiKill.count === 2) tags.push('DOUBLE');
    if (this.multiKill.count === 3) tags.push('TRIPLE');
    if (this.multiKill.count === 4) tags.push('QUAD');
    if (this.multiKill.count >= 5) tags.push('PENTA');
    return tags;
  }

  onActorKilled(killer, victim, tags = []) {
    victim.deaths++;
    victim.streak = 0;
    victim.bonusHp = 0;
    victim.bonusTimer = 0;
    if (this.config.mode === 'sniper_shooter') victim.respawnT = 3.0;

    if (killer) {
      killer.kills++;
      killer.streak++;
      if (this.config.mode === 'sniper_shooter' && !this.config.oneShot) {
        killer.bonusHp = 50;
        killer.bonusTimer = Math.min(15, 10 + killer.streak);
      }
      if (this.config.mode === 'arena_strike') {
        const bonus = killer.currentWeapon?.killBonus || 0;
        killer.money = Math.min(ECONOMY.MONEY_CAP, killer.money + ECONOMY.KILL_REWARD + bonus);
      }
    }

    // Personal kill feed ONLY (never show bot2 killed bot3)
    if (killer && killer.isLocal) {
      this.matchStats.kills++;
      this.matchStats.bestStreak = Math.max(this.matchStats.bestStreak, killer.streak);
      if (tags.includes('HEADSHOT')) this.matchStats.headshots++;
      this.hud.pushPersonalKillFeed(`You > ${victim.name}${tags.length ? ' [' + tags[0] + ']' : ''}`);
      this.hud.showKillBanner(tags);
      audio.playTagChime(tags.length, this.save.settings.killMarker.sound);
      vibratePulse([25, 25, 35], this.save.settings.haptics);
    } else if (victim.isLocal) {
      this.matchStats.deaths++;
      this.burstLeft = 0;
      this.resetScope();
      this.lastKillerId = killer ? killer.id : null;
      this.hud.pushPersonalKillFeed(`${killer ? killer.name : 'Zone'} > You`);
    }
  }

  isAimingNearEnemy() {
    const p = this.local;
    const cp = Math.cos(p.pitch);
    const fx = -Math.sin(p.yaw) * cp, fy = Math.sin(p.pitch), fz = -Math.cos(p.yaw) * cp;
    for (let i = 0; i < this.actors.length; i++) {
      const e = this.actors[i];
      if (!e.alive || e.isLocal || (this.config.mode === 'arena_strike' && e.team === p.team)) continue;
      const vx = e.x - p.x, vy = (e.y + 1.3) - (p.y + 1.5), vz = e.z - p.z;
      const d = Math.hypot(vx, vy, vz);
      if (d > 45 || d < 0.5) continue;
      const dot = (vx * fx + vy * fy + vz * fz) / d;
      if (dot > 0.992) return true;
    }
    return false;
  }

  updateDeadCamera(dt) {
    // Spectate alive teammate in Arena Strike, or respawn camera in Sniper Shooter
    const ally = this.actors.find((a) => a.alive && (this.config.mode === 'arena_strike' ? a.team === this.local.team : true));
    if (ally) {
      this.camera.position.set(ally.x, ally.y + 1.8, ally.z);
      this.camera.rotation.y = ally.yaw;
      this.camera.rotation.x = ally.pitch * 0.5;
    }
    this.fpRig.root.visible = false;
  }

  updateBotsAndRemotes(dt, nowMs) {
    const freeze = this.config.mode === 'arena_strike' && this.roundState.phase === 'buy';
    const isHost = !this.config.online || this.net?.isHost?.();
    for (let i = 0; i < this.actors.length; i++) {
      const a = this.actors[i];
      if (a.isLocal) continue;
      if (a.isBot && isHost) {
        updateBotAI(a, this.actors, this.world, dt, nowMs, {
          mode: this.config.mode,
          ruleset: this.config.ruleset,
          difficulty: this.config.difficulty || 'normal',
          freezeInSpawn: freeze
        }, (bot, w, dir) => {
          const dist = Math.hypot(bot.x - this.local.x, bot.z - this.local.z);
          audio.playShot(w.category, dist, 0, !hasLineOfSight(this.local.x, this.local.y + 1.5, this.local.z, bot.x, bot.y + 1.5, bot.z, this.world));
          const res = fireHitscanRay({ x: bot.x, y: bot.y + 1.5, z: bot.z }, dir, bot, this.actors, this.world, w, this.config.ruleset, this.config.mode, this.config.oneShot);
          this.fx.spawnTracer(bot.x, bot.y + 1.4, bot.z, res.endPos.x, res.endPos.y, res.endPos.z, '#fb923c');
          if (res.hitActor) {
            if (this.config.online && !res.hitActor.isLocal && !res.hitActor.isBot) {
              this.net.send({ type: 'hit', to: res.hitActor.id, fromBot: bot.id, dmg: res.dmg, zone: res.zone, wId: w.id, dist: Math.round(res.dist), thin: res.passedThin });
            } else {
              const out = applyDamageToTarget(res.hitActor, res.dmg, res.zone, this.config.mode, this.config.ruleset, this.config.oneShot);
              if (res.hitActor.isLocal) this.hud.showDamageFlash();
              if (out.killed) {
                this.onActorKilled(bot, res.hitActor, res.zone === 'head' ? ['HEADSHOT'] : []);
                if (this.config.online) this.net.send({ type: 'kill', killerId: bot.id, victimId: res.hitActor.id, zone: res.zone });
              }
            }
          }
        });
      }
      const mesh = this.meshes.get(a.id);
      if (mesh) {
        mesh.visible = a.alive;
        mesh.position.set(a.x, a.y, a.z);
        mesh.rotation.y = a.yaw + Math.PI;
        animateCharacterModel(mesh, a.moving, 4.5, dt);
      }
    }
  }

  updateNameplates() {
    const p = this.local;
    const isRanked = Boolean(this.config.ranked);
    for (let i = 0; i < this.actors.length; i++) {
      const a = this.actors[i];
      if (a.isLocal) continue;
      const lbl = this.nameLabels.get(a.id);
      if (!lbl) continue;
      const isAlly = this.config.mode === 'arena_strike' && a.team === p.team;
      // Ranked hides all enemy names; Unranked shows enemy name ONLY if visible (never through walls)
      if (!a.alive || (isRanked && !isAlly) || (!isAlly && !hasLineOfSight(p.x, p.y + 1.6, p.z, a.x, a.y + 1.5, a.z, this.world))) {
        lbl.classList.add('hidden');
        continue;
      }
      const vec = new this.THREE.Vector3(a.x, a.y + 2.0, a.z).project(this.camera);
      if (vec.z > 1) {
        lbl.classList.add('hidden');
        continue;
      }
      lbl.classList.remove('hidden');
      lbl.style.left = `${(vec.x * 0.5 + 0.5) * 100}%`;
      lbl.style.top = `${(-vec.y * 0.5 + 0.5) * 100}%`;
      lbl.style.color = isAlly ? '#4ade80' : '#f87171';
    }
  }

  syncHud(dt) {
    const p = this.local;
    const sniperFrac = this.config.mode === 'sniper_shooter' ? Math.max(0, 1 - p.boltCooldown / 4.0) : 1;
    this.hud.updateVitals(p, sniperFrac, p.activeSlot);
    if (this.perf.sample(dt)) {
      const pingVal = this.config.online && this.net?.getPing ? this.net.getPing() : 0;
      const ping = this.config.online && this.net?.getPing ? ` | ${pingVal}ms` : '';
      this.hud.setPerfText(`${this.perf.fps} FPS (${Math.round(this.perf.renderScale * 100)}%)${ping}`);
      if (this.config.online && !this.reconnecting) {
        this.hud.setNetStatus(pingVal > 150 ? `${t('hud_ping_warn', this.lang)} (${pingVal}ms)` : '');
      }
    }
  }

  openArenaBuy() {
    if (this.roundState.phase !== 'buy' || !this.local.alive) return;
    const p = this.local;
    const allies = this.actors.filter((a) => a.team === p.team && !a.isLocal);
    openBuyMenu(p, this.lang, allies, {
      onBuyWeapon: (wid) => {
        const w = WEAPONS[wid];
        if (!w || p.money < w.price) return false;
        p.money -= w.price;
        if (w.slot === 1) { p.primaryId = w.id; p.activeSlot = 1; this.lastLoadout.primary = w.id; }
        else { p.sidearmId = w.id; p.activeSlot = 2; this.lastLoadout.sidearm = w.id; }
        this.resetActorAmmo(p);
        this.syncWeaponVisual();
        return true;
      },
      onBuyArmor: (aid) => {
        const ar = ARMOR[aid];
        if (!ar || p.money < ar.price || p.armor >= ar.amount) return false;
        p.money -= ar.price;
        p.armor = ar.amount;
        this.lastLoadout.armor = aid;
        return true;
      },
      onBuyLast: () => {
        let bought = false;
        if (this.lastLoadout.primary && p.primaryId !== this.lastLoadout.primary) {
          const w = WEAPONS[this.lastLoadout.primary];
          if (w && p.money >= w.price) { p.money -= w.price; p.primaryId = w.id; p.activeSlot = 1; bought = true; }
        }
        if (this.lastLoadout.armor && p.armor === 0) {
          const ar = ARMOR[this.lastLoadout.armor];
          if (ar && p.money >= ar.price) { p.money -= ar.price; p.armor = ar.amount; bought = true; }
        }
        if (bought) { this.resetActorAmmo(p); this.syncWeaponVisual(); }
        return bought;
      },
      onDropToTeammate: (mates) => {
        if (!p.primaryId || mates.length === 0) return false;
        const target = mates[0];
        const droppedId = p.primaryId;
        target.primaryId = droppedId;
        target.activeSlot = 1;
        if (this.config.online && !target.isBot) {
          this.net.send({ type: 'drop', to: target.id, wId: droppedId });
        }
        p.primaryId = null;
        p.activeSlot = 2;
        this.resetActorAmmo(p);
        this.syncWeaponVisual();
        return true;
      },
      onClose: () => {}
    });
  }

  toggleStatsModal() {
    const modal = document.getElementById('modal-layer');
    const kd = this.matchStats.deaths === 0 ? this.matchStats.kills : (this.matchStats.kills / this.matchStats.deaths).toFixed(2);
    const hsPct = this.matchStats.kills === 0 ? 0 : Math.round((this.matchStats.headshots / this.matchStats.kills) * 100);
    modal.classList.remove('hidden');
    modal.innerHTML = `
      <div class="modal-card">
        <div class="row-between">
          <h3 style="margin:0">${t('hud_stats_title', this.lang)}</h3>
          <button id="st-close" class="btn btn-primary">${t('close', this.lang)}</button>
        </div>
        <div style="display:flex;gap:12px;margin:10px 0;font-size:13px;">
          <span>K: <strong>${this.matchStats.kills}</strong></span>
          <span>D: <strong>${this.matchStats.deaths}</strong></span>
          <span>K/D: <strong>${kd}</strong></span>
          <span>HS%: <strong>${hsPct}%</strong></span>
          <span>DMG: <strong>${Math.round(this.matchStats.damage)}</strong></span>
          <span>Streak: <strong>${this.matchStats.bestStreak}</strong></span>
        </div>
        <div style="max-height:200px;overflow-y:auto;">
          ${this.actors.map((a) => `<div class="setting-row"><span>${a.name} (${a.team})</span><span>${a.kills} / ${a.deaths}</span></div>`).join('')}
        </div>
      </div>
    `;
    document.getElementById('st-close').onclick = () => modal.classList.add('hidden');
  }

  confirmQuit() {
    const modal = document.getElementById('modal-layer');
    modal.classList.remove('hidden');
    modal.innerHTML = `
      <div class="modal-card" style="max-width:340px;text-align:center;">
        <h3 style="margin-top:0">${t('hud_leave_confirm', this.lang)}</h3>
        <div class="row-between">
          <button id="q-cancel" class="btn">${t('cancel', this.lang)}</button>
          <button id="q-yes" class="btn btn-pro active">${t('confirm', this.lang)}</button>
        </div>
      </div>
    `;
    document.getElementById('q-cancel').onclick = () => modal.classList.add('hidden');
    document.getElementById('q-yes').onclick = () => {
      modal.classList.add('hidden');
      this.cleanup();
      this.onExit({ finished: false });
    };
  }

  bindNetMessages() {
    if (!this.config.online || !this.net) return;
    this.unsubLobby = this.net.onLobbyUpdate((evt) => {
      if (!this.running) return;
      if (evt.type === 'reconnecting') {
        this.reconnecting = true;
        this.hud.setNetStatus(t('hud_reconnecting', this.lang));
      } else if (evt.type === 'connected') {
        this.reconnecting = false;
        this.hud.setNetStatus('');
      }
    });
    this.unsubNet = this.net.onMessage((fromId, msg) => {
      if (!this.running || !msg) return;
      if (msg.type === 'state') {
        const a = this.actors.find((x) => x.id === fromId);
        if (a) {
          a.x = msg.x / 100; a.y = msg.y / 100; a.z = msg.z / 100;
          a.yaw = msg.yaw / 100; a.pitch = msg.pitch / 100;
          a.crouched = Boolean(msg.c); a.alive = Boolean(msg.a);
          a.moving = true;
        }
      } else if (msg.type === 'bot_state' && Array.isArray(msg.bots)) {
        msg.bots.forEach((b) => {
          const a = this.actors.find((x) => x.id === b.id);
          if (a) {
            a.x = b.x / 100; a.y = b.y / 100; a.z = b.z / 100;
            a.yaw = b.yaw / 100; a.alive = Boolean(b.a); a.moving = Boolean(b.m);
          }
        });
      } else if (msg.type === 'hit' && msg.to === this.local.id) {
        // Victim-side validation
        const shooterId = msg.fromBot || fromId;
        const shooter = this.actors.find((x) => x.id === shooterId);
        const w = WEAPONS[msg.wId];
        if (!shooter || !w || !this.local.alive) return;
        if (this.config.mode === 'arena_strike' && shooter.team === this.local.team) return;
        if (msg.dmg > w.damage.head * 1.1 && !this.config.oneShot) return;
        const out = applyDamageToTarget(this.local, msg.dmg, msg.zone, this.config.mode, this.config.ruleset, this.config.oneShot);
        this.hud.showDamageFlash();
        if (out.killed) {
          this.net.send({ type: 'kill', killerId: shooterId, victimId: this.local.id, zone: msg.zone });
          this.onActorKilled(shooter, this.local, msg.zone === 'head' ? ['HEADSHOT'] : []);
        }
      } else if (msg.type === 'kill') {
        const k = this.actors.find((x) => x.id === msg.killerId);
        const v = this.actors.find((x) => x.id === msg.victimId);
        if (v && k && !v.isLocal) this.onActorKilled(k, v, msg.zone === 'head' ? ['HEADSHOT'] : []);
      } else if (msg.type === 'drop' && msg.to === this.local.id && WEAPONS[msg.wId]) {
        this.local.primaryId = msg.wId;
        this.local.activeSlot = 1;
        this.resetActorAmmo(this.local);
        this.syncWeaponVisual();
      } else if (msg.type === 'round' && msg.rs) {
        Object.assign(this.roundState, msg.rs);
      }
    });
  }

  finishMatch() {
    const won = this.config.mode === 'sniper_shooter'
      ? this.actors.every((a) => a.id === this.local.id || this.local.kills >= a.kills)
      : (this.local.team === 'sun' ? this.roundState.sunScore > this.roundState.moonScore : this.roundState.moonScore > this.roundState.sunScore);

    let rankResult = null;
    updateSave((s) => {
      s.stats.kills += this.matchStats.kills;
      s.stats.deaths += this.matchStats.deaths;
      s.stats.headshots += this.matchStats.headshots;
      s.stats.damage += Math.round(this.matchStats.damage);
      s.stats.bestStreak = Math.max(s.stats.bestStreak, this.matchStats.bestStreak);
      s.stats.matches++;
      if (won) s.stats.wins++;

      if (this.config.online && this.config.ranked) {
        const key = this.config.mode === 'sniper_shooter' ? 'sniper' : 'arena';
        rankResult = applyMatchRating(s.ranks[key], won, this.matchStats.kills);
        s.ranks[key] = rankResult.next;
      }
    });

    this.cleanup();
    this.onExit({ finished: true, won, stats: this.matchStats, rankResult });
  }

  cleanup() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResize);
    if (this.gyroHandler) window.removeEventListener('devicemotion', this.gyroHandler);
    if (this.unsubNet) this.unsubNet();
    if (this.unsubLobby) this.unsubLobby();
    if (this.hud) this.hud.destroy();
    if (this.renderer) this.renderer.dispose();
    document.getElementById('screen-game').classList.add('hidden');
  }
}

// ===== src/ui/loading.js =====
// Loading screen: progress bar, rotating tips, storage test, audio check, asset preload.

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function runLoadingScreen(lang, onComplete) {
  const screen = document.getElementById('screen-loading');
  const fill = document.getElementById('loading-bar-fill');
  const barWrap = fill?.parentElement;
  const statusEl = document.getElementById('loading-status');
  const pctEl = document.getElementById('loading-percent');
  const tipEl = document.getElementById('loading-tip-rotating');

  screen.classList.remove('hidden');

  let tipIdx = Math.floor(Math.random() * TIPS.length);
  const showTip = () => {
    const item = TIPS[tipIdx % TIPS.length];
    if (tipEl) tipEl.textContent = item[lang] || item.en;
    tipIdx++;
  };
  showTip();
  const tipTimer = setInterval(showTip, 2000);

  const setProgress = (pct, labelKey) => {
    const p = Math.max(0, Math.min(100, pct));
    if (fill) fill.style.width = `${p}%`;
    if (barWrap) barWrap.setAttribute('aria-valuenow', String(p));
    if (pctEl) pctEl.textContent = `${p}%`;
    if (statusEl && labelKey) statusEl.textContent = t(labelKey, lang);
  };

  setProgress(15, 'load_storage');
  const storageOk = testStorage();
  await delay(180);

  setProgress(45, 'load_audio');
  const audioOk = await audio.runSelfTest();
  await delay(180);

  setProgress(75, 'load_assets');
  let threeReady = false;
  try {
    await import('./vendor/three.module.min.js');
    threeReady = true;
  } catch (_) {
    threeReady = false;
  }
  await delay(200);

  setProgress(100, 'load_ready');
  await delay(220);

  clearInterval(tipTimer);
  screen.classList.add('hidden');
  onComplete({ storageOk, audioOk, threeReady });
}

// ===== src/ui/firstRun.js =====
// First-run onboarding: Nickname (max 12, default noob123) -> 3-screen Tutorial -> Normal/Pro choice.

function runFirstRunFlow(onDone) {
  const screen = document.getElementById('screen-firstrun');
  const save = loadSave();
  const lang = save.language;

  let step = save.nickname ? (save.firstRunDone ? 'ruleset' : 'tutorial') : 'nickname';
  let tutPage = 0;

  const render = () => {
    screen.classList.remove('hidden');
    if (step === 'nickname') {
      screen.innerHTML = `
        <div class="card-panel">
          <h2>${t('nick_title', lang)}</h2>
          <p style="color:var(--muted)">${t('nick_desc', lang)}</p>
          <input id="nick-input" class="input-field" maxlength="12" value="${save.nickname || 'noob123'}" autocomplete="off">
          <div class="row-between">
            <span></span>
            <button id="nick-next" class="btn btn-primary">${t('nick_continue', lang)}</button>
          </div>
        </div>
      `;
      const input = document.getElementById('nick-input');
      document.getElementById('nick-next').onclick = () => {
        audio.playClick(1.1);
        const clean = (input.value || 'noob123').trim().slice(0, 12) || 'noob123';
        updateSave((s) => { s.nickname = clean; });
        step = 'tutorial';
        render();
      };
      return;
    }

    if (step === 'tutorial') {
      const titles = [t('tut_1_t', lang), t('tut_2_t', lang), t('tut_3_t', lang)];
      const descs = [t('tut_1_d', lang), t('tut_2_d', lang), t('tut_3_d', lang)];
      const isLast = tutPage === 2;
      screen.innerHTML = `
        <div class="card-panel">
          <div class="row-between">
            <span class="brand-tag">${tutPage + 1} / 3</span>
            <button id="tut-skip" class="btn btn-ghost">${t('tut_skip', lang)}</button>
          </div>
          <h2 style="margin-top:10px">${titles[tutPage]}</h2>
          <p style="color:var(--muted);line-height:1.5">${descs[tutPage]}</p>
          <div class="row-between" style="margin-top:18px">
            <div style="display:flex;gap:6px">
              ${[0, 1, 2].map((i) => `<span style="width:10px;height:10px;border-radius:50%;background:${i === tutPage ? 'var(--accent)' : 'var(--panel-border)'}"></span>`).join('')}
            </div>
            <button id="tut-next" class="btn btn-primary">${isLast ? t('tut_done', lang) : t('tut_next', lang)}</button>
          </div>
        </div>
      `;
      document.getElementById('tut-skip').onclick = () => {
        audio.playClick(0.95);
        step = save.ruleset ? 'done' : 'ruleset';
        finishOrNext();
      };
      document.getElementById('tut-next').onclick = () => {
        audio.playClick(1.1);
        if (isLast) {
          step = save.ruleset ? 'done' : 'ruleset';
          finishOrNext();
        } else {
          tutPage++;
          render();
        }
      };
      return;
    }

    if (step === 'ruleset') {
      screen.innerHTML = `
        <div class="card-panel">
          <h2 style="margin:0 0 6px">${t('ruleset_title', lang)}</h2>
          <p style="margin:0;color:var(--muted);font-size:13px">${t('ruleset_sub', lang)}</p>
          <div class="ruleset-grid">
            <button id="pick-normal" class="ruleset-card normal">
              <strong style="font-size:20px;color:#4ade80">${t('normal_name', lang)}</strong>
              <p style="margin:10px 0 0;font-size:13px;color:var(--text)">${t('normal_desc', lang)}</p>
            </button>
            <button id="pick-pro" class="ruleset-card pro">
              <strong style="font-size:20px;color:#f87171">${t('pro_name', lang)}</strong>
              <p style="margin:10px 0 0;font-size:13px;color:var(--text)">${t('pro_desc', lang)}</p>
            </button>
          </div>
        </div>
      `;
      document.getElementById('pick-normal').onclick = () => chooseRuleset('normal');
      document.getElementById('pick-pro').onclick = () => chooseRuleset('pro');
    }
  };

  const finishOrNext = () => {
    if (step === 'done') {
      updateSave((s) => { s.firstRunDone = true; });
      screen.classList.add('hidden');
      onDone();
    } else {
      render();
    }
  };

  const chooseRuleset = (mode) => {
    audio.playClick(1.2);
    updateSave((s) => {
      s.ruleset = mode;
      s.firstRunDone = true;
    });
    screen.classList.add('hidden');
    onDone();
  };

  render();
}

// ===== src/ui/menuPreview.js =====
// Shared 3D preview renderer for Main Menu, Character Creator, and Weapons Armory.

class MenuPreview {
  constructor(container, save, mode = 'character') {
    this.container = container;
    this.save = save;
    this.mode = mode; // 'character' | 'weapon'
    this.weaponId = save.equippedPrimary || 'kestrel';
    this.rafId = 0;
    this.lastFrame = 0;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.group = null;
    this.disposed = false;
  }

  async start() {
    this.stop();
    this.disposed = false;
    try {
      const THREE = await import('./vendor/three.module.min.js');
      if (this.disposed) return;
      this.THREE = THREE;
      this.initThree(THREE);
    } catch (_) {
      if (!this.disposed) this.initFallback2D();
    }
  }

  initThree(THREE) {
    const w = Math.max(220, this.container.clientWidth);
    const h = Math.max(160, this.container.clientHeight);
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(w, h, false);
    this.container.innerHTML = '';
    this.container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 30);
    if (this.mode === 'weapon') {
      camera.position.set(0.45, 0.22, 0.95);
      camera.lookAt(0, 0, 0.12);
    } else {
      camera.position.set(0, 1.15, 3.0);
      camera.lookAt(0, 0.95, 0);
    }

    scene.add(new THREE.HemisphereLight(0xffffff, 0x334155, 1.2));
    const dir = new THREE.DirectionalLight(0xfff4d6, 0.9);
    dir.position.set(2, 4, 3);
    scene.add(dir);

    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.rebuildModel();

    this.onResize = () => {
      if (!this.renderer || !this.container) return;
      const nw = Math.max(200, this.container.clientWidth);
      const nh = Math.max(150, this.container.clientHeight);
      this.camera.aspect = nw / nh;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(nw, nh, false);
    };
    window.addEventListener('resize', this.onResize);

    const frameMs = 1000 / (this.save.settings.fpsTarget || 30);
    const tick = (now) => {
      if (this.disposed) return;
      this.rafId = requestAnimationFrame(tick);
      if (now - this.lastFrame < frameMs) return;
      this.lastFrame = now;
      if (this.group) this.group.rotation.y += 0.016;
      renderer.render(scene, camera);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  rebuildModel(nextSave = this.save, weaponId = this.weaponId) {
    this.save = nextSave;
    this.weaponId = weaponId;
    if (!this.THREE || !this.scene) return;
    if (this.group) this.scene.remove(this.group);

    if (this.mode === 'weapon') {
      const wDef = WEAPONS[weaponId] || WEAPONS.kestrel;
      this.group = buildWeaponMesh(this.THREE, wDef, getWeaponConfig(this.save, wDef.id));
    } else {
      const wid = this.save.equippedPrimary || 'kestrel';
      this.group = buildCharacterModel(this.THREE, this.save.character, {
        team: 'sun',
        weaponId: wid,
        weaponConfig: getWeaponConfig(this.save, wid)
      });
    }
    this.scene.add(this.group);
  }

  initFallback2D() {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 240;
    this.container.innerHTML = '';
    this.container.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#334155';
    ctx.fillRect(176, 80, 48, 80);
  }

  stop() {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.rafId = 0;
    if (this.onResize) window.removeEventListener('resize', this.onResize);
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }
  }
}

// ===== src/ui/characterScreen.js =====
// Character Creator screen: boy/girl, skin, faces, 8 hair styles, 6 outfits, headwear, glasses, mask, shoes, backpack, auras, Random look.

function showCharacterScreen(onBack) {
  const screen = document.getElementById('screen-sub');
  const save = loadSave();
  const lang = save.language;
  let preview = null;

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const render = () => {
    const s = loadSave();
    const ch = s.character;
    screen.classList.remove('hidden');

    screen.innerHTML = `
      <header class="sub-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <button id="ch-back" class="btn">${t('back', lang)}</button>
          <h2 style="margin:0">${t('char_title', lang)}</h2>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:12px;color:#4ade80">${t('save_auto', lang)}</span>
          <button id="ch-random" class="btn btn-primary">${t('char_random', lang)}</button>
        </div>
      </header>
      <div class="sub-body">
        <div class="sub-scroll">
          <div class="setting-row">
            <span>Body</span>
            <div style="display:flex;gap:6px;">
              ${CHARACTER_OPTIONS.bodies.map((b) => `<button data-ch="body" data-val="${b}" class="btn ${ch.body === b ? 'btn-primary' : ''}">${b.toUpperCase()}</button>`).join('')}
            </div>
          </div>

          <div class="setting-row">
            <span>Skin Tone</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${CHARACTER_OPTIONS.skinTones.map((c) => `<button data-ch="skinTone" data-val="${c}" class="btn" style="min-width:48px;background:${c};border-color:${ch.skinTone === c ? '#fff' : 'transparent'}"></button>`).join('')}
            </div>
          </div>

          <div class="setting-row">
            <span>Face</span>
            <div style="display:flex;gap:6px;">
              ${CHARACTER_OPTIONS.faces.map((f) => `<button data-ch="face" data-val="${f}" class="btn ${ch.face === f ? 'btn-primary' : ''}">${f + 1}</button>`).join('')}
            </div>
          </div>

          <div class="setting-row">
            <span>Hair Style</span>
            <select id="ch-hair" class="select-field" style="width:auto;min-width:140px;">
              ${CHARACTER_OPTIONS.hairStyles.map((h) => `<option value="${h}" ${ch.hairStyle === h ? 'selected' : ''}>Style ${h + 1}</option>`).join('')}
            </select>
          </div>

          <div class="setting-row">
            <span>Hair Color</span>
            <input id="ch-hair-col" type="color" value="${ch.hairColor}" style="min-width:48px;min-height:48px;">
          </div>

          <div class="setting-row">
            <span>Outfit</span>
            <select id="ch-outfit" class="select-field" style="width:auto;min-width:150px;">
              ${CHARACTER_OPTIONS.outfits.map((o) => `<option value="${o}" ${ch.outfit === o ? 'selected' : ''}>${o.replace('_', ' ')}</option>`).join('')}
            </select>
          </div>

          <div class="setting-row">
            <span>Outfit Color</span>
            <input id="ch-out-col" type="color" value="${ch.outfitColor}" style="min-width:48px;min-height:48px;">
          </div>

          <div class="setting-row">
            <span>Headwear</span>
            <select id="ch-headwear" class="select-field" style="width:auto;min-width:140px;">
              ${CHARACTER_OPTIONS.headwear.map((o) => `<option value="${o}" ${ch.headwear === o ? 'selected' : ''}>${o}</option>`).join('')}
            </select>
          </div>

          <div class="setting-row">
            <span>Glasses / Mask</span>
            <div style="display:flex;gap:6px;">
              <select id="ch-glasses" class="select-field" style="width:auto;">
                ${CHARACTER_OPTIONS.glasses.map((o) => `<option value="${o}" ${ch.glasses === o ? 'selected' : ''}>${o}</option>`).join('')}
              </select>
              <select id="ch-mask" class="select-field" style="width:auto;">
                ${CHARACTER_OPTIONS.mask.map((o) => `<option value="${o}" ${ch.mask === o ? 'selected' : ''}>${o}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="setting-row">
            <span>Backpack / Aura</span>
            <div style="display:flex;gap:6px;">
              <select id="ch-bp" class="select-field" style="width:auto;">
                ${CHARACTER_OPTIONS.backpack.map((o) => `<option value="${o}" ${ch.backpack === o ? 'selected' : ''}>${o}</option>`).join('')}
              </select>
              <select id="ch-aura" class="select-field" style="width:auto;">
                ${CHARACTER_OPTIONS.auras.map((o) => `<option value="${o}" ${ch.aura === o ? 'selected' : ''}>${o}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>
        <div class="sub-preview"><div id="ch-preview-host" style="width:100%;height:100%"></div></div>
      </div>
    `;

    if (preview) preview.stop();
    preview = new MenuPreview(document.getElementById('ch-preview-host'), s, 'character');
    preview.start();

    document.getElementById('ch-back').onclick = () => {
      audio.playClick(0.95);
      if (preview) preview.stop();
      screen.classList.add('hidden');
      onBack();
    };

    document.getElementById('ch-random').onclick = () => {
      audio.playClick(1.15);
      updateSave((sv) => {
        sv.character = {
          body: pick(CHARACTER_OPTIONS.bodies),
          skinTone: pick(CHARACTER_OPTIONS.skinTones),
          face: pick(CHARACTER_OPTIONS.faces),
          hairStyle: pick(CHARACTER_OPTIONS.hairStyles),
          hairColor: pick(CHARACTER_OPTIONS.hairColors),
          outfit: pick(CHARACTER_OPTIONS.outfits),
          outfitColor: pick(CHARACTER_OPTIONS.outfitColors),
          headwear: pick(CHARACTER_OPTIONS.headwear),
          glasses: pick(CHARACTER_OPTIONS.glasses),
          mask: pick(CHARACTER_OPTIONS.mask),
          shoes: pick(CHARACTER_OPTIONS.shoes),
          backpack: pick(CHARACTER_OPTIONS.backpack),
          aura: pick(CHARACTER_OPTIONS.auras)
        };
      });
      render();
    };

    screen.querySelectorAll('[data-ch]').forEach((btn) => {
      btn.onclick = () => {
        const key = btn.getAttribute('data-ch');
        const raw = btn.getAttribute('data-val');
        const val = key === 'face' ? Number(raw) : raw;
        updateSave((sv) => { sv.character[key] = val; });
        audio.playClick(1.05);
        render();
      };
    });

    const bindSel = (id, key, isNum = false) => {
      document.getElementById(id).onchange = (e) => {
        const val = isNum ? Number(e.target.value) : e.target.value;
        updateSave((sv) => { sv.character[key] = val; });
        preview.rebuildModel(loadSave());
      };
    };
    bindSel('ch-hair', 'hairStyle', true);
    bindSel('ch-hair-col', 'hairColor');
    bindSel('ch-outfit', 'outfit');
    bindSel('ch-out-col', 'outfitColor');
    bindSel('ch-headwear', 'headwear');
    bindSel('ch-glasses', 'glasses');
    bindSel('ch-mask', 'mask');
    bindSel('ch-bp', 'backpack');
    bindSel('ch-aura', 'aura');
  };

  render();
}

// ===== src/ui/weaponsScreen.js =====
// Weapons Armory screen: weapon selector, 3D rotating preview, Skin/Accessory/Settings tabs, and Inspect spin.

function showWeaponsScreen(onBack) {
  const screen = document.getElementById('screen-sub');
  const save = loadSave();
  const lang = save.language;
  const list = Object.values(WEAPONS);
  let selectedId = save.equippedPrimary || 'kestrel';
  let activeTab = 'skin';
  let preview = null;

  const setCfg = (mutator) => {
    updateSave((sv) => {
      if (!sv.weaponConfigs[selectedId]) sv.weaponConfigs[selectedId] = getWeaponConfig(sv, selectedId);
      mutator(sv.weaponConfigs[selectedId]);
    });
    if (preview) preview.rebuildModel(loadSave(), selectedId);
  };

  const render = () => {
    const s = loadSave();
    const w = WEAPONS[selectedId] || WEAPONS.kestrel;
    const cfg = getWeaponConfig(s, w.id);
    screen.classList.remove('hidden');

    screen.innerHTML = `
      <header class="sub-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <button id="wp-back" class="btn">${t('back', lang)}</button>
          <h2 style="margin:0">${t('weapons_title', lang)}</h2>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button id="wp-equip" class="btn btn-primary">${s.equippedPrimary === w.id || s.equippedSidearm === w.id ? 'EQUIPPED' : 'EQUIP'}</button>
          <button id="wp-inspect" class="btn">${t('inspect_btn', lang)}</button>
        </div>
      </header>
      <div class="sub-body">
        <div class="sub-scroll">
          <select id="wp-select" class="select-field">
            ${list.map((item) => `<option value="${item.id}" ${item.id === selectedId ? 'selected' : ''}>${item.name} (${item.category.toUpperCase()} • H:${item.damage.head} B:${item.damage.body})</option>`).join('')}
          </select>

          <div class="tab-row">
            <button data-tab="skin" class="btn ${activeTab === 'skin' ? 'btn-primary' : ''}">${t('tab_skin', lang)}</button>
            <button data-tab="acc" class="btn ${activeTab === 'acc' ? 'btn-primary' : ''}">${t('tab_acc', lang)}</button>
            <button data-tab="wset" class="btn ${activeTab === 'wset' ? 'btn-primary' : ''}">${t('tab_wset', lang)}</button>
          </div>

          <div id="wp-tab-body"></div>
        </div>
        <div class="sub-preview"><div id="wp-preview-host" style="width:100%;height:100%"></div></div>
      </div>
    `;

    const tabHost = document.getElementById('wp-tab-body');
    if (activeTab === 'skin') {
      tabHost.innerHTML = `
        <div class="grid-2" style="margin-bottom:8px;">
          ${SKIN_PRESETS.map((p) => `<button data-skin="${p.id}" class="btn ${!cfg.useCustom && cfg.skinId === p.id ? 'btn-primary' : ''}" style="border-left:6px solid ${p.rarity}">${p.name}</button>`).join('')}
        </div>
        <div class="setting-row"><span>Custom Colors</span><div style="display:flex;gap:6px;"><input id="sk-base" type="color" value="${cfg.customBase}"><input id="sk-acc" type="color" value="${cfg.customAccent}"></div></div>
        <div class="setting-row"><span>Pattern / Finish</span><div style="display:flex;gap:6px;">
          <select id="sk-pat" class="select-field" style="width:auto;">${['solid','stripes','grid','cracks','camo','pixel'].map((x) => `<option value="${x}" ${cfg.pattern === x ? 'selected' : ''}>${x}</option>`).join('')}</select>
          <select id="sk-fin" class="select-field" style="width:auto;">${['matte','glossy','metallic'].map((x) => `<option value="${x}" ${cfg.finish === x ? 'selected' : ''}>${x}</option>`).join('')}</select>
        </div></div>
      `;
      tabHost.querySelectorAll('[data-skin]').forEach((b) => {
        b.onclick = () => {
          setCfg((c) => { c.skinId = b.getAttribute('data-skin'); c.useCustom = false; });
          render();
        };
      });
      document.getElementById('sk-base').onchange = (e) => setCfg((c) => { c.customBase = e.target.value; c.useCustom = true; });
      document.getElementById('sk-acc').onchange = (e) => setCfg((c) => { c.customAccent = e.target.value; c.useCustom = true; });
      document.getElementById('sk-pat').onchange = (e) => setCfg((c) => { c.pattern = e.target.value; c.useCustom = true; });
      document.getElementById('sk-fin').onchange = (e) => setCfg((c) => { c.finish = e.target.value; c.useCustom = true; });
    } else if (activeTab === 'acc') {
      tabHost.innerHTML = `
        ${Object.keys(ACCESSORY_OPTIONS).map((k) => `
          <div class="setting-row">
            <span>${k.toUpperCase()}</span>
            <select data-acc="${k}" class="select-field" style="width:auto;min-width:140px;">
              ${ACCESSORY_OPTIONS[k].map((v) => `<option value="${v}" ${cfg[k] === v ? 'selected' : ''}>${v}</option>`).join('')}
            </select>
          </div>
        `).join('')}
        <div class="setting-row"><span>Tracer / Muzzle Color</span><div style="display:flex;gap:6px;"><input id="acc-tr" type="color" value="${cfg.tracerColor}"><input id="acc-mz" type="color" value="${cfg.muzzleColor}"></div></div>
        <div class="setting-row"><span>Kill Counter</span><input id="acc-kc" type="checkbox" ${cfg.killCounter ? 'checked' : ''} style="min-width:24px;min-height:24px;"></div>
      `;
      tabHost.querySelectorAll('[data-acc]').forEach((sel) => {
        sel.onchange = (e) => setCfg((c) => { c[sel.getAttribute('data-acc')] = e.target.value; });
      });
      document.getElementById('acc-tr').onchange = (e) => setCfg((c) => { c.tracerColor = e.target.value; });
      document.getElementById('acc-mz').onchange = (e) => setCfg((c) => { c.muzzleColor = e.target.value; });
      document.getElementById('acc-kc').onchange = (e) => setCfg((c) => { c.killCounter = e.target.checked; });
    } else {
      tabHost.innerHTML = `
        <div class="setting-row"><span>Sens Multiplier (${cfg.sensMult}x)</span><input id="ws-sens" type="range" min="0.4" max="2.0" step="0.05" value="${cfg.sensMult}"></div>
        <div class="setting-row"><span>Scope Sens (${cfg.scopeSensMult}x)</span><input id="ws-sc" type="range" min="0.3" max="2.0" step="0.05" value="${cfg.scopeSensMult}"></div>
        <div class="setting-row"><span>View-Model Position</span>
          <select id="ws-vm" class="select-field" style="width:auto;">
            ${['left', 'center', 'right'].map((p) => `<option value="${p}" ${cfg.viewModelPos === p ? 'selected' : ''}>${p}</option>`).join('')}
          </select>
        </div>
      `;
      document.getElementById('ws-sens').oninput = (e) => setCfg((c) => { c.sensMult = Number(e.target.value); });
      document.getElementById('ws-sc').oninput = (e) => setCfg((c) => { c.scopeSensMult = Number(e.target.value); });
      document.getElementById('ws-vm').onchange = (e) => setCfg((c) => { c.viewModelPos = e.target.value; });
    }

    if (preview) preview.stop();
    preview = new MenuPreview(document.getElementById('wp-preview-host'), s, 'weapon');
    preview.weaponId = selectedId;
    preview.start();

    document.getElementById('wp-back').onclick = () => {
      audio.playClick(0.95);
      if (preview) preview.stop();
      screen.classList.add('hidden');
      onBack();
    };
    document.getElementById('wp-select').onchange = (e) => { selectedId = e.target.value; render(); };
    document.getElementById('wp-equip').onclick = () => {
      updateSave((sv) => {
        if (w.slot === 1) sv.equippedPrimary = w.id;
        else if (w.slot === 2) sv.equippedSidearm = w.id;
      });
      audio.playClick(1.2);
      render();
    };
    document.getElementById('wp-inspect').onclick = () => {
      audio.playClick(1.1);
      if (preview && preview.group) preview.group.rotation.y += 1.6;
    };
    screen.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => { activeTab = b.getAttribute('data-tab'); audio.playClick(1.0); render(); };
    });
  };

  render();
}

// ===== src/ui/statsScreen.js =====
// Career Stats & Ranks screen showing Arena & Sniper badges, placement progress, and all 9 original tiers.

function showStatsScreen(onBack) {
  const screen = document.getElementById('screen-sub');
  const save = loadSave();
  const lang = save.language;
  const st = save.stats;
  const arenaRank = getRankInfo(save.ranks.arena);
  const sniperRank = getRankInfo(save.ranks.sniper);
  const kd = st.deaths === 0 ? st.kills : (st.kills / st.deaths).toFixed(2);
  const hs = st.kills === 0 ? 0 : Math.round((st.headshots / st.kills) * 100);

  screen.classList.remove('hidden');
  screen.innerHTML = `
    <header class="sub-topbar">
      <div style="display:flex;align-items:center;gap:10px;">
        <button id="st-back" class="btn">${t('back', lang)}</button>
        <h2 style="margin:0">${t('menu_stats', lang)}</h2>
      </div>
      <span style="font-size:12px;color:var(--muted)">ID: ${save.accountId}</span>
    </header>
    <div class="sub-body">
      <div class="sub-scroll">
        <div class="grid-2">
          <div class="ruleset-card" style="min-height:auto;">
            <div style="display:flex;align-items:center;gap:10px;">
              ${renderRankBadgeSvg(arenaRank, 40)}
              <div>
                <div style="font-size:11px;color:var(--muted)">${t('mode_arena', lang)}</div>
                <strong>${t(arenaRank.tier.nameKey, lang)} ${arenaRank.division}</strong>
              </div>
            </div>
            <div class="stat-mini-bar" style="margin-top:8px;"><div style="width:${Math.round(arenaRank.progress * 100)}%"></div></div>
          </div>
          <div class="ruleset-card" style="min-height:auto;">
            <div style="display:flex;align-items:center;gap:10px;">
              ${renderRankBadgeSvg(sniperRank, 40)}
              <div>
                <div style="font-size:11px;color:var(--muted)">${t('mode_sniper', lang)}</div>
                <strong>${t(sniperRank.tier.nameKey, lang)} ${sniperRank.division}</strong>
              </div>
            </div>
            <div class="stat-mini-bar" style="margin-top:8px;"><div style="width:${Math.round(sniperRank.progress * 100)}%"></div></div>
          </div>
        </div>
        <div class="setting-row"><span>Matches / Wins</span><strong>${st.matches} / ${st.wins}</strong></div>
        <div class="setting-row"><span>Kills / Deaths / K/D</span><strong>${st.kills} / ${st.deaths} (${kd})</strong></div>
        <div class="setting-row"><span>Headshot %</span><strong>${hs}%</strong></div>
        <div class="setting-row"><span>Total Damage</span><strong>${st.damage}</strong></div>
        <div class="setting-row"><span>Best Streak</span><strong>${st.bestStreak}</strong></div>
      </div>
      <div class="sub-scroll">
        <strong style="font-size:14px">Rank Tiers</strong>
        ${RANK_TIERS.map((r) => `
          <div class="setting-row">
            <span style="display:inline-flex;align-items:center;gap:8px;">
              <span style="width:12px;height:12px;border-radius:4px;background:${r.color};display:inline-block;"></span>
              ${t(r.nameKey, lang)}
            </span>
            <span style="color:var(--muted)">${r.divisions === 1 ? 'Apex' : 'I • II • III'}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  document.getElementById('st-back').onclick = () => {
    audio.playClick(0.95);
    screen.classList.add('hidden');
    onBack();
  };
}

// ===== src/ui/settingsScreen.js =====
// Complete Settings Screen: controls, sensitivities, crosshair, layout editor, display, perf, audio, kill marker, backup, language.

function showSettingsScreen(onBack, onReplayTutorial) {
  const screen = document.getElementById('screen-sub');
  const modal = document.getElementById('modal-layer');
  let activeTab = 'controls';

  const setVal = (mutator, rerender = false) => {
    updateSave(mutator);
    audio.setVolumes(loadSave().settings);
    if (rerender) render();
  };

  const render = () => {
    const s = loadSave();
    const st = s.settings;
    const lang = s.language;
    screen.classList.remove('hidden');

    screen.innerHTML = `
      <header class="sub-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <button id="set-back" class="btn">${t('back', lang)}</button>
          <h2 style="margin:0">${t('settings_title', lang)}</h2>
        </div>
        <span style="font-size:12px;color:#4ade80">${t('save_auto', lang)}</span>
      </header>
      <div class="sub-body" style="grid-template-columns:1fr;">
        <div class="sub-scroll">
          <div class="tab-row">
            <button data-stab="controls" class="btn ${activeTab === 'controls' ? 'btn-primary' : ''}">Controls</button>
            <button data-stab="crosshair" class="btn ${activeTab === 'crosshair' ? 'btn-primary' : ''}">Crosshair & Marker</button>
            <button data-stab="display" class="btn ${activeTab === 'display' ? 'btn-primary' : ''}">Display & Perf</button>
            <button data-stab="audio" class="btn ${activeTab === 'audio' ? 'btn-primary' : ''}">Audio</button>
            <button data-stab="account" class="btn ${activeTab === 'account' ? 'btn-primary' : ''}">Account</button>
          </div>
          <div id="set-body"></div>
        </div>
      </div>
    `;

    const body = document.getElementById('set-body');

    if (activeTab === 'controls') {
      body.innerHTML = `
        <div class="setting-row"><span>Hip Sens (${st.sensHip})</span><input id="s-hip" type="range" min="0.3" max="2.5" step="0.05" value="${st.sensHip}"></div>
        <div class="setting-row"><span>Scope 1 Sens (${st.sensScope1})</span><input id="s-sc1" type="range" min="0.2" max="2.0" step="0.05" value="${st.sensScope1}"></div>
        <div class="setting-row"><span>Scope 2 Sens (${st.sensScope2})</span><input id="s-sc2" type="range" min="0.2" max="2.0" step="0.05" value="${st.sensScope2}"></div>
        <div class="setting-row"><span>ADS Sens (${st.sensAds})</span><input id="s-ads" type="range" min="0.2" max="2.0" step="0.05" value="${st.sensAds}"></div>
        <div class="setting-row"><span>Gyroscope Sens (${st.sensGyro})</span><input id="s-gyr" type="range" min="0.2" max="2.5" step="0.05" value="${st.sensGyro}"></div>
        <div class="setting-row"><span>${t('settings_hud', lang)} (${st.hudScale}%)</span><input id="s-hud" type="range" min="70" max="150" value="${st.hudScale}"></div>
        <div class="setting-row"><span>Gyroscope Aim</span><input id="s-gyro-on" type="checkbox" ${st.gyroEnabled ? 'checked' : ''}></div>
        <div class="setting-row"><span>Invert Y</span><input id="s-invy" type="checkbox" ${st.invertY ? 'checked' : ''}></div>
        <div class="setting-row"><span>Double FIRE Button (Left + Right)</span><input id="s-dfire" type="checkbox" ${st.doubleFire ? 'checked' : ''}></div>
        <div class="setting-row"><span>Floating Joystick</span><input id="s-fjoy" type="checkbox" ${st.floatingJoystick ? 'checked' : ''}></div>
        <div class="setting-row"><span>Left-Handed HUD</span><input id="s-lh" type="checkbox" ${st.leftHanded ? 'checked' : ''}></div>
        <div style="margin-top:10px;"><button id="s-layout" class="btn btn-primary">${t('settings_layout', lang)}</button></div>
      `;
      document.getElementById('s-hip').oninput = (e) => setVal((sv) => { sv.settings.sensHip = Number(e.target.value); });
      document.getElementById('s-sc1').oninput = (e) => setVal((sv) => { sv.settings.sensScope1 = Number(e.target.value); });
      document.getElementById('s-sc2').oninput = (e) => setVal((sv) => { sv.settings.sensScope2 = Number(e.target.value); });
      document.getElementById('s-ads').oninput = (e) => setVal((sv) => { sv.settings.sensAds = Number(e.target.value); });
      document.getElementById('s-gyr').oninput = (e) => setVal((sv) => { sv.settings.sensGyro = Number(e.target.value); });
      document.getElementById('s-hud').oninput = (e) => {
        const v = Number(e.target.value);
        setVal((sv) => { sv.settings.hudScale = v; });
        applyHudScale(v);
      };
      document.getElementById('s-gyro-on').onchange = async (e) => {
        if (e.target.checked && typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
          try { await DeviceMotionEvent.requestPermission(); } catch (_) {}
        }
        setVal((sv) => { sv.settings.gyroEnabled = e.target.checked; });
      };
      document.getElementById('s-invy').onchange = (e) => setVal((sv) => { sv.settings.invertY = e.target.checked; });
      document.getElementById('s-dfire').onchange = (e) => setVal((sv) => { sv.settings.doubleFire = e.target.checked; });
      document.getElementById('s-fjoy').onchange = (e) => setVal((sv) => { sv.settings.floatingJoystick = e.target.checked; });
      document.getElementById('s-lh').onchange = (e) => setVal((sv) => { sv.settings.leftHanded = e.target.checked; });
      document.getElementById('s-layout').onclick = () => openLayoutEditor(render);
    } else if (activeTab === 'crosshair') {
      const ch = st.crosshair;
      const km = st.killMarker;
      body.innerHTML = `
        <div class="setting-row"><span>Crosshair Style / Color</span><div style="display:flex;gap:8px;">
          <select id="c-style" class="select-field" style="width:auto;">${['cross','dot'].map((x) => `<option value="${x}" ${ch.style===x?'selected':''}>${x}</option>`).join('')}</select>
          <input id="c-col" type="color" value="${ch.color}">
        </div></div>
        <div class="setting-row"><span>Size / Gap</span><div style="display:flex;gap:8px;"><input id="c-sz" type="range" min="3" max="16" value="${ch.size}"><input id="c-gap" type="range" min="1" max="12" value="${ch.gap}"></div></div>
        <div class="setting-row"><span>Center Dot / Outline</span><div style="display:flex;gap:12px;"><input id="c-dot" type="checkbox" ${ch.dot?'checked':''}><input id="c-out" type="checkbox" ${ch.outline?'checked':''}></div></div>
        <hr style="border-color:var(--panel-border);margin:10px 0;">
        <div class="setting-row"><span>Kill Marker Shape (10)</span>
          <select id="k-shape" class="select-field" style="width:auto;">${KILL_MARKER_SHAPES.map((x) => `<option value="${x}" ${km.shape===x?'selected':''}>${x}</option>`).join('')}</select>
        </div>
        <div class="setting-row"><span>Kill Marker Color & Sound</span><div style="display:flex;gap:8px;">
          <input id="k-col" type="color" value="${km.color}">
          <select id="k-snd" class="select-field" style="width:auto;">${KILL_MARKER_SOUNDS.map((x) => `<option value="${x}" ${km.sound===x?'selected':''}>${x}</option>`).join('')}</select>
        </div></div>
        <div class="setting-row"><span>Kill Marker Size (${km.size}x)</span><input id="k-sz" type="range" min="0.7" max="1.6" step="0.1" value="${km.size}"></div>
        <div style="margin-top:10px;display:flex;align-items:center;gap:12px;">
          <button id="k-test" class="btn btn-primary">${t('test_marker', lang)}</button>
          <span id="k-preview">${renderKillMarkerSvg(km.shape, km.color, 42)}</span>
        </div>
      `;
      document.getElementById('c-style').onchange = (e) => setVal((sv) => { sv.settings.crosshair.style = e.target.value; });
      document.getElementById('c-col').onchange = (e) => setVal((sv) => { sv.settings.crosshair.color = e.target.value; });
      document.getElementById('c-sz').oninput = (e) => setVal((sv) => { sv.settings.crosshair.size = Number(e.target.value); });
      document.getElementById('c-gap').oninput = (e) => setVal((sv) => { sv.settings.crosshair.gap = Number(e.target.value); });
      document.getElementById('c-dot').onchange = (e) => setVal((sv) => { sv.settings.crosshair.dot = e.target.checked; });
      document.getElementById('c-out').onchange = (e) => setVal((sv) => { sv.settings.crosshair.outline = e.target.checked; });
      document.getElementById('k-shape').onchange = (e) => setVal((sv) => { sv.settings.killMarker.shape = e.target.value; }, true);
      document.getElementById('k-col').onchange = (e) => setVal((sv) => { sv.settings.killMarker.color = e.target.value; }, true);
      document.getElementById('k-snd').onchange = (e) => setVal((sv) => { sv.settings.killMarker.sound = e.target.value; });
      document.getElementById('k-sz').oninput = (e) => setVal((sv) => { sv.settings.killMarker.size = Number(e.target.value); });
      document.getElementById('k-test').onclick = () => {
        audio.playTagChime(1, loadSave().settings.killMarker.sound);
        const box = document.getElementById('k-preview');
        box.style.transform = 'scale(1.25)';
        setTimeout(() => { box.style.transform = 'scale(1)'; }, 180);
      };
    } else if (activeTab === 'display') {
      body.innerHTML = `
        <div class="setting-row"><span>${t('settings_theme', lang)}</span>
          <div style="display:flex;gap:8px;">
            <button id="d-day" class="btn ${st.theme==='day'?'btn-primary':''}">${t('settings_day', lang)}</button>
            <button id="d-night" class="btn ${st.theme==='night'?'btn-primary':''}">${t('settings_night', lang)}</button>
          </div>
        </div>
        <div class="setting-row"><span>${t('settings_bg', lang)}</span>
          <select id="d-bg" class="select-field" style="width:auto;">
            ${['sunny_field','city_dusk','space','beach','snow','neon'].map((x) => `<option value="${x}" ${st.menuBg===x?'selected':''}>${x.replace('_',' ')}</option>`).join('')}
          </select>
        </div>
        <div class="setting-row"><span>${t('settings_lang', lang)}</span>
          <button id="d-lang" class="btn">${lang === 'ar' ? 'English' : 'العربية (RTL)'}</button>
        </div>
        <div class="setting-row"><span>Target FPS</span>
          <select id="d-fps" class="select-field" style="width:auto;">
            ${[30,45,60].map((f) => `<option value="${f}" ${st.fpsTarget===f?'selected':''}>${f} FPS</option>`).join('')}
          </select>
        </div>
        <div class="setting-row"><span>Performance Mode (Auto)</span><input id="d-perf" type="checkbox" ${st.perfMode==='auto'?'checked':''}></div>
        <div class="setting-row"><span>Reduced Effects</span><input id="d-red" type="checkbox" ${st.reducedEffects?'checked':''}></div>
        <div class="setting-row"><span>Show FPS & Ping</span><input id="d-fpsping" type="checkbox" ${st.showFpsPing?'checked':''}></div>
        <div class="setting-row"><span>Damage Numbers</span><input id="d-dmgnum" type="checkbox" ${st.damageNumbers?'checked':''}></div>
        <div class="setting-row"><span>Fill with Bots (Online)</span><input id="d-fill" type="checkbox" ${st.fillWithBots?'checked':''}></div>
      `;
      document.getElementById('d-day').onclick = () => { setVal((sv) => { sv.settings.theme = 'day'; }, true); applyTheme('day', loadSave().settings.menuBg); };
      document.getElementById('d-night').onclick = () => { setVal((sv) => { sv.settings.theme = 'night'; }, true); applyTheme('night', loadSave().settings.menuBg); };
      document.getElementById('d-bg').onchange = (e) => { setVal((sv) => { sv.settings.menuBg = e.target.value; }); applyTheme(loadSave().settings.theme, e.target.value); };
      document.getElementById('d-lang').onclick = () => { setVal((sv) => { sv.language = sv.language === 'ar' ? 'en' : 'ar'; }, true); applyLanguage(loadSave().language); };
      document.getElementById('d-fps').onchange = (e) => setVal((sv) => { sv.settings.fpsTarget = Number(e.target.value); });
      document.getElementById('d-perf').onchange = (e) => setVal((sv) => { sv.settings.perfMode = e.target.checked ? 'auto' : 'fixed'; });
      document.getElementById('d-red').onchange = (e) => setVal((sv) => { sv.settings.reducedEffects = e.target.checked; });
      document.getElementById('d-fpsping').onchange = (e) => setVal((sv) => { sv.settings.showFpsPing = e.target.checked; });
      document.getElementById('d-dmgnum').onchange = (e) => setVal((sv) => { sv.settings.damageNumbers = e.target.checked; });
      document.getElementById('d-fill').onchange = (e) => setVal((sv) => { sv.settings.fillWithBots = e.target.checked; });
    } else if (activeTab === 'audio') {
      body.innerHTML = `
        <div class="setting-row"><span>Master Volume</span><input id="a-m" type="range" min="0" max="1" step="0.05" value="${st.volMaster}"></div>
        <div class="setting-row"><span>Music Volume</span><input id="a-mu" type="range" min="0" max="1" step="0.05" value="${st.volMusic}"></div>
        <div class="setting-row"><span>Effects Volume</span><input id="a-fx" type="range" min="0" max="1" step="0.05" value="${st.volEffects}"></div>
        <div class="setting-row"><span>Voice Volume</span><input id="a-vo" type="range" min="0" max="1" step="0.05" value="${st.volVoice}"></div>
        <div class="setting-row"><span>Footsteps Volume</span><input id="a-ft" type="range" min="0" max="1" step="0.05" value="${st.volFootsteps}"></div>
        <div class="setting-row"><span>Haptics (Vibration)</span><input id="a-hap" type="checkbox" ${st.haptics?'checked':''}></div>
      `;
      document.getElementById('a-m').oninput = (e) => setVal((sv) => { sv.settings.volMaster = Number(e.target.value); });
      document.getElementById('a-mu').oninput = (e) => setVal((sv) => { sv.settings.volMusic = Number(e.target.value); });
      document.getElementById('a-fx').oninput = (e) => setVal((sv) => { sv.settings.volEffects = Number(e.target.value); });
      document.getElementById('a-vo').oninput = (e) => setVal((sv) => { sv.settings.volVoice = Number(e.target.value); });
      document.getElementById('a-ft').oninput = (e) => setVal((sv) => { sv.settings.volFootsteps = Number(e.target.value); });
      document.getElementById('a-hap').onchange = (e) => setVal((sv) => { sv.settings.haptics = e.target.checked; });
    } else {
      body.innerHTML = `
        <div class="setting-row"><span>${t('settings_nick', lang)}</span><input id="ac-nick" class="input-field" style="width:180px;margin:0;" maxlength="12" value="${s.nickname || 'noob123'}"></div>
        <div class="setting-row"><span>Account ID</span><code>${s.accountId}</code></div>
        <div class="setting-row"><span>${t('settings_backup', lang)}</span>
          <div style="display:flex;gap:8px;">
            <button id="ac-exp" class="btn">Export JSON</button>
            <button id="ac-imp" class="btn">Import JSON</button>
          </div>
        </div>
        <p style="font-size:12px;color:var(--muted)">${t('privacy_link', lang)}</p>
        <div class="row-between" style="margin-top:12px;">
          <button id="ac-tut" class="btn">${t('settings_replay_tut', lang)}</button>
          <button id="ac-del" class="btn btn-pro active">${t('settings_delete', lang)}</button>
        </div>
      `;
      document.getElementById('ac-nick').onchange = (e) => setVal((sv) => { sv.nickname = (e.target.value || 'noob123').trim().slice(0, 12) || 'noob123'; });
      document.getElementById('ac-exp').onclick = () => {
        const blob = new Blob([exportSaveJson()], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `arena-strike-${s.accountId}.json`;
        a.click();
      };
      document.getElementById('ac-imp').onclick = () => {
        modal.classList.remove('hidden');
        modal.innerHTML = `<div class="modal-card"><h3>Import Save JSON</h3><textarea id="imp-txt" class="input-field" style="min-height:110px;"></textarea><div class="row-between"><button id="imp-c" class="btn">Cancel</button><button id="imp-ok" class="btn btn-primary">Import</button></div></div>`;
        document.getElementById('imp-c').onclick = () => modal.classList.add('hidden');
        document.getElementById('imp-ok').onclick = () => {
          if (importSaveJson(document.getElementById('imp-txt').value)) {
            modal.classList.add('hidden');
            location.reload();
          }
        };
      };
      document.getElementById('ac-tut').onclick = () => { screen.classList.add('hidden'); onReplayTutorial(); };
      document.getElementById('ac-del').onclick = () => {
        if (confirm(t('settings_delete_confirm', lang))) { resetAllData(); location.reload(); }
      };
    }

    document.getElementById('set-back').onclick = () => {
      audio.playClick(0.95);
      screen.classList.add('hidden');
      onBack();
    };
    screen.querySelectorAll('[data-stab]').forEach((b) => {
      b.onclick = () => { activeTab = b.getAttribute('data-stab'); audio.playClick(1.0); render(); };
    });
  };

  render();
}

// ===== src/ui/playMenu.js =====
// Play flow: Mode picker -> Single Player / Multiplayer -> Queue / Private Room / Lobby 3s Countdown -> MatchEngine -> Results.

function showPlayMenu(onBack) {
  const screen = document.getElementById('screen-sub');
  const save = loadSave();
  const lang = save.language;
  const maps = getMapList();

  let state = {
    mode: 'arena_strike', // 'sniper_shooter' | 'arena_strike'
    network: 'single',    // 'single' | 'multi'
    difficulty: 'normal',
    botCount: 9,
    mapId: 'yard',
    queueType: 'unranked', // 'ranked' | 'unranked' | 'short'
    oneShot: false
  };

  const net = new PeerNetAdapter();

  const launchMatch = (matchCfg) => {
    screen.classList.add('hidden');
    const engine = new MatchEngine(matchCfg, matchCfg.online ? net : null, (result) => {
      net.leave();
      if (result && result.finished) showResults(result, () => launchMatch(matchCfg));
      else onBack();
    });
    engine.start();
  };

  const showResults = (res, onPlayAgain) => {
    screen.classList.remove('hidden');
    const rr = res.rankResult;
    const title = res.won ? t('match_victory', lang) : t('match_defeat', lang);
    screen.innerHTML = `
      <div class="card-panel" style="margin:auto;text-align:center;">
        <h1 style="margin:0;color:${res.won ? '#4ade80' : '#f87171'}">${title}</h1>
        <p style="color:var(--muted)">Kills: ${res.stats.kills} • Deaths: ${res.stats.deaths} • Headshots: ${res.stats.headshots} • Damage: ${Math.round(res.stats.damage)}</p>
        ${rr ? `
          <div style="display:inline-flex;align-items:center;gap:12px;padding:10px 16px;background:rgba(15,23,42,0.8);border-radius:12px;margin:10px 0;">
            ${renderRankBadgeSvg(rr.afterInfo, 42)}
            <div style="text-align:start;">
              <strong>${t(rr.afterInfo.tier.nameKey, lang)} ${rr.afterInfo.division}</strong>
              <div style="font-size:12px;color:${rr.delta >= 0 ? '#4ade80' : '#f87171'}">${rr.delta >= 0 ? '+' : ''}${rr.delta} Rating ${rr.rankedUp ? '• RANK UP!' : ''}</div>
            </div>
          </div>
        ` : ''}
        <div class="row-between" style="margin-top:16px;">
          <button id="res-menu" class="btn">${t('main_menu', lang)}</button>
          <button id="res-again" class="btn btn-primary">${t('play_again', lang)}</button>
        </div>
      </div>
    `;
    document.getElementById('res-menu').onclick = () => { screen.classList.add('hidden'); onBack(); };
    document.getElementById('res-again').onclick = onPlayAgain;
  };

  const renderSetup = () => {
    const activeRuleset = state.network === 'multi' && state.queueType === 'ranked' ? 'pro' : (loadSave().ruleset || 'normal');
    screen.classList.remove('hidden');
    screen.innerHTML = `
      <header class="sub-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <button id="pl-back" class="btn">${t('back', lang)}</button>
          <h2 style="margin:0">${t('play_title', lang)}</h2>
        </div>
        <span class="btn ${activeRuleset === 'pro' ? 'btn-pro active' : 'btn-normal active'}">${activeRuleset.toUpperCase()}</span>
      </header>
      <div class="sub-body">
        <div class="sub-scroll">
          <div class="grid-2">
            <button id="m-arena" class="ruleset-card ${state.mode === 'arena_strike' ? 'pro' : ''}" style="min-height:95px;">
              <strong>${t('mode_arena', lang)}</strong>
              <span style="font-size:11px;color:var(--muted)">${t('mode_arena_desc', lang)}</span>
            </button>
            <button id="m-sniper" class="ruleset-card ${state.mode === 'sniper_shooter' ? 'normal' : ''}" style="min-height:95px;">
              <strong>${t('mode_sniper', lang)}</strong>
              <span style="font-size:11px;color:var(--muted)">${t('mode_sniper_desc', lang)}</span>
            </button>
          </div>
          <div class="grid-2">
            <button id="n-single" class="btn ${state.network === 'single' ? 'btn-primary' : ''}">🔒 ${t('single_player', lang)}</button>
            <button id="n-multi" class="btn ${state.network === 'multi' ? 'btn-primary' : ''}">${t('multiplayer', lang)}</button>
          </div>
          <div id="pl-options"></div>
        </div>
        <div class="sub-scroll" id="pl-action-pane"></div>
      </div>
    `;

    const optHost = document.getElementById('pl-options');
    const actHost = document.getElementById('pl-action-pane');

    if (state.network === 'single') {
      optHost.innerHTML = `
        <div style="font-size:12px;color:#facc15;">🔒 ${t('rank_locked', lang)}</div>
        <div class="setting-row"><span>${t('difficulty', lang)}</span>
          <select id="sp-diff" class="select-field" style="width:auto;">
            ${['easy','normal','hard','expert'].map((d) => `<option value="${d}" ${state.difficulty===d?'selected':''}>${t('diff_' + d, lang)}</option>`).join('')}
          </select>
        </div>
        <div class="setting-row"><span>${t('map_label', lang)}</span>
          <select id="sp-map" class="select-field" style="width:auto;">
            ${maps.map((m) => `<option value="${m.id}" ${state.mapId===m.id?'selected':''}>${t(m.nameKey, lang)}</option>`).join('')}
          </select>
        </div>
        ${state.mode === 'sniper_shooter' ? `
          <div class="setting-row"><span>${t('bot_count', lang)} (${state.botCount})</span>
            <input id="sp-bots" type="range" min="1" max="9" value="${state.botCount}">
          </div>
        ` : ''}
        <div class="setting-row"><span>${t('oneshot_toggle', lang)}</span><input id="sp-one" type="checkbox" ${state.oneShot?'checked':''}></div>
      `;
      actHost.innerHTML = `
        <h3 style="margin:0">${state.mode === 'sniper_shooter' ? t('mode_sniper', lang) : t('mode_arena', lang)}</h3>
        <p style="color:var(--muted);font-size:13px">${t('map_label', lang)}: ${t('map_' + state.mapId, lang)} • ${activeRuleset.toUpperCase()}</p>
        <button id="sp-start" class="btn btn-primary" style="margin-top:auto;">${t('start_match', lang)}</button>
      `;
      document.getElementById('sp-diff').onchange = (e) => { state.difficulty = e.target.value; };
      document.getElementById('sp-map').onchange = (e) => { state.mapId = e.target.value; renderSetup(); };
      const botsEl = document.getElementById('sp-bots');
      if (botsEl) botsEl.oninput = (e) => { state.botCount = Number(e.target.value); };
      document.getElementById('sp-one').onchange = (e) => { state.oneShot = e.target.checked; };
      document.getElementById('sp-start').onclick = () => {
        audio.playClick(1.2);
        launchMatch({
          mode: state.mode,
          ruleset: activeRuleset,
          mapId: state.mapId,
          seed: Math.floor(Math.random() * 999999),
          online: false,
          ranked: false,
          oneShot: state.oneShot,
          difficulty: state.difficulty,
          botCount: state.botCount
        });
      };
    } else {
      optHost.innerHTML = `
        <div class="tab-row">
          <button data-q="ranked" class="btn ${state.queueType==='ranked'?'btn-pro active':''}">${t('q_ranked', lang)}</button>
          <button data-q="unranked" class="btn ${state.queueType==='unranked'?'btn-primary':''}">${t('q_unranked', lang)}</button>
          ${state.mode === 'arena_strike' ? `<button data-q="short" class="btn ${state.queueType==='short'?'btn-primary':''}">${t('q_short', lang)}</button>` : ''}
        </div>
        <div class="setting-row"><span>${t('oneshot_toggle', lang)}</span><input id="mp-one" type="checkbox" ${state.oneShot?'checked':''}></div>
      `;
      actHost.innerHTML = `
        <button id="mp-solo" class="btn btn-primary">${t('solo_queue', lang)}</button>
        <button id="mp-priv" class="btn">${t('create_room', lang)}</button>
        <div style="display:flex;gap:6px;">
          <input id="mp-code" class="input-field" maxlength="6" placeholder="${t('enter_code', lang)}" style="margin:0;">
          <button id="mp-join" class="btn">${t('join_room', lang)}</button>
        </div>
      `;
      optHost.querySelectorAll('[data-q]').forEach((b) => {
        b.onclick = () => { state.queueType = b.getAttribute('data-q'); renderSetup(); };
      });
      document.getElementById('mp-one').onchange = (e) => { state.oneShot = e.target.checked; };
      document.getElementById('mp-solo').onclick = () => startMatchmaking('queue');
      document.getElementById('mp-priv').onclick = () => startMatchmaking('private');
      document.getElementById('mp-join').onclick = () => startMatchmaking('join', document.getElementById('mp-code').value);
    }

    document.getElementById('pl-back').onclick = () => { audio.playClick(0.95); screen.classList.add('hidden'); onBack(); };
    document.getElementById('m-arena').onclick = () => { state.mode = 'arena_strike'; renderSetup(); };
    document.getElementById('m-sniper').onclick = () => { state.mode = 'sniper_shooter'; if (state.queueType === 'short') state.queueType = 'unranked'; renderSetup(); };
    document.getElementById('n-single').onclick = () => { state.network = 'single'; renderSetup(); };
    document.getElementById('n-multi').onclick = () => { state.network = 'multi'; renderSetup(); };
  };

  const startMatchmaking = async (kind, roomCode = '') => {
    const activeRuleset = state.queueType === 'ranked' ? 'pro' : (loadSave().ruleset || 'normal');
    const qOpts = {
      mode: state.mode,
      ranked: state.queueType === 'ranked',
      shortGame: state.queueType === 'short',
      ruleset: activeRuleset,
      oneShot: state.oneShot
    };

    const showWaitScreen = (html) => {
      screen.innerHTML = `<div class="card-panel" style="margin:auto;text-align:center;">${html}</div>`;
    };

    showWaitScreen(`<h3>${t('lobby_title', lang)} (${activeRuleset.toUpperCase()})</h3><p>Connecting...</p><button id="w-cancel" class="btn">${t('cancel', lang)}</button>`);
    document.getElementById('w-cancel').onclick = () => { net.leave(); renderSetup(); };

    try {
      const freshSave = loadSave();
      await net.connect({ name: freshSave.nickname || 'noob123', look: freshSave.character });
      let res;
      if (kind === 'private') res = await net.createPrivateRoom(qOpts);
      else if (kind === 'join') res = await net.joinPrivateRoom(roomCode, qOpts);
      else res = await net.join(qOpts);

      let waitSec = 15;
      let startTimer = 0;

      const updateWaitUi = (players) => {
        const count = players.length;
        const codeHtml = res.code ? `<div style="margin:8px 0;"><strong>Room Code: ${res.code}</strong> <button id="w-share" class="btn">${t('share_code', lang)}</button></div>` : '';
        const msg = count < 2 ? t('waiting_players', lang) : `${t('starting_in', lang)} ${waitSec}s`;
        showWaitScreen(`
          <h3>${t('lobby_title', lang)} • ${activeRuleset.toUpperCase()}</h3>
          <div style="font-size:24px;font-weight:800;margin:6px 0;">${count} / 10</div>
          ${codeHtml}
          <p style="color:var(--muted)">${msg}</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
            <button id="w-cancel2" class="btn">${t('cancel', lang)}</button>
            <button id="w-bots" class="btn">${t('practice_bots', lang)}</button>
            ${kind === 'queue' ? `<button id="w-inv" class="btn btn-primary">${t('create_room', lang)}</button>` : ''}
          </div>
        `);
        document.getElementById('w-cancel2').onclick = () => { clearInterval(startTimer); net.leave(); renderSetup(); };
        document.getElementById('w-bots').onclick = () => {
          clearInterval(startTimer);
          net.leave();
          launchMatch({ ...qOpts, mapId: 'yard', seed: 1337, online: false, ranked: false, difficulty: 'normal', botCount: 9 });
        };
        if (document.getElementById('w-inv')) {
          document.getElementById('w-inv').onclick = () => { clearInterval(startTimer); startMatchmaking('private'); };
        }
        if (document.getElementById('w-share')) {
          document.getElementById('w-share').onclick = () => {
            if (navigator.share) navigator.share({ title: 'Arena Strike', text: `Join room: ${res.code}` }).catch(() => {});
            else navigator.clipboard?.writeText(res.code);
          };
        }
      };

      const beginMatchAsHost = () => {
        const chosenMap = maps[Math.floor(Math.random() * maps.length)].id;
        const seed = Math.floor(Math.random() * 999999);
        const roster = net.getRoster().map((p) => ({ ...p, isLocal: p.id === net.myId, isBot: false }));
        if (loadSave().settings.fillWithBots && roster.length < 10) {
          let botIdx = 1;
          while (roster.length < 10) {
            let team = `ffa_bot_${botIdx}`;
            if (qOpts.mode === 'arena_strike') {
              const sunC = roster.filter((x) => x.team === 'sun').length;
              const moonC = roster.filter((x) => x.team === 'moon').length;
              team = sunC <= moonC ? 'sun' : 'moon';
            }
            roster.push({
              id: `bot_${botIdx}`,
              name: `noob${botIdx}`,
              team,
              isLocal: false,
              isBot: true,
              look: { body: botIdx % 2 ? 'boy' : 'girl', skinTone: '#d8a47f', hairStyle: botIdx % 8, hairColor: '#1f2937', outfit: 'tactical_vest', outfitColor: '#334155', headwear: 'helmet', glasses: 'none', mask: 'none', backpack: 'none', aura: 'none' }
            });
            botIdx++;
          }
        }
        net.send({ type: 'start', mapId: chosenMap, seed, roster });
        run3sCountdown({ ...qOpts, mapId: chosenMap, seed, online: true, players: roster });
      };

      const run3sCountdown = (cfg) => {
        clearInterval(startTimer);
        let cd = 3;
        const tickCd = () => {
          showWaitScreen(`<h2>${t('starting_in', lang)} ${cd}...</h2><p>${cfg.ruleset.toUpperCase()} • ${t('map_' + cfg.mapId, lang)}</p>`);
          if (cd <= 0) {
            clearInterval(cdTimer);
            launchMatch(cfg);
          }
          cd--;
        };
        tickCd();
        const cdTimer = setInterval(tickCd, 1000);
      };

      const unsub = net.onLobbyUpdate((evt) => {
        if (evt.type === 'roster') {
          updateWaitUi(evt.players);
          if (evt.players.length >= 10 && net.isHost()) beginMatchAsHost();
        } else if (evt.type === 'start') {
          unsub();
          const roster = evt.payload.roster.map((p) => ({ ...p, isLocal: p.id === net.myId }));
          run3sCountdown({ ...qOpts, mapId: evt.payload.mapId, seed: evt.payload.seed, online: true, players: roster });
        }
      });

      updateWaitUi(net.getRoster());
      startTimer = setInterval(() => {
        const r = net.getRoster();
        if (r.length >= 2) {
          waitSec--;
          updateWaitUi(r);
          if (waitSec <= 0 && net.isHost()) {
            unsub();
            beginMatchAsHost();
          }
        }
      }, 1000);
    } catch (_) {
      showWaitScreen(`
        <h3>${t('online_unavail', lang)}</h3>
        <div style="display:flex;gap:8px;justify-content:center;margin-top:14px;">
          <button id="o-back" class="btn">${t('back', lang)}</button>
          <button id="o-retry" class="btn btn-primary">${t('retry', lang)}</button>
          <button id="o-bots" class="btn">${t('practice_bots', lang)}</button>
        </div>
      `);
      document.getElementById('o-back').onclick = renderSetup;
      document.getElementById('o-retry').onclick = () => startMatchmaking(kind, roomCode);
      document.getElementById('o-bots').onclick = () => {
        launchMatch({ ...qOpts, mapId: 'yard', seed: 1337, online: false, ranked: false, difficulty: 'normal', botCount: 9 });
      };
    }
  };

  renderSetup();
}

// ===== src/ui/mainMenu.js =====
// Main Menu wiring Play, Character, Weapons, Settings, Stats, Install button, and Normal/Pro toggle.

let activePreview = null;
let pwaInstallReady = false;

window.addEventListener('installable', () => {
  pwaInstallReady = true;
  const btn = document.getElementById('btn-install');
  if (btn) btn.classList.remove('hidden');
});

function isIosSafari() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.navigator.standalone;
}

function showMainMenu(onReplayTutorial) {
  const screen = document.getElementById('screen-menu');
  const save = loadSave();
  const lang = save.language;
  const rank = getRankInfo(save.ranks.arena);

  screen.classList.remove('hidden');
  applyTheme(save.settings.theme, save.settings.menuBg);
  applyHudScale(save.settings.hudScale);
  applyLanguage(lang);

  const showInstallBtn = pwaInstallReady || typeof window.installApp === 'function';
  const iosHint = isIosSafari() ? `<span class="ios-hint">${t('ios_install_hint', lang)}</span>` : '';

  screen.innerHTML = `
    <header class="menu-topbar">
      <div class="menu-top-left">
        <div class="ruleset-pill" role="group" aria-label="Ruleset">
          <button id="mode-normal" class="btn btn-normal ${save.ruleset !== 'pro' ? 'active' : ''}">${t('normal_name', lang)}</button>
          <button id="mode-pro" class="btn btn-pro ${save.ruleset === 'pro' ? 'active' : ''}">${t('pro_name', lang)}</button>
        </div>
        <button id="btn-lang" class="btn btn-ghost">${lang === 'ar' ? 'EN' : 'العربية'}</button>
        ${showInstallBtn ? `<button id="btn-install" class="btn btn-primary ${pwaInstallReady ? '' : 'hidden'}">${t('install_app', lang)}</button>` : ''}
        ${iosHint}
      </div>
      <div class="menu-top-right">
        <div class="profile-badge">
          ${renderRankBadgeSvg(rank, 32)}
          <div>
            <div style="font-weight:800;font-size:14px">${save.nickname || 'noob123'}</div>
            <div style="font-size:11px;color:var(--muted)">${t(rank.tier.nameKey, lang)} ${rank.division}</div>
          </div>
        </div>
      </div>
    </header>

    <div class="menu-body">
      <nav class="menu-nav">
        <button id="nav-play" class="btn btn-primary">${t('menu_play', lang)}</button>
        <button id="nav-character" class="btn">${t('menu_character', lang)}</button>
        <button id="nav-weapons" class="btn">${t('menu_weapons', lang)}</button>
        <button id="nav-settings" class="btn">${t('menu_settings', lang)}</button>
        <button id="nav-stats" class="btn">${t('menu_stats', lang)}</button>
      </nav>
      <div class="menu-stage">
        <div id="stage-canvas-host" style="width:100%;height:100%"></div>
        <div class="stage-caption">${t('preview_label', lang)} • ${save.equippedPrimary.toUpperCase()}</div>
      </div>
    </div>
  `;

  if (activePreview) activePreview.stop();
  activePreview = new MenuPreview(document.getElementById('stage-canvas-host'), save, 'character');
  activePreview.start();

  const leaveTo = (openFn) => {
    audio.playClick(1.05);
    if (activePreview) activePreview.stop();
    screen.classList.add('hidden');
    openFn(() => showMainMenu(onReplayTutorial), onReplayTutorial);
  };

  document.getElementById('mode-normal').onclick = () => {
    audio.playClick(0.95);
    updateSave((s) => { s.ruleset = 'normal'; });
    showMainMenu(onReplayTutorial);
  };
  document.getElementById('mode-pro').onclick = () => {
    audio.playClick(1.15);
    updateSave((s) => { s.ruleset = 'pro'; });
    showMainMenu(onReplayTutorial);
  };
  document.getElementById('btn-lang').onclick = () => {
    audio.playClick(1.0);
    updateSave((s) => { s.language = s.language === 'ar' ? 'en' : 'ar'; });
    showMainMenu(onReplayTutorial);
  };

  const installBtn = document.getElementById('btn-install');
  if (installBtn) {
    installBtn.onclick = () => {
      audio.playClick(1.1);
      if (typeof window.installApp === 'function') window.installApp();
    };
  }

  document.getElementById('nav-play').onclick = () => leaveTo(showPlayMenu);
  document.getElementById('nav-character').onclick = () => leaveTo(showCharacterScreen);
  document.getElementById('nav-weapons').onclick = () => leaveTo(showWeaponsScreen);
  document.getElementById('nav-settings').onclick = () => leaveTo(showSettingsScreen);
  document.getElementById('nav-stats').onclick = () => leaveTo(showStatsScreen);
}

// ===== src/main.js =====
// Arena Strike entry point (Phases 0-6).

function boot() {
  const save = loadSave();
  applyLanguage(save.language);
  applyTheme(save.settings.theme, save.settings.menuBg);
  audio.attachUnlock();
  audio.setVolumes(save.settings);
  initViewport(() => loadSave().settings.hudScale);

  const openMenu = () => {
    showMainMenu(() => {
      runFirstRunFlow(openMenu);
    });
  };

  runLoadingScreen(save.language, () => {
    const current = loadSave();
    if (!current.firstRunDone || !current.ruleset) {
      runFirstRunFlow(openMenu);
    } else {
      openMenu();
    }
  });
}

window.addEventListener('DOMContentLoaded', boot);


})();
