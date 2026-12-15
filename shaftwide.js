// The floor of the shaft, expanded (rules/wide-deep.js; docs/EXPANSION.md), painted natively at a tile pitch of T (20).
// throne.js paintShaft's hand, on the round floor: the Well-City's own square, the oldest stone in the game, pale flags
// worn hollow with every joint run with gold; the shaft's rock rising round it into the dark; lapis only in the benches;
// Morvane's seat on the well-head, dark wood and Veyr's violet cloth, facing out. The light from far up falls on the
// middle of the floor and leaves the rim in the dark. The Star's moving band is drawn over this by the battle.
import * as K from './paintkit.js';
import { SHAFT } from './rules/wide-deep.js';
const HM = window.HM;
const { Pix } = HM;
const h2 = K.h2;

export function makeShaftWide(T = 20) {
  const { ROWS: rows, TW, TH, SEAT, BENCHES, GAPS } = SHAFT;
  const W = TW * T, H = TH * T, Q = (n) => Math.round((n * T) / 16);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? '#' : rows[y][x]);
  const bench = new Set(BENCHES.map(([x, y]) => `${x},${y}`));
  const cx = SEAT[0] * T + T / 2, cy = SEAT[1] * T + T / 2, mx = W * 0.47, my = H * 0.5; // the seat; the middle of the floor

  // how far into the rock's shadow a floor pixel lies (0 open, 1 at the wall): the round shaft's foot, softened out of
  // its tile steps by distance to the nearest rock tile (not the benches)
  const rock = (x, y) => at(x, y) === '#' && !bench.has(`${x},${y}`);
  function nearRock(X, Y) {
    const x = Math.floor(X / T), y = Math.floor(Y / T), R = Q(14); let d = 1e9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (rock(x + i, y + j)) {
      const x0 = (x + i) * T, y0 = (y + j) * T, dx = Math.max(x0 - X, 0, X - (x0 + T - 1)), dy = Math.max(y0 - Y, 0, Y - (y0 + T - 1)); d = Math.min(d, Math.hypot(dx, dy)); }
    return d >= R ? 0 : (1 - d / R) ** 1.5;
  }
  function paint() {
    const p = new Pix(W, H);
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const x = Math.floor(X / T), y = Math.floor(Y / T), c = at(x, y);
      const n = K.vnoise(X, Y, 11) * 0.6 + K.vnoise(X, Y, 3, 4) * 0.4;
      if (c === '#' && !bench.has(`${x},${y}`)) { // the shaft's rock: lit faces where it meets the floor, black behind
        const face = (at(x, y + 1) !== '#' && !bench.has(`${x},${y + 1}`)) || at(x + 1, y) === 'o' || at(x - 1, y) === 'o';
        p.set(X, Y, face ? K.ramp(X, Y, 0.35 - (Y % T) / T * 0.2 + (n - 0.5) * 0.35, ['K', 'k', 'u', 't']) : K.ramp(X, Y, 0.13 + (n - 0.5) * 0.3, ['K', 'K', 'k', 'u']));
        continue;
      }
      // flagstones, irregular, each joint gold; lighter toward the middle, where the light from above falls
      const cw = Q(12), ch = Q(9), cell = ((X / cw) | 0) + ((Y / ch) | 0) * 61, off = h2(cell, 5) % 4;
      const joint = (X + off) % cw === 0 || (Y + ((X / cw) | 0) % 3) % ch === 0;
      const lit = 1 - Math.min(1, Math.hypot((X - mx) / 1.25, Y - my) / (H * 0.62)), dark = nearRock(X, Y);
      if (dark > 0 && K.dither(X, Y, dark)) { p.set(X, Y, dark > 0.55 && K.dither(X + 1, Y, dark - 0.4) ? 'K' : 'k'); continue; } // the rock's shadow
      p.set(X, Y, joint ? (h2(X, Y) % 5 ? 'y' : 'Y') : K.ramp(X, Y, 0.25 + lit * 0.45 + (n - 0.5) * 0.25, ['k', 'x', 'v', 'V']));
    }
    // the rock's foot: a dark lip where the floor meets the shaft wall
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) !== '#' && at(x, y - 1) === '#' && !bench.has(`${x},${y - 1}`)) p.hline(x * T, x * T + T - 1, y * T, 'K');
    // the old square's fallen stones (rubble): squared blocks that came down the shaft, each with its shadow
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'r') { const X = x * T, Y = y * T;
      K.shadowBlob(p, X + T / 2, Y + T - Q(3), Q(7), Q(2));
      p.rect(X + Q(1), Y + Q(4), Q(10), Q(9), 'i'); p.hline(X + Q(1), X + Q(10), Y + Q(4), 'x'); p.vline(X + Q(11), Y + Q(4), Y + Q(12), 'k'); p.hline(X + Q(1), X + Q(10), Y + Q(13), 'k');
      p.rect(X + Q(9), Y + Q(8), Q(6), Q(6), 'I'); p.hline(X + Q(9), X + Q(14), Y + Q(8), 'i'); p.hline(X + Q(2), X + Q(8), Y + Q(8), 'y'); p.set(X + Q(5), Y + Q(10), 'k'); }
    // the benches: blue stone, a ring round the well-head, worn on the inside where people sat
    for (const [x, y] of BENCHES) { const X = x * T, Y = y * T;
      p.rect(X + Q(1), Y + Q(3), T - Q(2), Q(11), 'B'); p.hline(X + Q(1), X + T - Q(1) - 1, Y + Q(3), 'b'); p.hline(X + Q(1), X + T - Q(1) - 1, Y + Q(13), 'k');
      const inner = Math.hypot(X + T / 2 - cx, Y + T / 2 - cy) < Q(60); for (let k = 0; k < 3; k++) p.set(X + Q(3) + k * Q(4), Y + Q(8), inner ? 'b' : 'B'); }
    // the gaps: a worn threshold stone in each of the four ways into the ring
    for (const [x, y] of Object.values(GAPS)) { const X = x * T, Y = y * T; p.rect(X + Q(3), Y + Q(3), T - Q(6), T - Q(6), 'v'); p.hline(X + Q(3), X + T - Q(3) - 1, Y + Q(3), 'V'); }
    // the well-head: a gold-jointed lip, and the dark going down
    { const r = Q(13); for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) { const d = Math.hypot(xx, yy);
      if (d < r + 0.5) p.set(cx + xx, cy + yy, d > r - Q(3) ? ((Math.atan2(yy, xx) * 7 | 0) % 2 ? 'Y' : 'v') : d > r - Q(4) ? 'k' : 'K'); } }
    // Morvane's seat on the well-head, facing out (east, away from the ring): dark wood, violet cloth, too high
    { const X = cx - Q(6), Y = cy - Q(18); K.shadowBlob(p, cx, cy + Q(8), Q(7), Q(2));
      p.rect(X + Q(6), Y, Q(4), Q(22), 'Q'); p.vline(X + Q(9), Y, Y + Q(21), 's'); p.rect(X + Q(6), Y, Q(4), Q(2), 'q');
      p.rect(X + Q(2), Y + Q(13), Q(12), Q(4), 'Q'); p.hline(X + Q(2), X + Q(13), Y + Q(13), 'q'); p.rect(X + Q(3), Y + Q(14), Q(9), Q(2), 'A'); p.hline(X + Q(3), X + Q(11), Y + Q(14), 'a');
      p.vline(X + Q(3), Y + Q(17), Y + Q(24), 'Q'); p.vline(X + Q(12), Y + Q(17), Y + Q(24), 'Q'); }
    // the stair at the west, coming down from the dark; the well-stair at the east, coming up from below
    for (let y = 0; y < TH; y++) if (at(0, y) === '-') { const Y = y * T; for (let k = 0; k < 5; k++) p.rect(0, Y + k * Q(4), Q(12) - k * Q(2), Q(3), k % 2 ? 'x' : 'v'); }
    { const Y = SEAT[1] * T, X = (TW - 1) * T; for (let k = 0; k < 4; k++) p.rect(X + k * Q(3), Y + k * 2, T - k * Q(3), T - k * 4, k % 2 ? 'k' : 'K'); }
    // the rim of the old square: a line of small letters south of the ring, cut small and worn smooth
    { const X = GAPS.s[0] * T - Q(14), Y = 19 * T + Q(12); for (let k = 0; k < 24; k++) if (h2(k, 7) % 4) p.set(X + k * 2, Y, 'y'); p.hline(X - 2, X + 48, Y + 2, 'k'); }
    K.vignette(p, Q(30));
    return p;
  }

  let cv = null;
  function draw(c) {
    if (!cv) { cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint().draw(cv.getContext('2d')); }
    c.drawImage(cv, 0, 0);
  }
  return { T, W, H, draw, front: () => {}, ambience: { wind: 0 }, focus: [0, SEAT[1] * T - 112] };
}
