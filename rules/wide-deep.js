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

// ---------------------------------------------------------------- the floor of the shaft: 20×11 became 32×23, then 26×19 (the scale review, Dec 16)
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
    '##########################',
    '####oooooooooooooooooo####',
    '###oooooo#ooorooooorooo###',
    '##ooo#oooooooooooooorooo##',
    '#ooooooooooooooooooooo#oo#',
    '#ooooooorooooo##o##oooooo#',
    '#oToroooooooo##ooo##oooTo#',
    '#ooooorooooo##ooooo##ooor#',
    '-ooooooroooo#ooooooo#oooo#',
    '-oooooooooooooooCooooooooo',
    '-ooooooooooo#ooooooo#oooo#',
    '#ooooorooooo##ooooo##ooor#',
    '#oooroooooooo##ooo##ooooo#',
    '#ooooooorooooo##o##oooooo#',
    '#ooooooooooooooooooooo#oo#',
    '##ooo#oooooooooooooorooo##',
    '###oooooo#ooorooooorooo###',
    '####ooooooooooooTooooo####',
    '##########################',
  ];
  const XS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 18, 20, 21, 23, 25];
  const YS = [0, 1, 5, 6, 8, 9, 10, 12, 13, 17, 18];
  const PILLARS = [[5, 3], [9, 2], [5, 15], [9, 16], [22, 4], [22, 14]]; // the old square's arcade, broken off
  const SEAT = [16, 9], GAPS = { w: [12, 9], e: [20, 9], n: [16, 5], s: [16, 13] };
  const BENCHES = []; ROWS.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#' && Math.hypot(x - SEAT[0], y - SEAT[1]) <= 4.7) BENCHES.push([x, y]); }));
  const red = [[18, 9], [14, 8], [18, 8], [18, 10], [14, 10], [10, 6], [10, 12], [23, 5], [23, 13], [6, 1], [6, 17]];
  return {
    ROWS, TW: 26, TH: 19, XS, YS, MOVES: {}, SEAT, GAPS, BENCHES, PILLARS,
    PAGE: [2, 6], SATCHEL: [23, 6], RIM: [16, 17],
    DEPLOY: {
      blue: [[0, 9], [0, 8], [0, 10], [1, 9], [1, 8], [1, 10], [2, 9], [2, 8], [2, 10], [1, 6], [1, 12], [3, 9]],
      // Morvane at the seat, his Veyr loyalists inside the ring and at its gaps, the Ashen Hand on the far side
      red,
    },
    // the Well-City's people in stone: in the four gaps, or (the way unbroken) aside at the ring's corners
    FOLK_IN: [GAPS.w, GAPS.n, GAPS.s, GAPS.e],
    FOLK_ASIDE: [[11, 6], [11, 12], [21, 6], [21, 12]],
    // with the people in stone stood aside, Morvane's wardens hold the west and east gaps themselves
    DEPLOY_ASIDE: [[18, 9], GAPS.w, GAPS.e, [14, 8], [14, 10], ...red.slice(5)],
    KEEP: { blue: [1, 9], red: SEAT },
    PLACES: {
      '0,8': 'The stair down', '0,9': 'The stair down', '0,10': 'The stair down', '16,9': 'The seat on the well-head',
      '12,9': 'The west gap', '20,9': 'The east gap', '16,5': 'The north gap', '16,13': 'The south gap',
      '25,9': 'The well-stair, from below', '16,17': 'The rim of the old square',
    },
    // the Star's band (scenario.star: x from the stair to the seat): `to` follows the seat, width 3. On the 26-wide floor
    // (the scale review, Dec 16) it starts a little up the stair (from -2.5), so that it still lies on the seat only on the
    // last turn; it reaches the Hand's drain and the west gap on the turns it did before, the page a turn later
    // (test/wide-deep.test.mjs)
    MOVED: { star: { from: -2.5, to: SEAT[0], width: 3 } },
  };
})();
