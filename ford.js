// The Twin Fords of Hollowmarch, painted: the Chapter 1 battlefield, and the place where the march meets the road south.
// Afternoon light. The river Hollow runs down the middle; an imperial stone bridge (squared stone) and a timber
// footbridge the march built itself cross it; two fords between them. Smoke rises from the mill on the east bank.
// The rules grid is the engine's 'ford' map (14×10); the picture is 320×180 with the grid set in it at (48, 10),
// and the painted country around the grid frames it.
import * as K from './paintkit.js';
const HM = window.HM;
const { Pix, SHADE, LIGHT } = HM;

export const OX = 48, OY = 10;
/** the two cottages on the east bank with people in them (fields.js, the fords' second problem) */
export const COTTAGES = [[8, 0], [9, 9]];
const T = 16;
export const rows = [
  '..f..h~~v.f...', '.F..ff~~.h....', '....f.==..ff..', '..h...ss....h.', '.f..f.~~.f.F..',
  '..F.f.~~.f..f.', '.h....ss...h..', '..ff..==.f....', '....h.~~ff..F.', '...f..~~hv.f..',
];
const at = (x, y) => (x < 0 || y < 0 || x >= 14 || y >= 10 ? null : rows[y][x]);
const px = (x) => OX + x * T, py = (y) => OY + y * T;

/** turf in broad bands of one colour, dithered only where one band meets the next (a ramp dithers everywhere and
 *  reads as grain) */
function turf(X, Y, v) {
  const keys = ['h', 'g', 'G', 'H'], cuts = [0.36, 0.58, 0.8];
  let k = 0; while (k < cuts.length && v >= cuts[k]) k++;
  for (let c = 0; c < cuts.length; c++) { const d = v - cuts[c]; if (Math.abs(d) < 0.035) return keys[K.dither(X, Y, 0.5 + d / 0.07) ? c + 1 : c]; }
  return keys[k];
}
function paint() {
  const p = new Pix(320, 180);
  // ---- meadow (the environment pass, 2026-12-14): turf with a grain to it, mown and long, lit from the upper left. The
  // light is a summer afternoon's; long grass gathers where nobody walks (the margins, the hedge-feet, the river's lip)
  const longGrass = (X, Y) => K.vnoise(X, Y, 22, 4) > 0.58 || X < OX || X >= OX + 224;
  for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) {
    const n = K.vnoise(X, Y, 46) * 0.55 + K.vnoise(X, Y, 14, 3) * 0.3 + K.vnoise(X, Y, 4, 7) * 0.15;
    const margin = !(X >= OX && X < OX + 224 && Y >= OY && Y < OY + 160);
    const v = 0.6 + (n - 0.5) * 0.7 + ((320 - X) + (180 - Y)) / 2600 - (longGrass(X, Y) ? 0.08 : 0) - (margin ? 0.14 : 0);
    p.set(X, Y, turf(X, Y, v));
  }
  // grass blades: tufts in the long grass, a few in the mown; each a lit tip over a dark root
  for (let Y = 2; Y < 180; Y++) for (let X = 1; X < 319; X++) {
    const h = K.h2(X, Y), long = longGrass(X, Y);
    if (h % (long ? 37 : 263)) continue;
    p.set(X, Y, 'h'); p.set(X - 1, Y - 1, 'g'); p.set(X + 1, Y - 1, 'g'); p.set(X, Y - 2, long ? 'G' : 'g'); if (long && h % 2) p.set(X + 1, Y - 2, 'H');
  }
  // ---- the river Hollow, wider than its tiles at the top and bottom of the picture, held to them in the playable rows
  const rx0 = px(6), rx1 = px(8);
  const bank = (y) => [rx0 + 2 + Math.round(Math.sin(y / 17) * 1.5), rx1 - 3 + Math.round(Math.sin(y / 23 + 1) * 1.5)];
  for (let y = 0; y < 180; y++) {
    const [a, b] = bank(y), wa = 2 + Math.round(K.vnoise(a, y, 9, 2) * 3), wb = 2 + Math.round(K.vnoise(b, y, 9, 5) * 3); // the sand lip comes and goes
    for (let x = a - wa - 1; x < a; x++) p.set(x, y, x === a - wa - 1 ? 'x' : K.ramp(x, y, 0.55 + (K.vnoise(x, y, 3) - 0.5) * 0.5, ['v', 'V'])); // lit west bank
    for (let x = b + 1; x <= b + wb + 1; x++) p.set(x, y, x === b + wb + 1 ? 'x' : K.ramp(x, y, 0.35 + (K.vnoise(x, y, 3) - 0.5) * 0.5, ['x', 'v', 'V'])); // the east bank in its own shade
    for (let x = a; x <= b; x++) { // water: deep in the channel, a current drawn out long down it, shallow and pale at the edges
      const edge = Math.min(x - a, b - x), flow = K.vnoise(x * 3, y / 4 + 0.3 * x, 6, 9);
      p.set(x, y, edge < 1 ? 'x' : edge < 3 ? K.ramp(x, y, 0.65 + flow * 0.3, ['t', 'T', 'U']) : K.ramp(x, y, 0.25 + Math.min(edge, 12) / 40 * -1 + flow * 0.55, ['u', 't', 'T']));
    }
  }
  // the current: long strokes where the water is quick, placed one by one
  for (const [x, y, l, c] of [[152, 20, 8, 'U'], [158, 48, 6, 'T'], [150, 84, 10, 'U'], [162, 126, 7, 'T'], [154, 150, 9, 'U'], [160, 170, 6, 'T'], [149, 112, 4, 'U'], [156, 34, 3, 'w'], [151, 98, 3, 'w'], [159, 160, 2, 'w']]) p.vline(x, y, y + l, c);
  // reeds in the slack water and on the lip, in clumps; stones where the bank has slumped
  const reed = (X, Y, n, seed) => { for (let k = 0; k < n; k++) { const x = X + (K.h2(k, seed) % 5) - 2, h = 3 + (K.h2(seed, k) % 4); p.vline(x, Y - h, Y, k % 2 ? 'h' : 'g'); p.set(x, Y - h, k % 3 ? 'G' : 'y'); } };
  for (const [y, side, n] of [[16, 0, 5], [40, 1, 4], [70, 0, 6], [92, 1, 5], [118, 0, 4], [138, 1, 6], [164, 0, 5], [176, 1, 3], [28, 1, 3], [150, 0, 3]]) { const [a, b] = bank(y); reed(side ? b + 2 : a - 1, y, n, y * 7 + side); }
  for (const [y, side] of [[56, 1], [84, 0], [130, 1], [8, 0], [172, 0]]) { const [a, b] = bank(y), X = side ? b + 1 : a - 2; p.ellipse(X, y, 2, 1, 'v'); p.hline(X - 1, X + 1, y - 1, 'V'); p.hline(X - 1, X + 2, y + 2, 'u'); p.ellipse(X + (side ? 3 : -3), y + 3, 1, 1, 'x'); }
  // ---- the fords: gravel shallows, stepping stones, the current breaking white over them
  for (const fy of [3, 6]) {
    const Y = py(fy);
    for (let yy = Y + 1; yy < Y + 15; yy++) { const [a, b] = bank(yy); p.hline(a, b, yy, yy < Y + 3 || yy > Y + 12 ? 'T' : 'U'); }
    for (let yy = Y + 4; yy < Y + 12; yy += 2) for (let xx = rx0 + 3 + (yy % 4); xx < rx1 - 3; xx += 4) p.set(xx, yy, 'G'); // gravel under the shallows
    for (let i = 0; i < 6; i++) { const X = rx0 + 3 + i * 5, yy = Y + 7 + (i % 2); p.ellipse(X, yy, 2, 1, 'v'); p.hline(X - 1, X + 1, yy - 1, 'V'); p.set(X + 2, yy + 2, 'w'); p.set(X + 3, yy + 2, 'w'); }
    for (let xx = rx0 + 2; xx < rx1 - 3; xx += 3) p.set(xx, Y + 13 + (xx % 2), 'w');
  }
  // ---- the imperial bridge (row 2): squared stone, plain joints (gold is the Well-Cities'; DIRECTION.md, the thirteenth pass), an arch over dark water. Older than the march.
  { const Y = py(2);
    p.rect(rx0 - 4, Y + 1, 40, 13, 'V'); p.hline(rx0 - 4, rx0 + 35, Y + 1, 'w'); p.hline(rx0 - 4, rx0 + 35, Y + 13, 'x');
    for (let i = 0; i < 40; i += 8) p.vline(rx0 - 4 + i, Y + 2, Y + 12, 'v');
    p.hline(rx0 - 4, rx0 + 35, Y + 7, 'v'); p.hline(rx0, rx0 + 31, Y + 2, 'w');
    p.rect(rx0 - 4, Y + 14, 40, 2, 'v'); p.rect(rx0 + 6, Y + 14, 20, 2, 'k'); p.hline(rx0 + 6, rx0 + 25, Y + 16, 'u');
    for (const xx of [rx0 - 5, rx0 + 35]) { p.rect(xx, Y - 3, 4, 6, 'V'); p.hline(xx, xx + 3, Y - 3, 'w'); p.set(xx + 1, Y - 4, 'w'); } // newel posts with stone caps
    // ivy has the downstream side
    for (const [x, y] of [[rx0 + 30, Y + 12], [rx0 + 33, Y + 13], [rx0 - 2, Y + 12]]) { p.rect(x, y, 3, 2, 'g'); p.set(x + 1, y + 2, 'h'); }
  }
  // ---- the footbridge (row 7): timber the march built itself, a plank missing
  { const Y = py(7);
    for (let x = rx0 - 3; x < rx0 + 35; x++) p.vline(x, Y + 3, Y + 12, (x >> 2) % 2 ? 'R' : 'S');
    for (let x = rx0 - 3; x < rx0 + 35; x += 4) p.vline(x, Y + 3, Y + 12, 'r');
    p.rect(rx0 + 14, Y + 3, 4, 10, 't'); p.hline(rx0 + 14, rx0 + 17, Y + 3, 'U'); // the missing plank
    p.hline(rx0 - 3, rx0 + 34, Y + 2, 's'); p.hline(rx0 - 3, rx0 + 34, Y + 13, 's'); p.hline(rx0 - 3, rx0 + 34, Y + 14, 'k');
    for (const x of [rx0, rx0 + 12, rx0 + 22, rx0 + 32]) { p.rect(x, Y + 14, 2, 4, 's'); p.hline(x - 1, x + 3, Y + 18, 'U'); }
  }
  // ---- roads: worn dirt lanes from each bank's fort to the crossings
  const lane = (pts, w) => {
    for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s = 0; s <= n; s++) { const cx = Math.round(ax + ((bx - ax) * s) / n), cy = Math.round(ay + ((by - ay) * s) / n), rw = w, rh = Math.max(1, w - 2); for (let yy = -rh; yy <= rh; yy++) for (let xx = -rw; xx <= rw; xx++) { const d = (xx * xx) / (rw * rw) + (yy * yy) / (rh * rh); if (d <= 1 && (d < 0.7 || K.dither(cx + xx, cy + yy, 0.6))) p.set(cx + xx, cy + yy, K.ramp(cx + xx, cy + yy, 0.5 + (K.vnoise(cx + xx, cy + yy, 3, 8) - 0.5) * 0.7, ['x', 'v', 'V'])); } }
    }
    for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s = 0; s <= n; s += 2) { const cx = ax + ((bx - ax) * s) / n, cy = ay + ((by - ay) * s) / n, nx = -(by - ay) / (n || 1), ny = (bx - ax) / (n || 1); for (const o of [-1.5, 1.5]) p.set(Math.round(cx + nx * o), Math.round(cy + ny * o), 'x'); } /* wheel ruts */
    }
  };
  lane([[0, 100], [40, 96], [px(2) + 8, py(5) + 10], [px(4), py(3) + 10], [rx0 - 4, py(2) + 8]], 4);
  lane([[px(2) + 8, py(5) + 12], [px(4) + 6, py(7) + 8], [rx0 - 3, py(7) + 8]], 3);
  lane([[rx1 + 4, py(2) + 8], [px(10), py(3) + 6], [px(11) + 8, py(4) + 10], [px(13) + 8, py(5) + 2], [320, 82]], 4);
  lane([[rx1 + 3, py(7) + 8], [px(10) + 6, py(7) + 4], [px(11) + 8, py(4) + 12]], 3);
  lane([[px(12) + 8, py(8) + 12], [px(13), py(9) + 8], [320, 176]], 3);

  // ---- cast shadows go down before the raised things
  const shadow = (pts) => { const q = new Pix(320, 180); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); };

  // ---- a leaf clump lit from the upper left (the afternoon sun), with a ragged leafy outline and a dark underside
  const clump = (cx, cy, r, seed = 0, dark = 0) => {
    for (let y = -r; y <= r; y++) for (let x = -r - 1; x <= r + 1; x++) {
      const d = (x * x) / ((r + 1) * (r + 1)) + (y * y) / (r * r);
      if (d > 1 + (K.vnoise(cx + x, cy + y, 3, seed) - 0.5) * 0.5) continue;
      const l = (-x * 0.55 - y * 0.85) / r, tex = K.vnoise(cx + x, cy + y, 2.2, seed + 3) - 0.5;
      p.set(cx + x, cy + y, K.ramp(cx + x, cy + y, 0.45 + l * 0.36 + tex * 0.35 - dark - (d > 0.7 && y > 0 ? 0.25 : 0), ['k', 'h', 'g', 'G', 'H']));
    }
  };
  const softShadow = (cx, cy, rx, ry) => p.tint(SHADE, (x, y) => { const dx = (x - cx) / rx, dy = (y - cy) / ry, d = dx * dx + dy * dy; return d < 1 && (d < 0.55 || K.dither(x, y, 1 - d)); }, Math.floor(cx - rx), Math.floor(cy - ry), Math.ceil(cx + rx), Math.ceil(cy + ry));
  // a broadleaf: a short trunk and three or four clumps; a pine: a dark cone, lit down its left flank
  const tree = (X, Y, r, kind, seed = X * 7 + Y) => {
    softShadow(X + r * 0.8, Y + r * 0.9, r * 1.5, r * 0.75);
    p.rect(X, Y + r - 2, 2, 4, 's'); p.set(X, Y + r - 2, 'r');
    if (kind === 'pine') {
      for (let j = 0; j <= r * 2 + 3; j++) { const hw = Math.round((j / (r * 2 + 3)) * r); for (let i = -hw; i <= hw; i++) p.set(X + 1 + i, Y - r - 3 + j, i < -hw / 3 ? (j % 3 ? 'g' : 'h') : i > hw / 2 ? 'k' : (j % 3 === 2 ? 'k' : 'h')); }
      return;
    }
    for (const [dx, dy, s] of [[-r * 0.5, r * 0.15, 0.7], [r * 0.55, 0, 0.7], [0, -r * 0.45, 0.78], [r * 0.1, r * 0.35, 0.6]]) clump(Math.round(X + dx), Math.round(Y + dy), Math.max(2, Math.round(r * s)), seed + dx);
  };
  // ---- hills: one rolling rise each, lit on its upper-left shoulder, shadowed below, a stone in the turf
  for (let y = 0; y < 10; y++) for (let x = 0; x < 14; x++) if (at(x, y) === 'h') {
    const X = px(x), Y = py(y), cx = X + 8, cy = Y + 9;
    softShadow(cx + 4, cy + 4, 12, 6);
    for (let yy = -8; yy <= 7; yy++) for (let xx = -11; xx <= 11; xx++) {
      const d = (xx * xx) / 121 + (yy * yy) / 56; if (d > 1 + (K.vnoise(cx + xx, cy + yy, 4, 3) - 0.5) * 0.3) continue;
      p.set(cx + xx, cy + yy, K.ramp(cx + xx, cy + yy, 0.55 + (-xx * 0.5 - yy * 0.9) / 14 + (K.vnoise(cx + xx, cy + yy, 3) - 0.5) * 0.3, ['h', 'g', 'G', 'H']));
    }
    p.ellipse(cx + 3, cy + 2, 2, 1, 'v'); p.hline(cx + 2, cx + 4, cy + 1, 'V'); p.hline(cx + 2, cx + 5, cy + 4, 'h');
  }
  // ---- woods: each copse on its own floor of leaf-litter, so the trees read as a wood, not a scatter
  for (let y = 0; y < 10; y++) for (let x = 0; x < 14; x++) if (at(x, y) === 'f') {
    const X = px(x), Y = py(y);
    p.tint(SHADE, (xx, yy) => { const d = Math.hypot((xx - X - 8) / 11, (yy - Y - 9) / 10); return d < 1 + (K.vnoise(xx, yy, 4, 9) - 0.5) * 0.5 && (d < 0.75 || K.dither(xx, yy, 0.5)); }, X - 6, Y - 4, X + 22, Y + 22);
  }
  const SPOTS = [[[4, 5, 6], [11, 9, 5], [5, 13, 4]], [[10, 4, 6], [4, 10, 5], [12, 13, 4]], [[7, 6, 7], [3, 13, 4], [13, 12, 4]]];
  for (let y = 0; y < 10; y++) for (let x = 0; x < 14; x++) if (at(x, y) === 'f') {
    const set = SPOTS[(x * 3 + y) % 3];
    set.forEach(([dx, dy, r], k) => tree(px(x) + dx, py(y) + dy, r, (x + y + k) % 4 === 0 ? 'pine' : 'oak'));
  }
  // ---- the country around the grid. West: the old wood, one canopy, its floor dark under it, the march's own wood
  p.tint(SHADE, (xx, yy) => xx < 40 + K.vnoise(xx, yy, 10, 2) * 10, 0, 0, 52, 179);
  for (let k = 0; k < 46; k++) { const x = 2 + (K.h2(k, 11) % 40), y = (K.h2(11, k) % 186) - 3; tree(x, y, 5 + (K.h2(k, k) % 3), K.h2(k, 5) % 5 ? 'oak' : 'pine', k); }
  // East: the mill's fields, each closed by a hedge; a ploughed strip, standing wheat, and the hay in stooks
  const hedge = (pts, seed) => {
    for (let k = 0; k + 1 < pts.length; k++) { const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s2 = 0; s2 <= n; s2 += 3) { const cx = Math.round(ax + ((bx - ax) * s2) / n), cy = Math.round(ay + ((by - ay) * s2) / n); softShadow(cx + 2, cy + 3, 4, 2); clump(cx, cy, 2 + (K.h2(cx, seed) % 2), seed, 0.08); } }
  };
  for (let Y = 96; Y < 142; Y++) for (let X = 276; X < 320; X++) { const furrow = (Y + Math.floor(X / 9)) % 3; p.set(X, Y, Y < 118 ? (furrow === 0 ? 'y' : K.dither(X, Y, 0.3) ? 'v' : 'Y') : (furrow === 0 ? 'x' : furrow === 1 ? 'r' : 'v')); } // wheat above, ploughland below
  for (let Y = 146; Y < 180; Y++) for (let X = 278; X < 320; X++) if (K.dither(X, Y, 0.25) && (X + Y) % 3) p.set(X, Y, 'G'); // the hay meadow, cut
  for (const [x, y] of [[288, 154], [300, 160], [312, 152], [294, 170], [306, 172]]) { softShadow(x + 3, y + 3, 4, 2); p.poly([[x - 3, y + 3], [x, y - 4], [x + 3, y + 3]], 'y'); p.poly([[x - 2, y + 2], [x, y - 3], [x, y + 2]], 'Y'); p.set(x - 1, y - 1, 'F'); p.hline(x - 2, x + 2, y, 'x'); } /* stooks: sheaves stood together and tied */
  hedge([[274, 94], [320, 92]], 3); hedge([[274, 144], [320, 144]], 5); hedge([[275, 94], [275, 144]], 7);
  for (const [x, y] of [[296, 6], [312, 18], [304, 178], [276, 176]]) tree(x, y, 5, 'oak');
  // ---- forts: the march's watch post and keep on the west bank, Odo Brask's camp and the mill on the east
  const fort = (x, y, { flag, stone, burn } = {}) => {
    const X = px(x), Y = py(y);
    shadow([[X + 16, Y + 2], [X + 22, Y + 8], [X + 22, Y + 18], [X + 4, Y + 18]]);
    if (stone) { p.rect(X + 1, Y + 9, 14, 6, 'V'); p.hline(X + 1, X + 14, Y + 9, 'w'); p.hline(X + 1, X + 14, Y + 12, 'Y'); p.vline(X + 7, Y + 10, Y + 14, 'v'); } // an older base
    for (let i = 0; i < 14; i += 2) { p.vline(X + 1 + i, Y + (stone ? 2 : 4), Y + (stone ? 9 : 15), i % 4 ? 'R' : 'r'); p.set(X + 1 + i, Y + (stone ? 1 : 3), 'S'); } // palisade
    p.rect(X + 5, Y - 4, 6, 8, 'r'); p.poly([[X + 4, Y - 4], [X + 8, Y - 9], [X + 12, Y - 4]], 's'); p.set(X + 7, Y - 1, 'k'); p.set(X + 8, Y - 1, 'k'); // tower
    p.rect(X + 6, Y + 10, 4, 5, 'k');
    if (flag) { p.vline(X + 8, Y - 16, Y - 9, 'x'); p.rect(X + 9, Y - 16, 6, 4, flag); p.set(X + 15, Y - 14, flag); }
    if (burn) for (const [dx, dy] of [[2, 0], [11, 2]]) { p.ellipse(X + dx, Y + dy, 2, 3, 'D'); p.ellipse(X + dx, Y + dy - 1, 1, 2, 'E'); p.set(X + dx, Y + dy - 3, 'F'); }
  };
  fort(1, 1, { flag: 'T', stone: true });
  fort(2, 5, { flag: 'T' });
  fort(11, 4, { flag: 'l' }); // the Pennants' grey rag
  fort(12, 8, { flag: 'l', burn: true });
  // ---- the landmark: the mill on the east bank, burning, the smoke that started the day. Its leat comes down from the
  // north to the wheel, which still turns (drawFord) while the roof burns; the tail-race runs off east under the hedge.
  { const LX = 277; // the leat: a stone-lined channel, dark and quick
    for (let y = 0; y < 90; y++) for (let x = LX - 1; x <= LX + 6; x++) p.set(x, y, x === LX - 1 || x === LX + 6 ? 'v' : x === LX || x === LX + 5 ? 'x' : K.ramp(x, y, 0.3 + K.vnoise(x * 2, y / 3, 5, 4) * 0.5, ['u', 't', 'T']));
    for (let y = 84; y < 91; y++) for (let x = LX + 6; x < 320; x++) p.set(x, y, y === 84 || y === 90 ? 'v' : y === 85 || y === 89 ? 'x' : K.ramp(x, y, 0.3 + K.vnoise(x / 3, y * 2, 5, 6) * 0.5, ['u', 't', 'T']));
    for (let y = 0; y < 90; y += 6) p.hline(LX - 1, LX - 1, y, 'x');
    const X = 290, Y = 30; // the mill: a stone ground floor, a timbered upper storey, a steep thatch, open to the sky where it burns
    softShadow(X + 22, Y + 40, 18, 8);
    for (let yy = Y + 22; yy < Y + 44; yy++) for (let xx = X; xx < X + 28; xx++) p.set(xx, yy, (yy - Y) % 5 === 0 || (xx + ((yy - Y) / 5 | 0) * 4) % 8 === 0 ? 'v' : xx > X + 21 ? 'v' : 'V'); // squared stone, its east face in shade
    for (let yy = Y + 10; yy < Y + 22; yy++) for (let xx = X + 1; xx < X + 27; xx++) p.set(xx, yy, xx % 7 === 0 || yy === Y + 10 || yy === Y + 21 || (xx - yy) % 7 === 0 && xx % 7 < 3 ? 'r' : xx > X + 20 ? 'R' : 'S'); // timber frame and daub
    p.poly([[X - 3, Y + 11], [X + 14, Y - 6], [X + 31, Y + 11]], 'y'); p.poly([[X + 14, Y - 6], [X + 31, Y + 11], [X + 20, Y + 11]], 'x');
    for (let k = X; k < X + 28; k += 3) p.line(X + 14, Y - 5, k, Y + 10, 'Y');
    p.poly([[X + 6, Y + 6], [X + 12, Y - 1], [X + 17, Y + 4], [X + 13, Y + 9]], 'K'); p.poly([[X + 18, Y + 7], [X + 22, Y + 3], [X + 25, Y + 9]], 'k'); // the thatch burned through
    for (const [wx, wy] of [[X + 5, Y + 14], [X + 15, Y + 14], [X + 5, Y + 27], [X + 21, Y + 14]]) { p.rect(wx, wy, 3, 4, 'D'); p.set(wx + 1, wy + 1, 'E'); } // windows lit from inside
    p.rect(X + 11, Y + 33, 6, 11, 'k'); p.hline(X + 10, X + 17, Y + 32, 'x'); // the door, open, nobody in it
    p.rect(LX - 2, Y + 18, 12, 26, 'v'); p.rect(LX, Y + 20, 8, 22, 'K'); // the wheel-pit
    K.warmPool(p, X + 14, Y + 46, 22, 1.1); // the fire lights the yard
  }
  // scorched ground and a burned stook by the mill: the hamlet is being fired
  p.tint(SHADE, (x, y) => K.vnoise(x, y, 6, 12) > 0.45 && Math.hypot(x - 300, (y - 82) * 1.4) < 14, 284, 70, 318, 94);
  for (const [x, y] of [[306, 78], [296, 86]]) { p.ellipse(x, y, 3, 2, 'k'); p.set(x, y - 1, 'D'); p.set(x + 1, y - 2, 'E'); }
  // ---- the mill's people: the miller's cottage up the east bank, the ferry-house down it (v on the grid). The Pennants
  // fire them from the fourth turn; the tactics screen draws who waves from the window, and what is left after.
  for (const [x, y] of COTTAGES) {
    const X = px(x), Y = py(y);
    shadow([[X + 14, Y + 6], [X + 19, Y + 10], [X + 19, Y + 16], [X + 3, Y + 16]]);
    p.rect(X + 2, Y + 7, 12, 8, 'V'); for (let i = X + 2; i < X + 14; i++) for (let j = Y + 7; j < Y + 15; j++) if ((j - Y) % 4 === 3 || (i + ((j - Y) >> 2) * 3) % 7 === 0) p.set(i, j, 'v');
    p.poly([[X, Y + 8], [X + 8, Y], [X + 16, Y + 8]], 'y'); for (let i = X + 2; i < X + 15; i += 3) p.line(X + 8, Y + 1, i, Y + 7, 'Y'); p.hline(X + 1, X + 15, Y + 8, 's');
    p.rect(X + 9, Y + 10, 3, 5, 'r'); p.set(X + 11, Y + 12, 'Y'); // the door, barred
    p.rect(X + 4, Y + 10, 3, 2, 'k'); // the window
  }
  // ---- the waystone: an imperial milestone, its numbers worn off, under a wisteria that has had it for a century
  { const X = 26, Y = 76;
    shadow([[X + 6, Y + 14], [X + 16, Y + 12], [X + 18, Y + 18], [X + 8, Y + 19]]);
    p.rect(X, Y, 7, 16, 'V'); p.rect(X + 5, Y, 2, 16, 'v'); p.hline(X, X + 6, Y, 'w'); p.hline(X + 1, X + 4, Y + 5, 'x'); p.hline(X + 1, X + 3, Y + 8, 'x'); p.hline(X, X + 6, Y + 11, 'Y');
    p.line(X - 4, Y - 18, X + 3, Y - 2, 's'); p.line(X - 3, Y - 18, X + 4, Y - 2, 'r');
    for (const [x, y, r] of [[X - 8, Y - 20, 6], [X + 2, Y - 22, 7], [X + 12, Y - 18, 5]]) { p.ellipse(x, y, r + 1, r - 1, 'h'); p.ellipse(x - 1, y - 1, r, r - 2, 'g'); }
    for (const [x, y, n] of [[X - 10, Y - 16, 10], [X - 5, Y - 15, 14], [X, Y - 16, 9], [X + 5, Y - 15, 13], [X + 10, Y - 14, 8], [X + 14, Y - 15, 7]]) for (let k = 0; k < n; k++) {
      const w = k < n * 0.4 ? 3 : k < n * 0.8 ? 2 : 1; p.hline(x - (w >> 1), x + w - 1 - (w >> 1), y + k, k < n * 0.3 ? 'a' : k < n * 0.75 ? 'A' : 'Z');
    }
  }
  // ---- wildflowers where the grass is long: clusters, not confetti
  for (const [x, y, c] of [[64, 152, 'w'], [68, 156, 'a'], [72, 150, 'w'], [116, 30, 'S'], [120, 34, 'w'], [212, 140, 'a'], [216, 144, 'w'], [208, 146, 'm'], [236, 24, 'w'], [240, 28, 'S'], [100, 76, 'a'], [96, 80, 'w']]) { p.set(x, y, c); p.set(x + 1, y, LIGHT[c]); p.set(x, y + 1, 'g'); p.set(x + 2, y + 1, c); }
  // ---- the frame: the country outside the battle steps back a shade, with one dithered row at the edge
  const inGrid = (x, y) => x >= OX && x < OX + 224 && y >= OY && y < OY + 160;
  p.tint(SHADE, (x, y) => { if (inGrid(x, y)) return false; const d = Math.min(Math.abs(x - OX), Math.abs(x - (OX + 223)), Math.abs(y - OY), Math.abs(y - (OY + 159))); return d <= 1 && (x + y) % 2 === 0; }); /* the edge of the battle, one dithered line: the margin itself is darker turf (turf above) */
  return p;
}

let baseCv = null;
const PUFF = {};
export function drawFord(c, now) {
  if (!baseCv) { const p = paint(); baseCv = document.createElement('canvas'); baseCv.width = 320; baseCv.height = 180; p.draw(baseCv.getContext('2d')); }
  c.drawImage(baseCv, 0, 0);
  // the mill's smoke: separate puffs that rise, lean west on the wind, grow and thin out. Each puff is its own
  // little picture so it can fade on its own.
  const life = 4200, n = 7;
  for (let k = 0; k < n; k++) {
    const a = ((now + (k * life) / n) % life) / life; // 0 at the roof, 1 gone
    const r = Math.round(3 + a * 7), X = Math.round(304 - a * a * 44 + Math.sin(now / 600 + k * 2) * 1.5), Y = Math.round(28 - a * 34);
    const key = 'puff' + r;
    if (!PUFF[key]) {
      const q = new Pix(2 * r + 4, 2 * r + 4), o = r + 2;
      q.ellipse(o + 1, o + 1, r, Math.round(r * 0.8), 'l'); q.ellipse(o, o, r, Math.round(r * 0.8), 'L');
      q.ellipse(o - Math.round(r * 0.3), o - Math.round(r * 0.3), Math.max(1, Math.round(r * 0.5)), Math.max(1, Math.round(r * 0.35)), 'm');
      const cv = document.createElement('canvas'); cv.width = cv.height = 2 * r + 4; q.draw(cv.getContext('2d')); PUFF[key] = cv;
    }
    c.globalAlpha = Math.max(0, 0.85 * (1 - a * a)); c.drawImage(PUFF[key], X - r - 2, Y - r - 2);
  }
  c.globalAlpha = 1;
  const q = new Pix(320, 180);
  const f = Math.floor(now / 120) % 3;
  // the wheel turns in its pit: eight paddles round an iron-bound hub, water thrown off the top
  { const cx = 281, cy = 61, R = 10, ang = now / 1400;
    for (let a2 = 0; a2 < 64; a2++) { const t = (a2 / 64) * Math.PI * 2; q.set(Math.round(cx + Math.cos(t) * R), Math.round(cy + Math.sin(t) * R), 'r'); q.set(Math.round(cx + Math.cos(t) * (R - 1)), Math.round(cy + Math.sin(t) * (R - 1)), 's'); }
    for (let k = 0; k < 8; k++) { const t = ang + (k * Math.PI) / 4, ex = cx + Math.cos(t) * (R + 1), ey = cy + Math.sin(t) * (R + 1); q.line(cx, cy, Math.round(cx + Math.cos(t) * (R - 1)), Math.round(cy + Math.sin(t) * (R - 1)), 'r'); q.rect(Math.round(ex) - 1, Math.round(ey) - 1, 2, 2, 'R'); }
    q.ellipse(cx, cy, 2, 2, 'x'); q.set(cx, cy, 'k');
    for (let k = 0; k < 4; k++) { const t = ang * 3 + k; q.set(cx + 6 + Math.round(Math.sin(t) * 2), cy + R + 2 + (k % 2), 'U'); q.set(cx - 5 + k * 3, cy + R + 3, (Math.floor(now / 150) + k) % 2 ? 'w' : 'U'); } // the tail-water breaking white
  }
  for (const [x, y] of [[298, 33], [305, 31], [312, 37]]) { /* the roof burning */ q.ellipse(x, y + 1, 2, 3, 'D'); q.ellipse(x, y - f % 2, 1, 2 + (f === 1 ? 1 : 0), 'E'); q.set(x, y - 3 - f, 'F'); }
  q.draw(c, 0, 0);
}
