// The way under the leaves, expanded (docs/EXPANSION.md): Rook's battle, Chapter 5. 20×11 became 40×24, and the way
// west through the old wood is twice as long: the Hollow Folk walk it from the village's west edge (east) to the
// steadings path (the west edge), behind Rook as the ways open. The same wood: the stream down it from the north with the
// old bridge (a fallen oak) on Rook's way and the slow ford to the south, the glades, the knolls with their carved
// stones. New ground: the wood north of the way, where the Ashen Hand fire it from the ridge, and south of it, where
// their second band cuts across to the steadings path.
//   f wood  ~ the stream  = the old bridge  s the ford  h a knoll  . glades, the village's west edge, the steadings path
// Pure data (rules/wide.js); painted by waywide.js.

export const ROWS = [
  'ffffffffffffffffffff~fffffffffffffffffff',
  'ffffffffffffffffffff~fffffffffffffffffff',
  'fffffffffffffffffff~~fffffffffhfffffffff',
  'ffffffffffffffffff~~fffffffffffffffffff.',
  'ffffff...fffffffff~fffff..fffffffffffff.',
  'fffffff.ffffffffff~fffff.ffffff..fffffff',
  'ffffffffffffffffff~ffffffffffffffffff...',
  'ffffffffhfffffffff~fffffffffffffff......',
  'fffff.ffffffffffff~fffffffffffffff......',
  '.ffffffffffffffff~~fffffffffffffff......',
  '..ffffffffffffff~~ffffffffffffffff......',
  '...fffffffffffff=fffffffffffffffff......',
  '..ffffffffffffff~fffffffffffffffff......',
  '.ffffffffffffff~~fffffffffffffffff......',
  'fffffffff..fff~~ffffff..ffffffffff......',
  'ffffhfffffffff~fffffffffffffffffff......',
  'fffffffffffff~~ffffffffffffffffffffff...',
  'ffffffffffff~~fffffffffffff.ffffffffffff',
  'ffff...fffffsfffffffffhfff...fffffffff..',
  'fffff.ffffff~fffffffffffffffffffffffffff',
  'fffffffffff~~ffffffffffffffff..ffhffffff',
  'fffffffffff~ffffffffffffffffffffffffffff',
  'ffffffffff~~ffffffffffffffffffffffffffff',
  'ffffffffff~fffffffffffffffffffffffffffff',
];
export const TW = 40, TH = 24;
// every old column became two (the last, the village's edge, three); the rows spread to 24 with the way on row 11
export const XS = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 39];
export const YS = [0, 2, 4, 7, 9, 11, 13, 15, 18, 20, 22];
export const MOVES = {};
export const DEPLOY = {
  // the company at the village's west edge, the Folk behind them (FOLK). The Ashen Hand's hunters: three where the remap
  // puts the old ones (the glades north and south, the knoll); the two from the old far glades stand as far from the
  // company as they did (19 tiles, by the stream; 16 and 17 then), not twice as far: waiting at the steadings end of a way twice as long,
  // they caught the Folk there (sims: 19/36 won against the old field's 31/36; with this, 27/36)
  blue: [[34, 11], [34, 9], [34, 13], [32, 10], [32, 12], [35, 8], [35, 14], [36, 8], [36, 14]],
  red: [[24, 4], [22, 18], [20, 6], [19, 15], [28, 18]],
};
export const KEEP = { blue: [34, 11], red: [0, 11] };
/** the Folk, by the company (old WAY_FOLK, in its order), close together as they were */
export const FOLK = [[36, 11], [36, 10], [36, 12], [37, 11], [37, 10], [37, 12]];
/** the steadings path: off the map to the west */
export const EXIT = [[0, 10], [0, 11], [0, 12]];
/** Rook's ways along row 11, in order: from the village's edge, to the old bridge, and on to the steadings path */
export const WAYS = [
  [32, 31, 30, 29, 28, 27, 26, 25, 24].map((x) => [x, 11]),
  [23, 22, 21, 20, 19, 18, 17].map((x) => [x, 11]),
  [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3].map((x) => [x, 11]),
];
/** where the wood is fired: below the ridge, five rows north of the way, as the old field's north edge was: the smoke
 *  reaches the way on the same turn it did (turn 7) */
export const FIRE = [[0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6], [19, 6], [20, 6], [21, 6], [22, 6], [23, 6], [24, 6], [25, 6], [26, 6], [27, 6], [28, 6], [29, 6], [30, 6], [31, 6], [32, 6], [33, 6], [34, 6], [35, 6], [36, 6]];
export const PLACES = {
  '16,11': 'The old bridge', '12,18': 'The stream ford', '0,9': 'The steadings path', '0,10': 'The steadings path', '0,11': 'The steadings path',
  '0,12': 'The steadings path', '0,13': 'The steadings path', '36,11': "The village's west edge", '30,2': 'A carved stone', '8,7': 'A carved stone', '22,18': 'A carved stone',
};
export const MOVED = {
  shifts: { way1: WAYS[0], way2: WAYS[1], way3: WAYS[2] },
  // lists of tiles under a key (relocate: `<object's key>.<key>`): the fire, the Folk, the way out
  lists: { 'fire.at': FIRE, 'escort.at': FOLK, 'escort.exit': EXIT },
  // the white coats come in from the south wood, nearer the steadings path than the remap puts them
  columns: { 'White coats': [2, 16] },
  // the way is twice as long: four more turns to walk it (12 on the old field). Read by relocate once it merges
  // field.moved.rules into the chapter's rules (not yet: docs/EXPANSION.md); until then the chapter keeps its 12
  rules: { turnLimit: 16 },
};
