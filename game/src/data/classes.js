// 6 player Warden classes (18 abilities), 6 Obsidian enemy archetypes, and 4 cathedral weather modifiers.

const WARDEN_CLASSES = {
  arbalest: {
    id: 'arbalest', name: 'Prism Arbalest', short: 'Arbalest', role: 'Refraction Sniper',
    maxHp: 14, move: 4, range: 5, speed: 9, accent: '#f7c45f', glass: '#3b82cf',
    abilities: [
      { key: '1', id: 'bolt', name: 'Lead Bolt', ap: 1, dmg: 6, range: 5, hit: 85, refract: false, desc: 'Direct ranged bolt.' },
      { key: '2', id: 'prism_shot', name: 'Prism Shot', ap: 1, dmg: 6, range: 6, hit: 92, refract: true, fractureSelf: true, desc: 'Refract through ally Prism/Spire (+5 DMG, bypasses cover). Cracks shooter tile.' },
      { key: '3', id: 'recoil_step', name: 'Recoil Step', ap: 1, dmg: 4, range: 3, hit: 90, pushSelfBack: 1, desc: 'Snap shot & step away from cracked glass.' },
    ],
  },
  thurifer: {
    id: 'thurifer', name: 'Siphon Thurifer', short: 'Thurifer', role: 'Prism Relay & Ward',
    maxHp: 15, move: 4, range: 4, speed: 10, accent: '#66c7ae', glass: '#3b947e',
    abilities: [
      { key: '1', id: 'prism_stance', name: 'Prism Stance', ap: 1, dmg: 0, range: 0, hit: 100, stance: 'prism', desc: 'Raise hexagonal lens shield: allies refracting gain +5 DMG & ignore cover.' },
      { key: '2', id: 'censer_ray', name: 'Censer Ray', ap: 1, dmg: 5, range: 4, hit: 88, refract: true, fractureSelf: true, desc: 'Focused amber beam chaining through spires & allies.' },
      { key: '3', id: 'anneal', name: 'Anneal Glass', ap: 1, dmg: -5, range: 3, hit: 100, mendTile: true, desc: 'Restore 5 HP and seal cracks on ally glass tile.' },
    ],
  },
  ram: {
    id: 'ram', name: 'Belfry Ram', short: 'Belfry Ram', role: 'Shield Bulwark & Shove',
    maxHp: 22, move: 3, range: 1, speed: 6, accent: '#e8bc80', glass: '#2f72ba',
    abilities: [
      { key: '1', id: 'bell_maul', name: 'Bell Maul', ap: 1, dmg: 7, range: 1, hit: 92, desc: 'Heavy bronze strike; +3 DMG vs cracked-tile foes.' },
      { key: '2', id: 'vault_shove', name: 'Vault Shove', ap: 1, dmg: 5, range: 1, hit: 95, push: 2, desc: 'Slam enemy back 2 tiles into chasms or walls.' },
      { key: '3', id: 'came_wall', name: 'Came Bulwark', ap: 1, dmg: 0, range: 0, hit: 100, guard: true, desc: 'Brace shield: grant Half Cover (-30% hit) to nearby allies.' },
    ],
  },
  halberdier: {
    id: 'halberdier', name: 'Censer Halberdier', short: 'Halberdier', role: 'Reach Flanker',
    maxHp: 17, move: 4, range: 2, speed: 8, accent: '#f7c45f', glass: '#4888d4',
    abilities: [
      { key: '1', id: 'reach_pike', name: 'Bell Halberd', ap: 1, dmg: 7, range: 2, hit: 90, desc: '2-tile piercing sweep; +3 DMG when flanking.' },
      { key: '2', id: 'hook_drag', name: 'Hook Drag', ap: 1, dmg: 5, range: 2, hit: 90, pull: 1, desc: 'Drag enemy off high ground or onto fractured glass.' },
      { key: '3', id: 'spire_vault', name: 'Spire Vault', ap: 1, dmg: 6, range: 2, hit: 88, leap: true, desc: 'Leap up 1 elevation tier and strike from above.' },
    ],
  },
  sapper: {
    id: 'sapper', name: 'Glassblower Sapper', short: 'Sapper', role: 'Fracture & Hazard Specialist',
    maxHp: 15, move: 4, range: 3, speed: 7, accent: '#ff9b4a', glass: '#b87a1e',
    abilities: [
      { key: '1', id: 'molten_glob', name: 'Molten Glob', ap: 1, dmg: 6, range: 3, hit: 86, crackTarget: true, desc: 'Lob molten glass: deals damage and fractures target tile.' },
      { key: '2', id: 'fault_blast', name: 'Fault Blast', ap: 1, dmg: 5, range: 3, hit: 92, shatterCracked: true, desc: 'Detonate any Cracked tile within range into a lethal chasm!' },
      { key: '3', id: 'drop_spire', name: 'Plant Prism Spire', ap: 1, dmg: 0, range: 2, hit: 100, summonSpire: true, desc: 'Place a Crystal Relay Spire for new Refraction angles.' },
    ],
  },
  rosewarden: {
    id: 'rosewarden', name: 'Rose-Warden', short: 'Rose-Warden', role: 'Commander & Twin-Refract',
    maxHp: 18, move: 4, range: 4, speed: 11, accent: '#ffebb3', glass: '#58a3eb',
    abilities: [
      { key: '1', id: 'twin_lance', name: 'Rose Lance', ap: 1, dmg: 7, range: 3, hit: 92, refract: true, fractureSelf: true, desc: 'Luminous lance chaining through prisms.' },
      { key: '2', id: 'vesper_order', name: 'Vesper Order', ap: 1, dmg: 0, range: 4, hit: 100, grantAp: 1, desc: 'Grant +1 AP to an allied Warden.' },
      { key: '3', id: 'crown_burst', name: 'Crown Flare', ap: 1, dmg: 6, range: 2, hit: 95, push: 1, aoe: true, desc: 'Radial burst pushing adjacent foes back 1 tile.' },
    ],
  },
};

const OBSIDIAN_CLASSES = {
  reaver: { id: 'reaver', name: 'Shard Reaver', short: 'Reaver', maxHp: 13, move: 4, range: 1, dmg: 6, hit: 82, speed: 8, core: '#df3f50' },
  hulk: { id: 'hulk', name: 'Obsidian Hulk', short: 'Hulk', maxHp: 21, move: 3, range: 1, dmg: 8, hit: 78, speed: 5, core: '#c42b3c' },
  leadbow: { id: 'leadbow', name: 'Lead Arbalest', short: 'Leadbow', maxHp: 12, move: 3, range: 5, dmg: 6, hit: 80, speed: 7, core: '#ff5266' },
  blight: { id: 'blight', name: 'Blight Caster', short: 'Blight', maxHp: 13, move: 3, range: 4, dmg: 6, hit: 84, speed: 9, core: '#ff6e7e' },
  faultsapper: { id: 'faultsapper', name: 'Fault Sapper', short: 'Fault', maxHp: 14, move: 4, range: 3, dmg: 5, hit: 82, speed: 7, core: '#ff8a4c' },
  bellgolem: { id: 'bellgolem', name: 'Bell-Golem Boss', short: 'Bell-Golem', maxHp: 34, move: 2, range: 2, dmg: 9, hit: 85, speed: 4, core: '#ff3b52', boss: true },
};

const CATHEDRAL_WEATHERS = [
  { id: 'vesper', name: 'Vesper Calm', badge: 'VESPER CALM', effect: 'Clear sightlines · Standard Hit', hitMod: 0, refractBonus: 0 },
  { id: 'draft', name: 'Candle Draft', badge: 'CANDLE DRAFT', effect: 'Crosswind · -10% Long Shots, +1 Shove', hitMod: -10, refractBonus: 0 },
  { id: 'shatterstorm', name: 'Shatter Storm', badge: 'SHATTER STORM', effect: '+2 Prism DMG · Cracked tiles shatter faster', hitMod: 0, refractBonus: 2 },
  { id: 'eclipse', name: 'Nave Eclipse', badge: 'NAVE ECLIPSE', effect: 'Dim light · +15% Cover defense, +10% Flank', hitMod: -5, refractBonus: 1 },
];
