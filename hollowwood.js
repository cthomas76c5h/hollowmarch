// The forty-seventh village, painted: the Hollowwood, Act II's first region (docs/ACT_II_PLAN.md).
// A clearing of turf-roofed round houses in an old wood that is on no map. The brook runs down the west of it, with
// the elders' long-house beyond; the road comes in from the east through the trees. The Ashen Hand fire the wood behind
// themselves (engine.js burn): what burns and what is ash is drawn each frame from the battle's own ground.
// The rules grid is 20×11 tiles and fills the screen, set 2px down like the camp's.
import { ROWS, WAY_ROWS } from './rules/hwmap.js';
import * as K from './paintkit.js';
const HM = window.HM;
const { Pix, SHADE } = HM;

export const OX = 0, OY = 2;
const T = 16;
export { DEPLOY, KEEP, FIRE_LINE, DITCH, SLUICE, WAY_ROWS, WAY_DEPLOY, WAY_KEEP } from './rules/hwmap.js';
export const rows = ROWS;
export const W = 20, H = 11;
const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : rows[y][x]);
const px = (x) => OX + x * T, py = (y) => OY + y * T;
const ss = (u) => u * u * (3 - 2 * u);
const h2 = (a, b) => (((a * 73856093) ^ (b * 19349663)) >>> 0) % 997;

/** a smooth 0..1 field over the tiles that match test */
function field(test) {
  const g = (x, y) => (test(at(Math.max(0, Math.min(W - 1, x)), Math.max(0, Math.min(H - 1, y)))) ? 1 : 0);
  return (X, Y) => {
    const fx = (X - OX + Math.sin(Y / 6) * 3) / T - 0.5, fy = (Y - OY) / T - 0.5;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), w = ss(fy - y0);
    const a = g(x0, y0), b = g(x0 + 1, y0), c = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1);
    return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
  };
}

function paint() {
  // The storybook night (docs/DIRECTION.md): a village hidden in an old wood, under a moon nobody here has ever been
  // counted by. Cool lilac light from the upper right; violet shade; the only warm things are the doors and lanterns.
  const p = new Pix(320, 180);
  const wood = field((c) => c === 'f'), wet = field((c) => c === '~' || c === 's' || c === '=');
  // ---------------------------------------------------------------- turf and heather, darker where the wood leans over
  K.ground(p, (X, Y) => Math.max(0, wood(X, Y) - 0.15) * 1.2, { heather: 0.62, seed: 3 });

  // ---------------------------------------------------------------- the paths: trodden earth, moon-pale, pebbled
  const lane = (pts, w) => {
    for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s2 = 0; s2 <= n; s2++) {
        const cx = Math.round(ax + ((bx - ax) * s2) / n), cy = Math.round(ay + ((by - ay) * s2) / n);
        for (let j = -w; j <= w; j++) for (let i = -w - 1; i <= w + 1; i++) {
          const d = Math.hypot(i / (w + 1), j / w); if (d > 1) continue;
          const X = cx + i, Y = cy + j; if (d > 0.8 && !K.dither(X, Y, 0.5)) continue;
          p.set(X, Y, K.ramp(X, Y, 0.45 + (K.vnoise(X, Y, 4) - 0.5) * 0.5 + (j < 0 ? 0.1 : -0.05), ['x', 'l', 'v', 'L', 'V']));
        }
      }
    }
  };
  lane([[px(3), py(5) + 8], [px(8), py(5) + 7], [px(12), py(5) + 9], [px(16), py(5) + 7], [330, py(5) + 8]], 4);
  lane([[px(3), py(2) + 8], [px(7), py(2) + 7], [px(10) + 8, py(2) + 9]], 3);
  lane([[px(3), py(8) + 8], [px(5) + 8, py(8) + 8]], 3);
  lane([[px(8) + 8, py(4) + 2], [px(8) + 8, py(5) + 6]], 2);
  for (let k = 0; k < 90; k++) { const X = h2(k, 7) % 320, Y = h2(7, k) % 180, c = p.get(X, Y); if (c === 'v' || c === 'L') p.set(X, Y, k % 3 ? 'x' : 'V'); } // pebbles

  // ---------------------------------------------------------------- the brook: dark and slow, the moon lying in it
  for (let y = 0; y < 180; y++) for (let x = px(1); x < px(4); x++) {
    const f = wet(x, y), ford = at(2, Math.max(0, Math.min(10, ((y - OY) / T) | 0))) === 's';
    if (f > 0.55) p.set(x, y, ford ? K.ramp(x, y, 0.55 + (K.vnoise(x, y, 3) - 0.5) * 0.4, ['u', 't', 'T', 'U']) : K.ramp(x, y, 0.25 + (f - 0.55) * 0.3 + (K.vnoise(x, y, 6) - 0.5) * 0.3, ['K', 'k', 'u', 't']));
    else if (f > 0.45) p.set(x, y, K.dither(x, y, 0.5) ? 'i' : 'l'); // wet stones at the edge
  }
  K.moonOnWater(p, px(2) + 8, py(6) + 8, (x, y) => wet(x, y) > 0.7 && at(2, Math.max(0, Math.min(10, ((y - OY) / T) | 0))) !== 's');
  for (const [x, y] of [[px(1) + 12, 40], [px(3) + 3, 92], [px(1) + 13, 140], [px(3) + 2, 30]]) { p.ellipse(x, y, 2, 1, 'l'); p.set(x - 1, y - 1, 'L'); p.set(x + 1, y + 1, 'g'); } // stones, mossed

  const shadow = (pts) => { const q = new Pix(320, 180); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); };
  // footbridges: old planks, silver with age
  for (const fy of [2, 8]) { const X0 = px(2) - 2, Y = py(fy); shadow([[X0, Y + 13], [X0 + 20, Y + 13], [X0 + 22, Y + 16], [X0 + 2, Y + 16]]);
    for (let x = X0; x < X0 + 20; x++) p.vline(x, Y + 4, Y + 12, (x >> 2) % 2 ? 'l' : 'L'); p.hline(X0, X0 + 19, Y + 3, 'm'); p.hline(X0, X0 + 19, Y + 13, 'k');
    for (let x = X0 + 2; x < X0 + 20; x += 4) p.set(x, Y + 8, 'I'); }

  // ---------------------------------------------------------------- the round houses: turf roofs, a lit door, a pool of warm light
  const house = (x, y, counting) => {
    const X = px(x) + 8, Y = py(y) + 13;
    K.warmPool(p, X - 1, Y + 2, 11, 0.85);
    shadow([[X + 6, Y - 14], [X + 14, Y - 6], [X + 12, Y + 2], [X - 6, Y + 2]]);
    for (let j = -5; j <= 0; j++) for (let i = -7; i <= 7; i++) if ((i * i) / 49 + ((j + 3) * (j + 3)) / 12 <= 1) p.set(X + i, Y + j, ((i + 9) >> 1) % 2 ? 'r' : (i > 2 ? 'R' : 's')); // wattle
    for (let j = -15; j <= -3; j++) for (let i = -10; i <= 10; i++) { // the turf roof: a dark eave, then thatch-and-turf lit from the upper right
      const d = (i * i) / 100 + ((j + 9) * (j + 9)) / 36; if (d > 1) continue;
      if (d > 0.82) { p.set(X + i, Y + j, j > -9 ? 'K' : 'k'); continue; }
      const l = (i * 0.5 - (j + 9) * 0.9) / 8, straw = (i + j * 2) % 4 === 0;
      p.set(X + i, Y + j, straw ? (l > 0.1 ? 'V' : 'v') : K.ramp(X + i, Y + j, 0.5 + l * 0.4, counting ? ['u', 't', 'T', 'U'] : ['x', 'v', 'G', 'H']));
    }
    if (!counting) { K.flowers(p, X + 4, Y - 11, 0); K.flowers(p, X - 3, Y - 8, 1); }
    p.set(X, Y - 14, 'I'); p.set(X + 1, Y - 15, 'L'); p.set(X, Y - 16, 'l'); // a thread of smoke from the smoke-hole
    p.rect(X - 2, Y - 4, 3, 4, 'E'); p.rect(X - 1, Y - 3, 1, 3, 'F'); p.set(X - 2, Y - 4, 'r'); // the door, firelit from within
    if (counting) for (let k = 0; k < 5; k++) { p.vline(X + 4 + k, Y - 6, Y - 1 + (k % 2), ['v', 'x', 'V', 'L', 'R'][k]); p.set(X + 4 + k, Y - 3 - (k % 3), 'w'); } // cords of knots
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'v') house(x, y, x === 12 && y === 1);

  // ---------------------------------------------------------------- the shrine: a sun-disc stone, older than the village; a fallen drum beside it
  { const X = px(4) + 8, Y = py(4) + 8; K.shadowBlob(p, X, Y + 3, 7, 4); K.sunStone(p, X, Y, 6); p.set(X, Y + 7, 'F'); K.warmPool(p, X, Y + 8, 6, 0.5); // a candle at its foot
    K.columnDrum(p, px(3) + 1, py(3) + 9, 8); }

  // ---------------------------------------------------------------- the old wood: oaks, a few yews; wisteria where it comes down to the village
  const trees = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'f') {
    const k = (x * 7 + y * 13) % 5;
    trees.push([px(x) + 8 + ((h2(x, y) % 5) - 2), py(y) + 7 + ((h2(y, x) % 5) - 2), k === 0 ? 'yew' : 'oak', x, y]);
  }
  trees.sort((a, b) => a[1] - b[1]);
  for (const [X, Y, kind, x, y] of trees) {
    if (kind === 'yew') { K.yew(p, X, Y, 6, x + y); continue; }
    const edge = at(x - 1, y) !== 'f' || at(x, y + 1) !== 'f' || at(x, y - 1) !== 'f'; // where the wood meets the clearing
    K.oak(p, X, Y, 1.25, { wist: edge && h2(x, y) % 3 === 0, seed: x * 31 + y, cool: x > 15 });
  }
  // mushrooms and star-flowers where the wood comes down to the turf
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (at(x, y) !== '.' && at(x, y) !== '-') continue;
    const X = px(x), Y = py(y), n = h2(x * 3, y * 5);
    if ((at(x + 1, y) === 'f' || at(x, y - 1) === 'f') && n % 3 === 0) K.flowers(p, X + 11, Y + 12, 2);
    if (n % 4 === 1) K.flowers(p, X + 3 + (n % 9), Y + 4 + (n % 7), 0);
    if (n % 5 === 2) K.flowers(p, X + 9, Y + 11, 1);
  }

  // ---------------------------------------------------------------- the elders' long-house: a hollow oak with a door in it, hung with wisteria
  { const X = px(0) + 8, Y = py(5) + 12;
    K.warmPool(p, X + 6, Y + 3, 16, 1);
    for (let j = -22; j <= 1; j++) for (let i = -9; i <= 10; i++) { // the trunk: wide, buttressed, twisted
      const wdt = 8 + Math.round(Math.sin(j / 4) * 1.5) + (j > -3 ? 2 : 0); if (Math.abs(i - 1) > wdt) continue;
      const ridge = (i + Math.round(Math.sin(j * 0.45 + i * 0.3) * 2)) & 3, lit = i > 3;
      p.set(X + i, Y + j, ridge === 0 ? 'k' : ridge === 1 ? (lit ? 'L' : 'I') : lit ? 'm' : 'l');
    }
    for (let j = -11; j <= 0; j++) for (let i = -2; i <= 4; i++) if ((i - 1) * (i - 1) / 9 + (j + 5) * (j + 5) / 38 <= 1) p.set(X + i, Y + j, j > -3 ? 'E' : 'F'); // the doorway, alight
    for (let j = -10; j <= 0; j++) { p.set(X - 2, Y + j, 'r'); p.set(X - 1, Y + j, j % 3 ? 'R' : 'r'); } // the door, standing open
    for (const [dx, dy, r] of [[-4, -26, 7], [6, -28, 8], [12, -22, 6], [-8, -20, 5]]) K.leafClump(p, X + dx, Y + dy, r, { seed: dx });
    for (const [dx, dy] of [[-7, -20], [3, -21], [11, -17], [-2, -23]]) K.wisteria(p, X + dx, Y + dy, 3, 9, dx);
    for (const [dx, dy] of [[-9, 0], [11, -1]]) K.flowers(p, X + dx, Y + dy, 2); }

  // lanterns on the way in from the road, and at the footbridges
  K.lantern(p, px(13) + 4, py(4) + 10); K.lantern(p, px(8) + 2, py(5) + 2); K.lantern(p, px(3) + 12, py(1) + 9); K.lantern(p, px(3) + 12, py(7) + 9);

  // fireflies are drawn live (fields.js ambience); the edges sink into the night
  K.vignette(p, 26);
  return p;
}

let PIC = null, CACHE = null;
/** the village as painted, before any fire (the hub walks it: hollowfolk.js) */
export const picture = () => (PIC = PIC || paint());
const canvasOf = (p) => { const cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; p.draw(cv.getContext('2d')); return cv; };
/** the village, and whatever of it is burning or burned (from the battle's ground, B.M.t) */
export function drawHollowwood(c, now, B) {
  if (!CACHE) CACHE = canvasOf(picture());
  c.drawImage(CACHE, 0, 0);
  overlay(c, now, B, rows);
}

// ---------------------------------------------------------------- the way under the leaves: the old wood west of the village
// Holly and yew, close-set; a stream across it with an old bridge and a ford; glades. Rook's ways are drawn as wood until
// they open (the battle's ground says '-'), then as a deer-path under the leaves.
function paintWay() {
  const p = new Pix(320, 180), R0 = WAY_ROWS, wat = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : R0[y][x]);
  const fieldOf = (test) => { const g = (x, y) => (test(wat(Math.max(0, Math.min(W - 1, x)), Math.max(0, Math.min(H - 1, y)))) ? 1 : 0);
    return (X, Y) => { const fx = (X - OX + Math.sin(Y / 6) * 3) / T - 0.5, fy = (Y - OY) / T - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), v = ss(fy - y0);
      const a = g(x0, y0), b = g(x0 + 1, y0), cc = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1); return a + (b - a) * u + (cc - a) * v + (a - b - cc + d) * u * v; }; };
  const wood = fieldOf((ch) => ch === 'f' || ch === 'h');
  K.ground(p, (X, Y) => wood(X, Y) * 1.1, { heather: 0.6, seed: 9 });
  // the village's west edge, east: trodden, ash-dusted
  for (let y = py(3); y < py(8); y++) for (let x = px(17); x < 320; x++) if (h2(x, y) % 9 === 0) p.set(x, y, 'V');
  // the stream
  const wet = fieldOf((ch) => ch === '~' || ch === '=' || ch === 's');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = wet(x, y); if (f > 0.55) p.set(x, y, K.ramp(x, y, 0.25 + (f - 0.55) * 0.4 + (K.vnoise(x, y, 6) - 0.5) * 0.3, ['K', 'k', 'u', 't'])); else if (f > 0.45) p.set(x, y, K.dither(x, y, 0.5) ? 'i' : 'l'); }
  K.moonOnWater(p, px(8) + 8, py(6) + 4, (x, y) => wet(x, y) > 0.7);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = wat(x, y), X = px(x), Y = py(y);
    if (ch === 's') { for (let j = 1; j < 15; j++) for (let k = 1; k < 15; k++) p.set(X + k, Y + j, K.ramp(X + k, Y + j, 0.45 + (K.vnoise(X + k, Y + j, 3) - 0.5) * 0.4, ['u', 't', 'T'])); // shallows, and stepping stones
      for (const [sx, sy] of [[4, 4], [9, 7], [5, 11], [11, 12]]) { p.ellipse(X + sx, Y + sy, 2, 1, 'l'); p.set(X + sx, Y + sy - 1, 'L'); } }
    if (ch === '=') { for (let k = 0; k < 16; k++) p.vline(X + k, Y + 5, Y + 10, k % 4 ? 'R' : 'S'); p.hline(X, X + 15, Y + 4, 's'); p.hline(X, X + 15, Y + 11, 'k'); } // a fallen oak, adzed flat
    if (ch === '.' && x === 0) for (let k = 0; k < T; k += 3) p.set(X + 4 + (k % 7), Y + k, 'V'); // the steadings path
  }
  // the old wood: more yew than the village's, close and dark, an oak with wisteria where a glade opens
  const trees = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const ch = wat(x, y); if (ch === 'f' || ch === 'h') trees.push([px(x) + 8 + ((h2(x, y) % 5) - 2), py(y) + 7 + ((h2(y, x) % 5) - 2), ch, x, y]); }
  trees.sort((a, b) => a[1] - b[1]);
  for (const [X, Y, ch, x, y] of trees) {
    if (ch === 'h') { K.shadowBlob(p, X, Y + 4, 8, 4); p.ellipse(X, Y + 4, 7, 4, 'g'); p.ellipse(X + 1, Y + 3, 4, 2, 'G'); K.sunStone(p, X - 2, Y + 2, 3); continue; } // a knoll, and an old carved stone on it
    if ((x * 3 + y) % 3) K.yew(p, X, Y, 6, x * 7 + y);
    else K.oak(p, X, Y, 1.2, { wist: ['.', '~', '='].includes(wat(x - 1, y)) || ['.', '~'].includes(wat(x, y + 1)), seed: x * 31 + y, cool: true });
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (wat(x, y) === '.') { const n = h2(x * 3, y * 5); K.flowers(p, px(x) + 4 + (n % 8), py(y) + 5 + (n % 6), n % 2); if (n % 3 === 0) K.flowers(p, px(x) + 11, py(y) + 12, 2); }
  K.vignette(p, 26);
  return p;
}
let WAY_PIC = null;
export function drawHollowway(c, now, B) {
  if (!WAY_PIC) WAY_PIC = canvasOf(paintWay());
  c.drawImage(WAY_PIC, 0, 0);
  overlay(c, now, B, WAY_ROWS);
}

/** what the battle has done to the ground: Rook's ways opened, the ditch flooded, the fire and its ash */
function overlay(c, now, B, rows) {
  const t = B && B.M ? B.M.t : null, w = B && B.M ? B.M.w : W;
  const q = new Pix(320, 180), f = Math.floor(now / 110);
  if (t) for (let i = 0; i < t.length; i++) {
    const ch = t[i]; if (ch !== 'b' && ch !== 'a' && ch !== 's' && ch !== '-') continue;
    const x = i % w, y = (i / w) | 0, X = px(x), Y = py(y);
    if (ch === '-') { // a way opened under the trees: the canopy stays, the ground under it is trodden
      if (rows[y][x] !== 'f') continue;
      for (let j = 2; j < 14; j++) for (let k = 0; k < 16; k++) { // a deer-path: trodden earth, moon-pale in the middle, ragged at the edges
        const e = Math.abs(j - 8) + (K.vnoise(X + k, Y + j, 3) - 0.5) * 4; if (e > 5) continue;
        q.set(X + k, Y + j, e > 4 ? 'k' : K.ramp(X + k, Y + j, 0.55 - e * 0.08 + (K.vnoise(X + k, Y + j, 2.5) - 0.5) * 0.3, ['I', 'x', 'l', 'v', 'L']));
      }
      if (h2(x, y) % 2) K.flowers(q, X + 4 + (h2(y, x) % 8), Y + 4, 0); // a star-flower by the path
      continue;
    }
    if (ch === 's') { // the fire-ditch, flooded: a line of water under the trees (the brook's own ford is in the picture)
      if (rows[y][x] === 'f') { q.rect(X + 2, Y + 1, 12, 14, 'T'); q.rect(X + 4, Y + 1, 8, 14, 't'); if ((f + y) % 6 < 3) q.hline(X + 5, X + 8, Y + 4 + (y % 3) * 3, 'L'); }
      continue;
    }
    if (ch === 'a') { // ash: black ground, grey drift, a stump
      for (let j = 0; j < T; j++) for (let k = 0; k < T; k++) q.set(X + k, Y + j, K.ramp(X + k, Y + j, 0.35 + (K.vnoise(X + k, Y + j, 4) - 0.5) * 0.5, ['K', 'k', 'I', 'i']));
      if (h2(X, Y) % 9 === 0) q.set(X + (h2(Y, X) % 14) + 1, Y + (h2(X, 5) % 14) + 1, 'D'); // an ember still alive in it
      if (rows[y][x] === 'f' && h2(x, y) % 3 === 0) { const sx = X + 3 + (h2(y, x) % 9), sy = Y + 4 + (h2(x, 9) % 6); q.rect(sx, sy, 2, 4, 'K'); q.set(sx, sy - 1, 'I'); q.set(sx + 2, sy + 3, 'k'); } // a stump
      continue;
    }
    // burning: an ember bed that spills past the tile's edge, tongues of flame that taper and move, sparks going up
    for (let j = -2; j < T + 2; j++) for (let k = -2; k < T + 2; k++) {
      const e = K.vnoise(X + k, Y + j, 3, f >> 2) - (Math.max(0, -j, j - T + 1, -k, k - T + 1) * 0.18);
      if (e > 0.62) q.set(X + k, Y + j, 'E'); else if (e > 0.48) q.set(X + k, Y + j, 'D'); else if (e > 0.4 && K.dither(X + k, Y + j, 0.5)) q.set(X + k, Y + j, 's');
    }
    for (let n = 0; n < 3; n++) {
      const fx = X + 3 + ((n * 5 + h2(x, n)) % 10), hgt = 7 + ((f + n * 3 + x) % 6), sway = Math.sin((f + n * 5 + x) / 2) * 1.5;
      for (let j = 0; j < hgt; j++) {
        const t = j / hgt, w = Math.max(0, Math.round((1 - t) * 2.2)), cx = Math.round(fx + sway * t);
        for (let i = -w; i <= w; i++) q.set(cx + i, Y + 13 - j, t > 0.75 ? 'F' : Math.abs(i) < w ? (t > 0.4 ? 'F' : 'E') : 'D');
      }
      q.set(Math.round(fx + sway), Y + 12 - hgt, 'w');
    }
    for (let n = 0; n < 3; n++) { const sy = Y - ((f * 2 + n * 9 + x * 5) % 22), sx = X + 6 + n * 2 + Math.round(Math.sin((f + n * 7) / 4) * 2); if (sy > -2) q.set(sx, sy, n % 2 ? 'E' : 'L'); }
  }
  q.draw(c, 0, 0);
}
