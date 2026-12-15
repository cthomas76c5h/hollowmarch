// The Square, expanded (docs/EXPANSION.md; Act III's first chapter: square.js, rules/sqmap.js). 20×11 became 32×24.
// The same capital square the next night, under the King's Star: the Regent's palace along the north with its gate
// standing open (Seraphine in chains in the gateway, the ledge beside her that only a flier reaches), the square itself
// with the market's carts still out and the gold-jointed well-head in the middle, the houses either side whose roofs
// only a flier walks, and the street across the south of the square: the west street is the way out, the east street
// where the white coats come in. New ground: a bigger square (more room between the steps and the street), and south
// of the street the quarter the company came in through: the south street, a small market plaza where it deploys, and
// a lane each side that runs back up to the street's west and east ends (a second way round for both sides).
// Sized by the Star, not the screen: the chapter's clock is fixed (turn 12, in the goal's own words), so the ways in and
// out grew by about half, no more. The square sits to the west of the field's middle, the way out 22 steps from the
// gateway (15 on the old field), the gateway 13 from the plaza (8); the east quarter, the chapel's, took the rest.
// Pure data (rules/wide.js); painted by squarewide.js.

export const ROWS = [
  '################################', // 0
  '################################', // 1
  '################################', // 2
  '################################', // 3
  'RRRRRRRRRRRRooRRRRRRRRRRRRRRRRRR', // 4
  'RRRRooooooooooooooooooRRRRRRRRRR', // 5
  'RRRRooooooooooooooooooRRRRRRRRRR', // 6
  'RRRRooorooooooooooroooRRRRRRRRRR', // 7
  'RRRRooooooooooooooooooRRRRRRRRRR', // 8
  'RRRRooooooooooooooooooRRRRRRRRRR', // 9
  'RRRRooooooooooooooooooRRRRRRRRRR', // 10
  'RRRRoooooooorrooooooooRRRRRRRRRR', // 11
  'RRRRooooooooooooooooooRRRRRRRRRR', // 12
  'oooooooooooooooooooooooooooooooo', // 13
  'oooroooooooooooooooooroooooooooo', // 14
  'oooooooooooooooooooooooooooooooo', // 15
  'RRoRRRRRRRooooooRRRRRRRRRRRoRRRR', // 16
  'RRoRRRRRooooooooooRRRRRRRRRoRRRR', // 17
  'RRooooooooooooooooooooooooooRRRR', // 18
  'RRRRRRRRroooooooorRRRRRRRRRRRRRR', // 19
  'RRRRRRRRRRRRooRRRRRRRRRRRRRRRRRR', // 20
  'RRRRRRRRRRRRooRRRRRRRRRRRRRRRRRR', // 21
  'RRRRRRRRRRRRooRRRRRRRRRRRRRRRRRR', // 22
  'RRRRRRRRRRRRooRRRRRRRRRRRRRRRRRR', // 23
];
export const TW = 32, TH = 24;
// each old column and row, and where it went: the square grew both ways, the houses west of it kept their width (the
// way out stays near), the east quarter took the rest; the palace front, the street and the south street kept their order
export const XS = [0, 1, 2, 3, 4, 5, 7, 9, 11, 12, 13, 14, 16, 18, 20, 21, 22, 25, 28, 31];
export const YS = [0, 2, 4, 5, 7, 9, 11, 13, 14, 15, 23];
export const MOVES = {};
// rules/sqmap.js, carried over: Seraphine in the gateway, Veyr's gate, the streets, the way out, the water-road
export const SERA_AT = [12, 4], GATE = [13, 4], STREETS = { west: [0, 13], east: [31, 14] }, EXIT = [0, 14], WELL = [12, 11];
export const DEPLOY = {
  // the company in the market plaza at the top of the south street, on alternate squares (tall figures don't overlap)
  blue: [[13, 16], [11, 16], [15, 16], [12, 17], [14, 17], [10, 17], [16, 17], [13, 18], [11, 18], [15, 18], [12, 19], [14, 19]],
  // as sqmap.js, each where its old tile went: Veyr's captain on the steps and a guard in the gateway, holding the
  // prisoner between them; the Palace Guard; the Ashen Hand's bows; the watch's officer; the watch across the street;
  // on the well-head, a guard who doesn't know what's under it
  red: [[12, 5], [13, 4], [13, 7], [7, 9], [18, 9], [5, 5], [20, 5], [16, 11], [9, 13], [16, 13], [4, 9], [12, 11]],
};
export const KEEP = { blue: [13, 16], red: EXIT };
export const KEEP_WELL = { blue: [13, 16], red: WELL };
export const PLACES = {
  '12,5': 'The palace steps', '12,4': 'The palace gate', '12,11': 'The well-head', '13,23': 'The south street',
  '0,14': 'The west street (the way out)', '31,14': 'The east street', '13,17': 'The market plaza',
};
export const MOVED = {};
