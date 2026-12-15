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
