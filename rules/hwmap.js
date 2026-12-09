// The forty-seventh village's ground, as the rules read it (Act II, the Hollowwood: docs/ACT_II_PLAN.md).
// One grid shared by the engine (MAPS.hollowwood), the chapter (rules/campaign.js) and the painted field (hollowwood.js).
//   f wood (burns)  v a house (burns)  ~ the brook  = a footbridge  s the ford  - paths and the road  T the star shrine
//   F the elders' long-house (the company's keep)
export const ROWS = [
  'ff~....f..ffffffffff',
  'f.~...v....fvfffffff',
  '..=--------fffffffff',
  '..~...f...vfffffffff',
  '..~.T...-..fffffffff',
  'F.s-----------------',
  '..~....v...fffffffff',
  '..~.......ffffffffff',
  '..=---..f.vfffffffff',
  'f.~........fffffffff',
  'ff~.....ffffffffffff',
];
// the company by the elders' long-house; the Ashen Hand in the wood, their torch-captain on the road behind the fire
export const DEPLOY = {
  blue: [[0, 4], [1, 5], [0, 6], [1, 4], [1, 6], [0, 3], [0, 7], [1, 3], [1, 7]],
  red: [[19, 5], [18, 5], [15, 5], [14, 4], [14, 6], [14, 8], [15, 8], [15, 2], [13, 9], [15, 7]],
};
export const KEEP = { blue: [0, 5], red: [19, 5] };
const WOOD_ROWS = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10];
/** where the fire is lit: the wood behind the Ashen Hand, so nothing in it goes anywhere but towards the village */
export const FIRE_LINE = WOOD_ROWS.map((y) => [16, y]);
/** the old fire-ditch (a find in the village): flooded, a firebreak down the wood's west edge */
export const DITCH = WOOD_ROWS.map((y) => [11, y]);
export const SLUICE = [11, 5];
export const COUNTING = [12, 1];

// ---------------------------------------------------------------- the way under the leaves (Rook's battle)
// West of the village, the old wood: the Hollow Folk go out through it to the summer steadings, with the Ashen Hand
// behind and on both sides, and the wood burning down from the north. A stream crosses it, north to south: an old bridge
// on Rook's way, a slow ford to the south. Rook's ways (WAYS) look like wood until Rook comes near; then they open as paths.
//   f wood  ~ the stream  = the old bridge  s the ford  h a knoll  . glades, the village's west edge, the steadings path
export const WAY_ROWS = [
  'ffffffffff~fffffffff',
  'ffffffffff~ffffhffff',
  'fff..ffff~ff.ffffff.',
  'ffffhffff~fffffff...',
  '.ffffffff~fffffff...',
  '..ffffff=ffffffff...',
  '.fffffff~ffffffff...',
  'fffffff~fffffffff...',
  'ff..ffsffffhf..ffff.',
  'ffffff~fffffffffffff',
  'fffff~ffffffffffffff',
];
// the company at the village's west edge; the Folk behind them, by the brook. The Ashen Hand already in the wood.
export const WAY_DEPLOY = {
  blue: [[17, 5], [17, 4], [17, 6], [16, 4], [16, 6], [17, 3], [17, 7], [18, 3], [18, 7]],
  red: [[12, 2], [11, 8], [4, 2], [3, 8], [14, 8]],
};
export const WAY_FOLK = [[18, 5], [18, 4], [18, 6], [19, 5], [19, 4], [19, 6]];
export const WAY_KEEP = { blue: [17, 5], red: [0, 5] };
/** the steadings path: off the map to the west */
export const WAY_EXIT = [[0, 4], [0, 5], [0, 6]];
/** Rook's ways, opened in order: the first from the village edge, the second to the old bridge, the third to the steadings */
export const WAYS = [
  [[15, 5], [14, 5], [13, 5], [12, 5]],
  [[11, 5], [10, 5], [9, 5]],
  [[7, 5], [6, 5], [5, 5], [4, 5], [3, 5], [2, 5]],
];
/** where the wood is fired: its north edge, so the fire comes down across the way */
export const WAY_FIRE = WAY_ROWS[0].split('').map((c, x) => [x, 0]).filter(([x]) => WAY_ROWS[0][x] === 'f');
