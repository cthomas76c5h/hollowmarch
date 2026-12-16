// The halls under the capital, expanded (docs/EXPANSION.md): two underground chapter fields, grown modestly. Underground
// stays intimate (the director, Dec 15: a contrast with open war), so they get room to move and to flank, not open ground.
// Pure data (rules/wide.js); painted by thronewide.js.
//
// The Throne Below (Act II's last chapter; rules/tbmap.js, 20×11) at 28×17. The same halls: the well-stair at the west
// door, the anteroom with its two torn-page vaults, the great hall with the old well in its blue ring, the colonnades, the
// dais and the Throne at the east end, the two far vaults and the stairs the Ashen Hand come down. The hall is longer and
// taller, with two more columns down it and some fallen blocks; the corner rooms and the dais are as they were.
//
// What the Genealogist Kept (Act III, depth 2; rules/cemap.js, 20×11) at 24×13. The stacks are NOT grown: the fire's
// clock is their length (a shelf a turn: the second roll burns on turn 2, the first on 3, the letter on 5), so they keep
// their seven shelves and two rows, and the rolls stand where the fire finds them when it did. The wine cellar gained a
// column, the middle aisle two rows, and the charter halls past the old wall three columns, with piers,
// where the expedition's rearguard has room to stand.

// ---------------------------------------------------------------- the Throne Below
export const ROWS = [
  '############################',
  '#Too#ooooooooroooooo#oooooT#',
  '#ooo#oooooooooooooooooooooo#',
  '#ooo#ooo#ooo#oooo#oooo#ooo##',
  '#ooooooo#oooooooooooooooooo#',
  '#ooooooo#oooorooooo#ooooooo#',
  '#oooooooooooooooooooorooooo#',
  '-ooo#rooooooo~~ooooooooo#ooo',
  '-oooooooooor~~~~rooooooooooC',
  '-ooo#rooooooo~~ooooooooo#ooo',
  '#oooooooooooooooooooorooooo#',
  '#ooooooo#oooorooooo#ooooooo#',
  '#ooooooo#oooooooooooooooooo#',
  '#ooo#ooo#ooo#oooo#oooo#ooo##',
  '#ooo#oooooooooooooooooooooo#',
  '#Too#ooooooooroooooo#oooooT#',
  '############################',
];
export const TW = 28, TH = 17;
// grow(20, { 2: 1, 4: 1, 6: 1, 8: 1, 10: 1, 12: 1, 14: 1, 15: 1 }) and the rows symmetric round the Throne's row (old 5 -> 8)
export const XS = [0, 1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20, 22, 24, 25, 26, 27];
export const YS = [0, 1, 3, 5, 7, 8, 9, 11, 13, 15, 16];
export const MOVES = {};
export const DEPLOY = {
  // the company at the foot of the well-stair, in the anteroom (the old slots, carried over)
  blue: [[1, 8], [2, 8], [1, 7], [1, 9], [2, 7], [2, 9], [3, 8], [1, 5], [1, 11], [2, 5], [2, 11], [5, 8]],
  // Calder on the Throne; the dais archers; the Captain of the Walls and his warden by the well; the Precentor; the Keeper
  // and his sapper; the Hand's line across the hall
  red: [[27, 8], [25, 7], [25, 9], [17, 7], [17, 9], [11, 3], [14, 3], [11, 13], [14, 13], [20, 8], [22, 5], [22, 11]],
};
export const KEEP = { blue: [0, 8], red: [27, 8] };
export const LAMPS = [[25, 5], [25, 11]]; // the Hand's torches on the dais (old 17,3 and 17,7)
export const MOVED = {};

// ---------------------------------------------------------------- the royal cellars and the charter halls
export const CE_ROWS = [
  '########################',
  '#ooorr#ffffvff#ovoooooT#',
  '#ooooo#fffffff#orooooo##',
  '#orooooorooooo#ooooo#ro#',
  '-ooooooooooooo#oooroooo#',
  '-ooooooooooooo#oooooooo#',
  '-ooorooorooooooooooooooC',
  '-ooooooooooooo#oooooooo#',
  '-ooooooooooooo#oooroooo#',
  '#orooooorooooo#ooooo#ro#',
  '#ooooo#fffffff#oroooooo-',
  '#ooorr#ffvffvf~~ooooooT#',
  '########################',
];
export const CE_TW = 24, CE_TH = 13;
// a column in the wine cellar (after old 2); none through the stacks (old 5 to 13); three in the charter halls. Rows: two
// round the middle aisle, none between it and the stacks, none inside a block of stacks. (First built 28×15: the desk
// was eight tiles further than the 14-turn limit was set for, and the first roll was never reached before the fire;
// the sims fell from 6/18 won to 1/18. Here the desk is four further and each roll one.)
export const CE_XS = [0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 23];
export const CE_YS = [0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 12];
export const CE_MOVES = {};
export const CE_DEPLOY = {
  blue: [[1, 6], [2, 4], [2, 8], [1, 4], [1, 8], [4, 4], [4, 8], [2, 6], [5, 6], [1, 3], [1, 9], [5, 3]],
  // Crewe at his desk; the Ashen Hand in the archive aisles; the expedition's rearguard in the charter halls
  red: [[23, 6], [10, 4], [11, 8], [12, 2], [13, 11], [10, 10], [15, 6], [16, 8], [18, 3], [18, 9], [9, 6], [20, 2]], // 3-5: the clerks in the stacks
};
export const CE_KEEP = { blue: [1, 6], red: [23, 6] };
export const CE_DESK = [23, 6];
export const CE_WATER = [14, 10]; // the old wall by the cistern, where the counters' water-road comes up (old 13,8)
export const CE_OLD = 14; // the old wall's column: the charter halls east of it
export const CE_MOVED = {};

/** as rules/wide.js and fields.js widen() read a field's data */
export const THRONE = { ROWS, TW, TH, XS, YS, MOVES, DEPLOY, KEEP, MOVED };
export const CELLARS = { ROWS: CE_ROWS, TW: CE_TW, TH: CE_TH, XS: CE_XS, YS: CE_YS, MOVES: CE_MOVES, DEPLOY: CE_DEPLOY, KEEP: CE_KEEP, MOVED: CE_MOVED };
