// Avel, expanded (docs/EXPANSION.md): the College ruins given the town round them. Both Avel battles (Sanctuary at dusk,
// the Nine Lamps the next night) were written on one 20×11 grid (rules/avmap.js); they share one 32×26 grid here, so
// they stay the same place. The same College: the Avel road in at the west gate, the old-stone walk to the reading room
// and on to the stair-house, the four timber halls (now four tiles wide and three deep), the two lamp-plinths between
// them, the birch grown up through the rest. New ground: the College's own ring of old stone, broken (the west gate on
// the road, the north-west and south-west gates the guides know, breaches north, south and east), the yards inside it
// with the foundations that never burned, two fire-pools off the plaza, the terraces stepping down east of the
// stair-house with the east road through them, and the birch outside the walls.
// The fire keeps its distances: the line it is lit on is four tiles of birch from the east halls, as it was, and the
// belts between the halls run on two rows; the cistern floods the east belts (both rows) where it flooded the old one.
// Pure data (rules/wide.js); painted by avelwide.js in two lights.

export const ROWS = [
  'ff.ffffffffff.ff...f.f.ffff.f..f',
  'ffff.ff.ff..f.f..f.ff.fff....f..',
  '.f##..###########..##########..f',
  '.f#......vv..###.....vv...ff#hhh',
  '.f#.....vvvv#..oo..vvvvv#fff.hhh',
  'ff#....#vvvv#..oo..vvvvv#fff#hhh',
  'ff.....#vvvv...oT..vvvvv#fff#hhh',
  'ff#..f...ffffffffffff.ffffff#hhh',
  'ff#.f....ffff..f...ff.ffffff#hhh',
  'ff#....ff....s.oo...oofff.hh#hhh',
  '...-....f.....oooooo......hh#hhh',
  '------------oooooFooo------C----',
  '...-..........oooooo......hh#hhh',
  '.f#....ff....s.oo...oofff.hh#hhh',
  'ff#.f....ffff..f...ff.ffffff#hhh',
  'ff#..f...ffffffffffff.ffffff#hhh',
  'f.f....#vvv.#..oT..#vvvv#fff#hhh',
  'ff####.#vvv.#..oo..#vvvv#fff#hhh',
  'ff####.#vvv.#..oo..#....#fff#hhh',
  'f.#f......................ff.hhh',
  'ff#f.....###.f.oof....##..ff#hhh',
  '..#ff.......fff.........ff..#.ff',
  'f.#ff.....fffffffffff...ffff#f.f',
  'f.#ff....fff........ff...fff#...',
  '..##f.###########..##########fff',
  'ffff..f...fffff...f..f....ff.f..',
];
export const TW = 32, TH = 26;

// ---------------------------------------------------------------- the place itself, for every mode (docs/EXPLORATION_PLAN.md)
// Avel is written down once, here: its ground (ROWS), its buildings, the things standing about in it (PROPS) and the
// points that have names. The battles read it (fields.js, the chapters relocated onto it), the painter draws it
// (avelwide.js), and the College hub walks it (charter.js ROOM.place). Nothing here is rules: PROPS never reach a battle.

/** points with names, in this field's tiles */
export const POINTS = {
  road: [0, 11], gate: [3, 11], reading: [17, 11], stair: [27, 11], wheel: [19, 11],
  // what the College hub lets Wren look at (charter.js ROOM.things); each is the tile the thing is on
  garden: [[3, 5], [5, 5]], well: [5, 8], basin: [6, 7], lectern: [14, 4], desk: [17, 4], shelves: [19, 4], table: [21, 13],
};
/** the cloister: an arcade round the garth between the crown's hall and the chapel-library, in front of the cells.
 *  Drawn only (avelwide.js): the arcade stands on ground both battles walk, and is never in their way */
export const CLOISTER = { x0: 13, x1: 18, y0: 4, y1: 6 };
/** the halls (their 'v' tiles), each drawn as its own building. key: the account kept in it (charter.js ACCOUNTS); a
 *  hall burns as one, porch or apse with it (of: the hall it belongs to). door: where along its front the door is */
export const HALLS = [
  { key: 'chronicle', x: 8, y: 4, w: 4, h: 3, roof: 'slate', ridge: 'x', door: 0.55, seed: 3, great: true, account: [9, 6] }, // the crown's hall
  { of: 'chronicle', x: 9, y: 3, w: 2, h: 1, roof: 'tile', ridge: 'y', door: null, seed: 9, tower: true }, // its porch tower
  { key: 'scripture', x: 19, y: 4, w: 5, h: 3, roof: 'lead', ridge: 'x', door: 0.4, seed: 5, bell: true, library: true, account: [22, 6] }, // the chapel-library
  { of: 'scripture', x: 21, y: 3, w: 2, h: 1, roof: 'lead', ridge: 'y', door: null, seed: 11, apse: true }, // its apse
  { key: 'veyrian', x: 8, y: 16, w: 3, h: 3, roof: 'shingle', ridge: 'y', door: 0.5, seed: 7, account: [9, 16] }, // the Veyrian hall
  { key: 'letter', x: 20, y: 16, w: 4, h: 2, roof: 'thatch', ridge: 'x', door: 0.3, seed: 13, account: [22, 16] }, // the east hall
];
export const HALL_KEYS = HALLS.filter((b) => b.key).map((b) => b.key);
/** the halls by name, as people in the College say them */
export const HALL_NAMES = { chronicle: "the crown's hall", scripture: 'the chapel-library', veyrian: 'the Veyrian hall', letter: 'the east hall' };
/** the community's own buildings, on their '#' tiles */
export const HOUSES = [
  { x: 13, y: 3, w: 3, h: 1, roof: 'tile', ridge: 'x', wall: 'plaster', cells: 3, seed: 21 }, // the cells
  { x: 2, y: 17, w: 4, h: 2, roof: 'shingle', ridge: 'x', wall: 'stone', door: 0.62, windows: 3, chimney: true, seed: 23, lit: true }, // the refectory
  { x: 9, y: 20, w: 3, h: 1, roof: 'thatch', ridge: 'x', wall: 'timber', door: 0.3, windows: 1, seed: 25 }, // the workshop
  { x: 21, y: 20, w: 2, h: 1, roof: 'tile', ridge: 'x', wall: 'stone', door: 0.5, windows: 0, seed: 27 }, // the storehouse
];
/** the lamps still standing: the two plinths and the great lamp over the stair-house */
export const LAMP_POSTS = [[16, 6], [16, 16], POINTS.stair];
/** the tiles of a hall (its own and its porch's or apse's 'v' tiles), and the door in its front */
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
/** the next night (the Nine Lamps): every hall is ash; two rooms still stand, with people in them. The battle's own
 *  ground, fixed (its terrain is the chapter's, and balance is frozen): it does not read which halls the first night
 *  actually burned, the College hub after it does (charter.js) */
const LAMP_HIDE = [[11, 6], [20, 16]];
export const LAMP_ROWS = burnRows(HALL_KEYS).map((r, y) => [...r].map((c, x) => (LAMP_HIDE.some(([a, b]) => a === x && b === y) ? 'v' : c)).join(''));

/**
 * The things standing about in the College, in the order they are drawn: what a place is used for. Positions are tiles:
 * a number (a fraction of a tile), or [tile, sixteenths, pixels] for something set just so; sizes are tiles, or
 * [sixteenths]. block: the tiles it fills, for walking (default: the tile it stands on; false: nothing, a fence or a line);
 * when: 'day' or 'night' (default both). Drawn by avelwide.js; walked round in the hub; never seen by a battle.
 */
export const PROPS = [
  // the herb garden by the north-west gate, fenced in wattle against the goats
  // the physic garden: every bed labelled, a sundial where the paths cross, a basin to wash the earth off before the
  // library. After the fire, picked to the stalks for the burns (trample)
  { k: 'gardenBed', at: [3.3, 3.3], w: 1.5, h: 1.2, crop: 'herbs', seed: 3.3 * 7, physic: true, trample: true, block: [[3, 3], [4, 3], [3, 4], [4, 4]] },
  { k: 'gardenBed', at: [5.1, 3.3], w: 1.6, h: 1.2, crop: 'flowers', seed: 5.1 * 7, physic: true, block: [[5, 3], [6, 3], [5, 4], [6, 4]] },
  { k: 'gardenBed', at: [3.3, 4.8], w: 1.5, h: 1.3, crop: 'greens', seed: 3.3 * 7, physic: true, block: [[3, 5], [4, 5]] },
  { k: 'gardenBed', at: [5.1, 4.8], w: 1.6, h: 1.3, crop: 'herbs', seed: 5.1 * 7, physic: true, trample: true, block: [[5, 5], [6, 5]] },
  { k: 'sundial', at: [[4, 15, 0], [4, 10, 0]], block: false },
  { k: 'basin', at: [[6, 10, 0], [7, 10, 0]] },
  { k: 'fence', at: [[3, 0, 2], [3, 0, 2]], to: [[7, 0, -2], [3, 0, 2]], kind: 'wattle', seed: 1, block: false },
  { k: 'fence', at: [[7, 0, -2], [3, 0, 4]], to: [[7, 0, -2], [6, 0, 4]], kind: 'wattle', block: false },
  { k: 'fence', at: [[3, 0, 2], [6, 0, 6]], to: [[3, 10, 0], [6, 0, 6]], kind: 'wattle', seed: 2, block: false },
  { k: 'fence', at: [[5, 0, 0], [6, 0, 6]], to: [[7, 0, -2], [6, 0, 6]], kind: 'wattle', seed: 3, block: false },
  { k: 'beehive', at: [3.6, 2.9] }, { k: 'beehive', at: [6.4, 6.1] },
  { k: 'well', at: [[5, 6, 0], [8, 6, 0]] }, // the yard's well, where the paths meet
  { k: 'bench', at: [[6, 0, 2], [8, 12, 0]], len: [10] },
  // the kitchen garden south of the halls, rows of greens, and the washing out on a line by the refectory
  { k: 'gardenBed', at: [4.2, 20.2], w: 1.6, h: [14], crop: 'greens', seed: 4.2 * 3 + 20.2, block: [[4, 20], [5, 20]] },
  { k: 'gardenBed', at: [6, 20.2], w: 1.6, h: [14], crop: 'bare', seed: 6 * 3 + 20.2, block: [[6, 20], [7, 20]] },
  { k: 'gardenBed', at: [4.2, 21.3], w: 1.6, h: [14], crop: 'herbs', seed: 4.2 * 3 + 21.3, block: [[4, 21], [5, 21]] },
  { k: 'gardenBed', at: [6, 21.3], w: 1.6, h: [14], crop: 'greens', seed: 6 * 3 + 21.3, block: [[6, 21], [7, 21]] },
  { k: 'gardenBed', at: [7.8, 21.3], w: 1.4, h: [14], crop: 'greens', seed: 7.8 * 3 + 21.3, block: [[8, 21]] },
  { k: 'fence', at: [[4, 0, 0], [22, 10, 0]], to: [[9, 4, 0], [22, 10, 0]], kind: 'paling', block: false },
  { k: 'washingLine', at: [[3, 0, 4], [19, 12, 0]], to: [[7, 0, -2], [19, 12, 0]], seed: 5, when: 'day', block: false },
  // the workshop's yard: a woodpile and a sawing-bench; sacks and barrels at the storehouse
  { k: 'woodpile', at: [[8, 0, 2], [20, 6, 0]], len: [11] }, { k: 'bench', at: [[12, 0, 4], [20, 10, 0]], len: [9] },
  { k: 'barrel', at: [23.3, 20.4] }, { k: 'barrel', at: [23.7, 21] },
  { k: 'sack', at: [[20, 10, 0], [21, 2, 0]] }, { k: 'sack', at: [[20, 5, 0], [21, 5, 0]] },
  // stalls inside the west gate, where the road comes in (the College sells its copies and its honey); the next night,
  // what was left of them
  { k: 'stall', at: [[4, 0, 2], [9, 4, 0]], w: [14], awning: 'b', seed: 1, when: 'day' },
  { k: 'stall', at: [[5, 4, 0], [13, 5, 0]], w: [13], awning: 'R', seed: 2, when: 'day' },
  { k: 'barrel', at: [[4, 6, 0], [9, 10, 0]], when: 'night' }, { k: 'sack', at: [[6, 0, 0], [13, 10, 0]], when: 'night' },
  { k: 'cart', at: [[0, 0, 3], [12, 6, 0]], seed: 4 },
  // benches round the plaza, a pot of something at the reading room's step
  { k: 'bench', at: [[14, 0, 3], [9, 4, 0]], len: [10] }, { k: 'bench', at: [[19, 0, 3], [13, 9, 0]], len: [10] },
  { k: 'pot', at: [[18, 4, 0], [12, 4, 0]] }, { k: 'pot', at: [[15, 12, 0], [10, 4, 0]] },
  // the cloister's furniture: a chained book on a lectern, a copying desk, the old scholar's bench
  { k: 'lectern', at: [[14, 10, 0], [4, 14, 0]] },
  { k: 'desk', at: [[17, 2, 0], [4, 8, 0]], w: [14] },
  { k: 'bench', at: [[13, 2, 0], [5, 12, 0]], len: [13], block: false },
  // the captains' table on the old stone
  { k: 'stoneTable', at: [[21, 2, 0], [13, 6, 0]], w: [13] },
  // after the fire (state 'after': the College the morning after, with halls burned): the garden an infirmary, the
  // leaves that came out of the fire sorted on the cloister walk
  { k: 'bedroll', at: [[3, 3, 0], [7, 5, 0]], cloth: 'canvas', when: 'after', block: false },
  { k: 'bedroll', at: [[3, 3, 0], [7, 12, 0]], cloth: 'grey', when: 'after', block: false },
  { k: 'bedroll', at: [[3, 3, 0], [8, 6, 0]], cloth: 'clay', when: 'after', block: false },
  { k: 'manuscripts', at: [[16, 0, 0], [4, 12, 0]], burnt: true, when: 'after', block: false },
  { k: 'manuscripts', at: [[13, 10, 0], [6, 10, 0]], burnt: true, seed: 3, when: 'after', block: false },
];
/** when a prop is there: day (before the fire and after it), night (the Nine Lamps), before (the evening before only),
 *  after (the College after the fire took halls). state: 'before' | 'after' | 'night' ('day' is 'before') */
export const shows = (pr, state) => { const st = state === 'day' ? 'before' : state; return !pr.when || pr.when === st || (pr.when === 'day' && st !== 'night'); };
/** a prop's position in pixels at tile size T */
export const propPx = (v, T) => (Array.isArray(v) ? v[0] * T + Math.round(((v[1] || 0) * T) / 16) + (v[2] || 0) : Math.round(v * T));
/** the tiles the props fill (at the field's own size), in this light ('day' or 'night') */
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
 * The College hub on this ground (charter.js ROOM): where Wren comes in, the way out, and where its people stand. Each
 * stands where their lines say they are: Wenna by the west gate with her tray (at the stalls), Merrin on the reading
 * room's step, the two captains at their table on the old stone by the plaza bench, the student copying on the plaza.
 * The hall doors are the halls' own (hallDoor). Walls, halls, plinths, the reading room, the stair-house, the fire-pools
 * and the props are solid; the birch, the terraces and the ash can be walked, as they can in battle.
 */
export const HUB = {
  start: [4, 11], exit: POINTS.road, solid: '#vTFCs',
  people: {
    wenna: [4, 10], merrin: [16, 11], clerk: [13, 10], officers: [[20, 13], [22, 13]], // the captains either side of their table
    whiteCoats: [[26, 10], [26, 12]], // on the stair-house steps, the evening before
    // the College's own (the twelfth review): each where what they want takes them
    lecturer: [[20, 7], [11, 7]], lecturerAfter: [17, 5], // from beside the library door to beside the crown's hall door, through the birch (never on a doorstep); after, on the cloister walk
    students: [[17, 5], [18, 5]], // at the copying desk in the cloister
    oldScholar: [13, 5], oldScholarAsh: [9, 5], // on his bench in the cloister; after, in the ash of the crown's hall
    gardener: [[4, 6], [5, 6]], gardenerAfter: [4, 7], // along the physic garden's lower beds; after, among the bedrolls
    cook: [[4, 19], [8, 19]], // the refectory door to the kitchen garden's far end
    reader: [14, 22], // under an apple tree in the orchard, where nobody from the library will look
    // the students, after: camped beside (never on) the step of the first hall that still stands (this order), or the refectory if none does
    displaced: { veyrian: [[10, 19], [11, 19]], chronicle: [[11, 7], [12, 7]], scripture: [[19, 7], [20, 7]], letter: [[22, 18], [23, 18]], none: [[6, 17], [6, 18]] },
  },
};
// grow(20, { 2: 1, 6: 1, 8: 1, 11: 1, 15: 1 }, 3) and grow(11, { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 8: 1, 9: 1 }, 4)
// (rules/wide.js): the road outside the west gate, a yard inside it, a fourth bay in each hall, a wider walk either side
// of the plinths; a third row to each hall, a second row to each birch belt, the yards round the reading room
export const XS = [3, 4, 5, 7, 8, 9, 10, 12, 13, 15, 16, 17, 19, 20, 21, 22, 24, 25, 26, 27];
export const YS = [4, 5, 7, 9, 11, 13, 15, 17, 18, 20, 22];
/** the gates in the old field's corners are gates in the ring now */
export const MOVES = {
  '1,0': [2, 6], // the north-west gate (the guides' old way in; Wenna's bar; the dark's first road), in the west wall
  '1,10': [2, 16], // the south-west gate (birch has grown through it): both as near the west gate as they were
  // the four accounts lie in the bay of each hall nearest the walk (the hall grew a row away from it): as far from the
  // company's road as they were, and the fire reaches the east halls' accounts on the turn it did
  '5,1': [9, 6], '14,1': [22, 6], '5,7': [9, 16], '14,7': [22, 16],
  // the lamp-plinths stand at the walk's end of their row, and the two rooms the next night hide people in are the
  // corners of the halls nearest the plaza: each as far from the reading room, where the company waits, as it was
  '10,1': [16, 6], '10,7': [16, 16], '5,0': [11, 6], '14,8': [20, 16],
};
const range = (x0, x1, y0, y1) => { const out = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push([x, y]); return out; };
/** the cistern floods the east belts, both rows of each, from the walk to the birch the fire is lit in (charter.js CISTERN) */
const CISTERN = [...range(22, 25, 7, 8), ...range(22, 25, 14, 15)];
const MOVED = {
  shifts: { cistern: CISTERN },
};
const PLACES = {
  '9,6': "The crown's hall", '22,6': 'The chapel-library', '9,16': 'The Veyrian hall', '22,16': 'The east hall',
  '16,6': 'The north lamp-plinth', '16,16': 'The south lamp-plinth', [`${POINTS.reading}`]: 'The reading room', [`${POINTS.stair}`]: 'The stair-house',
  '2,11': 'The west gate', [`${POINTS.gate}`]: 'The west gate', [`${POINTS.road}`]: 'The Avel road', [`${POINTS.wheel}`]: 'The cistern wheel',
  '2,6': 'The north-west gate', '2,16': 'The south-west gate',
  '4,2': 'A breach in the old wall', '5,2': 'A breach in the old wall', '4,24': 'A breach in the old wall', '5,24': 'A breach in the old wall',
  '17,2': 'A breach in the old wall', '18,2': 'A breach in the old wall', '17,24': 'A breach in the old wall', '18,24': 'A breach in the old wall',
  '28,4': 'A breach over the terraces', '28,19': 'A breach over the terraces', '28,11': 'The east gate', '30,11': 'The east road',
  '13,9': 'A fire-pool', '13,13': 'A fire-pool',
};
/** Avel · Sanctuary: the company in off the Avel road at the west gate; the Inquisitor on the stair-house, torch-bearers
 *  among the east halls and the birch, the rest on the walks, one already at the plaza: as far from the company in
 *  tiles as they stood on the old field (carried as they were, they stood half as far again, and the night was easy) */
export const AVEL = {
  ROWS, XS, YS, MOVES, MOVED, PLACES,
  DEPLOY: {
    blue: [[3, 11], [4, 11], [3, 10], [3, 12], [4, 10], [4, 12], [5, 11], [5, 10], [5, 12]],
    red: [[27, 11], [24, 11], [21, 7], [21, 15], [23, 9], [23, 13], [15, 11], [19, 7], [19, 15], [25, 20]],
  },
  KEEP: { blue: [3, 11], red: [27, 11] },
};
/** Avel · The Nine Lamps: the company round the reading room; the hunters in the dark at the gates and in the birch */
export const LAMPS = {
  ROWS: LAMP_ROWS, XS, YS, MOVES, MOVED,
  PLACES: { ...PLACES, '27,11': 'The stair-house lamp', '16,6': 'The north lamp', '16,16': 'The south lamp', '11,6': 'The north-west hall', '20,16': 'The south-east hall' },
  DEPLOY: {
    blue: [[17, 11], [16, 11], [18, 11], [16, 10], [16, 12], [15, 11], [17, 10], [17, 12], [15, 10]],
    red: [[26, 9], [25, 4], [25, 22], [3, 6], [3, 16], [22, 9], [22, 13], [8, 11]],
  },
  KEEP: { blue: [17, 11], red: [27, 11] },
};
