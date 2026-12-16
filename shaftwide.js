// The King's Star: the floor of the shaft (rules/wide-deep.js SHAFT; docs/EXPANSION.md), painted natively at a tile pitch
// of T (20). The finale's own art pass, after the director's eighth review ("an extraordinary, otherworldly destination";
// it was "a prototype arena"). What the place is, from the chapter: the Well-City's square, under open sky once, now at
// the bottom of the shaft the later cities were built down into. So:
//   - the shaft's wall rising all round into the dark, and on its north face the fronts of the Well-City's houses, still
//     there where the square left them: doorways, windows, a course of gold under the eaves. Above them the shaft climbs
//     in ledges, each fainter, toward the opening;
//   - the floor paved in rings round the well, the oldest stone in the game, every joint once run with gold, and gold
//     channels running in from the rim to the well-head (the square drained to its well); a star-map set into the ring of
//     floor round the benches, the Well-City's own sky;
//   - the light from the opening far up, a pale pool on the middle of the floor; the rim in the dark;
//   - the ring of blue benches (the chapter: "blue benches round the well-head"), carved lapis, worn pale where people sat
//     facing the well; Morvane's court coat folded over one, the bundle of letters on it;
//   - the high seat on the well-head, facing out; down in the well, very small, the Star;
//   - the old square's arcade, six broken columns; what fell down the shaft, where it fell: a column drum, a carved
//     lintel, stones; the drain the Hand climbs out of; the page by the stair, Morvane's satchel, the letters on the rim;
//   - in battle, the Star's own light: a column of it on the floor where the band lies this turn, motes turning in it.
// Visual hierarchy (DIRECTION.md): the ground is quiet (flat tones, dithered only at the seams between them); the benches,
// the seat, the columns and the fallen stone read as the tactical shapes; the light leads the eye to the seat.
import * as K from './paintkit.js';
import { SHAFT } from './rules/wide-deep.js';
const HM = window.HM;
const { Pix } = HM;
const h2 = K.h2;

/** a flat-banded ramp: clean tones, dithered only in a narrow seam between neighbours (the quiet ground) */
function band(X, Y, v, keys, seam = 0.18) {
  const f = Math.max(0, Math.min(0.999, v)) * (keys.length - 1), k = Math.floor(f), fr = f - k;
  if (fr < 1 - seam || k + 1 >= keys.length) return keys[k];
  return keys[K.dither(X, Y, (fr - (1 - seam)) / seam) ? k + 1 : k];
}

export function makeShaftWide(T = 20) {
  const { ROWS: rows, TW, TH, SEAT, BENCHES, GAPS, PILLARS, PAGE, SATCHEL, RIM } = SHAFT;
  const W = TW * T, H = TH * T, Q = (n) => Math.round((n * T) / 16);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? '#' : rows[y][x]);
  const key = (x, y) => `${x},${y}`, bench = new Set(BENCHES.map(([x, y]) => key(x, y))), pillar = new Set(PILLARS.map(([x, y]) => key(x, y)));
  const isRock = (x, y) => at(x, y) === '#' && !bench.has(key(x, y)) && !pillar.has(key(x, y));
  const cx = SEAT[0] * T + T / 2, cy = SEAT[1] * T + T / 2; // the well-head
  const lx = (SEAT[0] - 2.5) * T, ly = SEAT[1] * T + T / 2; // the middle of the light from the opening, a little west of the seat
  const RING = 4.25 * T; // the benches' radius

  // ---------------------------------------------------------------- the shaft's wall: rounded out of its tile steps
  // depth into the rock in tiles (0 on the floor), then smoothed across tile centres, so the wall's foot runs round
  const DEPTH = rows.map((r, y) => [...r].map((c, x) => { if (!isRock(x, y)) return 0; let d = 1;
    for (; d < 8; d++) { let open = false; for (let j = -d; j <= d && !open; j++) for (let i = -d; i <= d; i++) if (Math.abs(i) + Math.abs(j) <= d && at(x + i, y + j) !== null && !isRock(x + i, y + j) && x + i >= 0 && y + j >= 0 && x + i < TW && y + j < TH) { open = true; break; } if (open) break; }
    return d; }));
  const depthAt = (X, Y) => { const fx = X / T - 0.5, fy = Y / T - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), u = fx - x0, v = fy - y0;
    const d = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? 8 : DEPTH[y][x]);
    return d(x0, y0) * (1 - u) * (1 - v) + d(x0 + 1, y0) * u * (1 - v) + d(x0, y0 + 1) * (1 - u) * v + d(x0 + 1, y0 + 1) * u * v; };
  // a pixel is wall where the smoothed depth passes a half (the floor tiles keep their whole square where it matters: the
  // stair and the well-stair are cut through it below)
  const wallPx = (X, Y) => { const x = Math.floor(X / T), y = Math.floor(Y / T); if (at(x, y) === '-' || (x === TW - 1 && y === SEAT[1])) return false; return depthAt(X, Y) > 0.5; };

  // the floor's tones, dark at the rim to pale in the light; a stone's key from the light at its middle
  // the approved Act III study (director, Dec 16): blue-grey stone everywhere, read first; the rim a step darker, never black
  const FLOOR = ['k', 'I', 'i', 'l', 'l', 'L', 'm'];
  const lightAt = (X, Y) => Math.max(0, 1 - Math.hypot((X - lx) / 1.25, Y - ly) / (T * 10.5));
  const floorKey = (X, Y, hs) => { const v = lightAt(X, Y) ** 0.8 * 3.6 + 2.6 + (hs % 11 === 0 ? -0.6 : hs % 11 === 1 ? 0.4 : 0); return Math.max(1, Math.min(6, Math.floor(v))); };

  function paint() {
    const p = new Pix(W, H), wall = new Uint8Array(W * H);
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) wall[Y * W + X] = wallPx(X, Y) ? 1 : 0;
    // how far up the wall each pixel stands from the floor below it (the visible north face), column by column
    const up = new Int16Array(W * H).fill(-1);
    for (let X = 0; X < W; X++) { let run = -1; for (let Y = H - 1; Y >= 0; Y--) { if (!wall[Y * W + X]) { run = 0; continue; } if (run >= 0) run++; up[Y * W + X] = run; } }
    const FACE = Q(30); // the height of the house fronts on the north face

    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const n = K.vnoise(X, Y, 13) * 0.65 + K.vnoise(X, Y, 4, 7) * 0.35;
      if (wall[Y * W + X]) {
        const d = Math.max(0, depthAt(X, Y) - 0.5) * T, u = up[Y * W + X];
        if (u > 0 && u <= FACE) { // the north face: the Well-City's house fronts in coursed stone, lit from the pool below
          const course = Q(5), row = Math.floor(u / course), joint = u % course === 0 || (X + (row % 2) * Q(5)) % Q(10) === 0;
          const lit = 0.62 - (u / FACE) * 0.42 + (n - 0.5) * 0.12;
          p.set(X, Y, joint ? 'I' : band(X, Y, lit, ['k', 'I', 'i', 'l']));
          continue;
        }
        // above the fronts (or round the sides, seen from above): the shaft climbing in ledges into the dark
        const ledge = [Q(9), Q(22), Q(40), Q(64)].some((r) => Math.abs(d - r) < 0.7);
        const dark = Math.min(1, d / Q(90));
        p.set(X, Y, ledge && dark < 0.85 ? (dark < 0.4 ? 'i' : 'I') : band(X, Y, 0.42 - dark * 0.42 + (n - 0.5) * 0.08, ['K', 'k', 'I']));
        continue;
      }
      // the floor: rings of paving round the well. Each stone is one flat tone, the light's at its middle (the pool is
      // made of whole stones, not a wash); the joints a step darker
      const dx = X + 0.5 - cx, dy = Y + 0.5 - cy, r = Math.hypot(dx, dy), th = Math.atan2(dy, dx), ringW = Q(12);
      const ri = Math.floor(r / ringW), seg = Math.max(6, Math.round((2 * Math.PI * (ri + 0.5) * ringW) / Q(18))), off = (ri % 2) * 0.5;
      const fa = ((th + Math.PI) / (2 * Math.PI)) * seg + off, si = Math.floor(fa) % seg;
      const ac = ((Math.floor(fa) + 0.5 - off) / seg) * 2 * Math.PI - Math.PI, rc = (ri + 0.5) * ringW;
      const k = floorKey(cx + Math.cos(ac) * rc, cy + Math.sin(ac) * rc, h2(ri * 31 + 5, si * 17 + 3));
      const jointR = r - ri * ringW < 1, jointA = (fa % 1) * ((2 * Math.PI * r) / seg) < 1;
      p.set(X, Y, jointR || jointA ? FLOOR[Math.max(0, k - 1)] : FLOOR[k]);
    }
    // the gold channels: in from the rim to the ring, eight of them, a groove with a gold lip (the square drained to its well)
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      for (let r = RING + Q(10); r < W; r += 0.5) { const X = Math.round(cx + Math.cos(a) * r), Y = Math.round(cy + Math.sin(a) * r);
        if (X < 0 || Y < 0 || X >= W || Y >= H || wall[Y * W + X]) break;
        const tx = Math.floor(X / T), ty = Math.floor(Y / T); if (at(tx, ty) !== 'o') continue;
        p.set(X, Y, 'k'); p.set(X + 1, Y, 'K'); p.set(X, Y - 1, 'y'); } }
    // the star-map, set into the floor in the ring round the benches: the Well-City's sky, its stars in gold, joined
    { const stars = [];
      for (let k = 0; k < 46; k++) { const a = (h2(k, 3) / 997) * Math.PI * 2, r = RING + Q(20) + (h2(3, k) % Q(52)); const X = Math.round(cx + Math.cos(a) * r), Y = Math.round(cy + Math.sin(a) * r * 0.98);
        if (X < 2 || Y < 2 || X >= W - 2 || Y >= H - 2 || wall[Y * W + X] || at(Math.floor(X / T), Math.floor(Y / T)) !== 'o') continue; stars.push([X, Y, h2(k, 9) % 4 === 0]); }
      for (let k = 0; k + 1 < stars.length; k += 3) { const [ax, ay] = stars[k], [bx, by] = stars[k + 1]; if (Math.hypot(ax - bx, ay - by) < Q(40)) { const m = Math.max(Math.abs(ax - bx), Math.abs(ay - by)); for (let t = 2; t < m - 1; t += 2) p.set(Math.round(ax + ((bx - ax) * t) / m), Math.round(ay + ((by - ay) * t) / m), 'y'); } }
      for (const [X, Y, big] of stars) { p.set(X, Y, 'Y'); if (big) { p.set(X - 1, Y, 'y'); p.set(X + 1, Y, 'y'); p.set(X, Y - 1, 'y'); p.set(X, Y + 1, 'y'); } } }
    // the Star in the floor (the approved study): a great compass star, pale stone edged in gold, its points running out
    // under the benches; a gold ring outside the benches and one inside
    { const star = (r, ry, c1, c2) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, Lr = k % 2 ? 0.55 : 1, w = k % 2 ? 0.2 : 0.16, tip = [cx + Math.sin(a) * r * Lr, cy - Math.cos(a) * ry * Lr];
        const side = (s) => [cx + Math.sin(a + s * Math.PI / 2) * r * w, cy - Math.cos(a + s * Math.PI / 2) * ry * w];
        p.poly([tip, side(1), [cx, cy]], c1); p.poly([tip, side(-1), [cx, cy]], c2); } };
      star(RING * 1.22, RING * 1.22, 'Y', 'y'); star(RING * 1.14, RING * 1.14, 'm', 'L');
      for (const [rr, c] of [[RING * 1.18, 'y'], [RING * 0.66, 'Y']]) for (let a = 0; a < Math.PI * 2; a += 0.6 / rr) { const X = Math.round(cx + Math.cos(a) * rr), Y = Math.round(cy + Math.sin(a) * rr); if (at(Math.floor(X / T), Math.floor(Y / T)) === 'o' || rr < RING) p.set(X, Y, c); } }
    // the shaft's foot: a dark line where the floor meets the wall, and the wall's shadow on the floor (only a little: the
    // light is from straight above)
    for (let Y = 1; Y < H; Y++) for (let X = 0; X < W; X++) if (!wall[Y * W + X] && wall[(Y - 1) * W + X]) { p.set(X, Y, 'K'); if (h2(X, Y) % 2) p.set(X, Y + 1, 'k'); }
    for (let Y = 0; Y < H; Y++) for (let X = 1; X < W - 1; X++) if (!wall[Y * W + X] && (wall[Y * W + X - 1] || wall[Y * W + X + 1])) p.set(X, Y, 'k');

    // the house fronts: doorways and windows cut in the north face, a gold course under the eaves; each house its own width
    for (let X0 = Q(6); X0 < W - Q(20);) { const w = Q(26) + (h2(X0, 1) % Q(16)), mid = X0 + (w >> 1);
      // find the face's foot under this house
      let foot = -1; for (let Y = 0; Y < H; Y++) if (up[Y * W + mid] === 1) { foot = Y; break; }
      if (foot > 0 && (foot - FACE + 2 < 0 || up[(foot - FACE + 2) * W + mid] > 0) && foot < H * 0.55) { // (the fronts on the north wall's thin stretch run up out of sight)
        const top = foot - FACE + 1;
        for (let X = X0 + 1; X < X0 + w - 1; X++) if (up[(top + 1) * W + X] > 0) { p.set(X, top + Q(2), 'y'); p.set(X, top + Q(2) + 1, 'k'); } // the eaves' gold course
        p.vline(X0, top + Q(3), foot - 1, 'k'); // the party wall between houses
        const kind = h2(X0, 7) % 3, dw = Q(7), dh = Q(12), dX = mid - (dw >> 1);
        if (kind !== 2) { p.rect(dX, foot - dh, dw, dh, 'K'); p.ellipse(mid, foot - dh, dw >> 1, Q(3), 'K'); p.hline(dX - 1, dX + dw, foot - dh - Q(3) - 1, 'i'); } // a doorway, round-headed
        else { p.rect(dX - Q(2), foot - Q(8), dw + Q(4), Q(8), 'K'); for (let k = 0; k < 3; k++) p.vline(dX - Q(1) + k * Q(4), foot - Q(8), foot - 1, 'I'); } // a shop front, shutters long gone
        for (const wx of [X0 + Q(4), X0 + w - Q(7)]) { p.rect(wx, top + Q(6), Q(3), Q(5), 'K'); p.hline(wx - 1, wx + Q(3), top + Q(11), 'i'); } // windows
      }
      X0 += w; }

    // ---------------------------------------------------------------- what stands on the floor
    const shadow = (X, Y, rx, ry) => K.shadowBlob(p, X, Y, rx, ry);
    // the stair, down from the dark at the west: treads stepping down eastward onto the floor, the stair's walls either side
    for (let y = 0; y < TH; y++) if (at(0, y) === '-') { const Y = y * T;
      for (let k = 0; k < 6; k++) { const X = k * Q(3); p.rect(X, Y, Q(3), T, k % 2 ? 'x' : 'v'); p.vline(X + Q(3) - 1, Y, Y + T - 1, 'k'); p.vline(X, Y, Y + T - 1, 'V'); } }
    // the well-stair at the east, coming up from below: a black mouth in the wall, steps going down into it
    { const X = (TW - 1) * T, Y = SEAT[1] * T; p.rect(X - Q(2), Y - Q(2), T + Q(2), T + Q(4), 'K');
      for (let k = 0; k < 4; k++) p.hline(X + k * Q(3), X + T - 1, Y + Q(3) + k * Q(4), k < 2 ? 'I' : 'k'); p.hline(X - Q(2), X + T, Y - Q(3), 'i'); }
    // the Hand's drain: an iron grate in the old square's floor, a water stain round it
    { const [hx, hy] = [15, 11], X = hx * T + Q(3), Y = hy * T + Q(4), w = T - Q(6), h = T - Q(8);
      p.rect(X - 1, Y - 1, w + 2, h + 2, 'x'); p.rect(X, Y, w, h, 'K'); for (let i = X + 1; i < X + w; i += 3) p.vline(i, Y, Y + h - 1, 'I'); p.hline(X, X + w - 1, Y + (h >> 1), 'I'); }
    // the rim of the old square, to the south: a curb of older stone, the letters cut small along it
    { const r = Math.hypot(RIM[0] * T + T / 2 - cx, RIM[1] * T + T / 2 - cy);
      for (let a = 0.9; a < 2.25; a += 0.004) { const X = Math.round(cx + Math.cos(a) * r), Y = Math.round(cy + Math.sin(a) * r) - Q(2); if (X < 0 || X >= W || Y < 0 || Y >= H || wall[Y * W + X]) continue;
        p.set(X, Y - 2, 'V'); p.set(X, Y - 1, 'v'); p.set(X, Y, 'v'); p.set(X, Y + 1, 'x'); p.set(X, Y + 2, 'k');
        if (h2(X, 11) % 3 === 0 && Math.abs(X - (RIM[0] * T + T / 2)) < T * 2.5) p.set(X, Y, 'y'); } } // the letters, nearest the rim's visit
    // the torn page at the stair's foot; Morvane's satchel behind the ring
    { const X = PAGE[0] * T + Q(4), Y = PAGE[1] * T + Q(6); shadow(X + Q(4), Y + Q(7), Q(5), Q(1));
      p.poly([[X, Y + Q(2)], [X + Q(8), Y], [X + Q(9), Y + Q(7)], [X + Q(5), Y + Q(6)], [X + Q(4), Y + Q(8)], [X + 1, Y + Q(7)]], 'w');
      for (let k = 0; k < 3; k++) p.hline(X + Q(2), X + Q(6), Y + Q(2) + k * Q(2), 'x'); }
    { const X = SATCHEL[0] * T + Q(4), Y = SATCHEL[1] * T + Q(6); shadow(X + Q(4), Y + Q(8), Q(6), Q(2));
      p.rect(X, Y + Q(2), Q(9), Q(6), 'q'); p.rect(X, Y + Q(2), Q(9), Q(2), 'p'); p.hline(X, X + Q(8), Y + Q(7), 'Q'); p.rect(X + Q(3), Y + Q(3), Q(2), Q(2), 'Y');
      p.line(X + Q(1), Y + Q(2), X + Q(4), Y - Q(2), 's'); p.line(X + Q(4), Y - Q(2), X + Q(8), Y + Q(2), 's'); p.rect(X + Q(7), Y + Q(5), Q(4), Q(3), 'V'); }

    // the fallen stone: three kinds, each where it fell, each with its shadow (rubble tiles: cover)
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'r') { const X = x * T, Y = y * T, kind = h2(x, y) % 3;
      if (kind === 0) { // a column drum on its side, fluted
        shadow(X + T / 2, Y + T - Q(3), Q(8), Q(2));
        p.rect(X + Q(2), Y + Q(6), Q(11), Q(7), 'v'); p.ellipse(X + Q(13), Y + Q(9), Q(2), Q(3), 'x'); p.ellipse(X + Q(13), Y + Q(9), 1, Q(2), 'k');
        for (let k = 0; k < 3; k++) p.hline(X + Q(2), X + Q(12), Y + Q(7) + k * Q(2), k === 0 ? 'V' : 'x'); p.hline(X + Q(2), X + Q(12), Y + Q(13), 'k'); }
      else if (kind === 1) { // a carved lintel, broken, a frieze of the Well-City's suns along its face
        shadow(X + T / 2, Y + T - Q(3), Q(8), Q(2));
        p.poly([[X + Q(1), Y + Q(6)], [X + Q(14), Y + Q(5)], [X + Q(15), Y + Q(12)], [X + Q(11), Y + Q(13)], [X + Q(9), Y + Q(11)], [X + Q(2), Y + Q(13)]], 'x');
        p.poly([[X + Q(1), Y + Q(6)], [X + Q(14), Y + Q(5)], [X + Q(14), Y + Q(8)], [X + Q(1), Y + Q(9)]], 'v'); p.hline(X + Q(1), X + Q(13), Y + Q(6), 'V');
        for (let k = 0; k < 3; k++) { const sx = X + Q(3) + k * Q(4), sy = Y + Q(11); p.set(sx, sy, 'y'); p.set(sx - 1, sy, 'k'); p.set(sx + 1, sy, 'k'); } }
      else { // stones that came down the shaft
        shadow(X + T / 2, Y + T - Q(3), Q(8), Q(2));
        p.rect(X + Q(1), Y + Q(5), Q(8), Q(7), 'x'); p.hline(X + Q(1), X + Q(8), Y + Q(5), 'v'); p.vline(X + Q(9), Y + Q(5), Y + Q(11), 'k');
        p.rect(X + Q(8), Y + Q(8), Q(6), Q(5), 'I'); p.hline(X + Q(8), X + Q(13), Y + Q(8), 'i'); p.rect(X + Q(4), Y + Q(11), Q(4), Q(3), 'i'); p.hline(X + Q(4), X + Q(7), Y + Q(11), 'l'); } }

    // the arcade's broken columns: a plinth, a fluted shaft rising out of the tile, the break at the top
    for (const [x, y] of PILLARS) { const X = x * T, Y = y * T, w = Q(10), sx = X + (T - w) / 2 | 0, ht = Q(26) + (h2(x, y) % Q(8));
      shadow(X + T / 2 + Q(3), Y + T - Q(2), Q(9), Q(3));
      p.rect(X + Q(1), Y + T - Q(5), T - Q(2), Q(4), 'x'); p.hline(X + Q(1), X + T - Q(2), Y + T - Q(5), 'v'); p.hline(X + Q(1), X + T - Q(2), Y + T - Q(1), 'k');
      const base = Y + T - Q(5);
      for (let i = 0; i < w; i++) { const top = base - ht + (h2(x * 7 + (i >> 1), y) % Q(5)); // each column of pixels its own height: the break
        const c = i === 0 ? 'V' : i >= w - 1 ? 'k' : i >= w - 2 ? 'x' : i % 3 === 1 ? 'x' : 'v'; // lit on the west, the flutes, shade on the east
        p.vline(sx + i, top + 1, base - 1, c); p.set(sx + i, top, i < w - 2 ? 'V' : 'v'); } }

    // the ring of benches: carved lapis in one true circle round the well, open at its four gaps, seen from a little south
    // as everything is: the seat's top raised, its face showing below its southern edge, a frieze of gold along the face;
    // the tops worn pale on the inside, where people sat facing the well
    { const R0 = 3.5 * T, R1 = 4.55 * T, LIFT = Q(6), GAP = T * 0.56;
      const inAnn = (X, Y) => { const dx = X + 0.5 - cx, dy = Y + 0.5 - cy, r = Math.hypot(dx, dy);
        if (r < R0 || r > R1) return false; return Math.abs(dy) > Math.abs(dx) ? Math.abs(dx) > GAP : Math.abs(dy) > GAP; };
      p.tint(HM.SHADE, (X, Y) => inAnn(X - Q(3), Y - Q(2)) && !inAnn(X, Y), Math.floor(cx - R1 - 2), Math.floor(cy - R1 - 2), Math.ceil(cx + R1 + Q(4)), Math.ceil(cy + R1 + Q(4))); // its shadow, cast south-east
      for (let Y = Math.floor(cy - R1 - LIFT - 2); Y <= cy + R1 + 2; Y++) for (let X = Math.floor(cx - R1 - 2); X <= cx + R1 + 2; X++) {
        const top = inAnn(X, Y + LIFT); let face = -1; if (!top) for (let k = 0; k < LIFT; k++) if (inAnn(X, Y + k)) { face = k; break; }
        if (!top && face < 0) continue;
        const dx = X + 0.5 - cx, dy = Y + LIFT + 0.5 - cy, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
        if (top) { // the top: an edge all round, the stone, the hollows where it was sat on, its joints between slabs
          const edge = !inAnn(X, Y + LIFT - 1) ? 'U' : !inAnn(X - 1, Y + LIFT) || !inAnn(X + 1, Y + LIFT) || !inAnn(X, Y + LIFT + 1) ? 'B' : null;
          const slab = ((a + Math.PI) / (2 * Math.PI)) * 28, joint = (slab % 1) * (2 * Math.PI * r / 28) < 1;
          const worn = r < R0 + (Math.abs((slab % 1) - 0.5) < 0.3 ? Q(3) : Q(1.5)); // the inner edge, worn pale where people sat
          p.set(X, Y, edge || (worn ? 'U' : joint ? 'B' : r > R1 - Q(3) ? 'B' : 'b'));
        } else { // the face below the top's south edge: dark lapis, the frieze, the foot
          const sun = face === (LIFT >> 1) && Math.floor(((a + Math.PI) / (2 * Math.PI)) * 96) % 2 === 0 && h2(X, 3) % 2 === 0;
          p.set(X, Y, face === LIFT - 1 ? 'K' : sun ? 'y' : face === 0 ? 'k' : 'B'); }
      } }
    // Morvane's court coat, folded over the bench beside the west gap, the bundle of letters on it, tied with string
    { const [bx, by] = BENCHES.filter(([x, y]) => x <= GAPS.w[0] + 1 && y < GAPS.w[1]).sort((a, b) => b[1] - a[1])[0] || BENCHES[0], X = bx * T + Q(2), Y = by * T + Q(3);
      p.rect(X, Y, Q(11), Q(6), 'Z'); p.hline(X, X + Q(10), Y, 'A'); p.vline(X + Q(10), Y, Y + Q(9), 'Z'); p.vline(X, Y + Q(5), Y + Q(9), 'Z'); p.hline(X, X + Q(10), Y + Q(5), 'y'); // the coat, its gold edge hanging
      p.rect(X + Q(3), Y + Q(1), Q(5), Q(3), 'V'); p.hline(X + Q(3), X + Q(7), Y + Q(1), 'w'); p.vline(X + Q(5), Y + Q(1), Y + Q(3), 's'); } // the letters

    // the well-head: a lip of the old stone, gold-jointed, and the dark going down; far down, very small, the Star
    { const r = Q(14);
      for (let yy = -r - 2; yy <= r + 2; yy++) for (let xx = -r - 2; xx <= r + 2; xx++) { const d = Math.hypot(xx, yy * 1.08);
        if (d > r + 1.5) continue; const a = Math.atan2(yy, xx);
        p.set(cx + xx, cy + yy, d > r - Q(3) ? (Math.abs(((a / (Math.PI * 2)) * 12 + 12) % 1 - 0.5) < 0.08 ? 'Y' : yy < 0 ? 'V' : 'v') : d > r - Q(4) ? 'x' : d > r - Q(7) ? 'k' : 'K'); }
      p.set(cx + Q(2), cy + Q(3), 'w'); p.set(cx + Q(2) + 1, cy + Q(3), 'U'); p.set(cx + Q(2), cy + Q(3) + 1, 'U'); } // the Star, down in the well
    // the seat on the well-head, facing out (east): a high back of dark wood, gold finials, Veyr's violet on the seat
    { const X = cx - Q(9), Y = cy - Q(22); shadow(cx + Q(2), cy + Q(9), Q(9), Q(3));
      p.rect(X, Y, Q(5), Q(27), 'Q'); p.vline(X, Y, Y + Q(26), 'q'); p.vline(X + Q(4), Y + Q(2), Y + Q(26), 's'); // the back, high
      p.rect(X - 1, Y - Q(2), Q(2), Q(3), 'Y'); p.rect(X + Q(4), Y - Q(2), Q(2), Q(3), 'Y'); // the finials
      p.rect(X + Q(1), Y + Q(3), Q(3), Q(10), 'A'); p.vline(X + Q(1), Y + Q(3), Y + Q(12), 'a'); // the cloth down the back
      p.rect(X + Q(4), Y + Q(15), Q(13), Q(5), 'Q'); p.rect(X + Q(4), Y + Q(15), Q(13), Q(3), 'A'); p.hline(X + Q(4), X + Q(16), Y + Q(15), 'a'); // the seat, violet
      p.vline(X + Q(16), Y + Q(18), Y + Q(27), 'Q'); p.vline(X + Q(9), Y + Q(19), Y + Q(27), 's'); p.hline(X + Q(4), X + Q(16), Y + Q(20), 'K'); // the legs
      p.rect(X + Q(12), Y + Q(10), Q(5), Q(3), 'Q'); p.set(X + Q(16), Y + Q(10), 'Y'); } // an arm, turned to the east

    // the light from the Star far up the shaft, falling on the seat: one step lighter, solid only in its core, so the
    // units standing in it read as clearly as anywhere (the director's note: dramatic, never over the units)
    p.tint(HM.LIGHT, (X, Y) => { const d = Math.abs(X - cx); return Y < cy + Q(6) && (d < Q(3) || (d < Q(7) && (X + Y) % 2 === 0)); }, Math.floor(cx - Q(8)), 0, Math.ceil(cx + Q(8)), Math.ceil(cy + Q(6)));
    for (let k = 0; k < 16; k++) p.set(cx - Q(6) + h2(k, 77) % Q(12), h2(77, k) % Math.max(1, cy - Q(10)), 'W');

    K.vignette(p, Q(26));
    return p;
  }

  // ---------------------------------------------------------------- in battle: the Star's light on the floor
  let cv = null;
  const MOTES = Array.from({ length: 70 }, (_, k) => [h2(k, 41) / 997, h2(41, k) / 997, 0.4 + (h2(k, 5) % 60) / 100]);
  function draw(c, now = 0, B = null) {
    if (!cv) { cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint().draw(cv.getContext('2d')); }
    c.drawImage(cv, 0, 0);
    const st = B && B.star; if (!st) return;
    // the band this turn (engine.js starBand: an x range of tiles), as a column of light down the shaft onto the floor:
    // brightest in its middle, soft at its edges; motes turning slowly in it. The battle's own wash and next-turn edge
    // are drawn over this (tactics.js); this is the light itself, under the units
    const L = Math.max(2, B.R.turnLimit), t = Math.min(B.turn, L), mid = Math.round(st.from + ((st.to - st.from) * (t - 1)) / (L - 1)), hw = ((st.width || 3) >> 1) + 0.5;
    const X0 = (mid - hw) * T, X1 = (mid + hw + 1) * T;
    c.save();
    for (let X = Math.max(0, X0 - T); X < Math.min(W, X1 + T); X += 2) {
      const e = X < X0 ? (X - (X0 - T)) / T : X > X1 ? 1 - (X - X1) / T : 1, a = 0.07 + 0.09 * e * (0.85 + 0.15 * Math.sin(now / 700 + X / 30));
      c.globalAlpha = Math.max(0, a); c.fillStyle = HM.P.w; c.fillRect(X, 0, 2, H);
    }
    c.globalAlpha = 0.5; c.fillStyle = HM.P.U; c.fillRect(Math.round((X0 + X1) / 2) - 1, 0, 2, H); // its core
    c.globalAlpha = 0.8; c.fillStyle = HM.P.w;
    for (const [fx, fy, sp] of MOTES) { const X = X0 + fx * (X1 - X0) + Math.sin(now / 1300 + fy * 9) * 4, Y = ((fy * H + now * 0.012 * sp) % H); c.fillRect(Math.round(X), Math.round(Y), 1, 1); }
    c.restore();
  }
  return { T, W, H, draw, front: () => {}, ambience: { wind: 0 }, focus: [0, SEAT[1] * T - 112] };
}
