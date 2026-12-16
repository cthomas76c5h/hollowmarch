// Hollowmarch rules engine: pure and seeded (no DOM, no Math.random).
// The playable board (ui.js), the Lab tab and the command-line lab (lab.mjs) all call these functions,
// so a rule you test in simulation is exactly the rule you play.

// ---------------------------------------------------------------- rules (every one is an experiment knob)
import * as HW from './hwmap.js';
import * as CS from './csmap.js';
import * as AVEL from './avel-place.js';
import * as TH from './thmap.js';
import * as TB from './tbmap.js';
import * as SQ from './sqmap.js'; // the square above them
import * as CE from './cemap.js'; // the royal cellars under it
import * as KG from './kgmap.js'; // the processional way, further down
import * as SH from './shmap.js'; // the floor of the shaft, at the bottom
export const RULES = {
  wear: true, // a weapon loses a use each time it lands a blow (a tome each time it is cast); at none it breaks (docs/DESIGN_BIBLE.md, 4)
  doubleAt: 4, // strike twice when your speed beats the foe's by this much (99 = never)
  triangle: true, // sword beats axe, axe beats lance, lance beats sword
  triHit: 15, // hit bonus (and penalty) from the triangle
  triDmg: 1, // damage bonus (and penalty) from the triangle
  counter: true, // a defender strikes back when the attacker is inside its weapon range
  critMult: 3, // damage multiplier on a critical hit
  hitRoll: '2rn', // '1rn' one d100 | '2rn' average of two d100 (high odds hit more, low odds less) | 'fixed' hit iff >= 50%
  defMode: 'flat', // 'flat' damage = power - armour | 'pct' damage = power * 20 / (20 + armour)
  minDmg: 0, // the least a landed hit deals
  bowMelee: false, // bows can also shoot at range 1
  fortHeal: 0.2, // share of max HP a fort restores at the start of its holder's phase
  healPower: 10, // a staff heals the mender's magic plus this
  turnLimit: 25, // after this many turns the battle is a draw
  siege: false, // forts stop healing a unit while an enemy stands next to it
  economy: 'map', // 'map' uses the map's own setting | false | true: villages pay gold each turn; spend it recruiting at castles and forts you hold
  kits: 'basic', // basic: one weapon each. full: a second, situational weapon and a vulnerary
  commander: true, // each army's first unit leads it (+6 HP, +2 Def, +2 Res): only it can seize, and if it falls the army loses
  seize: 2, // 0 rout only | 1 win by ending an action on the enemy keep | 2 win by holding it until your next phase
  fog: false, // fog of war: each side sees only what its units can see (a story chapter can turn it on with scenario.fog)
};

export const RULE_INFO = {
  wear: { label: 'Weapons wear out', values: [false, true] },
  doubleAt: { label: 'Double attack at speed lead', values: [2, 3, 4, 5, 6, 99], fmt: (v) => (v === 99 ? 'never' : `+${v}`) },
  triangle: { label: 'Weapon triangle', values: [false, true] },
  triHit: { label: 'Triangle hit bonus', values: [0, 10, 15, 25] },
  triDmg: { label: 'Triangle damage bonus', values: [0, 1, 2, 3] },
  counter: { label: 'Counterattacks', values: [false, true] },
  critMult: { label: 'Critical damage', values: [1.5, 2, 3], fmt: (v) => `×${v}` },
  hitRoll: { label: 'Hit roll', values: ['1rn', '2rn', 'fixed'], fmt: (v) => ({ '1rn': 'one roll', '2rn': 'two-roll average', fixed: 'no dice' })[v] },
  defMode: { label: 'Armour', values: ['flat', 'pct'], fmt: (v) => (v === 'flat' ? 'subtracts' : 'percent') },
  minDmg: { label: 'Minimum damage', values: [0, 1, 2] },
  bowMelee: { label: 'Bows at range 1', values: [false, true] },
  fortHeal: { label: 'Fort healing', values: [0, 0.1, 0.2, 0.3], fmt: (v) => `${v * 100}%` },
  healPower: { label: 'Staff heal bonus', values: [5, 10, 15] },
  turnLimit: { label: 'Turn limit', values: [15, 20, 25, 30] },
  siege: { label: 'Siege stops fort healing', values: [false, true] },
  commander: { label: 'Commanders', values: [false, true] },
  kits: { label: 'Starting kits', values: ['basic', 'full', 'scout'] },
  economy: { label: 'Villages and recruiting', values: ['map', false, true], fmt: (v) => (v === 'map' ? 'map default' : v ? 'on' : 'off') },
  seize: { label: 'Seize the keep', values: [0, 1, 2], fmt: (v) => ['off', 'occupy', 'hold a turn'][v] },
  fog: { label: 'Fog of war', values: [false, true] },
};
export const fmtRule = (k, v) => (RULE_INFO[k].fmt ? RULE_INFO[k].fmt(v) : v === true ? 'on' : v === false ? 'off' : String(v));

// ---------------------------------------------------------------- data
export const TERRAIN = {
  '.': { name: 'Plain', def: 0, avo: 0 },
  f: { name: 'Forest', def: 1, avo: 20, cover: true },
  h: { name: 'Hill', def: 2, avo: 30, cover: true },
  F: { name: 'Fort', def: 2, avo: 20, cover: true, heal: true },
  '~': { name: 'River', def: 0, avo: 0 },
  '=': { name: 'Bridge', def: 0, avo: 0 },
  s: { name: 'Ford', def: 0, avo: -10 },
  M: { name: 'Mountain', def: 2, avo: 40, cover: true },
  '^': { name: 'Peak', def: 3, avo: 50, cover: true },
  v: { name: 'Village', def: 1, avo: 10, cover: true, heal: true },
  '-': { name: 'Road', def: 0, avo: 0 },
  C: { name: 'Castle', def: 3, avo: 30, cover: true, heal: true },
  '#': { name: 'Wall', def: 0, avo: 0 },
  R: { name: 'Rooftops', def: 0, avo: 0 }, /* the city's roofs (the Square): only a flier gets up there, and a flier takes nothing from the ground */
  d: { name: 'Sand', def: 0, avo: 5 },
  o: { name: 'Flagstones', def: 0, avo: 0 },
  r: { name: 'Rubble', def: 1, avo: 15, cover: true },
  T: { name: 'Shrine', def: 2, avo: 20, cover: true, heal: true },
  m: { name: 'Mud', def: 0, avo: 0 }, // weather's ground: rain on a field (fields.js `weather`), never authored into a map
  b: { name: 'Fire', def: 0, avo: 0 }, // a wood or a house burning (scenario.fire): nobody walks into it but the woodwise
  a: { name: 'Ash', def: 0, avo: 0 }, // what the fire leaves: open ground, and nothing more to burn
};
/** rain (a shift with wet: true, like Greywater's): wet bowstrings, for everyone, from then on */
export const WET_BOW = 15;
const X = Infinity;
export const COST = {
  foot: { '.': 1, f: 2, h: 3, F: 1, '~': X, '=': 1, s: 3, M: 4, '^': X, v: 1, '-': 1, C: 1, '#': X, d: 2, o: 1, r: 2, T: 1, m: 2, b: X, a: 1, R: X },
  armor: { '.': 1, f: 3, h: X, F: 1, '~': X, '=': 1, s: 4, M: X, '^': X, v: 1, '-': 1, C: 1, '#': X, d: 3, o: 1, r: 3, T: 1, m: 3, b: X, a: 1, R: X },
  horse: { '.': 1, f: 3, h: X, F: 1, '~': X, '=': 1, s: X, M: X, '^': X, v: 1, '-': 1, C: 1, '#': X, d: 3, o: 1, r: 4, T: 1, m: 3, b: X, a: 1, R: X },
  // fliers (the fen-heron riders): over water, wood, hill and mountain alike; never through a wall, a peak or a fire
  fly: { '.': 1, f: 1, h: 1, F: 1, '~': 1, '=': 1, s: 1, M: 1, '^': X, v: 1, '-': 1, C: 1, '#': X, d: 1, o: 1, r: 1, T: 1, m: 1, b: X, a: 1, R: 1 },
};
/** what a flier gets from the ground under it: nothing (the GBA games' rule; it is not standing on it) */
const AIR = { name: 'Air', def: 0, avo: 0 };
/** the woodwise (Rook, born in the Hollowwood): a wood is a road to them, and they know the ways under a burning one */
export const WOODWISE = { ...COST.foot, f: 1, b: 2 };
/** what it costs u to cross each kind of ground */
export const costOf = (u) => (u.woodwise ? WOODWISE : COST[CLASSES[u.cls].move]);
/**
 * Weapons. `eff` names a movement type the weapon is made to break (armour, horse): against it, might
 * counts triple. Tomes carry an element with its own triangle: Ember burns Gale, Gale scatters Thunder,
 * Thunder breaks Ember. The first six are the classes' standard issue.
 */
export const WEAPONS = {
  // the plain (iron) weapons: the classes' standard issue. wt: weight, against the bearer's build (con); rank: the
  // weapon rank it needs (RANKS); bible values (docs/DESIGN_BIBLE.md, 4) where the bible names the weapon
  sword: { name: 'Iron Sword', kind: 'sword', rank: 'E', mt: 5, hit: 90, crit: 0, wt: 5, rng: [1, 1], uses: 46, note: 'Reliable. Beats axes.' },
  lance: { name: 'Iron Lance', kind: 'lance', rank: 'E', mt: 7, hit: 80, crit: 0, wt: 8, rng: [1, 1], uses: 45, note: 'Beats swords.' },
  axe: { name: 'Iron Axe', kind: 'axe', rank: 'E', mt: 8, hit: 75, crit: 0, wt: 10, rng: [1, 1], uses: 45, note: 'Heavy. Beats lances.' },
  bow: { name: 'Iron Bow', kind: 'bow', rank: 'E', mt: 6, hit: 85, crit: 0, wt: 5, rng: [2, 2], uses: 45, note: 'Range 2 only.' },
  tome: { name: 'Ember Tome', kind: 'tome', rank: 'E', elem: 'ember', mt: 5, hit: 90, crit: 0, wt: 4, rng: [1, 2], uses: 40, magic: true, note: 'Fire. Beats Gale.' },
  staff: { name: 'Mend Staff', kind: 'staff', rank: 'E', heal: true, rng: [1, 1], note: 'Heals an adjacent ally.' },
  bare: { name: 'Nothing', kind: 'bare', mt: 0, hit: 0, crit: 0, rng: [1, 0], note: 'Carries what they could carry, and no weapon.' },
  // steel: harder and heavier, and they wear out sooner. A light fighter who takes one up may stop striking twice
  steelsword: { name: 'Steel Sword', kind: 'sword', rank: 'D', mt: 8, hit: 75, crit: 0, wt: 10, rng: [1, 1], uses: 30, note: 'Heavy steel. Slows a light hand.' },
  steellance: { name: 'Steel Lance', kind: 'lance', rank: 'D', mt: 10, hit: 70, crit: 0, wt: 13, rng: [1, 1], uses: 30, note: 'Heavy steel. Beats swords.' },
  steelaxe: { name: 'Steel Axe', kind: 'axe', rank: 'D', mt: 11, hit: 65, crit: 0, wt: 15, rng: [1, 1], uses: 30, note: 'Very heavy. Beats lances.' },
  steelbow: { name: 'Steel Bow', kind: 'bow', rank: 'D', mt: 9, hit: 70, crit: 0, wt: 9, rng: [2, 2], uses: 30, note: 'A stiff draw.' },
  // silver: the best plain metal there is, and the dearest; few uses
  silver: { name: 'Silver Sword', kind: 'sword', rank: 'A', mt: 13, hit: 80, crit: 0, wt: 8, rng: [1, 1], uses: 20, note: 'A knight\'s blade.' },
  silverlance: { name: 'Silver Lance', kind: 'lance', rank: 'A', mt: 14, hit: 75, crit: 0, wt: 10, rng: [1, 1], uses: 20, note: 'A captain\'s lance.' },
  silveraxe: { name: 'Silver Axe', kind: 'axe', rank: 'A', mt: 15, hit: 70, crit: 0, wt: 12, rng: [1, 1], uses: 20, note: 'A champion\'s axe.' },
  silverbow: { name: 'Silver Bow', kind: 'bow', rank: 'A', mt: 13, hit: 75, crit: 0, wt: 6, rng: [2, 2], uses: 20, note: 'Light, and terrible.' },
  // keen (killing) weapons: crit; and quick weapons, which strike twice for every blow they are given
  killing: { name: 'Killing Edge', kind: 'sword', rank: 'C', mt: 9, hit: 80, crit: 30, wt: 7, rng: [1, 1], uses: 20, note: '+30 critical.' },
  keenlance: { name: 'Keen Lance', kind: 'lance', rank: 'C', mt: 10, hit: 75, crit: 30, wt: 9, rng: [1, 1], uses: 20, note: '+30 critical.' },
  keenaxe: { name: 'Bearded Axe', kind: 'axe', rank: 'C', mt: 11, hit: 65, crit: 30, wt: 11, rng: [1, 1], uses: 20, note: '+30 critical.' },
  keenbow: { name: "Hunter's Bow", kind: 'bow', rank: 'C', mt: 9, hit: 75, crit: 30, wt: 7, rng: [2, 2], uses: 20, note: '+30 critical.' },
  quicksword: { name: 'Quickblade', kind: 'sword', rank: 'B', mt: 9, hit: 75, crit: 0, wt: 9, rng: [1, 1], uses: 30, quick: true, note: 'Strikes twice for every blow.' },
  quicklance: { name: 'Quickspear', kind: 'lance', rank: 'B', mt: 10, hit: 70, crit: 0, wt: 12, rng: [1, 1], uses: 30, quick: true, note: 'Strikes twice for every blow.' },
  quickaxe: { name: 'Quickaxe', kind: 'axe', rank: 'B', mt: 10, hit: 65, crit: 0, wt: 14, rng: [1, 1], uses: 30, quick: true, note: 'Strikes twice for every blow.' },
  quickbow: { name: 'Quickbow', kind: 'bow', rank: 'B', mt: 10, hit: 70, crit: 0, wt: 10, rng: [2, 2], uses: 30, quick: true, note: 'Looses twice for every shot.' },
  armorslayer: { name: 'Armorslayer', kind: 'sword', rank: 'D', mt: 8, hit: 80, crit: 0, wt: 11, rng: [1, 1], uses: 18, eff: 'armor', note: 'Triple might against armour.' },
  javelin: { name: 'Javelin', kind: 'lance', rank: 'E', mt: 6, hit: 65, crit: 0, wt: 11, rng: [1, 2], uses: 20, note: 'Thrown: range 1-2.' },
  horseslayer: { name: 'Horseslayer', kind: 'lance', rank: 'D', mt: 8, hit: 70, crit: 0, wt: 13, rng: [1, 1], uses: 16, eff: 'horse', note: 'Triple might against cavalry.' },
  hammer: { name: 'Hammer', kind: 'axe', rank: 'D', mt: 10, hit: 60, crit: 0, wt: 15, rng: [1, 1], uses: 20, eff: 'armor', note: 'Triple might against armour.' },
  handaxe: { name: 'Hand Axe', kind: 'axe', rank: 'E', mt: 7, hit: 60, crit: 0, wt: 12, rng: [1, 2], uses: 20, note: 'Thrown: range 1-2.' },
  shortbow: { name: 'Shortbow', kind: 'bow', rank: 'E', mt: 4, hit: 95, crit: 5, wt: 3, rng: [2, 2], uses: 35, note: 'Light and accurate.' },
  longbow: { name: 'Longbow', kind: 'bow', rank: 'D', mt: 5, hit: 65, crit: 0, wt: 10, rng: [2, 3], uses: 20, note: 'Range 2-3.' },
  gale: { name: 'Gale Tome', kind: 'tome', rank: 'E', elem: 'gale', mt: 4, hit: 95, crit: 5, wt: 3, rng: [1, 2], uses: 35, magic: true, note: 'Wind. Beats Thunder.' },
  thunder: { name: 'Thunder Tome', kind: 'tome', rank: 'D', elem: 'thunder', mt: 8, hit: 80, crit: 5, wt: 6, rng: [1, 2], uses: 30, magic: true, note: 'Lightning. Beats Ember.' },
  // the College's deeper books: one for each element
  wildfire: { name: 'Wildfire', kind: 'tome', rank: 'C', elem: 'ember', mt: 10, hit: 80, crit: 0, wt: 8, rng: [1, 2], uses: 25, magic: true, note: 'Fire. Beats Gale.' },
  squall: { name: 'Squall', kind: 'tome', rank: 'C', elem: 'gale', mt: 8, hit: 90, crit: 10, wt: 6, rng: [1, 2], uses: 25, magic: true, note: 'Wind. Beats Thunder.' },
  stormcall: { name: 'Stormcall', kind: 'tome', rank: 'A', elem: 'thunder', mt: 13, hit: 75, crit: 10, wt: 10, rng: [1, 2], uses: 15, magic: true, note: 'Lightning. Beats Ember.' },
  // staves: a staff with uses loses one each time it heals
  restore: { name: 'Restoring Staff', kind: 'staff', rank: 'C', heal: true, pow: 25, rng: [1, 1], uses: 15, note: 'Heals an adjacent ally by a great deal.' },
  gilded: { name: 'Gilded Lance', kind: 'lance', rank: 'C', mt: 10, hit: 75, crit: 5, wt: 11, rng: [1, 1], uses: 25, note: 'Plated with melted royal coin.' },
  mercy: { name: 'Veyrian Mercy', kind: 'sword', rank: 'E', mt: 4, hit: 90, crit: 0, wt: 4, rng: [1, 1], uses: 30, mercy: true, note: 'Never deals a killing blow: leaves the foe at 1 HP.', // mt 4, lighter than steel: restraint costs something
    lore: 'Under the old laws of Veyr, a man who turned his back had surrendered his honour, not his life. The law was repealed in the last year of King Oderic\'s reign. The smiths kept making the blades.' },
  wardlance: { name: 'Marshal\'s Lance', kind: 'lance', rank: 'C', mt: 9, hit: 80, crit: 0, wt: 12, rng: [1, 1], uses: 25, note: 'A heavy lance of the western marshals.',
    lore: 'Issued to the marshals of western Avarre, who were permitted to disobey their king but never to abandon their men. Only one marshal came home from the northern campaign. This is not his lance.' },
  lamplight: { name: 'Lamplight', kind: 'tome', rank: 'D', elem: 'ember', mt: 8, hit: 90, crit: 5, wt: 5, rng: [1, 2], uses: 25, magic: true, note: 'Fire. Beats Gale. A Lamp of the College\'s own.',
    lore: 'The College lit nine lamps for the nine kingdoms whose scholars studied at Avel. Seven of the kingdoms no longer exist. The College still trims all nine wicks every night.' },
  refusal: { name: 'Edric\'s Refusal', kind: 'sword', rank: 'D', mt: 4, hit: 85, crit: 0, wt: 6, rng: [1, 1], uses: 20, eff: 'boss', note: '×3 might against anyone who would be king: bosses and commanders.',
    lore: 'The sword of the king who was asked and would not sit. Its grip was never wrapped; it was never carried at a coronation. Somebody hid it in the cellars rather than melt it down, which is the nearest anyone came to remembering him.' },
  // tenth pass: things that add a verb, not a number
  boathook: { name: 'Boathook', kind: 'lance', rank: 'E', mt: 5, wt: 9, hit: 85, crit: 0, rng: [1, 1], uses: 30, pull: 1, note: 'Drags the foe it hits back one tile, as the bearer steps away.',
    lore: "An ash pole with an iron hook, from the ferry at the Twin Fords. Odo's men used it to fish people out of the river. It works just as well the other way." },
  tobinsword: { name: "Tobin's Sword", kind: 'sword', rank: 'E', mt: 6, wt: 6, hit: 80, crit: 0, rng: [1, 1], uses: 30, note: 'Not a very good one. It cost eleven.' }, // supports.js: Corlis's, at A
  oathblade: { name: 'Oathblade', kind: 'sword', rank: 'D', mt: 8, wt: 7, hit: 90, crit: 10, rng: [1, 1], uses: 25, note: 'Garran\'s sword, sworn to Aldren III.' },
  // the second lock-house (lockhouse.js): the Boathook's elder, for whoever kept the gate turning
  tidepike: { name: 'Tide-Pike', kind: 'lance', rank: 'D', mt: 6, wt: 10, hit: 80, crit: 0, rng: [1, 2], uses: 25, pull: 1, note: 'Reaches two tiles, and drags whoever it bites to the bearer, over whatever lay between: a ditch, a moat, a wall.',
    lore: 'A hooked pike on a long haft wound with tarred cord, from a sealed lock-house on a rock in the sea. The plate under it said FOR WHOEVER KEEPS IT TURNING.' },
};
/** Things a unit carries that aren't weapons. Using one is the unit's action. */
export const ITEMS = {
  vulnerary: { name: 'Vulnerary', heal: 10, uses: 3, note: 'Restores 10 HP. Using it ends the unit\'s action.' },
  elixir: { name: 'Elixir', heal: 99, uses: 1, note: 'Restores all HP.' },
  // stat boosters (Phase 3, the economy's late sink; the GBA games' Seraph Robe and its kin): used at camp from the
  // company screen, once, for good. Each adds to one stat, past the level-up caps (progress.js useBooster; veteran)
  heartbread: { name: 'Hearth Bread', booster: { hp: 5 }, uses: 1, camp: true, note: 'A loaf from a king\'s ovens, baked to last a campaign. +5 max HP, for good.' },
  oxgall: { name: 'Oxgall Draught', booster: { str: 2 }, uses: 1, camp: true, note: 'Bitter as a quarrel. +2 strength, for good.' },
  starwort: { name: 'Starwort', booster: { mag: 2 }, uses: 1, camp: true, note: 'Picked under the new star, if the seller is honest. +2 magic, for good.' },
  hawkeye: { name: 'Hawk\'s Eye', booster: { skl: 2 }, uses: 1, camp: true, note: 'Drops from the College\'s old physic garden. +2 skill, for good.' },
  hareleaf: { name: 'Hare\'s Leaf', booster: { spd: 2 }, uses: 1, camp: true, note: 'Chewed raw. Makes the legs forget they are tired. +2 speed, for good.' },
  luckpenny: { name: 'Lucky Penny', booster: { lck: 2 }, uses: 1, camp: true, note: 'A Sovereign with a hole in it, worn on a string. +2 luck, for good.' },
  oakbark: { name: 'Oak Bark', booster: { def: 2 }, uses: 1, camp: true, note: 'Steeped in vinegar and drunk hot. +2 defence, for good.' },
  chapelsalt: { name: 'Chapel Salt', booster: { res: 2 }, uses: 1, camp: true, note: 'Salt from a star-shrine\'s font. +2 resistance, for good.' },
  // for fog: light and distance
  torch: { name: 'Torch', torch: 3, uses: 3, note: 'Lit: +3 sight until the end of your next phase. The enemy can see the bearer too. Lighting it ends the unit\'s action.' },
  flare: { name: 'Signal Flare', flare: 4, reach: 6, uses: 1, note: 'Fired toward the enemy keep, it bursts 6 tiles out and lights everything within 4 tiles of the burst until the end of your next phase, for both sides. Forests still hide. Firing it ends the unit\'s action.' },
  spyglass: { name: 'Spyglass', sight: 2, tool: true, note: '+2 sight while carried. Never used up.' },
  // the city with no name (the Zelda slice): what the lamplighters leave the company
  lantern: { name: "Lamplighter's Lantern", tool: true, lamp: 3, note: 'While carried: shows what is hidden within 3 tiles of the bearer (on the march, the roads nobody else can see).',
    lore: "A small lantern of green bronze with a flame that needs no feeding. It was the lamplighter's spare. It does not light the dark so much as remind it what was there." },
  longlight: { name: 'Long Light', tool: true, healRange: 3, note: "While carried: the bearer's staff heals an ally up to 3 tiles away.",
    lore: "A mender's staff of the old empire, crowned with a lamp-glass instead of a ring. Hung in a cave in the Spine for someone who would carry it to people who could not come to it." },
  horn: { name: 'Old Marching Horn', tool: true, horn: true, note: "The road guard's horn. Once a battle, blown, it calls whoever the company has been kind to on the road: they come in at the field's edge, and act the turn after. Blowing it ends the bearer's action." },
  // the descent under the lamp-house (game.js DEEP): found at the well-foot
  welllamp: { name: 'Well-Lamp', tool: true, note: 'While carried: at the start of each of your phases, the bearer and every ally next to it recover 3 HP.',
    lore: 'A lamp of plain fired clay, older than the bronze city over it, from a ledge at the bottom of the well. The ledge is worn into a ring of hollows where people sat round it with their knees touching.' },
  pavise: { name: 'Pavise', tool: true, ward: true, note: 'While carried: arrows and spells from 2 or more tiles away do half damage.',
    lore: 'A tall shield with a prop at the back, made for standing behind while someone shoots at you. Old guard issue, for sieges.' },
  // relics: carried, never used up. Their effects work from the bag.
  seal: { name: 'Seal of the Last Marshal', relic: true, note: 'Allies next to the bearer get +2 Def and +2 Res.',
    lore: 'A silver signet worn smooth. The marshals sealed their orders with it so their men would know an order came from someone who would be standing beside them when it was carried out.' },
  cog: { name: 'Bronze Wheel', relic: true, note: 'Forty-one teeth, every one worn bright on the same side. Too fine for a mill. Somebody might be missing it.',
    lore: 'Out of the river silt by the Please Stones, brought up to Hollowmarch by Dav Coldwell\'s boy. Heavier than bronze should be.' },
  tidekey: { name: 'Tide-Key', relic: true, note: 'A key of green bronze, long as a forearm, its bit cut like a wave. What it opens, nobody knows.',
    lore: 'From a room in the lock-house under the cliff that only the Lamplighter\'s Lantern could find.' },
  daywheel: { name: 'Seven-Faced Wheel', relic: true, note: 'A little bronze wheel with seven faces, a different flower cut on each. Somebody might be missing it.',
    lore: 'From a niche of spare parts in the lock-house under the cliff.' },
  umbrella: { name: 'Umbrella', relic: true, note: 'Waxed silk on whalebone. It remembers the rain.',
    lore: 'Bought from a pedlar in the forty-seventh village, against advice.' },
  sovereign: { name: 'Uncrowned Sovereign', relic: true, note: 'While carried, villages and recruiting pay you 40 more gold a turn.',
    lore: 'A gold coin bearing a king who is missing from every surviving royal genealogy. More of them were minted than of any recognised king. Morna\'s moneychangers still take them at full weight.' },
  ring: { name: 'The Hollow Ring', relic: true, regalia: true, note: 'Regalia. The bearer recovers 5 HP at the start of each of its phases.',
    lore: 'A plain iron ring, heavier than iron should be. The Hollow Folk kept it for forty-one years in a village that the census stopped counting. They say it hums when the King\'s Star is up.' },
  crown: { name: 'Crown of Avarre', relic: true, regalia: true, note: 'Regalia. The bearer and allies within 2 tiles get +10 hit.',
    lore: 'Dull gold, unjewelled, older than Avarre. Thale carried it twelve years wrapped in a dead queen\'s cloak. Soldiers follow it without being told to; that has always been the trouble with it.' },
  sceptre: { name: 'Sceptre of Avarre', relic: true, regalia: true, note: 'Regalia. The bearer gets +3 Def and +3 Res.',
    lore: 'Black wood cased in old gold. The gold is not Avarran: it is older than the kingdom\'s first mint, and the College has never matched its purity. Morna bought it from someone who did not know what it was.' },
};
/** Every item's display data, weapon or not. */
export const itemInfo = (id) => WEAPONS[id] || ITEMS[id];
/** How many uses a new one has: null for what never runs out (a staff, a relic, a tool). */
export const fullUses = (id) => (WEAPONS[id] || ITEMS[id] || {}).uses ?? null;
const carries = (u, id) => u.items.some((it) => it.id === id) || (u.bears || []).includes(id); // bears: regalia borne openly, outside the five slots
/** Relics that change a unit's numbers while it fights: the sceptre on its bearer, the Seal on the bearer's neighbours. */
function relicBonus(B, u) {
  let d = carries(u, 'sceptre') ? 3 + (B.depth || 0) : 0;
  if (B.units) for (const v of B.units) if (v !== u && !v.dead && v.side === u.side && carries(v, 'seal') && manhattan(v.x, v.y, u.x, u.y) === 1) { d += 2; break; }
  if (B.units) for (const v of B.units) if (v !== u && !v.dead && v.side === u.side && artOf(v) === 'bulwark' && manhattan(v.x, v.y, u.x, u.y) === 1) { d += ARTS.garran.guard; break; }
  return d;
}
/** The company's arts: what each of the six becomes once the company gives them rank (DIRECTION.md, the tenth pass).
 *  Keyed by look. A blue unit of a promoted class with one of these looks has its art; nobody else does. */
export const ARTS = {
  garran: { id: 'bulwark', name: 'Bulwark', guard: 3, note: 'Allies beside Garran take 3 less damage.' },
  maud: { id: 'overwatch', name: 'Overwatch', zone: 2, note: 'A foe that comes within 2 tiles of Maud must stop there.' },
  wren: { id: 'rally', name: 'Rally', note: 'An ally beside Wren who has already acted may act again.' },
  ansel: { id: 'sanctuary', name: 'Sanctuary', zone: 2, note: 'Every heal also heals each wounded ally within 2 tiles of Ansel.' },
  corlis: { id: 'breach', name: 'Breach', note: 'After striking, Corlis moves again with whatever movement is left.' },
  tamsin: { id: 'insight', name: 'Insight', reach: 3, dmg: 3, hit: 15, note: 'Marks a foe within 3 tiles: until its phase ends, every blow on it does +3 damage at +15 hit.' }, // and shows it in fog
};
/** The art this unit has, by id ('bulwark', 'overwatch', ...), or null. */
export const artOf = (u) => (u && u.side === 'blue' && CLASSES[u.cls]?.tier && ARTS[u.look]?.id) || null;
/** The art's entry in ARTS, by look, for a unit that has one. */
export const artInfo = (u) => (artOf(u) ? ARTS[u.look] : null);
/** Paid loyalty (Vantry, the tenth pass): a foe with `pays` pays the soldiers within that many tiles of him, and they
 *  fight harder for it. Returns 1 if u is fighting inside a paymaster's ring (not the paymaster himself). */
export const PAID = { dmg: 2, hit: 10 };
export const isPaid = (B, u) => !!B.units && B.units.some((v) => v !== u && !v.dead && v.side === u.side && v.pays && manhattan(v.x, v.y, u.x, u.y) <= v.pays);
/** Marked by Tamsin's Insight, and still marked. */
export const isMarked = (B, u) => u.marked != null && (B.ph || 0) <= u.marked;
/** Overwatch: the tiles a unit of `side` must stop on (within Maud's zone, if she's against them), or null. */
function watchZone(B, side) {
  if (!B.units) return null;
  let z = null;
  const { w, h } = B.M, R = ARTS.maud.zone;
  for (const v of B.units) {
    if (v.dead || v.side === side || artOf(v) !== 'overwatch') continue;
    z = z || new Uint8Array(w * h);
    for (let dy = -R; dy <= R; dy++) for (let dx = -R + Math.abs(dy); dx <= R - Math.abs(dy); dx++) {
      const x = v.x + dx, y = v.y + dy;
      if (x >= 0 && y >= 0 && x < w && y < h) z[y * w + x] = 1;
    }
  }
  return z;
}
/** Rally: the allies Wren could give a second action to from (x, y). */
export const rallyTargets = (B, u, x, y) => (artOf(u) === 'rally' ? B.units.filter((t) => !t.dead && t !== u && t.side === u.side && t.moved && !t.bound && manhattan(x, y, t.x, t.y) === 1) : []);
/** Sanctuary: the others a heal by Ansel from (x, y) also reaches (not the one he chose, t). */
export const sanctuaryOf = (B, u, x, y, t) => B.units.filter((v) => !v.dead && v !== u && v !== t && v.side === u.side && v.hp < v.maxhp && manhattan(x, y, v.x, v.y) <= ARTS.ansel.zone);
/** Insight: the foes Tamsin could mark from (x, y). */
export const markTargets = (B, u, x, y) => (artOf(u) === 'insight' ? B.units.filter((t) => !t.dead && t.side !== u.side && !isMarked(B, t) && manhattan(x, y, t.x, t.y) >= 1 && manhattan(x, y, t.x, t.y) <= ARTS.tamsin.reach) : []);
/** How many pieces of the regalia u carries. */
export const regaliaOf = (u) => u.items.filter((it) => ITEMS[it.id]?.regalia).length + (u.bears || []).length;
/** The crown: its bearer and allies within 2 tiles strike truer. */
function crownBonus(B, u) {
  if (!B.units) return 0;
  return B.units.some((v) => !v.dead && v.side === u.side && carries(v, 'crown') && manhattan(v.x, v.y, u.x, u.y) <= 2) ? 10 + 2 * (B.depth || 0) : 0;
}
/** The band of starlight coming down the shaft this turn: [axis, lo, hi], or null. */
export function starBand(B) {
  const st = B.star;
  if (!st) return null;
  const L = Math.max(2, B.R.turnLimit), t = Math.min(B.turn, L), c = Math.round(st.from + ((st.to - st.from) * (t - 1)) / (L - 1)), h = (st.width || 3) >> 1;
  return [st.axis || 'y', c - h, c + h];
}
export const inStar = (B, x, y) => { const b = starBand(B); if (!b) return false; const v = b[0] === 'y' ? y : x; return v >= b[1] && v <= b[2]; };
export const isWeapon = (id) => !!WEAPONS[id];
/** What each class can wield. */
export const WIELD = {
  duelist: ['sword'], warden: ['lance'], reaver: ['axe'], archer: ['bow'], arcanist: ['tome'], rider: ['lance', 'sword'], mender: ['staff'], fenwing: ['lance'],
  // promoted classes
  folk: ['bare'], // nothing to strike with
  blademaster: ['sword'], bastion: ['lance', 'axe'], ravager: ['axe', 'sword'], marksman: ['bow'], magister: ['tome'], paladin: ['lance', 'sword', 'axe'], hierarch: ['staff'], keeper: ['lance', 'sword'],
  marcher: ['sword', 'bow'], vanguard: ['lance', 'sword', 'axe'], housecarl: ['axe', 'bow'], outrider: ['bow', 'sword'], spellrider: ['tome'], banneret: ['lance', 'bow'], wayfarer: ['staff'],
  stormwing: ['lance', 'sword'], harrier: ['lance', 'staff'],
};
/** Starting kits: `basic` is the standard weapon alone; `full` adds a situational weapon and a vulnerary; `scout` is `full` plus a torch, flare or spyglass, for fog. */
export const KITS = {
  basic: {},
  full: { duelist: ['armorslayer', 'vulnerary'], warden: ['javelin', 'vulnerary'], reaver: ['hammer', 'vulnerary'], archer: ['vulnerary'], arcanist: ['thunder', 'vulnerary'], rider: ['javelin', 'vulnerary'], mender: ['vulnerary'], fenwing: ['javelin', 'vulnerary'] },
  scout: { duelist: ['armorslayer', 'vulnerary', 'torch'], warden: ['javelin', 'vulnerary', 'torch'], reaver: ['hammer', 'vulnerary', 'torch'], archer: ['vulnerary', 'spyglass'], arcanist: ['thunder', 'vulnerary', 'flare'], rider: ['javelin', 'vulnerary', 'spyglass'], mender: ['vulnerary', 'torch'], fenwing: ['javelin', 'vulnerary', 'spyglass'] },
};
export const CLASSES = {
  // lck: luck (half of it to hit; all of it to avoid, and to turn aside a critical). con: build, the weight a unit
  // carries without slowing (engine.js speedOf); it does not grow with levels, only with rank
  duelist: { name: 'Duelist', w: 'sword', move: 'foot', mov: 5, hp: 20, str: 6, mag: 0, skl: 11, spd: 12, lck: 6, def: 4, res: 2, con: 6, crit: 10, value: 10, cost: 300 },
  warden: { name: 'Warden', w: 'lance', move: 'armor', mov: 4, hp: 26, str: 8, mag: 0, skl: 5, spd: 2, lck: 3, def: 11, res: 1, con: 13, crit: 0, value: 10, cost: 350 },
  reaver: { name: 'Reaver', w: 'axe', move: 'foot', mov: 5, hp: 28, str: 10, mag: 0, skl: 4, spd: 6, lck: 3, def: 4, res: 0, con: 11, crit: 0, value: 10, cost: 300 },
  archer: { name: 'Archer', w: 'bow', move: 'foot', mov: 5, hp: 20, str: 7, mag: 0, skl: 8, spd: 7, lck: 4, def: 4, res: 2, con: 7, crit: 0, value: 10, cost: 300 },
  arcanist: { name: 'Arcanist', w: 'tome', move: 'foot', mov: 5, hp: 18, str: 0, mag: 9, skl: 6, spd: 7, lck: 4, def: 2, res: 8, con: 5, crit: 0, value: 11, cost: 400 },
  rider: { name: 'Rider', w: 'lance', move: 'horse', mov: 7, hp: 24, str: 8, mag: 0, skl: 6, spd: 8, lck: 5, def: 6, res: 2, con: 9, crit: 0, value: 10, cost: 400 },
  // the fen-heron riders: great grey-white herons of the Hollow's marshes, ridden light. They cross anything but walls,
  // take nothing from the ground, and every bow is their bane (effective, x3). Fast, frail, hard to curse.
  fenwing: { name: 'Fenwing', w: 'lance', move: 'fly', mov: 7, hp: 18, str: 6, mag: 2, skl: 8, spd: 11, lck: 7, def: 4, res: 7, con: 5, crit: 0, value: 11, cost: 450 },
  mender: { name: 'Mender', w: 'staff', move: 'foot', mov: 5, hp: 18, str: 0, mag: 7, skl: 5, spd: 6, lck: 6, def: 2, res: 8, con: 5, crit: 0, value: 14, cost: 350 },
  // people, not soldiers: the Hollow Folk going west (scenario.escort). They fight nobody and are never recruited.
  folk: { name: 'Hollow Folk', npc: true, w: 'bare', move: 'foot', mov: 4, hp: 24, str: 0, mag: 0, skl: 4, spd: 6, lck: 5, def: 4, res: 4, con: 6, crit: 0, value: 16, cost: 0 },
  // promoted classes (tier 2): reached with an insignia from level PROMOTE_LEVEL, never recruited. Their numbers are
  // the base class's plus the promotion's gains. Each base class has two (PROMOTIONS), with different jobs.
  blademaster: { name: 'Blademaster', tier: 2, feat: 'Critical hits come far more often.', w: 'sword', move: 'foot', mov: 6, hp: 24, str: 8, mag: 0, skl: 14, spd: 14, lck: 6, def: 6, res: 4, con: 7, crit: 25, value: 14, cost: 900, caps: { skl: 29, spd: 30, str: 24, def: 22 } },
  marcher: { name: 'Marcher', tier: 2, feat: 'Takes up bows as well as swords.', w: 'sword', move: 'foot', mov: 6, hp: 25, str: 8, mag: 0, skl: 13, spd: 13, lck: 6, def: 6, res: 4, con: 8, crit: 5, value: 14, cost: 900, caps: { skl: 27, spd: 27 } },
  bastion: { name: 'Bastion', tier: 2, feat: 'Takes up axes as well as lances.', w: 'lance', move: 'armor', mov: 5, hp: 31, str: 10, mag: 0, skl: 7, spd: 3, lck: 3, def: 14, res: 4, con: 15, crit: 0, value: 14, cost: 900, caps: { str: 29, def: 30, spd: 20, hp: 60 } },
  vanguard: { name: 'Vanguard', tier: 2, feat: 'Armour on horseback: lance, sword and axe, and it keeps up.', w: 'lance', move: 'horse', mov: 6, hp: 30, str: 10, mag: 0, skl: 6, spd: 5, lck: 3, def: 12, res: 2, con: 15, crit: 0, value: 14, cost: 1000, caps: { str: 27, def: 28, spd: 22 } },
  ravager: { name: 'Ravager', tier: 2, feat: 'Takes up swords, and strikes critically.', w: 'axe', move: 'foot', mov: 6, hp: 33, str: 13, mag: 0, skl: 6, spd: 8, lck: 3, def: 6, res: 1, con: 12, crit: 15, value: 14, cost: 900, caps: { str: 29, skl: 24, def: 23 } },
  housecarl: { name: 'Housecarl', tier: 2, feat: 'Takes up bows as well as axes.', w: 'axe', move: 'foot', mov: 6, hp: 34, str: 12, mag: 0, skl: 6, spd: 7, lck: 3, def: 7, res: 2, con: 13, crit: 0, value: 14, cost: 900, caps: { str: 30, def: 24, hp: 60 } },
  marksman: { name: 'Marksman', tier: 2, feat: 'Bows reach three tiles.', reach: { bow: 1 }, w: 'bow', move: 'foot', mov: 6, hp: 24, str: 9, mag: 0, skl: 11, spd: 9, lck: 4, def: 6, res: 4, con: 8, crit: 15, value: 14, cost: 900, caps: { skl: 30, str: 26 } },
  outrider: { name: 'Outrider', tier: 2, feat: 'Rides, and takes up swords as well as bows.', w: 'bow', move: 'horse', mov: 7, hp: 25, str: 8, mag: 0, skl: 10, spd: 9, lck: 4, def: 6, res: 4, con: 9, crit: 0, value: 14, cost: 1000, caps: { skl: 27, spd: 26 } },
  magister: { name: 'Magister', tier: 2, feat: 'Tomes reach three tiles.', reach: { tome: 1 }, w: 'tome', move: 'foot', mov: 6, hp: 22, str: 0, mag: 12, skl: 8, spd: 9, lck: 4, def: 4, res: 11, con: 6, crit: 0, value: 15, cost: 1000, caps: { mag: 30, res: 27 } },
  spellrider: { name: 'Spellrider', tier: 2, feat: 'Rides, and casts from horseback.', w: 'tome', move: 'horse', mov: 7, hp: 24, str: 0, mag: 10, skl: 7, spd: 9, lck: 4, def: 5, res: 10, con: 7, crit: 0, value: 15, cost: 1000, caps: { mag: 26, res: 26, spd: 25 } },
  paladin: { name: 'Paladin', tier: 2, feat: 'Rides further, and takes up axes.', w: 'lance', move: 'horse', mov: 8, hp: 29, str: 10, mag: 0, skl: 8, spd: 10, lck: 5, def: 8, res: 4, con: 11, crit: 0, value: 14, cost: 1000 },
  banneret: { name: 'Banneret', tier: 2, feat: 'Allies beside her strike and dodge better: +10 hit, +10 avoid.', banner: 10, w: 'lance', move: 'horse', mov: 7, hp: 28, str: 9, mag: 0, skl: 8, spd: 9, lck: 6, def: 8, res: 5, con: 11, crit: 0, value: 15, cost: 1000 },
  // a branch, not a promotion: Garran's, once he knows what the Guard first swore (progress.js BRANCH; docs/HISTORY.md)
  keeper: { name: 'Keeper', tier: 2, feat: 'Allies beside him take 2 less damage.', ward: 2, w: 'lance', move: 'horse', mov: 7, hp: 30, str: 9, mag: 0, skl: 7, spd: 8, lck: 5, def: 10, res: 5, con: 12, crit: 0, value: 15, cost: 1000 },
  stormwing: { name: 'Stormwing', tier: 2, feat: 'Flies further, and takes up swords as well as lances.', w: 'lance', move: 'fly', mov: 8, hp: 22, str: 8, mag: 2, skl: 11, spd: 14, lck: 7, def: 6, res: 10, con: 6, crit: 0, value: 15, cost: 1000, caps: { spd: 28, res: 27 } },
  harrier: { name: 'Harrier', tier: 2, feat: 'Heals from the air, and keeps the lance: takes up staves as well as lances.', w: 'staff', move: 'fly', mov: 7, hp: 23, str: 7, mag: 8, skl: 8, spd: 12, lck: 8, def: 5, res: 11, con: 6, crit: 0, value: 18, cost: 1000, caps: { mag: 25, res: 28, spd: 26 } },
  hierarch: { name: 'Hierarch', tier: 2, feat: 'Heals from two tiles away.', healRange: 2, w: 'staff', move: 'foot', mov: 6, hp: 22, str: 0, mag: 10, skl: 7, spd: 8, lck: 6, def: 3, res: 11, con: 6, crit: 0, value: 18, cost: 1000, caps: { mag: 28, res: 30 } },
  wayfarer: { name: 'Wayfarer', tier: 2, feat: 'Rides: heals where the fighting is.', w: 'staff', move: 'horse', mov: 7, hp: 23, str: 0, mag: 9, skl: 6, spd: 9, lck: 7, def: 4, res: 10, con: 7, crit: 0, value: 18, cost: 1000, caps: { mag: 25, res: 27, spd: 25 } },
};
/** Each base class's two promotions (docs/DESIGN_BIBLE.md, 3): the first is the default (an enemy of rank, the Lab). */
export const PROMOTIONS = {
  duelist: ['blademaster', 'marcher'], warden: ['bastion', 'vanguard'], reaver: ['ravager', 'housecarl'], archer: ['marksman', 'outrider'],
  arcanist: ['magister', 'spellrider'], rider: ['paladin', 'banneret'], mender: ['hierarch', 'wayfarer'], fenwing: ['stormwing', 'harrier'],
};
/** Each base class's default promotion. */
export const PROMOTE = Object.fromEntries(Object.entries(PROMOTIONS).map(([b, [p]]) => [b, p]));
/** The classes an army can field or recruit: the base ones. */
export const CLASS_IDS = Object.keys(CLASSES).filter((c) => !CLASSES[c].tier && !CLASSES[c].npc);
/** The promoted classes, in the same order as their base classes. */
export const PROMOTED_IDS = CLASS_IDS.map((c) => PROMOTE[c]); // the default of each pair
/** Which classes a random army or a lab run draws from: 'base' (the default), 'promoted', or 'mixed' (all fourteen). */
export const TIERS = { base: CLASS_IDS, promoted: PROMOTED_IDS, mixed: [...CLASS_IDS, ...PROMOTED_IDS] };
/** The base class a class grew from (itself for a base class). */
/** Promotions some people can take instead of their class's own (keeper: Garran's, progress.js BRANCH). */
export const BRANCH = { keeper: 'rider' };
export const baseClass = (cls) => Object.keys(PROMOTIONS).find((b) => PROMOTIONS[b].includes(cls)) || BRANCH[cls] || cls;
/** Every class a base class can rank into (and Garran's branch, for his). */
export const promotionsOf = (cls) => PROMOTIONS[cls] || [];
/** Growth rates: the percent chance each stat rises by 1 on a level-up. A class's are the floor of everyone in it;
 *  a person's own (PERSONAL) move them up or down. A promoted unit keeps its base class's. */
export const GROWTH = {
  duelist: { hp: 60, str: 40, mag: 5, skl: 55, spd: 60, lck: 40, def: 20, res: 25 },
  warden: { hp: 80, str: 45, mag: 0, skl: 35, spd: 20, lck: 25, def: 55, res: 15 },
  reaver: { hp: 85, str: 55, mag: 0, skl: 30, spd: 30, lck: 30, def: 30, res: 10 },
  archer: { hp: 55, str: 45, mag: 5, skl: 55, spd: 40, lck: 35, def: 20, res: 20 },
  arcanist: { hp: 45, str: 5, mag: 55, skl: 40, spd: 40, lck: 25, def: 15, res: 45 },
  rider: { hp: 65, str: 45, mag: 5, skl: 40, spd: 40, lck: 35, def: 30, res: 20 },
  mender: { hp: 50, str: 0, mag: 55, skl: 30, spd: 40, lck: 45, def: 15, res: 50 },
  fenwing: { hp: 55, str: 35, mag: 10, skl: 45, spd: 55, lck: 45, def: 15, res: 40 },
};
GROWTH.folk = { hp: 0, str: 0, mag: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0 };
for (const [b, ps] of Object.entries(PROMOTIONS)) for (const p of ps) GROWTH[p] = GROWTH[b]; // a promoted unit keeps its growth rates
for (const [p, b] of Object.entries(BRANCH)) GROWTH[p] = GROWTH[b];
export const STATS = ['hp', 'str', 'mag', 'skl', 'spd', 'lck', 'def', 'res'];
/** The most a stat can reach: a base class's, and a promoted class's unless the class says otherwise (caps). */
export const CAPS = { base: { hp: 60, str: 20, mag: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 }, promoted: { hp: 60, str: 25, mag: 25, skl: 25, spd: 25, lck: 30, def: 25, res: 25 } };
export const capOf = (cls, k) => (CLASSES[cls].caps && CLASSES[cls].caps[k]) || (CLASSES[cls].tier ? CAPS.promoted : CAPS.base)[k];
/** People, not classes (docs/DESIGN_BIBLE.md, 3: "individuality comes from statistics, availability, supports, weapon
 *  ranks and growth rates"). growth: added to the class's rates; base: added to the class's numbers where the spec
 *  does not already say (lck and con, which the chapters' specs never set). Keyed by name. */
export const PERSONAL = {
  Wren: { growth: { hp: 5, skl: 10, spd: 10, lck: 15, def: -5 }, base: { lck: 1 } }, // fast, accurate, evasive; modest strength and defence
  'Sir Garran Vale': { growth: { hp: -20, str: -15, skl: -15, spd: -15, lck: -15, def: -15, res: -10 }, base: { lck: 3, con: 3 } }, // begins strong; grows little
  'Maud Fenner': { growth: { str: 5, skl: 10, spd: -5, lck: -5 }, base: { lck: 1 } }, // reliable and unspectacular
  'Brother Ansel': { growth: { hp: -10, mag: 5, def: -10, res: 15 }, base: { lck: 1 } },
  'Tobin the Drover': { growth: { hp: 10, str: 15, skl: -15, spd: 10, lck: -10 }, base: { con: 1 } }, // may become the strongest, or fall behind
  'Tamsin Hale': { growth: { hp: -10, mag: 10, skl: 10 } },
  Corlis: { growth: { hp: 5, str: 5, skl: 10, def: 5, res: -10 }, base: { con: 1 } },
  'Kit Sallow': { growth: { hp: -10, skl: 10, spd: 15, lck: 10, def: -10 } },
  'Odile Pennywort': { growth: { mag: 5, lck: 15, res: 10 }, base: { lck: 2 } },
  'Captain Edda Dunmore': { growth: { hp: 10, spd: -15, def: 15, res: -5 }, base: { con: 3 } },
  Rook: { growth: { skl: 5, spd: 15, lck: 10, def: -5 }, base: { lck: 3 } },
  'Bryony Marrow': { growth: { skl: 10, spd: 10, def: -10 } },
  'Dame Ysolde Marr': { growth: { hp: 5, str: 10, skl: 10, spd: 10 }, base: { lck: 4 } },
  'Master Merrin Lisle': { growth: { mag: 5, spd: -10, res: 10 } },
  'Princess Seraphine': { growth: { mag: 5, lck: 20, res: 10 }, base: { lck: 8 } },
};
/** u's growth rates (u: a unit or spec with cls and name) */
export function growthOf(u, cls = u.cls) {
  const G = GROWTH[cls] || GROWTH[baseClass(cls)], P = (PERSONAL[u.name] || {}).growth || {};
  return Object.fromEntries(STATS.map((k) => [k, clamp((G[k] || 0) + (P[k] || 0), 0, 100)]));
}
/** 100 experience is a level. Levels run 1 to 20 unranked, then from 1 to 20 again once promoted (docs/DESIGN_BIBLE.md:
 *  "20 levels + 20 promoted"). promote: the level at which a unit promotes on its own where the battle allows it (the Lab).
 *  tier: what a promoted level is worth against an unpromoted one, for experience (effLevel). */
export const LEVEL = { per: 100, cap: 20, promote: 10, tier: 20 };
/** A unit's level on one scale, for experience: a promoted unit at level 1 stands above an unpromoted one at 20. */
export const effLevel = (u) => (u.level || 1) + (CLASSES[u.cls] && CLASSES[u.cls].tier ? LEVEL.tier : 0);
// ---------------------------------------------------------------- weapon ranks
/** Weapon ranks (docs/DESIGN_BIBLE.md, 4): the weapon experience each needs. A unit gains it by landing blows (and
 *  healing) with a kind of weapon, and can wield a weapon only at its rank or above. */
export const RANKS = { E: 0, D: 20, C: 50, B: 90, A: 140, S: 200 };
export const RANK_ORDER = ['E', 'D', 'C', 'B', 'A', 'S'];
/** weapon experience for a blow that lands, and for a heal */
export const WEXP = { hit: 3, heal: 3 };
export const rankOfPoints = (n) => RANK_ORDER.reduce((r, k) => (n >= RANKS[k] ? k : r), 'E');
/** u's rank with a kind of weapon ('E'..'S'), or null if its class cannot use that kind at all */
export const rankOf = (u, kind) => (WIELD[u.cls] && WIELD[u.cls].includes(kind) ? (u.wexp ? rankOfPoints(u.wexp[kind] || 0) : 'S') : null);
/** Can u wield weapon id? Its class must take up that kind, and if u keeps weapon ranks (the company does; the enemy's
 *  arms are chosen for it) its rank must reach the weapon's. */
export function wields(u, id) {
  const w = WEAPONS[id]; if (!w || !WIELD[u.cls] || !WIELD[u.cls].includes(w.kind)) return false;
  return !u.wexp || !w.rank || (u.wexp[w.kind] || 0) >= RANKS[w.rank];
}
/** The weapon experience a story unit starts with when it first takes the field: by its level and rank, and never
 *  below what the weapons it was issued need (a chapter never hands someone a weapon they cannot lift). */
export function startWexp(cls, level = 1, items = []) {
  const kinds = WIELD[cls] || [], out = {}, tier = CLASSES[cls] && CLASSES[cls].tier, main = CLASSES[cls] && WEAPONS[CLASSES[cls].w] ? WEAPONS[CLASSES[cls].w].kind : kinds[0];
  for (const k of kinds) out[k] = Math.min(RANKS.B, (k === main ? 3 : 1) * Math.max(0, level - 1) + (tier ? RANKS.D : 0));
  for (const it of items) { const w = WEAPONS[typeof it === 'object' ? it.id : it]; if (w && w.rank && out[w.kind] != null) out[w.kind] = Math.max(out[w.kind], RANKS[w.rank]); }
  return out;
}
for (const c of CLASS_IDS) KITS.basic[c] = [];
/** Economy: starting gold, income each phase (base plus per village held), and how far past its starting size an army may grow. */
export const ECON = { start: 300, base: 75, village: 50, extra: 8 };
const CAPTURE = new Set(['v', 'F', 'C', 'T']); // tiles that change hands when a unit ends its action on them
const RECRUIT = new Set(['F', 'C']); // tiles you can recruit at, if you hold them

// Two kinds of map. A *mirror* map is given by its top half; the bottom half is the top rotated 180°,
// so both armies get the same ground and the Lab can measure balance on it. A *scenario* map gives every
// row, its own deploy slots and keep for each side, and usually its own armies: built for playing, not measuring.
export const MAPS = {
  ford: {
    name: 'Twin Fords',
    note: 'A small mirror map: one river, two fords, two bridges.',
    half: ['..f..h~~..f...', '.F..ff~~.h....', '....f.==..ff..', '..h...ss....h.', '.f..f.~~.f.F..'],
    deploy: [[1, 4], [1, 5], [0, 3], [0, 6], [3, 3], [2, 6]], // blue's slots; red's are rotated
    keep: [2, 5], // blue's keep (a fort); red's is rotated
    armies: { blue: ['warden', 'duelist', 'archer', 'arcanist', 'rider', 'mender'], red: ['reaver', 'warden', 'archer', 'arcanist', 'rider', 'mender'] },
  },
  crownfall: {
    name: 'Crownfall Vale',
    note: 'A large mirror map. Walled castles at either end, a winding river with five crossings, mountain flanks, and villages that pay for reinforcements.',
    economy: true,
    half: [
      '^^MMMff...h..~~.hh...ff....MM^',
      '^MM...ffv..f.ss.hhh......fffMM',
      'M#####.....h.~~..f....v......M',
      'M#...#.......~~....ff.....hh.M',
      'M#.C.---------==-------F......',
      '.#...#..ffh...~~..fff.........',
      '.##-##..f.....~~..d.d...hh....',
      '...-...M...ff.~~...d.dd....v..',
      '.hh-..vMM...f.~~.~~~....ff....',
      'ff.-.....h....ss.~~~h....f....',
    ],
    deploy: [[3, 4], [2, 3], [3, 3], [4, 3], [2, 4], [4, 4], [2, 5], [3, 5], [4, 5], [6, 4]],
    keep: [3, 4],
    armies: {
      blue: ['warden', 'duelist', 'duelist', 'archer', 'archer', 'arcanist', 'rider', 'rider', 'reaver', 'mender'],
      red: ['warden', 'duelist', 'reaver', 'archer', 'archer', 'arcanist', 'rider', 'rider', 'reaver', 'mender'],
    },
  },
  greywater: {
    name: 'Siege of Greywater',
    note: 'A scenario. Your ten storm a moated castle held by twelve, who keep to their posts until you come close. Take the keep before the turn limit.',
    hold: ['red'], // red's AI defends its posts instead of marching out
    rows: [
      '^^MM.....................h',
      'M^M.............~~~~~~~~~h',
      'MM.............f~#######~.',
      'M...-v.........f~#.....#~.',
      '....-.....f...hh~#..C..#~.',
      '....-..fff.h.h..~#.....#~.',
      '.h..-.ffff..F...~###-###~.',
      '..h.-..fff.h....~~~~=~~~~.',
      '....-..fff..........-.....',
      '~~~~=~~~s~...ff.....-...ff',
      '....-.........f..f..-...f.',
      '..f.-....v..........-.....',
      '.f..-----------------.F...',
      '..........................',
      '...F.....ddddd............',
      '......h..ddddf..v.......v~',
      '.......h..ddf.........~~~~',
      '......................~~~~',
    ],
    deploy: {blue: [[3, 14], [2, 13], [3, 13], [4, 13], [2, 14], [4, 14], [2, 15], [3, 15], [4, 15], [5, 14]], red: [[20, 4], [19, 3], [21, 3], [19, 5], [21, 5], [18, 4], [22, 4], [20, 8], [12, 6], [11, 6], [22, 12], [21, 11]]},
    keep: {blue: [3, 14], red: [20, 4]},
    armies: {
      blue: ['duelist', 'rider', 'rider', 'arcanist', 'warden', 'archer', 'archer', 'arcanist', 'mender', 'reaver'],
      red: ['warden', 'warden', 'archer', 'archer', 'arcanist', 'reaver', 'reaver', 'rider', 'duelist', 'mender', 'arcanist', 'archer'],
    },
  },
};
MAPS.saltmere = {
  name: 'Saltmere Harbor',
  note: 'A scenario: a walled port at night. Get your commander along the streets and onto the ship at the middle pier.',
  rows: [
      'h.#f......-........d~~~~',
      '..#.#####.-.######.d~~~~',
      '..#.#####f-.######.d~~~~',
      '..#.#####.-f######.d==~~',
      '..#.#####.-.######Fd~~~~',
      '..#.##v##.-.##v###.d~~~~',
      '..#.......-........d~~~~',
      '-------------------d==~~',
      '..#.......-........d~~~~',
      '..#.##v##.-.###v##.d~~~~',
      '..#.#####.-f######Fd~~~~',
      '....#####f-.######.d==~~',
      '..#.#####.-.######.d~~~~',
      'h.#f......-........d~~~~',
  ],
  deploy: {blue: [[0, 7], [0, 6], [1, 6], [0, 8], [1, 8], [1, 7]], red: [[19, 7], [10, 7], [9, 6], [11, 8], [18, 4], [18, 10], [13, 6], [15, 8], [3, 4], [10, 12]]},
  keep: {blue: [0, 7], red: [21, 7]},
  armies: { blue: ['rider', 'warden', 'duelist', 'archer', 'arcanist', 'mender'], red: ['duelist', 'warden', 'reaver', 'archer', 'archer', 'rider', 'reaver', 'arcanist', 'duelist', 'warden'] },
};
// ---- act III maps (painted by a script; see ../hollowmarch/docs/STORY.md)
MAPS.capital = {
  name: "The Capital of Avarre",
  note: "A scenario: the surface. Streets round an execution square, and the Regent's empty palace.",
  rows: [
    'oooooooo-oooooooooooo#######',
    'oo#####o-####oo####oo#fooof#',
    'oo#####o-####oo####oo#ooCoo#',
    'oo#####o-####oo####oooooooo#',
    'oo##v##o-##v#oo#v##oo#ooooo#',
    'ooooooor-oooooooooooo#fooof#',
    'oooooooo-ooooroooooro###o###',
    'oo#####o-ooooooooooooooooooo',
    'oo####vo-ooroooorooo#####ooo',
    'oo#####o-ooooFoooooo#####roo',
    'oo#####o-ooroooorooov####ooo',
    'oooooooo-ooooorooooo#####ooo',
    '----------------------------',
    'ffffooro-ooooooooooooooooooo',
    'oooooooo-##v##oo##v#oo##v##o',
    'oToooooo-#####oo####oo#####o',
    'oooooooo-#####oo####oo#####o',
    'ffffoooo-ooooooooooooooooooo',
  ],
  deploy: {blue: [[1, 15], [13, 9], [2, 15], [1, 14], [2, 14], [0, 15], [1, 16], [2, 16], [0, 14], [3, 15], [0, 16], [3, 14], [2, 13], [3, 16]], red: [[24, 2], [12, 9], [14, 9], [13, 8], [23, 3], [25, 3], [24, 5], [19, 12], [26, 12], [8, 6], [14, 6], [7, 12], [22, 7]]},
  keep: {blue: [1, 15], red: [24, 2]},
  armies: {'blue':  ['duelist', 'arcanist', 'rider', 'archer', 'arcanist', 'mender', 'reaver', 'archer', 'warden', 'archer', 'duelist', 'rider'], 'red':  ['warden', 'duelist', 'duelist', 'archer', 'warden', 'archer', 'arcanist', 'rider', 'rider', 'reaver', 'duelist', 'archer', 'reaver']},
};
MAPS.cellars = {
  name: "The Royal Cellars",
  note: "A scenario: vaults under the palace. Doors open by themselves.",
  rows: [
    '##########################',
    '#oooooo#oooo##ooooooo#ooo#',
    '#oooooo#oToo##orooooo#oTo#',
    '#oooooo#oooo##oooooro#ooo#',
    '#oooooo#oooo##ooooooo#ooo#',
    '###oo############o########',
    '#oooooooooooroooooooooooo#',
    '#oooooroooooooooooooooooo#',
    '##########o##########oo###',
    '########oFooo########oo###',
    '#ooooo##ooooo##oooooooooo#',
    '#ooooo##orooo##oroooooooT#',
    '#ooooo##ooooooooooooooooo#',
    '#ooooo##ooooo##oooooooooo#',
    '#ooooo##ooooo##oooooCoooo#',
    '#oTooo##oooro##ooooooooro#',
    '#ooooo##ooooo##oooooooooo#',
    '##########################',
  ],
  deploy: {blue: [[3, 2], [2, 2], [4, 2], [2, 3], [3, 3], [4, 3], [5, 2], [5, 3], [1, 2], [1, 3], [2, 1], [3, 1], [4, 1], [5, 1]], red: [[20, 14], [19, 14], [21, 13], [18, 12], [22, 12], [16, 15], [10, 12], [9, 14], [17, 3], [15, 1], [22, 7], [14, 6], [7, 7]]},
  keep: {blue: [3, 2], red: [20, 14]},
  armies: {'blue':  ['duelist', 'rider', 'arcanist', 'archer', 'mender', 'reaver', 'archer', 'arcanist', 'warden', 'archer', 'duelist', 'rider'], 'red':  ['arcanist', 'warden', 'duelist', 'archer', 'archer', 'reaver', 'duelist', 'warden', 'reaver', 'archer', 'rider', 'arcanist', 'duelist']},
};
MAPS.charter = {
  name: "The Charter Halls",
  note: "A scenario: the scholars' halls under the capital, older than Avarre. Two wings, one common room.",
  rows: [
    '###########oooooo###########',
    '###########oooooo###########',
    '###########oooooo###########',
    '###########oooooo###########',
    '##oooroooooooooooooooooooo##',
    '##oooooooooooooooooooorooo##',
    '##oT####o##########o####To##',
    '##oo##ooooo######ooooo##oo##',
    '##oo##oTooo#oooo#oooTo##oo##',
    '##oo##ooooo#ooro#ooooo##oo##',
    '##ooooooooo#oToo#ooooooooo##',
    '##oo##ooooo#oooo#ooooo##oo##',
    '##oo##oooro#oooo#orooo##oo##',
    '##ro##ooooo#oooo#ooooo##or##',
    '##oo####o###oooo###o####oo##',
    '##oo####o###oooo###o####oo##',
    '##oooooooooooCoorooooooooo##',
    '############oooo############',
  ],
  deploy: {blue: [[13, 1], [14, 1], [12, 1], [15, 1], [13, 2], [14, 2], [12, 2], [15, 2], [13, 0], [14, 0], [12, 0], [15, 0], [11, 1], [16, 1]], red: [[13, 16], [14, 16], [12, 15], [15, 15], [13, 11], [8, 10], [19, 10], [3, 12], [24, 12], [7, 4], [20, 4], [8, 15], [19, 15], [13, 14]]},
  keep: {blue: [13, 1], red: [13, 16]},
  armies: {'blue':  ['duelist', 'rider', 'arcanist', 'archer', 'mender', 'reaver', 'archer', 'arcanist', 'warden', 'archer', 'duelist', 'rider'], 'red':  ['rider', 'warden', 'duelist', 'archer', 'arcanist', 'reaver', 'duelist', 'archer', 'archer', 'warden', 'warden', 'reaver', 'duelist', 'arcanist']},
};
MAPS.kings = {
  name: "The Hall of Kings Who Were Asked",
  note: "A scenario: a nave going down, lined with the statues of everyone who ever held the regalia.",
  rows: [
    '#######oooooo#######',
    '#######oooooo#######',
    '#######oooooo#######',
    '#######oooooo#######',
    '######oooooooo######',
    '######oooroooo######',
    '##oo##TooooooT##oo##',
    '##oo##oooooooo##oo##',
    '##oo##oorooooo##oo##',
    '##oo##oooooooo##oo##',
    '##oo##TooooooT##oo##',
    '##oo##oooooooo##oo##',
    '##oo##oooooroo##oo##',
    '##oo##oooooooo##oo##',
    '##oo##TooooooT##oo##',
    '##oo##oooooooo##oo##',
    '##oo##oorooooo##oo##',
    '##oo##oooooooo##oo##',
    '##oo##TooooooT##oo##',
    '##oo##oooooooo##oo##',
    '##oo##oooooroo##oo##',
    '######oooooooo######',
    '######oooooooo######',
    '########oooo########',
    '########oToo########',
    '########oooo########',
  ],
  deploy: {blue: [[9, 1], [10, 1], [8, 1], [11, 1], [9, 2], [10, 2], [8, 2], [11, 2], [9, 0], [10, 0], [8, 0], [11, 0], [7, 1], [12, 1]], red: [[10, 24], [8, 24], [7, 6], [12, 6], [7, 10], [12, 10], [7, 14], [12, 14], [7, 18], [12, 18], [9, 22], [10, 22], [2, 13], [17, 13]]},
  keep: {blue: [9, 1], red: [9, 24]},
  armies: {'blue':  ['duelist', 'rider', 'arcanist', 'archer', 'mender', 'reaver', 'archer', 'arcanist', 'warden', 'archer', 'duelist', 'rider'], 'red':  ['arcanist', 'warden', 'warden', 'warden', 'warden', 'warden', 'warden', 'warden', 'warden', 'warden', 'duelist', 'reaver', 'archer', 'archer']},
};
MAPS.star = {
  name: "The Shaft of the King's Star",
  note: "A scenario: ledges spiralling down a shaft to the Throne, under a light that comes down with the turns.",
  rows: [
    '########oooooooo########',
    '########oooooooo########',
    '########oooooooo########',
    '########oooooooo########',
    '##TooorooooooooooooooT##',
    '##oooooooooooooooroooo##',
    '##oo################oo##',
    '##oo################oo##',
    '##oooooooooooooooooooo##',
    '##or#####oooooo#####oo##',
    '##oo################ro##',
    '##oo################oo##',
    '##oooooorooooooooooooo##',
    '##oooooooooooooroooooo##',
    '######oo########oo######',
    '######oo########or######',
    '######oooooooooooo######',
    '######oo##oooo##oo######',
    '######ro########oo######',
    '######oo########oo######',
    '##oooooooooooooooorooo##',
    '##oooroooooooooooooooo##',
    '##oo################oo##',
    '##oo################or##',
    '##ro################oo##',
    '##oo################oo##',
    '##oooooooooooooooooooo##',
    '##oooorooooooooooroooo##',
    '##oooooooorooroooooooo##',
    '##oooooooooTCooooooooo##',
    '##TooooooroooorooooooT##',
    '########################',
  ],
  deploy: {blue: [[11, 1], [12, 1], [10, 1], [13, 1], [11, 2], [12, 2], [10, 2], [13, 2], [11, 0], [12, 0], [9, 1], [14, 1], [8, 1], [15, 1]], red: [[12, 29], [11, 28], [12, 28], [10, 29], [13, 29], [4, 27], [19, 27], [3, 20], [20, 20], [11, 12], [12, 13], [6, 16], [17, 16], [3, 6], [20, 6], [11, 26]]},
  keep: {blue: [11, 1], red: [12, 29]},
  armies: {'blue':  ['duelist', 'rider', 'arcanist', 'archer', 'mender', 'reaver', 'archer', 'arcanist', 'warden', 'archer', 'duelist', 'rider'], 'red':  ['arcanist', 'warden', 'warden', 'duelist', 'arcanist', 'archer', 'archer', 'reaver', 'reaver', 'warden', 'warden', 'duelist', 'duelist', 'archer', 'archer', 'rider']},
};
// ---- end act III maps
// ---- act II maps (painted by a script; see ../hollowmarch/docs/STORY.md)
MAPS.hollowwood = { // the forty-seventh village (rules/hwmap.js; painted by hollowwood.js)
  name: 'The Forty-Seventh Village',
  note: 'A scenario: a village on no map, and the Ashen Hand firing the wood behind them.',
  rows: HW.ROWS, deploy: HW.DEPLOY, keep: HW.KEEP,
  armies: { blue: ['duelist', 'archer', 'rider', 'arcanist', 'archer', 'mender', 'reaver', 'rider', 'mender'], red: ['reaver', 'warden', 'reaver', 'archer', 'reaver', 'duelist', 'archer', 'arcanist', 'reaver', 'duelist'] },
};
MAPS.hollowway = { // the way under the leaves, west of the village (rules/hwmap.js; painted by hollowwood.js)
  name: 'The Way Under the Leaves',
  note: 'A scenario: take the Hollow Folk west through a burning wood, by ways only one of the company knows.',
  rows: HW.WAY_ROWS, deploy: HW.WAY_DEPLOY, keep: HW.WAY_KEEP,
  armies: { blue: ['duelist', 'archer', 'rider', 'arcanist', 'archer', 'mender', 'reaver', 'rider'], red: ['archer', 'reaver', 'duelist', 'reaver', 'archer'] },
};
MAPS.avel = { // the charter city of scholars (rules/avel-place.js; painted by avelwide.js)
  name: 'Ruins of Avel',
  note: 'A scenario: the burned city of scholars. Its newer timber halls burn; its oldest stone never has.',
  rows: AVEL.ROWS, deploy: AVEL.SANCTUARY.deploy, keep: AVEL.SANCTUARY.keep,
  armies: { blue: ['duelist', 'arcanist', 'rider', 'archer', 'warden', 'reaver', 'mender', 'archer', 'duelist'], red: ['arcanist', 'duelist', 'reaver', 'archer', 'warden', 'duelist', 'archer', 'rider', 'reaver', 'archer'] },
};
MAPS.lamps = { // the nine lamps: the same ground the next night, the College only (rules/avel-place.js LAMPS_WINDOW)
  name: 'The Nine Lamps',
  note: 'A scenario: night in the ruins of Avel. Light the lamps.',
  rows: AVEL.LAMPS_FIELD_ROWS, deploy: { blue: AVEL.NIGHT.deploy.blue.map(AVEL.lampsAt), red: AVEL.NIGHT.deploy.red.map(AVEL.lampsAt) }, keep: { blue: AVEL.lampsAt(AVEL.NIGHT.keep.blue), red: AVEL.lampsAt(AVEL.NIGHT.keep.red) },
  armies: { blue: ['duelist', 'arcanist', 'rider', 'archer', 'warden', 'reaver', 'mender', 'archer', 'duelist'], red: ['arcanist', 'duelist', 'reaver', 'archer', 'warden', 'duelist', 'archer', 'rider'] },
};
MAPS.exile = { // the upper ferry on the Hollow, where Thale keeps a ferry nobody uses (rules/thmap.js; painted by ferry.js)
  name: 'The Upper Ferry',
  note: 'A scenario: take an old man west along the river road, with the Ashen Hand behind.',
  rows: TH.ROWS, deploy: TH.DEPLOY, keep: TH.KEEP,
  armies: { blue: ['duelist', 'arcanist', 'rider', 'archer', 'warden', 'reaver', 'mender', 'archer', 'duelist'], red: ['duelist', 'reaver', 'archer', 'duelist', 'reaver', 'archer', 'rider'] },
};
MAPS.cassiel = { // the moneychangers' quarter (rules/csmap.js; painted by cassiel.js)
  name: "Cassiel",
  note: "A scenario: Morna's port of moneychangers. The vault stands on the hill above the town. Counting houses pay; watch posts hire.", economy: true,
  rows: CS.ROWS, deploy: CS.DEPLOY, keep: CS.KEEP,
  armies: { blue: ['duelist', 'archer', 'rider', 'arcanist', 'archer', 'mender', 'reaver', 'rider', 'warden'], red: ['warden', 'warden', 'reaver', 'archer', 'duelist', 'archer', 'reaver', 'rider', 'arcanist', 'duelist', 'archer', 'mender'] },
};
MAPS.harbour = { // the harbour chain (rules/csmap.js; painted by cassiel.js)
  name: 'The Harbour Chain',
  note: "A scenario: hold the chain-house winch on the mole until the harbour chain is up, while Veyr's marines come in by boat.", economy: true,
  rows: CS.CHAIN_ROWS, deploy: CS.CHAIN_DEPLOY, keep: CS.CHAIN_KEEP,
  armies: { blue: ['warden', 'duelist', 'archer', 'rider', 'arcanist', 'mender', 'reaver', 'archer', 'duelist'], red: ['warden', 'duelist', 'archer', 'reaver', 'rider', 'archer'] },
};
MAPS.throne = { // the halls under the capital (rules/tbmap.js; painted by throne.js)
  name: 'The Throne Below',
  note: 'A scenario: take the Throne at the east end of the halls before the Ashen Hand break its seat open.',
  rows: TB.ROWS, deploy: TB.DEPLOY, keep: TB.KEEP,
  armies: { blue: ['warden', 'duelist', 'archer', 'rider', 'arcanist', 'mender', 'reaver', 'archer', 'duelist'], red: ['arcanist', 'archer', 'archer', 'warden', 'warden', 'mender', 'arcanist', 'arcanist', 'reaver', 'duelist', 'reaver', 'duelist'] },
};
MAPS.square = { // the capital's square by day (rules/sqmap.js; painted by throne.js drawSquare): Act III's first chapter
  name: 'The Square',
  note: 'A scenario: free a prisoner on the palace steps and get her out by the south street before the turns run out.',
  rows: SQ.ROWS, deploy: SQ.DEPLOY, keep: SQ.KEEP, hold: ['red'],
  armies: { blue: ['warden', 'duelist', 'archer', 'rider', 'arcanist', 'mender', 'reaver', 'archer', 'duelist'], red: ['warden', 'duelist', 'duelist', 'warden', 'warden', 'archer', 'archer', 'duelist', 'duelist', 'reaver', 'arcanist', 'archer'] },
};
MAPS.squarewell = { ...MAPS.square, keep: SQ.KEEP_WELL }; // the same square, with the water-road under the well-head
MAPS.processional = { // the processional way (rules/kgmap.js; painted by throne.js drawWay): Act III, depth 4
  name: 'The Processional Way',
  note: 'A scenario: a road between sleeping statues. Strike one, or stop beside one, and it wakes.',
  rows: KG.ROWS, deploy: KG.DEPLOY, keep: KG.KEEP,
  armies: { blue: ['warden', 'duelist', 'archer', 'rider', 'arcanist', 'mender', 'reaver', 'archer', 'duelist'], red: ['warden', 'duelist', 'archer', 'archer', 'reaver', 'duelist', 'duelist', 'arcanist'] },
};
MAPS.shaft = { // the floor of the shaft (rules/shmap.js; painted by throne.js drawShaft): Act III, depth 6. The city's people in stone in the gaps
  name: 'The Floor of the Shaft',
  note: 'A scenario: a ring of benches round a well, and a light coming across the floor toward the seat on it.',
  rows: SH.ROWS, deploy: { blue: SH.DEPLOY.blue, red: [...SH.DEPLOY.red, ...SH.FOLK_IN] }, keep: SH.KEEP,
  armies: { blue: ['warden', 'duelist', 'archer', 'rider', 'arcanist', 'mender', 'reaver', 'archer', 'duelist'], red: ['arcanist', 'warden', 'warden', 'archer', 'arcanist', 'reaver', 'duelist', 'duelist', 'archer'] },
};
MAPS.shaftaside = { ...MAPS.shaft, deploy: { blue: SH.DEPLOY.blue, red: [...SH.DEPLOY_ASIDE, ...SH.FOLK_ASIDE] } }; // the same floor, the people in stone stood aside
MAPS.genealogist = { // the royal cellars and the charter halls (rules/cemap.js; painted by throne.js drawCellars): Act III, depth 2
  name: 'The Royal Cellars',
  note: 'A scenario: an archive on fire. Reach the records before the fire does, or take the desk at the far end.',
  rows: CE.ROWS, deploy: CE.DEPLOY, keep: CE.KEEP,
  armies: { blue: ['warden', 'duelist', 'archer', 'rider', 'arcanist', 'mender', 'reaver', 'archer', 'duelist'], red: ['arcanist', 'duelist', 'reaver', 'archer', 'warden', 'arcanist', 'warden', 'duelist', 'archer', 'archer', 'duelist', 'rider'] },
};
// ---- end act II maps
export function buildMap(id) {
  const def = MAPS[id];
  let rows, deploy, keeps;
  if (def.rows) {
    rows = def.rows;
    deploy = def.deploy;
    keeps = def.keep;
  } else {
    rows = [...def.half, ...def.half.slice().reverse().map((r) => [...r].reverse().join(''))];
    const w = rows[0].length, h = rows.length, rot = ([x, y]) => [w - 1 - x, h - 1 - y];
    deploy = { blue: def.deploy, red: def.deploy.map(rot) };
    keeps = { blue: def.keep, red: rot(def.keep) };
  }
  const w = rows[0].length, h = rows.length;
  for (const r of rows) if (r.length !== w) throw new Error(`map ${id}: ragged row "${r}"`);
  for (const c of rows.join('')) if (!TERRAIN[c]) throw new Error(`map ${id}: unknown terrain "${c}"`);
  return { id, name: def.name, w, h, t: rows.join(''), deploy, keeps, mirror: !def.rows, armies: def.armies, hold: def.hold || [] };
}

// ---------------------------------------------------------------- dice
export function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** The battle's own dice. Tests load `B.dice` with values in [0, 1) to fix rolls. */
export function rand(B) {
  if (B.dice && B.dice.length) return B.dice.shift();
  return B.rng();
}
const d100 = (B) => Math.floor(rand(B) * 100);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

const TWO_RN = Array.from({ length: 101 }, (_, h) => {
  let n = 0;
  for (let a = 0; a < 100; a++) n += clamp(2 * h - a, 0, 100);
  return n / 10000;
});
/** The real chance that a shown hit rate lands, under the hit-roll rule. */
export function hitChance(R, hit) {
  if (R.hitRoll === 'fixed') return hit >= 50 ? 1 : 0;
  if (R.hitRoll === '1rn') return hit / 100;
  return TWO_RN[hit];
}
function rollHit(B, hit) {
  if (B.R.hitRoll === 'fixed') return hit >= 50;
  if (B.R.hitRoll === '1rn') return d100(B) < hit;
  return d100(B) + d100(B) < 2 * hit;
}

// ---------------------------------------------------------------- battle state
/** How the enemy grows across the campaign (story battles only). Up to level `from` (Crownfall) a foe is its class and
 *  its chapter's foeGrowth, as Act I was balanced. Above it, each level adds `curve` of a level's expected growth. At
 *  level `rank` and above a foe has been promoted, and its rank stands in for `cost` of those levels: a promoted foe is
 *  a little stronger than an unpromoted one of its level, and moves and reaches further, but it is not a cliff. A
 *  scenario can set its own foeCurve and foeRank. */
export const FOE = { from: 5, curve: 0.4, rank: 17, cost: 4 };
/** What the enemy carries as the war goes on (docs/DESIGN_BIBLE.md, 9: iron early; steel and effective weapons in the
 *  middle; silver, quick and keen late). A foe's plain weapon is raised by its level: from `steel` some of them carry
 *  steel, from `most` most of them do, and once they hold rank some carry silver or a keen edge. Bosses are a step ahead.
 *  Which foe gets what is fixed by its place in the army, so a battle is the same every time it is fought. */
export const FOE_ARMS = { steel: 8, most: 13 };
const ARMS = { sword: ['steelsword', 'silver', 'killing'], lance: ['steellance', 'silverlance', 'keenlance'], axe: ['steelaxe', 'silveraxe', 'keenaxe'], bow: ['steelbow', 'silverbow', 'keenbow'], tome: ['tome', 'wildfire', 'wildfire'] };
function foeArmsTier(level, n, boss, ranked) {
  if (ranked) return boss || n % 4 === 0 ? 1 : n % 4 === 1 ? 2 : 0;
  if (level >= FOE_ARMS.most) return boss ? 1 : n % 3 !== 2 ? 0 : -1;
  if (level >= FOE_ARMS.steel) return boss || n % 3 === 0 ? 0 : -1;
  return -1;
}
/** A unit of class `cls`. `items` replaces the standard weapon; `extra` adds to it (the kit). */
function makeUnit(id, side, cls, x, y, extra = [], items = null) {
  const c = CLASSES[cls];
  const ids = items || [c.w, ...extra];
  return {
    id, side, cls, x, y, hp: c.hp, maxhp: c.hp, str: c.str, mag: c.mag, skl: c.skl, spd: c.spd, lck: c.lck || 0, def: c.def, res: c.res, con: c.con || 0, mov: c.mov,
    moved: false, dead: false, st: { dealt: 0, taken: 0, kills: 0, healed: 0 }, level: 1, xp: 0, gains: {},
    // an item is an id (full uses) or { id, uses } (carried over from an earlier battle)
    items: ids.map((k) => (typeof k === 'object' ? { id: k.id, uses: k.uses ?? fullUses(k.id) } : { id: k, uses: fullUses(k) })), // a weapon saved before weapons wore comes back whole
    eq: Math.max(0, ids.findIndex((k) => isWeapon(typeof k === 'object' ? k.id : k) && WIELD[cls]?.includes(WEAPONS[typeof k === 'object' ? k.id : k].kind))), // fromSpec re-checks against ranks
  };
}
/** An army entry is a class id, or a spec: { cls, name, items, extra, boost: {hp, str, ...}, look, boss, quote }. */
function fromSpec(B, id, side, spec, x, y) {
  const o = typeof spec === 'string' ? { cls: spec } : spec;
  const u = makeUnit(id, side, o.cls, x, y, o.extra || KITS[B.R.kits]?.[o.cls] || KITS[B.R.kits]?.[baseClass(o.cls)] || [], o.items || null); // a promoted class takes its base class's kit
  for (const [k, v] of Object.entries(o.boost || {})) { u[k] += v; if (k === 'hp') u.maxhp += v; }
  const own = o.name && PERSONAL[o.name] && PERSONAL[o.name].base; // a person's own luck and build (no chapter's spec sets either)
  if (own) for (const [k, v] of Object.entries(own)) u[k] += v;
  for (const k of ['name', 'look', 'boss', 'quote', 'tag', 'stay', 'talk', 'guest', 'bound', 'pays', 'woodwise', 'price', 'holds', 'lamp', 'rooted', 'stone', 'wakeLook', 'bears', 'unarmed', 'bonds']) if (o[k] != null) u[k] = o[k];
  if (u.bound) u.moved = true; // in chains: can't act until an ally reaches them
  if (o.level != null) u.level = o.level;
  else if (side === 'red' && B.foeLevel) u.level = B.foeLevel + (o.boss ? 3 : 0);
  // veteran enemies; and in a city of sellswords, veteran hires. Past FOE.from a foe's numbers follow its level too
  // (docs/DESIGN_BIBLE.md, 9): the chapter's foeGrowth, plus FOE.curve of a level's growth for each level above it
  const ranked = !!B.levels && side === 'red' && !u.stone && u.level >= B.foeRank && !!PROMOTE[u.cls]; // promoted below: rank stands in for FOE.cost levels
  const grown = side === 'red' ? B.foeGrowth + (B.levels ? Math.max(0, Math.round(B.foeCurve * Math.max(0, (u.level || 1) - FOE.from)) - (ranked ? FOE.cost : 0)) : 0) : B.hireGrowth && o.hired ? B.hireGrowth : 0;
  if (grown) for (const k of STATS) { // the growth of a few levels, at its expected value
    const n = Math.round((GROWTH[u.cls][k] * grown) / 100);
    u[k] += n; if (k === 'hp') u.maxhp += n;
  }
  if (side === 'red' && B.levels && !u.stone && B.foeArms !== false) { // the enemy's arms follow its level
    const k = foeArmsTier(u.level || 1, id, !!o.boss, ranked);
    if (k >= 0) for (const it of u.items) { const up = WEAPONS[it.id] && it.id === CLASSES[baseClass(u.cls)].w && ARMS[WEAPONS[it.id].kind]; if (up) { it.id = up[k]; it.uses = fullUses(it.id); } }
  }
  if (o.xp != null) u.xp = o.xp;
  if (o.wound) u.hp = Math.max(1, u.maxhp - o.wound); // an expedition: they come in carrying the last fight's wounds (game.js descent)
  if (o.gains) u.gains = { ...o.gains }; // a record of past level-ups; the stats themselves come in through boost
  if (B.levels && u.level >= B.promoteAt && PROMOTE[u.cls]) promote(u, PROMOTE[u.cls], { keep: true }); // a veteran of level 10 or more has already promoted (the Lab; the story promotes by hand)
  else if (ranked) { const lv = Math.max(1, u.level - B.foeRank + 1); promote(u); u.level = lv; } // the late game's foes hold rank (bible, 9), on the promoted track: rank 17 is a promoted level 1
  if (o.wexp) u.wexp = { ...o.wexp }; // the company keeps weapon ranks; the enemy's arms are chosen for it
  else if (B.levels && side === 'blue' && o.name && !o.guest && u.tag !== 'folk') u.wexp = startWexp(u.cls, u.level, u.items);
  if (u.wexp) { for (const k of WIELD[u.cls] || []) u.wexp[k] = u.wexp[k] || 0; const k = weaponSlots(u); if (k.length && !k.includes(u.eq)) u.eq = k[0]; }
  if (side === 'blue' && B.levels) for (const k of STATS) { const c = capOf(u.cls, k); if (u[k] > c) { if (k === 'hp') u.maxhp -= u[k] - c; u[k] = c; } }
  return u;
}
/** Can u talk to t from where u stands? t must be waiting for u by name, and next to it (or within talk.reach: someone
 *  who can be called to across a little ground, like Seraphine at Crownfall). */
/** Some foes only listen once they are losing: talk.wounded means below half HP. */
export const willListen = (t) => !!t.talk && (!t.talk.wounded || t.hp * 2 <= t.maxhp);
const inCall = (t, d) => d >= 1 && d <= ((t.talk && t.talk.reach) || 1);
export const canTalk = (u, t) => willListen(t) && !t.dead && t.side !== u.side && t.talk.by === u.name && inCall(t, manhattan(u.x, u.y, t.x, t.y));
/**
 * Money (Cassiel): a foe with a `price` is a sellsword, and changes sides for that much gold, paid by whoever stands
 * next to it. Not a commander, and not while the side can't pay.
 */
export const canBribe = (B, u, t, x = u.x, y = u.y) => !!B.R.economy && !t.dead && !!t.price && !t.lead && t.side !== u.side && u.tag !== 'folk'
  && B.gold[u.side] >= t.price && manhattan(x, y, t.x, t.y) === 1;
export const bribeTargets = (B, u, x, y) => B.units.filter((t) => canBribe(B, u, t, x, y));
/**
 * Holding the line (Ysolde, `holds`): a foe that stands beside her may strike only her. Whoever is behind her is safe
 * from anyone who has reached her.
 */
export function mayStrike(B, u, x, y, t) {
  const held = B.units.filter((v) => !v.dead && v.holds && v.side !== u.side && manhattan(v.x, v.y, x, y) === 1);
  return !held.length || held.includes(t);
}
/** The foes u could talk to from tile (x, y). */
export const talkTargets = (B, u, x, y) => B.units.filter((t) => !t.dead && willListen(t) && t.side !== u.side && t.talk.by === u.name && inCall(t, manhattan(x, y, t.x, t.y)));
/** The unit's usable weapons, as item slots. */
export const weaponSlots = (u) => u.items.map((it, k) => k).filter((k) => wields(u, u.items[k].id));
/** Trading (the player's, between two of the same side standing next to each other): CARRY items each at most, and a
 *  sworn blade (the Veyrian Mercy) never changes hands. A trade is not an action: the unit may still strike or wait.
 *  ax, ay: where a stands (it may still be walking there). give: a's slot to hand over, or null; take: b's slot, or null.
 *  Both given: a swap. Returns events, or [] if the trade isn't allowed. */
export const CARRY = 5;
export const tradeable = (it) => !!it && !(WEAPONS[it.id] && WEAPONS[it.id].mercy);
export const tradePartners = (B, u, x, y) => B.units.filter((v) => !v.dead && v !== u && v.side === u.side && !v.guest && !v.stone && manhattan(x, y, v.x, v.y) === 1);
// ---------------------------------------------------------------- formation (the GBA games' preparations: swap starting places)
/** who may be moved before the battle: the company's own, not guests, the Folk, the chained or a post that holds */
const formable = (u) => u.side === 'blue' && !u.dead && !u.guest && u.tag !== 'folk' && !u.bound && !u.stay && !u.rooted && !CLASSES[u.cls].npc;
/** formation is open on the company's first phase, until anyone has acted */
export const canForm = (B) => !B.over && B.turn === 1 && B.side === 'blue' && !B.units.some((u) => u.side === 'blue' && u.moved && !u.recruit && !CLASSES[u.cls].npc && u.tag !== 'folk');
/** the starting places the company can be set on: where its own stand at the start, and the map's free blue slots */
export function formSlots(B) {
  if (!B.formSlots) {
    const w = B.M.w, set = new Set(B.units.filter(formable).map((u) => u.y * w + u.x));
    for (const [x, y] of (B.M.deploy && B.M.deploy.blue) || []) { const i = y * w + x; if (!unitAt(B, x, y) && COST.foot[B.M.t[i]] !== Infinity) set.add(i); }
    B.formSlots = [...set].sort((a, b) => a - b);
  }
  return B.formSlots;
}
/** move u to slot i before the battle; whoever of the company stands there takes u's place */
export function form(B, uid, i) {
  const u = B.units[uid];
  if (!canForm(B) || !u || !formable(u) || !formSlots(B).includes(i)) return [];
  const x = i % B.M.w, y = (i / B.M.w) | 0, v = unitAt(B, x, y);
  if (v && !formable(v)) return [];
  if (v) { v.x = u.x; v.y = u.y; }
  u.x = x; u.y = y; B.threat = null; B.cache.clear();
  return [{ type: 'form', uid: u.id, at: [x, y], swap: v ? v.id : null }];
}

// ---------------------------------------------------------------- rescue (the GBA games' Rescue, Drop, Give and Take)
/** How much build a unit can carry: on foot, its own build less one; a rider, 25 less its build; a flier, 20 less. */
export const aidOf = (u) => { const m = CLASSES[u.cls].move; return m === 'horse' ? 25 - (u.con || 0) : m === 'fly' ? 20 - (u.con || 0) : Math.max(0, (u.con || 0) - 1); };
/** who can be carried at all: the company's own soldiers (not the Folk, the chained, the stone or a rooted post). An escort
 *  with carry: true (Oswin Thale at the upper ferry) may be lifted too, and a carrier who reaches the exit takes them out */
const liftable = (B, t) => (t.tag === 'folk' ? !!(B.escort && B.escort.carry) : !CLASSES[t.cls].npc);
const carriable = (B, t) => liftable(B, t) && !t.bound && !t.stone && !t.rooted && t.carrying == null;
const beside = (B, u, x, y) => B.units.filter((v) => v !== u && !v.dead && v.side === u.side && manhattan(x, y, v.x, v.y) === 1);
/** allies u could pick up standing at (x, y) */
export const rescueTargets = (B, u, x = u.x, y = u.y) => (u.carrying != null || CLASSES[u.cls].npc ? [] : beside(B, u, x, y).filter((t) => carriable(B, t) && (t.con || 0) <= aidOf(u)));
/** allies u, carrying someone, could hand them to from (x, y) */
export const giveTargets = (B, u, x = u.x, y = u.y) => { if (u.carrying == null) return []; const t = B.units[u.carrying]; return beside(B, u, x, y).filter((v) => v.carrying == null && !CLASSES[v.cls].npc && v.tag !== 'folk' && (t.con || 0) <= aidOf(v)); };
/** allies carrying someone u could take from them at (x, y) */
export const takeTargets = (B, u, x = u.x, y = u.y) => (u.carrying != null || CLASSES[u.cls].npc ? [] : beside(B, u, x, y).filter((v) => v.carrying != null && (B.units[v.carrying].con || 0) <= aidOf(u)));
/** the tiles beside (x, y) where u could set down whoever it carries */
export function dropTiles(B, u, x = u.x, y = u.y) {
  if (u.carrying == null) return [];
  const t = B.units[u.carrying], out = [];
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= B.M.w || ny >= B.M.h || unitAt(B, nx, ny)) continue;
    if (costOf(t)[tileAt(B, nx, ny)] === Infinity) continue;
    out.push(ny * B.M.w + nx);
  }
  return out;
}
/** pick t up: t leaves the field (dead, like the Folk who got out, but `carried`) and rides with u */
function pickUp(B, u, t) { t.dead = true; t.carried = u.id; u.carrying = t.id; t.x = u.x; t.y = u.y; B.threat = null; B.cache.clear(); }
/** set t down at tile i */
function setDown(B, u, i) { const t = B.units[u.carrying]; t.dead = false; t.carried = null; u.carrying = null; t.x = i % B.M.w; t.y = (i / B.M.w) | 0; t.moved = true; B.threat = null; B.cache.clear(); return t; }
/** the battle is over: whoever is still being carried is set back on their feet (nobody is lost for having been carried) */
function releaseAll(B) { for (const u of B.units) if (u.carrying != null) { const t = B.units[u.carrying]; t.dead = false; t.carried = null; u.carrying = null; t.x = u.x; t.y = u.y; } }

export function trade(B, a, b, give, take, ax = a.x, ay = a.y) {
  if (!a || !b || a.side !== b.side || a.dead || b.dead || manhattan(ax, ay, b.x, b.y) !== 1) return [];
  const g = give == null ? null : a.items[give], t = take == null ? null : b.items[take];
  if ((give != null && !tradeable(g)) || (take != null && !tradeable(t)) || (!g && !t)) return [];
  if (g && !t && b.items.length >= CARRY) return [];
  if (t && !g && a.items.length >= CARRY) return [];
  if (g && t) { a.items[give] = t; b.items[take] = g; }
  else if (g) { a.items.splice(give, 1); b.items.push(g); }
  else { b.items.splice(take, 1); a.items.push(t); }
  for (const u of [a, b]) { const k = weaponSlots(u); if (!k.includes(u.eq)) u.eq = k.length ? k[0] : 0; }
  B.threat = null;
  return [{ type: 'trade', uid: a.id, with: b.id, gave: g && g.id, took: t && t.id }];
}
/** may u blow the marching horn: carried, not yet blown this battle, and somebody out there to answer it */
export const canHorn = (B, u) => !!(B.horn && !B.hornBlown && u.side === 'blue' && u.items.some((it) => ITEMS[it.id] && ITEMS[it.id].horn));
export const itemSlots = (u) => u.items.map((it, k) => k).filter((k) => ITEMS[u.items[k].id] && !ITEMS[u.items[k].id].relic && !ITEMS[u.items[k].id].tool && !ITEMS[u.items[k].id].camp && u.items[k].uses > 0);
/**
 * scenario (optional, for story chapters): { seizers: sides that may take a keep, anySeize: sides whose every unit may (not just the commander), gold: starting gold by side,
 * reinforce: [{ turn, side, at: [x, y], units: [spec...] }] that arrive at the start of that side's phase and act the next,
 * raze: the turn from which red units burn the villages they stop on (their visit is lost; true = from the start), protect: names whose death loses the battle, timeWin: who wins when the
 * turns run out (else a draw), visits: [{ at: [x, y], item, text, shift? }] that the first blue unit to stop there collects (a shift there changes the ground, like
 * a turn's shift: { id, tiles, to, note }); a foe's talk may carry a shift too, made when it is won over;
 * leaderless: sides with no commander (the wick-room's keepers: felling the first of them ends nothing),
 * promoteAt: the level at which units promote on their own (default LEVEL.promote; Infinity when the story promotes them) }.
 */
export function newBattle({ map = 'ford', blue, red, rules = {}, seed = 1, first = 'blue', scenario = {} }) {
  blue = blue || MAPS[map].armies.blue;
  red = red || MAPS[map].armies.red;
  const M = buildMap(map);
  const R = { ...RULES, ...rules };
  if (R.economy === 'map') R.economy = !!MAPS[map].economy;
  const B = { R, M, units: [], side: first, first, turn: 1, rng: makeRng(seed), dice: null, over: null, reason: null, cover: 0, ends: 0, cache: new Map(), threat: null, kf: {}, seizers: scenario.seizers || ['blue', 'red'], seizeBy: scenario.seizeBy || null, anySeize: scenario.anySeize || [], reinforce: scenario.reinforce || [], raze: scenario.raze === true ? 1 : scenario.raze || 0, razeLook: [].concat(scenario.razeLook || []), horn: scenario.horn && scenario.horn.units && scenario.horn.units.length ? scenario.horn : null, hornBlown: false, protect: scenario.protect || [], shifts: scenario.shifts || [], star: scenario.star || null, depth: scenario.depth || 0, fog: !!scenario.fog, clear: scenario.clear || [], memo: { blue: {}, red: {} }, levels: !!scenario.levels, foeArms: scenario.foeArms, foeLevel: scenario.foeLevel || 0, foeGrowth: scenario.foeGrowth || 0, foeCurve: scenario.foeCurve ?? FOE.curve, foeRank: scenario.foeRank ?? FOE.rank, lvRng: makeRng((seed ^ 0x5bd1e995) >>> 0), timeWin: scenario.timeWin || null, escort: scenario.escort || null, ways: scenario.ways ? scenario.ways.map((wy) => ({ ...wy, open: false })) : null, village: scenario.village || null, gone: [], hireGrowth: scenario.hireGrowth || 0, hireLevel: scenario.hireLevel || 0, hireLook: scenario.hireLook || null, winch: scenario.winch ? { ...scenario.winch, n: 0 } : null, waves: !!scenario.waves, leave: !!scenario.leave, bribed: 0, promoteAt: scenario.promoteAt ?? LEVEL.promote, visits: {}, gold: { blue: ECON.start, red: ECON.start }, own: {}, cap: {}, recruits: { blue: 0, red: 0 } };
  Object.assign(B.gold, scenario.gold || {});
  // ground already held when the battle opens (scenario.own: [[x, y, side]]): Bain's counting houses, a watch post paid for
  for (const [x, y, side] of scenario.own || []) B.own[y * B.M.w + x] = side;
  // homes: people who stay put all battle (a visit doesn't take them away); a raider who stops on one burns it
  B.homes = {}; for (const h of scenario.homes || []) B.homes[h.at[1] * M.w + h.at[0]] = { title: h.title, cry: true };
  for (const v of scenario.visits || []) B.visits[v.at[1] * M.w + v.at[0]] = { item: v.item, text: v.text, title: v.title, ev: v.ev, shift: v.shift, hidden: !!v.hidden, kindle: !!v.kindle, cry: !!v.cry, until: v.until || 0, lost: v.lost || null, only: v.only || null, barred: !!v.barred, errand: !!v.errand, group: v.group || null, leaves: v.leaves || null }; // barred: no torch gets in (only the fire takes it) // only: the names it will go with (nobody else can bring these people out) // cry: people inside, who wave until saved or burned
  for (const [side, army] of [['blue', blue], ['red', red]]) {
    const slots = M.deploy[side];
    B.cap[side] = slots.length + ECON.extra;
    B.own[keepOf(B, side)] = side;
    army.slice(0, slots.length).forEach((c, i) => { const u = fromSpec(B, B.units.length, side, c, slots[i][0], slots[i][1]); u.post = [slots[i][0], slots[i][1]]; u.lead = i === 0 && !(scenario.leaderless || []).includes(side); if (u.lead && B.R.commander) { u.hp += 6; u.maxhp += 6; u.def += 2; u.res += 2; } B.units.push(u); });
  }
  B.fire = scenario.fire ? { ...scenario.fire, age: {} } : null; // the Hollowwood: a fire lit on a turn, spreading through the trees
  // people the company is taking somewhere (the Hollow Folk going west): blue, unarmed, theirs to move, and gone off the map at an exit
  for (const pr of scenario.prisoners || []) { const u = fromSpec(B, B.units.length, pr.side || 'blue', { ...pr, bound: true }, pr.at[0], pr.at[1]); u.post = [pr.at[0], pr.at[1]]; u.lead = false; B.units.push(u); } // in chains: freed by an ally beside them
  if (B.escort) (B.escort.units || []).forEach((sp, k) => { const at = B.escort.at[k]; if (!at) return; const u = fromSpec(B, B.units.length, 'blue', { ...sp, cls: sp.cls || 'folk', tag: 'folk' }, at[0], at[1]); u.post = [at[0], at[1]]; u.lead = false; B.units.push(u); });
  if (B.ways) wayfind(B); // whoever knows the ways may already be standing by one
  B.lampAtStart = lampReveal(B); // what the lantern shows from where the company stands
  return B;
}
export const tileAt = (B, x, y) => B.M.t[y * B.M.w + x];

// ---------------------------------------------------------------- fog of war
/** Is fog on in this battle (the Lab's rule, or the chapter's)? */
export const fogOn = (B) => !!(B.fog || B.R.fog);
/** Is `side` in the dark? Fog is on, and the side hasn't scouted the ground (scenario.clear: the capital's survey, Rook) */
export const darkFor = (B, side) => fogOn(B) && !(B.clear || []).includes(side);
/** Where a flare fired by u bursts: `reach` steps along the line to the enemy keep (at the keep, if that's nearer). */
export function flarePoint(B, u, reach = ITEMS.flare.reach) {
  const [kx, ky] = B.M.keeps[u.side === 'blue' ? 'red' : 'blue'];
  if (manhattan(u.x, u.y, kx, ky) <= reach) return { x: kx, y: ky };
  let x = u.x, y = u.y;
  for (let k = 0; k < reach; k++) { // step along whichever axis is further behind the straight line
    const dx = kx - x, dy = ky - y;
    if (Math.abs(dx) * Math.abs(ky - u.y) >= Math.abs(dy) * Math.abs(kx - u.x) && dx) x += Math.sign(dx); else y += Math.sign(dy);
  }
  return { x, y };
}
/** Is u carrying a lit torch? It burns through the end of its side's next phase. */
export const isLit = (B, u) => !!u.lamp || (u.lit != null && (B.ph || 0) <= u.lit); // a lamp-keeper's lamp is never out (Avel)
/** How far u sees: 3 tiles; archers 5, riders 4; one more from a hill, two from a mountain; +3 with a lit torch, +2 with a spyglass. */
export function sightOf(B, u) {
  const c = baseClass(u.cls), t = tileAt(B, u.x, u.y);
  let r = 3 + (c === 'archer' ? 2 : c === 'rider' ? 1 : 0) + (t === 'h' ? 1 : t === 'M' ? 2 : 0) + (isLit(B, u) ? ITEMS.torch.torch : 0);
  for (const it of u.items || []) r += ITEMS[it.id]?.sight || 0;
  return r;
}
/** Every tile `side` can see, as a mask: those within sight of one of its living units. */
export function sightMask(B, side) {
  const { w, h } = B.M, m = new Uint8Array(w * h);
  for (const u of B.units) {
    if (u.dead || u.side !== side) continue;
    const r = sightOf(B, u);
    for (let dy = -r; dy <= r; dy++) {
      const y = u.y + dy, k = r - Math.abs(dy);
      if (y < 0 || y >= h) continue;
      for (let x = Math.max(0, u.x - k); x <= Math.min(w - 1, u.x + k); x++) m[y * w + x] = 1;
    }
  }
  for (const f of B.flares || []) { // a flare lights the ground for everyone
    for (let dy = -f.r; dy <= f.r; dy++) {
      const y = f.y + dy, k = f.r - Math.abs(dy);
      if (y < 0 || y >= h) continue;
      for (let x = Math.max(0, f.x - k); x <= Math.min(w - 1, f.x + k); x++) m[y * w + x] = 1;
    }
  }
  return m;
}
/** The path u would really take to `to`, planned from what its side can see: it stops short of the first unseen foe in the way (`by`), and never on an ally. */
export function ambushPath(B, u, to) {
  const V = view(B, u.side);
  let path = pathTo(V, reach(V, u), to), by = null;
  const k = path.findIndex(([x, y]) => { const o = unitAt(B, x, y); return o && o.side !== u.side; });
  if (k >= 0) {
    by = unitAt(B, path[k][0], path[k][1]);
    path = path.slice(0, k);
    while (path.length && unitAt(B, path.at(-1)[0], path.at(-1)[1])) path.pop();
  }
  return { path, by };
}
/** Can `side` see unit v? Its own always; a foe in sight, unless it hides in a forest (then only from next to it). A unit that fought stays seen until its side moves again. */
export function seenBy(B, side, v, mask = sightMask(B, side)) {
  if (!darkFor(B, side) || v.side === side || v.exposed || isLit(B, v) || isMarked(B, v)) return true; // a torch shows its bearer to everyone
  if (!mask[v.y * B.M.w + v.x]) return false;
  if (tileAt(B, v.x, v.y) === 'f') return B.units.some((o) => !o.dead && o.side === side && manhattan(o.x, o.y, v.x, v.y) === 1);
  return true;
}
/**
 * The battle as `side` knows it. Without fog that is B itself. With fog, foes it can't see are left out (dead, in a copy),
 * and `rumors` lists where they were last seen, so an army still knows roughly where to look.
 */
export function view(B, side) {
  if (!darkFor(B, side)) return B;
  const mask = sightMask(B, side), memo = (B.memo || (B.memo = { blue: {}, red: {} }))[side];
  let hid = false;
  const units = B.units.map((v) => {
    if (v.dead || seenBy(B, side, v, mask)) { if (!v.dead && v.side !== side) memo[v.id] = [v.x, v.y, B.turn, v.hp]; else if (v.dead) delete memo[v.id]; return v; }
    hid = true;
    return { ...v, dead: true, hidden: true };
  });
  for (const id of Object.keys(memo)) if (units[id].hidden && mask[memo[id][1] * B.M.w + memo[id][0]]) delete memo[id]; // looked again: not there
  const rumors = Object.entries(memo).filter(([id]) => units[id].hidden).map(([id, [x, y, turn, hp]]) => ({ id: +id, x, y, turn, hp }));
  if (!hid) return B;
  return { ...B, units, cache: new Map(), threat: null, kf: {}, rumors, sight: mask, real: B };
}
export const unitAt = (B, x, y) => B.units.find((v) => !v.dead && v.x === x && v.y === y);
export function weaponOf(u) {
  if (u.unarmed) { // its last weapon broke: bare hands, until it is handed something it can wield
    const k = u.items.findIndex((it) => wields(u, it.id));
    if (k < 0) return WEAPONS.bare;
    u.unarmed = false; u.eq = k;
  }
  const held = u.items && u.items[u.eq] && WEAPONS[u.items[u.eq].id];
  if (held && (!u.wexp || wields(u, u.items[u.eq].id))) return held;
  if (u.wexp) { const k = u.items.findIndex((it) => wields(u, it.id)); if (k >= 0) { u.eq = k; return WEAPONS[u.items[k].id]; } return WEAPONS.bare; } // nothing it is ranked for
  return held || WEAPONS[CLASSES[u.cls].w];
}
/** Attack speed: speed, less whatever of the weapon's weight the bearer's build cannot carry. It decides who strikes
 *  twice, and how well a unit dodges (docs/DESIGN_BIBLE.md: luck, constitution and weapon weight). */
export const speedOf = (u, w = weaponOf(u)) => (u.carrying != null ? u.spd >> 1 : u.spd) - Math.max(0, (w.wt || 0) - (u.con || 0)); // carrying someone halves speed
/** skill, halved while carrying someone (rescue) */
export const sklOf = (u) => (u.carrying != null ? u.skl >> 1 : u.skl);
/** One blow struck with what u holds: it loses a use if it landed (a tome, cast, loses one either way). At none it
 *  breaks: u takes up the next weapon it carries and can wield, or is left unarmed. Returns the break event, or null. */
export function wear(B, u, hit) {
  const it = u.items[u.eq], w = it && WEAPONS[it.id];
  if (!B.R.wear || !w || it.uses == null || weaponOf(u) !== w || !(hit || w.magic)) return null;
  if (--it.uses > 0) return null;
  u.items.splice(u.eq, 1);
  const next = weaponSlots(u);
  u.eq = next.length ? next[0] : 0;
  if (!next.length) u.unarmed = true;
  B.threat = null; B.cache.clear();
  return { type: 'break', uid: u.id, item: it.id, next: next.length ? u.items[u.eq].id : null };
}
/** The keep `side` defends, as a tile index. */
export const keepOf = (B, side) => B.M.keeps[side][1] * B.M.w + B.M.keeps[side][0];
const other = (side) => (side === 'blue' ? 'red' : 'blue');
/** Can u take a keep? Anyone, unless the commander rule is on. */
export const canSeize = (B, u) => (!B.seizers || B.seizers.includes(u.side)) && (B.seizeBy ? B.seizeBy.includes(u.name) : (!B.R.commander || !!u.lead || (B.anySeize || []).includes(u.side)));
/** The enemy unit standing on the keep that `side` defends, if it could take it. */
export const keepRaider = (B, side) => { const [x, y] = B.M.keeps[side], v = unitAt(B, x, y); return v && v.side !== side && canSeize(B, v) ? v : null; };
/** The side's commander, if the rule is on and it is alive. */
/** Tiles where `side` can recruit right now: held castles and forts with nobody on them. */
export function recruitSites(B, side) {
  if (!B.R.economy) return [];
  const out = [];
  for (const [k, v] of Object.entries(B.own)) {
    const i = +k;
    if (v === side && RECRUIT.has(B.M.t[i]) && !unitAt(B, i % B.M.w, (i / B.M.w) | 0)) out.push(i);
  }
  return out;
}
export const armySize = (B, side) => B.units.filter((v) => v.side === side && !v.dead).length;
export function canRecruit(B, side, cls, at) {
  return !!B.R.economy && B.side === side && !B.over && B.gold[side] >= CLASSES[cls].cost && armySize(B, side) < B.cap[side] && recruitSites(B, side).includes(at);
}
export const villagesOf = (B, side) => Object.entries(B.own).filter(([i, v]) => v === side && B.M.t[+i] === 'v').length;
export const incomeOf = (B, side) => ECON.base + ECON.village * villagesOf(B, side) + 40 * B.units.filter((v) => v.side === side && !v.dead && carries(v, 'sovereign')).length;
export const commanderOf = (B, side) => (B.R.commander ? B.units.find((v) => v.lead && v.side === side && !v.dead) : null);
export const foesOf = (B, side) => B.units.filter((v) => !v.dead && v.side !== side);
export const manhattan = (ax, ay, bx, by) => Math.abs(ax - bx) + Math.abs(ay - by);

export function rangeOf(B, u, w = weaponOf(u)) {
  const more = ((CLASSES[u.cls] && CLASSES[u.cls].reach) || {})[w.kind] || 0; // a promoted class's longer reach (marksman, magister)
  return [w.kind === 'bow' && B.R.bowMelee ? 1 : w.rng[0], w.rng[1] + more];
}
/** how far u's staff reaches: 1, or a hierarch's 2 */
export const healRange = (u) => Math.max((CLASSES[u.cls] && CLASSES[u.cls].healRange) || 1, ...(u.items || []).map((it) => ITEMS[it.id]?.healRange || 0)); // and the Long Light's 3
/** how far u's carried lantern shows what is hidden: 0 without one */
export const lampOf = (u) => Math.max(u.lamp || 0, ...(u.items || []).map((it) => ITEMS[it.id]?.lamp || 0));
/** The lantern's light (the tenth pass): hidden visits within a blue lantern-bearer's reach come to light. Returns the events. */
export function lampReveal(B) {
  const ev = [], w = B.M.w;
  for (const [k, v] of Object.entries(B.visits || {})) {
    if (!v.hidden) continue;
    const x = k % w, y = (k / w) | 0;
    const by = B.units.find((u) => !u.dead && u.side === 'blue' && lampOf(u) && manhattan(u.x, u.y, x, y) <= lampOf(u));
    if (by) { v.hidden = false; v.found = true; ev.push({ type: 'lamp', uid: by.id, at: +k, title: v.title }); }
  }
  return ev;
}
/** can healer m mend t from (x, y)? */
export const canMend = (m, t, x, y) => { const d = manhattan(t.x, t.y, x, y); return d >= 1 && d <= healRange(m); };
/** Can u strike at this distance with the weapon it holds (this is what counters use)? */
export function canHit(B, u, dist, w = weaponOf(u)) {
  if (w.heal) return false;
  const [a, b] = rangeOf(B, u, w);
  return dist >= a && dist <= b;
}
/** The weapon slots u could attack with at this distance. */
export const armsFor = (B, u, dist) => (weaponOf(u).heal ? [] : weaponSlots(u).filter((k) => canHit(B, u, dist, WEAPONS[u.items[k].id])));

// ---------------------------------------------------------------- movement
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
/** A min-heap of tile indices keyed by `dist`; stale entries are skipped on pop. */
function heapPush(h, d, i, key) {
  h.push(i); d.push(key);
  let k = h.length - 1;
  while (k > 0) {
    const p = (k - 1) >> 1;
    if (d[p] <= d[k]) break;
    [h[p], h[k]] = [h[k], h[p]]; [d[p], d[k]] = [d[k], d[p]];
    k = p;
  }
}
function heapPop(h, d) {
  const top = h[0], key = d[0], li = h.pop(), lk = d.pop();
  if (h.length) {
    h[0] = li; d[0] = lk;
    let k = 0;
    for (;;) {
      const l = 2 * k + 1, r = l + 1;
      let m = k;
      if (l < h.length && d[l] < d[m]) m = l;
      if (r < h.length && d[r] < d[m]) m = r;
      if (m === k) break;
      [h[m], h[k]] = [h[k], h[m]]; [d[m], d[k]] = [d[k], d[m]];
      k = m;
    }
  }
  return [top, key];
}
/** Tiles `u` can end its move on. Allies can be walked through, foes block. */
export function reach(B, u) {
  const { w, h, t } = B.M, cost = costOf(u);
  const occ = new Map();
  for (const v of B.units) if (!v.dead) occ.set(v.y * w + v.x, v);
  const dist = new Array(w * h).fill(Infinity), prev = new Int16Array(w * h).fill(-1);
  const s = u.y * w + u.x, mov = u.rooted ? 0 : u.canto ?? u.mov; // canto: what's left after Breach; rooted: never leaves its tile (Crewe at his desk)
  const zone = watchZone(B, u.side); // Overwatch: a tile in Maud's zone can be entered, not walked through
  dist[s] = 0;
  const q = [], qd = [];
  heapPush(q, qd, s, 0);
  while (q.length) {
    const [c, cd] = heapPop(q, qd);
    if (cd > dist[c]) continue;
    if (zone && zone[c] && c !== s) continue;
    const cx = c % w, cy = (c / w) | 0;
    for (const [dx, dy] of DIRS) {
      const nx = cx + dx, ny = cy + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const n = ny * w + nx, o = occ.get(n);
      if (o && o.side !== u.side) continue;
      const nd = dist[c] + cost[t[n]];
      if (nd <= mov && nd < dist[n]) {
        dist[n] = nd;
        prev[n] = c;
        heapPush(q, qd, n, nd);
      }
    }
  }
  const tiles = [];
  for (let i = 0; i < w * h; i++) if (dist[i] <= mov && (!occ.has(i) || occ.get(i).id === u.id)) tiles.push(i); // by id: the winch-holder is planned as a copy of itself
  return { tiles, dist, prev, start: s };
}
export function pathTo(B, r, i) {
  const w = B.M.w, out = [];
  for (let c = i; c !== -1 && c !== r.start; c = r.prev[c]) out.push([c % w, (c / w) | 0]);
  return out.reverse();
}
/** Tiles `u` could strike this phase: everything in weapon range of a tile it can reach. */
export function attackCover(B, u, r = reach(B, u)) {
  const { w, h } = B.M, mask = new Uint8Array(w * h);
  if (weaponOf(u).heal) return mask;
  const ok = [], ws = weaponSlots(u).map((k) => WEAPONS[u.items[k].id]);
  for (const wp of ws.length ? ws : [weaponOf(u)]) { const [lo, hi] = rangeOf(B, u, wp); for (let d = lo; d <= hi; d++) ok[d] = true; }
  const b = ok.length - 1;
  for (const i of r.tiles) {
    const x = i % w, y = (i / w) | 0;
    for (let dy = -b; dy <= b; dy++) for (let dx = -b; dx <= b; dx++) {
      const d = Math.abs(dx) + Math.abs(dy), nx = x + dx, ny = y + dy;
      if (ok[d] && nx >= 0 && ny >= 0 && nx < w && ny < h) mask[ny * w + nx] = 1;
    }
  }
  return mask;
}

// ---------------------------------------------------------------- combat
/** Two triangles: steel (sword > axe > lance > sword) and magic (Ember > Gale > Thunder > Ember). */
export const BEATS = { sword: 'axe', axe: 'lance', lance: 'sword', ember: 'gale', gale: 'thunder', thunder: 'ember' };
export function triangle(B, a, d) {
  if (!B.R.triangle) return 0;
  const wa = weaponOf(a), wd = weaponOf(d), A = wa.elem || wa.kind, D = wd.elem || wd.kind;
  return BEATS[A] === D ? 1 : BEATS[D] === A ? -1 : 0;
}
/** Does a's weapon break d's kind (armour, horse)? */
export const effective = (a, d) => { const w = weaponOf(a), e = w.eff; if (w.kind === 'bow' && CLASSES[d.cls].move === 'fly') return true; /* every bow brings a flier down */ return !!e && (e === 'boss' ? !!(d.boss || d.lead) : e === CLASSES[d.cls].move); };
/** A Keeper's ward: what an ally beside one is spared (CLASSES.keeper). */
/** A Banneret's colours: what an ally beside one gains to hit and to avoid (CLASSES.banneret). */
export const bannerOf = (B, u) => (B && B.units ? Math.max(0, ...B.units.filter((v) => !v.dead && v !== u && v.side === u.side && CLASSES[v.cls].banner && manhattan(v.x, v.y, u.x, u.y) === 1).map((v) => CLASSES[v.cls].banner)) : 0);
export const wardOf = (B, d) => (B && B.units ? Math.max(0, ...B.units.filter((v) => !v.dead && v !== d && v.side === d.side && CLASSES[v.cls].ward && manhattan(v.x, v.y, d.x, d.y) === 1).map((v) => CLASSES[v.cls].ward)) : 0);
/** One strike by `a` on `d`, who stands on terrain `dCh`: damage, shown hit %, crit %. */
/** Supports (supports.js): what knowing each other is worth. A unit's bond is the sum of its heard ranks (C 1, B 2,
 *  A 3) with the partners standing within BOND.reach of it, capped. Each point is +hit and +avoid; at 2 its blows land
 *  1 harder, and at 3 it takes 1 less. */
export const BOND = { reach: 3, cap: 4, hit: 5, avo: 5 };
export function bondOf(B, u) {
  if (!u.bonds || !B.units) return 0;
  let n = 0;
  for (const v of B.units) if (v !== u && !v.dead && v.side === u.side && u.bonds[v.name] && manhattan(u.x, u.y, v.x, v.y) <= BOND.reach) n += u.bonds[v.name];
  return Math.min(BOND.cap, n);
}
export function strikeStats(B, a, d, dCh, dist = manhattan(a.x, a.y, d.x, d.y)) {
  const R = B.R, w = weaponOf(a), T = CLASSES[d.cls].move === 'fly' ? AIR : TERRAIN[dCh], tri = triangle(B, a, d), paid = isPaid(B, a) ? 1 : 0;
  const power = (w.magic ? a.mag : a.str) + w.mt * (effective(a, d) ? 3 : 1) + tri * R.triDmg;
  const armour = (w.magic ? d.res : d.def) + T.def + relicBonus(B, d) + wardOf(B, d);
  const raw = R.defMode === 'pct' ? Math.round((power * 20) / (20 + armour)) : power - armour;
  const mk = isMarked(B, d) ? 1 : 0; // Insight: Tamsin has shown everyone where it's weak
  const ba = bondOf(B, a), bd = bondOf(B, d);
  const sum = raw + mk * ARTS.tamsin.dmg + paid * PAID.dmg + (ba >= 2 ? 1 : 0) - (bd >= 3 ? 1 : 0), warded = dist >= 2 && carries(d, 'pavise'); // a pavise halves what comes from afar
  return {
    mercy: !!w.mercy,
    dmg: Math.max(R.minDmg, warded ? Math.floor(sum / 2) : sum),
    hit: clamp(w.hit + sklOf(a) * 2 + ((a.lck || 0) >> 1) + tri * R.triHit + crownBonus(B, a) + bannerOf(B, a) + mk * ARTS.tamsin.hit + paid * PAID.hit + BOND.hit * ba - BOND.avo * bd - (B.wet && w.kind === 'bow' ? WET_BOW : 0) - (speedOf(d) * 2 + (d.lck || 0) + T.avo + bannerOf(B, d)), 0, 100),
    crit: clamp(w.crit + (CLASSES[a.cls].crit || 0) + (sklOf(a) >> 1) - (d.lck || 0), 0, 100),
    quick: !!w.quick,
  };
}
/** Both sides of an exchange: A is the attacker's strike, D the counter (null if none). */
export function forecastAt(B, a, aCh, d, dCh, dist) {
  const R = B.R, A = strikeStats(B, a, d, dCh, dist);
  A.n = speedOf(a) - speedOf(d) >= R.doubleAt ? 2 : 1;
  let D = null;
  if (R.counter && canHit(B, d, dist)) {
    D = strikeStats(B, d, a, aCh, dist);
    D.n = speedOf(d) - speedOf(a) >= R.doubleAt ? 2 : 1;
  }
  return { A, D };
}
export const forecast = (B, a, x, y, d) => forecastAt(B, a, tileAt(B, x, y), d, tileAt(B, d.x, d.y), manhattan(x, y, d.x, d.y));
function sequence(f) {
  const s = [], blow = (k, q) => { s.push(k); if (q) s.push(k); }; // a quick weapon strikes twice for every blow
  blow('A', f.A.quick);
  if (f.D) blow('D', f.D.quick);
  if (f.A.n > 1) blow('A', f.A.quick);
  if (f.D && f.D.n > 1) blow('D', f.D.quick);
  return s;
}
/** Exact odds of an exchange: kill chance, death chance, expected damage dealt and taken. */
export function odds(B, f, aHp, dHp) {
  const R = B.R, seq = sequence(f);
  const pr = (s) => {
    const h = hitChance(R, s.hit), c = s.crit / 100;
    return [[1 - h, 0], [h * (1 - c), s.dmg], [h * c, Math.floor(s.dmg * R.critMult)]];
  };
  const PA = pr(f.A), PD = f.D && pr(f.D);
  const o = { kill: 0, die: 0, dealt: 0, taken: 0 };
  const rec = (i, ah, dh, p) => {
    if (p === 0) return;
    if (ah <= 0 || dh <= 0 || i === seq.length) {
      o.dealt += p * (dHp - Math.max(0, dh));
      o.taken += p * (aHp - Math.max(0, ah));
      if (dh <= 0) o.kill += p;
      if (ah <= 0) o.die += p;
      return;
    }
    if (seq[i] === 'A') for (const [q, dm] of PA) rec(i + 1, ah, f.A.mercy ? Math.max(Math.min(dh, 1), dh - dm) : dh - dm, p * q);
    else for (const [q, dm] of PD) rec(i + 1, f.D.mercy ? Math.max(Math.min(ah, 1), ah - dm) : ah - dm, dh, p * q);
  };
  rec(0, aHp, dHp, 1);
  return o;
}
/** In an escort the company may carry (scenario.escort.carry: Exile), what a player would do at the start of a phase:
 *  the unmoved unit with the most aid that can reach the escorted and lift him does so. The bot's stand-in for that
 *  choice (the harness, tools/experiment.py); null if there is nobody to lift or nobody to lift him. From then on the
 *  carrier's errand is the exit (errandOf). */
export function carryPlan(B) {
  if (B.side !== 'blue' || !B.escort || !B.escort.carry) return null;
  const w = B.M.w;
  for (const o of B.units) {
    if (o.tag !== 'folk' || o.dead || o.carried != null || o.moved) continue;
    const lifters = B.units.filter((u) => u.side === 'blue' && !u.dead && !u.moved && u.tag !== 'folk' && u.carrying == null && !u.lead && (o.con || 0) <= aidOf(u)).sort((a, b) => (weaponOf(a).heal ? 1 : 0) - (weaponOf(b).heal ? 1 : 0) || aidOf(b) - aidOf(a)); /* a mender is wanted for menders' work */
    for (const u of lifters) {
      const to = reach(B, u).tiles.find((i) => manhattan(i % w, (i / w) | 0, o.x, o.y) === 1 && rescueTargets(B, u, i % w, (i / w) | 0).includes(o));
      if (to != null) return { uid: u.id, to, kind: 'rescue', target: o.id };
    }
  }
  return null;
}
/** A sensible trade for u with a neighbour, before it moves, or null (the simulated player uses this; so could a hint):
 *  a unit whose weapons are all but spent takes a spare one it can use, and a healthy unit hands a vulnerary to a badly
 *  hurt neighbour who has none. Each leaves the giver armed, so two units never pass a thing back and forth. */
export function tradePlan(B, u) {
  const healIt = (it) => !!(ITEMS[it.id] && ITEMS[it.id].heal && it.uses > 0);
  for (const v of tradePartners(B, u, u.x, u.y)) {
    const mine = weaponSlots(u).filter((k) => !WEAPONS[u.items[k].id].heal), low = mine.every((k) => (u.items[k].uses ?? 99) <= 3);
    if (low && u.items.length < CARRY) {
      const theirs = weaponSlots(v).filter((k) => !WEAPONS[v.items[k].id].heal);
      const spare = v.items.map((it, k) => k).find((k) => tradeable(v.items[k]) && WEAPONS[v.items[k].id] && !WEAPONS[v.items[k].id].heal && wields(u, v.items[k].id) && (v.items[k].uses ?? 99) > 3 && (theirs.length > 1 || !theirs.includes(k)));
      if (spare != null) return [u.id, v.id, null, spare, u.x, u.y];
    }
    const h = u.items.findIndex(healIt);
    if (h >= 0 && v.hp * 2 < v.maxhp && u.hp * 2 >= u.maxhp && !v.items.some(healIt) && v.items.length < CARRY) return [u.id, v.id, h, null, u.x, u.y];
  }
  return null;
}
/** One recorded command (tactics.js keeps the list; game.js suspends and resumes from it): { a: action } the player's,
 *  { ai: action } the enemy's, { end: 1 } a phase's end, { t: [a, b, give, take, x, y] } a trade. The rules are
 *  deterministic, so a battle is its seed plus its commands. The enemy's choice is asked of the AI again, so whatever the
 *  AI remembers while choosing is the same on a replay; the recorded action is what is applied. */
export function runCommand(B, c, policy) {
  if (c.end) return endPhase(B);
  if (c.t) { const [a, b, give, take, x, y] = c.t; return trade(B, B.units[a], B.units[b], give, take, x, y); }
  if (c.f) return form(B, c.f[0], c.f[1]); // formation, before the battle
  if (c.ai) { aiAction(B, policy); return apply(B, c.ai); }
  return apply(B, c.a);
}
/** God mode, for playtesting (god.js sets B.god; nothing else does): the company takes no harm, and its blows land and kill */
const godGuards = (B, u) => !!(B.god && B.god.on && B.god.guard && u.side === 'blue');
const godSmites = (B, u) => !!(B.god && B.god.on && B.god.smite && u.side === 'blue');
/** Roll an exchange for real. Returns strike and death events. */
export function exchange(B, a, d, f) {
  if (fogOn(B)) a.exposed = d.exposed = true; // fighting gives a unit away until its side moves again
  const ev = [], broke = new Set();
  for (const who of sequence(f)) {
    if (a.dead || d.dead) break;
    const [s, src, dst] = who === 'A' ? [f.A, a, d] : [f.D, d, a];
    if (broke.has(src)) continue; // the forecast was made with the weapon that has just broken
    const smite = godSmites(B, src), hit = rollHit(B, s.hit) || smite; // god mode (god.js): the dice are still rolled, so the battle's luck is unchanged
    const crit = hit && s.crit > 0 && d100(B) < s.crit;
    const dmg = godGuards(B, dst) ? 0 : smite ? (s.mercy ? Math.max(0, dst.hp - 1) : dst.hp) : hit ? Math.min(s.mercy ? Math.max(0, dst.hp - 1) : dst.hp, crit ? Math.floor(s.dmg * B.R.critMult) : s.dmg) : 0;
    dst.hp -= dmg;
    src.st.dealt += dmg;
    dst.st.taken += dmg;
    const wk = weaponOf(src); // for the presentation layer only: how the blow is drawn and heard
    ev.push({ type: 'strike', src: src.id, dst: dst.id, hit, crit, dmg, hp: dst.hp, kind: wk.kind, elem: wk.elem || null, magic: !!wk.magic, from: [src.x, src.y], to: [dst.x, dst.y] });
    const gone = wear(B, src, hit);
    if (gone) { broke.add(src); ev.push(gone); }
    if (dst.hp <= 0) {
      dst.dead = true;
      src.st.kills++;
      ev.push({ type: 'die', uid: dst.id });
      if (dst.carrying != null) { const t = setDown(B, dst, dst.y * B.M.w + dst.x); ev.push({ type: 'drop', src: dst.id, dst: t.id, at: [t.x, t.y], fell: true }); } // whoever it carried is set down where it fell
    }
  }
  // the Boathook: if the attacker's hook bit, it steps back a tile and drags the foe into the tile it left
  if (!broke.has(a) && weaponOf(a).pull && !a.dead && !d.dead && ev.some((e) => e.type === 'strike' && e.src === a.id && e.hit)) {
    const bx = a.x + Math.sign(a.x - d.x), by = a.y + Math.sign(a.y - d.y), ok = (u, x, y) => x >= 0 && y >= 0 && x < B.M.w && y < B.M.h && !unitAt(B, x, y) && COST[CLASSES[u.cls].move][tileAt(B, x, y)] !== Infinity;
    if (ok(a, bx, by) && COST[CLASSES[d.cls].move][tileAt(B, a.x, a.y)] !== Infinity) {
      const from = [d.x, d.y], to = [a.x, a.y];
      [a.x, a.y] = [bx, by]; [d.x, d.y] = to;
      B.threat = null; B.cache.clear();
      ev.push({ type: 'pull', src: a.id, dst: d.id, step: [bx, by], from, to });
    }
  }
  if (B.levels) {
    const dealt = (x) => ev.reduce((n, e) => n + (e.type === 'strike' && e.src === x.id ? e.dmg : 0), 0);
    const struck = (x) => ev.some((e) => e.type === 'strike' && e.src === x.id);
    for (const [x, y] of [[a, d], [d, a]]) if (struck(x)) ev.push(...gainXp(B, x, Math.round(xpFor(x, y, dealt(x), y.dead, !!y.boss || (B.R.commander && !!y.lead)) * catchUpMul(B, x))));
    for (const x of [a, d]) { const e = ev.find((v) => v.type === 'strike' && v.src === x.id && v.hit); if (e) ev.push(...gainWexp(B, x, e.kind, WEXP.hit)); } // a rank is earned by landing blows
  }
  return ev;
}
export const healAmount = (B, m, t) => Math.min(t.maxhp - t.hp, m.mag + (weaponOf(m).pow || B.R.healPower)); // a stronger staff heals more

// ---------------------------------------------------------------- levels and experience
/** Experience for one exchange against foe: more for a stronger foe, much more for felling it, most for a boss or
 *  commander. Levels are compared on one scale (effLevel), so a promoted unit learns less from an unpromoted foe. */
/** Catch-up experience (Milestone 1.5's experiment, adopted provisionally by the director): a unit three or more levels
 *  behind the average of the company on the field learns (1 + catchUp) times as fast in combat, so a benched unit can
 *  still catch up. campaign.py --catchup=<k> overrides it for sweeps; 0 turns it off. */
export const TUNE = { catchUp: 1 };
export function catchUpMul(B, u) {
  if (!TUNE.catchUp || u.side !== 'blue' || !B) return 1;
  const field = B.units.filter((v) => v.side === 'blue' && !v.dead && v.name && v.cls !== 'folk');
  if (field.length < 2) return 1;
  const mean = field.reduce((s, v) => s + effLevel(v), 0) / field.length;
  return effLevel(u) <= mean - 3 ? 1 + TUNE.catchUp : 1;
}
export function xpFor(u, foe, dealt, killed, big = !!foe.boss) {
  const diff = effLevel(foe) - effLevel(u);
  if (killed) return Math.max(5, 25 + 2 * diff) + Math.max(1, 10 + diff) + (big ? 30 : 0);
  return dealt > 0 ? Math.min(30, Math.max(1, 10 + diff)) : 1;
}
/** Promote u to `to` (by default its class's first promotion): its stats rise by the difference between the classes,
 *  and so do movement and build; it takes up the new class's weapons at rank E (keeping the ranks it had); and, on the
 *  company's two-track levels, it starts again at level 1 (keep: false leaves the level alone). */
export function promote(u, to = PROMOTE[u.cls], { keep = false } = {}) {
  const from = u.cls;
  if (!to || !(PROMOTIONS[from] || []).concat(Object.keys(BRANCH).filter((b) => BRANCH[b] === from)).includes(to)) return null;
  const A = CLASSES[from], P = CLASSES[to], gains = {};
  for (const k of STATS) {
    const d = (P[k] || 0) - (A[k] || 0);
    if (!d) continue;
    u[k] += d; gains[k] = d;
    if (k === 'hp') u.maxhp += d;
  }
  u.mov += P.mov - A.mov;
  u.con = (u.con || 0) + (P.con || 0) - (A.con || 0);
  u.cls = to;
  if (u.wexp) for (const k of WIELD[to]) u.wexp[k] = u.wexp[k] || 0;
  const lv = u.level;
  if (!keep) { u.level = 1; u.xp = 0; }
  if (!weaponSlots(u).includes(u.eq)) u.eq = Math.max(0, weaponSlots(u)[0] ?? 0);
  return { type: 'promote', uid: u.id, from, to, gains, mov: P.mov - A.mov, at: lv };
}
/** Give u experience; every 100 is a level-up that rolls its growth rates (growthOf), and a stat at its class's cap
 *  rises no further. Levels stop at 20 on each track: an unpromoted unit at 20 learns nothing more until it is ranked.
 *  Story battles only, blue only, never guests. */
export function gainXp(B, u, n) {
  if (!B.levels || u.side !== 'blue' || u.guest || u.dead || n <= 0 || u.level >= LEVEL.cap) return [];
  const ev = [{ type: 'xp', uid: u.id, amt: n }];
  u.xp += n;
  while (u.xp >= LEVEL.per && u.level < LEVEL.cap) {
    u.xp -= LEVEL.per;
    u.level++;
    const up = rollLevel(u, B.lvRng);
    for (const [k, v] of Object.entries(up)) { u[k] += v; if (k === 'hp') u.maxhp += v; u.gains[k] = (u.gains[k] || 0) + v; }
    ev.push({ type: 'level', uid: u.id, level: u.level, gains: up });
    if (u.level >= B.promoteAt && PROMOTE[u.cls]) ev.push(promote(u));
  }
  if (u.level >= LEVEL.cap) u.xp = 0;
  ev.at(-1).xp = u.xp;
  ev[0].xp = u.xp;
  return ev;
}
/** One level's gains for u (stats as they stand now), rolled with rng: each stat rises by 1 at its growth rate unless
 *  it is at its cap; a level never gives nothing while anything can still rise. */
export function rollLevel(u, rng, cls = u.cls, now = u) {
  const G = growthOf(u, cls), room = STATS.filter((k) => (now[k] || 0) < capOf(cls, k)), up = {};
  for (const k of STATS) if (rng() * 100 < G[k] && room.includes(k)) up[k] = 1;
  if (!Object.keys(up).length && room.length) up[room.reduce((a, k) => (G[k] > G[a] ? k : a))] = 1;
  return up;
}
/** Weapon experience for u with the kind of weapon it used; returns a rank event when it reaches a new rank. */
export function gainWexp(B, u, kind, n) {
  if (!B.levels || !u.wexp || u.side !== 'blue' || u.guest || u.wexp[kind] == null) return [];
  const was = rankOfPoints(u.wexp[kind]);
  u.wexp[kind] = Math.min(RANKS.S, u.wexp[kind] + n);
  const now = rankOfPoints(u.wexp[kind]);
  return now !== was ? [{ type: 'rank', uid: u.id, kind, rank: now }] : [];
}
/** A story unit as it walks into its next chapter: the chapter's spec, raised by its own past level-ups.
 *  A spec's actGrowth is the growth the story assumes between acts. It is a floor on the total: a unit that has earned
 *  fewer points is topped up to it, in the act's proportions, and every point earned beyond it is kept where it was earned. */
export function veteran(spec, rec) {
  if (!rec || (!rec.gains && !rec.boosted)) return spec;
  if (!rec.gains) rec = { ...rec, gains: {} };
  const base = spec.boost || {}, act = spec.actGrowth || {}, boost = {};
  const sum = (o) => STATS.reduce((n, k) => n + (o[k] || 0), 0), tAct = sum(act), short = Math.max(0, tAct - sum(rec.gains));
  for (const k of STATS) {
    const v = (base[k] || 0) - (act[k] || 0) + (rec.gains[k] || 0) + ((rec.boosted || {})[k] || 0) + (tAct ? Math.round(((act[k] || 0) * short) / tAct) : 0); // boosted: stat boosters, kept apart from level gains
    if (v) boost[k] = v;
  }
  const ranked = !!(rec.cls && CLASSES[rec.cls] && CLASSES[rec.cls].tier); // on the promoted track, their own level stands
  return { ...spec, boost, level: ranked ? rec.level || 1 : Math.max(spec.level || 1, rec.level || 1), xp: rec.xp || 0, gains: { ...rec.gains }, ...(rec.wexp ? { wexp: { ...rec.wexp } } : {}) };
}

// ---------------------------------------------------------------- turn flow
/** act = { uid, to: tile index, kind: 'attack' | 'heal' | 'item' | 'wait', target: unit id, weapon: item slot to attack with, item: item slot to use } */
export function apply(B, act) { const ev = applyAct(B, act); if (B.over) releaseAll(B); return ev; }
function applyAct(B, act) {
  if (act.kind === 'recruit') {
    const side = B.side, w = B.M.w;
    if (!canRecruit(B, side, act.cls, act.to)) return [];
    B.gold[side] -= CLASSES[act.cls].cost;
    const u = fromSpec(B, B.units.length, side, { cls: act.cls, hired: true, ...(B.hireLook && B.hireLook[side] ? { look: B.hireLook[side] } : {}) }, act.to % w, (act.to / w) | 0);
    if (side === 'blue' && B.hireGrowth) u.level = B.hireLevel || u.level;
    u.moved = true; // fresh troops act next phase
    u.post = [u.x, u.y];
    u.lead = false;
    u.recruit = true;
    B.units.push(u);
    B.recruits[side]++;
    B.threat = null;
    B.cache.clear();
    return [{ type: 'recruit', uid: u.id, cost: CLASSES[act.cls].cost, gold: B.gold[side] }];
  }
  const u = B.units[act.uid], w = B.M.w, ev = [];
  let talkedDown = null, ambush = null;
  if (u.canto != null && act.kind !== 'wait') act = { ...act, kind: 'wait', target: null }; // after Breach: only the move is left
  // Breach: the movement this move spends, so what's left can be walked after the blow
  const breach = act.kind === 'attack' && u.canto == null && artOf(u) === 'breach';
  const spent = breach ? reach(B, u).dist[act.to] : 0;
  if (act.to !== u.y * w + u.x) {
    let path;
    if (darkFor(B, u.side)) ({ path, by: ambush } = ambushPath(B, u, act.to));
    else path = pathTo(B, reach(B, u), act.to);
    if (path.length) {
      ev.push({ type: 'move', uid: u.id, path });
      [u.x, u.y] = path.at(-1);
    }
    if (ambush) {
      ambush.exposed = true;
      ev.push({ type: 'ambush', uid: u.id, by: ambush.id });
      act = { ...act, kind: 'wait', target: null };
      B.threat = null;
      B.cache.clear();
    }
  }
  if (act.weapon != null && weaponSlots(u).includes(act.weapon) && act.weapon !== u.eq) { u.eq = act.weapon; ev.push({ type: 'equip', uid: u.id, weapon: u.items[u.eq].id }); B.threat = null; }
  if (act.kind === 'attack' && !mayStrike(B, u, u.x, u.y, B.units[act.target])) act = { ...act, kind: 'wait' }; // held: past her, nobody can be reached
  if (act.kind === 'attack') ev.push(...exchange(B, u, B.units[act.target], forecast(B, u, u.x, u.y, B.units[act.target])));
  else if (act.kind === 'item' && itemSlots(u).includes(act.item)) {
    const it = u.items[act.item], I = ITEMS[it.id], n = I.heal ? Math.min(u.maxhp - u.hp, I.heal) : 0;
    u.hp += n;
    if (I.torch) u.lit = (B.ph || 0) + 2; // this phase, the enemy's, and your next
    let burst = null;
    if (I.flare) {
      burst = flarePoint(B, u, I.reach);
      (B.flares || (B.flares = [])).push({ ...burst, r: I.flare, side: u.side, until: (B.ph || 0) + 2 });
    }
    if (I.torch || I.flare) { B.threat = null; B.cache.clear(); }
    it.uses--;
    ev.push({ type: 'item', uid: u.id, item: it.id, amt: n, hp: u.hp, left: it.uses, ...(I.torch ? { torch: true } : {}), ...(I.flare ? { flare: { ...burst, r: I.flare } } : {}) });
    if (!it.uses) u.items.splice(act.item, 1), (u.eq = u.eq > act.item ? u.eq - 1 : u.eq);
  }
  else if (act.kind === 'bribe' && canBribe(B, u, B.units[act.target])) {
    const t = B.units[act.target], from = t.side;
    B.gold[u.side] -= t.price; if (B.gold[from] != null) B.gold[from] += 0; // the gold goes into a sellsword's purse, not his old master's
    t.side = u.side; t.guest = true; t.stay = false; t.rooted = false; t.lead = false; t.moved = true; t.post = [t.x, t.y]; t.talk = null; t.price = 0;
    B.bribed++; B.threat = null; B.cache.clear();
    ev.push({ type: 'bribe', src: u.id, dst: t.id, from, gold: B.gold[u.side] });
  }
  else if (act.kind === 'talk' && canTalk(u, B.units[act.target])) {
    const t = B.units[act.target], from = t.side, lines = t.talk.lines || [], opens = t.talk.shift || null; // a foe won over may open something for us
    if (B.R.commander && t.lead) talkedDown = t; // a commander talked down: its army has no one left to follow
    t.side = u.side;
    t.talk = null;
    t.stay = false;
    t.lead = false;
    t.moved = true;
    t.post = [t.x, t.y];
    B.threat = null;
    B.cache.clear();
    ev.push({ type: 'talk', src: u.id, dst: t.id, from, lines });
    if (opens) ev.push(shift(B, opens));
    ev.push(...gainXp(B, u, 25));
  }
  else if (act.kind === 'heal') {
    const t = B.units[act.target], n = healAmount(B, u, t);
    t.hp += n;
    u.st.healed += n;
    ev.push({ type: 'heal', src: u.id, dst: t.id, amt: n, hp: t.hp });
    let more = 0;
    if (artOf(u) === 'sanctuary') for (const v of sanctuaryOf(B, u, u.x, u.y, t)) { // the light reaches everyone near him
      const k = healAmount(B, u, v);
      v.hp += k; u.st.healed += k; more += k;
      ev.push({ type: 'heal', src: null, dst: v.id, amt: k, hp: v.hp, by: 'sanctuary' });
    }
    ev.push(...gainXp(B, u, 20 + Math.min(15, n + more))); // a mender learns from every wound it closes
    ev.push(...gainWexp(B, u, 'staff', WEXP.heal));
    const it = u.items[u.eq]; // a staff that has uses spends one on each heal
    if (B.R.wear && it && WEAPONS[it.id] && WEAPONS[it.id].heal && it.uses != null && --it.uses <= 0) {
      u.items.splice(u.eq, 1); const next = weaponSlots(u); u.eq = next.length ? next[0] : 0;
      ev.push({ type: 'break', uid: u.id, item: it.id, next: next.length ? u.items[u.eq].id : null });
    }
  }
  else if (act.kind === 'rescue' && rescueTargets(B, u).includes(B.units[act.target])) {
    const t = B.units[act.target]; pickUp(B, u, t);
    ev.push({ type: 'rescue', src: u.id, dst: t.id });
  }
  else if (act.kind === 'drop' && dropTiles(B, u).includes(act.at)) {
    const t = setDown(B, u, act.at);
    ev.push({ type: 'drop', src: u.id, dst: t.id, at: [t.x, t.y] });
  }
  else if (act.kind === 'give' && giveTargets(B, u).includes(B.units[act.target])) {
    const v = B.units[act.target], t = B.units[u.carrying]; u.carrying = null; v.carrying = t.id; t.carried = v.id; t.x = v.x; t.y = v.y; B.threat = null;
    ev.push({ type: 'give', src: u.id, dst: v.id, carried: t.id });
  }
  else if (act.kind === 'take' && takeTargets(B, u).includes(B.units[act.target])) {
    const v = B.units[act.target], t = B.units[v.carrying]; v.carrying = null; u.carrying = t.id; t.carried = u.id; t.x = u.x; t.y = u.y; B.threat = null;
    ev.push({ type: 'take', src: u.id, dst: v.id, carried: t.id });
  }
  else if (act.kind === 'horn' && canHorn(B, u)) { // the marching horn: whoever the company was kind to, at the field's edge
    B.hornBlown = true;
    ev.push({ type: 'horn', uid: u.id, note: B.horn.note || null });
    ev.push(...arrive(B, { side: u.side, at: B.horn.at, units: B.horn.units }));
    B.threat = null; B.cache.clear();
  }
  else if (act.kind === 'rally' && rallyTargets(B, u, u.x, u.y).includes(B.units[act.target])) {
    const t = B.units[act.target];
    t.moved = false; t.canto = null;
    B.threat = null;
    ev.push({ type: 'rally', src: u.id, dst: t.id });
    ev.push(...gainXp(B, u, 15));
  }
  else if (act.kind === 'mark' && markTargets(B, u, u.x, u.y).includes(B.units[act.target])) {
    const t = B.units[act.target];
    t.marked = (B.ph || 0) + 1; // this phase and the enemy's
    if (fogOn(B)) t.exposed = true;
    B.threat = null; B.cache.clear();
    ev.push({ type: 'mark', src: u.id, dst: t.id });
    ev.push(...gainXp(B, u, 15));
  }
  u.moved = true;
  u.canto = null;
  if (breach && !u.dead && u.mov - spent > 0 && ev.some((e) => e.type === 'strike' && e.src === u.id)) { u.moved = false; u.canto = u.mov - spent; ev.push({ type: 'breach', uid: u.id, left: u.canto }); }
  ev.push(...wake(B, u, act)); // the kings in stone: struck, or passed close by someone who never asked leave
  const here = u.y * w + u.x;
  if (!u.dead) for (const v of B.units) {
    if (!v.bound || v.dead || v.side !== u.side || manhattan(u.x, u.y, v.x, v.y) !== 1) continue;
    v.bound = false;
    v.moved = false; // the chains are off: they can act this phase
    B.threat = null;
    ev.push({ type: 'free', src: u.id, dst: v.id });
  }
  if (B.R.economy && !u.dead && CAPTURE.has(B.M.t[here]) && B.own[here] !== u.side) {
    const from = B.own[here] || null;
    B.own[here] = u.side;
    ev.push({ type: 'capture', uid: u.id, at: here, from });
  }
  if (!u.dead && u.side === 'blue') ev.push(...lampReveal(B)); // the lantern, first: a cache stepped on is a cache found
  const visit = B.visits && B.visits[here], home = B.homes && B.homes[here];
  if ((visit || home) && !(visit && visit.barred) && !u.dead && u.side === 'red' && B.raze && B.turn >= B.raze && B.M.t[here] === 'v' && razes(B, u)) {
    delete B.visits[here]; delete B.homes[here]; delete B.own[here]; // a burned village pays nobody
    (B.razedAt = B.razedAt || []).push(here); // the ruin stays on the field
    ev.push({ type: 'raze', uid: u.id, at: here, title: (visit || home).title }); lose(B, (visit || home).title);
    if (B.fire && B.turn >= B.fire.turn) ignite(B, [here]); // where a fire is already loose, a torched house catches and spreads it
  }
  if (visit && !u.dead && u.side === 'blue' && !visit.hidden && mayVisit(visit, u)) {
    delete B.visits[here];
    if (visit.kindle && !Object.values(B.visits).some((v) => v.kindle)) B.kindled = true; // the last wick lit
    const full = !!visit.item && u.items.length >= 5;
    if (visit.item && !full) u.items.push({ id: visit.item, uses: ITEMS[visit.item] ? ITEMS[visit.item].uses ?? null : null });
    ev.push({ type: 'visit', uid: u.id, at: here, item: visit.item, text: visit.text, title: visit.title, full, ev: visit.ev || null });
    if (visit.shift) ev.push(shift(B, visit.shift)); // a door that changes the ground: a sluice, a lever, a gate
    if (visit.group) for (const [k, o] of Object.entries(B.visits)) if (o.group === visit.group) { // room to carry one: the rest stay behind
      delete B.visits[k]; ev.push({ type: 'lost', at: +k, title: o.title, note: visit.leaves || null, by: 'choice' });
    }
  }
  if (B.escort && !u.dead && (B.escort.exit || []).some(([x, y]) => y * w + x === here)) { // out of the wood
    const goer = u.tag === 'folk' ? u : u.carrying != null && B.units[u.carrying].tag === 'folk' ? B.units[u.carrying] : null; /* or carried out */
    if (goer) {
      if (goer !== u) { u.carrying = null; goer.carried = null; goer.x = u.x; goer.y = u.y; }
      goer.dead = true; goer.out = true; B.threat = null; B.cache.clear();
      ev.push({ type: 'escape', uid: goer.id, note: B.escort.outNote ? B.escort.outNote(goer) : null });
    }
  }
  if (B.ways && !u.dead) ev.push(...wayfind(B));
  B.ends++;
  if (!u.dead && TERRAIN[tileAt(B, u.x, u.y)].cover) B.cover++;
  const alive = (s) => B.units.some((v) => v.side === s && !v.dead);
  const fallen = B.R.commander ? B.units.find((v) => v.lead && v.dead && ev.some((e) => e.type === 'die' && e.uid === v.id)) : null;
  if (!alive('red') && !((B.escort || B.waves) && B.reinforce.some((r) => r.side === 'red' && r.turn > B.turn))) { B.over = 'blue'; B.reason = 'rout'; } // more are coming: the way isn't clear yet (an escort; the dark at Avel)
  else if (!alive('blue')) { B.over = 'red'; B.reason = 'rout'; }
  else if (fallen) { B.over = other(fallen.side); B.reason = 'commander'; }
  else if (talkedDown) { B.over = u.side; B.reason = 'talk'; }
  else if (B.kindled) { B.over = 'blue'; B.reason = 'kindle'; } // every wick lit: the guardians stand down
  else if (B.protect.length && B.units.some((v) => v.dead && B.protect.includes(v.name) && ev.some((e) => e.type === 'die' && e.uid === v.id))) { B.over = 'red'; B.reason = 'protect'; }
  else if (B.R.seize === 1 && !u.dead && canSeize(B, u) && u.y * w + u.x === keepOf(B, other(u.side))) { B.over = u.side; B.reason = 'seize'; ev.push({ type: 'seize', uid: u.id }); }
  scenarioEnds(B);
  if (B.over === 'blue' && B.fire && B.fire.burnsOn) ev.push(...burnOut(B)); // won by a blow, not by holding: the fire hasn't finished
  return ev;
}
/**
 * scenario.ways = [{ by, tiles: [[x, y]...], r = 2, to = '-', note }]: a path through the wood that only one of the company
 * knows (Rook, in the Hollowwood). It looks like wood until they come within r of it; then the whole of it opens, as
 * trodden ground everyone can walk. Not burnable once open: a path is a firebreak.
 */
function wayfind(B) {
  const ev = [], w = B.M.w;
  for (const wy of B.ways || []) {
    if (wy.open) continue;
    const by = B.units.find((v) => !v.dead && v.name === wy.by);
    if (!by || !wy.tiles.some(([x, y]) => manhattan(x, y, by.x, by.y) <= (wy.r ?? 2))) continue;
    wy.open = true;
    const t = B.M.t.split(''), done = [];
    for (const [x, y] of wy.tiles) { const i = y * w + x; if (t[i] !== 'b' && t[i] !== '~') { t[i] = wy.to || '-'; done.push([x, y]); } if (B.fire) delete B.fire.age[i]; }
    B.M = { ...B.M, t: t.join('') }; B.kf = {}; B.threat = null; B.cache.clear();
    ev.push({ type: 'shift', tiles: done, to: wy.to || '-', note: wy.note || null, id: wy.id || 'way', uid: by.id });
  }
  return ev;
}
/** a visit nobody reached in time: burned, torched or run out of clock. Kept for scenario.village. */
function lose(B, title) { if (title) B.gone.push(title); }
/**
 * The kings in stone (the processional way: processional.js). A unit with `stone` sleeps: it takes no turn, and nobody's AI
 * goes for it. It wakes when it is struck (and so do the stone ones within 2 of it), or when one of the company ends a
 * move beside it, unless the scenario's `leave` says the company asked the stones' leave first. Awake, it is an
 * ordinary rooted foe: it strikes whoever stands beside it, and can be broken.
 */
function wake(B, u, act) {
  const ev = [], up = (v) => { if (!v.stone || v.dead) return; v.stone = false; v.woke = B.turn; if (v.wakeLook) v.look = v.wakeLook; ev.push({ type: 'wake', uid: v.id }); };
  const t = act.kind === 'attack' ? B.units[act.target] : null;
  if (t && t.stone) { up(t); for (const v of B.units) if (v.stone && manhattan(v.x, v.y, t.x, t.y) <= 2) up(v); }
  if (!u.dead && u.side === 'blue' && !B.leave) for (const v of B.units) if (v.stone && manhattan(v.x, v.y, u.x, u.y) === 1) up(v);
  if (ev.length) { B.threat = null; B.cache.clear(); }
  return ev;
}
/**
 * The ends a scenario adds. escort: everyone the company was taking is off the map (out, or fallen): won if any got out.
 * village (scenario.village = { titles }): every one of those places lost before anyone came out of it, and the battle with them.
 */
function scenarioEnds(B) {
  if (B.over === 'blue' && B.reason === 'rout' && B.escort) for (const v of B.units) if (v.tag === 'folk' && (!v.dead || v.carried != null)) { if (v.carried != null) { B.units[v.carried].carrying = null; v.carried = null; } v.dead = true; v.out = true; } // nobody left to stop them
  if (B.over) return;
  if (B.village && B.village.titles.every((t) => B.gone.includes(t))) { B.over = 'red'; B.reason = 'village'; return; }
  if (B.escort) {
    const folk = B.units.filter((v) => v.tag === 'folk'), out = folk.filter((v) => v.out).length;
    if (folk.length && !folk.some((v) => !v.dead || v.carried != null)) { B.over = out ? 'blue' : 'red'; B.reason = out ? 'escape' : 'village'; }
  }
}
/** how many of the people the company was taking got out, and how many fell (scenario.escort) */
export const escorted = (B) => { const folk = B.units.filter((v) => v.tag === 'folk'); return { out: folk.filter((v) => v.out).length, fell: folk.filter((v) => v.dead && !v.out && v.carried == null).length, left: folk.filter((v) => !v.dead || v.carried != null).length, of: folk.length }; };
/** some people will only come out for certain of the company (visit.only: a list of names) */
const mayVisit = (v, u) => !v.only || v.only.includes(u.name);
/** the visit u is sent for, if any (a harness's stand-in for a player who read the goal): one that only certain of the
 *  company may take, or one the chapter marks as an errand. Who is sent: of those who may go and are standing, not the
 *  one leading, the woodwise first, else the nearest */
export function errandOf(B, u) {
  if (u.side !== 'blue') return null;
  const near = (list) => list.reduce((a, [x, y]) => (!a || manhattan(x, y, u.x, u.y) < manhattan(a.x, a.y, u.x, u.y) ? { x, y } : a), null);
  if (B.escort && (u.tag === 'folk' || (u.carrying != null && B.units[u.carrying].tag === 'folk'))) return near(B.escort.exit || []); /* or whoever carries one */
  if (B.winch && B.winch.n < B.winch.turns) { // the winch wants someone on it: whoever holds lines, else the nearest who isn't leading
    const [x, y] = B.winch.at, mine = B.units.filter((o) => !o.dead && o.side === 'blue' && o.tag !== 'folk' && !weaponOf(o).heal);
    const kept = B.winch.by != null && mine.find((o) => o.id === B.winch.by); // once sent, sent: the nearest changes every step, and nobody went
    const sent = mine.find((o) => o.holds) || kept || mine.filter((o) => !o.lead).reduce((a, o) => (!a || manhattan(o.x, o.y, x, y) < manhattan(a.x, a.y, x, y) ? o : a), null);
    if (sent && !sent.holds) B.winch.by = sent.id;
    if (sent && sent.id === u.id) return { x, y };
  }
  if (B.ways) { const wy = B.ways.find((o) => !o.open && o.by === u.name); if (wy) return near(wy.tiles); } // the ways open in order
  let mine = null; // of the errands this one is sent on, the nearest first (three lamps: not north, then across the map, then back)
  for (const [k, v] of Object.entries(B.visits || {})) {
    if (v.hidden || !(v.only || v.errand) || (v.only && !v.only.includes(u.name))) continue;
    const x = +k % B.M.w, y = (+k / B.M.w) | 0;
    const who = B.units.filter((o) => !o.dead && o.side === 'blue' && (!v.only || v.only.includes(o.name)));
    const free = who.filter((o) => !o.lead), pool = free.length ? free : who;
    const sent = pool.find((o) => o.woodwise) || pool.reduce((a, o) => (manhattan(o.x, o.y, x, y) < manhattan(a.x, a.y, x, y) ? o : a), pool[0]);
    if (sent === u && (!mine || manhattan(x, y, u.x, u.y) < manhattan(mine.x, mine.y, u.x, u.y))) mine = { x, y };
  }
  return mine;
}
/** who burns: every red unit, or only those whose look the scenario names (razeLook: raiders among an army that doesn't loot) */
const razes = (B, u) => !(B.razeLook && B.razeLook.length) || B.razeLook.includes(u.look);
/** where a named raider is headed (razeLook): the nearest place it may still burn, once the burning has begun. Raiders
 *  named for it want little else; an army that merely loots (no razeLook) only burns what it passes */
function raidOf(B, u) {
  if (u.side !== 'red' || !B.raze || B.turn < B.raze || !(B.razeLook && B.razeLook.length) || !razes(B, u)) return null;
  let best = null;
  for (const k of [...Object.keys(B.visits || {}), ...Object.keys(B.homes || {})]) {
    const i = +k, x = i % B.M.w, y = (i / B.M.w) | 0;
    if (B.M.t[i] !== 'v' || (B.visits[i] && B.visits[i].barred)) continue;
    if (!best || manhattan(x, y, u.x, u.y) < manhattan(best.x, best.y, u.x, u.y)) best = { x, y };
  }
  return best;
}
/** The place itself moves: tiles change (walls slide open). Occupied tiles are left alone. */
function shift(B, sh) {
  if (sh.wet) B.wet = true; // the weather has turned: bows hit worse (WET_BOW)
  const w = B.M.w, t = [...B.M.t], done = [];
  for (const [x, y] of sh.tiles) if (!unitAt(B, x, y)) { t[y * w + x] = sh.to || 'o'; done.push([x, y]); }
  B.M = { ...B.M, t: t.join('') };
  // the side's money runs out (unpay: its paymasters pay no one) or it stops holding its posts and comes on (rouse)
  if (sh.unpay) for (const v of B.units) if (v.side === sh.unpay) v.pays = 0;
  // rouse: a side (everyone leaves their posts) or a list of names (only they do: a lord who comes down to finish it himself)
  if (Array.isArray(sh.rouse)) { for (const v of B.units) if (sh.rouse.includes(v.name)) { v.stay = false; v.roused = true; } }
  else if (sh.rouse) { B.M = { ...B.M, hold: (B.M.hold || []).filter((s) => s !== sh.rouse) }; for (const v of B.units) if (v.side === sh.rouse) v.stay = false; }
  B.kf = {};
  B.threat = null;
  B.cache.clear();
  return { type: 'shift', tiles: done, to: sh.to || 'o', note: sh.note || null, id: sh.id || null };
}
/** Bring a wave of reinforcements onto the free tiles nearest r.at. They act from the next phase on. */
function arrive(B, r) {
  const { w, h } = B.M, ev = [];
  const free = [];
  for (let i = 0; i < w * h; i++) {
    const x = i % w, y = (i / w) | 0;
    if (COST.foot[B.M.t[i]] !== Infinity && !unitAt(B, x, y)) free.push([manhattan(x, y, r.at[0], r.at[1]), i]);
  }
  free.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  r.units.forEach((spec, k) => {
    if (!free[k]) return;
    const i = free[k][1], u = fromSpec(B, B.units.length, r.side, spec, i % w, (i / w) | 0);
    if (COST[CLASSES[u.cls].move][B.M.t[i]] === Infinity) return;
    u.moved = true;
    u.post = [u.x, u.y];
    u.lead = false;
    B.units.push(u);
    ev.push({ type: 'arrive', uid: u.id, note: k === 0 ? r.note : null });
  });
  B.threat = null;
  B.cache.clear();
  return ev;
}
export function endPhase(B) { const ev = endPhaseOf(B); if (B.over) releaseAll(B); return ev; }
function endPhaseOf(B) {
  if (B.side === 'blue' && B.levels) { // supports: the company's own turn ends; whoever stands side by side has spent it together
    const us = B.units.filter((u) => u.side === 'blue' && !u.dead && u.name && !u.guest); B.near = B.near || {};
    for (let i = 0; i < us.length; i++) for (let j = i + 1; j < us.length; j++) if (manhattan(us[i].x, us[i].y, us[j].x, us[j].y) === 1) { const k = [us[i].name, us[j].name].sort().join('|'); B.near[k] = (B.near[k] || 0) + 1; }
  }
  if (B.over) return [];
  for (const v of B.units) { v.moved = !!v.bound; v.canto = null; }
  B.ph = (B.ph || 0) + 1; // phases played: torches and flares burn out by it
  if (B.flares) B.flares = B.flares.filter((f) => f.until >= B.ph);
  B.side = B.side === 'blue' ? 'red' : 'blue';
  for (const v of B.units) if (v.side === B.side) v.exposed = false; // moving again: back into the fog
  if (B.side === B.first) B.turn++;
  B.threat = null;
  B.cache.clear();
  // hold rule: a unit that stood on the enemy keep through their whole phase takes it
  const raider = B.R.seize === 2 ? keepRaider(B, other(B.side)) : null;
  if (raider) {
    B.over = B.side;
    B.reason = 'seize';
    return [{ type: 'seize', uid: raider.id }];
  }
  if (B.turn > B.R.turnLimit) {
    if (B.escort) { const out = escorted(B).out; B.over = out ? 'blue' : 'red'; B.reason = out ? 'escape' : 'village'; return []; } // whoever is still in the wood scatters into it
    B.over = B.timeWin || 'draw';
    B.reason = B.timeWin ? 'survive' : 'time';
    return [];
  }
  const ev = [];
  if (B.winch && B.side === 'red') { ev.push(...crank(B)); if (B.over) return ev; } // whoever holds the winch through the company's phase turns it
  for (const sh of B.shifts) if (sh.turn === B.turn && (sh.side || 'blue') === B.side) ev.push(shift(B, sh));
  for (const r of B.reinforce) if (r.turn === B.turn && r.side === B.side) ev.push(...arrive(B, r));
  // a place on a clock (until: a turn): if nobody of the company has reached it by the enemy's phase that turn, it's gone
  if (B.side === 'red') for (const [k, v] of Object.entries(B.visits || {})) if (v.until && B.turn >= v.until) {
    delete B.visits[k]; (B.razedAt = B.razedAt || []).push(+k);
    ev.push({ type: 'lost', at: +k, title: v.title, note: v.lost }); lose(B, v.title);
  }
  if (B.fire && B.side === 'red') ev.push(...burn(B)); // the fire moves at the start of the enemy's phase, before anyone else
  scenarioEnds(B); if (B.over) return ev;
  if (B.star) {
    // the Star's light: whoever carries the regalia is heard; whoever carries none is burned
    for (const v of B.units) {
      if (v.dead || v.side !== B.side || v.tag === 'throne' || v.tag === 'king' || !inStar(B, v.x, v.y)) continue; // stone takes no harm from it
      if (regaliaOf(v)) { const n = Math.min(5, v.maxhp - v.hp); if (n) { v.hp += n; ev.push({ type: 'heal', src: null, dst: v.id, amt: n, hp: v.hp, by: 'star' }); } }
      else { const n = godGuards(B, v) ? 0 : Math.min(3, v.hp - 1); if (n > 0) { v.hp -= n; ev.push({ type: 'scorch', uid: v.id, amt: n, hp: v.hp }); } }
    }
  }
  if (B.R.economy) {
    const amt = incomeOf(B, B.side);
    B.gold[B.side] += amt;
    ev.push({ type: 'income', side: B.side, amt, gold: B.gold[B.side], villages: villagesOf(B, B.side) });
  }
  for (const v of B.units) {
    if (v.dead || v.side !== B.side || v.hp >= v.maxhp || !carries(v, 'ring')) continue;
    const n = Math.min(5 + (B.depth || 0), v.maxhp - v.hp);
    v.hp += n;
    ev.push({ type: 'heal', src: null, dst: v.id, amt: n, hp: v.hp, by: 'ring' });
  }
  // the well-lamp: whoever stands with its bearer (and the bearer) mends a little at the start of each phase
  for (const v of B.units) {
    if (v.dead || v.side !== B.side || v.hp >= v.maxhp) continue;
    if (!B.units.some((b) => !b.dead && b.side === v.side && carries(b, 'welllamp') && manhattan(b.x, b.y, v.x, v.y) <= 1)) continue;
    const n = Math.min(3, v.maxhp - v.hp);
    v.hp += n;
    ev.push({ type: 'heal', src: null, dst: v.id, amt: n, hp: v.hp, by: 'welllamp' });
  }
  if (B.R.fortHeal) {
    for (const v of B.units) {
      if (v.dead || v.side !== B.side || v.hp >= v.maxhp || !TERRAIN[tileAt(B, v.x, v.y)].heal) continue;
      if (B.R.siege && B.units.some((e) => !e.dead && e.side !== v.side && manhattan(e.x, e.y, v.x, v.y) === 1)) continue;
      const n = Math.min(v.maxhp - v.hp, Math.ceil(v.maxhp * B.R.fortHeal));
      v.hp += n;
      ev.push({ type: 'heal', src: null, dst: v.id, amt: n, hp: v.hp });
    }
  }
  return ev;
}

// ---------------------------------------------------------------- the winch (Cassiel's harbour chain)
/**
 * scenario.winch = { at: [x, y], turns, tag, note, done }: a blue unit standing on `at` when the company's phase ends
 * turns it once; after `turns` turns (not necessarily in a row) the chain is up. The reinforcements tagged `tag` stop
 * coming, and the battle is won (reason 'chain').
 */
function crank(B) {
  const W = B.winch, [x, y] = W.at, on = B.units.find((v) => !v.dead && v.side === 'blue' && v.x === x && v.y === y && v.tag !== 'folk');
  if (!on || W.n >= W.turns) return [];
  W.n++;
  const ev = [{ type: 'winch', uid: on.id, n: W.n, of: W.turns, note: W.n >= W.turns ? W.done || null : W.note ? W.note(W.n, W.turns) : null }];
  if (W.n >= W.turns) { B.reinforce = B.reinforce.filter((r) => r.tag !== W.tag); B.over = 'blue'; B.reason = 'chain'; }
  return ev;
}

// ---------------------------------------------------------------- fire (the Hollowwood)
/** what catches: woods and houses. Roads, open ground, water, stone and ash are the firebreaks. */
export const FLAMMABLE = new Set(['f', 'v']);
/** set tiles alight (only what can burn); returns the tiles that caught */
function ignite(B, tiles) {
  const t = B.M.t.split(''), lit = [];
  for (const i of tiles) if (FLAMMABLE.has(t[i])) { t[i] = 'b'; B.fire.age[i] = 0; lit.push(i); }
  if (lit.length) { B.M = { ...B.M, t: t.join('') }; B.kf = {}; B.threat = null; B.cache.clear(); }
  return lit;
}
/**
 * The fire's turn: scenario.fire = { turn, at: [[x, y]...], burn = 2, every = 1, dmg = 5, note, spreads }.
 * On `turn` it is lit at `at`. After that, every `every` turns, each burning tile catches the woods and houses next to
 * it, and a tile that has burned `burn` turns is ash. Whatever stood in a house it reaches is lost (a visit, a home).
 * Anyone standing in fire is scorched, never below 1 HP: it drives people out, it doesn't execute them. The woodwise
 * are not scorched. Played at the start of the enemy's phase (endPhase), so the company always sees where it is going.
 */
export function burn(B, quiet = false) {
  const F = B.fire, { w, h } = B.M, ev = [];
  if (!F || B.turn < F.turn) return ev;
  let lit = [];
  if (B.turn === F.turn && !F.started) { F.started = true; lit = ignite(B, F.at.map(([x, y]) => y * w + x)); if (F.note) ev.push({ type: 'fire', tiles: lit.map((i) => [i % w, (i / w) | 0]), note: F.note }); }
  else if ((B.turn - F.turn) % (F.every || 1) === 0) {
    const was = Object.keys(F.age).map(Number), next = new Set();
    for (const i of was) {
      const x = i % w, y = (i / w) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < w && ny < h) next.add(ny * w + nx); }
    }
    const t = B.M.t.split('');
    for (const i of was) if (++F.age[i] >= (F.burn || 2)) { t[i] = 'a'; delete F.age[i]; } // burned out
    B.M = { ...B.M, t: t.join('') };
    lit = ignite(B, [...next]);
    if (lit.length) ev.push({ type: 'fire', tiles: lit.map((i) => [i % w, (i / w) | 0]), note: null });
    B.kf = {}; B.threat = null; B.cache.clear();
  }
  for (const i of lit) {
    const v = B.visits && B.visits[i], hm = B.homes && B.homes[i];
    if (v || hm) {
      delete B.visits[i]; if (B.homes) delete B.homes[i];
      (B.razedAt = B.razedAt || []).push(i);
      ev.push({ type: 'lost', at: i, title: (v || hm).title, note: (v && v.lost) || `The fire reaches ${(v || hm).title.replace(/^The /, 'the ')}.`, by: 'fire' }); lose(B, (v || hm).title);
    }
  }
  if (!quiet) for (const u of B.units) {
    if (u.dead || u.woodwise || B.M.t[u.y * w + u.x] !== 'b') continue;
    const n = godGuards(B, u) ? 0 : Math.min(F.dmg || 5, u.hp - 1);
    if (n > 0) { u.hp -= n; ev.push({ type: 'scorch', uid: u.id, amt: n, hp: u.hp, by: 'fire' }); }
  }
  return ev;
}

/**
 * fire.burnsOn: felling the one who lit it doesn't put it out. When a battle is won by a blow, the fire plays on to the
 * turn limit (or until nothing is left alight), with nobody on the field to stop it: whatever it reaches is lost.
 */
export function burnOut(B) {
  const F = B.fire, ev = [], now = B.turn;
  if (!F) return ev;
  for (let t = B.side === 'blue' ? B.turn : B.turn + 1; t <= B.R.turnLimit; t++) {
    if (F.started && !Object.keys(F.age).length) break;
    B.turn = t;
    for (const e of burn(B, true)) ev.push({ ...e, after: true });
  }
  B.turn = now;
  return ev;
}

// ---------------------------------------------------------------- AI players
export const POLICIES = {
  // dark: in fog, how much unseen ground nearby is feared (0 = not at all; then it marches blind)
  // restraint: how much it minds waking the kings in stone (and, above 4, it won't strike one that's awake either)
  tactician: { label: 'Tactician', risk: 1, kill: 12, death: 14, terrain: 1, advance: 0.8, seize: 1, econ: 1, dark: 1, restraint: 8 },
  aggressive: { label: 'Aggressive', risk: 0.35, kill: 12, death: 6, terrain: 0.4, advance: 1.2, seize: 1.3, econ: 0.6, dark: 0.5, restraint: 2 },
  cautious: { label: 'Cautious', risk: 1.4, kill: 10, death: 20, terrain: 1.6, advance: 0.6, seize: 0.7, econ: 1.2, dark: 1.2, restraint: 12 },
  random: { label: 'Random', random: true },
};

/** Per foe of the side to move: the tiles it could strike next phase. Cached for the phase. */
function threatMaps(B) {
  if (B.threat) return B.threat;
  B.threat = foesOf(B, B.side).filter((e) => !weaponOf(e).heal && !e.stone).map((e) => ({ e, mask: attackCover(B, e) }));
  // in fog: a foe seen lately and since lost is still out there, about where it was
  for (const r of B.rumors || []) {
    if (B.turn - r.turn > 2) continue;
    const e = { ...B.units[r.id], x: r.x, y: r.y, hp: r.hp ?? B.units[r.id].hp, dead: false, hidden: false, ghost: true };
    if (!weaponOf(e).heal) B.threat.push({ e, mask: attackCover(B, e) });
  }
  return B.threat;
}
/**
 * In fog: for every tile, how much of the ground within striking distance (6 tiles) the side can't see, 0 to 1.
 * Standing at the edge of the dark is a risk; walking deep into it is a bigger one.
 */
function darkField(B) {
  const key = 'dark';
  let f = B.cache.get(key);
  if (f) return f;
  const { w, h, t } = B.M, m = B.sight, R = 6;
  f = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let n = 0, dark = 0;
    for (let dy = -R; dy <= R; dy++) {
      const yy = y + dy, k = R - Math.abs(dy);
      if (yy < 0 || yy >= h) continue;
      for (let xx = Math.max(0, x - k); xx <= Math.min(w - 1, x + k); xx++) {
        const j = yy * w + xx;
        if (COST.foot[t[j]] === Infinity) continue; // walls and water hide nobody
        n++;
        if (!m[j]) dark += 1 - (Math.abs(dy) + Math.abs(xx - x)) / (R + 1); // near dark counts more than far dark
      }
    }
    f[y * w + x] = n ? dark / n : 0;
  }
  B.cache.set(key, f);
  return f;
}
/**
 * What standing on tile i should cost u next phase: for the two foes that would hurt it most, their
 * expected damage minus u's expected counter. Negative when u wins the trade (a Warden on a fort).
 */
function threatAt(B, u, i, maps) {
  const ch = B.M.t[i], hits = [];
  for (const { e, mask } of maps) {
    if (e.dead || !mask[i]) continue;
    const key = `t${e.id},${u.id},${ch}`;
    let v = B.cache.get(key);
    if (v === undefined) {
      const f = forecastAt(B, e, tileAt(B, e.x, e.y), u, ch, rangeOf(B, e)[1]);
      const ev = (s) => (s ? hitChance(B.R, s.hit) * s.dmg * s.n : 0);
      v = ev(f.A) - 0.8 * ev(f.D);
      B.cache.set(key, v);
    }
    hits.push(v);
  }
  hits.sort((a, b) => b - a);
  return Math.max(-5, Math.min((hits[0] || 0) + Math.max(0, hits[1] || 0), u.hp * 1.5));
}
const FAR = 9999; // 'no route' in a distance field
/** Movement-cost distance from every tile to the nearest goal, ignoring units. */
function field(B, u, goals) {
  const { w, h, t } = B.M, cost = costOf(u);
  const dist = new Array(w * h).fill(FAR), q = [], qd = [];
  for (const g of goals) { const i = g.y * w + g.x; dist[i] = 0; heapPush(q, qd, i, 0); }
  while (q.length) {
    const [c, cd] = heapPop(q, qd);
    if (cd > dist[c] || cost[t[c]] === Infinity) continue;
    const cx = c % w, cy = (c / w) | 0;
    for (const [dx, dy] of DIRS) {
      const nx = cx + dx, ny = cy + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const n = ny * w + nx, nd = dist[c] + cost[t[c]];
      if (nd < dist[n]) { dist[n] = nd; heapPush(q, qd, n, nd); }
    }
  }
  return dist;
}
/** Distance to the enemy keep for u's movement type; terrain never changes, so it lives for the battle. */
function keepField(B, u) {
  const key = `${CLASSES[u.cls].move}>${u.side}`;
  if (!B.kf[key]) { const [x, y] = B.M.keeps[other(u.side)]; B.kf[key] = field(B, u, [{ x, y }]); }
  return B.kf[key];
}
/** Distance from `side`'s own keep for u's movement type. */
function homeField(B, u) {
  const key = `${CLASSES[u.cls].move}<${u.side}`;
  if (!B.kf[key]) { const [x, y] = B.M.keeps[u.side]; B.kf[key] = field(B, u, [{ x, y }]); }
  return B.kf[key];
}
/**
 * How `side` covers its keep this phase: `danger` is how many of its own moves the fastest foe needs to
 * reach it (ignoring blockers), and `garrison` the unit that stays within a move of home while danger is near.
 */
function keepWatch(B, side) {
  const key = `watch${side}`;
  let v = B.cache.get(key);
  if (v === undefined) {
    let danger = 99;
    for (const e of foesOf(B, side)) if (canSeize(B, e)) danger = Math.min(danger, keepField(B, e)[e.y * B.M.w + e.x] / e.mov);
    let garrison = null, gd = Infinity;
    for (const u of B.units) {
      if (u.dead || u.side !== side || weaponOf(u).heal) continue;
      const d = homeField(B, u)[u.y * B.M.w + u.x] / u.mov;
      if (d < gd) { gd = d; garrison = u.id; }
    }
    v = { danger, garrison };
    B.cache.set(key, v);
  }
  return v;
}
function cachedOdds(B, u, ch, e, d) {
  const key = `o${u.id},${u.hp},${u.eq},${e.id},${e.hp},${e.eq},${ch},${d}`;
  let o = B.cache.get(key);
  if (!o) {
    o = odds(B, forecastAt(B, u, ch, e, tileAt(B, e.x, e.y), d), u.hp, e.hp);
    B.cache.set(key, o);
  }
  return o;
}
function planUnit(B, u, P, foes, maps) {
  if (B.winch && !u.__winch && u.side === 'blue' && u.x === B.winch.at[0] && u.y === B.winch.at[1] && B.winch.n < B.winch.turns) { // on the winch: keep turning it
    const o = planUnit(B, { ...u, mov: 0, canto: null, __winch: true }, P, foes, maps); return o ? { ...o, uid: u.id } : o; // stays put, and still strikes whoever comes beside it
  }
  if (u.tag === 'folk' || (B.escort && u.carrying != null && B.units[u.carrying].tag === 'folk')) P = { ...P, risk: Math.min(P.risk ?? 1, 0.5), advance: Math.max(P.advance ?? 1, 1.4) }; // the Folk are told to go, and they go
  const w = B.M.w, r = reach(B, u), cls = CLASSES[u.cls], healer = weaponOf(u).heal;
  // a foe whose talk "comes": once it will listen, it lowers its weapon and walks to meet the one it would listen to
  // (Seraphine at Crownfall, coming to talk once she is losing). Its army fights on.
  if (u.talk && u.talk.comes && willListen(u)) {
    const by = B.units.find((v) => !v.dead && v.side !== u.side && v.name === u.talk.by);
    if (by) {
      const g = field(B, u, [{ x: by.x, y: by.y }]); let to = u.y * w + u.x;
      for (const i of r.tiles) if (g[i] < g[to]) to = i;
      return { uid: u.id, to, kind: 'wait', gain: 0, dist: g[to] };
    }
  }
  const friends = B.units.filter((v) => !v.dead && v.side === u.side && v !== u && !weaponOf(v).heal);
  let goal;
  const holding = (B.M.hold.includes(u.side) && !u.roused) || !!u.stay;
  if (holding) {
    // a holding army returns to its posts; it still strikes whatever comes within reach
    const key = `post${u.id}`;
    goal = B.kf[key] || (B.kf[key] = field(B, u, [{ x: u.post[0], y: u.post[1] }]));
  } else if (B.escort && u.carrying != null && B.units[u.carrying].tag === 'folk') {
    // whoever carries one of the escorted goes for the way out, before anything else, a mender too
    goal = field(B, u, [errandOf(B, u)]);
  } else if (healer && friends.length) {
    // Sanctuary: Ansel goes where the wounded are, since his heal reaches everyone near him
    const hurt = artOf(u) === 'sanctuary' ? friends.filter((v) => v.hp < v.maxhp) : [];
    goal = field(B, u, hurt.length ? hurt : friends);
  } else if ((B.escort && (u.tag === 'folk' || (u.carrying != null && B.units[u.carrying].tag === 'folk'))) || (B.ways && B.ways.some((wy) => !wy.open && wy.by === u.name)) || (B.winch && u.side === 'blue' && errandOf(B, u))) {
    // people being taken out go for the way out; whoever knows the ways goes to open the next one (errandOf)
    const to = errandOf(B, u); goal = to ? field(B, u, [to]) : field(B, u, foes);
  } else if (!holding && raidOf(B, u)) {
    // a raider named for it goes for the nearest thing it may still burn (razeLook), and fights what is in its way
    goal = field(B, u, [raidOf(B, u)]);
  } else if (P.errands && errandOf(B, u)) {
    // a player's errand (the harness's stand-in for someone who read the goal): people who will come out only for
    // certain of the company are fetched by one of them, not the one leading
    goal = field(B, u, [errandOf(B, u)]);
  }
  else {
    const key = `g${CLASSES[u.cls].move}:${foes.map((e) => e.id).join(',')}`;
    goal = B.cache.get(key);
    if (!goal) {
      // in fog: also the places foes were last seen, and failing all else the enemy keep
      const [kx, ky] = B.M.keeps[other(u.side)];
      const aims = B.rumors ? [...foes, ...B.rumors, ...(foes.length || B.rumors.length ? [] : [{ x: kx, y: ky }])] : foes;
      goal = field(B, u, aims);
      B.cache.set(key, goal);
    }
  }
  const push = P.advance * (1 + B.turn / 8); // impatience grows, so cautious armies don't stall forever
  // the objective: drift toward the enemy keep, take it, and stand on your own when a foe could reach it
  const S = B.R.seize, ws = holding || !canSeize(B, u) ? 0 : P.seize ?? 1, kf = S ? keepField(B, u) : null;
  // a commander is the army: it moves as if every threat counts double
  // a commander is the army; a unit the battle says must live counts the same
  const lead = (B.R.commander && u.lead) || (B.protect || []).includes(u.name), care = lead && !u.roused ? 5 : 1; // a roused lord has stopped minding his own skin
  const ek = S ? keepOf(B, other(u.side)) : -1, hk = S ? keepOf(B, u.side) : -1, watch = S ? keepWatch(B, u.side) : null, guard = S && watch.danger <= 1;
  const hf = watch && watch.garrison === u.id && watch.danger <= 2 && !u.roused ? homeField(B, u) : null;
  // in fog: unseen ground near a tile might hide anything; a sturdy unit minds it less than a frail one
  const dark = B.sight && P.dark ? darkField(B) : null, fear = dark ? P.dark * 20 * Math.min(1, 12 / Math.max(1, u.def + u.res / 2 + u.hp / 4)) : 0;
  // a prisoner in chains is left alone by the enemy; one the battle says must live is not freed into a crossfire, but
  // once the company can cover her (a player waits for that: the Square, with a company strong enough to free her on turn 1)
  const chains = B.units.filter((v) => v.bound && !v.dead && v.side === u.side).map((v) => ({ v, ok: !(B.protect || []).includes(v.name) || threatAt(B, v, v.y * w + v.x, maps) < v.hp * 0.6 }));
  const pos = (i) => {
    const T = TERRAIN[B.M.t[i]];
    let s = -push * 0.6 * goal[i] * (lead ? 0.5 : 1) - care * P.risk * 0.5 * threatAt(B, u, i, maps) + P.terrain * 0.6 * (T.def + T.avo / 10);
    if (dark) s -= care * P.risk * fear * dark[i] * (T.cover ? 0.7 : 1);
    if (S) {
      s -= ws * push * 0.3 * kf[i];
      if (i === ek && ws) s += S === 1 ? 1000 : 30 * ws;
      if (i === hk && guard) s += 25 * (P.seize ?? 1);
      if (hf) s -= 5 * Math.max(0, hf[i] - u.mov); // the garrison stays within a move of home
    }
    if (B.visits && B.visits[i] && !B.visits[i].hidden && u.side === 'blue' && mayVisit(B.visits[i], u)) s += (B.visits[i].kindle ? 30 : 12) * (lead ? 0.5 : 1) * (P.visit ?? 1); // someone is waiting to talk (or a wick to light)
    else if (B.visits && B.visits[i] && B.visits[i].kindle && u.side === 'blue') s -= 30; // don't stand on a wick only someone else can light
    for (const c of chains) if (manhattan(c.v.x, c.v.y, i % w, (i / w) | 0) === 1) s += c.ok ? 40 : -25; // strike off the chains (when she can live through it)
    if (u.side === 'blue' && !B.leave && B.units.some((v) => v.stone && !v.dead && manhattan(v.x, v.y, i % w, (i / w) | 0) === 1)) s -= P.restraint ?? 8; // don't stop beside a king in stone
    if (B.star && !regaliaOf(u) && u.tag !== 'throne' && inStar(B, i % w, (i / w) | 0)) s -= 2; // the light burns
    if (B.raze && B.turn >= B.raze && B.visits && ((B.visits[i] && !B.visits[i].barred) || (B.homes && B.homes[i])) && u.side === 'red' && B.M.t[i] === 'v' && !holding && razes(B, u)) s += B.razeLook.length ? 30 : 8; // the hunters' orders: burn it all (raiders named for it want little else)
    // ground that pays: villages bring gold every turn, forts and castles let you recruit
    if (B.R.economy && !holding && CAPTURE.has(B.M.t[i]) && B.own[i] !== u.side) s += (P.econ ?? 1) * (B.M.t[i] === 'v' ? 10 : 7) * (lead ? 0.3 : 1);
    return s;
  };
  let wait = null;
  for (const i of r.tiles) {
    const s = pos(i);
    if (!wait || s > wait.score) wait = { uid: u.id, to: i, kind: 'wait', score: s };
  }
  if (u.canto != null) return { ...wait, gain: 0, dist: goal[u.y * w + u.x] }; // Breach: the blow is struck, now get clear
  const art = artOf(u);
  let best = wait;
  for (const i of r.tiles) {
    const x = i % w, y = (i / w) | 0, p = pos(i);
    if (healer) {
      for (const t of B.units) {
        if (t.dead || t.side !== u.side || t === u || t.hp >= t.maxhp || !canMend(u, t, x, y)) continue;
        const more = art === 'sanctuary' ? sanctuaryOf(B, u, x, y, t).reduce((n, v) => n + healAmount(B, u, v) + (v.hp / v.maxhp < 0.5 ? 4 : 0), 0) : 0;
        const s = healAmount(B, u, t) * 1.2 + (t.hp / t.maxhp < 0.5 ? 6 : 0) + more + p;
        if (s > best.score) best = { uid: u.id, to: i, kind: 'heal', target: t.id, score: s };
      }
      continue;
    }
    for (const e of foes) {
      if (!mayStrike(B, u, x, y, e)) continue; // Ysolde holds the line: beside her, she is the only one to strike
      if (e.talk && !e.talk.wounded && B.units.some((v) => !v.dead && v.side === u.side && v.name === e.talk.by)) continue; // someone is coming to talk to it
      if (e.bound) continue; // a prisoner in chains is worth more alive
      const listen = e.talk && e.talk.wounded && B.units.some((v) => !v.dead && v.side === u.side && v.name === e.talk.by); // she'll listen once she's losing: wound her, don't kill her
      if (e.stone) continue; // a king in stone, asleep: nobody's business to wake
      if (e.tag === 'king' && u.side === 'blue' && (P.restraint ?? 8) > 4) continue; // awake, and still a king: only the reckless break one
      const d = manhattan(e.x, e.y, x, y);
      for (const k of armsFor(B, u, d)) {
      const eq0 = u.eq;
      u.eq = k;
      const o = cachedOdds(B, u, B.M.t[i], e, d);
      u.eq = eq0;
      // felling the enemy commander wins outright; losing ours loses
      const vE = (CLASSES[e.cls].value / 10) * (B.R.commander && e.lead ? 6 : (B.protect || []).includes(e.name) ? 3 : 1) * (B.depth ? 1 + 0.4 * regaliaOf(e) : 1), vU = (cls.value / 10) * (lead ? 8 : 1);
      // a foe holding our keep wins at the start of its phase unless it falls now
      const raid = S === 2 && e.y * w + e.x === hk ? 60 * o.kill + 45 * Math.min(1, o.dealt / e.hp) : 0;
      // a foe blocking their own keep is the door to winning by seizure: break it
      const door = S && e.y * w + e.x === ek ? 25 * o.kill + 15 * Math.min(1, o.dealt / e.hp) : 0;
      // the Boathook: worth most against someone who means to stay put (a boss on his keep, a paymaster in his ring)
      // (dragging a paid soldier out of the ring, or the paymaster away from his men, is worth more than a few points of damage)
      const hook = WEAPONS[u.items[k].id].pull && o.kill < 0.9 ? (1 - o.kill) * (e.pays ? 12 : isPaid(B, e) ? 8 : e.boss || e.stay ? 5 : 0) : 0;
      const s = o.dealt * vE + P.kill * o.kill * vE - P.risk * (o.taken + P.death * o.die * vU) + raid + door + hook + p - (listen ? 40 * o.kill * vE : 0);
      if (s > best.score) best = { uid: u.id, to: i, kind: 'attack', target: e.id, weapon: k, score: s };
      }
    }
  }
  // buy a sellsword: worth a good strike and more, while the purse holds; less once it's running low
  if (!healer && B.R.economy && B.units.some((t) => t.price && !t.dead && t.side !== u.side)) for (const i of r.tiles) {
    const x = i % w, y = (i / w) | 0;
    for (const t of bribeTargets(B, u, x, y)) {
      const s = 30 + (CLASSES[t.cls].value / 10) * 10 * (t.hp / t.maxhp) - (t.price / Math.max(1, B.gold[u.side])) * 10 + pos(i);
      if (s > best.score) best = { uid: u.id, to: i, kind: 'bribe', target: t.id, score: s };
    }
  }
  // talk a waiting foe over to our side: worth more than any strike (a healer too: Ansel and the Precentor, at the capital)
  for (const i of r.tiles) {
    const x = i % w, y = (i / w) | 0;
    for (const t of talkTargets(B, u, x, y)) {
      const s = 60 + pos(i);
      if (s > best.score) best = { uid: u.id, to: i, kind: 'talk', target: t.id, score: s };
    }
  }
  // Rally: an ally who has acted acts again; worth what that ally would do with the second action
  if (art === 'rally') {
    for (const t of B.units) {
      if (t.dead || t === u || t.side !== u.side || !t.moved || t.bound) continue;
      t.moved = false; const tp = planUnit(B, t, P, foes, maps); t.moved = true;
      const val = tp.gain + 2;
      if (val <= 2) continue;
      for (const i of r.tiles) {
        if (manhattan(i % w, (i / w) | 0, t.x, t.y) !== 1) continue;
        const s = pos(i) + val;
        if (s > best.score) best = { uid: u.id, to: i, kind: 'rally', target: t.id, score: s };
      }
    }
  }
  // Insight: mark the foe the most allies still to act can strike; the bigger the foe, the more it's worth
  if (art === 'insight' && foes.length) {
    const them = B.units.filter((v) => !v.dead && v !== u && v.side === u.side && !v.moved && !weaponOf(v).heal).map((v) => attackCover(B, v));
    if (them.length) for (const e of foes) {
      if (isMarked(B, e)) continue;
      const n = them.reduce((k, m) => k + m[e.y * w + e.x], 0);
      if (!n) continue;
      const vE = (CLASSES[e.cls].value / 10) * (e.boss || (B.R.commander && e.lead) ? 2 : 1);
      for (const i of r.tiles) {
        const d = manhattan(i % w, (i / w) | 0, e.x, e.y);
        if (d < 1 || d > ARTS.tamsin.reach) continue;
        const s = pos(i) + 7 * Math.min(n, 3) * vE; // about what +3 damage and +15 hit add to an ally's blows
        if (s > best.score) best = { uid: u.id, to: i, kind: 'mark', target: e.id, score: s };
      }
    }
  }
  // in fog with nothing in sight: fire a flare, or light a torch where the dark is thickest
  if (dark && !foes.length) {
    const flare = itemSlots(u).find((k) => ITEMS[u.items[k].id].flare);
    const torch = itemSlots(u).find((k) => ITEMS[u.items[k].id].torch);
    const lit = (B.flares || []).some((f) => f.side === u.side);
    if (flare != null && !lit) { const s = wait.score + 12; if (s > best.score) best = { uid: u.id, to: wait.to, kind: 'item', item: flare, score: s }; }
    else if (torch != null && !isLit(B, u) && !lead && dark[wait.to] > 0.3) { const s = wait.score + 4; if (s > best.score) best = { uid: u.id, to: wait.to, kind: 'item', item: torch, score: s }; }
  }
  // drink a vulnerary where it would otherwise just wait, if the wound is worth it
  const potion = itemSlots(u).find((k) => ITEMS[u.items[k].id].heal);
  if (potion != null && u.hp < u.maxhp && !waitingToTalk(B, u, wait.to)) {
    const n = Math.min(u.maxhp - u.hp, ITEMS[u.items[potion].id].heal);
    const s = wait.score + n * 1.1 * (lead ? 2 : 1) + (u.hp / u.maxhp < 0.5 ? 6 : 0) - 4;
    if (s > best.score) best = { uid: u.id, to: wait.to, kind: 'item', item: potion, score: s };
  }
  return { ...best, gain: best.score - wait.score, dist: goal[u.y * w + u.x] };
}
/** A foe who will only listen once losing (talk.wounded) does not drink its wounds away while the one it would listen to
 *  can reach it next phase: it is waiting to be talked to (Seraphine at Crownfall, waiting for Wren). at: the tile it
 *  would stand on. */
export function waitingToTalk(B, u, at = u.y * B.M.w + u.x) {
  if (!u.talk || !u.talk.wounded || !willListen(u)) return false;
  const w = B.M.w, x = at % w, y = (at / w) | 0;
  const by = B.units.find((v) => !v.dead && v.side !== u.side && v.name === u.talk.by); if (!by) return false;
  return reach(B, by).tiles.some((i) => inCall(u, manhattan(i % w, (i / w) | 0, x, y)));
}
function randomAction(B, u) {
  const w = B.M.w, r = reach(B, u), to = r.tiles[Math.floor(rand(B) * r.tiles.length)];
  const x = to % w, y = (to / w) | 0, heal = weaponOf(u).heal;
  const opts = B.units.filter((v) => !v.dead && (heal ? v.side === u.side && v !== u && v.hp < v.maxhp && canMend(u, v, x, y) : v.side !== u.side && canHit(B, u, manhattan(v.x, v.y, x, y))));
  if (opts.length && rand(B) < 0.8) return { uid: u.id, to, kind: heal ? 'heal' : 'attack', target: opts[Math.floor(rand(B) * opts.length)].id };
  return { uid: u.id, to, kind: 'wait' };
}
/**
 * What to buy: the class whose expected trades against the foes now on the field are best per gold,
 * placed at the keep if it is threatened, else at the site nearest the enemy. Null if nothing to buy.
 */
function planRecruit(B, P) {
  const side = B.side, sites = recruitSites(B, side);
  if (!sites.length || armySize(B, side) >= B.cap[side]) return null;
  const gold = B.gold[side], foes = foesOf(B, side);
  const ev = (st) => (st ? hitChance(B.R, st.hit) * st.dmg * st.n : 0);
  const mine = B.units.filter((v) => !v.dead && v.side === side);
  let best = null;
  for (const c of CLASS_IDS) {
    if (CLASSES[c].cost > gold) continue;
    let score;
    if (WEAPONS[CLASSES[c].w].heal) score = mine.some((v) => weaponOf(v).heal) || mine.length < 4 ? -1 : 6;
    else {
      const t = makeUnit(-1, side, c, 0, 0, KITS[B.R.kits]?.[c] || []);
      score = 0;
      for (const e of foes) {
        const [lo, hi] = rangeOf(B, t);
        let d = lo;
        for (let k = lo; k <= hi; k++) if (!canHit(B, e, k)) d = k;
        const f = forecastAt(B, t, '.', e, '.', d);
        score += ev(f.A) - 0.8 * ev(f.D);
      }
      score = (score / Math.max(1, foes.length)) * 10;
    }
    score = score / (CLASSES[c].cost / 100);
    if (!best || score > best.score) best = { cls: c, score };
  }
  if (!best || best.score <= 0) return null;
  const keep = keepOf(B, side), threatened = B.R.seize && keepWatch(B, side).danger <= 2;
  let at = threatened && sites.includes(keep) ? keep : null;
  if (at == null) {
    let bd = Infinity;
    for (const i of sites) {
      const x = i % B.M.w, y = (i / B.M.w) | 0;
      const d = Math.min(...foes.map((e) => manhattan(e.x, e.y, x, y)));
      if (d < bd) { bd = d; at = i; }
    }
  }
  return { kind: 'recruit', cls: best.cls, to: at };
}
/** The AI's next action for the side to move, or null when every unit has acted. */
export function aiAction(B, P) {
  return B.over ? null : aiPlan(darkFor(B, B.side) ? view(B, B.side) : B, P);
}
function aiPlan(B, P) {
  if (B.over) return null;
  if (B.R.economy && !P.random) { const r = planRecruit(B.real || B, P); if (r) return r; } // a castle's own tile is never in doubt
  const mine = B.units.filter((v) => !v.dead && v.side === B.side && !v.moved && !v.stone); // the kings in stone sleep
  if (!mine.length) return null;
  if (P.random) return randomAction(B, mine[Math.floor(rand(B) * mine.length)]);
  // the marching horn: the AI calls its friends once the fighting has started (its second phase on)
  if (B.turn >= 2) { const h = mine.find((u) => canHorn(B, u)); if (h) return { uid: h.id, to: h.y * B.M.w + h.x, kind: 'horn' }; }
  // an escort's way out: whoever can step off the field with one of the Folk (or as one) does, before anything else (a
  // player always would; without this the simulated company stood beside the exit trading blows: the Upper Ferry)
  if (B.escort && (B.escort.exit || []).length) {
    const out = new Set(B.escort.exit.map(([x, y]) => y * B.M.w + x));
    for (const u of mine) {
      if (u.tag !== 'folk' && !(u.carrying != null && B.units[u.carrying].tag === 'folk')) continue;
      const to = reach(B, u).tiles.find((i) => out.has(i));
      if (to != null) return { uid: u.id, to, kind: 'wait' };
    }
  }
  const foes = foesOf(B, B.side).filter((v) => !v.stone), maps = threatMaps(B);
  let best = null;
  for (const u of mine) {
    const plan = planUnit(B, u, P, foes, maps);
    // act where it helps most first; units that only reposition go last, front-most first
    const pri = plan.kind === 'wait' ? -1000 - plan.dist : plan.kind === 'mark' && plan.gain > 0 ? 1e6 + plan.gain : plan.gain; // a mark is only worth anything before the blows land
    if (!best || pri > best.pri) best = { ...plan, pri };
  }
  return { uid: best.uid, to: best.to, kind: best.kind, target: best.target, weapon: best.weapon, item: best.item };
}

// ---------------------------------------------------------------- simulation
export function randomArmy(rng, n = 6, tier = 'base') {
  const ids = TIERS[tier] || CLASS_IDS;
  return Array.from({ length: n }, () => ids[Math.floor(rng() * ids.length)]);
}
/** Play one AI-vs-AI battle to the end and return its record. */
export function playOut({ map = 'ford', blue, red, pBlue, pRed, rules, seed, tag }) {
  const B = newBattle({ map, blue, red, rules, seed });
  const P = { blue: POLICIES[pBlue], red: POLICIES[pRed] };
  while (!B.over) {
    const a = aiAction(B, P[B.side]);
    if (a) apply(B, a);
    else endPhase(B);
  }
  return {
    winner: B.over, reason: B.reason, first: B.first, aSide: tag, recruits: B.recruits.blue + B.recruits.red, turns: Math.min(B.turn, B.R.turnLimit), cover: B.cover, ends: B.ends,
    units: B.units.map((u) => ({ side: u.side, cls: u.cls, dealt: u.st.dealt, kills: u.st.kills, healed: u.st.healed, alive: !u.dead })),
  };
}
/**
 * One seed, played twice with the armies swapped, so first-move advantage and map side cancel out
 * when comparing armies or policies. Army X always plays policy A.
 */
export function simulatePair({ seed, map = 'ford', armies = 'random', tier = 'base', policies = ['tactician', 'tactician'], rules = {}, setup }) {
  const rng = makeRng(seed * 7919 + 17), M = buildMap(map), n = Math.min(M.deploy.blue.length, M.deploy.red.length);
  let Xa, Ya;
  if (armies === 'random') { Xa = randomArmy(rng, n, tier); Ya = randomArmy(rng, n, tier); }
  else if (armies === 'mirror') { Xa = randomArmy(rng, n, tier); Ya = Xa; }
  else if (armies === 'map') { Xa = M.armies.blue; Ya = M.armies.red; }
  else { Xa = setup.blue; Ya = setup.red; }
  const [pA, pB] = policies;
  return [
    playOut({ map, blue: Xa, red: Ya, pBlue: pA, pRed: pB, rules, seed, tag: 'blue' }),
    playOut({ map, blue: Ya, red: Xa, pBlue: pB, pRed: pA, rules, seed, tag: 'red' }),
  ];
}
export function summarize(recs) {
  const n = recs.length || 1;
  let first = 0, draw = 0, turns = 0, cover = 0, ends = 0, aWin = 0, seized = 0, felled = 0, recruits = 0;
  const cls = Object.fromEntries(Object.keys(CLASSES).map((c) => [c, { apps: 0, score: 0, dealt: 0, kills: 0, healed: 0, alive: 0 }]));
  for (const r of recs) {
    if (r.reason === 'seize') seized++;
    if (r.reason === 'commander') felled++;
    recruits += r.recruits || 0;
    if (r.winner === 'draw') draw++;
    else if (r.winner === r.first) first++;
    turns += r.turns;
    cover += r.cover;
    ends += r.ends;
    aWin += r.winner === 'draw' ? 0.5 : r.winner === r.aSide ? 1 : 0;
    for (const u of r.units) {
      const c = cls[u.cls];
      c.apps++;
      c.score += r.winner === 'draw' ? 0.5 : r.winner === u.side ? 1 : 0;
      c.dealt += u.dealt;
      c.kills += u.kills;
      c.healed += u.healed;
      c.alive += u.alive ? 1 : 0;
    }
  }
  const classes = {};
  for (const [k, c] of Object.entries(cls)) {
    if (!c.apps) continue;
    classes[k] = { units: c.apps, win: c.score / c.apps, dealt: c.dealt / c.apps, kills: c.kills / c.apps, healed: c.healed / c.apps, survive: c.alive / c.apps };
  }
  const wins = Object.values(classes).map((c) => c.win);
  return {
    games: recs.length, first: first / n, second: (recs.length - first - draw) / n, draw: draw / n, turns: turns / n,
    cover: ends ? cover / ends : 0, aWin: aWin / n, seized: seized / n, felled: felled / n, recruits: recruits / n, spread: wins.length ? Math.max(...wins) - Math.min(...wins) : 0, classes,
  };
}
/**
 * Combat lab: class A strikes first, then they trade full exchanges in the open until one falls
 * (10 rounds, then a draw). Each side picks the range where the other can't strike back, if it has one.
 */
export function duels(rules = {}, trials = 300, seed = 1, tier = 'base') {
  const ids = (TIERS[tier] || CLASS_IDS).filter((c) => !WEAPONS[CLASSES[c].w].heal);
  const B = { R: { ...RULES, ...rules }, rng: makeRng(seed), dice: null };
  const pickDist = (a, d) => {
    const [lo, hi] = rangeOf(B, a);
    for (let k = lo; k <= hi; k++) if (!canHit(B, d, k)) return k;
    return lo;
  };
  const table = {};
  for (const a of ids) {
    table[a] = {};
    for (const d of ids) {
      let win = 0, drawn = 0;
      for (let t = 0; t < trials; t++) {
        const A = makeUnit(0, 'blue', a, 0, 0), D = makeUnit(1, 'red', d, 0, 0);
        let round = 0;
        for (; round < 20 && !A.dead && !D.dead; round++) {
          const [att, def] = round % 2 ? [D, A] : [A, D];
          exchange(B, att, def, forecastAt(B, att, '.', def, '.', pickDist(att, def)));
        }
        if (D.dead) win++;
        else if (!A.dead) drawn++;
      }
      table[a][d] = { win: win / trials, draw: drawn / trials };
    }
  }
  return { ids, table };
}
