// Avel, the charter city of scholars (Act II: docs/ACT_II_PLAN.md, "Avel"). One grid per battle, shared by the engine
// (MAPS), the chapters (rules/campaign.js), the painted fields (avel.js) and the hub (charter.js), as csmap.js is for
// Cassiel. Twenty years after the burning: the College's newer timber halls were rebuilt in the ruins, and the Ashen
// Hand have come to burn them again, with the five accounts of the first fire inside. The oldest stone never burned.
//   o the old foundations (flagstones; they never burned)  v the newer halls (timber: they burn)  # ruined walls
//   f birch and ivy, twenty years of it (burns)  - the Avel road and the College walks  . grass  T a lamp-plinth (old)
//   F the reading room (old; the lamp-keeper's)  C the stair-house (old, unscorched: the Inquisitor's keep)  h terraces
export const ROWS = [
  'f..#vvv#.oo.#vvv#fff',
  'f..#vvv#.oT.#vvv#fff',
  '..f..fffffffff.fffff',
  '-..ff....oo....ff.hh',
  '-------ooooFoo-----C',
  '-..ff....oo....ff.hh',
  '..f..fffffffff.fffff',
  'f..#vvv#.oT.#vvv#fff',
  'f..#vvv#.oo.#vvv#fff',
  'f.......foof......ff',
  'ff....ffffffff..ffff',
];
export const DEPLOY = {
  // the company in off the Avel road, at the west gate
  blue: [[0, 4], [1, 4], [0, 3], [0, 5], [1, 3], [1, 5], [2, 4], [2, 3], [2, 5]],
  // the Inquisitor on the stair-house; torch-bearers already among the east halls; the rest on the walks
  red: [[19, 4], [18, 4], [16, 2], [16, 6], [17, 3], [17, 5], [14, 4], [12, 2], [12, 6], [18, 9]],
};
export const KEEP = { blue: [0, 4], red: [19, 4] };
/** the five accounts of the burning: one in each of the four halls, and the fifth on the old floor itself */
export const HALLS = { chronicle: [5, 1], scripture: [14, 1], veyrian: [5, 7], letter: [14, 7] };
export const FLOOR = [10, 1];
/** where the Ashen Hand light it: the regrowth on the east side, so it comes west through the halls */
export const FIRE_LINE = [[19, 0], [19, 1], [19, 2], [19, 6], [19, 7], [19, 8], [19, 9], [19, 10]];
/** the College's old fire-cistern (a find in the hub): opened, the birch along the east walk is flooded, and the fire
 *  coming west through the regrowth cannot reach the east halls (only a torch can) */
export const CISTERN = [[15, 2], [16, 2], [17, 2], [15, 6], [16, 6], [17, 6]];
export const READING = [11, 4];

// ---------------------------------------------------------------- the nine lamps (the lamp-keeper's battle)
// The same ground the next night, in the dark: the halls are what the fire left. The Ashen Hand come back for the man
// who knows the stair-house door. Three of the College's lamps still stand on their plinths; lit, they are the charter's
// own signal, and the Veyrian and Avarran officers who still meet in the ruins under it will come out for whoever lit them.
// M1.5: two rooms still stand, one in the north-west hall and one in the south-east, with people hiding in them (LAMP_HIDE)
export const LAMP_HIDE = [[5, 0], [14, 8]];
export const LAMP_ROWS = ROWS.map((r, y) => [...r.replace(/v/g, 'r')].map((c, x) => (LAMP_HIDE.some(([hx, hy]) => hx === x && hy === y) ? 'v' : c)).join(''));
export const LAMP_DEPLOY = {
  blue: [[11, 4], [10, 4], [12, 4], [10, 3], [10, 5], [9, 4], [11, 3], [11, 5], [9, 3]],
  red: [[18, 3], [17, 0], [17, 10], [1, 0], [1, 10], [15, 3], [15, 5], [4, 4]],
};
export const LAMP_KEEP = { blue: [11, 4], red: [19, 4] };
/** the three lamps still standing: on the two plinths, and the great lamp over the stair-house door */
export const LAMPS = [[10, 1], [10, 7], [19, 4]];
