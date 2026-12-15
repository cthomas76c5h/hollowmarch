// Act III's two deep battles, expanded (docs/EXPANSION.md): the processional way (depth 4) and the floor of the shaft
// (depth 6), at the battlefield standard. Both stay underground and closed in: the way is long, and the floor is a round
// chamber under the sky-opening, not a field. Pure data (rules/wide.js); painted by processionalwide.js and shaftwide.js.

// ---------------------------------------------------------------- the processional way: 20×11 became 36×19
// The same straight road from the city's gate (west) to the stair down (east), the kings and queens in two files across
// it, colonnades either side and the aisles beyond. What grew: the road's length (a figure every six tiles, not three),
// the aisles (three rows deep, the long way round, where the rearguard waits), and the walks between colonnade and file.
// The puzzle is kept exactly: the files stand on the road's edges with one row between them, so the middle of the road is
// beside a figure only where one stands, as before; the plinth visit is under the first figure, as before.
export const PROCESSIONAL = (() => {
  const ROWS = [
    '####################################',
    '#oooooooooooooooooooooooooooooooo###',
    '#oooooooooooooooooooooooooooooooo###',
    '#oooooooooooooooooooooooooooooooo###',
    '##oo####oo######oo####oo######oo####',
    '#oooooooooooooooooooooooooooooooo###',
    '#oooooooooooooooooooooooooooooooo###',
    '#ooooTooooooooooooooooooooooooooo###',
    '-oooooooooooooooooooooooooooooooooo#',
    '-ooooooooooooooooooooooooooooooooooC',
    '-ooooooooooooooooooooooooooooTooooo#',
    '#oooooooooooooooooooooooooooooooo###',
    '#oooooooooooooooooooooooooooooooo###',
    '#oooooooooooooooooooooooooooooooo###',
    '##oo######oo####oo######oo####oo####',
    '#oooooooooooooooooooooooooooooooo###',
    '#ooooooooooooooooooTooooooooooooo###',
    '#oooooooooooooooooooooooooooooooo###',
    '####################################',
  ];
  const XS = [0, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 32, 33, 35];
  const YS = [0, 2, 4, 7, 8, 9, 10, 11, 14, 16, 18];
  const STAIR = [35, 9], VARO = [29, 10];
  const KINGS = [[5, 8], [11, 8], [17, 8], [23, 8], [29, 8], [5, 10], [11, 10], [17, 10], [23, 10]];
  return {
    ROWS, TW: 36, TH: 19, XS, YS, MOVES: {}, STAIR, VARO, KINGS,
    DEPLOY: {
      blue: [[1, 9], [1, 8], [1, 10], [3, 9], [3, 8], [3, 10], [1, 7], [1, 11], [3, 7], [3, 11], [5, 9], [1, 2]],
      // the rearguard's captain before the stair, his Veyr guard about him; the Ashen Hand in the aisles; then the kings
      red: [[33, 9], [32, 8], [32, 10], [31, 7], [9, 2], [19, 2], [13, 16], [25, 16], ...KINGS],
    },
    KEEP: { blue: [1, 9], red: STAIR },
    PLACES: {
      '0,8': 'The gate from the city', '0,9': 'The gate from the city', '0,10': 'The gate from the city',
      '35,9': 'The stair down', '29,10': 'An empty plinth', '5,7': 'The first plinth',
      '17,2': 'The north aisle', '17,16': 'The south aisle',
    },
    MOVED: {},
  };
})();

// ---------------------------------------------------------------- the floor of the shaft: 20×11 became 32×23
// The Well-City's square under the shaft, round now as the shaft is: the rock closes in at the corners. The same stair at
// the west, the same ring of blue benches round the well-head with its four gaps, the seat on the well-head facing out,
// the well-stair from below at the east, the page at the stair's foot, the satchel behind the ring, the rim's letters to
// the south. The ring is a ring of benches (radius four). The floor between stair and ring is the old square's, laid out
// for the fight (the finale's level pass, after the director's eighth review): the square's arcade still stands in six
// broken columns (impassable), and what came down the shaft lies where it fell (rubble: cover), flanking the Star's lane
// from the stair to the west gap and screening the ways round to the north and south gaps. The Star's band crosses from
// the stair to the seat as before, reaching each place on the same turn.
export const SHAFT = (() => {
  const ROWS = [
    '################################',
    '######oooooooooooooooooooo######',
    '####oooooooooorooooooooooooo####',
    '###ooooooooo#oooooooooooooooo###',
    '##oooooooooooooooorooooorooooo##',
    '#oooooo#oooooooooooooooooroo#oo#',
    '#oooooooooooooooooooooooooooooo#',
    '#oooooooooooroooooo##o##ooooooo#',
    '#ooToorooooooooooo##ooo##oooToo#',
    '#oooooooorooooooo##ooooo##oooor#',
    '-oooooooooorooooo#ooooooo#ooooo#',
    '-ooooooooooooooooooooCoooooooooo',
    '-oooooooooooooooo#ooooooo#ooooo#',
    '#oooooooorooooooo##ooooo##oooor#',
    '#ooooorooooooooooo##ooo##oooooo#',
    '#oooooooooooroooooo##o##ooooooo#',
    '#oooooooooooooooooooooooooooooo#',
    '#oooooo#oooooooooooooooooroo#oo#',
    '##oooooooooooooooorooooorooooo##',
    '###ooooooooo#ooooooooTooooooo###',
    '####oooooooooorooooooooooooo####',
    '######oooooooooooooooooooo######',
    '################################',
  ];
  const XS = [0, 1, 3, 5, 6, 8, 9, 11, 12, 14, 15, 16, 17, 19, 21, 23, 25, 26, 28, 31];
  const YS = [0, 3, 7, 8, 10, 11, 12, 14, 15, 19, 22];
  const PILLARS = [[7, 5], [12, 3], [7, 17], [12, 19], [28, 5], [28, 17]]; // the old square's arcade, broken off
  const SEAT = [21, 11], GAPS = { w: [17, 11], e: [25, 11], n: [21, 7], s: [21, 15] };
  const BENCHES = []; ROWS.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#' && Math.hypot(x - SEAT[0], y - SEAT[1]) <= 4.7) BENCHES.push([x, y]); }));
  const red = [[23, 11], [19, 10], [23, 10], [23, 12], [19, 12], [15, 8], [15, 14], [28, 7], [28, 15], [9, 3], [9, 19]];
  return {
    ROWS, TW: 32, TH: 23, XS, YS, MOVES: {}, SEAT, GAPS, BENCHES, PILLARS,
    PAGE: [3, 8], SATCHEL: [28, 8], RIM: [21, 19],
    DEPLOY: {
      blue: [[0, 11], [0, 10], [0, 12], [1, 11], [1, 10], [1, 12], [3, 11], [3, 10], [3, 12], [1, 8], [1, 14], [5, 11]],
      // Morvane at the seat, his Veyr loyalists inside the ring and at its gaps, the Ashen Hand on the far side
      red,
    },
    // the Well-City's people in stone: in the four gaps, or (the way unbroken) aside at the ring's corners
    FOLK_IN: [GAPS.w, GAPS.n, GAPS.s, GAPS.e],
    FOLK_ASIDE: [[16, 8], [16, 14], [26, 8], [26, 14]],
    // with the people in stone stood aside, Morvane's wardens hold the west and east gaps themselves
    DEPLOY_ASIDE: [[23, 11], GAPS.w, GAPS.e, [19, 10], [19, 12], ...red.slice(5)],
    KEEP: { blue: [1, 11], red: SEAT },
    PLACES: {
      '0,10': 'The stair down', '0,11': 'The stair down', '0,12': 'The stair down', '21,11': 'The seat on the well-head',
      '17,11': 'The west gap', '25,11': 'The east gap', '21,7': 'The north gap', '21,15': 'The south gap',
      '31,11': 'The well-stair, from below', '21,19': 'The rim of the old square',
    },
      // the Star's band (scenario.star: x from the stair to the seat): `to` follows the seat. Its width stays 3: wider,
    // it would lie on the seat a turn early; at 3 it reaches the page, the Hand's drain, the west gap and the seat on
    // the turns it did on the old floor (test/wide-deep.test.mjs)
    MOVED: { star: { to: SEAT[0], width: 3 } },
  };
})();
