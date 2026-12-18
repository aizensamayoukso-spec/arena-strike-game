// Arena Strike - Single-File Game Bundle (Phases 0-6)
(function () {
  "use strict";

// Bot difficulty settings (edit these numbers to tune bot skill per tier)
const BOT_DIFFICULTY = {
  easy: {
    reactSec: 0.9,         // Delay in seconds before firing after spotting a player
    missRate: 0.70,        // Base fraction of shots that miss (~70% miss)
    headshotChance: 0.05,  // Probability a landed hit targets the head (5%)
    turnSpeedRad: 2.8,     // Max turn speed in radians/sec (no instant snap-turning)
    damageMult: 0.6,       // Damage multiplier applied to bot shots
    sightRange: 25,        // Max vision distance in meters (cannot see beyond 25m)
    burstMin: 2,           // Minimum shots per firing burst
    burstMax: 3,           // Maximum shots per firing burst
    burstPauseMin: 0.9,    // Min pause in seconds between bursts
    burstPauseMax: 1.5,    // Max pause in seconds between bursts
    aimErrorRad: 0.19,     // Angular miss spread in radians on missed shots
    moveMissBonus: 0.12,   // Extra miss chance if target is moving
    strafeMissBonus: 0.08, // Extra miss chance if target is strafing sideways
    jumpMissBonus: 0.15,   // Extra miss chance if target is airborne/jumping
    loseTrackChance: 0.22, // Chance/sec to briefly lose focus and reposition
    loseTrackSec: 1.0,     // Duration of brief focus loss in seconds
    speedMult: 0.80        // Bot movement speed multiplier
  },
  normal: {
    reactSec: 0.6,         // Delay in seconds before firing after spotting a player
    missRate: 0.45,        // Base fraction of shots that miss (45% miss)
    headshotChance: 0.12,  // Probability a landed hit targets the head (12%)
    turnSpeedRad: 4.2,     // Max turn speed in radians/sec
    damageMult: 0.8,       // Damage multiplier applied to bot shots
    sightRange: 42,        // Max vision distance in meters
    burstMin: 2,           // Minimum shots per firing burst
    burstMax: 4,           // Maximum shots per firing burst
    burstPauseMin: 0.6,    // Min pause in seconds between bursts
    burstPauseMax: 1.1,    // Max pause in seconds between bursts
    aimErrorRad: 0.14,     // Angular miss spread in radians on missed shots
    moveMissBonus: 0.10,   // Extra miss chance if target is moving
    strafeMissBonus: 0.07, // Extra miss chance if target is strafing sideways
    jumpMissBonus: 0.13,   // Extra miss chance if target is airborne/jumping
    loseTrackChance: 0.14, // Chance/sec to briefly lose focus
    loseTrackSec: 0.75,    // Duration of brief focus loss in seconds
    speedMult: 0.90        // Bot movement speed multiplier
  },
  hard: {
    reactSec: 0.35,        // Delay in seconds before firing after spotting a player
    missRate: 0.25,        // Base fraction of shots that miss (25% miss)
    headshotChance: 0.25,  // Probability a landed hit targets the head (25%)
    turnSpeedRad: 6.2,     // Max turn speed in radians/sec
    damageMult: 1.0,       // Damage multiplier applied to bot shots
    sightRange: 60,        // Max vision distance in meters
    burstMin: 3,           // Minimum shots per firing burst
    burstMax: 5,           // Maximum shots per firing burst
    burstPauseMin: 0.35,   // Min pause in seconds between bursts
    burstPauseMax: 0.75,   // Max pause in seconds between bursts
    aimErrorRad: 0.09,     // Angular miss spread in radians on missed shots
    moveMissBonus: 0.08,   // Extra miss chance if target is moving
    strafeMissBonus: 0.05, // Extra miss chance if target is strafing sideways
    jumpMissBonus: 0.10,   // Extra miss chance if target is airborne/jumping
    loseTrackChance: 0.08, // Chance/sec to briefly lose focus
    loseTrackSec: 0.5,     // Duration of brief focus loss in seconds
    speedMult: 1.0         // Bot movement speed multiplier
  }
};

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
    id: 'pop', name: 'Classic', category: 'sidearm', slot: 2,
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
    fireInterval: 0.38, burstGap: 0.065, reloadTime: 2.2, equipTime: 0.8, moveSpeedMult: 0.91,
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
    fireInterval: 0.105, reloadTime: 2.3, equipTime: 0.8, moveSpeedMult: 0.90,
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
    fireInterval: 0.095, reloadTime: 2.2, equipTime: 0.8, moveSpeedMult: 0.91,
    penetration: 0.5, scopeZooms: [1.0, 1.4], killBonus: 0,
    spread: { still: 0, walk: 0.4, run: 4.0, air: 7.0 },
    recoil: { pitch: 1.3, yaw: 0.45, recovery: 8.5 },
    falloff: { start: 45, end: 90, minMult: 0.88 },
    silhouette: 'rifle_precision'
  },
  arenful: {
    id: 'arenful', name: 'Arenful', category: 'rifle', slot: 1,
    price: 2900, fireMode: 'auto', magSize: 25, reserve: 75,
    damage: { head: 250, body: 38, leg: 30 },
    fireInterval: 0.105, reloadTime: 2.3, equipTime: 0.8, moveSpeedMult: 0.90,
    penetration: 0.5, scopeZooms: [1.0, 1.4], killBonus: 0,
    spread: { still: 0, walk: 0.4, run: 4.0, air: 7.0 },
    recoil: { pitch: 1.75, yaw: 0.7, recovery: 7.5 },
    falloff: { start: 35, end: 75, minMult: 0.8 },
    silhouette: 'rifle_arenful'
  },
  longeye: {
    id: 'longeye', name: 'Longeye', category: 'sniper', slot: 1,
    price: 1000, fireMode: 'bolt', magSize: 5, reserve: 20,
    damage: { head: 190, body: 95, leg: 75 },
    fireInterval: 1.5, reloadTime: 2.5, moveSpeedMult: 0.88,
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
    fireInterval: 1.5, reloadTime: 2.9, moveSpeedMult: 0.80,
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
    fireInterval: 1.5, reloadTime: 2.2, moveSpeedMult: 0.90,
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
    penetration: 0.5, scopeZooms: [1.0], killBonus: 0,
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
    penetration: 0.5, scopeZooms: [1.0], killBonus: 0,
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
  }
};

function getMapList() {
  return [MAPS.yard];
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
// Default matte black weapon finish (no flashy skins for now) + weapon accessories & character catalog.

const SKIN_PRESETS = [
  { id: 'default_black', name: 'Matte Black', base: '#111114', accent: '#3f3f46', pattern: 'solid', finish: 'matte', effect: 'none', rarity: '#94a3b8' }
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
    skinId: 'default_black',
    customBase: '#111114',
    customAccent: weaponId === 'arenful' ? '#f97316' : '#3f3f46',
    pattern: 'solid',
    finish: 'matte',
    useCustom: false,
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
  { en: 'Hold Yard lanes from cover and watch mid angles.', ar: 'سيطر على ممرات الساحة من خلف الساتر وراقب المنتصف.' },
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
    join_room: 'Join',
    enter_code: 'Room or friend code',
    start_match: 'Start Match',
    practice_bots: 'Play with bots',
    waiting_players: 'Waiting for players. Share the code or play with bots.',
    online_unavail: 'Connection failed. Check your internet or play with bots.',
    retry: 'Retry',
    share_code: 'SHARE',
    copy_code: 'COPY',
    copied_code: 'Copied!',
    lobby_title: 'Match Lobby',
    starting_in: 'Starting in',
    // Party, Server Browser & Create Server
    create_party: 'Create Party',
    open_party: 'Open Party',
    party_lobby: 'Party Lobby',
    party_code_label: 'Party Code',
    lobby_code_label: 'Lobby Code',
    party_members: 'Party Members',
    party_leader: 'Leader',
    party_private: 'Private Match (Party)',
    party_public: 'Public Queue Together',
    party_leave: 'Leave Party',
    party_wait_leader: 'Waiting for party leader to start...',
    party_full: 'Party is full (max 5 players).',
    party_disbanded: 'Party leader left the party.',
    find_server: 'Find Server',
    create_server: 'Create Server',
    server_browser_title: 'Public Servers',
    server_name: 'Server Name',
    visibility_label: 'Visibility',
    vis_public: 'Public',
    vis_private: 'Private',
    max_players: 'Max Players',
    create_btn: 'Create',
    refresh: 'Refresh',
    searching_servers: 'Searching public servers...',
    no_servers_found: 'No public servers found right now.',
    room_not_found: 'Room or friend not found. Check the code.',
    room_full: 'This room is full.',
    joining_label: 'Connecting...',
    players_label: 'Players',
    host_wait_hint: 'Press Start Match whenever your lobby is ready.',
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
    tab_skin: 'Finish',
    tab_acc: 'Accessory',
    tab_wset: 'Settings',
    inspect_btn: 'Inspect',
    test_marker: 'Test Marker',
    skin_default_only: 'Matte Black (Default) — No extra skins enabled right now.',
    banner_ace: 'ACE',
    banner_flawless: 'FLAWLESS',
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
    map_yard: 'Yard'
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
    join_room: 'دخول',
    enter_code: 'رمز الغرفة أو الصديق',
    start_match: 'بدء المباراة',
    practice_bots: 'العب مع البوتات',
    waiting_players: 'بانتظار اللاعبين. شارك الرمز أو العب مع البوتات.',
    online_unavail: 'فشل الاتصال. تحقق من الشبكة أو العب مع البوتات.',
    retry: 'إعادة المحاولة',
    share_code: 'مشاركة',
    copy_code: 'نسخ',
    copied_code: 'تم النسخ!',
    lobby_title: 'غرفة الانتظار',
    starting_in: 'تبدأ خلال',
    create_party: 'إنشاء مجموعة',
    open_party: 'فتح المجموعة',
    party_lobby: 'لوحة المجموعة',
    party_code_label: 'رمز المجموعة',
    lobby_code_label: 'رمز الغرفة',
    party_members: 'أعضاء المجموعة',
    party_leader: 'القائد',
    party_private: 'مباراة خاصة (للمجموعة)',
    party_public: 'طابور عام معًا',
    party_leave: 'مغادرة المجموعة',
    party_wait_leader: 'بانتظار قائد المجموعة لبدء اللعب...',
    party_full: 'المجموعة ممتلئة (الحد الأقصى 5).',
    party_disbanded: 'غادر قائد المجموعة.',
    find_server: 'البحث عن سيرفر',
    create_server: 'إنشاء سيرفر',
    server_browser_title: 'السيرفرات العامة',
    server_name: 'اسم السيرفر',
    visibility_label: 'الخصوصية',
    vis_public: 'عام',
    vis_private: 'خاص',
    max_players: 'أقصى عدد لاعبين',
    create_btn: 'إنشاء',
    refresh: 'تحديث',
    searching_servers: 'جاري البحث عن السيرفرات العامة...',
    no_servers_found: 'لا توجد سيرفرات عامة حاليًا.',
    room_not_found: 'لم يتم العثور على الغرفة أو الصديق. تحقق من الرمز.',
    room_full: 'هذه الغرفة ممتلئة.',
    joining_label: 'جاري الاتصال...',
    players_label: 'اللاعبون',
    host_wait_hint: 'اضغط بدء المباراة عندما تصبح الغرفة جاهزة.',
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
    skin_default_only: 'الأسود المطفي (الافتراضي) — بدون ألوان إضافية حاليًا.',
    banner_ace: 'إيس (ACE)',
    banner_flawless: 'جولة مثالية (FLAWLESS)',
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
    map_yard: 'الساحة'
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

  playShot(weaponIdOrCat = 'rifle', dist = 0, pan = 0, muffled = false) {
    if (!this.canSpawnVoice() || !this.noiseBuf) return;
    const atten = dist <= 1 ? 1 : Math.max(0, Math.pow(Math.max(0, 1 - dist / 65), 1.35));
    const baseVol = 0.28 * this.vols.master * this.vols.effects * atten;
    if (baseVol <= 0.004) return;

    const PROFILES = {
      // Sidearms (pistols)
      sidearm: { dur: 0.13, rate: 1.15, freq: 1150, q: 1.2, oscType: 'triangle', fStart: 250, fEnd: 62, oscDur: 0.075, oscGain: 0.7, gain: 0.88 },
      pop:     { dur: 0.12, rate: 1.22, freq: 1280, q: 1.3, oscType: 'triangle', fStart: 270, fEnd: 68, oscDur: 0.07, oscGain: 0.65, gain: 0.85 },
      blink:   { dur: 0.10, rate: 1.45, freq: 1520, q: 1.5, oscType: 'sine',     fStart: 310, fEnd: 85, oscDur: 0.06, oscGain: 0.55, gain: 0.78 },
      hornet:  { dur: 0.11, rate: 1.35, freq: 1400, q: 1.4, oscType: 'triangle', fStart: 290, fEnd: 74, oscDur: 0.065, oscGain: 0.6, gain: 0.82 },
      thunder: { dur: 0.24, rate: 0.78, freq: 680,  q: 0.9, oscType: 'sawtooth', fStart: 195, fEnd: 42, oscDur: 0.14, oscGain: 0.9, gain: 1.12 },
      // SMGs
      smg:     { dur: 0.10, rate: 1.42, freq: 1480, q: 1.3, oscType: 'triangle', fStart: 300, fEnd: 80, oscDur: 0.05, oscGain: 0.55, gain: 0.78 },
      zip:     { dur: 0.09, rate: 1.55, freq: 1620, q: 1.4, oscType: 'triangle', fStart: 325, fEnd: 92, oscDur: 0.045, oscGain: 0.5, gain: 0.74 },
      buzz:    { dur: 0.105,rate: 1.32, freq: 1340, q: 1.25,oscType: 'sawtooth', fStart: 265, fEnd: 70, oscDur: 0.055, oscGain: 0.58, gain: 0.82 },
      // Shotguns
      shotgun: { dur: 0.28, rate: 0.70, freq: 480,  q: 0.7, oscType: 'sine',     fStart: 155, fEnd: 34, oscDur: 0.16, oscGain: 1.0, gain: 1.15 },
      boom:    { dur: 0.30, rate: 0.66, freq: 440,  q: 0.65,oscType: 'sine',     fStart: 145, fEnd: 30, oscDur: 0.18, oscGain: 1.05, gain: 1.18 },
      pump:    { dur: 0.24, rate: 0.76, freq: 560,  q: 0.75,oscType: 'triangle', fStart: 175, fEnd: 38, oscDur: 0.14, oscGain: 0.92, gain: 1.08 },
      // Rifles
      rifle:   { dur: 0.16, rate: 1.04, freq: 960,  q: 1.0, oscType: 'sawtooth', fStart: 215, fEnd: 52, oscDur: 0.09, oscGain: 0.72, gain: 0.95 },
      oak:     { dur: 0.145,rate: 1.12, freq: 1080, q: 1.1, oscType: 'triangle', fStart: 235, fEnd: 58, oscDur: 0.08, oscGain: 0.68, gain: 0.92 },
      kestrel: { dur: 0.18, rate: 0.92, freq: 820,  q: 0.95,oscType: 'sawtooth', fStart: 190, fEnd: 46, oscDur: 0.10, oscGain: 0.80, gain: 1.02 },
      falcon:  { dur: 0.155,rate: 1.08, freq: 1020, q: 1.1, oscType: 'triangle', fStart: 225, fEnd: 55, oscDur: 0.085, oscGain: 0.72, gain: 0.96 },
      arenful: { dur: 0.185,rate: 0.96, freq: 890,  q: 1.08,oscType: 'sawtooth', fStart: 205, fEnd: 44, oscDur: 0.115, oscGain: 0.88, gain: 1.08 },
      // Snipers
      sniper:  { dur: 0.36, rate: 0.64, freq: 380,  q: 0.65,oscType: 'sawtooth', fStart: 140, fEnd: 28, oscDur: 0.20, oscGain: 1.05, gain: 1.22 },
      longeye: { dur: 0.32, rate: 0.70, freq: 440,  q: 0.7, oscType: 'sawtooth', fStart: 158, fEnd: 34, oscDur: 0.17, oscGain: 0.98, gain: 1.15 },
      skyline: { dur: 0.40, rate: 0.56, freq: 340,  q: 0.6, oscType: 'sawtooth', fStart: 125, fEnd: 24, oscDur: 0.22, oscGain: 1.12, gain: 1.25 },
      vanguard_sniper: { dur: 0.36, rate: 0.62, freq: 390, q: 0.65, oscType: 'sawtooth', fStart: 142, fEnd: 29, oscDur: 0.20, oscGain: 1.05, gain: 1.20 },
      // Machine guns
      mg:      { dur: 0.17, rate: 0.88, freq: 720,  q: 0.85,oscType: 'square',   fStart: 175, fEnd: 44, oscDur: 0.095, oscGain: 0.78, gain: 0.98 },
      rumble:  { dur: 0.165,rate: 0.92, freq: 760,  q: 0.9, oscType: 'square',   fStart: 182, fEnd: 46, oscDur: 0.09, oscGain: 0.75, gain: 0.96 },
      tank:    { dur: 0.19, rate: 0.82, freq: 640,  q: 0.8, oscType: 'sawtooth', fStart: 158, fEnd: 38, oscDur: 0.11, oscGain: 0.85, gain: 1.04 },
      // Melee / Knife slash
      melee:        { isMelee: true, dur: 0.13, freq: 2100, fStart: 1400, fEnd: 520, gain: 0.65 },
      trusty_blade: { isMelee: true, dur: 0.13, freq: 2100, fStart: 1400, fEnd: 520, gain: 0.65 }
    };

    const p = PROFILES[weaponIdOrCat] || PROFILES.rifle;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const jit = 0.93 + Math.random() * 0.14;
    const vol = Math.min(0.42, baseVol * (p.gain || 1));

    if (p.isMelee) {
      // Air whoosh + light metallic blade ring
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.playbackRate.value = 1.65 * jit;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 1.8;
      bp.frequency.setValueAtTime(p.freq * jit, now);
      bp.frequency.exponentialRampToValueAtTime(680, now + p.dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + p.dur);
      src.connect(bp);
      bp.connect(g);
      this.connectChain(g, pan, muffled);

      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.fStart * jit, now);
      osc.frequency.exponentialRampToValueAtTime(p.fEnd, now + 0.09);
      og.gain.setValueAtTime(vol * 0.28, now);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(og);
      this.connectChain(og, pan, muffled);

      this.activeVoices += 2;
      src.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
      osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
      src.start(now);
      src.stop(now + p.dur + 0.01);
      osc.start(now);
      osc.stop(now + 0.1);
      return;
    }

    // Gun noise burst layer
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.playbackRate.value = p.rate * jit;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = p.q;
    bp.frequency.value = p.freq * jit;

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + p.dur);

    src.connect(bp);
    bp.connect(g);
    this.connectChain(g, pan, muffled);

    // Body punch oscillator layer
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = p.oscType || 'sine';
    osc.frequency.setValueAtTime(p.fStart * jit, now);
    osc.frequency.exponentialRampToValueAtTime(p.fEnd, now + p.oscDur);
    og.gain.setValueAtTime(vol * p.oscGain, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + p.oscDur + 0.005);
    osc.connect(og);
    this.connectChain(og, pan, muffled);

    this.activeVoices += 2;
    src.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    src.start(now);
    src.stop(now + p.dur + 0.01);
    osc.start(now);
    osc.stop(now + p.oscDur + 0.015);
  }

  playSwitch() {
    if (!this.canSpawnVoice()) return;
    const v = 0.12 * this.vols.master * this.vols.effects;
    if (v <= 0.001) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.setValueAtTime(980, now + 0.035);
    g.gain.setValueAtTime(v, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(g);
    g.connect(ctx.destination);
    this.activeVoices++;
    osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    osc.start(now);
    osc.stop(now + 0.085);
  }

  playReload(weaponId = 'rifle') {
    if (!this.canSpawnVoice()) return;
    const v = 0.12 * this.vols.master * this.vols.effects;
    if (v <= 0.001) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    if (weaponId === 'arenful') {
      // Arenful distinct mechanical mag-out, lock-in & bolt rack
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.setValueAtTime(580, now + 0.12);
      osc.frequency.setValueAtTime(860, now + 0.24);
      g.gain.setValueAtTime(v * 0.95, now);
      g.gain.setValueAtTime(v * 0.08, now + 0.07);
      g.gain.setValueAtTime(v * 1.15, now + 0.12);
      g.gain.setValueAtTime(v * 0.10, now + 0.18);
      g.gain.setValueAtTime(v * 1.25, now + 0.24);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(g);
      g.connect(ctx.destination);
      this.activeVoices++;
      osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
      osc.start(now);
      osc.stop(now + 0.35);
      return;
    }
    const isSniper = weaponId === 'skyline' || weaponId === 'longeye' || weaponId === 'vanguard_sniper';
    osc.type = isSniper ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(isSniper ? 260 : 380, now);
    osc.frequency.setValueAtTime(isSniper ? 520 : 720, now + 0.19);
    g.gain.setValueAtTime(v, now);
    g.gain.setValueAtTime(v * 0.1, now + 0.06);
    g.gain.setValueAtTime(v * 1.15, now + 0.19);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
    osc.connect(g);
    g.connect(ctx.destination);
    this.activeVoices++;
    osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    osc.start(now);
    osc.stop(now + 0.28);
  }

  playWeaponKill(weaponId = 'rifle', isHeadshot = false) {
    if (!this.canSpawnVoice()) return;
    const v = 0.19 * this.vols.master * this.vols.effects;
    if (v <= 0.002) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    if (weaponId === 'arenful') {
      // Arenful distinct two-note rising tactical kill chime
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(isHeadshot ? 660 : 540, now);
      osc.frequency.setValueAtTime(isHeadshot ? 990 : 810, now + 0.07);
      g.gain.setValueAtTime(v * 1.15, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(g);
      g.connect(ctx.destination);
      this.activeVoices++;
      osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
      osc.start(now);
      osc.stop(now + 0.25);
      return;
    }
    if (weaponId === 'skyline') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(290, now);
      osc.frequency.exponentialRampToValueAtTime(580, now + 0.16);
      g.gain.setValueAtTime(v * 1.1, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(g);
      g.connect(ctx.destination);
      this.activeVoices++;
      osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
      osc.start(now);
      osc.stop(now + 0.23);
    }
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
  } else if (sil === 'rifle_arenful') {
    // Arenful: original matte black assault rifle, thin orange accent, long barrel, slightly curved mag
    const matOrange = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.42, metalness: 0.3 });
    add(new THREE.BoxGeometry(0.062, 0.105, 0.42), matPrimary, 0, 0.008, 0.08);
    add(new THREE.BoxGeometry(0.052, 0.072, 0.28), matPrimary, 0, 0.015, 0.39);
    // Thin orange accent lines on upper receiver & fore-end
    add(new THREE.BoxGeometry(0.065, 0.009, 0.34), matOrange, 0, 0.048, 0.16);
    add(new THREE.BoxGeometry(0.022, 0.010, 0.22), matOrange, 0, 0.066, 0.12);
    // Long barrel + tactical flash hider
    add(new THREE.CylinderGeometry(0.014, 0.015, 0.38, 6), matDark, 0, 0.024, 0.67, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.019, 0.019, 0.06, 6), matDark, 0, 0.024, 0.86, Math.PI / 2);
    // Charging handle (animated on reload rack)
    add(new THREE.BoxGeometry(0.036, 0.016, 0.032), matOrange, -0.042, 0.042, 0.02, 0, 0, 0, 'bolt');
    // Slightly curved multi-segment magazine group
    const magGrp = new THREE.Group();
    magGrp.name = 'mag';
    magGrp.position.set(0, -0.045, 0.13);
    const mTop = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.095, 0.066), matDark);
    mTop.position.set(0, -0.04, 0.005);
    mTop.rotation.x = 0.14;
    const mBot = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.10, 0.064), matPrimary);
    mBot.position.set(0, -0.12, 0.030);
    mBot.rotation.x = 0.36;
    const mTip = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.014, 0.066), matOrange);
    mTip.position.set(0, -0.168, 0.048);
    mTip.rotation.x = 0.36;
    magGrp.add(mTop, mBot, mTip);
    root.add(magGrp);
    // Stock, pistol grip, iron sights
    add(new THREE.BoxGeometry(0.042, 0.10, 0.24), matDark, 0, -0.014, -0.22);
    add(new THREE.BoxGeometry(0.034, 0.095, 0.046), matDark, 0, -0.082, -0.05, 0.24, 0, 0);
    add(new THREE.BoxGeometry(0.018, 0.022, 0.04), matDark, 0, 0.072, -0.06);
    add(new THREE.BoxGeometry(0.014, 0.022, 0.025), matOrange, 0, 0.072, 0.48);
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
    this.airPitch = 0;
    this.landDip = 0;
    this.swayX = 0;
    this.swayY = 0;
    this.magMesh = null;
    this.magRestY = 0;
    this.magRestZ = 0;
    this.magRestRotX = 0;
    this.boltMesh = null;
    this.boltRestZ = 0;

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

    this.magMesh = this.weaponMesh.getObjectByName('mag') || null;
    if (this.magMesh) {
      this.magRestY = this.magMesh.position.y;
      this.magRestZ = this.magMesh.position.z;
      this.magRestRotX = this.magMesh.rotation.x;
    }
    this.boltMesh = this.weaponMesh.getObjectByName('bolt') || null;
    if (this.boltMesh) {
      this.boltRestZ = this.boltMesh.position.z;
    }

    const pos = weaponCfg?.viewModelPos || 'right';
    this.sideOffset = pos === 'left' ? -0.24 : pos === 'center' ? 0.0 : 0.24;
    this.swapT = 0.12; // Snappy <0.25s swap animation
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

  triggerLand(amount = 0.065) {
    this.landDip = Math.max(this.landDip, amount);
  }

  triggerInspect() {
    this.inspectT = 1.1;
  }

  triggerSlash() {
    this.slashT = 0.38;
  }

  update(dt, moveSpeed, scoped, grounded = true, vy = 0, lookDX = 0, lookDY = 0) {
    this.bobT += dt * (moveSpeed > 0.4 ? 10 : 2.2);
    const amp = !grounded ? 0.002 : moveSpeed > 0.4 ? 0.014 : 0.003;

    this.recoilZ = Math.max(0, this.recoilZ - dt * 0.45);
    this.recoilPitch = Math.max(0, this.recoilPitch - dt * 0.8);
    if (this.swapT > 0) this.swapT = Math.max(0, this.swapT - dt);
    if (this.reloadT > 0) this.reloadT = Math.max(0, this.reloadT - dt);
    if (this.inspectT > 0) this.inspectT = Math.max(0, this.inspectT - dt);
    if (this.slashT > 0) this.slashT = Math.max(0, this.slashT - dt);
    if (this.boltT > 0) this.boltT = Math.max(0, this.boltT - dt);

    // Weapon sway from camera look delta
    const sxTarget = Math.max(-0.045, Math.min(0.045, -lookDX * 0.0012));
    const syTarget = Math.max(-0.035, Math.min(0.035, -lookDY * 0.0010));
    this.swayX += (sxTarget - this.swayX) * Math.min(1, dt * 10);
    this.swayY += (syTarget - this.swayY) * Math.min(1, dt * 10);

    // Jump/airborne pitch + landing dip
    const targetAir = grounded ? 0 : Math.max(-0.14, Math.min(0.16, -vy * 0.025));
    this.airPitch += (targetAir - this.airPitch) * Math.min(1, dt * 9);
    this.landDip = Math.max(0, this.landDip - dt * 0.28);

    const targetScope = scoped ? 1 : 0;
    this.scopeBlend += (targetScope - this.scopeBlend) * Math.min(1, dt * 14);
    this.root.visible = this.scopeBlend < 0.85;

    const baseX = this.sideOffset * (1 - this.scopeBlend) + this.swayX * (1 - this.scopeBlend);
    const baseY = -0.22 - (this.swapT / 0.12) * 0.16 - this.landDip + (grounded ? 0 : -this.airPitch * 0.18) + this.swayY * (1 - this.scopeBlend);
    const baseZ = -0.34 + this.recoilZ;

    let rotX = this.recoilPitch + this.airPitch;
    let rotY = -this.swayX * 1.4;
    let rotZ = -this.swayX * 0.8;

    // Code-made reload animation: drop & reinsert magazine + rack charging handle
    if (this.reloadT > 0) {
      const f = Math.max(0, Math.min(1, 1 - this.reloadT / this.reloadDur));
      const p = Math.sin(f * Math.PI);
      const magFrac = f < 0.72 ? Math.sin((f / 0.72) * Math.PI) : 0;
      const rackFrac = f >= 0.72 ? Math.sin(((f - 0.72) / 0.28) * Math.PI) : 0;
      rotX -= p * 0.34;
      rotZ += p * 0.28;
      this.leftArm.position.y = -0.09 - magFrac * 0.16 + rackFrac * 0.05;
      this.leftArm.position.z = 0.06 + magFrac * 0.08 - rackFrac * 0.09;
      if (this.magMesh) {
        this.magMesh.position.y = this.magRestY - magFrac * 0.17;
        this.magMesh.position.z = this.magRestZ + magFrac * 0.04;
        this.magMesh.rotation.x = this.magRestRotX + magFrac * 0.28;
      }
      if (this.boltMesh) {
        this.boltMesh.position.z = this.boltRestZ - rackFrac * 0.09;
      }
    } else if (this.boltT > 0) {
      const b = Math.sin((this.boltT / 0.45) * Math.PI);
      this.leftArm.position.y = -0.09 + b * 0.06;
      this.leftArm.position.z = 0.06 - b * 0.10;
      rotZ += b * 0.16;
      if (this.boltMesh) this.boltMesh.position.z = this.boltRestZ - b * 0.07;
    } else {
      this.leftArm.position.set(-0.14, -0.09, 0.06);
      if (this.magMesh) {
        this.magMesh.position.y = this.magRestY;
        this.magMesh.position.z = this.magRestZ;
        this.magMesh.rotation.x = this.magRestRotX;
      }
      if (this.boltMesh) this.boltMesh.position.z = this.boltRestZ;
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
    this.walkPids = new Set();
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
      <svg id="hud-scope-lines" class="hud-scope-lines hidden" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(15,23,42,0.92)" stroke-width="10"/>
        <circle cx="100" cy="100" r="82" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="0.6"/>
        <circle cx="100" cy="100" r="46" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="0.5"/>
        <line x1="100" y1="8" x2="100" y2="192" stroke="rgba(0,0,0,0.88)" stroke-width="0.65"/>
        <line x1="8" y1="100" x2="192" y2="100" stroke="rgba(0,0,0,0.88)" stroke-width="0.65"/>
        <line x1="100" y1="12" x2="100" y2="62" stroke="#020617" stroke-width="2.6"/>
        <line x1="100" y1="138" x2="100" y2="188" stroke="#020617" stroke-width="2.6"/>
        <line x1="12" y1="100" x2="62" y2="100" stroke="#020617" stroke-width="2.6"/>
        <line x1="138" y1="100" x2="188" y2="100" stroke="#020617" stroke-width="2.6"/>
        <line x1="82" y1="98.2" x2="82" y2="101.8" stroke="#020617" stroke-width="0.9"/>
        <line x1="91" y1="98.5" x2="91" y2="101.5" stroke="#020617" stroke-width="0.8"/>
        <line x1="109" y1="98.5" x2="109" y2="101.5" stroke="#020617" stroke-width="0.8"/>
        <line x1="118" y1="98.2" x2="118" y2="101.8" stroke="#020617" stroke-width="0.9"/>
        <line x1="98.2" y1="112" x2="101.8" y2="112" stroke="#020617" stroke-width="0.9"/>
        <line x1="98.2" y1="124" x2="101.8" y2="124" stroke="#020617" stroke-width="0.9"/>
        <circle cx="100" cy="100" r="1.35" fill="#f97316"/>
      </svg>

      <div id="hud-dmg-dir" class="hud-dmg-dir hidden"></div>
      <div id="hud-hitmarker" class="hud-crosshair hidden" style="font-size:24px;font-weight:900;color:#fff;">✕</div>

      <div id="hud-crosshair" class="hud-crosshair"></div>
      <svg id="hud-reload-fx" class="hud-reload-fx hidden" width="54" height="54" viewBox="0 0 54 54" aria-hidden="true">
        <circle cx="27" cy="27" r="21" stroke="rgba(255,255,255,0.18)" stroke-width="3" fill="none"/>
        <circle id="hud-reload-ring" cx="27" cy="27" r="21" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="131.95" stroke-dashoffset="131.95" transform="rotate(-90 27 27)"/>
      </svg>
      <svg id="hud-sniper-cd" class="hud-sniper-cd hidden" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="16" stroke="rgba(255,255,255,0.2)" stroke-width="3" fill="none"/>
        <circle id="hud-sniper-cd-ring" cx="22" cy="22" r="16" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="100.53" stroke-dashoffset="0" transform="rotate(-90 22 22)"/>
      </svg>

      <button id="hud-quit" class="hud-quit-btn hud-interactive" aria-label="Quit"><span class="hud-quit-inner">✕</span></button>
      <div id="hud-top-center" class="hud-top-center"></div>
      <button id="hud-stats" class="hud-stats-btn hud-interactive" aria-label="Stats"><span class="hud-stats-inner">☰</span></button>

      <div id="hud-slots" class="hud-slots hud-interactive">
        <button data-slot="1" class="hud-slot-btn">1</button>
        <button data-slot="2" class="hud-slot-btn">2 Classic</button>
        <button data-slot="3" class="hud-slot-btn">3 Knife</button>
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
      <button id="ctrl-scope" class="hud-ctrl hud-interactive hidden" style="${posStyle('scope', 54)}">SCOPE</button>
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
      };
    };
    bindFire(document.getElementById('ctrl-fire'));
    bindFire(document.getElementById('ctrl-fire-l'));

    const walkBtn = document.getElementById('ctrl-walk');
    if (walkBtn) {
      walkBtn.onpointerdown = (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.walkPids.add(e.pointerId);
        this.input.walking = true;
        walkBtn.classList.add('active-toggle');
      };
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

    // Multi-touch right-half drag look + fire-while-dragging + independent button taps
    const gameHost = document.getElementById('game-canvas-host');
    const onGlobalDown = (e) => {
      if (e.target.closest && e.target.closest('.hud-interactive')) return;
      if (e.clientX >= window.innerWidth * 0.42 || this.save.settings.leftHanded) {
        if (this.lookPid === null) {
          this.lookPid = e.pointerId;
          this.lastLook.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }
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
      if (this.walkPids.has(e.pointerId)) {
        this.walkPids.delete(e.pointerId);
        if (this.walkPids.size === 0) {
          this.input.walking = false;
          if (walkBtn) walkBtn.classList.remove('active-toggle');
        }
      }
      this.lastLook.delete(e.pointerId);
    };

    const resetAllPointers = () => {
      this.joyPid = null;
      this.lookPid = null;
      this.firePids.clear();
      this.walkPids.clear();
      this.lastLook.clear();
      this.input.moveX = 0;
      this.input.moveY = 0;
      this.input.firing = false;
      this.input.walking = false;
      knob.style.transform = 'translate(-50%, -50%)';
      if (walkBtn) walkBtn.classList.remove('active-toggle');
    };

    gameHost.addEventListener('pointerdown', onGlobalDown);
    window.addEventListener('pointermove', onGlobalMove);
    window.addEventListener('pointerup', onGlobalUp);
    window.addEventListener('pointercancel', onGlobalUp);
    window.addEventListener('blur', resetAllPointers);

    this.cleanupFns = () => {
      gameHost.removeEventListener('pointerdown', onGlobalDown);
      window.removeEventListener('pointermove', onGlobalMove);
      window.removeEventListener('pointerup', onGlobalUp);
      window.removeEventListener('pointercancel', onGlobalUp);
      window.removeEventListener('blur', resetAllPointers);
    };
  }

  consumeLookDelta() {
    const dx = this.input.lookDX;
    const dy = this.input.lookDY;
    this.input.lookDX = 0;
    this.input.lookDY = 0;
    return { dx, dy };
  }

  updateVitals(p, sniperBoltFrac = 1, activeSlot = 1, smashCd = 0) {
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
      const slot = Number(b.getAttribute('data-slot'));
      b.classList.toggle('active', slot === activeSlot);
      if (slot === 1) {
        b.classList.toggle('hidden', !p.primaryId);
        if (p.primaryId && WEAPONS[p.primaryId]) b.textContent = `1 ${WEAPONS[p.primaryId].name}`;
      } else if (slot === 2) {
        b.classList.toggle('hidden', !p.sidearmId);
        if (p.sidearmId && WEAPONS[p.sidearmId]) b.textContent = `2 ${WEAPONS[p.sidearmId].name}`;
      } else if (slot === 3) {
        b.textContent = '3 Knife';
      }
    });

    // Right-side Scope / SMASH button visibility by weapon
    const scopeBtn = document.getElementById('ctrl-scope');
    if (scopeBtn && w) {
      const isSidearm = w.slot === 2;
      const hasScope = Array.isArray(w.scopeZooms) && w.scopeZooms.length > 1;
      if (isSidearm) {
        scopeBtn.classList.remove('hidden');
        scopeBtn.classList.add('smash');
        scopeBtn.classList.toggle('on-cd', smashCd > 0);
        scopeBtn.textContent = smashCd > 0 ? `${smashCd.toFixed(1)}s` : 'SMASH';
      } else if (hasScope) {
        scopeBtn.classList.remove('hidden', 'smash', 'on-cd');
        scopeBtn.textContent = 'SCOPE';
      } else {
        scopeBtn.classList.add('hidden');
        scopeBtn.classList.remove('smash', 'on-cd');
      }
    }

    // Reload progress visual ring
    const relWrap = document.getElementById('hud-reload-fx');
    const relRing = document.getElementById('hud-reload-ring');
    const isReloading = w && w.fireMode !== 'melee' && p.reloadingT > 0;
    if (relWrap && relRing) {
      relWrap.classList.toggle('hidden', !isReloading);
      if (isReloading) {
        const dur = Math.max(0.2, w.reloadTime || 1.5);
        const frac = Math.max(0, Math.min(1, 1 - p.reloadingT / dur));
        relRing.setAttribute('stroke-dashoffset', (131.95 * (1 - frac)).toFixed(2));
      }
    }

    // Sniper 1.5s fire cooldown ring + fire button countdown
    const cdWrap = document.getElementById('hud-sniper-cd');
    const cdRing = document.getElementById('hud-sniper-cd-ring');
    const onSniperCd = w && w.category === 'sniper' && sniperBoltFrac < 1;
    if (cdWrap && cdRing) {
      cdWrap.classList.toggle('hidden', !onSniperCd);
      if (onSniperCd) {
        const circ = 100.53;
        cdRing.setAttribute('stroke-dashoffset', (circ * (1 - sniperBoltFrac)).toFixed(2));
      }
    }

    const fireLabel = document.getElementById('ctrl-fire-label');
    if (fireLabel) {
      fireLabel.textContent = onSniperCd ? `${((1 - sniperBoltFrac) * 1.5).toFixed(1)}s` : 'FIRE';
    }
  }

  updateMatchHeader(text) {
    document.getElementById('hud-top-center').textContent = text;
  }

  setScope(zoom, category = 'rifle') {
    const scoped = zoom > 1.05 && category === 'sniper';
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
    const hasMajor = tags.includes('ACE') || tags.includes('FLAWLESS') || tags.includes(t('banner_ace', this.lang)) || tags.includes(t('banner_flawless', this.lang));
    const accent = hasMajor ? '#facc15' : km.color;
    const svg = renderKillMarkerSvg(km.shape, accent, Math.round(46 * (km.size || 1)));
    const wing = `<svg width="160" height="18" viewBox="0 0 160 18" aria-hidden="true" style="display:block;margin:0 auto;">
      <polygon points="80,2 146,9 80,16 14,9" fill="rgba(15,23,42,0.84)" stroke="${accent}" stroke-width="1.4"/>
      <polygon points="10,9 26,5 26,13" fill="${accent}"/><polygon points="150,9 134,5 134,13" fill="${accent}"/>
    </svg>`;
    b.innerHTML = `<div class="kill-banner-card">${svg}${wing}<div class="kill-banner-text" style="color:${accent}">${tags.slice(0, 3).join(' • ')}</div></div>`;
    b.classList.remove('hidden');
    clearTimeout(this.kbTimer);
    this.kbTimer = setTimeout(() => b.classList.add('hidden'), hasMajor ? 2400 : 1800);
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

function turnTowardAngle(current, target, maxStep) {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  if (Math.abs(diff) <= maxStep) return target;
  return current + Math.sign(diff) * maxStep;
}

function findCoverSpot(bot, enemy, world) {
  if (!world || !world.boxes || world.boxes.length === 0) return null;
  const ex = enemy.x - bot.x;
  const ez = enemy.z - bot.z;
  const ed = Math.hypot(ex, ez) || 1;
  const edx = ex / ed;
  const edz = ez / ed;
  let best = null;
  let bestDist = 14;
  for (let i = 0; i < world.boxes.length; i++) {
    const b = world.boxes[i];
    if (b.maxY < 1.3) continue;
    const cx = (b.minX + b.maxX) * 0.5;
    const cz = (b.minZ + b.maxZ) * 0.5;
    const d = Math.hypot(cx - bot.x, cz - bot.z);
    if (d < 1.5 || d > bestDist) continue;
    // Stand on the side of the obstacle opposite the enemy
    const halfSpan = Math.max(b.maxX - b.minX, b.maxZ - b.minZ) * 0.5 + 0.85;
    const sx = cx - edx * halfSpan;
    const sz = cz - edz * halfSpan;
    if (sx < world.bounds.minX + 1 || sx > world.bounds.maxX - 1 || sz < world.bounds.minZ + 1 || sz > world.bounds.maxZ - 1) continue;
    bestDist = d;
    best = { x: sx, z: sz };
  }
  return best;
}

function botBuyLoadout(bot) {
  if (bot.primaryId && bot.primaryId !== 'pop') {
    if (bot.money >= ARMOR.heavy.price && bot.armor < 50) {
      bot.money -= ARMOR.heavy.price;
      bot.armor = 50;
    }
    return;
  }
  const prefs = ['arenful', 'falcon', 'kestrel', 'oak', 'buzz', 'zip', 'thunder'];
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
  const diffKey = config.difficulty === 'expert' ? 'hard' : (config.difficulty || 'normal');
  const dp = BOT_DIFFICULTY[diffKey] || BOT_DIFFICULTY.normal;
  if (!bot.ai) {
    bot.ai = {
      dirAngle: Math.random() * Math.PI * 2,
      strafeTimer: 0,
      strafeSign: Math.random() < 0.5 ? 1 : -1,
      spottedAt: 0,
      targetId: null,
      nextJump: nowMs + 2000,
      burstLeft: 0,
      burstPauseUntil: 0,
      loseTrackUntil: 0,
      coverUntil: 0,
      coverSpot: null,
      lastKnown: null,
      lastEnemyHp: 100
    };
  }
  const ai = bot.ai;

  // Find closest visible enemy (strictly LOS-checked AND sightRange-limited, never sees through walls)
  let bestEnemy = null;
  let bestDist = dp.sightRange;
  for (let i = 0; i < actors.length; i++) {
    const e = actors[i];
    if (!e.alive || e.id === bot.id) continue;
    if (config.mode === 'arena_strike' && e.team === bot.team) continue;
    const d = Math.hypot(e.x - bot.x, e.z - bot.z);
    if (d <= bestDist && hasLineOfSight(bot.x, bot.y + 1.5, bot.z, e.x, e.y + 1.4, e.z, world)) {
      bestDist = d;
      bestEnemy = e;
    }
  }

  // Occasionally lose track briefly to avoid robotic tracking
  if (bestEnemy && nowMs > ai.loseTrackUntil && Math.random() < dp.loseTrackChance * dt) {
    ai.loseTrackUntil = nowMs + dp.loseTrackSec * 1000;
    ai.coverSpot = findCoverSpot(bot, bestEnemy, world);
    if (ai.coverSpot) ai.coverUntil = nowMs + 1400;
    ai.targetId = null;
  }
  if (nowMs < ai.loseTrackUntil) {
    bestEnemy = null;
  }

  ai.strafeTimer -= dt;
  if (ai.strafeTimer <= 0) {
    ai.strafeTimer = 1.0 + Math.random() * 1.4;
    ai.dirAngle += (Math.random() - 0.5) * 2.1;
    ai.strafeSign = Math.random() < 0.5 ? 1 : -1;
  }

  let moveSpeed = 4.6 * dp.speedMult;
  if (config.freezeInSpawn) moveSpeed = 0;

  let vx = Math.cos(ai.dirAngle) * moveSpeed;
  let vz = Math.sin(ai.dirAngle) * moveSpeed;

  // Move to cover if currently taking cover (or recently hurt)
  const hurtRecently = nowMs - (bot.lastDamagedAt || 0) < 1600;
  if (hurtRecently && bestEnemy && !ai.coverSpot) {
    ai.coverSpot = findCoverSpot(bot, bestEnemy, world);
    if (ai.coverSpot) ai.coverUntil = nowMs + 1500;
  }

  if (nowMs < ai.coverUntil && ai.coverSpot) {
    const cx = ai.coverSpot.x - bot.x;
    const cz = ai.coverSpot.z - bot.z;
    const cd = Math.hypot(cx, cz);
    if (cd > 0.7) {
      vx = (cx / cd) * moveSpeed;
      vz = (cz / cd) * moveSpeed;
    } else {
      ai.coverUntil = 0;
      ai.coverSpot = null;
    }
  } else if (bestEnemy) {
    const dx = bestEnemy.x - bot.x;
    const dz = bestEnemy.z - bot.z;
    ai.lastKnown = { x: bestEnemy.x, z: bestEnemy.z };

    // Smooth limited turn speed (no instant snap aiming)
    const targetYaw = Math.atan2(-dx, -dz);
    const targetPitch = Math.atan2((bestEnemy.y + 1.08) - (bot.y + 1.5), Math.max(0.5, bestDist));
    const maxStep = dp.turnSpeedRad * dt;
    bot.yaw = turnTowardAngle(bot.yaw, targetYaw, maxStep);
    bot.pitch = turnTowardAngle(bot.pitch, targetPitch, maxStep * 0.8);

    // Strafe sideways & vary engagement distance while fighting
    const strafe = ai.strafeSign * moveSpeed * 0.7;
    vx = (-dz / Math.max(1, bestDist)) * strafe;
    vz = (dx / Math.max(1, bestDist)) * strafe;
    if (bestDist < 7) {
      vx -= (dx / bestDist) * moveSpeed * 0.45;
      vz -= (dz / bestDist) * moveSpeed * 0.45;
    }

    if (ai.targetId !== bestEnemy.id) {
      ai.targetId = bestEnemy.id;
      ai.spottedAt = nowMs;
      ai.burstLeft = dp.burstMin + Math.floor(Math.random() * (dp.burstMax - dp.burstMin + 1));
    }

    // Wait reaction delay + turn alignment + burst cooldown before firing
    let yawErr = Math.abs(targetYaw - bot.yaw);
    while (yawErr > Math.PI) yawErr = Math.abs(yawErr - Math.PI * 2);

    if (!config.freezeInSpawn &&
        nowMs - ai.spottedAt >= dp.reactSec * 1000 &&
        nowMs >= ai.burstPauseUntil &&
        yawErr < 0.35 &&
        bot.fireCd <= 0) {
      const wId = bot.primaryId || bot.sidearmId || 'pop';
      const w = WEAPONS[wId] || WEAPONS.pop;
      bot.fireCd = w.fireInterval * (config.mode === 'sniper_shooter' ? 1.1 : 1.45);

      // Compute fair miss probability increased by target movement, strafing, and jumping
      let missChance = dp.missRate;
      const targetSpd = bestEnemy.speed || 0;
      if (targetSpd > 1.2) missChance += dp.moveMissBonus;
      if (targetSpd > 2.6) missChance += dp.strafeMissBonus;
      if (!bestEnemy.grounded) missChance += dp.jumpMissBonus;
      missChance = Math.min(0.94, Math.max(0.05, missChance));

      const isMiss = Math.random() < missChance;
      const allowHeadshot = !isMiss && Math.random() < dp.headshotChance;
      const aimY = allowHeadshot ? (bestEnemy.y + 1.62) : (bestEnemy.y + 1.05);

      let dirX = dx / Math.max(0.5, bestDist);
      let dirY = (aimY - (bot.y + 1.5)) / Math.max(0.5, bestDist);
      let dirZ = dz / Math.max(0.5, bestDist);

      if (isMiss) {
        // Deliberately scatter away from target silhouette on misses
        const err = dp.aimErrorRad * (0.7 + Math.random() * 0.9);
        const side = Math.random() < 0.5 ? -1 : 1;
        dirX += (-dz / Math.max(0.5, bestDist)) * side * err;
        dirZ += (dx / Math.max(0.5, bestDist)) * side * err;
        dirY += (Math.random() - 0.5) * err * 0.7;
      } else {
        const tiny = 0.014;
        dirX += (Math.random() - 0.5) * tiny;
        dirY += (Math.random() - 0.5) * tiny;
        dirZ += (Math.random() - 0.5) * tiny;
      }

      const len = Math.hypot(dirX, dirY, dirZ) || 1;
      onFireBot(bot, w, [dirX / len, dirY / len, dirZ / len], {
        damageMult: dp.damageMult,
        allowHeadshot
      });

      ai.burstLeft--;
      if (ai.burstLeft <= 0) {
        const pauseSec = dp.burstPauseMin + Math.random() * (dp.burstPauseMax - dp.burstPauseMin);
        ai.burstPauseUntil = nowMs + pauseSec * 1000;
        ai.burstLeft = dp.burstMin + Math.floor(Math.random() * (dp.burstMax - dp.burstMin + 1));
        if (Math.random() < 0.45) {
          ai.coverSpot = findCoverSpot(bot, bestEnemy, world);
          if (ai.coverSpot) ai.coverUntil = nowMs + 1100;
        }
      }
    }
  } else {
    ai.targetId = null;
    const travelYaw = Math.atan2(-vx, -vz);
    bot.yaw = turnTowardAngle(bot.yaw, travelYaw, dp.turnSpeedRad * dt);
    bot.pitch = turnTowardAngle(bot.pitch, 0, dp.turnSpeedRad * dt);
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
// PeerJS WebRTC Full-Mesh Multiplayer, Well-Known Directory ("arenastrike-directory-v1") with automatic takeover & 10s expiry,
// Party Manager (up to 5 friends), Server Browser, Create Server (Public/Private), and Join by Code.

const DIRECTORY_PEER_ID = 'arenastrike-directory-v1';
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateLobbyCode(len = 6) {
  let out = '';
  for (let i = 0; i < len; i++) {
    out += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return out;
}

function createPeerSafe(desiredId = null, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    if (typeof window.Peer !== 'function') {
      reject(new Error('PeerJS missing'));
      return;
    }
    const peer = desiredId ? new window.Peer(desiredId) : new window.Peer();
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      try { peer.destroy(); } catch (_) {}
      reject(new Error('timeout'));
    }, timeoutMs);

    peer.on('open', () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(peer);
    });
    peer.on('error', (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { peer.destroy(); } catch (_) {}
      reject(err);
    });
  });
}

function openConnFast(peer, targetId, timeoutMs = 4500) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const conn = peer.connect(targetId, { reliable: true });
    const cleanup = () => {
      clearTimeout(timer);
      if (peer.off) peer.off('error', onPeerErr);
      else if (peer.removeListener) peer.removeListener('error', onPeerErr);
    };
    const fail = (reason) => {
      if (settled) return;
      settled = true;
      cleanup();
      try { conn.close(); } catch (_) {}
      reject(new Error(reason));
    };
    const onPeerErr = (err) => {
      if (err && err.type === 'peer-unavailable') fail('unavailable');
    };
    const timer = setTimeout(() => fail('timeout'), timeoutMs);
    peer.on('error', onPeerErr);
    conn.on('open', () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(conn);
    });
    conn.on('error', () => fail('conn-error'));
  });
}

class PeerDirectory {
  constructor() {
    this.hostPeer = null;
    this.isDirHost = false;
    this.rooms = new Map(); // code -> { code, name, mode, ruleset, oneShot, mapId, maxPlayers, playerCount, hostPeerId, lastHb }
    this.cachedSnapshot = new Map();
    this.pruneTimer = 0;
    this.hbTimer = 0;
    this.regPeer = null;
    this.regConn = null;
    this.activeRoomGetter = null;
    this.claimingPromise = null;
  }

  pruneExpired() {
    const now = Date.now();
    for (const [code, r] of this.rooms.entries()) {
      if (now - r.lastHb > 10000) this.rooms.delete(code);
    }
  }

  getPublicList() {
    this.pruneExpired();
    return Array.from(this.rooms.values()).map((r) => ({
      code: r.code,
      name: r.name,
      mode: r.mode,
      ruleset: r.ruleset,
      oneShot: Boolean(r.oneShot),
      mapId: r.mapId,
      maxPlayers: r.maxPlayers,
      playerCount: r.playerCount,
      hostPeerId: r.hostPeerId
    }));
  }

  async claimDirectory() {
    if (this.isDirHost && this.hostPeer && !this.hostPeer.destroyed) return true;
    if (this.claimingPromise) return this.claimingPromise;

    this.claimingPromise = (async () => {
      try {
        const peer = await createPeerSafe(DIRECTORY_PEER_ID, 4500);
        this.hostPeer = peer;
        this.isDirHost = true;
        // Restore non-expired rooms from last snapshot on takeover
        const now = Date.now();
        for (const [code, r] of this.cachedSnapshot.entries()) {
          if (now - r.lastHb <= 10000) this.rooms.set(code, { ...r });
        }
        clearInterval(this.pruneTimer);
        this.pruneTimer = setInterval(() => this.pruneExpired(), 4000);

        peer.on('connection', (conn) => {
          conn.on('data', (msg) => {
            if (!msg || typeof msg !== 'object') return;
            if (msg.type === 'dir_list') {
              try { conn.send({ type: 'dir_rooms', rooms: this.getPublicList() }); } catch (_) {}
            } else if (msg.type === 'dir_register' && msg.room && msg.room.code) {
              const r = msg.room;
              this.rooms.set(r.code, {
                code: String(r.code).slice(0, 8),
                name: String(r.name || 'Room').slice(0, 22),
                mode: r.mode === 'sniper_shooter' ? 'sniper_shooter' : 'arena_strike',
                ruleset: r.ruleset === 'pro' ? 'pro' : 'normal',
                oneShot: Boolean(r.oneShot),
                mapId: String(r.mapId || 'yard'),
                maxPlayers: Math.min(10, Math.max(2, Number(r.maxPlayers) || 10)),
                playerCount: Math.min(10, Math.max(1, Number(r.playerCount) || 1)),
                hostPeerId: String(r.hostPeerId || ''),
                lastHb: Date.now()
              });
              try { conn.send({ type: 'dir_snapshot', rooms: this.getPublicList() }); } catch (_) {}
            } else if (msg.type === 'dir_unregister' && msg.code) {
              this.rooms.delete(msg.code);
            }
          });
        });

        peer.on('close', () => {
          this.isDirHost = false;
          this.hostPeer = null;
          clearInterval(this.pruneTimer);
        });
        peer.on('error', () => {
          if (peer.destroyed) {
            this.isDirHost = false;
            this.hostPeer = null;
          }
        });
        return true;
      } catch (_) {
        return false;
      } finally {
        this.claimingPromise = null;
      }
    })();

    return this.claimingPromise;
  }

  async fetchPublicRooms() {
    if (this.isDirHost) return this.getPublicList();
    let client = null;
    try {
      client = await createPeerSafe(null, 6500);
      const queryOnce = () => new Promise((resolve, reject) => {
        openConnFast(client, DIRECTORY_PEER_ID, 3500).then((conn) => {
          const timer = setTimeout(() => {
            try { conn.close(); } catch (_) {}
            reject(new Error('timeout'));
          }, 3000);
          conn.on('data', (msg) => {
            if (msg && msg.type === 'dir_rooms' && Array.isArray(msg.rooms)) {
              clearTimeout(timer);
              this.saveSnapshot(msg.rooms);
              try { conn.close(); } catch (_) {}
              resolve(msg.rooms);
            }
          });
          conn.send({ type: 'dir_list' });
        }).catch(reject);
      });

      try {
        return await queryOnce();
      } catch (err) {
        // Directory absent or dropped: try claiming it automatically
        const claimed = await this.claimDirectory();
        if (claimed) return this.getPublicList();
        // Someone else just claimed it: retry once
        return await queryOnce();
      }
    } finally {
      if (client) { try { client.destroy(); } catch (_) {} }
    }
  }

  saveSnapshot(rooms) {
    const now = Date.now();
    this.cachedSnapshot.clear();
    rooms.forEach((r) => {
      if (r && r.code) this.cachedSnapshot.set(r.code, { ...r, lastHb: now });
    });
  }

  async pushRoomUpdate() {
    if (!this.activeRoomGetter) return;
    const room = this.activeRoomGetter();
    if (!room) return;

    if (this.isDirHost) {
      this.rooms.set(room.code, { ...room, lastHb: Date.now() });
      return;
    }

    try {
      if (!this.regPeer || this.regPeer.destroyed) {
        this.regPeer = await createPeerSafe(null, 6000);
      }
      if (!this.regConn || !this.regConn.open) {
        this.regConn = await openConnFast(this.regPeer, DIRECTORY_PEER_ID, 3200);
        this.regConn.on('data', (msg) => {
          if (msg && msg.type === 'dir_snapshot' && Array.isArray(msg.rooms)) {
            this.saveSnapshot(msg.rooms);
          }
        });
        this.regConn.on('close', () => {
          this.regConn = null;
          if (this.activeRoomGetter) this.handleDirectoryMissing();
        });
      }
      this.regConn.send({ type: 'dir_register', room });
    } catch (_) {
      this.regConn = null;
      await this.handleDirectoryMissing();
    }
  }

  async handleDirectoryMissing() {
    if (!this.activeRoomGetter) return;
    const claimed = await this.claimDirectory();
    const room = this.activeRoomGetter();
    if (claimed && room) {
      this.rooms.set(room.code, { ...room, lastHb: Date.now() });
      return;
    }
    // Another server host won directory takeover: register with them
    try {
      if (!this.regPeer || this.regPeer.destroyed) {
        this.regPeer = await createPeerSafe(null, 6000);
      }
      this.regConn = await openConnFast(this.regPeer, DIRECTORY_PEER_ID, 3200);
      this.regConn.on('data', (msg) => {
        if (msg && msg.type === 'dir_snapshot' && Array.isArray(msg.rooms)) {
          this.saveSnapshot(msg.rooms);
        }
      });
      if (room) this.regConn.send({ type: 'dir_register', room });
    } catch (_) {}
  }

  startRoomHeartbeat(roomGetter) {
    this.stopRoomHeartbeat();
    this.activeRoomGetter = roomGetter;
    this.pushRoomUpdate();
    this.hbTimer = setInterval(() => this.pushRoomUpdate(), 3500);
  }

  unregisterRoom(code) {
    this.stopRoomHeartbeat();
    if (!code) return;
    if (this.isDirHost) {
      this.rooms.delete(code);
    } else if (this.regConn && this.regConn.open) {
      try { this.regConn.send({ type: 'dir_unregister', code }); } catch (_) {}
    }
    if (this.regConn) { try { this.regConn.close(); } catch (_) {} this.regConn = null; }
    if (this.regPeer) { try { this.regPeer.destroy(); } catch (_) {} this.regPeer = null; }
  }

  stopRoomHeartbeat() {
    clearInterval(this.hbTimer);
    this.hbTimer = 0;
    this.activeRoomGetter = null;
  }

  releaseIfOwned() {
    this.stopRoomHeartbeat();
    clearInterval(this.pruneTimer);
    if (this.regPeer) { try { this.regPeer.destroy(); } catch (_) {} this.regPeer = null; }
    if (this.hostPeer) { try { this.hostPeer.destroy(); } catch (_) {} this.hostPeer = null; }
    this.isDirHost = false;
  }
}

const peerDirectory = new PeerDirectory();

class PartyManager {
  constructor() {
    this.peer = null;
    this.myId = '';
    this.code = '';
    this.isLeader = false;
    this.maxSize = 5;
    this.members = []; // [{ id, name, look, isLeader }]
    this.conns = new Map();
    this.listeners = new Set();
  }

  isActive() {
    return Boolean(this.peer && !this.peer.destroyed && this.code);
  }

  onUpdate(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  emit(evt) {
    this.listeners.forEach((fn) => fn(evt));
  }

  async createParty(profile) {
    this.leaveParty();
    let code = '';
    let peer = null;
    for (let attempt = 0; attempt < 4; attempt++) {
      code = generateLobbyCode(6);
      try {
        peer = await createPeerSafe(`as5-party-${code}`, 8000);
        break;
      } catch (err) {
        if (!err || err.type !== 'unavailable-id' || attempt === 3) throw err;
      }
    }
    this.peer = peer;
    this.myId = peer.id;
    this.code = code;
    this.isLeader = true;
    this.members = [{
      id: peer.id,
      name: profile?.name || 'Player',
      look: profile?.look || {},
      isLeader: true
    }];

    peer.on('connection', (conn) => {
      conn.on('data', (msg) => {
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'party_hello') {
          if (this.members.length >= this.maxSize) {
            try { conn.send({ type: 'party_full' }); } catch (_) {}
            setTimeout(() => { try { conn.close(); } catch (_) {} }, 120);
            return;
          }
          this.conns.set(conn.peer, conn);
          this.members = this.members.filter((m) => m.id !== conn.peer);
          this.members.push({
            id: conn.peer,
            name: msg.profile?.name || 'Friend',
            look: msg.profile?.look || {},
            isLeader: false
          });
          this.broadcastRoster();
        }
      });
      const drop = () => {
        if (!this.conns.has(conn.peer)) return;
        this.conns.delete(conn.peer);
        this.members = this.members.filter((m) => m.id !== conn.peer);
        this.broadcastRoster();
      };
      conn.on('close', drop);
      conn.on('error', drop);
    });

    this.emit({ type: 'party_roster', members: this.members, code: this.code });
    return { code: this.code, members: this.members };
  }

  broadcastRoster() {
    const msg = { type: 'party_roster', code: this.code, members: this.members };
    this.conns.forEach((c) => {
      if (c && c.open) { try { c.send(msg); } catch (_) {} }
    });
    this.emit(msg);
  }

  async joinParty(rawCode, profile) {
    this.leaveParty();
    const clean = String(rawCode || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!clean) throw new Error('room_not_found');

    const peer = await createPeerSafe(null, 8000);
    let conn = null;
    try {
      conn = await openConnFast(peer, `as5-party-${clean}`, 5500);
    } catch (_) {
      try { peer.destroy(); } catch (_) {}
      throw new Error('room_not_found');
    }

    return new Promise((resolve, reject) => {
      let joined = false;
      const timer = setTimeout(() => {
        if (!joined) {
          this.leaveParty();
          reject(new Error('room_not_found'));
        }
      }, 6000);

      this.peer = peer;
      this.myId = peer.id;
      this.code = clean;
      this.isLeader = false;
      this.conns.set(conn.peer, conn);

      conn.on('data', (msg) => {
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'party_full') {
          clearTimeout(timer);
          this.leaveParty();
          reject(new Error('party_full'));
          return;
        }
        if (msg.type === 'party_roster' && Array.isArray(msg.members)) {
          this.members = msg.members;
          if (!joined) {
            joined = true;
            clearTimeout(timer);
            resolve({ code: this.code, members: this.members });
          }
          this.emit({ type: 'party_roster', code: this.code, members: this.members });
        } else if (msg.type === 'party_go') {
          this.emit({ type: 'party_go', payload: msg });
        }
      });

      const onLost = () => {
        clearTimeout(timer);
        const wasJoined = joined;
        this.leaveParty();
        if (!wasJoined) reject(new Error('room_not_found'));
        else this.emit({ type: 'party_disbanded' });
      };
      conn.on('close', onLost);
      conn.on('error', onLost);

      conn.send({ type: 'party_hello', id: peer.id, profile });
    });
  }

  launchWithParty(payload) {
    if (!this.isLeader) return;
    const msg = { type: 'party_go', ...payload };
    this.conns.forEach((c) => {
      if (c && c.open) { try { c.send(msg); } catch (_) {} }
    });
  }

  leaveParty() {
    this.conns.forEach((c) => { try { c.close(); } catch (_) {} });
    this.conns.clear();
    if (this.peer) {
      try { this.peer.destroy(); } catch (_) {}
      this.peer = null;
    }
    this.myId = '';
    this.code = '';
    this.isLeader = false;
    this.members = [];
  }
}

const partyMgr = new PartyManager();

class PeerNetAdapter extends BaseNetAdapter {
  constructor() {
    super();
    this.peer = null;
    this.myId = '';
    this.sessionToken = Math.random().toString(36).slice(2, 10);
    this.conns = new Map(); // peerId -> DataConnection
    this.peersMeta = new Map(); // peerId -> { name, team, look, partyId, lastHb }
    this.msgListeners = new Set();
    this.lobbyListeners = new Set();
    this.hbTimer = 0;
    this.pingMs = 0;
    this.inMatch = false;
    this.myProfile = null;
    this.myPartyId = null;
    this.roomCode = '';
    this.roomConfig = null;
    this.maxPlayers = 10;
    this.hostPeerId = '';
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

  createPeerWithTimeout(desiredId, timeoutMs = 8000) {
    return createPeerSafe(desiredId, timeoutMs);
  }

  async join(queueOpts, partyOpts = {}) {
    this.leave();
    const qKey = this.buildQueueKey(queueOpts);
    const partyId = partyOpts.partyId || null;
    const partySize = partyOpts.partySize || 1;
    let slot = 1;

    while (slot <= 30) {
      const hostId = `as5-${qKey}-${slot}`;
      try {
        const peer = await this.createPeerWithTimeout(hostId, 8000);
        this.roomConfig = { ...queueOpts, maxPlayers: 10 };
        this.maxPlayers = 10;
        this.myPartyId = partyId;
        this.hostPeerId = peer.id;
        this.attachPeer(peer, true, queueOpts, partyId);
        return { role: 'host', peerId: peer.id, hostId: peer.id, queueKey: qKey };
      } catch (err) {
        if (err && err.type === 'unavailable-id') {
          let clientPeer = null;
          try {
            clientPeer = await this.createPeerWithTimeout(null, 8000);
            const status = await this.tryJoinHost(clientPeer, hostId, 5000, partyId, partySize);
            if (status === 'ok') {
              this.myPartyId = partyId;
              this.hostPeerId = hostId;
              this.attachPeer(clientPeer, false, queueOpts, partyId);
              return { role: 'client', peerId: clientPeer.id, hostId, queueKey: qKey };
            }
            try { clientPeer.destroy(); } catch (_) {}
          } catch (_) {
            if (clientPeer) { try { clientPeer.destroy(); } catch (_) {} }
          }
          slot++;
        } else {
          throw err;
        }
      }
    }
    throw new Error('room_full');
  }

  async createPrivateRoom(queueOpts) {
    return this.createServerRoom({
      ...queueOpts,
      name: `${this.myProfile?.name || 'Player'} Room`,
      mapId: queueOpts.mapId || 'yard',
      isPublic: false,
      maxPlayers: 10
    });
  }

  async createServerRoom(serverOpts) {
    this.leave();
    let code = '';
    let peer = null;
    for (let attempt = 0; attempt < 4; attempt++) {
      code = generateLobbyCode(6);
      try {
        peer = await this.createPeerWithTimeout(`as5-room-${code}`, 8000);
        break;
      } catch (err) {
        if (!err || err.type !== 'unavailable-id' || attempt === 3) throw err;
      }
    }

    this.roomCode = code;
    this.maxPlayers = Math.min(10, Math.max(2, Number(serverOpts.maxPlayers) || 10));
    this.roomConfig = {
      code,
      name: String(serverOpts.name || `${this.myProfile?.name || 'Player'} Room`).slice(0, 22),
      mode: serverOpts.mode || 'arena_strike',
      mapId: serverOpts.mapId || 'yard',
      ruleset: serverOpts.ruleset || 'normal',
      ranked: Boolean(serverOpts.ranked),
      shortGame: Boolean(serverOpts.shortGame),
      oneShot: Boolean(serverOpts.oneShot),
      isPublic: Boolean(serverOpts.isPublic),
      maxPlayers: this.maxPlayers
    };
    this.myPartyId = serverOpts.partyId || null;
    this.hostPeerId = peer.id;
    this.attachPeer(peer, true, this.roomConfig, this.myPartyId);

    if (this.roomConfig.isPublic) {
      peerDirectory.startRoomHeartbeat(() => ({
        code: this.roomCode,
        name: this.roomConfig.name,
        mode: this.roomConfig.mode,
        ruleset: this.roomConfig.ruleset,
        oneShot: this.roomConfig.oneShot,
        mapId: this.roomConfig.mapId,
        maxPlayers: this.maxPlayers,
        playerCount: this.getRoster().length,
        hostPeerId: this.myId
      }));
    }

    return { role: 'host', code, peerId: peer.id, hostId: peer.id, roomConfig: this.roomConfig };
  }

  async joinPrivateRoom(code, queueOpts, partyId = null) {
    this.leave();
    const clean = String(code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!clean) throw new Error('room_not_found');
    const hostId = `as5-room-${clean}`;
    return this.joinByHostPeerId(hostId, queueOpts, clean, partyId);
  }

  async joinByHostPeerId(hostId, queueOpts, code = '', partyId = null) {
    this.leave();
    const clientPeer = await this.createPeerWithTimeout(null, 8000);
    const status = await this.tryJoinHost(clientPeer, hostId, 5500, partyId, 1);
    if (status !== 'ok') {
      try { clientPeer.destroy(); } catch (_) {}
      throw new Error(status === 'full' ? 'room_full' : 'room_not_found');
    }
    this.roomCode = code || (this.roomConfig?.code || '');
    this.myPartyId = partyId;
    this.hostPeerId = hostId;
    this.attachPeer(clientPeer, false, this.roomConfig || queueOpts, partyId);
    return {
      role: 'client',
      code: this.roomCode,
      peerId: clientPeer.id,
      hostId,
      roomConfig: this.roomConfig
    };
  }

  tryJoinHost(peer, hostId, timeoutMs, partyId = null, partySize = 1) {
    return new Promise((resolve) => {
      let settled = false;
      const done = (status) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (peer.off) peer.off('error', onPeerErr);
        else if (peer.removeListener) peer.removeListener('error', onPeerErr);
        resolve(status);
      };
      const onPeerErr = (err) => {
        if (err && err.type === 'peer-unavailable') done('unavailable');
      };
      const conn = peer.connect(hostId, { reliable: true });
      const timer = setTimeout(() => {
        try { conn.close(); } catch (_) {}
        done('timeout');
      }, timeoutMs);

      peer.on('error', onPeerErr);

      conn.on('open', () => {
        this.registerConn(conn);
        conn.send({
          type: 'hello',
          id: peer.id,
          token: this.sessionToken,
          profile: this.myProfile,
          partyId,
          partySize
        });
      });

      conn.on('data', (msg) => {
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'full') {
          try { conn.close(); } catch (_) {}
          done('full');
        } else if (msg.type === 'roster') {
          if (msg.roomConfig) {
            this.roomConfig = msg.roomConfig;
            this.maxPlayers = msg.roomConfig.maxPlayers || 10;
          }
          done('ok');
        }
      });

      conn.on('error', () => done('error'));
    });
  }

  syncMeshConns() {
    if (!this.peer || this.peer.destroyed || !this.myId) return;
    for (const p of this.peersMeta.values()) {
      if (p.id !== this.myId && !this.conns.has(p.id) && this.myId < p.id) {
        const c = this.peer.connect(p.id, { reliable: true });
        c.on('open', () => this.registerConn(c));
      }
    }
  }

  attachPeer(peer, isHostRole, queueOpts, partyId = null) {
    this.peer = peer;
    this.myId = peer.id;
    if (isHostRole || !this.peersMeta.has(this.myId)) {
      this.peersMeta.set(this.myId, {
        id: this.myId,
        name: this.myProfile?.name || 'Player',
        look: this.myProfile?.look || {},
        team: 'sun',
        partyId: partyId || null,
        lastHb: performance.now()
      });
    }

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
      for (const [pid, meta] of this.peersMeta.entries()) {
        if (pid === this.myId) continue;
        if (now - meta.lastHb > 6000 && this.conns.has(pid)) {
          this.handlePeerDrop(pid);
        }
      }
    }, 3000);

    this.syncMeshConns();

    if (isHostRole) {
      this.emitLobby({ type: 'roster', players: this.getRoster(), queueOpts, roomConfig: this.roomConfig });
    }
  }

  registerConn(conn) {
    if (conn.__as5Bound) return;
    conn.__as5Bound = true;

    conn.on('data', (msg) => {
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'hb') {
        const meta = this.peersMeta.get(conn.peer);
        if (meta) meta.lastHb = performance.now();
        if (msg.ts) this.pingMs = Math.max(1, Math.min(999, Date.now() - msg.ts));
        return;
      }
      if (msg.type === 'hello') {
        const limit = this.maxPlayers || 10;
        const needSlots = Math.max(1, Number(msg.partySize) || 1);
        if (this.peersMeta.size + (needSlots - 1) >= limit) {
          try { conn.send({ type: 'full' }); } catch (_) {}
          setTimeout(() => { try { conn.close(); } catch (_) {} }, 150);
          return;
        }

        // Keep party members together on the same team
        let team = null;
        if (msg.partyId) {
          const mate = this.getRoster().find((p) => p.partyId === msg.partyId);
          if (mate) {
            const mateTeamCount = this.getRoster().filter((p) => p.team === mate.team).length;
            if (mateTeamCount < 5 || this.roomConfig?.mode === 'sniper_shooter') team = mate.team;
          }
        }
        if (!team) {
          const sunCount = this.getRoster().filter((p) => p.team === 'sun').length;
          const moonCount = this.getRoster().filter((p) => p.team === 'moon').length;
          if (needSlots > 1) {
            if (sunCount + needSlots <= 5 && sunCount <= moonCount) team = 'sun';
            else if (moonCount + needSlots <= 5) team = 'moon';
            else team = sunCount <= moonCount ? 'sun' : 'moon';
          } else {
            team = sunCount <= moonCount ? 'sun' : 'moon';
          }
        }

        this.conns.set(conn.peer, conn);
        this.peersMeta.set(conn.peer, {
          id: conn.peer,
          name: msg.profile?.name || 'Player',
          look: msg.profile?.look || {},
          team,
          partyId: msg.partyId || null,
          lastHb: performance.now()
        });
        // Broadcast full roster + roomConfig + peer IDs for full-mesh link
        const payload = { type: 'roster', players: this.getRoster(), roomConfig: this.roomConfig };
        this.send(payload);
        this.emitLobby(payload);
        peerDirectory.pushRoomUpdate();
        return;
      }
      if (msg.type === 'roster' && Array.isArray(msg.players)) {
        if (msg.roomConfig) {
          this.roomConfig = msg.roomConfig;
          this.maxPlayers = msg.roomConfig.maxPlayers || 10;
        }
        msg.players.forEach((p) => {
          this.peersMeta.set(p.id, { ...p, lastHb: performance.now() });
        });
        this.conns.set(conn.peer, conn);
        this.syncMeshConns();
        this.emitLobby({ type: 'roster', players: this.getRoster(), roomConfig: this.roomConfig });
        return;
      }
      if (msg.type === 'start') {
        this.inMatch = true;
        if (this.roomCode) peerDirectory.unregisterRoom(this.roomCode);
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
    if (peerId === this.hostPeerId) {
      const ids = Array.from(this.peersMeta.keys()).sort();
      this.hostPeerId = ids[0] || this.myId;
    }
    this.emitLobby({ type: 'roster', players: this.getRoster(), leftId: peerId, roomConfig: this.roomConfig });
    peerDirectory.pushRoomUpdate();
  }

  getRoster() {
    return Array.from(this.peersMeta.values());
  }

  isHost() {
    if (!this.hostPeerId) return true;
    return this.hostPeerId === this.myId;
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
    if (this.roomCode) peerDirectory.unregisterRoom(this.roomCode);
    this.roomCode = '';
    this.roomConfig = null;
    this.maxPlayers = 10;
    this.myPartyId = null;
    this.hostPeerId = '';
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
    this.pendingSlot = null;
    this.queuedJumpT = 0;
    this.queuedReload = false;
    this.queuedRightAction = false;
    this.reconnecting = false;
    this.gyroHandler = null;
    this.keyHandler = null;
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
      onJump: () => this.tryJump(true),
      onScope: () => this.handleRightAction(),
      onReload: () => this.startManualReload(true),
      onCrouch: () => { this.local.crouched = !this.local.crouched; return this.local.crouched; },
      onSlot: (s) => this.switchSlot(s),
      onQuitRequest: () => this.confirmQuit(),
      onToggleStats: () => this.toggleStatsModal(),
      onOpenBuy: () => this.openArenaBuy()
    });

    this.syncWeaponVisual();
    this.attachGyro();
    this.attachKeyboard();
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
      lossStreakMoon: 0,
      roundSunDeaths: 0,
      roundMoonDeaths: 0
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
        slotAmmo: {},
        mag: 0,
        reserve: 0,
        reloadingT: 0,
        fireCd: 0,
        boltCooldown: 0,
        smashCd: 0,
        jumpCd: 0,
        landRecoverT: 0,
        stopRecoverT: 0,
        sprayCount: 0,
        scopeIdx: 0,
        streak: 0,
        kills: 0,
        roundKills: 0,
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
    const pW = actor.primaryId ? WEAPONS[actor.primaryId] : null;
    const sW = actor.sidearmId ? WEAPONS[actor.sidearmId] : null;
    actor.slotAmmo = {
      1: pW ? { mag: pW.magSize, reserve: pW.reserve } : { mag: 0, reserve: 0 },
      2: sW ? { mag: sW.magSize, reserve: sW.reserve } : { mag: 0, reserve: 0 },
      3: { mag: 0, reserve: 0 }
    };
    const w = this.getActiveWeapon(actor);
    const cur = actor.slotAmmo[actor.activeSlot] || { mag: w.magSize, reserve: w.reserve };
    actor.currentWeapon = w;
    actor.mag = cur.mag;
    actor.reserve = cur.reserve;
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
    this.hud.setScope(1.0, w.category);
    const sniperFrac = w.category === 'sniper' ? Math.max(0, 1 - this.local.boltCooldown / 1.5) : 1;
    this.hud.updateVitals(this.local, sniperFrac, this.local.activeSlot, this.local.smashCd);
  }

  resetScope() {
    this.local.scopeIdx = 0;
    this.camera.fov = 75;
    this.camera.updateProjectionMatrix();
    this.hud?.setScope(1.0, 'rifle');
  }

  switchSlot(slot) {
    const p = this.local;
    if (!p) { this.pendingSlot = slot; return false; }
    if (slot === 1 && !p.primaryId) return false;
    if (slot === 2 && !p.sidearmId) return false;
    if (slot !== 1 && slot !== 2 && slot !== 3) return false;

    this.pendingSlot = null;
    if (!p.slotAmmo) p.slotAmmo = {};
    // Preserve current slot ammo instead of refilling on swap
    p.slotAmmo[p.activeSlot] = { mag: p.mag, reserve: p.reserve };

    // Never block weapon switch while moving, firing, or reloading
    p.activeSlot = slot;
    p.reloadingT = 0;
    const w = this.getActiveWeapon(p);
    p.fireCd = w.equipTime || 0;
    this.burstLeft = 0;
    this.queuedReload = false;

    if (!p.slotAmmo[slot]) {
      p.slotAmmo[slot] = { mag: w.magSize, reserve: w.reserve };
    }
    p.currentWeapon = w;
    p.mag = p.slotAmmo[slot].mag;
    p.reserve = p.slotAmmo[slot].reserve;

    this.syncWeaponVisual();
    audio.playSwitch();
    return true;
  }

  handleRightAction() {
    const w = this.getActiveWeapon(this.local);
    if (w && w.slot === 2) {
      this.trySmash(true);
    } else {
      this.toggleScope();
    }
  }

  toggleScope() {
    const w = this.getActiveWeapon(this.local);
    const zooms = w.scopeZooms || [1.0];
    if (zooms.length <= 1) return;
    this.local.scopeIdx = (this.local.scopeIdx + 1) % zooms.length;
    const z = zooms[this.local.scopeIdx];
    this.camera.fov = Math.round(75 / z);
    this.camera.updateProjectionMatrix();
    this.hud.setScope(z, w.category);
    audio.playClick(1.15);
  }

  trySmash(allowBuffer = false) {
    const p = this.local;
    const w = this.getActiveWeapon(p);
    if (!p.alive || !w || w.slot !== 2) return false;
    const freezeInSpawn = this.config.mode === 'arena_strike' && this.roundState.phase === 'buy';
    if (freezeInSpawn) return false;
    if (p.smashCd > 0) return false;
    if (p.reloadingT > 0) {
      if (allowBuffer) this.queuedRightAction = true;
      return false;
    }
    this.queuedRightAction = false;
    if (p.mag <= 0) {
      p.fireCd = 0.25;
      audio.playDryClick();
      return false;
    }

    const count = Math.min(5, p.mag);
    const wCfg = getWeaponConfig(this.save, w.id);
    p.smashCd = 1.2;
    p.fireCd = 0.28;
    this.burstLeft = 0;

    this.fpRig.triggerFire(false);
    audio.playShot(w.id, 0, 0, false);
    vibratePulse(26, this.save.settings.haptics);

    for (let i = 0; i < count; i++) {
      this.executeShot(w, wCfg, { extraSpread: 6.5, silent: true, noRecoil: i > 0 });
    }
    if (p.slotAmmo) p.slotAmmo[p.activeSlot] = { mag: p.mag, reserve: p.reserve };
    return true;
  }

  tryJump(allowBuffer = false) {
    if (!this.local.alive) return false;
    if (!this.local.grounded || this.local.jumpCd > 0) {
      if (allowBuffer) this.queuedJumpT = 0.14;
      return false;
    }
    this.queuedJumpT = 0;
    const rules = getMovementRules(this.config.ruleset);
    this.local.vy = rules.jumpVel;
    this.local.grounded = false;
    this.local.jumpCd = rules.jumpCooldown;
    audio.playFootstep(0, 0, false);
    return true;
  }

  startManualReload(allowBuffer = false) {
    const w = this.getActiveWeapon(this.local);
    if (!this.local.alive || w.fireMode === 'melee') return false;
    if (this.local.mag >= w.magSize || this.local.reserve <= 0) return false;
    if (this.local.reloadingT > 0) {
      if (allowBuffer) this.queuedReload = true;
      return false;
    }
    this.queuedReload = false;
    this.burstLeft = 0;
    this.local.reloadingT = w.reloadTime;
    this.fpRig.triggerReload(w.reloadTime);
    audio.playReload(w.id);
    return true;
  }

  attachKeyboard() {
    this.keyHandler = (e) => {
      if (!this.running || e.repeat) return;
      if (e.key === '1') this.switchSlot(1);
      else if (e.key === '2') this.switchSlot(2);
      else if (e.key === '3') this.switchSlot(3);
      else if (e.key === 'r' || e.key === 'R') this.startManualReload(true);
      else if (e.key === ' ') { e.preventDefault(); this.tryJump(true); }
    };
    window.addEventListener('keydown', this.keyHandler);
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
    const winnerDeaths = winner === 'sun' ? (rs.roundSunDeaths || 0) : (rs.roundMoonDeaths || 0);
    const isFlawless = winnerDeaths === 0;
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
    rs.roundSunDeaths = 0;
    rs.roundMoonDeaths = 0;
    const halfRound = Math.ceil(rs.maxRounds / 2) + 1;
    const swapSides = rs.round === halfRound;

    const wonLocalRound = this.local && this.local.team === winner;
    this.actors.forEach((a, idx) => {
      if (swapSides) a.team = a.team === 'sun' ? 'moon' : 'sun';
      a.roundKills = 0;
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
    this.hud.pushPersonalKillFeed(wonLocalRound ? t('round_win', this.lang) : t('round_loss', this.lang));
    if (isFlawless && wonLocalRound) {
      this.hud.showKillBanner([t('banner_flawless', this.lang)]);
    }
    this.broadcastRoundState();
  }

  broadcastRoundState() {
    if (this.config.online && this.net?.isHost?.()) {
      this.net.send({ type: 'round', rs: this.roundState });
    }
  }

  updateLocalPlayer(dt, nowMs) {
    const p = this.local;
    if (this.pendingSlot !== null) this.switchSlot(this.pendingSlot);
    let w = this.getActiveWeapon(p);
    const rules = getMovementRules(this.config.ruleset);
    let wCfg = getWeaponConfig(this.save, w.id);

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
    if (p.smashCd > 0) p.smashCd = Math.max(0, p.smashCd - dt);
    if (p.landRecoverT > 0) p.landRecoverT = Math.max(0, p.landRecoverT - dt);
    if (p.stopRecoverT > 0) p.stopRecoverT = Math.max(0, p.stopRecoverT - dt);
    if (this.queuedJumpT > 0) {
      this.queuedJumpT = Math.max(0, this.queuedJumpT - dt);
      if (p.grounded && p.jumpCd <= 0) this.tryJump(false);
    }

    if (p.reloadingT > 0) {
      p.reloadingT -= dt;
      if (p.reloadingT <= 0) {
        p.reloadingT = 0;
        const need = w.magSize - p.mag;
        const take = Math.min(need, p.reserve);
        p.mag += take;
        p.reserve -= take;
        if (p.slotAmmo) p.slotAmmo[p.activeSlot] = { mag: p.mag, reserve: p.reserve };
        if (this.queuedRightAction && w.slot === 2) this.trySmash(false);
        this.queuedRightAction = false;
      }
    } else if (this.queuedReload) {
      this.startManualReload(false);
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
      this.fpRig.triggerLand();
      audio.playFootstep(0, 0, false);
      if (this.queuedJumpT > 0 && p.jumpCd <= 0) this.tryJump(false);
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

    this.fpRig.update(dt, curSpd, zoom > 1.05, p.grounded, p.vy, look.dx, look.dy);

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
    if (w.category === 'sniper' && p.boltCooldown > 0) return;

    if (w.fireMode !== 'melee' && p.mag <= 0) {
      p.fireCd = 0.25;
      audio.playDryClick();
      return;
    }

    p.fireCd = w.category === 'sniper' ? 1.5 : w.fireInterval;
    if (w.category === 'sniper') p.boltCooldown = 1.5;
    this.executeShot(w, wCfg);

    if (w.fireMode === 'burst3' && p.mag > 0) {
      this.burstLeft = 2;
      this.burstTimer = 0.065;
    }
  }

  executeShot(w, wCfg, opts = {}) {
    const p = this.local;
    if (w.fireMode !== 'melee') {
      if (p.mag <= 0) return;
      p.mag--;
      if (p.slotAmmo) p.slotAmmo[p.activeSlot] = { mag: p.mag, reserve: p.reserve };
    }

    if (!opts.silent) {
      this.fpRig.triggerFire(w.fireMode === 'bolt' || w.fireMode === 'pump');
      if (w.fireMode === 'melee') this.fpRig.triggerSlash();
      audio.playShot(w.id, 0, 0, false);
      vibratePulse(18, this.save.settings.haptics);
    }

    const pellets = w.pellets || 1;
    const spreadDeg = computeSpreadDegrees(w, p, this.config.ruleset) + (opts.extraSpread || 0);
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

    if (!opts.noRecoil) {
      p.sprayCount++;
      p.pitch = Math.min(1.45, p.pitch + (w.recoil?.pitch || 1) * 0.008);
      p.yaw += (Math.random() - 0.5) * (w.recoil?.yaw || 0.4) * 0.01;
    }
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
    const nextRoundKills = (killer.roundKills || 0) + 1;
    if (this.config.mode === 'arena_strike' && nextRoundKills >= 5) {
      tags.unshift(t('banner_ace', this.lang));
    } else if (this.multiKill.count >= 5) {
      tags.unshift(t('banner_ace', this.lang));
    }
    return tags;
  }

  onActorKilled(killer, victim, tags = []) {
    victim.deaths++;
    victim.streak = 0;
    victim.bonusHp = 0;
    victim.bonusTimer = 0;
    if (this.config.mode === 'sniper_shooter') victim.respawnT = 3.0;
    if (this.config.mode === 'arena_strike' && this.roundState) {
      if (victim.team === 'sun') this.roundState.roundSunDeaths = (this.roundState.roundSunDeaths || 0) + 1;
      else if (victim.team === 'moon') this.roundState.roundMoonDeaths = (this.roundState.roundMoonDeaths || 0) + 1;
    }

    if (killer) {
      killer.kills++;
      killer.roundKills = (killer.roundKills || 0) + 1;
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
      audio.playWeaponKill(killer.currentWeapon?.id, tags.includes('HEADSHOT'));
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
        }, (bot, w, dir, fireOpts = {}) => {
          const dist = Math.hypot(bot.x - this.local.x, bot.z - this.local.z);
          audio.playShot(w.id, dist, 0, !hasLineOfSight(this.local.x, this.local.y + 1.5, this.local.z, bot.x, bot.y + 1.5, bot.z, this.world));
          const res = fireHitscanRay({ x: bot.x, y: bot.y + 1.5, z: bot.z }, dir, bot, this.actors, this.world, w, this.config.ruleset, this.config.mode, this.config.oneShot);
          this.fx.spawnTracer(bot.x, bot.y + 1.4, bot.z, res.endPos.x, res.endPos.y, res.endPos.z, '#fb923c');
          if (res.hitActor) {
            let zone = res.zone;
            let rawDmg = res.dmg;
            if (zone === 'head' && fireOpts.allowHeadshot === false) {
              zone = 'body';
              rawDmg = computeShotDamage(w, 'body', res.dist, res.passedThin, this.config.ruleset, this.config.mode, this.config.oneShot);
            }
            const dmg = this.config.oneShot ? rawDmg : Math.max(1, Math.round(rawDmg * (fireOpts.damageMult ?? 1.0)));
            if (this.config.online && !res.hitActor.isLocal && !res.hitActor.isBot) {
              this.net.send({ type: 'hit', to: res.hitActor.id, fromBot: bot.id, dmg, zone, wId: w.id, dist: Math.round(res.dist), thin: res.passedThin });
            } else {
              const out = applyDamageToTarget(res.hitActor, dmg, zone, this.config.mode, this.config.ruleset, this.config.oneShot);
              if (res.hitActor.isLocal) this.hud.showDamageFlash();
              if (out.killed) {
                this.onActorKilled(bot, res.hitActor, zone === 'head' ? ['HEADSHOT'] : []);
                if (this.config.online) this.net.send({ type: 'kill', killerId: bot.id, victimId: res.hitActor.id, zone });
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
    const w = this.getActiveWeapon(p);
    const sniperFrac = w && w.category === 'sniper' ? Math.max(0, 1 - p.boltCooldown / 1.5) : 1;
    this.hud.updateVitals(p, sniperFrac, p.activeSlot, p.smashCd);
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
    if (this.keyHandler) window.removeEventListener('keydown', this.keyHandler);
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
      const equipTxt = w.equipTime ? `${w.equipTime}s` : '0.2s';
      const zoomTxt = (w.scopeZooms && w.scopeZooms.length > 1) ? `${w.scopeZooms[1]}x${w.scopeZooms[2] ? ' / ' + w.scopeZooms[2] + 'x' : ''}` : '—';
      tabHost.innerHTML = `
        <div class="panel" style="margin-bottom:8px;">
          <div style="font-weight:800;color:#f8fafc;margin-bottom:4px;">${w.id === 'arenful' ? 'Matte Black + Orange Trim' : 'Matte Black'}</div>
          <div style="font-size:12px;color:var(--muted);">${t('skin_default_only', lang)}</div>
        </div>
        <div class="grid-2" style="font-size:12px;">
          <div class="setting-row"><span>Price</span><strong>$${w.price}</strong></div>
          <div class="setting-row"><span>Fire Mode</span><strong>${w.fireMode.toUpperCase()}</strong></div>
          <div class="setting-row"><span>Damage (H/B/L)</span><strong>${w.damage.head} / ${w.damage.body} / ${w.damage.leg}</strong></div>
          <div class="setting-row"><span>Ammo</span><strong>${w.magSize} / ${w.reserve}</strong></div>
          <div class="setting-row"><span>Fire / Reload</span><strong>${w.fireInterval}s / ${w.reloadTime}s</strong></div>
          <div class="setting-row"><span>Equip / Scope</span><strong>${equipTxt} / ${zoomTxt}</strong></div>
        </div>
      `;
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
// Play flow: Single Player / Multiplayer -> Party (max 5), Find Server, Create Server, Join by Code, Match Lobby, Countdown, Results.

function buildShareUrl(param, code) {
  try {
    const u = new URL(window.location.href);
    u.search = `?${param}=${encodeURIComponent(code)}`;
    return u.toString();
  } catch (_) {
    return code;
  }
}

function copyTextFallback(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => false);
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    return Promise.resolve(true);
  } catch (_) {
    return Promise.resolve(false);
  }
}

function escHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderCodeActionsHtml(code, labelText, lang) {
  return `
    <div class="code-box">
      <div style="font-size:11px;color:var(--muted);">${escHtml(labelText)}</div>
      <div class="code-value">${escHtml(code)}</div>
      <div class="code-actions">
        <button id="btn-copy-code" class="btn">${t('copy_code', lang)}</button>
        <button id="btn-share-code" class="btn btn-primary">${t('share_code', lang)}</button>
      </div>
    </div>
  `;
}

function wireCodeButtons(code, param, lang) {
  const copyBtn = document.getElementById('btn-copy-code');
  const shareBtn = document.getElementById('btn-share-code');
  const shareUrl = buildShareUrl(param, code);
  if (copyBtn) {
    copyBtn.onclick = async () => {
      audio.playClick(1.1);
      await copyTextFallback(code);
      copyBtn.textContent = t('copied_code', lang);
      setTimeout(() => { if (copyBtn) copyBtn.textContent = t('copy_code', lang); }, 1500);
    };
  }
  if (shareBtn) {
    shareBtn.onclick = async () => {
      audio.playClick(1.15);
      if (navigator.share) {
        try {
          await navigator.share({ title: 'Arena Strike', text: `Arena Strike (${code})`, url: shareUrl });
          return;
        } catch (_) {}
      }
      await copyTextFallback(shareUrl);
      shareBtn.textContent = t('copied_code', lang);
      setTimeout(() => { if (shareBtn) shareBtn.textContent = t('share_code', lang); }, 1500);
    };
  }
}

function showPlayMenu(onBack, initialInvite = null) {
  const screen = document.getElementById('screen-sub');
  const save = loadSave();
  const lang = save.language;
  const maps = getMapList();

  let state = {
    mode: 'arena_strike',
    network: initialInvite ? 'multi' : 'single',
    difficulty: 'normal',
    botCount: 9,
    mapId: 'yard',
    queueType: 'unranked',
    oneShot: false
  };

  const net = new PeerNetAdapter();
  let unsubParty = null;

  const showErrorCard = (msg, retryFn, fallbackOpts = null) => {
    screen.classList.remove('hidden');
    screen.innerHTML = `
      <div class="card-panel" style="margin:auto;text-align:center;">
        <h3 style="margin-top:0;color:#f87171">${msg}</h3>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:16px;">
          <button id="err-back" class="btn">${t('back', lang)}</button>
          ${retryFn ? `<button id="err-retry" class="btn btn-primary">${t('retry', lang)}</button>` : ''}
          <button id="err-bots" class="btn">${t('practice_bots', lang)}</button>
        </div>
      </div>
    `;
    document.getElementById('err-back').onclick = () => {
      if (partyMgr.isActive()) openPartyView();
      else renderSetup();
    };
    if (document.getElementById('err-retry')) {
      document.getElementById('err-retry').onclick = retryFn;
    }
    document.getElementById('err-bots').onclick = () => {
      const o = fallbackOpts || { mode: state.mode, ruleset: loadSave().ruleset || 'normal', oneShot: state.oneShot };
      launchMatch({ ...o, mapId: state.mapId || 'yard', seed: 1337, online: false, ranked: false, difficulty: 'normal', botCount: 9 });
    };
  };

  const launchMatch = (matchCfg) => {
    screen.classList.add('hidden');
    const engine = new MatchEngine(matchCfg, matchCfg.online ? net : null, (result) => {
      net.leave();
      if (result && result.finished) showResults(result, () => launchMatch(matchCfg));
      else if (partyMgr.isActive()) openPartyView();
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
          <button id="res-menu" class="btn">${partyMgr.isActive() ? t('party_lobby', lang) : t('main_menu', lang)}</button>
          <button id="res-again" class="btn btn-primary">${t('play_again', lang)}</button>
        </div>
      </div>
    `;
    document.getElementById('res-menu').onclick = () => {
      if (partyMgr.isActive()) openPartyView();
      else {
        if (unsubParty) { unsubParty(); unsubParty = null; }
        screen.classList.add('hidden');
        onBack();
      }
    };
    document.getElementById('res-again').onclick = () => {
      if (partyMgr.isActive()) openPartyView();
      else onPlayAgain();
    };
  };

  const attachPartyListener = () => {
    if (unsubParty) unsubParty();
    unsubParty = partyMgr.onUpdate((evt) => {
      if (evt.type === 'party_go' && evt.payload) {
        const pg = evt.payload;
        if (pg.action === 'room' && pg.roomCode) {
          startMatchmaking('join_room', pg.roomCode, pg.queueOpts, partyMgr.code, true);
        } else if (pg.action === 'host' && pg.hostPeerId) {
          startMatchmaking('join_host', pg.hostPeerId, pg.queueOpts, pg.partyId || partyMgr.code, false);
        }
      } else if (evt.type === 'party_disbanded') {
        showErrorCard(t('party_disbanded', lang), null);
      } else if (evt.type === 'party_roster' && document.getElementById('party-members-list')) {
        renderPartyMembersList(evt.members);
      }
    });
  };

  const renderPartyMembersList = (members) => {
    const host = document.getElementById('party-members-list');
    const cnt = document.getElementById('party-count-badge');
    if (cnt) cnt.textContent = `${members.length} / 5`;
    if (!host) return;
    host.innerHTML = members.map((m) => `
      <div class="party-member">
        <span><strong>${escHtml(m.name)}</strong></span>
        <span style="font-size:11px;color:${m.isLeader ? '#facc15' : '#94a3b8'};">${m.isLeader ? '★ ' + t('party_leader', lang) : ''}</span>
      </div>
    `).join('');
  };

  const openPartyView = async (createIfMissing = false) => {
    attachPartyListener();
    if (createIfMissing && !partyMgr.isActive()) {
      screen.innerHTML = `<div class="card-panel" style="margin:auto;text-align:center;"><h3>${t('party_lobby', lang)}</h3><p>${t('joining_label', lang)}</p></div>`;
      try {
        const fresh = loadSave();
        await partyMgr.createParty({ name: fresh.nickname || 'Player', look: fresh.character });
      } catch (_) {
        showErrorCard(t('online_unavail', lang), () => openPartyView(true));
        return;
      }
    }

    const activeRuleset = state.queueType === 'ranked' ? 'pro' : (loadSave().ruleset || 'normal');
    screen.classList.remove('hidden');
    screen.innerHTML = `
      <header class="sub-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <button id="pt-back" class="btn">${t('back', lang)}</button>
          <h2 style="margin:0">${t('party_lobby', lang)}</h2>
        </div>
        <span id="party-count-badge" class="btn btn-primary">${partyMgr.members.length} / 5</span>
      </header>
      <div class="sub-body">
        <div class="sub-scroll">
          ${renderCodeActionsHtml(partyMgr.code, t('party_code_label', lang), lang)}
          <div style="font-weight:800;font-size:13px;">${t('party_members', lang)}</div>
          <div id="party-members-list" class="party-list"></div>
          <button id="pt-leave" class="btn btn-pro active" style="margin-top:auto;">${t('party_leave', lang)}</button>
        </div>
        <div class="sub-scroll">
          <div class="grid-2">
            <button id="pt-m-arena" class="btn ${state.mode==='arena_strike'?'btn-primary':''}">${t('mode_arena', lang)}</button>
            <button id="pt-m-sniper" class="btn ${state.mode==='sniper_shooter'?'btn-primary':''}">${t('mode_sniper', lang)}</button>
          </div>
          <div class="setting-row"><span>${t('map_label', lang)}</span>
            <select id="pt-map" class="select-field" style="width:auto;">
              ${maps.map((m) => `<option value="${m.id}" ${state.mapId===m.id?'selected':''}>${t(m.nameKey, lang)}</option>`).join('')}
            </select>
          </div>
          <div class="setting-row"><span>${t('oneshot_toggle', lang)}</span><input id="pt-one" type="checkbox" ${state.oneShot?'checked':''}></div>
          ${partyMgr.isLeader ? `
            <button id="pt-priv" class="btn btn-primary">${t('party_private', lang)}</button>
            <button id="pt-pub" class="btn">${t('party_public', lang)}</button>
          ` : `
            <p style="color:var(--muted);font-size:13px;margin:auto 0;">${t('party_wait_leader', lang)}</p>
          `}
        </div>
      </div>
    `;

    renderPartyMembersList(partyMgr.members);
    wireCodeButtons(partyMgr.code, 'party', lang);

    document.getElementById('pt-back').onclick = () => renderSetup();
    document.getElementById('pt-leave').onclick = () => {
      partyMgr.leaveParty();
      renderSetup();
    };
    document.getElementById('pt-m-arena').onclick = () => { state.mode = 'arena_strike'; openPartyView(); };
    document.getElementById('pt-m-sniper').onclick = () => { state.mode = 'sniper_shooter'; openPartyView(); };
    document.getElementById('pt-map').onchange = (e) => { state.mapId = e.target.value; };
    document.getElementById('pt-one').onchange = (e) => { state.oneShot = e.target.checked; };

    const privBtn = document.getElementById('pt-priv');
    if (privBtn) {
      privBtn.onclick = () => {
        const qOpts = { mode: state.mode, mapId: state.mapId, ranked: false, shortGame: false, ruleset: activeRuleset, oneShot: state.oneShot, isPublic: false, maxPlayers: 10, name: `${loadSave().nickname || 'Party'}'s Party` };
        startMatchmaking('party_private', '', qOpts, partyMgr.code, true);
      };
    }
    const pubBtn = document.getElementById('pt-pub');
    if (pubBtn) {
      pubBtn.onclick = () => {
        const qOpts = { mode: state.mode, ranked: state.queueType === 'ranked', shortGame: state.queueType === 'short', ruleset: activeRuleset, oneShot: state.oneShot };
        startMatchmaking('party_public', '', qOpts, partyMgr.code, false);
      };
    }
  };

  const openFindServerView = async () => {
    screen.classList.remove('hidden');
    screen.innerHTML = `
      <header class="sub-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <button id="fs-back" class="btn">${t('back', lang)}</button>
          <h2 style="margin:0">${t('server_browser_title', lang)}</h2>
        </div>
        <button id="fs-refresh" class="btn btn-primary">${t('refresh', lang)}</button>
      </header>
      <div class="sub-scroll" style="flex:1;margin-top:10px;" id="fs-list">
        <p style="color:var(--muted)">${t('searching_servers', lang)}</p>
      </div>
    `;
    document.getElementById('fs-back').onclick = renderSetup;
    document.getElementById('fs-refresh').onclick = openFindServerView;

    const listEl = document.getElementById('fs-list');
    try {
      const rooms = await peerDirectory.fetchPublicRooms();
      if (!document.getElementById('fs-list')) return;
      if (!rooms || rooms.length === 0) {
        listEl.innerHTML = `
          <div style="text-align:center;margin:auto;">
            <p style="color:var(--muted)">${t('no_servers_found', lang)}</p>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <button id="fs-create" class="btn btn-primary">${t('create_server', lang)}</button>
              <button id="fs-bots" class="btn">${t('practice_bots', lang)}</button>
            </div>
          </div>
        `;
        document.getElementById('fs-create').onclick = openCreateServerView;
        document.getElementById('fs-bots').onclick = () => launchMatch({ mode: state.mode, ruleset: loadSave().ruleset || 'normal', mapId: state.mapId, seed: 1337, online: false, ranked: false, oneShot: state.oneShot, difficulty: 'normal', botCount: 9 });
        return;
      }

      listEl.innerHTML = rooms.map((r, i) => `
        <button data-ridx="${i}" class="server-row">
          <div>
            <strong>${escHtml(r.name)}</strong>
            <div style="font-size:12px;color:var(--muted)">
              ${r.mode === 'sniper_shooter' ? t('mode_sniper', lang) : t('mode_arena', lang)} • ${t('map_' + (r.mapId || 'yard'), lang)} • ${(r.ruleset || 'normal').toUpperCase()}
            </div>
          </div>
          <span class="btn btn-primary" style="min-height:40px;pointer-events:none;">${r.playerCount} / ${r.maxPlayers}</span>
        </button>
      `).join('');

      listEl.querySelectorAll('[data-ridx]').forEach((btn) => {
        btn.onclick = () => {
          const r = rooms[Number(btn.getAttribute('data-ridx'))];
          if (!r) return;
          startMatchmaking('join_host', r.hostPeerId, r, partyMgr.isActive() ? partyMgr.code : null, true, r.code);
        };
      });
    } catch (_) {
      if (!document.getElementById('fs-list')) return;
      showErrorCard(t('online_unavail', lang), openFindServerView);
    }
  };

  const openCreateServerView = () => {
    const fresh = loadSave();
    const srv = {
      name: `${fresh.nickname || 'Player'} Room`,
      mode: state.mode,
      mapId: state.mapId,
      isPublic: true,
      maxPlayers: 10,
      oneShot: state.oneShot
    };

    const drawForm = () => {
      screen.classList.remove('hidden');
      screen.innerHTML = `
        <header class="sub-topbar">
          <div style="display:flex;align-items:center;gap:10px;">
            <button id="cs-back" class="btn">${t('back', lang)}</button>
            <h2 style="margin:0">${t('create_server', lang)}</h2>
          </div>
        </header>
        <div class="sub-body">
          <div class="sub-scroll">
            <div class="setting-row"><span>${t('server_name', lang)}</span>
              <input id="cs-name" class="input-field" maxlength="20" value="${escHtml(srv.name)}" style="width:60%;">
            </div>
            <div class="setting-row"><span>${t('play_title', lang)}</span>
              <select id="cs-mode" class="select-field" style="width:auto;">
                <option value="arena_strike" ${srv.mode==='arena_strike'?'selected':''}>${t('mode_arena', lang)}</option>
                <option value="sniper_shooter" ${srv.mode==='sniper_shooter'?'selected':''}>${t('mode_sniper', lang)}</option>
              </select>
            </div>
            <div class="setting-row"><span>${t('map_label', lang)}</span>
              <select id="cs-map" class="select-field" style="width:auto;">
                ${maps.map((m) => `<option value="${m.id}" ${srv.mapId===m.id?'selected':''}>${t(m.nameKey, lang)}</option>`).join('')}
              </select>
            </div>
            <div class="setting-row"><span>${t('visibility_label', lang)}</span>
              <div style="display:flex;gap:6px;">
                <button id="cs-pub" class="btn ${srv.isPublic?'btn-primary':''}">${t('vis_public', lang)}</button>
                <button id="cs-priv" class="btn ${!srv.isPublic?'btn-primary':''}">${t('vis_private', lang)}</button>
              </div>
            </div>
            <div class="setting-row"><span>${t('max_players', lang)} (<span id="cs-max-lbl">${srv.maxPlayers}</span>)</span>
              <input id="cs-max" type="range" min="2" max="10" value="${srv.maxPlayers}">
            </div>
            <div class="setting-row"><span>${t('oneshot_toggle', lang)}</span>
              <input id="cs-one" type="checkbox" ${srv.oneShot?'checked':''}>
            </div>
          </div>
          <div class="sub-scroll">
            <h3 style="margin:0">${escHtml(srv.name)}</h3>
            <p style="color:var(--muted);font-size:13px;">${srv.isPublic ? t('vis_public', lang) : t('vis_private', lang)} • ${t('map_' + srv.mapId, lang)} • ${srv.maxPlayers} ${t('players_label', lang)}</p>
            <button id="cs-go" class="btn btn-primary" style="margin-top:auto;">${t('create_btn', lang)}</button>
          </div>
        </div>
      `;

      document.getElementById('cs-back').onclick = renderSetup;
      document.getElementById('cs-name').oninput = (e) => { srv.name = e.target.value; };
      document.getElementById('cs-mode').onchange = (e) => { srv.mode = e.target.value; drawForm(); };
      document.getElementById('cs-map').onchange = (e) => { srv.mapId = e.target.value; drawForm(); };
      document.getElementById('cs-pub').onclick = () => { srv.isPublic = true; drawForm(); };
      document.getElementById('cs-priv').onclick = () => { srv.isPublic = false; drawForm(); };
      document.getElementById('cs-max').oninput = (e) => {
        srv.maxPlayers = Number(e.target.value);
        document.getElementById('cs-max-lbl').textContent = String(srv.maxPlayers);
      };
      document.getElementById('cs-one').onchange = (e) => { srv.oneShot = e.target.checked; };
      document.getElementById('cs-go').onclick = () => {
        const activeRuleset = loadSave().ruleset || 'normal';
        startMatchmaking('create_server', '', {
          ...srv,
          ruleset: activeRuleset,
          ranked: false,
          shortGame: false,
          partyId: partyMgr.isActive() ? partyMgr.code : null
        }, partyMgr.isActive() ? partyMgr.code : null, true);
      };
    };

    drawForm();
  };

  const joinByCodeFlow = async (rawCode, hintKind = null) => {
    const clean = String(rawCode || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!clean) {
      showErrorCard(t('room_not_found', lang), null);
      return;
    }

    screen.classList.remove('hidden');
    screen.innerHTML = `<div class="card-panel" style="margin:auto;text-align:center;"><h3>${t('lobby_title', lang)}</h3><p>${t('joining_label', lang)} (${escHtml(clean)})</p><button id="jc-cancel" class="btn">${t('cancel', lang)}</button></div>`;
    let cancelled = false;
    document.getElementById('jc-cancel').onclick = () => { cancelled = true; net.leave(); renderSetup(); };

    const freshSave = loadSave();
    const profile = { name: freshSave.nickname || 'Player', look: freshSave.character };

    if (hintKind === 'party') {
      try {
        await partyMgr.joinParty(clean, profile);
        if (!cancelled) openPartyView(false);
      } catch (err) {
        if (cancelled) return;
        const key = err && err.message === 'party_full' ? 'party_full' : 'room_not_found';
        showErrorCard(t(key, lang), () => joinByCodeFlow(clean, 'party'));
      }
      return;
    }

    // Try room first, and if unreachable (and not explicitly 'room' hint), try party code!
    try {
      await net.connect(profile);
      await startMatchmaking('join_room', clean, { mode: state.mode, ruleset: freshSave.ruleset || 'normal', oneShot: state.oneShot }, null, true, '', true);
    } catch (roomErr) {
      if (cancelled) return;
      if (roomErr && roomErr.message === 'room_full') {
        showErrorCard(t('room_full', lang), () => joinByCodeFlow(clean, hintKind));
        return;
      }
      if (hintKind !== 'room') {
        try {
          await partyMgr.joinParty(clean, profile);
          if (!cancelled) openPartyView(false);
          return;
        } catch (partyErr) {
          if (cancelled) return;
          if (partyErr && partyErr.message === 'party_full') {
            showErrorCard(t('party_full', lang), () => joinByCodeFlow(clean, 'party'));
            return;
          }
        }
      }
      showErrorCard(t('room_not_found', lang), () => joinByCodeFlow(clean, hintKind));
    }
  };

  const renderSetup = () => {
    attachPartyListener();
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
            <button id="m-arena" class="ruleset-card ${state.mode === 'arena_strike' ? 'pro' : ''}" style="min-height:92px;">
              <strong>${t('mode_arena', lang)}</strong>
              <span style="font-size:11px;color:var(--muted)">${t('mode_arena_desc', lang)}</span>
            </button>
            <button id="m-sniper" class="ruleset-card ${state.mode === 'sniper_shooter' ? 'normal' : ''}" style="min-height:92px;">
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
            ${['easy','normal','hard'].map((d) => `<option value="${d}" ${(state.difficulty===d || (d==='hard' && state.difficulty==='expert'))?'selected':''}>${t('diff_' + d, lang)}</option>`).join('')}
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
        <button id="mp-party" class="btn ${partyMgr.isActive() ? 'btn-primary' : ''}">
          ${partyMgr.isActive() ? `${t('open_party', lang)} (${partyMgr.members.length}/5)` : t('create_party', lang)}
        </button>
      `;
      actHost.innerHTML = `
        <button id="mp-solo" class="btn btn-primary">${t('solo_queue', lang)}</button>
        <div class="grid-2">
          <button id="mp-find-srv" class="btn">${t('find_server', lang)}</button>
          <button id="mp-create-srv" class="btn">${t('create_server', lang)}</button>
        </div>
        <div style="display:flex;gap:6px;margin-top:auto;">
          <input id="mp-code" class="input-field" maxlength="8" placeholder="${t('enter_code', lang)}" style="margin:0;text-transform:uppercase;">
          <button id="mp-join" class="btn">${t('join_room', lang)}</button>
        </div>
      `;
      optHost.querySelectorAll('[data-q]').forEach((b) => {
        b.onclick = () => { state.queueType = b.getAttribute('data-q'); renderSetup(); };
      });
      document.getElementById('mp-one').onchange = (e) => { state.oneShot = e.target.checked; };
      document.getElementById('mp-party').onclick = () => openPartyView(!partyMgr.isActive());
      document.getElementById('mp-solo').onclick = () => startMatchmaking('queue');
      document.getElementById('mp-find-srv').onclick = openFindServerView;
      document.getElementById('mp-create-srv').onclick = openCreateServerView;
      document.getElementById('mp-join').onclick = () => joinByCodeFlow(document.getElementById('mp-code').value);
    }

    document.getElementById('pl-back').onclick = () => {
      audio.playClick(0.95);
      if (unsubParty) { unsubParty(); unsubParty = null; }
      screen.classList.add('hidden');
      onBack();
    };
    document.getElementById('m-arena').onclick = () => { state.mode = 'arena_strike'; renderSetup(); };
    document.getElementById('m-sniper').onclick = () => { state.mode = 'sniper_shooter'; if (state.queueType === 'short') state.queueType = 'unranked'; renderSetup(); };
    document.getElementById('n-single').onclick = () => { state.network = 'single'; renderSetup(); };
    document.getElementById('n-multi').onclick = () => { state.network = 'multi'; renderSetup(); };
  };

  const startMatchmaking = async (kind, targetOrCode = '', customOpts = null, partyId = null, manualStart = false, displayCode = '', rethrowOnFail = false) => {
    const freshSave = loadSave();
    const activeRuleset = customOpts?.ruleset || (state.queueType === 'ranked' ? 'pro' : (freshSave.ruleset || 'normal'));
    const qOpts = customOpts ? {
      ...customOpts,
      ruleset: activeRuleset
    } : {
      mode: state.mode,
      ranked: state.queueType === 'ranked',
      shortGame: state.queueType === 'short',
      ruleset: activeRuleset,
      oneShot: state.oneShot
    };

    const showWaitScreen = (html) => {
      screen.classList.remove('hidden');
      screen.innerHTML = `<div class="card-panel" style="margin:auto;text-align:center;">${html}</div>`;
    };

    showWaitScreen(`<h3>${t('lobby_title', lang)} (${activeRuleset.toUpperCase()})</h3><p>${t('joining_label', lang)}</p><button id="w-cancel" class="btn">${t('cancel', lang)}</button>`);
    document.getElementById('w-cancel').onclick = () => { net.leave(); renderSetup(); };

    try {
      await net.connect({ name: freshSave.nickname || 'Player', look: freshSave.character });
      let res;
      if (kind === 'create_server' || kind === 'party_private') {
        res = await net.createServerRoom(qOpts);
        if (kind === 'party_private' && partyMgr.isLeader) {
          partyMgr.launchWithParty({ action: 'room', roomCode: res.code, queueOpts: res.roomConfig, partyId: partyMgr.code });
        }
      } else if (kind === 'join_room') {
        res = await net.joinPrivateRoom(targetOrCode, qOpts, partyId);
      } else if (kind === 'join_host') {
        res = await net.joinByHostPeerId(targetOrCode, qOpts, displayCode, partyId);
      } else if (kind === 'party_public') {
        res = await net.join(qOpts, { partyId: partyMgr.code, partySize: partyMgr.members.length });
        if (partyMgr.isLeader && res.hostId) {
          partyMgr.launchWithParty({ action: 'host', hostPeerId: res.hostId, queueOpts: qOpts, partyId: partyMgr.code });
        }
      } else {
        res = await net.join(qOpts);
      }

      const effCfg = { ...qOpts, ...(net.roomConfig || {}), ...(res.roomConfig || {}) };
      const maxP = effCfg.maxPlayers || 10;
      const lobbyCode = res.code || effCfg.code || '';
      let waitSec = 15;
      let startTimer = 0;

      const updateWaitUi = (players) => {
        const count = players.length;
        const codeHtml = lobbyCode ? renderCodeActionsHtml(lobbyCode, t('lobby_code_label', lang), lang) : '';
        const rosterHtml = players.map((pl) => `
          <span style="padding:3px 8px;border-radius:8px;background:rgba(30,41,59,0.9);border:1px solid var(--panel-border);font-size:12px;">
            ${escHtml(pl.name)}${effCfg.mode === 'arena_strike' ? ` (${pl.team === 'sun' ? t('team_sun', lang) : t('team_moon', lang)})` : ''}
          </span>
        `).join('');
        const msg = manualStart
          ? (net.isHost() ? t('host_wait_hint', lang) : t('waiting_players', lang))
          : (count < 2 ? t('waiting_players', lang) : `${t('starting_in', lang)} ${waitSec}s`);

        showWaitScreen(`
          <h3>${escHtml(effCfg.name || t('lobby_title', lang))} • ${(effCfg.ruleset || activeRuleset).toUpperCase()}</h3>
          <div style="font-size:22px;font-weight:800;margin:4px 0;">${count} / ${maxP}</div>
          <div style="font-size:12px;color:var(--muted);margin-bottom:6px;">${effCfg.mode === 'sniper_shooter' ? t('mode_sniper', lang) : t('mode_arena', lang)} • ${t('map_' + (effCfg.mapId || 'yard'), lang)}</div>
          ${codeHtml}
          <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:8px 0;">${rosterHtml}</div>
          <p style="color:var(--muted);font-size:13px;">${msg}</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
            <button id="w-cancel2" class="btn">${t('cancel', lang)}</button>
            <button id="w-bots" class="btn">${t('practice_bots', lang)}</button>
            ${net.isHost() ? `<button id="w-start-now" class="btn btn-primary">${t('start_match', lang)}</button>` : ''}
          </div>
        `);

        if (lobbyCode) wireCodeButtons(lobbyCode, 'room', lang);
        document.getElementById('w-cancel2').onclick = () => {
          clearInterval(startTimer);
          unsub();
          net.leave();
          if (partyMgr.isActive()) openPartyView();
          else renderSetup();
        };
        document.getElementById('w-bots').onclick = () => {
          clearInterval(startTimer);
          unsub();
          net.leave();
          launchMatch({ ...effCfg, mapId: effCfg.mapId || 'yard', seed: 1337, online: false, ranked: false, difficulty: 'normal', botCount: 9 });
        };
        const startNowBtn = document.getElementById('w-start-now');
        if (startNowBtn) {
          startNowBtn.onclick = () => {
            unsub();
            beginMatchAsHost();
          };
        }
      };

      const beginMatchAsHost = () => {
        clearInterval(startTimer);
        if (net.roomCode) peerDirectory.unregisterRoom(net.roomCode);
        const chosenMap = effCfg.mapId || maps[Math.floor(Math.random() * maps.length)].id;
        const seed = Math.floor(Math.random() * 999999);
        const roster = net.getRoster().map((p) => ({ ...p, isLocal: p.id === net.myId, isBot: false }));
        if (loadSave().settings.fillWithBots && roster.length < maxP) {
          let botIdx = 1;
          while (roster.length < maxP) {
            let team = `ffa_bot_${botIdx}`;
            if (effCfg.mode === 'arena_strike') {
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
        run3sCountdown({ ...effCfg, mapId: chosenMap, seed, online: true, players: roster });
      };

      const run3sCountdown = (cfg) => {
        clearInterval(startTimer);
        let cd = 3;
        const tickCd = () => {
          showWaitScreen(`<h2>${t('starting_in', lang)} ${cd}...</h2><p>${(cfg.ruleset || 'normal').toUpperCase()} • ${t('map_' + (cfg.mapId || 'yard'), lang)}</p>`);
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
          if (!manualStart && evt.players.length >= maxP && net.isHost()) {
            unsub();
            beginMatchAsHost();
          }
        } else if (evt.type === 'start') {
          unsub();
          const roster = evt.payload.roster.map((p) => ({ ...p, isLocal: p.id === net.myId }));
          run3sCountdown({ ...effCfg, mapId: evt.payload.mapId, seed: evt.payload.seed, online: true, players: roster });
        }
      });

      updateWaitUi(net.getRoster());
      if (!manualStart) {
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
      }
    } catch (err) {
      if (rethrowOnFail && err && (err.message === 'room_not_found' || err.message === 'room_full')) {
        throw err;
      }
      const errMsg = err && err.message === 'room_full' ? t('room_full', lang)
        : err && err.message === 'room_not_found' ? t('room_not_found', lang)
        : t('online_unavail', lang);
      showErrorCard(errMsg, () => startMatchmaking(kind, targetOrCode, customOpts, partyId, manualStart, displayCode), qOpts);
    }
  };

  if (initialInvite && initialInvite.code) {
    joinByCodeFlow(initialInvite.code, initialInvite.kind);
  } else {
    renderSetup();
  }
}

// ===== src/ui/mainMenu.js =====
// Main Menu wiring Play, Character, Weapons, Settings, Stats, Install button, and Normal/Pro toggle.

let activePreview = null;
let pwaInstallReady = false;
let pendingInvite = null;

function consumeUrlInvite() {
  try {
    const sp = new URLSearchParams(window.location.search);
    const party = sp.get('party');
    const room = sp.get('room');
    if (party) {
      window.history?.replaceState?.(null, '', window.location.pathname);
      return { kind: 'party', code: party };
    }
    if (room) {
      window.history?.replaceState?.(null, '', window.location.pathname);
      return { kind: 'room', code: room };
    }
  } catch (_) {}
  return null;
}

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

  if (pendingInvite) {
    const inv = pendingInvite;
    pendingInvite = null;
    leaveTo((onBackFn) => showPlayMenu(onBackFn, inv));
  }
}

// ===== src/main.js =====
// Arena Strike entry point (Phases 0-6).

function boot() {
  pendingInvite = consumeUrlInvite();
  const save = loadSave();
  applyLanguage(save.language);
  applyTheme(save.settings.theme, save.settings.menuBg);
  audio.attachUnlock();
  audio.setVolumes(save.settings);
  initViewport(() => loadSave().settings.hudScale);

  window.addEventListener('beforeunload', () => {
    peerDirectory.releaseIfOwned();
    partyMgr.leaveParty();
  });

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
