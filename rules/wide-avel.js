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
  '.f#.......................ff#hhh',
  '.f#.oo.#vvvv#..oo..#vvvv#fff.hhh',
  'ff#.oo.#vvvv#..oo..#vvvv#fff#hhh',
  'ff.....#vvvv#..oT..#vvvv#fff#hhh',
  'ff#..f...ffffffffffff.ffffff#hhh',
  'ff#.f....ffff..f...ff.ffffff#hhh',
  'ff#....ff....s.oo...oofff.hh#hhh',
  '...-....f.....oooooo......hh#hhh',
  '------------oooooFooo------C----',
  '...-..........oooooo......hh#hhh',
  '.f#....ff....s.oo...oofff.hh#hhh',
  'ff#.f....ffff..f...ff.ffffff#hhh',
  'ff#..f...ffffffffffff.ffffff#hhh',
  'f.f....#vvvv#..oT..#vvvv#fff#hhh',
  'ff#.oo.#vvvv#..oo..#vvvv#fff#hhh',
  'ff#.oo.#vvvv#..oo..#vvvv#fff#hhh',
  'f.#f......................ff.hhh',
  'ff#f......oo.f.oof...oo...ff#hhh',
  '..#ff.......fff.........ff..#.ff',
  'f.#ff.....fffffffffff...ffff#f.f',
  'f.#ff....fff........ff...fff#...',
  '..##f.###########..##########fff',
  'ffff..f...fffff...f..f....ff.f..',
];
/** the next night (the Nine Lamps): every hall the first night burned is ash; two rooms still stand, with people in them */
export const LAMP_ROWS = [
  'ff.ffffffffff.ff...f.f.ffff.f..f',
  'ffff.ff.ff..f.f..f.ff.fff....f..',
  '.f##..###########..##########..f',
  '.f#.......................ff#hhh',
  '.f#.oo.#rrrr#..oo..#rrrr#fff.hhh',
  'ff#.oo.#rrrr#..oo..#rrrr#fff#hhh',
  'ff.....#rrrv#..oT..#rrrr#fff#hhh',
  'ff#..f...ffffffffffff.ffffff#hhh',
  'ff#.f....ffff..f...ff.ffffff#hhh',
  'ff#....ff....s.oo...oofff.hh#hhh',
  '...-....f.....oooooo......hh#hhh',
  '------------oooooFooo------C----',
  '...-..........oooooo......hh#hhh',
  '.f#....ff....s.oo...oofff.hh#hhh',
  'ff#.f....ffff..f...ff.ffffff#hhh',
  'ff#..f...ffffffffffff.ffffff#hhh',
  'f.f....#rrrr#..oT..#vrrr#fff#hhh',
  'ff#.oo.#rrrr#..oo..#rrrr#fff#hhh',
  'ff#.oo.#rrrr#..oo..#rrrr#fff#hhh',
  'f.#f......................ff.hhh',
  'ff#f......oo.f.oof...oo...ff#hhh',
  '..#ff.......fff.........ff..#.ff',
  'f.#ff.....fffffffffff...ffff#f.f',
  'f.#ff....fff........ff...fff#...',
  '..##f.###########..##########fff',
  'ffff..f...fffff...f..f....ff.f..',
];
export const TW = 32, TH = 26;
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
  '16,6': 'The north lamp-plinth', '16,16': 'The south lamp-plinth', '17,11': 'The reading room', '27,11': 'The stair-house',
  '2,11': 'The west gate', '3,11': 'The west gate', '0,11': 'The Avel road', '19,11': 'The cistern wheel',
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
