// Avel, written down once (docs/DIRECTION.md, "The Avel vertical slice"; the C2 layout, approved Dec 15). The College
// of Avel, twenty years after Aldren burned the city: the ruined town west of the run, the College on its terraces east
// of it, one bridge and two fords between. Both Avel battles (Sanctuary at dusk, the Nine Lamps the next night), the
// College hub and the painter read this module and nothing else. They name places (places.greatHall, crossings.bridge),
// never coordinates of their own, and nothing here is carried from an older map: this is Avel's only geography.
// Pure data: no window, no art.
//   . grass  f birch (burns)  ~ the run (deep)  = the bridge  s a ford (foot 3, armour 4, never a horse)
//   o the old stone (flagstones: never burned)  v the College's timber halls (they burn)  # walls, old and ruined
//   T a lamp on its plinth  F the reading room  C the stair-house  - the Avel road  h the east terraces (vines)
//   r ash, where a hall was (the next night)

export const ROWS = [
  '.....fffffff~~fffffffffffffffff.', // 0  birch to the north
  '.fffffffffff~~fffffffffffffffff.', // 1
  'fffffff.....~................hhh', // 2
  'fff........ss..vvvvvvvvvv....hhh', // 3  the north ford; the great hall
  'ff..oooo..#~~##vvvvvvvvvv....hhh', // 4  the chapel's footing; the bell tower
  '...#oooo...~~##vvvvvvvvvvff..hhh', // 5
  '....ooooo..~~##vvooooooooff..hhh', // 6  the hall's porch and terrace
  'ff#..##ooo..~##oo#########f#.hhh', // 7  the retaining wall; the great stair
  'ff#ooooooo..~..oo.......vvf#.hhh', // 8  the library's north end
  'ff#.........~~#oo..ooooovvf#.hhh', // 9
  '...#.....ooo==ooTo#o....vvfoCC..', // 10 the bridge; the forecourt and the north lamp; the stair-house
  '---ooooooooo==ooooooFFFoooooCC--', // 11 the Avel road, the processional way, the reading room, the east road
  '...#....ooo.~~#####.FFF.vvf#..hh', // 12 the west range
  'ff.##..o...o~~...##.....vvf#..hh', // 13 the physic garden
  'ff#....o....~~...##o....vvffffff', // 14
  '..#....o...o~~...####o##vvffffff', // 15 the south range and its door
  '....ovvvoooo~~...####o##vvffffff', // 16 the Veyrian hall
  '.....vvv....ss....oooT....ffffff', // 17 the south ford; the south lamp
  'fff..vvv....~..o####oovvvvffffff', // 18 the refectory; the east hall
  'fffffooo...~~..o####oovvvvffffff', // 19
  'ffffffffff.~.##.ooooo...##ffffff', // 20 the workshop; the storehouse
  'ffffffffff~~..............ffffff', // 21 the kitchen garden
  'ffffffffff~~.ffffffffff...ffffff', // 22 the orchard
  'ffffffffff~..ffffffffff...ffffff', // 23
  'fffffffff~~..ffffffffff...ffffff', // 24
  'fffffffff~~..ffffffffff...ffffff', // 25
];
export const TW = 32, TH = 26;

// ---------------------------------------------------------------- the named places
/** The College's buildings and landmarks. A hall's `key` is the account kept in it (charter.js ACCOUNTS; the save
 *  remembers burned halls by it), `account` the tile the account lies on, `hide` the room that still stands the next
 *  night with people in it. Fire steps (from fire.line, a tile a turn): both east accounts at 6. The great hall and the
 *  Veyrian hall the fire never reaches; only a torch burns them */
export const places = {
  greatHall: { name: "the crown's hall", key: 'chronicle', account: [19, 5], hide: [15, 4] },
  library: { name: 'the chapel-library', key: 'scripture', account: [24, 13] },
  veyrianHall: { name: 'the Veyrian hall', key: 'veyrian', account: [6, 16] },
  eastHall: { name: 'the east hall', key: 'letter', account: [23, 18], hide: [22, 18] },
  readingRoom: { name: 'the reading room', at: [21, 11], census: [20, 12] }, // the census roll on its shelf (Rook)
  stairHouse: { name: 'the stair-house', at: [28, 11] },
  northLamp: { name: 'the north lamp', at: [16, 10] }, // on the forecourt's old stone: Tamsin's scorch lines too
  southLamp: { name: 'the south lamp', at: [21, 17] },
  cisternWheel: { name: 'the cistern wheel', at: [23, 11] }, // beside the reading-room door
  forecourt: { name: 'the forecourt', at: [15, 11] },
};
/** the only ways over the run */
export const crossings = {
  bridge: [[12, 10], [13, 10], [12, 11], [13, 11]],
  northFord: [[11, 3], [12, 3]],
  southFord: [[12, 17], [13, 17]],
};
/** where people come in */
export const gates = {
  road: [0, 11], // the Avel road, from the west
  west: [3, 11], // the old gate on the processional way
  northWest: [2, 6], southWest: [2, 16], // gaps in the old west wall the guides know
  eastGate: [27, 11], eastRoad: [31, 11], // through the College's east wall, past the stair-house
  terraces: [28, 4], // down off the east terraces
};
const range = (x0, x1, y0, y1) => { const out = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push([x, y]); return out; };
/** the fire: lit in the birch south-east of the College on its turn; the cistern floods the belt it would come up
 *  through (between the library and the east wall, and on along the east hall), and then only a torch reaches them */
export const fire = {
  line: [[29, 14], [29, 15], [29, 17], [29, 18], [29, 20], [29, 21], [29, 23], [29, 24]],
  cistern: range(26, 26, 12, 19),
};
/** the battle's names for its tiles (the place under the cursor) */
export const NAMES = {
  ...Object.fromEntries(Object.values(places).flatMap((p) => [p.account, p.at].filter(Boolean).map((t) => [`${t}`, p.name.replace(/^the /, 'The ')]))),
  ...Object.fromEntries(Object.values(crossings).flatMap((ts, k) => ts.map((t) => [`${t}`, ['The bridge', 'The north ford', 'The south ford'][k]]))),
  [`${gates.road}`]: 'The Avel road', [`${gates.west}`]: 'The west gate', [`${gates.northWest}`]: 'The north-west gate', [`${gates.southWest}`]: 'The south-west gate',
  [`${gates.eastGate}`]: 'The east gate', [`${gates.eastRoad}`]: 'The east road', [`${gates.terraces}`]: 'The terraces',
};

// ---------------------------------------------------------------- the battles' own ground and armies
/** Sanctuary: the company in off the Avel road at the west gate; the Inquisitor on the stair-house, torch-bearers by the
 *  library and the east hall, the rest on the quad and the terrace, one already on the forecourt (chapter red order:
 *  Calder, duelist, reaver, reaver, archer, warden, the paymaster, duelist, arcanist, archer) */
export const SANCTUARY = {
  deploy: {
    blue: [[4, 11], [5, 11], [4, 10], [4, 12], [5, 10], [5, 12], [6, 11], [6, 10], [6, 12]],
    red: [[28, 11], [26, 11], [24, 11], [24, 17], [23, 9], [23, 13], [15, 11], [20, 6], [19, 14], [27, 20]],
  },
  keep: { blue: [4, 11], red: [28, 11] },
  caches: [{ at: [8, 8], title: 'A fallen shelf', item: 'elixir', text: 'Under a shelf that fell twenty years ago: a physician\'s flask, still stoppered. The lantern finds what the fire missed.' }],
};
/** The Nine Lamps: the company round the reading room; the hunters in the dark on the run's west bank and in the birch
 *  (the College only: LAMPS_WINDOW below; the west-bank three were in the town's ruins when the battle had the city) */
export const NIGHT = {
  deploy: {
    blue: [[21, 11], [20, 11], [22, 11], [19, 11], [23, 11], [21, 13], [20, 13], [22, 13], [18, 11]],
    red: [[28, 8], [20, 2], [24, 21], [10, 6], [10, 16], [23, 9], [23, 14], [11, 11]],
  },
  keep: { blue: [21, 11], red: [28, 11] },
  caches: [{ at: [11, 10], title: 'The porters\' niche', item: 'torch', text: 'A niche the College porters kept their torches in. Only a lamp held close shows the door of it.' }],
};

// ---------------------------------------------------------------- the buildings, as the painter draws them
/** the halls (their 'v' tiles), each drawn as its own building; a piece with `of` burns with its hall (a porch, the
 *  library's north end). door: where along its front the door is */
export const HALLS = [
  { key: 'chronicle', place: 'greatHall', x: 15, y: 3, w: 10, h: 3, roof: 'slate', ridge: 'x', door: 0.55, seed: 3, great: true },
  { of: 'chronicle', x: 15, y: 6, w: 2, h: 1, roof: 'tile', ridge: 'y', door: null, seed: 9, tower: true }, // its porch tower
  { key: 'scripture', place: 'library', x: 24, y: 12, w: 2, h: 5, roof: 'lead', ridge: 'y', door: 0, seed: 5, bell: true, library: true },
  { of: 'scripture', x: 24, y: 8, w: 2, h: 3, roof: 'lead', ridge: 'y', door: null, seed: 11, apse: true }, // its north end
  { key: 'veyrian', place: 'veyrianHall', x: 5, y: 16, w: 3, h: 3, roof: 'shingle', ridge: 'y', door: 0.5, seed: 7 },
  { key: 'letter', place: 'eastHall', x: 22, y: 18, w: 4, h: 2, roof: 'thatch', ridge: 'x', door: 0.3, seed: 13 },
];
export const HALL_KEYS = HALLS.filter((b) => b.key).map((b) => b.key);
/** the halls by their account's key, as people in the College say them */
export const HALL_NAMES = Object.fromEntries(HALLS.filter((b) => b.key).map((b) => [b.key, places[b.place].name]));
/** the College's own buildings, on their '#' tiles; the rest of the '#' is old wall, broken */
export const HOUSES = [
  { x: 14, y: 12, w: 5, h: 1, roof: 'tile', ridge: 'x', wall: 'plaster', cells: 4, seed: 31 }, // the cells: the west range, a door to each
  { x: 13, y: 20, w: 2, h: 1, roof: 'thatch', ridge: 'x', wall: 'timber', door: 0.3, windows: 1, seed: 27 }, // the workshop, by the kitchen garden
  { x: 24, y: 20, w: 2, h: 1, roof: 'tile', ridge: 'x', wall: 'stone', door: 0.5, windows: 0, seed: 29 }, // the storehouse, behind the east hall
  { x: 13, y: 4, w: 2, h: 4, roof: 'slate', ridge: 'y', wall: 'stone', door: null, windows: 1, seed: 21 }, // the bell tower
  { x: 17, y: 15, w: 7, h: 2, roof: 'slate', ridge: 'x', wall: 'stone', door: 0.6, windows: 3, seed: 25, passage: true }, // the south range, its door through to the south walk
  { x: 16, y: 18, w: 4, h: 2, roof: 'shingle', ridge: 'x', wall: 'stone', door: 0.5, windows: 3, chimney: true, seed: 23, lit: true }, // the refectory
];
/** the lamps still standing: the two plinths and the great lamp over the stair-house door */
export const LAMP_POSTS = [places.northLamp.at, places.southLamp.at, places.stairHouse.at];
/** the tiles of a hall (its own and its pieces' 'v' tiles), and the door in its front */
export function hallTiles(key, rows = ROWS) {
  const out = [];
  for (const b of HALLS) if (b.key === key || b.of === key) for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) if (rows[y][x] === 'v') out.push([x, y]);
  return out;
}
export function hallDoor(key) { const b = HALLS.find((h) => h.key === key); return [b.x + Math.floor(b.w * b.door), b.y + b.h - 1]; }
/** the ground with these halls burned to ash on their footings */
export function burnRows(burned, rows = ROWS) {
  const ash = new Set(burned.flatMap((k) => hallTiles(k, rows)).map(([x, y]) => `${x},${y}`));
  return rows.map((r, y) => [...r].map((c, x) => (ash.has(`${x},${y}`) ? 'r' : c)).join(''));
}
/** the next night (the Nine Lamps): every hall is ash but the two rooms with people in them. The battle's own ground,
 *  fixed (balance is frozen): it does not read which halls the first night burned; the College hub after it does */
const HIDE = [places.greatHall.hide, places.eastHall.hide];
export const LAMP_ROWS = burnRows(HALL_KEYS).map((r, y) => [...r].map((c, x) => (HIDE.some(([a, b]) => a === x && b === y) ? 'v' : c)).join(''));

// ---------------------------------------------------------------- the hub: what stands about, and who
/** points with names, for the hub (each the tile the thing is on) */
export const POINTS = {
  road: gates.road, gate: gates.west, reading: places.readingRoom.at, stair: places.stairHouse.at, wheel: places.cisternWheel.at,
  garden: [[8, 13], [8, 15]], well: [5, 9], basin: [6, 13], lectern: [18, 8], desk: [21, 8], shelves: [24, 8], table: [22, 13],
};
/** the cloister: an arcade along the north of the quad, under the retaining wall. Drawn only, on walkable ground */
export const CLOISTER = { x0: 18, x1: 23, y0: 8, y1: 9 };
/**
 * The things standing about in the College, in the order they are drawn. Positions are tiles: a number (a fraction of
 * a tile), or [tile, sixteenths, pixels] for something set just so; sizes are tiles, or [sixteenths]. block: the tiles
 * it fills, for walking (default: the tile it stands on; false: nothing). when: 'day', 'night', 'before', 'after'
 * (default always). Drawn by avelwide.js; walked round in the hub; never seen by a battle.
 */
export const PROPS = [
  // the physic garden between the two paths south of the processional way: every bed labelled, a sundial in the
  // middle, a basin by its gate to wash the earth off before the library. After the fire, picked to the stalks (trample)
  { k: 'gardenBed', at: [8.1, 13.15], w: 1.75, h: 0.8, crop: 'herbs', seed: 57, physic: true, trample: true, block: [[8, 13], [9, 13]] },
  { k: 'gardenBed', at: [10.1, 13.15], w: 0.8, h: 0.8, crop: 'greens', seed: 71, physic: true, block: [[10, 13]] },
  { k: 'gardenBed', at: [8.1, 15.1], w: 1.75, h: 0.8, crop: 'flowers', seed: 63, physic: true, block: [[8, 15], [9, 15]] },
  { k: 'gardenBed', at: [10.1, 15.1], w: 0.8, h: 0.8, crop: 'herbs', seed: 77, physic: true, trample: true, block: [[10, 15]] },
  { k: 'sundial', at: [[9, 8, 0], [14, 10, 0]], block: false },
  { k: 'basin', at: [[6, 8, 0], [13, 10, 0]] },
  { k: 'beehive', at: [4.4, 14.3] }, { k: 'beehive', at: [5.6, 14.5] },
  { k: 'well', at: [[5, 10, 0], [9, 10, 0]] }, // the town's well, where the paths met
  { k: 'bench', at: [[6, 4, 0], [9, 12, 0]], len: [10], block: false },
  // stalls inside the old gate, along the way (the College sells its copies and its honey); the next night, what was left
  { k: 'stall', at: [[5, 0, 2], [10, 4, 0]], w: [14], awning: 'b', seed: 1, when: 'day' },
  { k: 'stall', at: [[7, 4, 0], [12, 5, 0]], w: [13], awning: 'R', seed: 2, when: 'day' },
  { k: 'barrel', at: [[5, 6, 0], [10, 10, 0]], when: 'night' }, { k: 'sack', at: [[7, 6, 0], [12, 10, 0]], when: 'night' },
  { k: 'cart', at: [[8, 0, 3], [9, 4, 0]], seed: 4 },
  // the cloister: a chained book on a lectern, a copying desk, the old scholar's bench
  { k: 'lectern', at: [[18, 8, 0], [8, 10, 0]] },
  { k: 'desk', at: [[21, 2, 0], [8, 8, 0]], w: [14] },
  { k: 'bench', at: [[22, 2, 0], [9, 12, 0]], len: [13], block: false },
  // the captains' table on the quad, a pot by the reading room
  { k: 'stoneTable', at: [[22, 2, 0], [13, 6, 0]], w: [13] },
  { k: 'pot', at: [[23, 4, 0], [12, 4, 0]], block: false },
  // the refectory's yard: the woodpile, barrels; the workshop's sawing-bench; a sack at the storehouse door; the kitchen
  // garden south of the refectory, washing out on a line
  { k: 'woodpile', at: [[20, 2, 0], [18, 6, 0]], len: [11] },
  { k: 'barrel', at: [21.3, 19.4] }, { k: 'sack', at: [[21, 8, 0], [18, 12, 0]] },
  { k: 'bench', at: [[12, 2, 0], [20, 10, 0]], len: [9], block: false }, { k: 'sack', at: [[24, 8, 0], [21, 2, 0]] },
  { k: 'gardenBed', at: [14.2, 21.2], w: 1.6, h: [14], crop: 'greens', seed: 80, block: [[14, 21], [15, 21]] },
  { k: 'gardenBed', at: [16.2, 21.2], w: 1.6, h: [14], crop: 'bare', seed: 83, block: [[16, 21], [17, 21]] },
  { k: 'gardenBed', at: [18.2, 21.2], w: 1.6, h: [14], crop: 'herbs', seed: 86, block: [[18, 21], [19, 21]] },
  { k: 'washingLine', at: [[14, 0, 4], [20, 14, 0]], to: [[15, 0, 14], [20, 14, 0]], seed: 5, when: 'day', block: false },
  // after the fire: the physic garden an infirmary, the leaves that came out of the fire sorted on the cloister walk
  { k: 'bedroll', at: [[8, 3, 0], [14, 5, 0]], cloth: 'canvas', when: 'after', block: false },
  { k: 'bedroll', at: [[10, 3, 0], [14, 5, 0]], cloth: 'grey', when: 'after', block: false },
  { k: 'bedroll', at: [[9, 3, 0], [12, 4, 0]], cloth: 'clay', when: 'after', block: false },
  { k: 'manuscripts', at: [[19, 2, 0], [9, 10, 0]], burnt: true, when: 'after', block: false },
  { k: 'manuscripts', at: [[23, 2, 0], [9, 10, 0]], burnt: true, seed: 3, when: 'after', block: false },
];
/** when a prop is there: day (before the fire and after it), night (the Nine Lamps), before, after. state: 'before' |
 *  'after' | 'night' ('day' is 'before') */
export const shows = (pr, state) => { const st = state === 'day' ? 'before' : state; return !pr.when || pr.when === st || (pr.when === 'day' && st !== 'night'); };
/** a prop's position in pixels at tile size T */
export const propPx = (v, T) => (Array.isArray(v) ? v[0] * T + Math.round(((v[1] || 0) * T) / 16) + (v[2] || 0) : Math.round(v * T));
/** the tiles the props fill (at the field's own size), in this light */
export function propTiles(light = 'day', T = 20) {
  const out = [];
  for (const pr of PROPS) {
    if (pr.block === false || !shows(pr, light)) continue;
    if (pr.block) { out.push(...pr.block); continue; }
    out.push([Math.floor(propPx(pr.at[0], T) / T), Math.floor(propPx(pr.at[1], T) / T)]);
  }
  return out;
}

/**
 * The College hub on this ground (charter.js ROOM): where Wren comes in, the way out, and where its people stand, each
 * where their lines say they are. Walls, halls, plinths, the reading room, the stair-house, the run and the props are
 * solid; the birch, the fords, the terraces and the ash can be walked, as they can in battle.
 */
export const HUB = {
  start: [5, 11], exit: gates.road, solid: '#vTFC~',
  people: {
    wenna: [4, 10], merrin: [20, 10], clerk: [15, 10], officers: [[21, 13], [23, 13]], // the captains either side of their table
    whiteCoats: [[28, 9], [28, 12]], // either side of the stair-house, the evening before
    lecturer: [[17, 6], [23, 6]], lecturerAfter: [21, 9], // along the great hall's terrace; after, on the cloister walk
    students: [[20, 8], [22, 8]], // either side of the copying desk
    oldScholar: [22, 9], oldScholarAsh: [18, 4], // on his bench in the cloister; after, in the ash of the crown's hall
    gardener: [[8, 14], [10, 14]], gardenerAfter: [9, 14], // between the physic garden's beds; after, among the bedrolls
    cook: [[16, 20], [20, 20]], // the refectory's front, to the kitchen garden
    reader: [13, 21], // under an apple tree at the orchard's edge, where nobody from the library will look
    // the students, after: beside (never on) the step of the first hall still standing (this order), or the refectory's
    displaced: { veyrian: [[5, 19], [7, 19]], chronicle: [[19, 6], [21, 6]], scripture: [[23, 17], [25, 17]], letter: [[21, 20], [22, 20]], none: [[15, 18], [15, 19]] },
  },
};

// ---------------------------------------------------------------- the Nine Lamps' ground: the College only
/** The director's scale review (Dec 16; docs/MAP_SCALE_REVIEW.md): the second night is fought on the College alone, a
 *  window on Avel's one geography (the run's west bank to the east terraces, the north birch to the kitchen garden), not
 *  the whole city again. Everything above stays in Avel's coordinates; the Lamps battle reads it through lampsAt(). */
export const LAMPS_WINDOW = { x: 10, y: 2, w: 22, h: 20 };
export const lampsAt = ([x, y]) => [x - LAMPS_WINDOW.x, y - LAMPS_WINDOW.y];
export const LAMPS_FIELD_ROWS = LAMP_ROWS.slice(LAMPS_WINDOW.y, LAMPS_WINDOW.y + LAMPS_WINDOW.h).map((r) => r.slice(LAMPS_WINDOW.x, LAMPS_WINDOW.x + LAMPS_WINDOW.w));
/** where the dark comes in the next night (Avel's coordinates): up the west bank to the north ford and the south ford */
export const NIGHT_GATES = { northFord: [10, 3], southFord: [10, 17] };

