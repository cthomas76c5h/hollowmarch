// The processional way, expanded (rules/wide-deep.js; docs/EXPANSION.md), painted natively at a tile pitch of T (20).
// throne.js paintWay's hand, recomposed on the longer hall: the Empire's own stone, big squared blocks cut true and gone
// the colour of old bone in the dark; imperial gold only in the line inlaid down the middle of the road and on the
// plinths; colonnades either side, a column in every wall tile; the kings and queens are units (art/kings.js), standing
// on plinths painted here, Varo's bare. The stair down at the east end, the city's gate at the west.
import * as K from './paintkit.js';
import { PROCESSIONAL } from './rules/wide-deep.js';
const HM = window.HM;
const { Pix } = HM;
const h2 = K.h2;

export function makeProcessionalWide(T = 20) {
  const { ROWS: rows, TW, TH, KINGS, VARO, STAIR } = PROCESSIONAL;
  const W = TW * T, H = TH * T, Q = (n) => Math.round((n * T) / 16);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? '#' : rows[y][x]);
  const ROAD = [8, 9, 10], MID = 9;

  function paint() {
    const p = new Pix(W, H);
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const x = Math.floor(X / T), y = Math.floor(Y / T), c = at(x, y);
      const n = K.vnoise(X, Y, 11) * 0.6 + K.vnoise(X, Y, 3, 6) * 0.4;
      if (c === '#') { // the hall's walls: dressed blocks where they face the floor, the raw dark behind
        const face = at(x, y + 1) !== '#', course = Q(10), joint = (Y % course === 0) || ((X + ((Y / course | 0) % 2) * Q(12)) % Q(24) === 0);
        p.set(X, Y, face ? (joint ? 'k' : K.ramp(X, Y, 0.4 + (n - 0.5) * 0.3 - (Y % T) / T * 0.08, ['I', 'i', 'x'])) : K.ramp(X, Y, 0.12 + (n - 0.5) * 0.3, ['K', 'K', 'k']));
        continue;
      }
      // the floor: great flags two tiles long; the road between the files paler, walked smooth
      // the light is the road's: the walks a little darker, the aisles beyond the columns darker still
      const road = ROAD.includes(y), aisle = y <= 3 || y >= 15, edge = X % (2 * T) === (y % 2 ? T : 0) || Y % T === 0;
      p.set(X, Y, edge ? 'k' : K.ramp(X, Y, (road ? 0.44 : aisle ? 0.2 : 0.3) + (n - 0.5) * 0.3, road ? ['I', 'i', 'x', 'x'] : ['k', 'I', 'i', 'i']));
    }
    // the road's kerbs: a line of darker stone along both edges of the road, gold-flecked
    for (const y of [ROAD[0], ROAD[2] + 1]) for (let X = T; X < 35 * T; X++) { p.set(X, y * T, 'k'); if (h2(X, y) % 11 === 0) p.set(X, y * T + 1, 'y'); }
    // the gold line inlaid down the middle of the road, worn where it was walked (thinner where the most feet went)
    for (let X = 0; X < 35 * T; X++) { const Y = MID * T + (T >> 1); if (h2(X, 3) % 9) { p.set(X, Y, (X >> 2) % 3 ? 'y' : 'Y'); if (X % 40 > 6 && h2(X, 5) % 3) p.set(X, Y + 1, 'y'); } }
    // the colonnades: a column in every wall tile of the two colonnade rows, capitals catching the light
    for (const y of [4, 14]) for (let x = 0; x < TW; x++) if (at(x, y) === '#' && (at(x, y - 1) !== '#' || at(x, y + 1) !== '#')) {
      // tall: the shaft rises from its base on the colonnade's own tile to a capital well up into the aisle behind
      const X = x * T, Y = y * T, cw = Q(8), cx = X + ((T - cw) >> 1), top = Y - Q(20), foot = Y + T - 1;
      K.shadowBlob(p, X + (T >> 1), foot + Q(2), Q(7), Q(2));
      p.rect(cx, top, cw, foot - top + 1, 'i'); p.vline(cx, top, foot, 'I'); p.vline(cx + cw - 1, top, foot, 'x');
      for (let k = 2; k < cw - 2; k += 3) p.vline(cx + k, top + Q(2), foot - 3, 'I'); // fluting
      p.rect(cx - Q(2), top - Q(3), cw + Q(4), Q(3), 'x'); p.hline(cx - Q(2), cx + cw + Q(2) - 1, top - Q(3), 'v'); p.hline(cx - Q(1), cx + cw + Q(1) - 1, top, 'k'); // the capital
      p.rect(cx - Q(2), foot - Q(2), cw + Q(4), Q(3), 'k'); p.hline(cx - Q(2), cx + cw + Q(2) - 1, foot - Q(2), 'I'); // the base
    }
    // the plinths: one under every figure, gold-edged; Varo's bare, a line of letters on it
    for (const [x, y] of [...KINGS, VARO]) { const X = x * T, Y = y * T;
      p.rect(X + Q(1), Y + Q(9), T - Q(2), T - Q(9), 'x'); p.hline(X + Q(1), X + T - Q(1) - 1, Y + Q(9), 'v'); p.hline(X + Q(1), X + T - Q(1) - 1, Y + T - 1, 'y'); }
    { const [x, y] = VARO, X = x * T, Y = y * T; p.rect(X + Q(2), Y + Q(3), T - Q(4), Q(7), 'x'); p.hline(X + Q(2), X + T - Q(2) - 1, Y + Q(3), 'v');
      for (let k = 0; k < 7; k++) p.set(X + Q(4) + k * 2, Y + Q(6), 'k'); }
    // the first plinth's inscription, cut into the walk under Ilse: a band of letters, gold in the cuts
    { const X = 5 * T, Y = 7 * T + Q(6); p.rect(X + Q(1), Y, T - Q(2), Q(5), 'k'); for (let k = 0; k < 7; k++) if (h2(k, 9) % 4) p.set(X + Q(3) + k * 2, Y + Q(2), 'y'); }
    // the stair down at the east end, into the dark
    { const [x, y] = STAIR, X = x * T, Y = y * T; for (let k = 0; k < 6; k++) p.rect(X + k * Q(3), Y - Q(10) + k, T - k * Q(3), T + Q(20) - k * 2, k % 2 ? 'k' : 'K'); }
    // the west gate from the city, a little paler: the last of the city's light on the threshold
    for (const y of ROAD) { const Y = y * T; for (let k = 0; k < 5; k++) p.hline(0, Q(12) - k * Q(3), Y + k * Q(4), 'i'); }
    // the aisles: dust drifted on the flags
    for (let k = 0; k < 14; k++) { const y = [1, 2, 3, 15, 16, 17][k % 6], x = 2 + (h2(k, 17) % 30), X = x * T + (h2(k, 3) % T), Y = y * T + (h2(3, k) % (T - 4));
      if (at(x, y) === 'o') { p.set(X, Y, 'i'); p.set(X + 1, Y, 'x'); p.set(X, Y + 1, 'I'); } }
    K.vignette(p, Q(26));
    return p;
  }

  let cv = null;
  function draw(c) {
    if (!cv) { cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint().draw(cv.getContext('2d')); }
    c.drawImage(cv, 0, 0);
  }
  return { T, W, H, draw, front: () => {}, ambience: { wind: 0 }, focus: [0, MID * T - 112] };
}
