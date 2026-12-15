// The woodland convention, shared by the two woodland battles (the Forty-Seventh Village, hwwide.js; the Way Under the
// Leaves, waywide.js), after the director's eighth review: "make walkable and impassable woodland immediately
// distinguishable", and keep the ground quiet so the units read first (DIRECTION.md, visual hierarchy).
//
//   wood you can walk ('f', Forest: cost 2, cover) = single trees, two or three to a tile, with the floor showing between
//     them: a trunk under every crown, a shadow off the moon, never a closed canopy. Nothing in these fields is wood you
//     cannot walk; only the field's own edge sinks into a closed dark (the vignette).
//   clearings ('.') = open, moonlit floor.
//   trails = worn earth that winds, never a ruled line.
//   fire ('b') = clusters of flame on each tile, of different heights, round a burning tree; never a band.
//   ash ('a') = grey drift over char, the old ground showing through at the edges, embers, standing snags.
//
// Crowns are drawn in three or four tones with little texture: the surface stays calm under the sprites.
import * as K from './paintkit.js';

const h2 = K.h2;
const YEW = ['K', 'k', 'u', 't'], OAK_COOL = ['k', 'u', 't', 'T'], OAK = ['k', 'h', 'g', 'G'];

/** one crown, from above and a little south, lit from the upper right: a dark rim low-left, a lit cap, a few leaf-breaks */
export function crown(p, X, Y, r, kind = 'oak', seed = 0) {
  const keys = kind === 'yew' ? YEW : kind === 'oakcool' ? OAK_COOL : OAK;
  K.shadowBlob(p, X - 1, Y + Math.round(r * 0.75), r * 1.05, r * 0.6); // the shadow on the floor, off the moon (low left)
  p.vline(X, Y + r - 2, Y + r + 1, 'k'); p.vline(X + 1, Y + r - 2, Y + r, 'I'); // the trunk, just showing under it
  const ry = r - (kind === 'yew' ? 0 : 1);
  for (let y = -ry - 1; y <= ry; y++) for (let x = -r - 1; x <= r + 1; x++) {
    const d = (x * x) / (r * r) + (y * y) / (ry * ry), edge = 1 + (K.vnoise(X + x, Y + y, 3, seed) - 0.5) * 0.35;
    if (d > edge) continue;
    const l = (x * 0.55 - y * 0.85) / r; // toward the moon
    const v = d > edge - 0.22 && l < 0.1 ? 0.05 : 0.38 + l * 0.42 + (K.vnoise(X + x, Y + y, 4, seed + 3) - 0.5) * 0.12;
    p.set(X + x, Y + y, K.ramp(X + x, Y + y, v, keys));
  }
  if (kind !== 'yew') for (let n = 0; n < 3; n++) { const a = h2(seed + n, 7) % 6, b = h2(7, seed + n) % 4; p.set(X - r + 2 + a * 2, Y - 1 + b, keys[0]); } // breaks in the leaves
  p.set(X + (r >> 1), Y - (ry >> 1), keys[3]); p.set(X + (r >> 1) + 1, Y - (ry >> 1), keys[3]); // the moon on the cap
}

/**
 * Walkable wood, tile by tile: two trees to a tile (one where `sparse`, three in a few), set on four jittered slots so
 * no two tiles look alike, the crowns small enough that the floor shows between. Returns the trees (sorted back to front)
 * so a painter can add its own on top. kindOf(x, y, n) picks 'oak', 'oakcool' or 'yew' per tree.
 */
export function woodTrees(T, tiles, kindOf, { sparse = () => false, size = 1 } = {}) {
  const Q = (n) => Math.round((n * T) / 16), out = [];
  const SLOTS = [[0.28, 0.3], [0.74, 0.42], [0.36, 0.78], [0.8, 0.86]];
  for (const [x, y] of tiles) {
    const n = h2(x * 5 + 1, y * 3 + 2), m = h2(y * 7 + 3, x * 11 + 1), count = sparse(x, y) ? 1 : n % 7 === 0 ? 3 : 2;
    const start = (n + m) % 4;
    for (let k = 0; k < count; k++) {
      const [sx, sy] = SLOTS[(start + k * 2 + (k > 1 ? 1 : 0)) % 4];
      const jx = (h2(n + k, m) % Q(7)) - Q(3.5), jy = (h2(m + k, n) % Q(6)) - Q(3);
      const r = Math.max(3, Math.round((Q(4.6) + (h2(x + k * 13, y) % Q(2.6)) - Q(0.6)) * size));
      out.push([x * T + Math.round(sx * T) + jx, y * T + Math.round(sy * T) + jy - Q(3), r, kindOf(x, y, n + k), x * 97 + y * 13 + k]);
    }
  }
  return out.sort((a, b) => a[1] - b[1]);
}

/** a wood floor under walkable trees: leaf-litter and moss, a little darker than the turf, a few roots and fallen twigs */
export function woodFloor(p, T, tiles, seed = 0) {
  const Q = (n) => Math.round((n * T) / 16);
  for (const [x, y] of tiles) {
    const X = x * T, Y = y * T;
    for (let n = 0; n < 3; n++) { const a = X + (h2(x * 3 + n, y + seed) % T), b = Y + (h2(y * 5 + n, x + seed) % T); p.set(a, b, n % 2 ? 'x' : 'I'); p.set(a + 1, b, 'k'); } // twigs and litter
    if (h2(x, y + seed) % 5 === 0) { const a = X + Q(3) + (h2(y, x) % Q(9)), b = Y + Q(11); p.hline(a, a + Q(4), b, 'k'); p.set(a + Q(4) + 1, b - 1, 'k'); p.set(a - 1, b + 1, 'I'); } // a root across the floor
  }
}

/** a worn trail between points (tile units), winding: earth with a darker trodden middle, feathered at its edges */
export function trail(p, T, pts, w, { keys = ['x', 'I', 'v', 'l'], seed = 0 } = {}) {
  for (let s = 0; s + 1 < pts.length; s++) {
    const [ax, ay] = pts[s].map((v) => v * T), [bx, by] = pts[s + 1].map((v) => v * T), n = Math.ceil(Math.hypot(bx - ax, by - ay));
    for (let s2 = 0; s2 <= n; s2++) {
      const cx = Math.round(ax + ((bx - ax) * s2) / n), cy = Math.round(ay + ((by - ay) * s2) / n);
      for (let j = -w; j <= w; j++) for (let i = -w; i <= w; i++) {
        const d = Math.hypot(i, j) / (w + 0.5); if (d > 1) continue;
        const X = cx + i, Y = cy + j; if (d > 0.7 && !K.dither(X, Y, (1 - d) / 0.3)) continue;
        p.set(X, Y, K.ramp(X, Y, 0.5 + (K.vnoise(X, Y, 5, seed) - 0.5) * 0.35 - (d < 0.35 ? 0.15 : 0), keys));
      }
    }
  }
}

/** a winding line through a row of tiles: y offset (pixels) of a way's middle at pixel X, continuous across tiles */
export const wind = (T, X, seed = 0) => Math.round(Math.sin(X / (T * 1.7) + seed) * T * 0.18 + Math.sin(X / (T * 0.63) + seed * 2) * T * 0.07);

/** one ash tile at (X, Y): char and grey drift, a medium value (not a black slab), feathered into the ground round it
 *  where the neighbour isn't ash; embers; a snag or two where a tree stood (wasTree) */
export function ashTile(q, T, x, y, isAsh, wasTree, seed = 0) {
  const Q = (n) => Math.round((n * T) / 16), X = x * T, Y = y * T, F = Q(4);
  for (let j = -F; j < T + F; j++) for (let k = -F; k < T + F; k++) {
    const out = j < 0 || k < 0 || j >= T || k >= T;
    if (out) { const nx = x + (k < 0 ? -1 : k >= T ? 1 : 0), ny = y + (j < 0 ? -1 : j >= T ? 1 : 0); if (isAsh(nx, ny)) continue; const d = Math.max(-j, -k, j - T + 1, k - T + 1) / F; if (!K.dither(X + k, Y + j, 0.55 * (1 - d) * (0.6 + K.vnoise(X + k, Y + j, 3, seed)))) continue; }
    const n = K.vnoise(X + k, Y + j, 7, seed) * 0.7 + K.vnoise(X + k, Y + j, 2.5, seed + 4) * 0.3;
    q.set(X + k, Y + j, n > 0.6 ? 'i' : n > 0.38 ? 'I' : 'k'); // grey drift, char, the burnt earth: three calm tones
  }
  for (let n = 0; n < (h2(x, y + seed) % 3) - 1; n++) { const a = X + 1 + (h2(x * 7 + n, y) % (T - 2)), b = Y + 1 + (h2(y * 3 + n, x) % (T - 2)); q.set(a, b, n % 2 ? 'D' : 'E'); if (n === 0) q.set(a + 1, b, 'D'); } // embers, still alive
  if (!wasTree) return;
  for (let n = 0; n < (h2(x, y) % 3 ? 1 : 0); n++) { // a snag: the trunk the fire left, black, a grey lit edge, a broken limb
    const sx = X + Q(3) + (h2(y + n * 7, x) % Q(10)), top = Y + Q(1) + (h2(x + n, 9) % Q(4)), foot = Y + Q(11) + (h2(x, y + n) % Q(3));
    q.set(sx - 1, foot + 1, 'K'); q.set(sx + 2, foot + 1, 'K'); q.vline(sx, top, foot, 'K'); q.vline(sx + 1, top + 1, foot, 'k'); q.set(sx + 1, top, 'i');
    if (h2(x, y + n) % 2) { q.line(sx, top + Q(4), sx - Q(3), top + Q(2), 'K'); } else { q.line(sx + 1, top + Q(3), sx + Q(3), top + Q(1), 'K'); q.set(sx + Q(3), top + Q(1), 'i'); }
  }
  if (h2(x * 3, y) % 4 === 0) { const a = X + Q(2), b = Y + Q(12) + (h2(y, x * 3) % Q(3)); q.line(a, b, a + Q(9), b - Q(2), 'K'); q.line(a, b + 1, a + Q(9), b - Q(2) + 1, 'k'); q.set(a + Q(4), b - 1, 'D'); } // a fallen limb, glowing in a crack
}

/** the flames on one burning tile, frame f, into q at (X, Y) (q's coordinates): an ember bed in two or three patches,
 *  a burning trunk, and tongues of different heights from different places, so a row of burning tiles is not a band */
export function fireTile(q, T, X, Y, x, y, f, { tree = true } = {}) {
  const Q = (n) => Math.round((n * T) / 16), n0 = h2(x * 13, y * 7);
  // the ember bed: patches, not the whole tile
  for (let b = 0; b < 2 + (n0 % 2); b++) {
    const cx = X + Q(3) + (h2(x + b * 5, y) % Q(10)), cy = Y + Q(9) + (h2(y + b * 3, x) % Q(6)), rx = Q(4) + (h2(b, n0) % Q(3)), ry = Math.max(2, rx >> 1);
    for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) {
      const d = (i * i) / (rx * rx) + (j * j) / (ry * ry); if (d > 1) continue;
      const e = 1 - d + (K.vnoise(cx + i, cy + j + f, 2.5, b) - 0.5) * 0.6;
      q.set(cx + i, cy + j, e > 0.75 ? 'F' : e > 0.45 ? 'E' : e > 0.2 ? 'D' : 's');
    }
  }
  // a burning trunk, where a tree stood
  if (tree) { const tx = X + Q(6) + (n0 % Q(6)); q.vline(tx, Y + Q(1), Y + Q(13), 'K'); q.vline(tx + 1, Y + Q(2), Y + Q(13), 's'); q.line(tx, Y + Q(5), tx - Q(3), Y + Q(2), 'K'); }
  // tongues: three or four, each from its own place, its own height (a hash and the frame), leaning with the wind
  const tongues = 3 + (n0 % 2);
  for (let t = 0; t < tongues; t++) {
    const hb = h2(n0 + t * 31, t), fx = X + Q(2) + (hb % Q(12)), base = Y + Q(10) + (h2(t, n0) % Q(5));
    const tall = (hb % 5 === 0 ? Q(16) : Q(7)) + ((f + t * 3 + x * 2) % Q(6)), sway = Math.sin((f + t * 5 + x * 3) / 2.2) * 1.6 + 1;
    for (let j = 0; j < tall; j++) {
      const u = j / tall, w = Math.max(0, Math.round((1 - u) * (hb % 5 === 0 ? 2.8 : 2) * T / 16)), cx = Math.round(fx + sway * u * u * 2);
      for (let i = -w; i <= w; i++) q.set(cx + i, base - j, u > 0.78 ? 'F' : Math.abs(i) < w ? (u > 0.45 ? 'F' : 'E') : 'D');
    }
    if ((f + t) % 3) q.set(Math.round(fx + sway * 2), base - tall, 'w');
  }
  // sparks, and a wisp of smoke going up off the tile
  for (let s = 0; s < 3; s++) { const sy = Y - ((f * 2 + s * 9 + x * 5) % Q(22)), sx = X + Q(5) + s * Q(3) + Math.round(Math.sin((f + s * 7) / 4) * 2); q.set(sx, sy, s % 2 ? 'E' : 'F'); }
  for (let s = 0; s < 5; s++) { const sy = Y - Q(6) - ((f + s * 4 + x * 3) % Q(16)), sx = X + Q(8) + Math.round(Math.sin((f + s * 3 + y) / 5) * Q(3)) + (s >> 1); if (K.dither(sx, sy, 0.5)) q.set(sx, sy, s % 2 ? 'I' : 'i'); }
}

// ---------------------------------------------------------------------------------------------------------------------
// The open country, in the Twin Fords' hand (fordwide.js; the ninth review, Dec 15: "the Fords should be the reference
// standard for outdoor environments ... consolidate the strongest existing assets into a consistent visual language").
// Daylight convention: lit from the upper left, shadows to the lower right. The Fords, Greywater and the band camps all
// paint their meadow, trees, copses and hills with these, so the outdoor fields read as one world; each place keeps
// its own light (Greywater's lilac evening, the camps' dusk and deep shade) as a tint over the top.

/** one pixel of meadow turf for a value v (0..1): four greens, dithered only right at the boundaries */
export function turf(X, Y, v) {
  const keys = ['h', 'g', 'G', 'H'], cuts = [0.36, 0.58, 0.8];
  let k = 0; while (k < cuts.length && v >= cuts[k]) k++;
  for (let c = 0; c < cuts.length; c++) { const d = v - cuts[c]; if (Math.abs(d) < 0.035) return keys[K.dither(X, Y, 0.5 + d / 0.07) ? c + 1 : c]; }
  return keys[k];
}
/** the meadow over the whole picture: broad patches of one tone, the grain faint, long grass where nobody walks, tufts */
export function meadow(p, W, H, { lift = 0 } = {}) { // lift: the whole meadow a little lighter (a field that a tint darkens after)
  const longGrass = (X, Y) => K.vnoise(X, Y, 22, 4) > 0.58;
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    const n = K.vnoise(X, Y, 90, 11) * 0.45 + K.vnoise(X, Y, 40) * 0.35 + K.vnoise(X, Y, 14, 3) * 0.16 + K.vnoise(X, Y, 4, 7) * 0.04;
    const v = 0.6 + lift + (n - 0.5) * 0.5 + ((W - X) / W + (H - Y) / H) * 0.1 - (longGrass(X, Y) ? 0.07 : 0);
    p.set(X, Y, turf(X, Y, v));
  }
  for (let Y = 2; Y < H; Y++) for (let X = 1; X < W - 1; X++) {
    const h = K.h2(X, Y), long = longGrass(X, Y);
    if (h % (long ? 89 : 977)) continue;
    p.set(X, Y, 'h'); p.set(X - 1, Y - 1, 'g'); p.set(X + 1, Y - 1, 'g'); p.set(X, Y - 2, long ? 'G' : 'g'); if (long && h % 2) p.set(X + 1, Y - 2, 'H');
  }
}
/** a leaf clump: ragged outline, lit upper left, a dark underside */
export function clump(p, cx, cy, r, seed = 0, dark = 0) {
  for (let y = -r; y <= r; y++) for (let x = -r - 1; x <= r + 1; x++) {
    const d = (x * x) / ((r + 1) * (r + 1)) + (y * y) / (r * r);
    if (d > 1 + (K.vnoise(cx + x, cy + y, 3, seed) - 0.5) * 0.5) continue;
    const l = (-x * 0.55 - y * 0.85) / r, tex = K.vnoise(cx + x, cy + y, 2.2, seed + 3) - 0.5;
    p.set(cx + x, cy + y, K.ramp(cx + x, cy + y, 0.45 + l * 0.36 + tex * 0.35 - dark - (d > 0.7 && y > 0 ? 0.25 : 0), ['k', 'h', 'g', 'G', 'H']));
  }
}
/** a soft elliptical shadow on the ground */
export function softShadow(p, cx, cy, rx, ry) {
  const { SHADE } = window.HM;
  p.tint(SHADE, (x, y) => { const dx = (x - cx) / rx, dy = (y - cy) / ry, d = dx * dx + dy * dy; return d < 1 && (d < 0.55 || K.dither(x, y, 1 - d)); }, Math.floor(cx - rx), Math.floor(cy - ry), Math.ceil(cx + rx), Math.ceil(cy + ry));
}
/** a field tree: an oak of four clumps or a stepped pine, its trunk and a soft shadow to the lower right */
export function fieldTree(p, X, Y, r, kind, seed = X * 7 + Y) {
  softShadow(p, X + r * 0.8, Y + r * 0.9, r * 1.5, r * 0.75);
  p.rect(X, Y + r - 2, 2, 4, 's'); p.set(X, Y + r - 2, 'r');
  if (kind === 'pine') { for (let j = 0; j <= r * 2 + 3; j++) { const hw = Math.round((j / (r * 2 + 3)) * r); for (let i = -hw; i <= hw; i++) p.set(X + 1 + i, Y - r - 3 + j, i < -hw / 3 ? (j % 3 ? 'g' : 'h') : i > hw / 2 ? 'k' : (j % 3 === 2 ? 'k' : 'h')); } return; }
  for (const [dx, dy, s] of [[-r * 0.5, r * 0.15, 0.7], [r * 0.55, 0, 0.7], [0, -r * 0.45, 0.78], [r * 0.1, r * 0.35, 0.6]]) clump(p, Math.round(X + dx), Math.round(Y + dy), Math.max(2, Math.round(r * s)), seed + dx);
}
/**
 * Woods as copses: each on its own floor of leaf-litter, the trees on a jittered grid through it, pine or oak by where
 * they stand (pine above `pines` on a broad noise). isWood(tx, ty) says which tiles are wood. Returns the stands
 * [X, Y, r, kind] (not yet drawn) so a painter can add its own before drawing them back to front with fieldTree.
 */
export function copse(p, T, W, H, isWood, { pines = 0.58 } = {}) {
  const { SHADE } = window.HM, Q = (n) => Math.round((n * T) / 16);
  const woodAt = (tx, ty) => (isWood(tx, ty) ? 1 : 0);
  const wood = (X, Y) => {
    const fx = (X - T / 2) / T, fy = (Y - T / 2) / T, x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0;
    return (woodAt(x0, y0) * (1 - ax) + woodAt(x0 + 1, y0) * ax) * (1 - ay) + (woodAt(x0, y0 + 1) * (1 - ax) + woodAt(x0 + 1, y0 + 1) * ax) * ay + (K.vnoise(X, Y, 11, 9) - 0.5) * 0.35;
  };
  p.tint(SHADE, (X, Y) => { const w = wood(X, Y); return w > 0.42 && (w > 0.5 || K.dither(X, Y, 0.5)); }); // the floor: leaf-litter and shade
  const stands = [];
  for (let gy = 0; gy < H + T; gy += Q(6)) for (let gx = 0; gx < W + T; gx += Q(7)) {
    const X = gx + (K.h2(gx, gy) % Q(5)) - Q(2), Y = gy + (K.h2(gy, gx) % Q(5)) - Q(2);
    if (wood(X, Y) < 0.58) continue;
    const pine = K.vnoise(X, Y, 40, 17) > pines, r = Q(4 + (K.h2(X, Y) % 4));
    stands.push([X, Y, pine ? Math.max(3, r - 1) : r, pine ? 'pine' : 'oak']);
  }
  return stands;
}
/**
 * Hills as one rise of ground: hillAt(tx, ty) gives 1 for a hill tile, 1.6 for a crown, 0 elsewhere; neighbouring hill
 * tiles make one rise, lit on the faces turned to the upper left, a shadow thrown to the lower right beyond the foot.
 * Returns height(X, Y) so a painter can put rocks or a summit on it.
 */
export function rises(p, T, W, H, hillAt) {
  const { SHADE } = window.HM, Q = (n) => Math.round((n * T) / 16);
  const height = (X, Y) => {
    const fx = (X - T / 2) / T, fy = (Y - T / 2) / T, x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0, sx = ax * ax * (3 - 2 * ax), sy = ay * ay * (3 - 2 * ay);
    const v = (hillAt(x0, y0) * (1 - sx) + hillAt(x0 + 1, y0) * sx) * (1 - sy) + (hillAt(x0, y0 + 1) * (1 - sx) + hillAt(x0 + 1, y0 + 1) * sx) * sy;
    return v > 0 ? v + (K.vnoise(X, Y, 9, 13) - 0.5) * 0.22 : 0;
  };
  const RISE = 0.3;
  p.tint(SHADE, (X, Y) => height(X, Y) < RISE && height(X - Q(4), Y - Q(3)) > RISE + 0.15 && (K.dither(X, Y, 0.7)));
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    const h0 = height(X, Y); if (h0 < RISE) continue;
    const gx = height(X + 2, Y) - height(X - 2, Y), gy = height(X, Y + 2) - height(X, Y - 2), lit = Math.max(-0.5, Math.min(0.5, (gx * 0.6 + gy * 0.8) * (T / 12)));
    const foot = h0 < RISE + 0.08, v = 0.52 + lit * 0.8 + (h0 - 1) * 0.1 + (K.vnoise(X, Y, 3, 5) - 0.5) * 0.1;
    p.set(X, Y, foot ? (lit > 0 ? 'G' : 'h') : K.ramp(X, Y, v, ['h', 'g', 'G', 'H']));
  }
  return height;
}
