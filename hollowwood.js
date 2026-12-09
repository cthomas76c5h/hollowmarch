// The forty-seventh village, painted: the Hollowwood, Act II's first region (docs/ACT_II_PLAN.md).
// A clearing of turf-roofed round houses in an old wood that is on no map. The brook runs down the west of it, with
// the elders' long-house beyond; the road comes in from the east through the trees. The Ashen Hand fire the wood behind
// themselves (engine.js burn): what burns and what is ash is drawn each frame from the battle's own ground.
// The rules grid is 20×11 tiles and fills the screen, set 2px down like the camp's.
import { ROWS, WAY_ROWS } from './rules/hwmap.js';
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
  const p = new Pix(320, 180);
  // ---------------------------------------------------------------- the clearing: moss and long grass, darker under the trees
  p.rect(0, 0, 320, 180, 'G');
  const wood = field((c) => c === 'f');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = wood(x, y); if (f > 0.35) p.set(x, y, f > 0.7 ? 'h' : 'g'); }
  for (const [x, y, rx, ry] of [[100, 50, 24, 8], [90, 120, 20, 7], [140, 150, 16, 6], [60, 30, 14, 5]]) p.ellipse(x, y, rx, ry, 'H');

  // ---------------------------------------------------------------- the brook, down the west of the clearing
  const wet = field((c) => c === '~' || c === 's' || c === '=');
  for (let y = 0; y < 180; y++) for (let x = px(1); x < px(4); x++) {
    const f = wet(x, y);
    if (f > 0.55) p.set(x, y, at(2, Math.max(0, Math.min(10, ((y - OY) / T) | 0))) === 's' ? 'U' : f > 0.8 ? 't' : 'T');
    else if (f > 0.45) p.set(x, y, 'v');
  }
  for (const [x, y, l] of [[px(2) + 3, 20, 4], [px(2) + 5, 70, 3], [px(2) + 2, 124, 5], [px(2) + 4, 166, 3]]) p.hline(x, x + l, y, 'L');

  // ---------------------------------------------------------------- the paths: trodden earth between the houses, and the road east
  const lane = (pts, w) => {
    for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s = 0; s <= n; s++) p.ellipse(Math.round(ax + ((bx - ax) * s) / n), Math.round(ay + ((by - ay) * s) / n), w, Math.max(1, w - 2), 'v');
      for (let s = 0; s <= n; s += 4) p.set(Math.round(ax + ((bx - ax) * s) / n) + 1, Math.round(ay + ((by - ay) * s) / n), 'V');
    }
  };
  lane([[px(3), py(5) + 8], [px(8), py(5) + 7], [px(12), py(5) + 9], [px(16), py(5) + 7], [330, py(5) + 8]], 4);
  lane([[px(3), py(2) + 8], [px(7), py(2) + 7], [px(10) + 8, py(2) + 9]], 3);
  lane([[px(3), py(8) + 8], [px(5) + 8, py(8) + 8]], 3);
  lane([[px(8) + 8, py(4) + 2], [px(8) + 8, py(5) + 6]], 2);

  const shadow = (pts) => { const q = new Pix(320, 180); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); };
  // footbridges over the brook
  for (const fy of [2, 8]) { const X0 = px(2) - 2, Y = py(fy); shadow([[X0, Y + 13], [X0 + 20, Y + 13], [X0 + 22, Y + 16], [X0 + 2, Y + 16]]);
    for (let x = X0; x < X0 + 20; x++) p.vline(x, Y + 4, Y + 12, (x >> 2) % 2 ? 'R' : 'S'); p.hline(X0, X0 + 19, Y + 3, 's'); p.hline(X0, X0 + 19, Y + 13, 'k'); }

  // ---------------------------------------------------------------- the elders' long-house: living wood, a turf roof, a door of woven withies
  { const X = px(0), Y = py(5) + 14;
    shadow([[X + 14, Y - 22], [X + 24, Y - 14], [X + 22, Y + 2], [X, Y + 2]]);
    p.rect(X, Y - 14, 16, 14, 'r'); for (let x = X + 1; x < X + 16; x += 3) p.vline(x, Y - 14, Y - 1, 's');
    p.ellipse(X + 8, Y - 16, 11, 6, 'g'); p.ellipse(X + 7, Y - 17, 9, 4, 'G'); p.ellipse(X + 5, Y - 19, 4, 2, 'H');
    p.rect(X + 6, Y - 8, 5, 8, 'k'); p.rect(X + 7, Y - 7, 3, 6, 'R'); p.set(X + 9, Y - 4, 'Y'); }

  // ---------------------------------------------------------------- the round houses: wattle walls, turf roofs, a smoke-hole
  const house = (x, y, counting) => {
    const X = px(x) + 8, Y = py(y) + 13;
    shadow([[X + 6, Y - 14], [X + 14, Y - 6], [X + 12, Y + 2], [X - 6, Y + 2]]);
    p.ellipse(X, Y - 3, 7, 5, 'r'); p.ellipse(X, Y - 4, 6, 4, 'R'); for (let k = -5; k <= 5; k += 2) p.vline(X + k, Y - 6, Y, 's');
    p.ellipse(X, Y - 9, 8, 5, counting ? 'h' : 'g'); p.ellipse(X - 1, Y - 10, 6, 3, counting ? 'g' : 'G'); p.set(X, Y - 13, 'k'); p.set(X + 1, Y - 13, 'k');
    p.rect(X - 2, Y - 4, 3, 4, 'k');
    if (counting) for (let k = 0; k < 5; k++) { p.vline(X + 4 + k, Y - 6, Y - 1 + (k % 2), ['v', 'x', 'V', 'L', 'R'][k]); p.set(X + 4 + k, Y - 3 - (k % 3), 'w'); } // cords of knots by the door
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'v') house(x, y, x === 12 && y === 1);

  // the shrine: a star cut over a low stone door
  { const X = px(4) + 3, Y = py(4) + 14; shadow([[X + 10, Y - 10], [X + 16, Y - 4], [X + 14, Y + 2], [X, Y + 2]]);
    p.rect(X, Y - 11, 10, 11, 'V'); p.rect(X + 7, Y - 11, 3, 11, 'v'); p.hline(X, X + 9, Y - 11, 'w'); p.rect(X + 3, Y - 6, 4, 6, 'k');
    p.set(X + 5, Y - 9, 'Y'); p.set(X + 4, Y - 9, 'y'); p.set(X + 6, Y - 9, 'y'); p.set(X + 5, Y - 10, 'y'); p.set(X + 5, Y - 8, 'y'); }

  // ---------------------------------------------------------------- the old wood: oaks and yews, two or three to a tile
  const tree = (X, Y, r, yew) => {
    shadow([[X, Y + r], [X + r * 2 + 2, Y + r - 2], [X + r * 2 + 4, Y + r + 2], [X + 2, Y + r + 3]]);
    p.rect(X, Y + r - 2, 2, 4, 's');
    if (yew) { p.ellipse(X + 1, Y, r - 1, r + 1, 'k'); p.ellipse(X, Y - 1, r - 2, r, 'h'); p.set(X - 1, Y - r + 1, 'g'); return; }
    p.ellipse(X + 1, Y + 1, r, r - 1, 'h'); p.ellipse(X, Y, r, r - 1, 'g'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'G'); p.set(X - 2, Y - 3, 'H');
  };
  const SPOTS = [[[4, 5, 6], [11, 9, 5], [5, 13, 4]], [[10, 4, 6], [4, 10, 5], [12, 13, 4]], [[7, 6, 7], [3, 13, 4], [13, 12, 4]]];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'f') SPOTS[(x * 3 + y) % 3].forEach(([dx, dy, r], k) => tree(px(x) + dx, py(y) + dy, r, (x + y + k) % 3 === 0));
  // the wood's last edge, past the field: the frame, not the play
  for (const [X, Y, r] of [[312, 2, 6], [300, 176, 6], [250, 178, 5], [8, 177, 5]]) tree(X, Y, r, true);

  // wildflowers in the clearing
  for (const [x, y, c] of [[80, 40, 'w'], [84, 44, 'a'], [120, 100, 'w'], [124, 104, 'S'], [100, 140, 'a'], [70, 150, 'w'], [140, 30, 'S']]) { p.set(x, y, c); p.set(x, y + 1, 'g'); p.set(x + 2, y + 1, c); }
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
  p.rect(0, 0, 320, 180, 'g');
  const wood = fieldOf((ch) => ch === 'f' || ch === 'h');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = wood(x, y); p.set(x, y, f > 0.7 ? 'h' : f > 0.35 ? 'g' : 'G'); }
  // the village's west edge, east: trodden, ash-dusted
  for (let y = py(3); y < py(8); y++) for (let x = px(17); x < 320; x++) if (h2(x, y) % 9 === 0) p.set(x, y, 'V');
  // the stream
  const wet = fieldOf((ch) => ch === '~' || ch === '=' || ch === 's');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = wet(x, y); if (f > 0.55) p.set(x, y, f > 0.8 ? 't' : 'T'); else if (f > 0.45) p.set(x, y, 'v'); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = wat(x, y), X = px(x), Y = py(y);
    if (ch === 's') { p.rect(X + 2, Y + 3, 12, 10, 'U'); for (let k = 0; k < 4; k++) p.set(X + 3 + k * 3, Y + 6 + (k % 2) * 3, 'V'); }
    if (ch === '=') { for (let k = 0; k < 16; k++) p.vline(X + k, Y + 5, Y + 10, k % 4 ? 'R' : 'S'); p.hline(X, X + 15, Y + 4, 's'); p.hline(X, X + 15, Y + 11, 'k'); } // a fallen oak, adzed flat
    if (ch === '.' && x === 0) for (let k = 0; k < T; k += 3) p.set(X + 4 + (k % 7), Y + k, 'V'); // the steadings path
  }
  const tree = (X, Y, r, yew) => {
    p.rect(X, Y + r - 2, 2, 4, 's');
    if (yew) { p.ellipse(X + 1, Y, r - 1, r + 1, 'k'); p.ellipse(X, Y - 1, r - 2, r, 'h'); p.set(X - 1, Y - r + 1, 'g'); return; }
    p.ellipse(X + 1, Y + 1, r, r - 1, 'h'); p.ellipse(X, Y, r, r - 1, 'g'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'G'); p.set(X - 2, Y - 3, 'H');
  };
  const SPOTS = [[[4, 5, 6], [11, 9, 5], [5, 13, 4]], [[10, 4, 6], [4, 10, 5], [12, 13, 4]], [[7, 6, 7], [3, 13, 4], [13, 12, 4]]];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = wat(x, y);
    if (ch === 'f') SPOTS[(x * 5 + y) % 3].forEach(([dx, dy, r], k) => tree(px(x) + dx, py(y) + dy, r, (x + y + k) % 2 === 0)); // more yew than the village's wood
    if (ch === 'h') { p.ellipse(px(x) + 8, py(y) + 10, 8, 5, 'H'); p.ellipse(px(x) + 7, py(y) + 9, 5, 3, 'G'); tree(px(x) + 10, py(y) + 4, 4, true); }
  }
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
      q.rect(X, Y + 3, 16, 10, 'G'); for (let k = 0; k < 16; k++) { q.set(X + k, Y + 6 + ((k >> 2) % 2), 'v'); q.set(X + k, Y + 8 + ((k >> 1) % 2), 'V'); if (h2(X + k, Y) % 5 === 0) q.set(X + k, Y + 4, 'g'); }
      q.ellipse(X + 3, Y + 1, 4, 2, 'h'); q.ellipse(X + 12, Y + 14, 4, 2, 'h'); // the leaves close over it
      continue;
    }
    if (ch === 's') { // the fire-ditch, flooded: a line of water under the trees (the brook's own ford is in the picture)
      if (rows[y][x] === 'f') { q.rect(X + 2, Y + 1, 12, 14, 'T'); q.rect(X + 4, Y + 1, 8, 14, 't'); if ((f + y) % 6 < 3) q.hline(X + 5, X + 8, Y + 4 + (y % 3) * 3, 'L'); }
      continue;
    }
    if (ch === 'a') { // ash: black ground, grey drift, a stump
      for (let j = 0; j < T; j++) for (let k = 0; k < T; k++) q.set(X + k, Y + j, h2(X + k, Y + j) % 7 === 0 ? 'L' : h2(X + k, Y + j) % 3 ? 'k' : 'I');
      if (rows[y][x] === 'f') { q.rect(X + 6, Y + 6, 3, 6, 'K'); q.set(X + 7, Y + 5, 'I'); if (((f >> 3) + x) % 5 === 0) q.set(X + 7, Y + 4, 'D'); }
      continue;
    }
    // burning: a bed of embers, flames that move, smoke going up
    for (let j = 2; j < T; j++) for (let k = 1; k < T - 1; k++) if (h2(X + k, Y + j) % 4) q.set(X + k, Y + j, h2(X + k + f, Y + j) % 5 ? 'D' : 'k');
    for (let n = 0; n < 4; n++) {
      const fx = X + 2 + ((n * 4 + h2(x, n)) % 12), hgt = 6 + ((f + n * 3 + x) % 5), sway = ((f + n) % 3) - 1;
      q.vline(fx, Y + 15 - hgt, Y + 14, 'E'); q.vline(fx + 1, Y + 14 - hgt + 2, Y + 14, 'E');
      q.vline(fx + sway, Y + 12 - hgt, Y + 15 - hgt, 'F'); q.set(fx, Y + 14 - (hgt >> 1), 'F');
    }
    for (let n = 0; n < 3; n++) { const sy = Y - ((f * 2 + n * 9 + x * 5) % 22), sx = X + 6 + n * 2 + Math.round(Math.sin((f + n * 7) / 4) * 2); if (sy > -2) q.set(sx, sy, n % 2 ? 'I' : 'L'); }
  }
  q.draw(c, 0, 0);
}
