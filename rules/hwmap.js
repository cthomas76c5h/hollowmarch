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
