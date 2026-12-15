// Light for the places underground (the director's eighth review, Dec 15: quiet floors, pools of light and deep shadow,
// the ground last in the visual hierarchy). A painter lists its light sources, the ones it draws (braziers, lamps, the
// shaft of daylight through a broken vault), and the ground is coloured by how much of that light reaches it, in flat
// bands: a flagstone is one colour, not a field of dither. Only where one band meets the next is there a thin feather.
import * as K from './paintkit.js';
const HM = window.HM;

/** a round pool of light at (x, y), radius r, strength s (0..1), falling off smoothly */
export const pool = (x, y, r, s = 1) => (X, Y) => { const d = Math.hypot(X - x, (Y - y) * 1.15) / r; return d >= 1 ? 0 : s * (1 - d) * (1 - d) * (3 - 2 * (1 - d)) / 1; };
/** a shaft of light falling through a gap overhead: a soft-edged ellipse on the floor */
export const shaft = (x, y, rx, ry, s = 1) => (X, Y) => { const d = Math.hypot((X - x) / rx, (Y - y) / ry); return d >= 1 ? 0 : s * Math.min(1, (1 - d) * 2.2); };
/** light along a line (a lit road, the glow from a doorway), falling off with distance from it */
export const glow = (x0, y0, x1, y1, r, s = 1) => (X, Y) => {
  const dx = x1 - x0, dy = y1 - y0, t = Math.max(0, Math.min(1, ((X - x0) * dx + (Y - y0) * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(X - (x0 + t * dx), Y - (y0 + t * dy)) / r;
  return d >= 1 ? 0 : s * (1 - d) * (1 - d);
};

/** the light over the whole picture: ambient (a number or a function of X, Y) plus every source, as a Float32Array */
export function lightOf(W, H, ambient, sources) {
  const L = new Float32Array(W * H);
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    let v = typeof ambient === 'function' ? ambient(X, Y) : ambient;
    for (const f of sources) v += f(X, Y);
    L[Y * W + X] = v;
  }
  return L;
}

/** a ramp by value, in flat bands; only the last sliver of a band is feathered into the next (no field of dither) */
export function band(X, Y, v, keys, feather = 0.18) {
  const f = Math.max(0, Math.min(0.999, v)) * (keys.length - 1), k = Math.floor(f), r = f - k;
  const up = r > 1 - feather && K.dither(X, Y, (r - (1 - feather)) / feather * 0.5);
  return keys[Math.min(keys.length - 1, k + (up ? 1 : 0))];
}

/**
 * Flagstones, flat: each stone takes one value (the light at its middle, give or take its own small difference), so the
 * floor reads as stone laid by hand, not noise (`within` > 0 lets the light vary across a stone, feathered). `stone(X, Y)` says which stone a pixel is in: [id, isJoint].
 * `keys(cx, cy, X, Y)` the ramp for the stone whose middle is (cx, cy) (a stone is warm or cool as a whole); `test(X, Y)` whether to paint it at all. Light still varies across a stone's face a
 * little (a quarter as much), so a pool's edge is soft without being dithered everywhere.
 */
export function flags(p, L, W, x0, y0, x1, y1, stone, keys, test = () => true, { bias = 0.05, joint = 'k', wear = 0, within = 0.75, whole = false } = {}) {
  // within: how much the light varies across one stone's face; whole: a stone takes its warm or cool ramp as a whole.
  // Both off by default since the first in-game look: tile-sized stones lit whole read as squares, not pools of light
  for (let Y = y0; Y < y1; Y++) for (let X = x0; X < x1; X++) {
    if (!test(X, Y)) continue;
    const [id, j, cx, cy] = stone(X, Y), b = ((K.h2(id, 7) % 21) - 10) / 10 * bias;
    const mid = L[Math.min(L.length - 1, Math.max(0, cy * W + cx))], here = L[Y * W + X], v = mid * (1 - within) + here * within + b;
    // per pixel, the warm or cool ramp is read a few pixels off at random, so a pool's rim scatters instead of ending in a line
    const jx = (K.h2(X, Y * 3) % 13) - 6, jy = (K.h2(Y, X * 5) % 13) - 6;
    const ks = whole ? keys(cx, cy, X, Y) : keys(X + jx, Y + jy, X, Y), c = band(X, Y, v, ks, within ? 0.18 : 0);
    if (j) { p.set(X, Y, joint === 'shade' ? HM.SHADE[c] : joint); continue; }
    p.set(X, Y, c);
    if (wear && K.h2(X * 3 + id, Y) % wear === 0) p.set(X, Y, HM.SHADE[c]); // a pit in the stone, here and there
  }
}

/** a grid of stones w × h px, every other course staggered by `stagger` px: for flags() */
export const grid = (w, h, stagger = 0, ox = 0, oy = 0) => (X, Y) => {
  const r = Math.floor((Y - oy) / h), sx = X - ox + (r % 2 ? stagger : 0), c = Math.floor(sx / w);
  const j = (Y - oy) % h === 0 || sx % w === 0;
  return [r * 997 + c, j, Math.floor(c * w - (r % 2 ? stagger : 0) + ox + w / 2), Math.floor(r * h + oy + h / 2)];
};

/** warm the light where a fire reaches: WARM over it, flat; at the pool's edge only the lit stone warms (the dark stays
 *  dark), so the glow fades in steps rather than ending in a disc */
const LIT = new Set(['l', 'L', 'm', 'x', 'v', 'V', 'w', 't', 'T', 'U', 'y', 'Y']);
export function warm(p, Wl, x0, y0, x1, y1, at = 0.32) {
  p.tint(HM.WARM, (X, Y) => { const w = Wl(X + (K.h2(X, Y * 3) % 15) - 7, Y + (K.h2(Y, X * 5) % 15) - 7), c = p.get(X, Y); // read a few pixels off: the rim scatters if (c === 'K' || c === 'k') return false;
    return LIT.has(c) ? w > at || (w > at * 0.8 && K.dither(X, Y, 0.5)) : w > at * 1.8 || (w > at * 1.5 && K.dither(X, Y, 0.5)); }, x0, y0, x1, y1);
}

/** a brazier on a tripod: iron bowl, coals, a flame (the light it gives is the painter's to add as a source) */
export function brazier(p, X, Y, s = 1) {
  const q = (n) => Math.round(n * s);
  K.shadowBlob(p, X, Y + q(9), q(6), q(2));
  p.line(X - q(4), Y + q(9), X, Y + q(2), 'K'); p.line(X + q(4), Y + q(9), X, Y + q(2), 'K'); p.vline(X, Y + q(2), Y + q(9), 'k');
  p.rect(X - q(5), Y - q(1), q(11), q(3), 'K'); p.hline(X - q(5), X + q(5), Y - q(1), 'I');
  p.hline(X - q(4), X + q(4), Y - q(2), 'D'); p.hline(X - q(3), X + q(3), Y - q(3), 'E');
  p.rect(X - q(2), Y - q(6), q(5), q(3), 'E'); p.rect(X - q(1), Y - q(8), q(3), q(3), 'F'); p.set(X, Y - q(9), 'W'); p.set(X - q(2), Y - q(7), 'E');
}
