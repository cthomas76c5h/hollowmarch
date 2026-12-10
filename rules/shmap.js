// The King's Star (Act III, depth 6: shaft.js; painted by throne.js drawShaft). The floor of the shaft: the Well-City's
// square, under open sky once. The company comes down the last of the stair at the west. In the middle of the floor
// the blue benches stand in a ring round the well-head, with a gap at each quarter, and on the well-head Morvane has had
// a high seat set, facing out. The Star's light comes down the shaft and crosses the floor from west to east, a little
// each turn; when it lies on the seat, the realm is asked.
export const ROWS = [
  '####################',
  '###ooooooooooooooo##',
  '#ooooooooooo##o##oo#',
  '#oTooooroooo#ooo#oT#',
  '-oooooooooo##ooo##o#',
  '-oooooooooooooCooooo',
  '-oooooroooo##ooo##o#',
  '#ooooooooooo#ooo#oo#',
  '#oooooooooro##o##oo#',
  '##ooooooooooooToooo#',
  '####################',
];
export const SEAT = [14, 5]; // the well-head, and the seat on it
export const GAPS = { w: [12, 5], e: [16, 5], n: [14, 2], s: [14, 8] }; // the four ways into the ring
export const BENCHES = (() => { const out = []; ROWS.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#' && x >= 11 && x <= 17 && y >= 2 && y <= 8) out.push([x, y]); })); return out; })();
export const PAGE = [2, 3]; // the fifth page, dropped at the foot of the stair
export const SATCHEL = [18, 3]; // Morvane's satchel, behind the ring
export const RIM = [14, 9]; // the rim of the old square, south of the ring: the letters
export const DEPLOY = {
  blue: [[0, 5], [0, 4], [0, 6], [1, 5], [1, 4], [1, 6], [2, 5], [2, 4], [2, 6], [1, 3], [1, 7], [3, 5]],
  // Morvane at the seat, his Veyr loyalists inside the ring and at its gaps, the Ashen Hand on the far side
  red: [[15, 5], [13, 4], [15, 4], [15, 6], [13, 6], [10, 3], [10, 7], [18, 2], [18, 8], [6, 1], [6, 9]],
};
// the Well-City's people in stone: in the four gaps, or (if the company let the kings be) aside at the ring's corners
export const FOLK_IN = [GAPS.w, GAPS.n, GAPS.s, GAPS.e];
export const FOLK_ASIDE = [[11, 3], [11, 7], [17, 3], [17, 7]];
// with the people in stone stood aside, Morvane's wardens hold the west and east gaps themselves
export const DEPLOY_ASIDE = [[15, 5], [12, 5], [16, 5], [13, 4], [13, 6], ...DEPLOY.red.slice(5)];
// with the people in stone stood aside, the Hand doesn't wait behind the ring: its first wave comes up through the old
// square's drain in front of the west gap, between the company and the seat, on turn 2 (shaft.js dress)
export const HAND_SEATSIDE = [10, 5], HAND_SEATSIDE_TURN = 2;
// with nobody in stone at the gaps, Morvane is harder to bring down (a guard in the gaps or at his side made no difference:
// the company cuts through wardens in a turn; ACT_III_REVIEW 4.1)
export const MORVANE_ASIDE = { hp: 20, def: 5 };
export const KEEP = { blue: [1, 5], red: SEAT };
