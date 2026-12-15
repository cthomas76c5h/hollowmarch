// The halls under the capital, expanded (docs/EXPANSION.md): two underground chapter fields, grown modestly. Underground
// stays intimate (the director, Dec 15: a contrast with open war), so they get room to move and to flank, not open ground.
// Pure data (rules/wide.js); painted by thronewide.js.
//
// The Throne Below (Act II's last chapter; rules/tbmap.js, 20×11) at 28×17. The same halls: the well-stair at the west
// door, the anteroom with its two torn-page vaults, the great hall with the old well in its blue ring, the colonnades, the
// dais and the Throne at the east end, the two far vaults and the stairs the Ashen Hand come down. The hall is longer and
// taller, with two more columns down it and some fallen blocks; the corner rooms and the dais are as they were.
//
// What the Genealogist Kept (Act III, depth 2; rules/cemap.js, 20×11) at 28×15. The stacks are NOT grown: the fire's
// clock is their length (a shelf a turn: the second roll burns on turn 2, the first on 3, the letter on 5), so they keep
// their seven shelves and two rows, and the rolls stand where the fire finds them when it did. The wine cellar gained a
// column, the aisles between the stacks two rows, and the charter halls past the old wall grew into two halls with
// piers, where the expedition's rearguard has room to stand and Crewe's desk is further off.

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
  '############################',
  '#ooorr#ffffvff#oovooooooooT#',
  '#ooooo#fffffff#ooroooooooo##',
  '#ooooooooooooo#oooooo#ooooo#',
  '#orooooorooooo#oooooo#orooo#',
  '-ooooooooooooo#oooorooooooo#',
  '-ooooooooooooo#ooooooooo#oo#',
  '-ooorooorooooooooooooooooooC',
  '-ooooooooooooo#ooooooooo#oo#',
  '-ooooooooooooo#oooorooooooo#',
  '#orooooorooooo#oooooo#orooo#',
  '#ooooooooooooo#oooooo#ooooo#',
  '#ooooo#fffffff#oorooooooooo-',
  '#ooorr#ffvffvf~~ooooooooooT#',
  '############################',
];
export const CE_TW = 28, CE_TH = 15;
// a column in the wine cellar (after old 2); none through the stacks (old 5 to 13); seven in the charter halls. Rows: one
// either side of the stacks' aisles and two round the middle aisle, none inside a block of stacks
export const CE_XS = [0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 19, 21, 26, 27];
export const CE_YS = [0, 1, 2, 4, 5, 7, 9, 10, 12, 13, 14];
export const CE_MOVES = {};
export const CE_DEPLOY = {
  blue: [[1, 7], [2, 5], [2, 9], [1, 5], [1, 9], [4, 5], [4, 9], [2, 7], [5, 7], [1, 4], [1, 10], [5, 4]],
  // Crewe at his desk; the Ashen Hand in the archive aisles; the expedition's rearguard in the charter halls
  red: [[27, 7], [10, 5], [11, 9], [12, 4], [12, 10], [13, 7], [15, 7], [17, 9], [19, 4], [19, 10], [9, 7], [21, 2]],
};
export const CE_KEEP = { blue: [1, 7], red: [27, 7] };
export const CE_DESK = [27, 7];
export const CE_OLD = 14; // the old wall's column: the charter halls east of it
export const CE_MOVED = {};

/** as rules/wide.js and fields.js widen() read a field's data */
export const THRONE = { ROWS, TW, TH, XS, YS, MOVES, DEPLOY, KEEP, MOVED };
export const CELLARS = { ROWS: CE_ROWS, TW: CE_TW, TH: CE_TH, XS: CE_XS, YS: CE_YS, MOVES: CE_MOVES, DEPLOY: CE_DEPLOY, KEEP: CE_KEEP, MOVED: CE_MOVED };
