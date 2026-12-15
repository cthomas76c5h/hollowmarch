// The Twin Fords at full size: the first battlefield built to the director's map standard (docs/DIRECTION.md,
// "Battlefield scale and camera", Dec 15). 36×26 tiles, a 576×416 picture, seen through the camera a screen at a time.
// The river Hollow meanders south down the middle with five crossings: an upstream ford, the old imperial bridge,
// the march's footbridge, a ford below it, and the wide shallows in the south. The mill stream cuts the east bank in
// two and is crossed only at its two fords. West bank: the march's keep and watch post, the hamlet, the old wood.
// East bank: the burning mill, the miller's cottage, two Pennant camps, the hilltop over the crossings, the farms.
// It is painted from its tiles (each feature where the rules grid says it is), in the original Ford's hand
// (ford.js): the same turf, water, woods, hills, forts and cottages, and the mill, burning.
import * as K from './paintkit.js';
const HM = window.HM;
const { Pix, SHADE, LIGHT } = HM;

import { ROWS as rows, TW, TH } from './rules/wide-ford.js';
export { rows };
/** the mill (a village tile: the burning landmark) */
export const MILL = [22, 4];
const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
const WET = new Set(['~', 's', '=']);

function turf(X, Y, v) {
  const keys = ['h', 'g', 'G', 'H'], cuts = [0.36, 0.58, 0.8];
  let k = 0; while (k < cuts.length && v >= cuts[k]) k++;
  for (let c = 0; c < cuts.length; c++) { const d = v - cuts[c]; if (Math.abs(d) < 0.035) return keys[K.dither(X, Y, 0.5 + d / 0.07) ? c + 1 : c]; }
  return keys[k];
}

/**
 * The field painted natively at a tile pitch of T px (16: the size it was first drawn at; 20: the director's standard
 * for the big maps, Dec 15). Not an enlargement: every pixel is computed at the new size. The ground's grain stays one
 * pixel fine; what stands on a tile (a fort, a cottage, a hill, a ford, the mill) is drawn a T/16 larger, Q() rounding
 * each of its measurements. Returns the picture's size, where the mill's smoke rises, and the draw call.
 */
export const FORTS = [[3, 11, 'keep'], [9, 4, 'watch'], [27, 9, 'camp'], [32, 13, 'camp']];
export function makeFordWide(T = 20, { forts = FORTS } = {}) {
const W = TW * T, H = TH * T, k16 = T / 16, Q = (n) => Math.round(n * k16);
const px = (x) => x * T, py = (y) => y * T, tl = (v) => Math.floor(v / T);
const MILL_SMOKE = [MILL[0] * T + Q(12), MILL[1] * T - Q(8)];
function paint() {
  const p = new Pix(W, H);
  // ---- water as a smooth field: each tile is wet or dry, sampled between tile centres, so the banks meander along the
  // tile edges instead of stepping. wet(X, Y) > 0.5 is water; the band just under it is the sand lip.
  const wetAt = (tx, ty) => (WET.has(at(Math.max(0, Math.min(TW - 1, tx)), Math.max(0, Math.min(TH - 1, ty)))) ? 1 : 0);
  const wet = (X, Y) => {
    const fx = (X - T / 2) / T, fy = (Y - T / 2) / T, x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0;
    const sx = ax, sy = ay; // straight between tile centres: a river that shifts a column bends across it instead of stepping
    const v = (wetAt(x0, y0) * (1 - sx) + wetAt(x0 + 1, y0) * sx) * (1 - sy) + (wetAt(x0, y0 + 1) * (1 - sx) + wetAt(x0 + 1, y0 + 1) * sx) * sy;
    return v + (K.vnoise(X, Y, 23, 21) - 0.5) * 0.2 + (K.vnoise(X, Y, 7, 22) - 0.5) * 0.08;
  };
  const longGrass = (X, Y) => K.vnoise(X, Y, 22, 4) > 0.58;
  // ---- meadow: turf with a grain to it, lit from the upper left; long grass where nobody walks
  // the background, the quietest of the four levels (units, tactical ground, landmarks, then this): broad patches of
  // one tone, the grain kept faint, so the eye goes to what can be fought over and not to the grass
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    const n = K.vnoise(X, Y, 90, 11) * 0.45 + K.vnoise(X, Y, 40) * 0.35 + K.vnoise(X, Y, 14, 3) * 0.16 + K.vnoise(X, Y, 4, 7) * 0.04;
    const v = 0.6 + (n - 0.5) * 0.5 + ((W - X) / W + (H - Y) / H) * 0.1 - (longGrass(X, Y) ? 0.07 : 0);
    p.set(X, Y, turf(X, Y, v));
  }
  for (let Y = 2; Y < H; Y++) for (let X = 1; X < W - 1; X++) {
    const h = K.h2(X, Y), long = longGrass(X, Y);
    if (h % (long ? 89 : 977)) continue;
    p.set(X, Y, 'h'); p.set(X - 1, Y - 1, 'g'); p.set(X + 1, Y - 1, 'g'); p.set(X, Y - 2, long ? 'G' : 'g'); if (long && h % 2) p.set(X + 1, Y - 2, 'H');
  }
  // ---- the river and the mill stream: deep in the channel, a current drawn out long, pale at the edges, a sand lip
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    const w = wet(X, Y);
    if (w > 0.5) {
      const depth = Math.min(1, (w - 0.5) * 2.2), flow = K.vnoise(X * 3, Y / 4 + 0.3 * X, 6, 9);
      p.set(X, Y, depth < 0.08 ? 'x' : depth < 0.3 ? K.ramp(X, Y, 0.65 + flow * 0.3, ['t', 'T', 'U']) : K.ramp(X, Y, 0.25 - depth * 0.3 + flow * 0.55, ['u', 't', 'T']));
    } else if (w > 0.36) p.set(X, Y, w > 0.47 ? 'x' : K.ramp(X, Y, 0.45 + (K.vnoise(X, Y, 3) - 0.5) * 0.5 + (X % 2 ? 0 : 0.05), ['x', 'v', 'V']));
  }
  // the current: long pale strokes down the deep water
  for (let k = 0; k < 140; k++) {
    const X = K.h2(k, 31) * 7 % W, Y = K.h2(31, k) * 5 % H, l = 3 + (K.h2(k, k) % 7);
    if (wet(X, Y) < 0.85 || wet(X, Y + l) < 0.85) continue;
    for (let j = 0; j < l; j++) p.set(X, Y + j, j === 0 ? 'w' : k % 2 ? 'U' : 'T');
  }
  // reeds on the lip, in clumps
  const reed = (X, Y, n, seed) => { for (let k = 0; k < n; k++) { const x = X + (K.h2(k, seed) % 5) - 2, h = 3 + (K.h2(seed, k) % 4); p.vline(x, Y - h, Y, k % 2 ? 'h' : 'g'); p.set(x, Y - h, k % 3 ? 'G' : 'y'); } };
  for (let k = 0; k < 220; k++) { const X = K.h2(k, 77) * 11 % W, Y = K.h2(77, k) * 13 % H, w = wet(X, Y); if (w > 0.3 && w < 0.42 && !['=', 's', '-'].includes(at(tl(X), tl(Y)))) reed(X, Y, 3 + k % 4, k); }
  // ---- the fords: gravel shallows, stepping stones, the current breaking white over them
  for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === 's') {
    const X = px(tx), Y = py(ty), across = at(tx - 1, ty) === 's' || at(tx + 1, ty) === 's';
    for (let yy = Y; yy < Y + T; yy++) for (let xx = X; xx < X + T; xx++) if (wet(xx, yy) > 0.5) p.set(xx, yy, (across ? yy - Y : xx - X) < Q(2) || (across ? yy - Y : xx - X) > T - Q(3) ? 'T' : 'U');
    for (let yy = Y + Q(3); yy < Y + T - Q(2); yy += 2) for (let xx = X + 1 + (yy % 4); xx < X + T - 1; xx += 4) p.set(xx, yy, 'G');
    for (let i = 0; i < 3; i++) { const sx = X + Q(3) + i * Q(5), sy = Y + Q(6) + ((i + tx) % 2) * Q(3); p.ellipse(sx, sy, Q(2), 1, 'v'); p.hline(sx - 1, sx + 1, sy - 1, 'V'); p.set(sx + 2, sy + 2, 'w'); }
    for (let xx = X + 1; xx < X + T - 1; xx += 3) p.set(xx, Y + T - Q(2) + (xx % 2), 'w');
  }
  // ---- the bridges: each run of bridge tiles. The first (north) is the imperial bridge, squared stone; the second is
  // the march's own footbridge, timber, a plank missing.
  const runs = [];
  for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === '=' && at(tx - 1, ty) !== '=') { let n = 0; while (at(tx + n, ty) === '=') n++; runs.push([tx, ty, n]); }
  runs.forEach(([tx, ty, n], k) => {
    const X0 = px(tx) - Q(6), len = n * T + Q(12), Y = py(ty);
    if (k === 0) {
      p.rect(X0, Y + 1, len, Q(13), 'V'); p.hline(X0, X0 + len - 1, Y + 1, 'w'); p.hline(X0, X0 + len - 1, Y + Q(13), 'x');
      for (let i = 0; i < len; i += Q(8)) p.vline(X0 + i, Y + 2, Y + Q(12), 'v');
      p.hline(X0, X0 + len - 1, Y + Q(7), 'v'); p.hline(X0 + 4, X0 + len - 5, Y + 2, 'w');
      p.rect(X0, Y + Q(14), len, 2, 'v'); p.rect(X0 + Q(10), Y + Q(14), len - Q(20), 2, 'k'); p.hline(X0 + Q(10), X0 + len - Q(11), Y + Q(14) + 2, 'u');
      for (const xx of [X0 - 1, X0 + len - Q(3)]) { p.rect(xx, Y - Q(3), Q(4), Q(6), 'V'); p.hline(xx, xx + Q(4) - 1, Y - Q(3), 'w'); p.set(xx + 1, Y - Q(3) - 1, 'w'); }
      for (const [x, y] of [[X0 + len - Q(6), Y + Q(12)], [X0 + len - Q(3), Y + Q(13)], [X0 + 2, Y + Q(12)]]) { p.rect(x, y, 3, 2, 'g'); p.set(x + 1, y + 2, 'h'); }
    } else {
      for (let x = X0; x < X0 + len; x++) p.vline(x, Y + Q(3), Y + Q(12), (x >> 2) % 2 ? 'R' : 'S');
      for (let x = X0; x < X0 + len; x += 4) p.vline(x, Y + Q(3), Y + Q(12), 'r');
      const gap = X0 + (len >> 1) - 2; p.rect(gap, Y + Q(3), 4, Q(10), 't'); p.hline(gap, gap + 3, Y + Q(3), 'U');
      p.hline(X0, X0 + len - 1, Y + Q(3) - 1, 's'); p.hline(X0, X0 + len - 1, Y + Q(13), 's'); p.hline(X0, X0 + len - 1, Y + Q(13) + 1, 'k');
      for (let x = X0 + 3; x < X0 + len; x += Q(11)) { p.rect(x, Y + Q(13) + 1, 2, Q(4), 's'); p.hline(x - 1, x + 3, Y + Q(13) + 1 + Q(4), 'U'); }
    }
  });
  // ---- roads: worn dirt lanes joining each road tile to its neighbours, and on to the bridges, forts and cottages
  const lane = (ax, ay, bx, by, w) => {
    const n = Math.ceil(Math.hypot(bx - ax, by - ay)) || 1, rh = Math.max(1, w - 2);
    for (let s = 0; s <= n; s++) { const cx = Math.round(ax + ((bx - ax) * s) / n), cy = Math.round(ay + ((by - ay) * s) / n); for (let yy = -rh; yy <= rh; yy++) for (let xx = -w; xx <= w; xx++) { const d = (xx * xx) / (w * w) + (yy * yy) / (rh * rh); if (d <= 1 && (d < 0.7 || K.dither(cx + xx, cy + yy, 0.6))) p.set(cx + xx, cy + yy, K.ramp(cx + xx, cy + yy, 0.5 + (K.vnoise(cx + xx, cy + yy, 3, 8) - 0.5) * 0.7, ['x', 'v', 'V'])); } }
    for (let s = 0; s <= n; s += 2) { const cx = ax + ((bx - ax) * s) / n, cy = ay + ((by - ay) * s) / n, nx = -(by - ay) / n, ny = (bx - ax) / n; for (const o of [-1.5, 1.5]) p.set(Math.round(cx + nx * o), Math.round(cy + ny * o), 'x'); }
  };
  const JOIN = new Set(['-', '=', 'F', 'v']);
  for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === '-') {
    const cx = px(tx) + T / 2, cy = py(ty) + T / 2, lw = Q(5.5); // a cart road, two ruts and a crown
    let joined = false;
    for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const c = at(tx + dx, ty + dy); if (c === null) { lane(cx, cy, cx + dx * Q(10), cy + dy * Q(10), lw); joined = true; } else if (JOIN.has(c)) { lane(cx, cy, cx + dx * (c === '-' ? T : Q(9)), cy + dy * (c === '-' ? T : Q(9)), lw); joined = true; } }
    for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) if (at(tx + dx, ty + dy) === '-' && at(tx + dx, ty) !== '-' && at(tx, ty + dy) !== '-') { lane(cx, cy, cx + dx * T, cy + dy * T, lw); joined = true; }
    if (!joined) lane(cx - lw, cy, cx + lw, cy, lw);
  }
  // ---- shadows, leaf clumps and trees (ford.js): lit from the upper left, a ragged outline and a dark underside
  const shadow = (pts) => { const q = new Pix(W, H); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); };
  const clump = (cx, cy, r, seed = 0, dark = 0) => {
    for (let y = -r; y <= r; y++) for (let x = -r - 1; x <= r + 1; x++) {
      const d = (x * x) / ((r + 1) * (r + 1)) + (y * y) / (r * r);
      if (d > 1 + (K.vnoise(cx + x, cy + y, 3, seed) - 0.5) * 0.5) continue;
      const l = (-x * 0.55 - y * 0.85) / r, tex = K.vnoise(cx + x, cy + y, 2.2, seed + 3) - 0.5;
      p.set(cx + x, cy + y, K.ramp(cx + x, cy + y, 0.45 + l * 0.36 + tex * 0.35 - dark - (d > 0.7 && y > 0 ? 0.25 : 0), ['k', 'h', 'g', 'G', 'H']));
    }
  };
  const softShadow = (cx, cy, rx, ry) => p.tint(SHADE, (x, y) => { const dx = (x - cx) / rx, dy = (y - cy) / ry, d = dx * dx + dy * dy; return d < 1 && (d < 0.55 || K.dither(x, y, 1 - d)); }, Math.floor(cx - rx), Math.floor(cy - ry), Math.ceil(cx + rx), Math.ceil(cy + ry));
  const tree = (X, Y, r, kind, seed = X * 7 + Y) => {
    softShadow(X + r * 0.8, Y + r * 0.9, r * 1.5, r * 0.75);
    p.rect(X, Y + r - 2, 2, 4, 's'); p.set(X, Y + r - 2, 'r');
    if (kind === 'pine') { for (let j = 0; j <= r * 2 + 3; j++) { const hw = Math.round((j / (r * 2 + 3)) * r); for (let i = -hw; i <= hw; i++) p.set(X + 1 + i, Y - r - 3 + j, i < -hw / 3 ? (j % 3 ? 'g' : 'h') : i > hw / 2 ? 'k' : (j % 3 === 2 ? 'k' : 'h')); } return; }
    for (const [dx, dy, s] of [[-r * 0.5, r * 0.15, 0.7], [r * 0.55, 0, 0.7], [0, -r * 0.45, 0.78], [r * 0.1, r * 0.35, 0.6]]) clump(Math.round(X + dx), Math.round(Y + dy), Math.max(2, Math.round(r * s)), seed + dx);
  };
  // ---- the farms: each field its own shape (nobody rules a field with a straight edge), ploughed its own way, closed by
  // hedges with a gate and an oak standing in them; gardens and the pasture fenced. The yards round the houses stay
  // trodden earth. Where people live and work: the farmsteads, the miller's, the hamlet by the keep.
  const YARDS = []; for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === 'v' && !(tx === MILL[0] && ty === MILL[1])) YARDS.push([px(tx) + T / 2, py(ty) + T - Q(2)]);
  const yard = (X, Y) => YARDS.some(([cx, cy]) => ((X - cx) / Q(18)) ** 2 + ((Y - cy) / Q(11)) ** 2 < 1); // the trodden ground round a house (painted with the houses)
  const inPoly = (pts, x, y) => { let c = false; for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) { const [xi, yi] = pts[a], [xj, yj] = pts[b]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  const plot = (poly, kind, ang, { seed = 1, edge = 'hedge', gate = 0 } = {}) => {
    const pts = poly.map(([x, y]) => [x * T, y * T]), xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
    const ca = Math.cos(ang), sa = Math.sin(ang);
    for (let Y = Math.floor(Math.min(...ys)) - 4; Y < Math.max(...ys) + 4; Y++) for (let X = Math.floor(Math.min(...xs)) - 4; X < Math.max(...xs) + 4; X++) {
      if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      const wob = (K.vnoise(X, Y, 7, seed) - 0.5) * Q(4); if (!inPoly(pts, X + wob, Y - wob)) continue;
      if (at(tl(X), tl(Y)) !== '.' || yard(X, Y)) continue; // only open ground; never the yards
      const f3 = (((Math.floor((X * ca + Y * sa) / 2)) % 3) + 3) % 3;
      const c = kind === 'wheat' ? (f3 === 0 ? 'y' : K.dither(X, Y, 0.3) ? 'v' : 'Y') : kind === 'barley' ? (f3 === 0 ? 'v' : K.dither(X, Y, 0.4) ? 'Y' : 'V')
        : kind === 'plough' ? (f3 === 0 ? 'x' : f3 === 1 ? 'r' : 'v') : kind === 'stubble' ? (f3 === 0 ? 'x' : K.dither(X, Y, 0.25) ? 'y' : 'v')
        : kind === 'garden' ? (f3 === 0 ? 'x' : (X + Y) % 4 ? 'h' : 'g') : (K.dither(X, Y, 0.2) && (X * 3 + Y) % 5 ? 'G' : p.get(X, Y)); // pasture: the grass kept short
      p.set(X, Y, c);
    }
    // the boundary, walked edge by edge: one gate left open in it
    for (let k = 0; k < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[(k + 1) % pts.length], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s2 = 0; s2 <= n; s2 += edge === 'hedge' ? 3 : Q(5)) {
        if (k === gate && Math.abs(s2 - n / 2) < Q(6)) continue;
        const cx = Math.round(ax + ((bx - ax) * s2) / n), cy = Math.round(ay + ((by - ay) * s2) / n);
        if (cx < 1 || cy < 1 || cx >= W - 1 || cy >= H - 1 || at(tl(cx), tl(cy)) !== '.' || yard(cx, cy)) continue;
        if (edge === 'hedge') { softShadow(cx + 2, cy + 3, Q(4), 2); clump(cx, cy, Q(2) + (K.h2(cx, seed) % 2), seed, 0.08); if (K.h2(cy, cx + seed) % 23 === 0) tree(cx, cy - 2, Q(4), 'oak', seed + cx); }
        else { p.vline(cx, cy - Q(3), cy, 's'); p.set(cx, cy - Q(3), 'r'); } // a post
      }
      if (edge === 'fence') for (const off of [Q(3) - 1, 1]) { const m = Math.ceil(Math.hypot(bx - ax, by - ay)); for (let s2 = 0; s2 <= m; s2++) { const cx = Math.round(ax + ((bx - ax) * s2) / m), cy = Math.round(ay + ((by - ay) * s2) / m) - off; if (at(tl(cx), tl(cy + off)) === '.' && !yard(cx, cy + off) && !(k === gate && Math.abs(s2 - m / 2) < Q(6))) p.set(cx, cy, 'r'); } }
    }
  };
  // the east bank: the miller's land up by the leat, the two farmsteads' fields round their houses, the hay meadow
  plot([[23.1, 0], [27.2, 0], [26.8, 2.2], [25.2, 3.1], [23.4, 2.7]], 'plough', 0.35, { seed: 3, gate: 3 });
  plot([[29.3, 0.2], [33, 0.4], [32.5, 2.3], [29.6, 2.1]], 'barley', 1.2, { seed: 4, gate: 3 });
  plot([[28.9, 3.2], [32.7, 2.9], [33.3, 4.8], [30.4, 5.4], [29.1, 4.9]], 'wheat', -0.2, { seed: 5, gate: 0 });
  plot([[26.1, 19.2], [29.8, 18.9], [30.1, 21.7], [27.6, 22.4], [25.9, 21.3]], 'wheat', 0.1, { seed: 6, gate: 1 });
  plot([[31, 19.2], [36, 18.9], [36, 21.1], [32.6, 21.5]], 'plough', 1.45, { seed: 7, gate: 3 });
  plot([[25.6, 22.7], [29.5, 22.6], [29.2, 25.8], [26, 25.5]], 'stubble', 0.6, { seed: 8, gate: 0 });
  plot([[31.2, 24.1], [36, 23.7], [36, 26], [30.9, 26]], 'pasture', 0, { seed: 9, edge: 'fence', gate: 0 });
  // the west bank: the keep's barley, the hamlet's gardens and its pasture
  plot([[0, 9.15], [4.6, 9.0], [4.4, 10.8], [0, 10.9]], 'barley', 0.05, { seed: 10, gate: 1 });
  plot([[6.05, 17.1], [7.9, 17], [7.95, 17.9], [6.1, 18]], 'garden', 0, { seed: 11, edge: 'fence', gate: 2 });
  plot([[8.1, 18.15], [9.9, 18.3], [9.7, 19.6], [8.2, 19.5]], 'garden', 1.57, { seed: 12, edge: 'fence', gate: 3 });
  plot([[7.3, 15.2], [9.8, 15], [10.2, 16.9], [7.4, 16.8]], 'pasture', 0, { seed: 13, edge: 'fence', gate: 3 });
  // the ground's height: 1 at the middle of a hill tile, 1.6 on the crown (M), falling to 0 a tile away, so neighbouring
  // hill tiles make one rise and the shape follows the rules grid without being square
  const hillAt = (tx, ty) => { const c = at(Math.max(0, Math.min(TW - 1, tx)), Math.max(0, Math.min(TH - 1, ty))); return c === 'M' ? 1.6 : c === 'h' ? 1 : 0; };
  const height = (X, Y) => {
    const fx = (X - T / 2) / T, fy = (Y - T / 2) / T, x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0, sx = ax * ax * (3 - 2 * ax), sy = ay * ay * (3 - 2 * ay);
    const v = (hillAt(x0, y0) * (1 - sx) + hillAt(x0 + 1, y0) * sx) * (1 - sy) + (hillAt(x0, y0 + 1) * (1 - sx) + hillAt(x0 + 1, y0 + 1) * sx) * sy;
    return v > 0 ? v + (K.vnoise(X, Y, 9, 13) - 0.5) * 0.22 : 0;
  };
  const RISE = 0.3; // where the rise begins
  // the shadow a hill throws down and to the right, on the flat beyond its foot
  p.tint(SHADE, (X, Y) => height(X, Y) < RISE && height(X - Q(4), Y - Q(3)) > RISE + 0.15 && (K.dither(X, Y, 0.7)));
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    const h0 = height(X, Y); if (h0 < RISE) continue;
    // lit: the slope toward the light (upper left), about -0.5..0.5 on a hill one tile across
    const gx = height(X + 2, Y) - height(X - 2, Y), gy = height(X, Y + 2) - height(X, Y - 2), lit = Math.max(-0.5, Math.min(0.5, (gx * 0.6 + gy * 0.8) * (T / 12))); // rising toward the lower right: a face turned to the light
    const foot = h0 < RISE + 0.08, v = 0.52 + lit * 0.8 + (h0 - 1) * 0.1 + (K.vnoise(X, Y, 3, 5) - 0.5) * 0.1;
    p.set(X, Y, foot ? (lit > 0 ? 'G' : 'h') : K.ramp(X, Y, v, ['h', 'g', 'G', 'H']));
  }
  for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === 'h' || at(tx, ty) === 'M') {
    const X = px(tx), Y = py(ty), cx = X + T / 2, cy = Y + Q(9), big = at(tx, ty) === 'M';
    if (big) { for (const [dx, dy, r] of [[-4, 0, 3], [3, -2, 4], [1, 3, 2]].map((v) => v.map(Q))) { p.ellipse(cx + dx, cy + dy, r, r - 1, 'x'); p.ellipse(cx + dx - 1, cy + dy - 1, r - 1, r - 2, 'v'); p.hline(cx + dx - 1, cx + dx + 1, cy + dy - r + 1, 'V'); } p.rect(cx, cy - Q(9), Q(3), Q(6), 'v'); p.hline(cx, cx + Q(3) - 1, cy - Q(9), 'V'); }
    else { p.ellipse(cx + Q(3), cy + Q(2), Q(2), 1, 'v'); p.hline(cx + Q(2), cx + Q(4), cy + Q(2) - 1, 'V'); p.hline(cx + Q(2), cx + Q(5), cy + Q(4), 'h'); }
  }
  // ---- woods: each copse on its own floor of leaf-litter, so the trees read as a wood, not a scatter
  const woodAt = (tx, ty) => (at(Math.max(0, Math.min(TW - 1, tx)), Math.max(0, Math.min(TH - 1, ty))) === 'f' ? 1 : 0);
  const wood = (X, Y) => {
    const fx = (X - T / 2) / T, fy = (Y - T / 2) / T, x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0;
    return (woodAt(x0, y0) * (1 - ax) + woodAt(x0 + 1, y0) * ax) * (1 - ay) + (woodAt(x0, y0 + 1) * (1 - ax) + woodAt(x0 + 1, y0 + 1) * ax) * ay + (K.vnoise(X, Y, 11, 9) - 0.5) * 0.35;
  };
  p.tint(SHADE, (X, Y) => { const w = wood(X, Y); return w > 0.42 && (w > 0.5 || K.dither(X, Y, 0.5)); }); // the floor: leaf-litter and shade
  const stands = []; // trees on a jittered grid through the wood; a stand is pine or oak by where it is, not tile by tile
  for (let gy = 0; gy < H + T; gy += Q(6)) for (let gx = 0; gx < W + T; gx += Q(7)) {
    const X = gx + (K.h2(gx, gy) % Q(5)) - Q(2), Y = gy + (K.h2(gy, gx) % Q(5)) - Q(2);
    if (wood(X, Y) < 0.58) continue;
    const pine = K.vnoise(X, Y, 40, 17) > 0.58, r = Q(4 + (K.h2(X, Y) % 4));
    stands.push([X, Y, pine ? Math.max(3, r - 1) : r, pine ? 'pine' : 'oak']);
  }
  stands.sort((a, b) => a[1] - b[1]).forEach(([X, Y, r, kind]) => tree(X, Y, r, kind));
  // single trees out in the open: field-edge oaks, never on a road, the water or anything built
  for (let k = 0; k < 60; k++) { const tx = K.h2(k, 19) % TW, ty = K.h2(19, k) % TH; if (at(tx, ty) !== '.' || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => ['-', '=', '~', 's', 'v', 'F'].includes(at(tx + dx, ty + dy)))) continue; if (k % 3) continue; tree(px(tx) + Q(4 + (k % 8)), py(ty) + Q(6), Q(4 + (k % 2)), k % 5 ? 'oak' : 'pine', k); }
  // ---- forts, each drawn for its tile at this size (the user, Dec 15: the forts and castles cleaned up now they are
  // bigger): the march's keep in squared stone, its watch post a timber tower on legs, the Pennants' camps a palisade
  // round a tent under a grey rag, and a chapel the Pennants burned. A fort stands on its tile's floor and rises above it.
  const pennon = (x, y, c, len = 6) => { p.vline(x, y, y + Q(10), 'x'); p.rect(x + 1, y, Q(len), Q(4), c); p.set(x + Q(len) + 1, y + Q(2), c); p.hline(x + 1, x + Q(len), y + Q(4), SHADE[c]); };
  const keep = (X, Y) => { // squat, crenellated, a plinth older than the tower
    const w = T + Q(2), x0 = X + Math.round((T - w) / 2), base = Y + T - 1, top = base - Q(24), cx = x0 + (w >> 1);
    shadow([[x0 + w, top + Q(4)], [x0 + w + Q(9), top + Q(11)], [x0 + w + Q(9), base + Q(3)], [x0 + Q(5), base + Q(3)], [x0 + w, base]]);
    p.rect(x0 - 1, base - Q(4), w + 2, Q(5), 'v'); p.hline(x0 - 1, x0 + w, base - Q(4), 'w'); for (let x = x0 + 2; x < x0 + w; x += Q(6)) p.vline(x, base - Q(3), base, 'x');
    p.rect(x0, top + Q(5), w, base - Q(4) - top - Q(5), 'V'); p.rect(x0 + w - Q(5), top + Q(5), Q(5), base - Q(4) - top - Q(5), 'v');
    for (let y = top + Q(9), k = 0; y < base - Q(4); y += Q(5), k++) { p.hline(x0, x0 + w - 1, y, 'v'); for (let x = x0 + (k % 2 ? Q(4) : Q(8)); x < x0 + w; x += Q(9)) p.vline(x, y - Q(5) + 1, y - 1, 'v'); }
    p.rect(x0 - 1, top + Q(3), w + 2, Q(3), 'V'); p.hline(x0 - 1, x0 + w, top + Q(3), 'w'); p.hline(x0 - 1, x0 + w, top + Q(6), 'x');
    for (let x = x0 - 1; x < x0 + w; x += Q(5)) { p.rect(x, top, Q(3), Q(3), 'V'); p.hline(x, x + Q(3) - 1, top, 'w'); }
    p.rect(cx - Q(3), base - Q(13), Q(6), Q(9), 'k'); p.ellipse(cx, base - Q(13), Q(3), Q(2), 'k'); p.hline(cx - Q(4), cx + Q(3), base - Q(14) - Q(2), 'w');
    p.rect(cx - 1, top + Q(8), 2, Q(4), 'k'); p.rect(x0 + Q(3), top + Q(9), 2, Q(3), 'k');
    pennon(cx + Q(2), top - Q(13), 'T');
  };
  const watch = (X, Y) => { // a platform on four legs, braced, a ladder, a little roof against the rain
    const base = Y + T - 1, x0 = X + Q(3), w = T - Q(6), top = base - Q(28), cx = x0 + (w >> 1);
    shadow([[x0 + w + Q(2), top + Q(10)], [x0 + w + Q(12), top + Q(18)], [x0 + w + Q(10), base + Q(3)], [x0 + Q(4), base + Q(3)]]);
    for (const x of [x0, x0 + w - 2]) { p.rect(x, top + Q(12), 2, base - top - Q(12), 's'); p.set(x, top + Q(12), 'r'); }
    p.line(x0 + 1, base - Q(2), x0 + w - 2, top + Q(14), 'r'); p.line(x0 + w - 2, base - Q(2), x0 + 1, top + Q(14), 'r');
    p.rect(x0 - Q(2), top + Q(6), w + Q(4), Q(7), 'R'); for (let x = x0 - Q(2); x < x0 + w + Q(2); x += 3) p.vline(x, top + Q(6), top + Q(12), 'r'); p.hline(x0 - Q(2), x0 + w + Q(1), top + Q(6), 'S'); p.hline(x0 - Q(2), x0 + w + Q(1), top + Q(13), 'k');
    p.poly([[x0 - Q(4), top + Q(6)], [cx, top - Q(2)], [x0 + w + Q(4), top + Q(6)]], 'y'); p.poly([[cx, top - Q(2)], [x0 + w + Q(4), top + Q(6)], [cx + Q(3), top + Q(6)]], 'Y'); p.hline(x0 - Q(4), x0 + w + Q(3), top + Q(6), 's');
    for (const x of [x0 + w + Q(1), x0 + w + Q(4)]) p.line(x, base, x - Q(2), top + Q(13), 's'); for (let y = top + Q(15); y < base; y += Q(4)) p.hline(x0 + w - Q(1), x0 + w + Q(3), y, 'r');
    pennon(cx, top - Q(14), 'T');
  };
  const camp = (X, Y) => { // the Pennants' fort: a ring of sharpened stakes, a tent inside, the grey rag on a lance
    const base = Y + T - 1, cx = X + T / 2;
    shadow([[cx + Q(8), base - Q(14)], [cx + Q(18), base - Q(6)], [cx + Q(16), base + Q(3)], [cx - Q(6), base + Q(3)]]);
    p.poly([[cx - Q(8), base - Q(5)], [cx, base - Q(19)], [cx + Q(8), base - Q(5)]], 'L'); p.poly([[cx, base - Q(19)], [cx + Q(8), base - Q(5)], [cx + Q(2), base - Q(5)]], 'l'); p.line(cx - Q(7), base - Q(6), cx - 1, base - Q(18), 'm'); p.rect(cx - 1, base - Q(10), Q(3), Q(5), 'k');
    for (let i = -Q(11); i <= Q(11); i += Q(3)) { const back = Math.abs(i) > Q(8), y1 = base - (back ? Q(6) : 0), h = Q(back ? 7 : 9) + (K.h2(i, X) % 2); p.vline(cx + i, y1 - h, y1, 'R'); p.vline(cx + i + 1, y1 - h + 1, y1, 's'); p.set(cx + i, y1 - h - 1, 'S'); }
    p.hline(cx - Q(11), cx + Q(11), base - Q(4), 's'); p.rect(cx - Q(2), base - Q(6), Q(4), Q(6), 'k'); // the gap in the stakes
    p.line(cx + Q(6), base - Q(6), cx + Q(9), base - Q(26), 's'); p.rect(cx + Q(9) + 1, base - Q(26), Q(6), Q(4), 'l'); p.set(cx + Q(15) + 1, base - Q(24), 'l'); p.hline(cx + Q(10), cx + Q(15), base - Q(22), 'I');
  };
  const chapel = (X, Y) => { // the march's chapel, its roof burned off, the gable standing, the fire not out
    const base = Y + T - 1, w = T + Q(4), x0 = X + Math.round((T - w) / 2), top = base - Q(22), cx = x0 + (w >> 1);
    shadow([[x0 + w, top + Q(6)], [x0 + w + Q(9), top + Q(12)], [x0 + w + Q(9), base + Q(3)], [x0 + Q(5), base + Q(3)]]);
    p.rect(x0, top + Q(8), w, base - top - Q(8), 'V'); p.rect(x0 + w - Q(5), top + Q(8), Q(5), base - top - Q(8), 'v');
    p.poly([[x0, top + Q(8)], [cx, top], [x0 + w, top + Q(8)]], 'V'); p.line(x0, top + Q(8), cx, top, 'w');
    p.rect(cx - Q(3), base - Q(10), Q(6), Q(10), 'k'); p.ellipse(cx, base - Q(10), Q(3), Q(2), 'k');
    p.rect(cx - 1, top + Q(5), 2, Q(4), 'K'); p.set(cx, top - 1, 'x'); p.hline(cx - 1, cx + 1, top + 1, 'x'); // the star window, and the finial
    for (let x = x0 - 1; x < x0 + w; x += Q(4)) p.line(x, top + Q(9), x + Q(2), top + Q(13), 'k'); // the charred rafters
    p.tint(SHADE, (x, y) => K.vnoise(x, y, 4, 7) > 0.55, x0, top, x0 + w, base); // soot
    for (const [dx, dy] of [[Q(4), top + Q(9)], [w - Q(6), top + Q(10)]]) { p.ellipse(x0 + dx, dy, Q(2), Q(3), 'D'); p.ellipse(x0 + dx, dy - 1, 1, Q(2), 'E'); p.set(x0 + dx, dy - Q(3), 'F'); }
  };
  const DRAW = { keep, watch, camp, chapel };
  for (const [x, y, kind] of forts) DRAW[kind](px(x), py(y));
  // ---- the houses: daub and thatch, bigger than a tile's worth (a house is bigger than a man), each with its trodden
  // yard and a path to the road; the farmsteads with their barns, the miller with his shed, the hamlet round its well
  const cottage = (X, Y, kx = 1.3) => { // X, Y: the tile; the house stands on the tile's floor, centred, kx bigger than the tile
    const c = k16 * kx, C = (n) => Math.round(n * c), ox = X + Math.round(T / 2 - 8 * c), oy = Y + T - 1 - C(15);
    shadow([[ox + C(14), oy + C(6)], [ox + C(19), oy + C(10)], [ox + C(19), oy + C(16)], [ox + C(3), oy + C(16)]]);
    p.rect(ox + C(2), oy + C(7), C(12), C(8), 'V'); for (let i = ox + C(2); i < ox + C(14); i++) for (let j = oy + C(7); j < oy + C(15); j++) if ((j - oy) % 4 === 3 || (i + ((j - oy) >> 2) * 3) % 7 === 0) p.set(i, j, 'v');
    p.poly([[ox, oy + C(8)], [ox + C(8), oy], [ox + C(16), oy + C(8)]], 'y'); for (let i = ox + C(2); i < ox + C(15); i += 3) p.line(ox + C(8), oy + C(1), i, oy + C(7), 'Y'); p.hline(ox + 1, ox + C(15), oy + C(8), 's');
    p.rect(ox + C(9), oy + C(10), C(3), C(5), 'r'); p.set(ox + C(11), oy + C(12), 'Y');
    p.rect(ox + C(4), oy + C(10), C(3), C(2), 'k'); p.set(ox + C(4), oy + C(10), 'E'); // a lamp in the window
    p.rect(ox + C(11), oy - C(1), C(2), C(4), 'x'); p.set(ox + C(11), oy - C(1), 'v'); // the chimney
  };
  const barn = (X, Y) => { // timber, a long thatch, the great door open
    const ox = X - Q(4), oy = Y + T - 1 - Q(17), w = T + Q(8);
    shadow([[ox + w - 2, oy + Q(6)], [ox + w + Q(5), oy + Q(11)], [ox + w + Q(5), oy + Q(18)], [ox + Q(3), oy + Q(18)]]);
    for (let x = ox + 1; x < ox + w - 1; x++) p.vline(x, oy + Q(8), oy + Q(17), (x - ox) % 3 === 0 ? 's' : 'r');
    p.poly([[ox - 1, oy + Q(9)], [ox + Q(5), oy], [ox + w - Q(5), oy], [ox + w, oy + Q(9)]], 'y'); for (let x = ox + 1; x < ox + w; x += 3) p.line(x, oy + 1, x - 1, oy + Q(8), 'Y'); p.hline(ox, ox + w - 1, oy + Q(9), 's');
    p.rect(ox + (w >> 1) - Q(3), oy + Q(11), Q(6), Q(6), 'k'); p.vline(ox + (w >> 1), oy + Q(11), oy + Q(16), 's');
  };
  const well = (X, Y) => { const cx = X + T / 2, cy = Y + Q(12); p.ellipse(cx + 1, cy + 2, Q(5), Q(3), 'h'); p.ellipse(cx, cy, Q(5), Q(3), 'v'); p.ellipse(cx, cy - 1, Q(4), Q(2), 'V'); p.ellipse(cx, cy - 1, Q(2), 1, 'K'); p.vline(cx - Q(4), cy - Q(9), cy - 1, 's'); p.vline(cx + Q(4), cy - Q(9), cy - 1, 's'); p.poly([[cx - Q(6), cy - Q(8)], [cx, cy - Q(12)], [cx + Q(6), cy - Q(8)]], 'r'); p.hline(cx - Q(4), cx + Q(4), cy - Q(6), 'x'); };
  const HOUSES = [];
  for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === 'v' && !(tx === MILL[0] && ty === MILL[1])) HOUSES.push([tx, ty]);
  for (const [tx, ty] of HOUSES) { // the yard, then the path to the nearest road
    const cx = px(tx) + T / 2, cy = py(ty) + T - Q(2);
    for (let Y = cy - Q(9); Y <= cy + Q(9); Y++) for (let X = cx - Q(16); X <= cx + Q(16); X++) { const d = ((X - cx) / Q(16)) ** 2 + ((Y - cy) / Q(9)) ** 2; if (d < 1 && (d < 0.55 || K.dither(X, Y, 1 - d)) && at(tl(X), tl(Y)) === '.' || (d < 1 && at(tl(X), tl(Y)) === 'v')) p.set(X, Y, K.ramp(X, Y, 0.45 + (K.vnoise(X, Y, 4, 31) - 0.5) * 0.6, ['x', 'v', 'V'])); }
    let best = null; for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) if (at(tx + dx, ty + dy) === '-' && (!best || Math.abs(dx) + Math.abs(dy) < best[2])) best = [tx + dx, ty + dy, Math.abs(dx) + Math.abs(dy)];
    if (best) lane(cx, cy, px(best[0]) + T / 2, py(best[1]) + T / 2, Q(2));
  }
  barn(px(29), py(20)); barn(px(34), py(24)); barn(px(27), py(2)); well(px(6), py(18));
  for (const [tx, ty] of HOUSES) cottage(px(tx), py(ty));
  // ---- the landmark: the mill, burning, the smoke that started the day. Its leat comes down from the north edge to the
  // wheel (drawFordWide turns it); the fire lights the yard, and the ground round it is scorched.
  { const X = px(MILL[0]) - Q(6), Y = py(MILL[1]) - Q(26), LX = X - Q(9);
    for (let y = 0; y < Y + Q(44); y++) for (let x = LX - Q(1); x <= LX + Q(6); x++) p.set(x, y, x === LX - Q(1) || x === LX + Q(6) ? 'v' : x === LX || x === LX + Q(5) ? 'x' : K.ramp(x, y, 0.3 + K.vnoise(x * 2, y / 3, 5, 4) * 0.5, ['u', 't', 'T']));
    for (let y = 0; y < Y + Q(44); y += 6) p.set(LX - Q(1), y, 'x');
    softShadow(X + Q(22), Y + Q(40), Q(18), Q(8));
    for (let yy = Y + Q(22); yy < Y + Q(44); yy++) for (let xx = X; xx < X + Q(28); xx++) p.set(xx, yy, (yy - Y) % 5 === 0 || (xx + ((yy - Y) / 5 | 0) * 4) % 8 === 0 ? 'v' : xx > X + Q(21) ? 'v' : 'V');
    for (let yy = Y + Q(10); yy < Y + Q(22); yy++) for (let xx = X + Q(1); xx < X + Q(27); xx++) p.set(xx, yy, xx % 7 === 0 || yy === Y + Q(10) || yy === Y + Q(21) || ((xx - yy) % 7 === 0 && xx % 7 < 3) ? 'r' : xx > X + Q(20) ? 'R' : 'S');
    p.poly([[X - Q(3), Y + Q(11)], [X + Q(14), Y - Q(6)], [X + Q(31), Y + Q(11)]], 'y'); p.poly([[X + Q(14), Y - Q(6)], [X + Q(31), Y + Q(11)], [X + Q(20), Y + Q(11)]], 'x');
    for (let k = X; k < X + Q(28); k += 3) p.line(X + Q(14), Y - Q(5), k, Y + Q(10), 'Y');
    p.poly([[X + Q(6), Y + Q(6)], [X + Q(12), Y - Q(1)], [X + Q(17), Y + Q(4)], [X + Q(13), Y + Q(9)]], 'K'); p.poly([[X + Q(18), Y + Q(7)], [X + Q(22), Y + Q(3)], [X + Q(25), Y + Q(9)]], 'k');
    for (const [wx, wy] of [[X + Q(5), Y + Q(14)], [X + Q(15), Y + Q(14)], [X + Q(5), Y + Q(27)], [X + Q(21), Y + Q(14)]]) { p.rect(wx, wy, Q(3), Q(4), 'D'); p.set(wx + Q(1), wy + Q(1), 'E'); }
    p.rect(X + Q(11), Y + Q(33), Q(6), Q(11), 'k'); p.hline(X + Q(10), X + Q(17), Y + Q(32), 'x');
    p.rect(LX - Q(2), Y + Q(18), Q(12), Q(26), 'v'); p.rect(LX, Y + Q(20), Q(8), Q(22), 'K');
    K.warmPool(p, X + Q(14), Y + Q(46), Q(22), 1.1);
    p.tint(SHADE, (x, y) => K.vnoise(x, y, 6, 12) > 0.45 && Math.hypot(x - (X + Q(18)), (y - (Y + Q(52))) * 1.4) < Q(14), X, Y + Q(40), X + Q(40), Y + Q(66));
  }
  // ---- the waystone at the west crossroads: an imperial milestone under a wisteria that has had it for a century
  { const X = px(6) + Q(4), Y = py(13) + Q(2);
    shadow([[X + Q(6), Y + Q(14)], [X + Q(16), Y + Q(12)], [X + Q(18), Y + Q(18)], [X + Q(8), Y + Q(19)]]);
    p.rect(X, Y, Q(7), Q(16), 'V'); p.rect(X + Q(5), Y, Q(2), Q(16), 'v'); p.hline(X, X + Q(6), Y, 'w'); p.hline(X + Q(1), X + Q(4), Y + Q(5), 'x'); p.hline(X + Q(1), X + Q(3), Y + Q(8), 'x'); p.hline(X, X + Q(6), Y + Q(11), 'Y');
    p.line(X - Q(4), Y - Q(18), X + Q(3), Y - Q(2), 's'); p.line(X - Q(3), Y - Q(18), X + Q(4), Y - Q(2), 'r');
    for (const [x, y, r] of [[X - Q(8), Y - Q(20), 6], [X + Q(2), Y - Q(22), 7], [X + Q(12), Y - Q(18), 5]]) { p.ellipse(x, y, Q(r) + 1, Q(r) - 1, 'h'); p.ellipse(x - 1, y - 1, Q(r), Q(r) - 2, 'g'); }
    for (const [x, y, n] of [[X - Q(10), Y - Q(16), 10], [X - Q(5), Y - Q(15), 14], [X, Y - Q(16), 9], [X + Q(5), Y - Q(15), 13], [X + Q(10), Y - Q(14), 8], [X + Q(14), Y - Q(15), 7]]) for (let k = 0; k < Q(n); k++) { const w = k < Q(n) * 0.4 ? 3 : k < Q(n) * 0.8 ? 2 : 1; p.hline(x - (w >> 1), x + w - 1 - (w >> 1), y + k, k < Q(n) * 0.3 ? 'a' : k < Q(n) * 0.75 ? 'A' : 'Z'); }
  }
  // ---- wildflowers where the grass is long: clusters, not confetti
  for (let k = 0; k < 90; k++) { const x = K.h2(k, 53) * 9 % W, y = K.h2(53, k) * 7 % H; if (!longGrass(x, y) || at(tl(x), tl(y)) !== '.' || wet(x, y) > 0.3) continue; const c = ['w', 'a', 'S', 'm'][k % 4]; p.set(x, y, c); p.set(x + 1, y, LIGHT[c]); p.set(x, y + 1, 'g'); p.set(x + 2, y + 1, c); }
  return p;
}

let baseCv = null;
const PUFF = {};
function draw(c, now) {
  if (!baseCv) { const p = paint(); baseCv = document.createElement('canvas'); baseCv.width = W; baseCv.height = H; p.draw(baseCv.getContext('2d')); }
  c.drawImage(baseCv, 0, 0);
  // the mill's smoke: separate puffs that rise and lean west on the wind
  const life = 4200, n = 7, [SX, SY] = MILL_SMOKE;
  for (let k = 0; k < n; k++) {
    const a = ((now + (k * life) / n) % life) / life, r = Q(3 + a * 7);
    const X = Math.round(SX - a * a * Q(44) + Math.sin(now / 600 + k * 2) * 1.5), Y = Math.round(SY - a * Q(34)), key = 'puff' + r;
    if (!PUFF[key]) { const q = new Pix(2 * r + 4, 2 * r + 4), o = r + 2; q.ellipse(o + 1, o + 1, r, Math.round(r * 0.8), 'l'); q.ellipse(o, o, r, Math.round(r * 0.8), 'L'); q.ellipse(o - Math.round(r * 0.3), o - Math.round(r * 0.3), Math.max(1, Math.round(r * 0.5)), Math.max(1, Math.round(r * 0.35)), 'm'); const cv = document.createElement('canvas'); cv.width = cv.height = 2 * r + 4; q.draw(cv.getContext('2d')); PUFF[key] = cv; }
    c.globalAlpha = Math.max(0, 0.85 * (1 - a * a)); c.drawImage(PUFF[key], X - r - 2, Y - r - 2);
  }
  c.globalAlpha = 1;
  // the wheel turning in its pit, and the roof burning
  const X = px(MILL[0]) - Q(6), Y = py(MILL[1]) - Q(26), q = new Pix(Q(64), Q(64)), ox = X - Q(20), oy = Y;
  const cx = Q(15), cy = Q(31), R = Q(10), ang = now / 1400, f = Math.floor(now / 120) % 3;
  for (let a2 = 0; a2 < 64; a2++) { const t = (a2 / 64) * Math.PI * 2; q.set(Math.round(cx + Math.cos(t) * R), Math.round(cy + Math.sin(t) * R), 'r'); q.set(Math.round(cx + Math.cos(t) * (R - 1)), Math.round(cy + Math.sin(t) * (R - 1)), 's'); }
  for (let k = 0; k < 8; k++) { const t = ang + (k * Math.PI) / 4, ex = cx + Math.cos(t) * (R + 1), ey = cy + Math.sin(t) * (R + 1); q.line(cx, cy, Math.round(cx + Math.cos(t) * (R - 1)), Math.round(cy + Math.sin(t) * (R - 1)), 'r'); q.rect(Math.round(ex) - 1, Math.round(ey) - 1, 2, 2, 'R'); }
  q.ellipse(cx, cy, 2, 2, 'x'); q.set(cx, cy, 'k');
  for (let k = 0; k < 4; k++) q.set(cx - Q(5) + k * Q(3), cy + R + Q(3), (Math.floor(now / 150) + k) % 2 ? 'w' : 'U');
  for (const [x, y] of [[28, 3], [35, 1], [42, 7]].map((v) => v.map(Q))) { q.ellipse(x, y + 1, Q(2), Q(3), 'D'); q.ellipse(x, y - (f % 2), 1, 2 + (f === 1 ? 1 : 0), 'E'); q.set(x, y - 3 - f, 'F'); }
  q.draw(c, ox, oy);
}
return { T, W, H, MILL_SMOKE, draw };
}
