// The insides of the march's hidden places (explore.js finds them; interior.js walks them).
//   the city with no name: a Well-City in a valley behind the mountain, roofless and whole. Its bronze lamplighter
//     still lights every lamp in the city, and wants the one dark lamp lit. A puzzle dungeon (DIRECTION.md, the tenth
//     pass): the iron wheel moves the city's water between the street of doors and the east channel, the lamp-glass is
//     carried, the lamp-house holds the Lamplighter's Lantern, and under it the wick-room has its keepers.
//   the court under the leaves: the Hollow Folk's hall of living wood, under the hollow oak. It opens only to people
//     the Hollow Folk owe.
// Each room is a grid of letters (what blocks, what is what), a painter for that grid, the things to look at and the
// people to talk to. Lines take ctx: { s, w, fate, found, flags, save }. Proposed canon: see docs/STORY.md.
import { reveal } from './explore.js';
import { note, stow, nameOf } from './progress.js';
import { DEEP } from './deep.js';

const HM = window.HM;
const T = 16;
const h2 = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 997;

// ---------------------------------------------------------------- small sprites of their own (24×24 stays for the cast)
const LAMPLIGHTER = HM.check('lamplighter', [
  '.......KKK......',
  '......KNUNK.....',
  '.....KNUUNnK....',
  '.....KNFNFnK....',
  '.....KNNNnnK....',
  '......KnnnK.....',
  '.....KNNNNnK....',
  '....KNUNNNnnK...',
  '....KNUNNNnnKK..',
  '....KnNNNNnnKNK.',
  '....KnNUNNnnK...',
  '.....KnNNnnK....',
  '.....KNNNnnK....',
  '.....KNnKNnK....',
  '.....KnnKnnK....',
  '....KKnnKnnKK...',
  '....KKKK.KKKK...',
]);
const CHILD = HM.check('child', [
  '....KKKK....',
  '...KQQQQK.N.',
  '..KQQPPPQKN.',
  '..KQPKPKPK..',
  '...KPPPPK...',
  '....KqqK....',
  '...KgGGgK...',
  '..KgGGGGgK..',
  '..KPgGGgPK..',
  '...KgGGgK...',
  '...KhhhhK...',
  '....KrKrK...',
  '....KrKrK...',
  '....KK.KK...',
]);
/** a person of the Hollow Folk: the march's militia cut, in reed and moss */
function folk(cls, map) {
  return (c, X, Y, now, n) => {
    const t = (HM.troops && HM.troops.militia && HM.troops.militia[cls]) || null; if (!t) return;
    const f = Math.floor(now / 520 + (n.x % 2)) % t.length;
    c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2);
    HM.blit(c, t[f], X - 4, Y - 8, { flip: n.flip, map });
  };
}
const REED = { r: 'h', R: 'g', s: 'k', G: 'Y', A: 'a', x: 'y' }; // the reed-cutter's robe, green, with a gold thread
const FIDDLE = { r: 'n', R: 'N', s: 'u' };
function drawLamplighter(c, X, Y, now, n) {
  const p = new HM.Pix(24, 30), bob = n.from ? ((now / 120) | 0) % 2 : 0;
  p.stamp(LAMPLIGHTER, 4, 10 + bob, { flip: n.flip });
  const px = n.flip ? 5 : 18; // the pole, and the little flame it carries
  p.vline(px, 1 + bob, 26 + bob, 'x'); p.set(px, 0 + bob, ((now / 140) | 0) % 3 ? 'F' : 'E'); p.set(px, 1 + bob, 'E');
  c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 3, Y + 13, 11, 2);
  p.draw(c, X - 4, Y - 13);
}

/** the garden's keeper: the lamplighter's make, with a trowel instead of a pole */
function drawGardener(c, X, Y, now, n) {
  const p = new HM.Pix(24, 30);
  p.stamp(LAMPLIGHTER, 4, 10, { flip: n.flip });
  p.set(18, 19, 'x'); p.set(18, 20, 'x'); p.set(18, 21, 'v');
  c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 3, Y + 13, 11, 2);
  p.draw(c, X - 4, Y - 13);
}
const hasDaywheel = (c) => ((c.save && c.save.packs) || []).some((i) => i.id === 'daywheel');

// ---------------------------------------------------------------- painting helpers
function flags(p, X, Y, w, h, gold = true) { // gold-seamed flagstones
  for (let py = Y; py < Y + h; py++) for (let px = X; px < X + w; px++) {
    const rb = Math.floor(py / 6), off = (rb % 2) * 5, col = Math.floor((px + off) / 10);
    const vj = (px + off) % 10 === 0, hj = py % 6 === 0;
    let c = 'V';
    if (hj || vj) c = gold && vj && h2(col, rb) % 4 === 0 ? 'Y' : 'v';
    else if (h2(px, py) % 41 === 0) c = 'w'; else if (h2(px * 3, py) % 53 === 0) c = 'v';
    p.set(px, py, c);
  }
}
function grass(p, X, Y, w, h) {
  for (let py = Y; py < Y + h; py++) for (let px = X; px < X + w; px++) {
    const n = h2(px >> 1, py >> 1) % 23;
    p.set(px, py, n === 0 ? 'g' : n === 7 ? 'H' : h2(px, py) % 431 === 0 ? (h2(py, px) % 2 ? 'a' : 'w') : 'G');
  }
}
function peaks(p, I, tall = 20) { // the mountain round the valley, peak by peak, back to front
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) {
    if (I.cell(x, y) !== '#') continue;
    const X = x * T, Y = y * T; p.rect(X, Y, T, T, 'I');
  }
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) {
    if (I.cell(x, y) !== '#') continue;
    const open = (a, b) => I.cell(a, b) !== '#';
    const hgt = open(x, y - 1) ? 10 : tall + (h2(x, y) % 8), cx = x * T + 8 + (h2(y, x) % 7) - 3, by = y * T + 16, hw = 12 + (h2(x, y * 3) % 4);
    p.poly([[cx - hw, by], [cx, by - hgt], [cx, by]], 'L'); p.poly([[cx, by - hgt], [cx + hw, by], [cx, by]], 'l');
    p.line(cx, by - hgt, cx, by - 1, 'i');
    if (h2(x, y) % 3 === 0 && hgt > 14) { p.poly([[cx - 3, by - hgt + 5], [cx, by - hgt], [cx + 3, by - hgt + 5]], 'm'); p.set(cx, by - hgt + 1, 'w'); }
    if (open(x, y + 1)) p.hline(x * T, x * T + 15, by - 1, 'i');
  }
}
/** a low stone wall, roofless, seen from above and in front */
function walls(p, I, wall = 'H') {
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) {
    const c = I.cell(x, y); if (c !== wall && c !== 'X') continue;
    const X = x * T, Y = y * T, isW = (a, b) => [wall, 'X'].includes(I.cell(a, b));
    // the top of the wall, stone by stone
    for (let py = Y - 4; py < Y + 10; py++) for (let px = X; px < X + T; px++) {
      const rb = Math.floor((py + 40) / 5), off = (rb % 2) * 4, j = (py + 40) % 5 === 0 || (px + off) % 8 === 0;
      p.set(px, py, j ? 'v' : h2(px, py) % 29 === 0 ? 'w' : 'V');
    }
    if (!isW(x, y - 1)) p.hline(X, X + 15, Y - 4, 'w');
    if (!isW(x - 1, y)) p.vline(X, Y - 4, Y + 9, 'x');
    if (!isW(x + 1, y)) p.vline(X + 15, Y - 4, Y + 9, 'x');
    if (!isW(x, y + 1)) { p.rect(X, Y + 10, T, 6, 'v'); p.hline(X, X + 15, Y + 12, 'x'); p.hline(X, X + 15, Y + 15, 'x'); for (let i = 3; i < 16; i += 6) p.vline(X + i + (x % 2) * 2, Y + 10, Y + 12, 'x'); }
    if (h2(x, y) % 5 === 0) { p.set(X + 4, Y + 9, 'g'); p.set(X + 5, Y + 9, 'G'); p.set(X + 4, Y + 8, 'g'); } // a little grass on top
  }
}
/** roofless walls drawn thin, along the middle of their tiles, joined to their neighbours: top, front face, shadow */
function thinWalls(p, I) {
  const W = I.W * T, H = I.H * T, m = new Uint8Array(W * H);
  const isW = (a, b) => 'HX'.includes(I.cell(a, b)), link = (a, b) => 'HXd'.includes(I.cell(a, b));
  const fill = (x0, y0, x1, y1) => { for (let y = Math.max(0, y0); y <= Math.min(H - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) m[y * W + x] = 1; };
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) {
    if (!isW(x, y)) continue;
    const cx = x * T + 8, cy = y * T + 6, lo = (h2(x, y) % 3 === 0) ? 2 : 0; // a few stretches have crumbled lower
    fill(cx - 3, cy - 4 + lo, cx + 3, cy + 2);
    if (link(x - 1, y)) fill(x * T, cy - 4 + lo, cx, cy + 2);
    if (link(x + 1, y)) fill(cx, cy - 4 + lo, x * T + 15, cy + 2);
    if (link(x, y - 1)) fill(cx - 3, y * T - 10, cx + 3, cy + 2);
    if (link(x, y + 1)) fill(cx - 3, cy - 4, cx + 3, y * T + 15 + 6);
  }
  const M = (x, y) => x >= 0 && y >= 0 && x < W && y < H && m[y * W + x];
  // the shadow first, to the lower right, on the ground
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!M(x, y) && (M(x - 2, y - 2) || M(x - 1, y - 3)) && !M(x, y - 1)) { const c = p.get(x, y); if (c && HM.SHADE[c]) p.set(x, y, HM.SHADE[c]); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!M(x, y)) continue;
    const rb = Math.floor(y / 4), off = (rb % 2) * 4, j = y % 4 === 0 || (x + off) % 7 === 0;
    let c = j ? 'v' : h2(x, y) % 31 === 0 ? 'w' : 'V';
    if (!M(x, y - 1)) c = 'w'; else if (!M(x - 1, y) || !M(x + 1, y)) c = 'x';
    p.set(x, y, c);
    if (!M(x, y + 1)) for (let k = 1; k <= 4; k++) if (!M(x, y + k)) p.set(x, y + k, k === 4 ? 'x' : (x + (k > 2 ? 3 : 0)) % 6 === 0 ? 'x' : 'v'); // the face
  }
  // moss on the wall-tops, here and there
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (M(x, y) && M(x, y - 1) && h2(x >> 1, y >> 1) % 37 === 0) p.set(x, y, 'g');
}
const shadeOf = (p, x0, y0, w, h) => p.tint(HM.SHADE, () => true, Math.max(0, x0), Math.max(0, y0), Math.min(p.w - 1, x0 + w - 1), Math.min(p.h - 1, y0 + h - 1));

// ---------------------------------------------------------------- the city with no name
function cityGrid() {
  const W = 28, H = 20, g = Array.from({ length: H }, () => Array(W).fill('#'));
  const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) g[y][x] = c; };
  const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(x + i, y + j, c); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((x - 13.5) ** 2 / 13.2 ** 2 + (y - 9.8) ** 2 / 9.6 ** 2 <= 1) g[y][x] = ',';
  rect(7, 6, 14, 8, '.'); rect(13, 14, 2, 6, '.'); rect(1, 9, 6, 2, '.'); rect(21, 9, 3, 2, '.');
  const house = (x, y, w, h, [dx, dy], door = 'd') => { rect(x, y, w, h, 'H'); rect(x + 1, y + 1, w - 2, h - 2, 'h'); set(dx, dy, door); };
  house(10, 1, 8, 5, [13, 5]);  // the hall
  house(2, 3, 5, 5, [4, 7]);    // the weaver's
  house(21, 2, 4, 5, [22, 6]);  // the jar cupboard
  house(21, 12, 4, 5, [22, 12]); // the harp
  house(2, 12, 5, 5, [4, 12]);  // the child's
  house(8, 15, 4, 4, [11, 16]); house(16, 15, 4, 4, [16, 16]);
  house(24, 7, 4, 5, [24, 9], 'X'); // the lamp-house, sealed
  for (const [x, y] of [[13, 9], [14, 9], [13, 10], [14, 10]]) set(x, y, 'W');
  set(16, 9, 'w');
  for (const [x, y] of [[10, 8], [17, 8], [10, 11], [17, 11]]) set(x, y, 'b');
  for (const [x, y] of [[8, 7], [19, 7], [8, 12], [19, 12], [12, 15], [15, 15], [3, 8]]) set(x, y, 'L');
  set(23, 8, 'D'); set(1, 9, 'o'); set(1, 10, 'o'); set(13, 19, 'g'); set(14, 19, 'g');
  return g.map((r) => r.join(''));
}
// The city's water. The wheel by the well sends it one way or the other: into the street of doors in the west (the
// child's house, the weaver's, the overlook: flooded when the company first comes), or along the east channel, which
// cuts the dark lamp and the lamp-house off from the plaza. found.flow: 0 as found, 1 turned.
const WEST = (() => { const r = []; for (let y = 7; y <= 12; y++) for (let x = 1; x <= 6; x++) r.push([x, y]); return r; })();
const CHANNEL = [[21, 7], [21, 8], [21, 9], [21, 10], [21, 11]];
const BASE = cityGrid();
/** lay the water where the wheel sends it */
function flow(I, f) {
  for (const [x, y] of WEST) if (',.'.includes(BASE[y][x])) I.grid[y][x] = f ? BASE[y][x] : 'c';
  for (const [x, y] of CHANNEL) I.grid[y][x] = f ? 'c' : BASE[y][x];
}
const RING = (() => { const r = []; for (let x = 7; x <= 20; x++) r.push([x, 6]); for (let y = 7; y <= 13; y++) r.push([20, y]); for (let x = 19; x >= 7; x--) r.push([x, 13]); for (let y = 12; y >= 7; y--) r.push([7, y]); return r; })();
const LAMPS = [[8, 7], [19, 7], [8, 12], [19, 12], [12, 15], [15, 15], [3, 8]];

function paintCity(p, I) {
  const streetish = (x, y) => '.dgWwbX'.includes(I.cell(x, y)) || (['L', 'D', 'o'].includes(I.cell(x, y)) && [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => '.d'.includes(I.cell(x + a, y + b))).length >= 2);
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) {
    const c = I.cell(x, y), X = x * T, Y = y * T;
    if (c === '#') continue;
    if (c === 'h' || c === 'H' || c === 'X') { flags(p, X, Y, T, T, false); for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) if (h2((X + i) >> 2, (Y + j) >> 2) % 3 === 0) p.set(X + i, Y + j, h2(X + i, Y + j) % 9 ? 'G' : 'g'); }
    else if (streetish(x, y)) flags(p, X, Y, T, T);
    else grass(p, X, Y, T, T);
  }
  // the plaza: a ring of lapis set into the stone round the well
  const wx = 14 * T, wy = 10 * T;
  for (let py = wy - 56; py < wy + 56; py++) for (let px = wx - 90; px < wx + 90; px++) {
    if (!'.'.includes(I.cell(px >> 4, py >> 4))) continue;
    const d = Math.hypot((px - wx) / 1.5, py - wy);
    if (d >= 30 && d < 32) p.set(px, py, 'b'); else if (d >= 29 && d < 33) p.set(px, py, 'B');
    else if (d >= 44 && d < 45 && h2(px, py) % 3) p.set(px, py, 'b');
  }
  paintWater(p, I);
  peaks(p, I);
  thinWalls(p, I);
  // doorways: posts, and the lintel with its name chiselled away
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) if (I.cell(x, y) === 'd' && 'HX'.includes(I.cell(x - 1, y)) && 'HX'.includes(I.cell(x + 1, y))) {
    const X = x * T, Y = y * T + 6; p.rect(X - 1, Y - 9, 18, 4, 'V'); p.hline(X - 1, X + 16, Y - 9, 'w'); p.hline(X - 1, X + 16, Y - 5, 'x'); for (let i = 2; i < 15; i += 2) p.set(X + i, Y - 7, h2(x, i) % 2 ? 'x' : 'v');
  }
  // the sealed door of the lamp-house, or its doorway once open
  if (I.cell(24, 9) === 'X') { const X = 24 * T, Y = 9 * T; p.rect(X + 3, Y - 6, 10, 20, 'x'); p.rect(X + 4, Y - 5, 8, 18, 'i'); for (const yy of [Y - 2, Y + 8]) p.hline(X + 4, X + 11, yy, 'N'); p.ellipse(X + 8, Y + 3, 2, 3, 'Y'); p.set(X + 8, Y, 'F'); }
  // the well, its rim worn into hand-hollows, a child's chalk on its face
  p.ellipse(wx, wy + 2, 17, 12, 'x'); p.ellipse(wx, wy, 17, 12, 'V'); p.ellipse(wx, wy - 1, 15, 10, 'w'); p.ellipse(wx, wy, 15, 10, 'V');
  p.ellipse(wx, wy, 11, 7, 'k'); p.ellipse(wx, wy + 1, 9, 5, 'K');
  for (let a = 0; a < 20; a++) { const t = (a / 20) * Math.PI * 2; p.set(wx + Math.round(Math.cos(t) * 14), wy + Math.round(Math.sin(t) * 9), 'v'); }
  for (let i = -8; i <= 8; i += 3) { p.set(wx + i, wy + 9, 'w'); p.set(wx + i, wy + 10, 'w'); p.set(wx + i - 1, wy + 11, 'w'); p.set(wx + i + 1, wy + 11, 'w'); } // the chalk crowd
  // the wheel by the well: iron, gold in its joints
  { const X = 16 * T + 8, Y = 9 * T + 4; p.rect(X - 1, Y, 3, 12, 'k'); p.ellipse(X, Y, 7, 7, 'k'); p.ellipse(X, Y, 5, 5, 'V'); for (let a = 0; a < 6; a++) { const t = (a / 6) * Math.PI * 2 + 0.3; p.line(X, Y, X + Math.round(Math.cos(t) * 6), Y + Math.round(Math.sin(t) * 6), 'i'); p.set(X + Math.round(Math.cos(t) * 6), Y + Math.round(Math.sin(t) * 6), 'Y'); } p.ellipse(X, Y, 1, 1, 'Y'); }
  // benches, facing the well
  for (const [x, y] of [[10, 8], [17, 8], [10, 11], [17, 11]]) { const X = x * T, Y = y * T; p.rect(X + 2, Y + 5, 12, 5, 'V'); p.hline(X + 2, X + 13, Y + 5, 'w'); p.rect(X + 2, Y + 10, 12, 2, 'v'); p.vline(X + 3, Y + 12, Y + 13, 'x'); p.vline(X + 12, Y + 12, Y + 13, 'x'); }
  // lamp posts (their heads are drawn over the people), and the dark one with its glass swept up at its foot
  for (const [x, y] of [...LAMPS, [23, 8]]) { const X = x * T, Y = y * T; p.rect(X + 5, Y + 12, 6, 3, 'x'); p.vline(X + 7, Y - 6, Y + 12, 'k'); p.vline(X + 8, Y - 6, Y + 12, 'i'); }
  if (!I.ctx.found.lit) for (const [ox, oy] of [[4, 14], [6, 15], [11, 14], [10, 15], [12, 15]]) p.set(23 * T + ox, 8 * T + oy, h2(ox, oy) % 2 ? 'U' : 'w');
  // the overlook: a stone rail where the city stops and the mountain falls away
  for (const y of [9, 10]) { const X = 1 * T, Y = y * T; p.rect(X + 6, Y - 2, 5, 18, 'v'); p.vline(X + 6, Y - 2, Y + 15, 'w'); p.set(X + 8, Y + 4, 'Y'); }
  // inside the houses: the hall's stone feast, the weaver's star-cloth, the jars, the harp, the child's bed, the lamp-house
  { const X = 12 * T, Y = 3 * T; p.rect(X, Y + 2, 64, 9, 'v'); p.rect(X, Y + 1, 64, 8, 'V'); p.hline(X, X + 63, Y + 1, 'w');
    for (let i = 4; i < 60; i += 9) { p.ellipse(X + i, Y + 5, 2, 1, 'v'); p.set(X + i, Y + 4, 'x'); }
    p.ellipse(X + 30, Y + 4, 5, 2, 'S'); p.ellipse(X + 30, Y + 4, 5, 2, 'v'); p.hline(X + 27, X + 33, Y + 3, 'w'); // the stone loaf
    p.ellipse(X + 48, Y + 13, 4, 2, 'L'); p.ellipse(X + 51, Y + 11, 2, 2, 'L'); p.set(X + 52, Y + 10, 'l'); p.set(X + 50, Y + 10, 'l'); } // a stone cat under it
  { const X = 4 * T, Y = 4 * T; p.rect(X + 1, Y - 2, 14, 14, 'r'); p.rect(X + 3, Y, 10, 10, 'B'); for (let i = 0; i < 9; i++) p.set(X + 4 + (h2(i, 3) % 9), Y + 1 + (h2(3, i) % 8), i % 3 ? 'w' : 'F'); p.hline(X + 3, X + 12, Y + 7, 'x'); for (let i = 3; i < 13; i += 2) p.vline(X + i, Y + 7, Y + 10, 'v'); }
  for (const x of [22, 23]) { const X = x * T, Y = 3 * T; p.rect(X, Y + 4, 16, 3, 'x'); for (let i = 1; i < 15; i += 5) { p.rect(X + i, Y - 1, 4, 5, ['S', 'R', 'U'][h2(x, i) % 3]); p.rect(X + i + 1, Y + 1, 2, 2, 'w'); } }
  { const X = 23 * T, Y = 14 * T; p.line(X + 3, Y + 14, X + 3, Y - 4, 'y'); p.line(X + 3, Y - 4, X + 12, Y + 2, 'Y'); p.line(X + 12, Y + 2, X + 12, Y + 14, 'y'); p.hline(X + 2, X + 13, Y + 14, 'y'); }
  { const X = 5 * T, Y = 15 * T; p.rect(X + 1, Y + 2, 14, 10, 'v'); p.rect(X + 1, Y + 1, 14, 9, 'V'); for (let i = 2; i < 14; i++) for (let j = 2; j < 8; j++) if ((i + j) % 3) p.set(X + i, Y + j, 'm');
    if (!I.ctx.found.glass) { p.ellipse(X + 8, Y + 4, 3, 3, 'U'); p.set(X + 7, Y + 3, 'W'); } }
  { const X = 2 * T, Y = 14 * T; for (const [a, b] of [[3, -2], [4, -3], [5, -2], [8, -3], [9, -2], [11, -3], [12, -2], [12, -3]]) p.set(X + a, Y + b, 'w'); } // chalk on the child's wall
  if (I.ctx.found.lit) { const X = 25 * T, Y = 10 * T; // the stair down to the wick-room: steps going into the dark
    p.rect(X + 1, Y + 1, 14, 14, 'K'); for (let k = 0; k < 4; k++) { p.hline(X + 2 + k, X + 13 - k, Y + 2 + k * 3, k ? 'I' : 'v'); p.hline(X + 2 + k, X + 13 - k, Y + 3 + k * 3, 'k'); }
    if (I.ctx.found.wick) { p.set(X + 7, Y + 13, 'F'); p.set(X + 8, Y + 13, 'E'); } } // and, once lit, the wicks at the bottom
  { const X = 25 * T, Y = 7 * T; p.rect(X + 4, Y + 1, 8, 6, 'n'); p.rect(X + 5, Y + 2, 6, 4, 'N'); p.hline(X + 6, X + 9, Y + 4, 'n'); } // the bronze plate
}
/** the water, wherever the wheel has sent it; the dry bed and the wet stone wherever it has gone from */
function paintWater(p, I) {
  const wet = (x, y) => I.cell(x, y) === 'c';
  for (const [x, y] of [...WEST, ...CHANNEL]) {
    const X = x * T, Y = y * T, chan = x === 21;
    if (!wet(x, y) && !chan && !',.'.includes(BASE[y][x])) continue;
    if (wet(x, y)) {
      for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const h = h2(X + i, Y + j); p.set(X + i, Y + j, Math.sin((X + i) / 6 + (Y + j) / 3) > 0.85 ? 'T' : h % 23 === 0 ? 'U' : (Y + j) % 5 === 0 && h % 3 ? 't' : 'u'); }
      if (!wet(x, y - 1)) { p.hline(X, X + T - 1, Y, 'v'); p.hline(X, X + T - 1, Y + 1, 'x'); } // the stone lip
      if (!wet(x - 1, y) && chan) { p.vline(X, Y, Y + T - 1, 'v'); p.vline(X + 1, Y, Y + T - 1, 'x'); }
      if (!wet(x + 1, y) && chan) { p.vline(X + T - 1, Y, Y + T - 1, 'x'); }
    } else if (chan) { // the east channel, dry: a stone gutter across the street, silt in the bottom, a slab to step on
      p.rect(X + 1, Y, 14, T, 'x'); p.rect(X + 3, Y, 10, T, 'I');
      for (let j = 0; j < T; j++) for (let i = 3; i < 13; i++) if (h2(X + i, Y + j) % 7 === 0) p.set(X + i, Y + j, 'k');
      p.vline(X + 1, Y, Y + T - 1, 'v'); p.vline(X + 14, Y, Y + T - 1, 'v');
      if (y === 9 || y === 10) { p.rect(X + 1, Y + 3, 14, 9, 'V'); p.hline(X + 1, X + 14, Y + 3, 'w'); p.hline(X + 1, X + 14, Y + 11, 'x'); }
    } else for (let j = 0; j < T; j += 1) for (let i = 0; i < T; i++) { // the street of doors, drained: wet stone, puddles left behind
      const gx = X + i, gy = Y + j, pool = Math.sin(gx / 7) + Math.sin(gy / 3 + gx / 11);
      if (pool > 1.5) p.set(gx, gy, pool > 1.7 ? 'T' : 't'); else if (h2(gx, gy) % 31 === 0) p.set(gx, gy, 'h');
    }
  }
  // the culverts the water comes and goes by, under the jar house and the harp house
  for (const [X, Y] of [[21 * T + 3, 7 * T - 4], [21 * T + 3, 12 * T - 2]]) { p.rect(X, Y, 10, 6, 'K'); p.hline(X - 1, X + 10, Y - 1, 'v'); }
}
/** what moves in the city: lamp flames, the lit door, and the glow round the lamps */
function animCity(q, now, cx, cy, I) {
  const lamps = [...LAMPS, ...(I.ctx.found.lit ? [[23, 8]] : [])];
  for (const [x, y] of lamps) { const X = x * T - cx, Y = y * T - cy; if (X < -20 || X > 340 || Y < -30 || Y > 200) continue; for (let a = 0; a < 10; a++) { const t = a * 0.63 + now / 1600; q.set(X + 8 + Math.round(Math.cos(t) * 9), Y - 10 + Math.round(Math.sin(t) * 6), ((now / 200) | 0) % 2 && a % 2 ? 'S' : null); } }
  for (const [x, y] of [...WEST, ...CHANNEL]) if (I.cell(x, y) === 'c') { const X = x * T - cx, Y = y * T - cy, k = ((now / 380) | 0) + x * 3 + y * 5; if (X < -16 || X > 330 || Y < -16 || Y > 190) continue; if (k % 4 === 0) q.hline(X + (k % 9), X + (k % 9) + 3, Y + 4 + (k % 7), 'U'); if (k % 5 === 1) q.hline(X + 2 + (k % 6), X + 4 + (k % 6), Y + 9 + (k % 5), 'T'); }
  if (I.ctx.found.lamp == null && I.cell(24, 9) !== 'X') { const X = 26 * T - cx, Y = 9 * T - cy; q.vline(X + 8, Y - 2, Y + 12, 'x'); q.rect(X + 5, Y - 4, 6, 7, 'N'); q.set(X + 7, Y - 2, ((now / 130) | 0) % 3 ? 'F' : 'E'); q.set(X + 8, Y - 1, 'F'); }
}
function overCity(p, now, cx, cy, I) {
  const lamps = [...LAMPS, ...(I.ctx.found.lit ? [[23, 8]] : [])];
  for (const [x, y] of [...LAMPS, [23, 8]]) {
    const X = x * T - cx, Y = y * T - cy; if (X < -20 || X > 340 || Y < -30 || Y > 200) continue;
    const lit = lamps.some(([a, b]) => a === x && b === y);
    p.rect(X + 4, Y - 15, 8, 9, 'K'); p.rect(X + 5, Y - 14, 6, 7, lit ? 'F' : 'k'); p.hline(X + 3, X + 12, Y - 16, 'N'); p.set(X + 7, Y - 17, 'N'); p.set(X + 8, Y - 17, 'n');
    if (lit) { const f = ((now / 110) + x * 3) | 0; p.set(X + 7 + (f % 2), Y - 12 + ((f >> 1) % 2), 'W'); p.set(X + 7, Y - 10, 'E'); p.set(X + 8, Y - 9, 'E'); }
  }
  // the gate's arch, the name cut off it too
  const X = 13 * T - 5 - cx, Y = 19 * T - 18 - cy;
  p.rect(X, Y, 5, 34, 'v'); p.rect(X + 37, Y, 5, 34, 'v'); p.rect(X, Y - 2, 42, 6, 'V'); p.hline(X, X + 41, Y - 2, 'w'); p.hline(X, X + 41, Y + 4, 'x');
  for (let i = 8; i < 34; i += 3) p.set(X + i, Y + 1, 'x');
}

const CITY = {
  id: 'city', name: 'the city with no name', grid: cityGrid(), start: [13, 18], leave: 'leave the city',
  startAt: (c) => (c.before && c.before.length ? [25, 9] : [13, 18]), // back up the stair from the wick-room: in the lamp-house
  solid: '#HWwbLDoXc', exits: 'g',
  paint: paintCity, anim: animCity, over: overCity,
  setup(I, c) { if (c.found.lit) I.grid[9][24] = 'd'; if (!c.found.garden) I.grid[16][16] = 'X'; flow(I, c.found.flow || 0); },
  onEnter: (c) => {
    c.found.cityIn = 1;
    if (c.found.lamp && c.save && !(c.save.got || {}).lantern) { c.save.got = c.save.got || {}; c.save.got.lantern = 1; stow(c.save, 'lantern'); } // a march that took the lantern before it was a thing to carry
  },
  /** what Wren has in her hands: shown in the corner while she walks */
  carry: (c) => (c.found.glass && !c.found.lit ? 'the lamp-glass' : null),
  intro: (c) => (c.before && c.before.length ? c.before : c.found.cityIn ? [] : [
    [null, 'Through the gate, the city is very quiet. Grass grows in the joints of the flagstones, and the joints are gold.'],
    ['garran', "Somebody's lit every lamp."],
    ['wren', "Somebody's still lighting them."],
    [null, 'Down the west street the doors stand in a long pool of still water, up to their sills.'],
  ]),
  npcs: [
    { id: 'lamplighter', name: 'the lamplighter', npc: true, at: RING[0], route: RING, pace: 650, draw: drawLamplighter,
      rest: (n) => (LAMPS.some(([x, y]) => Math.abs(x - n.x) + Math.abs(y - n.y) === 1) ? 1400 : 0),
      lines: (c) => {
        const f = c.found;
        if (f.wick === 'broken') return [[null, 'The lamplighter is on its round. It does not lift its pole to Wren any more. It does not stop, either.']];
        if (f.lit) return [[null, 'The lamplighter is on its round. As it passes, it lifts its pole to Wren, the way a man lifts his hat.']];
        if (f.glass) return [
          [null, 'Wren holds out the lamp-glass. The lamplighter does not take it. It points at the dark lamp, and then, very slightly, at Wren.'],
          ['wren', "...I'm to do it myself."],
        ];
        if (f.lampq) return [[null, 'The lamplighter points its pole at the dark lamp again, with enormous patience.']];
        return [
          [null, 'The lamplighter stops: a bronze oval of a face, two small lights in it. It points its pole at the one dark lamp in the city.'],
          [null, 'Then it goes back to its round. It seems to feel that settles it.'],
          c.w.has('corlis') ? ['corlis', "It's given us a job. I've never been given a job by a lamp-post before."] : ['garran', "I've had worse orders from better-looking officers."],
        ];
      },
      after: (c) => { c.found.lampq = 1; } },
    // the fifteen scenes 12: nothing to do with the main story. The part it needs is in the lock-house (lockhouse.js)
    { id: 'gardener', name: 'the gardener', npc: true, at: [15, 17], draw: drawGardener, lines: (c) => {
      const t = c.w.has('tamsin') ? 'tamsin' : 'garran';
      if (c.found.garden) return [[null, 'The gardener stands by its open gate. It has hung a sign on it: OPEN. It looks pleased, as far as bronze can.']];
      if (hasDaywheel(c)) return [
        [null, 'Wren holds up the little seven-faced wheel. The gardener looks at it for a long moment.'],
        [null, 'It opens a hatch in its own chest, takes out a wheel worn smooth on one face, and fits the new one in.'],
        [null, 'Something clicks. "Wednesday," it says, with enormous relief, and unlocks the gate.'],
      ];
      return [
        [null, 'A servant of bronze and stone stands at a gate in a garden wall, holding a trowel.'],
        [null, '"Visitors," it says, in a voice like a door. "Three hundred and four years overdue."'],
        [t, "You're still working?"],
        [null, '"The garden is closed on Tuesdays."'],
        ['wren', 'What day is it?'],
        [null, '"Tuesday."'],
        [t, 'For three hundred and four years?'],
        [null, '"There has been a scheduling difficulty."'],
        [null, 'Behind a little window in its chest, a wheel of seven faces is stuck on one. That face is worn quite smooth.'],
      ];
    }, after: (c, I) => {
      if (c.found.garden || !hasDaywheel(c)) return;
      c.found.garden = 1; c.save.packs = c.save.packs.filter((i) => i.id !== 'daywheel');
      if (I) { I.grid[16][16] = 'd'; if (I.repaint) I.repaint(); }
    } },
  ],
  things: [
    { id: 'well', name: 'the well', at: [[13, 9], [14, 9], [13, 10], [14, 10]], lines: (c) => (c.found.echo ? [
      [null, "The well. Wren doesn't say anything down it this time. Some things you only say once."],
    ] : [
      [null, 'The well is wide enough to drive a cart round, and its lip is worn into hand-hollows: hundreds of them, all the way round.'],
      [null, 'Wren says her name down it. It comes back from very far down in a hundred voices, all of them quite sure of it.'],
      c.w.has('tamsin') ? ['tamsin', "That isn't an echo. An echo comes back once, and it isn't sure of anything."] : ['wren', '...I think it heard me.'],
    ]), after: (c) => { c.found.echo = 1; } },
    { id: 'wheel', name: 'the iron wheel', at: [[16, 9]], lines: (c) => {
      const first = !c.found.wheeled, out = c.found.flow ? [
        [null, 'The wheel turns back, easier this time. The east channel runs dry, and the water comes back up the street of doors to the sills.'],
      ] : [
        [null, first ? (c.s >= 2 ? "An iron wheel, black, without a fleck of rust: twin to the sluice-wheel on Greywater's sea wall. Wren and Garran lean on it." : 'An iron wheel, black, without a fleck of rust, unmoved in a very long time. Wren and Garran lean on it.') : 'The iron wheel. Wren puts her shoulder to it.'],
        [null, 'Under the plaza something shifts. The west street drains away under the stones, and on the east side a dry stone channel fills.'],
      ];
      if (first && !c.found.weir) out.push(
        [null, 'Far below, something grinds in the river: a stone weir rises out of the Hollow, straight across into Crownfall vale.'],
        ['garran', "A road into the vale that doesn't go past the Spine. Nobody has walked it in a thousand years."]);
      return out;
    }, after: (c, I) => { c.found.flow = c.found.flow ? 0 : 1; c.found.wheeled = 1; c.found.weir = 1; flow(I, c.found.flow); I.repaint(); } },
    { id: 'benches', name: 'a stone bench', at: [[10, 8], [17, 8], [10, 11], [17, 11]], lines: () => [
      [null, 'Stone benches round the well, every one facing inward. Nobody built a bench here to look at the view.'],
      ['ansel', 'People sat here to listen to each other, or to the well. I am not sure they saw a difference.'],
    ] },
    { id: 'lamps', name: 'a lamp', at: LAMPS, lines: () => [
      [null, 'A lamp on a bronze post, burning in daylight, its glass clean. A moth has been asleep on it for some years, and is in no hurry.'],
    ] },
    { id: 'dark', name: 'the dark lamp', at: [[23, 8]], lines: (c) => (c.found.lit ? [
      [null, 'The lamp by the stone door burns like all the others now. It is impossible to tell which one was dark.'],
    ] : c.found.glass ? [
      [null, 'Wren fits the lamp-glass into the empty frame. It goes in with a small, satisfied click.'],
      [null, 'The lamplighter crosses the plaza and lifts its pole. The wick catches, and the stone door beside it slides open.'],
      ['garran', 'Twelve years in a march full of secrets, and the one door that opens only wanted its lamp mended.'],
    ] : [
      [null, 'The only dark lamp in the city. Its glass is gone, and what is left has been swept into a tidy heap at the foot of the post.'],
      c.found.lampq ? ['wren', 'Somebody broke it. Somebody else swept it up. A whole glass has to be somewhere.'] : null,
    ]), after: (c, I) => { if (c.found.glass && !c.found.lit) { c.found.lit = 1; I.grid[9][24] = 'd'; I.repaint(); } } },
    { id: 'door', name: 'a stone door', at: [[24, 9]], when: (c) => !c.found.lit, lines: () => [
      [null, 'A stone door banded with bronze, a lamp carved over it. No handle, no keyhole, no name.'],
      ['maud', "Doors like that open for whoever they're for. Knocking won't help."],
    ] },
    { id: 'lintel', name: 'the hall door', at: [[12, 5], [14, 5]], lines: (c) => [
      [null, 'Over the hall door a name has been chiselled out letter by letter, smooth as a healed scar.'],
      c.w.has('tamsin') ? ['tamsin', "Every lintel in the city, the same: cut out with care. They wanted it forgotten, and couldn't bring themselves to knock it down."] : ['ansel', 'Every lintel in the city is the same. Whoever did it took great care. Whoever did it was sorry.'],
    ] },
    { id: 'feast', name: 'a long table', at: [[12, 3], [13, 3], [14, 3], [15, 3]], lines: () => [
      [null, 'A long table in the roofless hall, set for a meal: bowls, cups, a loaf, a jug, all stone. Somebody carved every last crumb.'],
      [null, 'Under the bench sleeps a cat, also stone. Whoever carved it had loved that cat very much.'],
    ] },
    { id: 'loom', name: 'a loom', at: [[4, 4]], lines: () => [
      [null, 'A loom with a cloth half woven: deep blue, scattered with small stars. The weaver stopped in the middle of a row.'],
      ['maud', "That's our winter sky. There's the Plough. There's the Kettle. ...What's that one?"],
      [null, 'A bright star in gold thread, low over a crowd of tiny figures. It is in no sky Maud knows.'],
    ] },
    { id: 'jars', name: 'a shelf of jars', at: [[22, 3], [23, 3]], lines: () => [
      [null, 'Shelves of jars, every label scraped off. One still holds honey: a thousand years old, and still honey.'],
      ['maud', 'Bees know what they are about.'],
    ] },
    { id: 'harp', name: 'a harp', at: [[23, 14]], lines: () => [
      [null, 'A stone harp with no strings. When the wind comes over the mountain it plays anyway: one low note, then another.'],
      ['ansel', 'It is a tune. Give it a hundred years and we would hear the end of it.'],
    ] },
    { id: 'chalk', name: 'chalk on the wall', at: [[2, 14], [2, 13]], lines: () => [
      [null, "Chalk at a child's height: a house, a dog, a lamplighter with a smile drawn on, and a crowd round a well with every mouth open."],
      ['wren', 'Somebody liked the lamplighter.'],
    ] },
    { id: 'bed', name: 'a little bed', at: [[5, 15]], lines: (c) => (c.found.glass ? [
      [null, 'The little bed-shelf. The blanket lies folded over nothing now.'],
    ] : [
      [null, 'A stone bed-shelf, too small for anyone grown. On it, wrapped in a blanket worn to lace, is a lamp-glass, whole.'],
      [null, c.found.lampq ? "Somebody kept it safe. It is just the size of the dark lamp's empty frame. Wren takes it, and folds the blanket back." : 'Somebody kept it safe. Wren takes it, and folds the blanket back the way it was.'],
      [null, '(Wren carries the lamp-glass.)'],
    ]), after: (c) => { c.found.glass = 1; } },
    { id: 'plate', name: 'a bronze plate', at: [[25, 7]], when: (c) => !!c.found.lit, lines: (c) => (c.w.has('tamsin') && (c.save.record || {}).head ? [
      [null, 'A bronze plate on the lamp-house wall, with one word on it in the old letters.'],
      ['tamsin', "...That word again, from the crown at Crownfall: 'the one who is answered'. Wherever it's cut, somebody expected to be asked."],
    ] : c.w.has('tamsin') ? [
      [null, 'A bronze plate on the lamp-house wall, with one word on it in letters nobody uses any more.'],
      ['tamsin', "Old tongue. Only the coronation rite still uses it, and the rite uses this word for 'king'. But it's built wrong for king."],
      ['tamsin', "It's passive: 'the one who is answered'. Answered by who, the plate doesn't say. Plates never do."],
    ] : [
      [null, 'A bronze plate on the lamp-house wall, with one word on it in letters nobody uses any more.'],
      ['maud', "Nobody can read it. It looks like a word somebody was proud of, though."],
    ]), after: (c) => { if (c.w.has('tamsin')) note(c.save, 'plate'); } },
    { id: 'lantern', name: 'a bronze lantern', at: [[26, 9]], when: (c) => !!c.found.lit && !c.found.lamp, lines: () => [
      [null, "On a hook hangs a small green-bronze lantern, the lamplighter's spare. Out in the street, the lamplighter lifts its pole once."],
      [null, '(Its bearer sees what is hidden: on the march, further, and roads nobody else can see; in battle, hidden things within 3 tiles.)'],
    ], after: (c, I) => { c.found.lamp = 1; if (c.save) { c.save.got = c.save.got || {}; if (!c.save.got.lantern) { c.save.got.lantern = 1; I.say([stow(c.save, 'lantern')]); } } I.repaint(); } },
    // under the lamp-house: the wick-room, and its keepers (an optional battle, game.js wickRoom)
    { id: 'stair', name: 'a stair going down', at: [[25, 10]], when: (c) => !!c.found.lit, lines: (c) => (c.found.deep >= 3 ? DEEP.finished : c.found.wick && c.descent ? [
      ...(c.found.wick === 'lit' ? [[null, 'The wick-room. Every lamp in it burns now, and as Wren passes on the stair, each keeper in its alcove bows.']]
        : [[null, 'The wick-room. Its lamps burn, and its keepers lie where they fell. Nothing here has been swept in a very long time.']]),
      ...DEEP.stair[1],
    ] : c.found.wick === 'lit' ? [
      [null, 'The wick-room. Every lamp in it burns now, and as Wren passes on the stair, each keeper in its alcove bows.'],
    ] : c.found.wick === 'broken' ? [
      [null, 'The wick-room. Its lamps burn, and its keepers lie where they fell. Nothing here has been swept in a very long time.'],
    ] : [
      [null, 'Behind the lantern hook a stair goes down into the first real dark in the city. Bronze things stand down there among cold lamps.'],
      ['garran', "Keepers. Like the lamplighter, but not given a job in a long while. They'll not thank us for waking them."],
      c.w.has('tamsin') ? ['tamsin', 'Those are the city\'s wicks. Light them and I think the keepers stand aside. Break the keepers and the lamps light anyway, in time.'] : ['ansel', 'There are lamps down there, unlit. I think that is what they are keeping.'],
    ]), after: (c, I) => { const items = c.descent ? c.descent() : !c.found.wick && c.guardian ? [['go down to the wick-room', () => c.guardian()], ['not yet', () => {}]] : null; if (items) I.menu = { i: 1, items }; } },
    // inside the garden, once the gardener knows what day it is
    { id: 'beds', name: 'a flower bed', at: [[17, 18], [18, 18]], when: (c) => !!c.found.garden, lines: (c) => [
      [null, 'Beds of small blue flowers that close when you look straight at them, and open again when you look away.'],
      c.w.has('maud') ? ['maud', "Mother would want a cutting. Mother would also want to know what they're for."] : null,
    ] },
    { id: 'sundial', name: 'a sundial', at: [[19, 16]], when: (c) => !!c.found.garden, lines: () => [
      [null, 'A sundial, a long way under the mountain, telling the time correctly. Nobody can work out how.'],
    ] },
    { id: 'shed', name: 'a potting shelf', at: [[19, 17]], when: (c) => !!c.found.garden, lines: (c) => (c.found.gardenGift ? [
      [null, 'Seed-jars, labelled in a hand nobody can read. One is labelled, newly, in chalk: WEDNESDAY.'],
    ] : [
      [null, 'A potting shelf. Among the seed-jars is a stoppered flask, and a tag tied to it in chalk: FOR VISITORS.'],
      [null, `Received: ${nameOf('elixir')}. (In the packs.)`],
    ]), after: (c) => { if (!c.found.gardenGift) { c.found.gardenGift = 1; stow(c.save, 'elixir'); } } },
    { id: 'overlook', name: 'the overlook', at: [[1, 9], [1, 10]], lines: (c) => (c.found.overlook ? [
      [null, 'The overlook. The march lies open below, as far as the sea.'],
    ] : [
      [null, 'At the end of the west street the city stops at a stone rail, and the mountain falls away.'],
      [null, 'Below lies the whole north of the march: Hollowmarch in its woods, the shine of the Hollow, the fords, the shrine hills, the vale.'],
      ['garran', "Everything looks smaller from up here. That's why kings like high places."],
      [null, "(The company's map fills in.)"],
    ]), after: (c) => { if (!c.found.overlook) { c.found.overlook = 1; reveal(c.save, 0, 0, 55, 24); } } },
  ],
};

// ---------------------------------------------------------------- the court under the leaves
function courtGrid() {
  const W = 22, H = 15, g = Array.from({ length: H }, () => Array(W).fill('#'));
  const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) g[y][x] = c; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((x - 10.5) ** 2 / 10.3 ** 2 + (y - 7.5) ** 2 / 6.8 ** 2 <= 1) g[y][x] = '.';
  set(10, 2, 'K'); set(11, 2, 'K');
  for (const x of [3, 4, 5]) set(x, 3, 'C');
  for (const [x, y] of [[16, 3], [17, 3], [16, 4], [17, 4]]) set(x, y, 'P');
  for (const [x, y] of [[5, 6], [16, 7], [4, 10], [17, 11]]) set(x, y, 'T');
  for (const y of [7, 8, 9]) { set(8, y, 't'); set(13, y, 't'); }
  set(20, 8, '.'); set(21, 8, 'n'); set(10, 14, 's'); set(11, 14, 's');
  return g.map((r) => r.join(''));
}
const ROOT_LIGHTS = []; // little lights caught in the roots: where they are, how they blink
for (let k = 0; k < 70; k++) ROOT_LIGHTS.push([h2(k, 7) % (22 * T), h2(7, k * 3) % (15 * T), ['F', 'a', 'U', 'Y'][k % 4], h2(k, k)]);

function paintCourt(p, I) {
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) {
    const c = I.cell(x, y), X = x * T, Y = y * T;
    if (c === '#') { p.rect(X, Y, T, T, 'k'); continue; }
    for (let py = Y; py < Y + T; py++) for (let px = X; px < X + T; px++) { // moss, with a path of packed earth down the middle
      const n = h2(px >> 2, py >> 2) % 13, path = Math.abs(px - 11 * T) < 14 + Math.sin(py / 9) * 3 && py > 3 * T;
      const d = (px + py) & 1; // dithered, so the moss reads as moss and not as tiles
      p.set(px, py, path ? (n === 0 && d ? 'v' : 'x') : n === 0 && d ? 'h' : n === 5 && d ? 'G' : h2(px, py) % 397 === 0 ? 'a' : 'g');
    }
  }
  // the walls are roots: strands crossing the dark earth
  for (let k = 0; k < 140; k++) {
    let x = h2(k, 3) % (22 * T), y = h2(3, k) % (15 * T); const dx = (h2(k, 11) % 5) - 2, len = 10 + (h2(k, 13) % 30);
    for (let i = 0; i < len; i++) { if (I.cell(x >> 4, y >> 4) === '#') p.set(x, y, i % 9 === 0 ? 's' : k % 3 ? 'r' : 'x'); y += 1; x += i % 3 === 0 ? Math.sign(dx) : 0; }
  }
  // where the roots meet the floor they hang down a little, like a curtain
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) if (I.cell(x, y) === '#' && I.cell(x, y + 1) !== '#') for (let i = 0; i < T; i += 2) p.vline(x * T + i, y * T + 12, y * T + 15 + (h2(x * 16 + i, y) % 5), i % 4 ? 'r' : 's');
  // mushrooms round the edge of the hall, softly lit
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) if (I.cell(x, y) === '.' && I.cell(x, y - 1) === '#' && h2(x, y) % 2) { const X = x * T + (h2(y, x) % 10), Y = y * T + 6; p.vline(X + 1, Y, Y + 3, 'w'); p.hline(X, X + 2, Y - 1, 'm'); p.set(X + 1, Y - 2, 'a'); }
  // trunks of living wood, holding the roof up
  for (const [x, y] of [[5, 6], [16, 7], [4, 10], [17, 11]]) {
    const X = x * T, Y = y * T; p.rect(X + 2, Y - 20, 12, 36, 'r'); p.vline(X + 3, Y - 20, Y + 15, 'R'); p.vline(X + 4, Y - 20, Y + 15, 'R');
    for (let i = 6; i < 13; i += 3) p.vline(X + i, Y - 18, Y + 12, 's'); p.line(X + 2, Y + 15, X - 3, Y + 17, 'r'); p.line(X + 13, Y + 15, X + 18, Y + 17, 'r');
    p.ellipse(X + 8, Y + 14, 10, 4, 'r'); p.ellipse(X + 8, Y + 13, 8, 3, 'R'); for (const i of [-8, -3, 4, 9]) p.line(X + 8, Y + 12, X + 8 + i * 2, Y + 17, 's');
    p.rect(X + 7, Y - 7, 4, 6, 's'); p.rect(X + 8, Y - 4, 2, 2, 'E'); p.set(X + 8, Y - 5, 'F'); // a hollow in the trunk, with a candle in it
  }
  // the long tables: warm bread, honey in thimbles, a green jug
  for (const x of [8, 13]) { const X = x * T, Y = 7 * T; p.rect(X + 1, Y - 2, 14, 50, 's'); p.rect(X + 1, Y - 3, 14, 48, 'R'); p.vline(X + 1, Y - 3, Y + 44, 'S');
    for (let j = 2; j < 44; j += 9) { p.ellipse(X + 8, Y + j, 3, 2, 'S'); p.hline(X + 6, X + 10, Y + j - 1, 'P'); p.set(X + 4, Y + j + 3, 'Y'); } p.rect(X + 10, Y + 20, 3, 5, 'N'); p.set(X + 11, Y + 19, 'n'); }
  // the throne of roots, with the bread basket on the seat
  { const X = 10 * T, Y = 2 * T; p.rect(X + 2, Y - 18, 28, 26, 'r'); for (let i = 4; i < 30; i += 4) p.line(X + i, Y - 18, X + i + (i % 8 ? 2 : -2), Y + 6, 's'); p.ellipse(X + 16, Y - 18, 14, 5, 'r'); p.ellipse(X + 16, Y - 19, 12, 3, 'R');
    p.rect(X + 4, Y + 6, 24, 9, 'R'); p.hline(X + 4, X + 27, Y + 6, 'S'); p.ellipse(X + 16, Y + 5, 7, 4, 'y'); p.ellipse(X + 16, Y + 4, 6, 3, 'Y'); for (const i of [-3, 0, 3]) p.ellipse(X + 16 + i, Y + 2, 2, 2, 'S'); }
  // the counting wall: cords of knots, one for everyone ever born in the march
  for (const x of [3, 4, 5]) { const X = x * T, Y = 3 * T; p.rect(X, Y - 12, T, 28, 'k');
    for (let i = 0; i < T; i += 2) { const col = ['v', 'x', 'V', 'L', 'R'][h2(X + i, 1) % 5]; p.vline(X + i, Y - 12, Y + 12 + (h2(i, x) % 4), col); for (let k = 0; k < 6; k++) p.set(X + i, Y - 10 + (h2(X + i, k) % 22), 'w'); } }
  { const X = 4 * T + 6, Y = 3 * T + 9; p.rect(X, Y, 2, 2, 'W'); p.set(X - 1, Y + 1, 'U'); p.rect(X + 4, Y + 1, 2, 2, 'i'); } // a silver knot, and a grey one beside it
  // the pool, with the night upside down in it
  { const X = 16 * T, Y = 3 * T; p.ellipse(X + 16, Y + 17, 15, 13, 'x'); p.ellipse(X + 16, Y + 16, 14, 12, 'B'); p.ellipse(X + 16, Y + 16, 11, 9, 'k');
    for (let k = 0; k < 14; k++) p.set(X + 6 + (h2(k, 5) % 21), Y + 8 + (h2(5, k) % 16), k % 4 ? 'w' : 'F'); }
  // the round green door at the deep end
  { const X = 21 * T, Y = 8 * T; p.ellipse(X + 6, Y + 6, 8, 10, 'n'); p.ellipse(X + 6, Y + 6, 6, 8, 'N'); p.set(X + 2, Y + 7, 'Y'); p.rect(X - 2, Y - 8, 9, 4, 'v'); p.hline(X - 1, X + 5, Y - 6, 'x'); }
  // the stair up to the oak, with moonlight coming down it
  for (const x of [10, 11]) { const X = x * T, Y = 14 * T; for (let j = 0; j < T; j += 4) { p.rect(X, Y + j, T, 3, 'x'); p.hline(X, X + 15, Y + j, 'v'); } p.rect(X + 2, Y + 4, 12, 1, 'U'); }
}
function animCourt(q, now, cx, cy, I) {
  for (const [x, y, c, ph] of ROOT_LIGHTS) { if (I.cell(x >> 4, y >> 4) !== '#') continue; const k = ((now / 240) | 0) + ph; if (k % 7 < 2) continue; q.set(x - cx, y - cy, c); if (k % 7 === 3) { q.set(x - cx + 1, y - cy, c); q.set(x - cx, y - cy - 1, c); } }
  for (let k = 0; k < 14; k++) { const t = now / 1900 + k * 1.7, x = 11 * T + Math.cos(t * (1 + k % 3) * 0.6 + k) * (60 + k * 6), y = 7 * T + Math.sin(t * 0.8 + k * 2) * (30 + k * 2); if ((((now / 300) | 0) + k) % 5) q.set(Math.round(x - cx), Math.round(y - cy), k % 3 ? 'F' : 'a'); }
  // in the pool, the King's Star, nearer than it is outside
  const X = 16 * T + 20 - cx, Y = 3 * T + 13 - cy, b = ((now / 500) | 0) % 2;
  q.set(X, Y, 'W'); q.set(X - 1, Y, 'U'); q.set(X + 1, Y, 'U'); q.set(X, Y - 1, 'U'); q.set(X, Y + 1, 'U'); if (b) { q.set(X - 2, Y, 'b'); q.set(X + 2, Y, 'b'); q.set(X, Y - 2, 'b'); q.set(X, Y + 2, 'b'); }
}
function overCourt(p, now, cx, cy) {
  // lanterns hung from the roots over the tables
  for (const [x, y] of [[8, 6], [13, 6], [8, 9], [13, 9], [11, 4]]) { const X = x * T + 8 - cx, Y = y * T - 10 - cy, s = Math.round(Math.sin(now / 900 + x) * 1); p.vline(X + s, Y - 20, Y - 3, 's'); p.rect(X - 2 + s, Y - 3, 5, 5, 'n'); p.rect(X - 1 + s, Y - 2, 3, 3, ((now / 170 + x) | 0) % 4 ? 'F' : 'E'); }
}

const COURT = {
  id: 'court', name: 'the court under the leaves', grid: courtGrid(), start: [10, 13], leave: 'climb back up',
  solid: '#KCPTtn', exits: 's',
  paint: paintCourt, anim: animCourt, over: overCourt,
  setup(I, c) { c.found.court = 1; },
  onEnter: (c) => { c.found.courtIn = 1; },
  intro: (c) => (c.found.courtIn ? [] : [
    [null, 'The stair ends in a lamp-lit hall of living wood, crowded: the court of the Hollow Folk. Nobody looks surprised to see the company.'],
    ...(c.found.cartLost ? [[null, 'Five places at the long table are laid with bread, and nobody sits there. The door opened anyway: the company fought for them.']] : []),
  ]),
  exitLines: (c) => { if (c.found.courtOut) return null; c.found.courtOut = 1; return [[null, 'Climbing out of the oak, the company finds the moon further along than it should be. The green door has gone back to being bark.'], ['garran', 'How long were we down there?'], ['wren', 'One song. Ansel says one song.']]; },
  npcs: [
    { id: 'reed', name: 'the reed-cutter', npc: true, at: [12, 2], flip: true, draw: folk('mender', REED), lines: (c) => (c.found.bread ? [
      [null, '"Eat," says the reed-cutter. "You always look as if you are about to walk somewhere."'],
    ] : [
      [null, '"You brought our children home up the forest road," says the reed-cutter, rising from the throne steps. "We pay our debts."'],
      ['wren', "We didn't do it to be paid."],
      [null, '"That is why it is a debt and not a bargain." She fills the company\'s packs with bread that is still warm, and stays warm.'],
      [null, '(The company\'s packs are full.)'],
    ]), after: (c) => { if (!c.found.bread) { c.found.bread = 1; c.save.stores = 8; } } },
    { id: 'child', name: 'a Hollow Folk child', npc: true, at: [6, 9], draw: (c, X, Y, now, n) => { c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 4, Y + 13, 8, 2); HM.blit(c, CHILD, X + 2, Y + 2 - (((now / 380) | 0) % 2), { flip: n.flip }); },
      lines: (c) => (c.found.reed2 ? [[null, 'The child waves from under a table, and goes back to eating somebody else\'s honey.']] : [
        [null, "One of the children from the Ferrier's cart, an inch taller. She puts a twist of reed in Wren's hand and runs off before Wren can speak."],
      ]), after: (c) => { c.found.reed2 = 1; } },
    { id: 'folk', name: 'one of the Hollow Folk', npc: true, at: [7, 8], draw: folk('archer'), lines: () => [
      [null, '"You are the ones from the oak with the very small door," says a Hollow Folk man. "We made it small so people would have to mean it."'],
    ] },
    { id: 'folk2', name: 'one of the Hollow Folk', npc: true, at: [14, 8], flip: true, draw: folk('archer'), lines: () => [
      [null, '"Counting is the best thing there is," says a Hollow Folk woman, losing count of the rolls again. "You find out what you have."'],
    ] },
    { id: 'fiddler', name: 'the fiddler', npc: true, at: [15, 11], flip: true, draw: folk('duelist', FIDDLE), lines: () => [
      [null, "A Hollow Folk fiddler is playing a tune that goes round and round: the tune Maud's mother hums over the washing."],
      ['maud', "...She never said where she got it."],
      ['ansel', 'I have been dancing to it for one song. I am told it has been most of an hour.'],
    ] },
  ],
  things: [
    { id: 'throne', name: 'the throne', at: [[10, 2], [11, 2]], lines: (c) => [
      [null, 'A throne of living roots, with a basket of warm bread on the seat. Hollow Folk take a roll and sit on the steps to eat it. Nobody bows.'],
      [null, 'Garran asks who sits on it. "Whoever is hungry," says the reed-cutter. "That is what it is for."'],
      c.w.has('tamsin') ? ['tamsin', "I would give a great deal to know if they have ever argued about that."] : null,
    ] },
    { id: 'cords', name: 'the counting wall', at: [[3, 3], [4, 3], [5, 3]], lines: () => [
      [null, 'A wall of hanging cords, every one knotted. Each knot is a person: everyone ever born in the march, and a few who came to it.'],
      [null, 'Low on one cord is a knot of silver thread, tied later than the knots round it. Wren knows it at once: it is her.'],
      [null, 'Beside it, tied the same night, a plain knot in grey wool. Garran looks at it for a long time and says nothing at all.'],
      [null, '"We told you," says the reed-cutter. "The forest still counts you."'],
    ] },
    { id: 'pool', name: 'the pool', at: [[16, 3], [17, 3], [16, 4], [17, 4]], lines: () => [
      [null, "A still pool in the floor. The night sky is in it, upside down, and the King's Star much nearer than it is outside."],
      [null, '"Everything is nearer in there," says a Hollow Folk child. "That is why we don\'t swim in it."'],
    ] },
    { id: 'tables', name: 'a long table', at: [[8, 7], [8, 8], [8, 9], [13, 7], [13, 8], [13, 9]], lines: () => [
      [null, 'Root-wood tables. The honey comes in thimbles, and a green jug refills itself when nobody looks. It declines to be taken by Maud.'],
      [null, 'The far table is one pole of black oak, longer than the hall is wide, ringed with black copper where something was once tied on.'],
      ['ansel', 'It was made to be carried in front of somebody. Now it carries the honey. I prefer it this way.'],
    ] },
    { id: 'notyet', name: 'a round green door', at: [[21, 8]], replay: true, lines: (c) => (c.found.departed ? [
      [null, 'The round green door. Under the NOT YETs, in fresh paint, one word, large: NOW.'],
      [null, '"Home," says the reed-cutter. "Ours. The village the census forgot. There are men with torches in its wood tonight."'],
    ] : [
      [null, 'A round green door at the deep end of the hall. On it, in letters that get smaller as they go: NOT YET. NOT YET. NOT YET. not yet.'],
      [null, '"When the Star is up," says the reed-cutter, "and you have the right question." She will not say which question.'],
    ]), after: (c) => { if (c.found.departed && c.go) { c.found.hwVia = c.found.hwVia || 'door'; c.go('hollowwood'); } } },
  ],
};


// ---------------------------------------------------------------- Hollowmarch
// Home, walked. Nobody governs it and it is governed: the lord is eleven years dead with no heir anyone has
// acknowledged, so the households hear their own disputes under the wisteria, notch every outside claim on the tally
// post, keep their own watch, and send whoever they agree on. Nobody abolished the old order; they mend its roof.
// (docs/DIRECTION.md, the second pass: the walkable village before the fords.) Never say any of that out loud.
function hollowGrid() {
  const W = 26, H = 18, g = Array.from({ length: H }, () => Array(W).fill(','));
  const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) g[y][x] = c; };
  const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(x + i, y + j, c); };
  rect(0, 0, W, 2, '#'); rect(0, H - 1, W, 1, '#'); rect(0, 0, 1, H, '#'); rect(W - 1, 0, 1, H, '#');
  set(1, 2, '#'); set(24, 2, '#'); set(1, 16, '#'); set(24, 16, '#'); set(24, 15, '#');
  rect(12, 5, 2, 12, '.'); rect(3, 13, 20, 1, '.'); // the lane down to the gate, and the back lane
  rect(9, 2, 8, 3, 'M');                             // the margrave's hall
  for (const [x, y] of [[2, 3], [19, 2], [2, 9], [20, 9]]) rect(x, y, 4, 3, 'C');
  for (const [x, y] of [[4, 14], [19, 14]]) rect(x, y, 4, 2, 'C');
  rect(14, 14, 4, 3, 'u');                           // the turnips
  set(12, 8, 'T'); set(13, 8, 'T'); set(18, 7, 'W'); set(8, 7, 'P'); set(17, 11, 'B'); set(7, 11, 'E');
  set(12, 17, 'g'); set(13, 17, 'g');
  return g.map((r) => r.join(''));
}
const HCOTTAGES = [[2, 3, 4, 3], [19, 2, 4, 3], [2, 9, 4, 3], [20, 9, 4, 3], [4, 14, 4, 2], [19, 14, 4, 2]];
function paintHollow(p, I) {
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) {
    const c = I.cell(x, y), X = x * T, Y = y * T;
    if (c === '.' || c === 'g') { for (let py = Y; py < Y + T; py++) for (let px = X; px < X + T; px++) p.set(px, py, h2(px >> 1, py >> 1) % 11 === 0 ? 'r' : h2(px, py) % 37 === 0 ? 'S' : 's'); }
    else if (c === 'u') { grass(p, X, Y, T, T); for (let py = Y + 2; py < Y + T; py += 5) { p.hline(X, X + 15, py, 's'); p.hline(X, X + 15, py + 1, 'r'); for (let px = X + 2; px < X + T; px += 4) { p.set(px, py - 1, 'G'); p.set(px + 1, py - 2, 'H'); } } }
    else grass(p, X, Y, T, T);
  }
  // the blue stones: a broken ring round the well, flush with the grass, running on under the wisteria, the hall's corner
  // and two cottages. Nobody built the green round them; the green is what's left of them (DIRECTION.md, the thirteenth
  // pass). The city with no name has the same ring round its well, whole.
  { const wx = 18 * T + 8, wy = 7 * T + 8, R = 56, N = 52;
    for (let k = 0; k < N; k++) {
      if (h2(k, 7) % 6 === 0) continue; // the stones that have gone into walls
      const t = (k / N) * Math.PI * 2, x = Math.round(wx + Math.cos(t) * R * 1.5) - 3, y = Math.round(wy + Math.sin(t) * R) - 1;
      if (!',.'.includes(I.cell((x + 3) >> 4, (y + 1) >> 4))) continue;
      p.rect(x, y + 1, 7, 3, 'B'); p.hline(x + 1, x + 5, y, 'b'); p.set(x, y + 1, 'b'); p.hline(x, x + 6, y + 4, 'h'); p.set(x + 2 + (k % 3), y + 2, 'b');
    } }
  // the woods round the march: crowns, back to front
  for (let y = 0; y < I.H; y++) for (let x = 0; x < I.W; x++) {
    if (I.cell(x, y) !== '#') continue;
    const cx = x * T + 8 + (h2(x, y) % 5) - 2, cy = y * T + 6, r = 9 + (h2(y, x) % 3);
    p.rect(cx - 1, cy + 4, 3, 8, 'r');
    p.ellipse(cx, cy + 1, r, r - 2, 'h'); p.ellipse(cx - 1, cy, r - 2, r - 4, 'g'); p.ellipse(cx - 3, cy - 3, 3, 2, 'H');
  }
  // cottages: stone walls, thatch, a door and a window each
  for (const [x, y, w, h] of HCOTTAGES) {
    const X = x * T, Y = y * T, Wd = w * T, Ht = h * T, wallY = Y + Ht - 14;
    p.rect(X + 2, wallY, Wd - 4, 14, 'V'); for (let i = X + 2; i < X + Wd - 2; i++) for (let j = wallY; j < wallY + 14; j++) if ((j - wallY) % 5 === 0 || (i + ((j - wallY) / 5 | 0) * 3) % 9 === 0) p.set(i, j, 'v');
    p.rect(X, Y - 4, Wd, wallY - Y + 6, 'y'); for (let i = X; i < X + Wd; i += 3) p.vline(i, Y - 4, wallY + 1, h2(i, y) % 2 ? 'Y' : 'y'); p.hline(X, X + Wd - 1, wallY + 1, 's'); p.hline(X, X + Wd - 1, Y - 4, 'Y');
    const dx = X + (w * T) / 2 - 4; p.rect(dx, wallY + 4, 8, 10, 'r'); p.set(dx + 6, wallY + 9, 'Y');
    p.rect(X + 6, wallY + 4, 6, 5, 'k'); p.rect(X + 7, wallY + 5, 4, 3, I.ctx.s >= 3 ? 'F' : 'i');
    p.rect(X + Wd - 9, Y - 8, 4, 6, 'v'); // the chimney
  }
  // the margrave's hall: slate, shut, kept
  { const X = 9 * T, Y = 2 * T, Wd = 8 * T, wallY = Y + 26;
    p.rect(X + 2, wallY, Wd - 4, 22, 'V'); for (let i = X + 2; i < X + Wd - 2; i++) for (let j = wallY; j < wallY + 22; j++) if ((j - wallY) % 6 === 0 || (i + ((j - wallY) / 6 | 0) * 5) % 12 === 0) p.set(i, j, 'v');
    p.rect(X - 2, Y - 10, Wd + 4, wallY - Y + 12, 'l'); for (let j = Y - 8; j < wallY; j += 4) p.hline(X - 2, X + Wd + 1, j, 'L'); p.hline(X - 2, X + Wd + 1, Y - 10, 'w'); p.hline(X - 2, X + Wd + 1, wallY + 1, 'x');
    p.rect(X, wallY + 17, Wd, 5, 'V'); p.hline(X, X + Wd - 1, wallY + 17, 'w'); p.hline(X, X + Wd - 1, wallY + 21, 'x'); // the footings: one course of big squared stone, wider than the wall on it
    for (let i = X + 6; i < X + Wd; i += 15) p.vline(i, wallY + 18, wallY + 20, 'x');
    for (const i of [14, 41, 86, 113]) { p.rect(X + i, wallY + 5, 6, 9, 'k'); p.vline(X + i + 3, wallY + 5, wallY + 13, 'x'); }
    p.rect(12 * T + 4, wallY + 4, 24, 18, 'r'); p.vline(12 * T + 16, wallY + 4, wallY + 21, 's'); p.hline(12 * T + 4, 12 * T + 27, wallY + 4, 's');
    p.ellipse(12 * T + 16, wallY + 12, 3, 3, 'R'); p.set(12 * T + 16, wallY + 12, 'F'); p.hline(12 * T + 6, 12 * T + 26, wallY + 12, 'x'); // the cord, and his seal on it
    for (const i of [30, 31, 70, 71]) p.set(X + i, Y - 9, 'Y'); } // the new slates, here and there
  // the wisteria's trunk (its blossom hangs over everyone; see overHollow)
  { const X = 12 * T, Y = 8 * T; p.ellipse(X + 16, Y + 14, 14, 4, 'h'); p.rect(X + 10, Y - 10, 12, 24, 'r'); p.vline(X + 12, Y - 10, Y + 13, 's'); p.vline(X + 17, Y - 8, Y + 13, 's'); p.line(X + 10, Y + 13, X + 4, Y + 16, 'r'); p.line(X + 21, Y + 13, X + 28, Y + 16, 'r'); }
  // the well, its windlass and its rota that nobody can read
  { const X = 18 * T + 8, Y = 7 * T + 8; p.ellipse(X, Y + 2, 8, 6, 'x'); p.ellipse(X, Y, 8, 6, 'V'); p.ellipse(X, Y, 5, 3, 'K'); p.vline(X - 7, Y - 12, Y, 'r'); p.vline(X + 7, Y - 12, Y, 'r'); p.hline(X - 7, X + 7, Y - 11, 's'); p.rect(X - 2, Y - 9, 4, 4, 'v'); }
  // the tally post: a notch for every claim on the march
  { const X = 8 * T + 5, Y = 7 * T - 12; p.rect(X, Y, 6, 26, 'r'); p.vline(X, Y, Y + 25, 's'); p.hline(X, X + 5, Y, 'S');
    for (let j = Y + 3; j < Y + 22; j += 2) p.hline(X + 1 + (h2(j, 1) % 2), X + 4, j, 'w');
    if (I.ctx.found.hearing || I.ctx.s >= 1) p.hline(X + 1, X + 4, Y + 23, 'Y'); } // the hearing's line: the newest, and the only one in ink
  // Hob's whetstone: a squared stone on its side by his door, hollowed by knives, an eagle under the hollow
  { const X = 7 * T, Y = 11 * T; p.ellipse(X + 8, Y + 13, 7, 2, 'h'); p.rect(X + 2, Y + 4, 12, 9, 'v'); p.rect(X + 2, Y + 3, 12, 8, 'V'); p.hline(X + 2, X + 13, Y + 3, 'w');
    p.hline(X + 5, X + 10, Y + 5, 'v'); p.hline(X + 4, X + 11, Y + 6, 'x'); p.set(X + 7, Y + 8, 'v'); p.set(X + 6, Y + 9, 'v'); p.set(X + 8, Y + 9, 'v'); p.set(X + 7, Y + 9, 'x'); }
  // the bell on its post
  // the cairn for the company's dead (classic): a stone for each, smallest on top
  { const n = ((I.ctx.save && I.ctx.save.lost) || []).length, X = 15 * T + 8, Y = 7 * T + 13;
    if (n) { p.ellipse(X, Y + 1, 8, 2, 'h'); for (let k = 0; k < n; k++) { const r = Math.max(2, 5 - k), y = Y - 2 - k * 3, x = X + ((k % 2) ? 1 : -1); p.ellipse(x, y + 1, r, 2, 'x'); p.ellipse(x, y, r, 2, 'V'); p.hline(x - r + 2, x, y - 1, 'w'); } } }
  { const X = 17 * T + 8, Y = 11 * T; p.vline(X - 6, Y - 14, Y + 13, 'r'); p.vline(X + 6, Y - 14, Y + 13, 'r'); p.hline(X - 7, X + 7, Y - 14, 's'); p.ellipse(X, Y - 6, 4, 5, 'y'); p.rect(X - 4, Y - 6, 9, 4, 'y'); p.hline(X - 5, X + 5, Y - 2, 'Y'); p.set(X, Y - 1, 'k'); }
}
function animHollow(q, now, cx, cy) {
  for (const [x, y, w] of HCOTTAGES) { const X = x * T + w * T - 7 - cx, Y = y * T - 10 - cy; for (let k = 0; k < 4; k++) { const t = ((now / 900 + k * 0.25) % 1); q.set(X + Math.round(Math.sin(t * 6 + k) * 2 + t * 6), Y - Math.round(t * 18), t < 0.6 ? 'w' : 'v'); } }
}
function overHollow(p, now, cx, cy) {
  const X = 13 * T - cx, Y = 7 * T - cy, sway = Math.round(Math.sin(now / 1300));
  p.ellipse(X, Y - 6, 30, 14, 'h'); p.ellipse(X - 2, Y - 8, 26, 10, 'g');
  for (let k = 0; k < 22; k++) { const a = X - 26 + (h2(k, 5) % 52), b = Y - 10 + (h2(5, k) % 12), len = 4 + (h2(k, k) % 6); for (let j = 0; j < len; j++) p.set(a + (j > 2 ? sway : 0), b + j, j === len - 1 ? 'U' : j % 2 ? 'b' : 'B'); }
}
/** a villager, in the march's own colours; a member of the cast, in their own */
const villager = (cls, map) => folk(cls, map);
const CAST_NAME = { garran: 'Sir Garran Vale', maud: 'Maud Fenner', ansel: 'Brother Ansel', tamsin: 'Tamsin Hale', corlis: 'Corlis', wren: 'Wren', kit: 'Kit Sallow', odile: 'Odile Pennywort', dunmore: 'Captain Edda Dunmore' };
let UP = new Set(), UPCLS = {}; // whose promoted form to show at home, and as what (HOLLOW.setup)
const castAt = (key) => (c, X, Y, now, n) => { const U = HM.units || {}, fr = (UP.has(key) && (U[key + ':' + UPCLS[key]] || U[key + '+'])) || U[key]; if (!fr) return; c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2); const g = fr[Math.floor(now / 520 + n.x) % fr.length]; HM.blit(c, g, X + 8 - g[0].length / 2, Y + 16 - g.length, { flip: n.flip }); }; // centred by size, feet on the tile (24x24: X - 4, Y - 8)
const kid = (c, X, Y, now, n) => { c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 4, Y + 13, 8, 2); HM.blit(c, CHILD, X + 2, Y + 2 - (((now / 300 + n.x) | 0) % 2), { flip: n.flip }); };
const ELDER = { r: 'v', R: 'V', s: 'x' }, HOMESPUN = { r: 's', R: 'S' };
const before = (c) => c.s === 0 && !c.found.hearing;

// ---------------------------------------------------------------- the Return (DIRECTION.md, the eleventh and twelfth passes)
// Home after the road: the company stands where it lives, the recruits where they've settled, the people saved at the
// fords on the green, and anyone the company lost has a stone. Lines are small on purpose: this is where nothing is asked.
const rec = (c, name) => (c.save.roster || {})[name] || null;
const fell = (c, name) => !!(rec(c, name) && rec(c, name).fallen);
const risen = (c, name) => !!(rec(c, name) && rec(c, name).cls); // a roster class is only ever a promoted one (progress.js)
/** home, and not lost: the six from the fords on, Tamsin and Corlis from Greywater, recruits once they've joined */
const home = (name, stage = 1) => (c) => c.s >= stage && !fell(c, name);
const settled = (name) => (c) => c.s >= 1 && !fell(c, name) && !!(c.save.joined || {})[name];
/** the first time home after someone is promoted: how Hollowmarch marks it (no speech; the march doesn't make them) */
const HONOURS = {
  'Sir Garran Vale': [null, "Hessa Mott ties a sprig of wisteria to Garran's lance, the way the march marks a bride or a boundary stone. There is no speech. Garran stands at the back anyway."],
  'Maud Fenner': [null, 'The children have made Maud a gold feather out of a goose quill and egg-yolk. She wears it all afternoon, and tells anyone who asks that it is regulation.'],
  Wren: [null, "Tobin calls Wren captain, never to her face and always just loudly enough that she'll hear."],
  'Brother Ansel': [null, 'Somebody has left a basket of peas on the hall steps under Brother Ansel\'s new stole, as an offering, or a hint.'],
  Corlis: [null, 'Dav Coldwell shakes Corlis by the hand at the gate, in front of everybody, and holds on a moment longer than he has to.'],
  'Tamsin Hale': [null, 'Hamo Thatch asks Tamsin to read the whole tally post aloud, for the record. It takes an hour. Nobody leaves.'],
};
const honour = (c) => {
  const fd = c.found, out = []; fd.honoured = fd.honoured || {};
  for (const [name, r] of Object.entries(c.save.roster || {})) {
    if (!r || !r.cls || r.fallen || fd.honoured[name]) continue;
    fd.honoured[name] = 1;
    out.push(HONOURS[name] || [null, `${name} walks the green in the company's colours, and the children follow at a respectful distance.`]);
  }
  return out;
};

// ---------------------------------------------------------------- after Greywater, and the last night (the twelfth pass)
// The road comes to Hollowmarch: whoever the company was kind to, and whoever it got to in time, is on the green the night
// before the capital. Nobody gives a speech. The leaving is chosen at the gate, and "not yet" is always an answer.
const lastNight = (c) => c.s === 3;
// Garran's step, the last night (docs/PROSE_DRAFTS.md I): he answers her question badly, the way he mends things
const CLASP = [
  [null, "Garran is on his step for the last time, mending the clasp of Wren's pack. Badly. His fingers are too broad for it."],
  ['wren', 'You could ask Maud.'],
  ['garran', 'I could.'],
  ['wren', "She'd have finished by now."],
  ['garran', 'Almost certainly.'],
  [null, 'Across the green somebody is leading a cow to the common. The cow has other plans.'],
  ['wren', "Did you think we'd stay here for ever?"],
  ['garran', 'I had hoped to.'],
  ['wren', 'I thought you missed it. Being a knight.'],
  ['garran', 'The horses. Some of the men. A cook at Saltmere who made a very good onion pie.'],
  ['garran', "The things I miss aren't the things I'd go back for."],
  [null, 'Wren watches the cow win its argument.'],
  ['wren', "Would you have stayed here, if it weren't for me?"],
  [null, 'Garran stops working.'],
  ['garran', "I don't know."],
  ['garran', 'But I stayed after the first winter. And after you found you could climb onto the roof.'],
  ['wren', 'The roof was perfectly safe.'],
  ['garran', 'It was not.'],
  ['wren', 'I never fell.'],
  ['garran', 'You fell through the washing.'],
  [null, 'He holds up the clasp. It is a little crooked. It works.'],
  ['garran', "There. Say your goodbyes. I'll be at the gate."],
];
const GATHERED = [
  ['Ide Carrow', (c) => c.fate('b3') === 'spared'],
  ['Marta Quell', (c) => c.fate('b6') === 'sent'],
  ['Petra Voss', (c) => c.fate('b7') === 'hired'],
  ['a Hollow Folk family', (c) => c.fate('b5') === 'beaten' && !c.found.cartLost],
  ["Jory Pask's foragers", (c) => c.fate('b1') === 'fed'],
  ['the miller and his girls', (c) => c.found.miller === 'saved'],
  ['Agna Reed', (c) => c.found.ferry === 'saved'],
  ['Pim Asher', (c) => c.found.ledgers === 'saved'],
  ["Greywater's tenants", () => true],
  ['two shepherds from the vale', (c) => (c.found.valeFarms || 0) >= 3],
];
const andList = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
// The end of Act I (docs/STORY_REVIEW.md, section 8): the reed-cutter's question, the sister, why the capital, the king's
// last command walked straight into, and the word Wren doesn't say yet (it belongs to the epilogue).
const SISTER = {
  parley: [null, 'There is a snare-wire in Wren\'s pocket, coiled small. She told a princess once that it takes a morning to show. She means to find the morning.'],
  held: [null, "Seraphine's letter is inside Wren's coat. She has read it so many times the folds have gone soft."],
  fell: [null, 'Wren looks east once, towards the pass the Veyrian stretchers went down. "Next time I talk first," she says, to the road.'],
};
const FAREWELL = (c) => [
  [null, `At the gate, under fresh wisteria, the march has come to see the company off: ${andList(['every household', ...GATHERED.filter(([, ok]) => ok(c)).map(([n]) => n)])}.`],
  ...(c.found.courtIn ? [
    [null, 'At the edge of the wood, the reed-cutter from the Sunken Hand looks up at the Star, then at Wren. "It is up. Have you the question yet?"'],
    ['wren', 'Not yet.'],
  ] : []),
  SISTER[((c.save && c.save.flags) || {}).crownfallHow] || null,
  ...(fell(c, 'Sir Garran Vale') ? [
    [null, 'Garran would have told her she could stay. Nobody says it for him. Wren says it to herself, at the gate, and answers it.'],
    [null, 'He would have said the other thing too: the king\'s last words, not to let the Crown go back to the capital.'],
    ['wren', "Then I'll be standing there when it does."],
  ] : [
    ['garran', 'You could stay. The march needs a captain more than Avarre needs a queen.'],
    ['wren', 'You carried me out of a burning city so I could stay in a village?'],
    ['garran', 'I carried you out so you could choose.'],
    ['wren', "Then I choose the capital. Everything we're looking for ends up under it."],
    ['garran', "...That isn't what he told me to do."],
    ['wren', "No. It's what you carried me out for."],
    [null, 'He has no answer. He picks up her pack, checks the clasp, and hands it to her.'],
  ]),
  [null, 'Hessa Mott locks the gate behind them. When the company is out of sight, she goes back and leaves it on the latch.'],
  [null, 'End of Act I.'],
].filter(Boolean);

const THE_HEARING = (c) => [
  [null, 'Under the wisteria, the hearing: the households stand in a ring, and whoever has something to say steps into it.'],
  ['Hessa Mott', "The flood shifted the stone between Rook's strip and Fenwick's. Dav says by the hawthorn, Ellin by the ditch. Wren, you run snares on that hedge?"],
  ['wren', "By the hawthorn. But the flood moved Ellin's ditch too, and she ploughed to it in good faith."],
  ['Hessa Mott', "Then the stone goes back to the hawthorn, and Dav gives Ellin a day's ploughing. Does the green agree?"],
  [null, "Hands go up round the ring. Dav Coldwell's goes up last, and highest."],
  [null, 'The bell on the green starts ringing. Tobin the Drover comes up the lane at a run, his goat behind him.'],
  ['Tobin the Drover', "Smoke at the Twin Fords! The mill's burning, and there's grey rags on the near bank!"],
  ['Hessa Mott', 'Wren. Take who will go.'],
  ['wren', 'Garran, with me. Maud. Brother Ansel.'],
  ['garran', "Walk, don't run. Whoever lit that fire wants us to come running."],
];

const HOLLOW = {
  id: 'hollowmarch', name: 'Hollowmarch', grid: hollowGrid(), start: [12, 15], leave: 'take the road',
  startAt: (c) => (c.s === 0 ? [6, 12] : [12, 15]),
  solid: '#CMTWPBE', exits: 'g',
  paint: paintHollow, anim: animHollow, over: overHollow,
  setup: (I, c) => { UP = new Set(['garran', 'maud', 'ansel', 'tamsin', 'corlis', 'wren', 'kit', 'odile', 'dunmore'].filter((k) => risen(c, CAST_NAME[k]))); UPCLS = Object.fromEntries([...UP].map((k) => [k, rec(c, CAST_NAME[k]).cls])); },
  onEnter: (c) => { if (c.s === 0) c.found.hm0 = 1; },
  intro: (c) => {
    if (c.s === 0) return c.found.hm0 ? [] : [
      [null, 'Hollowmarch, a border march of Avarre. Year 12 of the Interregnum.'],
      [null, 'Hearing day. The households are coming up to the green, the way they do whenever two of them can\'t agree and won\'t fight about it.'],
      ['maud', "Wren. Noon, under the wisteria. You said you'd speak for the hedge."],
      ['wren', "I said I'd tell them where the stone stood. That isn't speaking. That's remembering."],
      ['maud', "Round here it's the same thing. Go and find the elders before Dav Coldwell finds you first."],
    ];
    const out = [...(c.before || [])], m = c.place && c.place();
    if (m && !c.save.seen[`hollowmarch@${m.key}`]) { c.save.seen[`hollowmarch@${m.key}`] = 1; out.push(...m.lines); }
    if ((c.found.miller === 'burned' || c.found.ferry === 'burned') && !c.found.salt) { c.found.salt = 1; out.push([null, "By the wisteria the households have set out bowls of salt, the march's way, for the ones from the fords who didn't come up the road."]); }
    out.push(...honour(c));
    return out;
  },
  stay: (c) => (before(c) ? [['maud', "The hearing's at noon, Wren, and Hessa's already under the wisteria. The road will keep."]] : null),
  farewell: (c) => (lastNight(c) && !c.found.departed ? { yes: 'take the road to the capital', no: 'not yet', then: () => { c.found.departed = 1; }, lines: FAREWELL(c) } : null),
  npcs: [
    { id: 'hessa', name: 'Hessa Mott', npc: true, at: [11, 9], ends: before, draw: villager('mender', ELDER), lines: (c) => (before(c) ? THE_HEARING(c) : [
      [null, c.s >= 3 ? `"Go on, then," says Hessa Mott. "We'll hold a hearing about it while you're gone. You won't be asked to speak."` : c.s >= 2 ? '"Every household sent somebody up the road behind you," says Hessa Mott. "Nobody told them to. We\'d have had to hold a hearing about it."' : '"You were sent," says Hessa Mott, "and you came back. That is most of what we ask of anybody."'],
    ]), after: (c, I) => { if (before(c)) { c.found.hearing = 1; I.repaint(); I.leave(); } } },
    { id: 'oswy', name: 'Hamo Thatch', npc: true, at: [14, 9], flip: true, draw: villager('warden', ELDER), lines: (c) => (before(c) ? [
      [null, '"We\'re only elders because we\'re old," says Hamo Thatch. "Hessa hears it. I make sure everybody\'s been heard. Talk to her when you\'re ready."'],
    ] : c.s >= 2 && c.fate('b4') === 'joined' ? [
      [null, '"Tolley\'s men want to know who pays them," says Hamo Thatch. "I told them the same as everyone. Whoever asked them to stay."'],
    ] : c.s >= 2 ? [
      [null, '"Vantry\'s old reeve came up the road while you were gone," says Hamo Thatch. "No levy. He wanted to know if Hollowmarch needed a reeve. We said we\'d hold a hearing about it. He\'s still waiting."'],
    ] : [
      [null, '"Lord Vantry\'s reeve was here while you were gone," says Hamo Thatch. "Wanted his levy. We notched him and gave him dinner. He went away confused, which is the best kind of went away."'],
    ]) },
    { id: 'dav', name: 'Dav Coldwell', npc: true, at: [10, 10], draw: villager('duelist', HOMESPUN), lines: (c) => (before(c) ? [
      [null, '"The hawthorn," says Dav Coldwell. "Tell them the hawthorn, Wren. My father set that stone back after every flood, and his father before him."'],
    ] : [[null, "Dav Coldwell is ploughing Ellin Fenwick's furrow for her, very carefully, so that it can never be said it wasn't done properly."]]) },
    { id: 'ellin', name: 'Ellin Fenwick', npc: true, at: [15, 10], flip: true, draw: villager('archer', HOMESPUN), lines: (c) => (before(c) ? [
      [null, '"I ploughed to the ditch," says Ellin Fenwick. "The ditch is where the ditch is. I didn\'t move it. The river did."'],
      ['wren', 'I know.'],
      [null, '"Then say so. That\'s all I want. That somebody says so."'],
    ] : [[null, '"He ploughs straighter than I do," says Ellin Fenwick. "Don\'t tell him."']]) },
    { id: 'garran-home', name: 'Sir Garran Vale', npc: true, at: [4, 12], when: home('Sir Garran Vale'), draw: castAt('garran'), lines: (c) => (lastNight(c) ? CLASP : risen(c, 'Sir Garran Vale') ? [
      [null, 'Garran is on his step, facing the road. His new plume lies on the step beside him. Eleven people have told him it is very fine.'],
      ['garran', "It's for the far end of a field, so they know where to come. It isn't for here."],
    ] : c.s === 1 ? [
      [null, 'Garran is on his step again, facing the road. The whetstone is getting some use now.'],
      ['garran', "You did well at the fords. Don't let them tell you so too often. It goes to the knees."],
    ] : c.s === 2 ? [
      ['garran', 'Twelve years I sat on this step waiting for the road to come for you. It came. I find I don\'t miss the waiting.'],
    ] : CLASP) },
    { id: 'ansel-home', name: 'Brother Ansel', npc: true, at: [11, 5], when: home('Brother Ansel'), draw: castAt('ansel'), lines: (c) => (lastNight(c) ? [
      [null, "Brother Ansel has broken Lord Aubric's seal on the hall doors. Nobody stopped him. The trestle tables are out on the green for the first time in eleven years."],
      ['ansel', 'The seal was keeping the hall for an heir. I have decided, on its behalf, that the heir is whoever is hungry.'],
    ] : risen(c, 'Brother Ansel') ? [
      [null, "Ansel's staff, with its little sun, leans against the hall door. The children take turns standing in its light to see if it mends scraped knees. He has told them it does."],
      ['ansel', 'It does not. But a child who believes it stops picking the scab, which is most of medicine.'],
    ] : [
      [null, "Brother Ansel is back on the hall's steps, under Lord Aubric's seal, with a bowl of peas and a queue of militia waiting to show him their stitches."],
      ['ansel', "Nobody comes to me when they're well. It is the great sorrow of the work, and also its great comfort."],
    ]) },
    { id: 'maud-home', name: 'Maud Fenner', npc: true, at: [19, 7], flip: true, when: home('Maud Fenner'), draw: castAt('maud'), lines: (c) => (lastNight(c) ? [
      ['maud', "Mother's packed me enough bread for a siege. I told her it's a capital, not a siege."],
      ['maud', "She said she's heard about capitals."],
    ] : risen(c, 'Maud Fenner') ? [
      [null, 'Maud has hung her longbow on the well-post where everyone can see it, and is pretending she hasn\'t.'],
      ['maud', 'It\'s drying. Bows have to dry.'],
    ] : c.s === 1 ? [
      [null, 'Maud is at the well, washing the fords out of her sleeves.'],
      ['maud', "Every child in the village wants to stand on the high bank now. I've told them the high bank is where you stand when you're the one who has to hit something."],
    ] : [
      ['maud', "Mother wants to know when I'm coming home. I told her I'm standing in it."],
    ]) },
    { id: 'tamsin-home', name: 'Tamsin Hale', npc: true, at: [7, 6], when: home('Tamsin Hale', 2), draw: castAt('tamsin'), lines: (c) => (lastNight(c) ? [
      ['tamsin', "I've copied the whole post. The College will ask me what Hollowmarch is. I'm going to hand them this and watch them try to file it."],
    ] : risen(c, 'Tamsin Hale') ? [
      [null, "Tamsin's hip-lamp is lit, in broad day. She says it's for reading. Hamo Thatch says it's for being looked at, and that he approves."],
    ] : [
      [null, 'Tamsin is copying the tally post into a book, notch by notch, with her tongue between her teeth.'],
      ['tamsin', 'Every notch is a claim, and every claim is somebody\'s lie about who rules here. Nobody in the College has ever had a better source.'],
    ]) },
    { id: 'corlis-home', name: 'Corlis', npc: true, at: [10, 15], when: home('Corlis', 2), draw: castAt('corlis'), lines: (c) => (lastNight(c) ? [
      ['corlis', "First time I've been sorry to leave anywhere. I don't know what to do with it."],
      ['wren', 'Carry it. It weighs less than you think.'],
    ] : risen(c, 'Corlis') ? [
      [null, "Corlis is mending Old Nan Ebbe's fence in the company's sash."],
      ['Old Nan Ebbe', "He sleeps in it. I've told him it wants washing. He says it'll wash out."],
    ] : [
      [null, "Corlis is mending Old Nan Ebbe's fence. She stands over him telling him he's doing it wrong, which is how Nan lets somebody know they're forgiven."],
    ]) },
    { id: 'kit-home', name: 'Kit Sallow', npc: true, at: [21, 6], when: settled('Kit Sallow'), draw: castAt('kit'), lines: (c) => (lastNight(c) ? [
      ['Kit Sallow', "Everybody's given me something for the road. Bread, socks, a knife. I've never been given so much and stolen so little. I feel unwell."],
    ] : risen(c, 'Kit Sallow') ? [
      ['Kit Sallow', "They gave me a sash. Me. I've checked the hem twice for coin. Nothing. It's just a sash. It's just... mine."],
    ] : [
      [null, 'Kit Sallow is sitting on a wall sorting hats into piles of his own devising.'],
      ['Kit Sallow', 'Nice village. Nobody locks anything. I find that very relaxing, and slightly insulting.'],
    ]) },
    { id: 'odile-home', name: 'Odile Pennywort', npc: true, at: [22, 12], when: settled('Odile Pennywort'), draw: castAt('odile'), lines: (c) => (lastNight(c) ? [
      ...(c.found.nanDoor ? [['Odile Pennywort', "The children still call the lichen on Nan's wall by her name. She'd have said it was the ugly one. It is. It's also the oldest thing in the march that's still alive."]]
        : [['Odile Pennywort', "Have you been past Nan's door yet? ...Go and look. Then come back, and I'll show you her lichen."]]),
    ] : [
      [null, 'Odile Pennywort is lying on her front by a cottage wall, looking at it through her lens.'],
      ['Odile Pennywort', "Your village has a lichen that's never been named. I've named it after Old Nan Ebbe. She says it's the first thing anyone's named after her that wasn't a cough."],
    ]) },
    { id: 'dunmore-home', name: 'Captain Edda Dunmore', npc: true, at: [11, 16], when: settled('Captain Edda Dunmore'), draw: castAt('dunmore'), lines: (c) => (lastNight(c) ? [
      ['Captain Edda Dunmore', "Jem has the watch. He stands it well. Don't tell him: he'll start standing it proudly, and that's how gates get left open."],
      ['Captain Edda Dunmore', "Eleven years I stood a gate, and nobody once came to see me off it. ...Bring them back to this one, Wren. I'd like to have been missed somewhere."],
    ] : [
      [null, 'Edda Dunmore has taken the gate watch without being asked, and is teaching Jem Fenwick how to stand it.'],
      ['Captain Edda Dunmore', "Eleven years at Greywater and I never knew a soul in the town. Here I've been asked to three suppers and a wedding."],
    ]) },
    // the people the company got to first at the fords (game.js MILL)
    { id: 'cobb', name: 'Cobb Hesketh, the miller', npc: true, at: [17, 6], when: (c) => c.s >= 1 && c.found.miller === 'saved', draw: villager('mender', HOMESPUN), lines: (c) => (c.s === 1 ? [
      [null, 'Cobb Hesketh the miller, in a borrowed coat, with a daughter hanging off each arm.'],
      ['Cobb Hesketh', "We'll be under your feet till the mill's raised. The girls want to know if the company takes millers. I said only ones who can fight. They said I can't. They're right."],
    ] : lastNight(c) ? [
      ['Cobb Hesketh', c.found.millTurning ? "Flour for the road. Ground this morning. Don't argue with me, it's ground." : "When the wheel's up I'll grind for the capital. They'll not have tasted flour like it. Nobody has."],
    ] : c.found.millTurning ? [
      ['Cobb Hesketh', "The wheel's turning. Somebody raised it while I was up here. I know who. I'll not say his name. I'll send him flour."],
    ] : [
      ['Cobb Hesketh', 'I go down to the mill most mornings and look at it. The girls say it won\'t mend from being looked at.'],
    ]) },
    { id: 'cobb-girls', name: "the miller's girls", npc: true, at: [16, 6], when: (c) => c.s >= 1 && c.found.miller === 'saved', draw: kid, lines: () => [
      [null, '"We were under the floor," says the older girl. "It was a very good floor."'],
    ] },
    { id: 'agna', name: 'Agna Reed, the ferrywoman', npc: true, at: [23, 6], flip: true, when: (c) => c.s >= 1 && c.found.ferry === 'saved', draw: villager('warden', HOMESPUN), lines: () => [
      [null, 'Agna Reed, on an upturned bucket outside the end cottage, oiling her boat-pole.'],
      ['Agna Reed', "The ferry's on the bottom of the Hollow. When it's raised I'll take your company over for nothing. Once. After that it's a copper, same as anybody."],
    ] },
    { id: 'garran', name: 'Sir Garran Vale', npc: true, at: [4, 12], when: (c) => c.s === 0, draw: castAt('garran'), lines: () => [
      [null, 'Garran is on his step, the way he is every morning, facing the road. He has a whetstone in his hand and has not used it for some time.'],
      ['garran', "Speak plainly at the hearing, and short. Nobody under the wisteria has ever been persuaded by a long sentence."],
      [null, 'Wren rubs the silver mark on the back of her left hand, the way she does before she has to speak.'],
      ['wren', "You're coming?"],
      ['garran', "I'm always coming. I stand at the back. It isn't my green."],
      ['wren', "You've lived here twelve years."],
      ['garran', 'Yes.'],
    ] },
    { id: 'ansel', name: 'Brother Ansel', npc: true, at: [11, 5], when: (c) => c.s === 0, draw: castAt('ansel'), lines: () => [
      [null, "Brother Ansel is sitting on the hall's steps, under Lord Aubric's seal, shelling peas into his lap."],
      ['ansel', "Nobody minds me sitting here. I asked the seal. It said nothing, which in my experience of lords is consent."],
    ] },
    { id: 'nan', name: 'Old Nan Ebbe', npc: true, at: [8, 15], when: (c) => !fell(c, 'Old Nan Ebbe'), draw: villager('mender', { r: 'u', R: 'U' }), lines: (c) => (c.s === 0 ? [
      [null, 'Old Nan Ebbe, in her doorway, with her shawl on backwards on purpose.'],
      ['Old Nan Ebbe', "Speak up at the hearing. Hessa's deaf on the left and pretends she isn't. Stand on her right."],
    ] : c.s === 1 ? [
      ['Old Nan Ebbe', "All of us back, is it? Count again. I don't trust your counting."],
      ['wren', 'All of us.'],
      ['Old Nan Ebbe', "Good. I've buried enough people who went down to the fords. I'd got out of the habit."],
    ] : lastNight(c) ? [
      [null, "Old Nan Ebbe's door is shut, and her shawl is hung on it, the right way round."],
      [null, 'She went two nights ago, in her chair, between one complaint and the next. Hessa had told her she was too old for the capital. She had been going anyway.'],
    ] : [
      ['Old Nan Ebbe', "I'm told I'm too old for the next one. I'm told that by Hessa. I'm going anyway."],
    ]), after: (c) => { if (lastNight(c)) c.found.nanDoor = 1; } }, // Odile speaks of her only once the door has (fifth blind read)
    { id: 'tobin', name: 'Tobin the Drover', npc: true, at: [14, 15], when: home('Tobin the Drover'), draw: villager('rider', HOMESPUN), lines: (c) => [
      [null, c.s === 1 ? '"I saw the smoke first," says Tobin. "Me. Put that in whatever gets written. Somebody will write it. Somebody always ends up writing it down."' : '"The goat is not a war-goat," says Tobin, to the green at large, in the tone of a man who has had to say it before.'],
    ] },
    { id: 'jory', name: 'one of Jory\'s people', npc: true, at: [16, 14], when: (c) => c.s >= 1 && c.fate('b1') === 'fed', draw: villager('archer', HOMESPUN), lines: (c) => (lastNight(c) ? [
      ["Jory's forager", "Jory says if the capital keeps you, he'll come down and fetch you back. He says it like a joke. It isn't one."],
    ] : [
      [null, "One of the foragers from the road, in a borrowed shirt, pulling turnips. She doesn't look up."],
      [null, '"Maud counts the spoons," she says, at last. "Every night. In front of us. I\'d do the same."'],
      [null, '"They let us pull the turnips. They don\'t let us stand in the ring. Two winters, Hessa says, before a stranger speaks under the wisteria. She said it kindly. It\'s still two winters."'],
    ]) },
    // after Greywater: the town comes up the road to see how a hearing is done (siege.js, the counting-house)
    { id: 'tenants', name: "Greywater's tenants", npc: true, at: [5, 6], when: (c) => c.s >= 2, draw: villager('duelist', HOMESPUN), lines: (c) => (c.s === 2 ? [
      [null, 'Three tenants from Greywater, in their good coats, standing at the edge of the green as if it might be private.'],
      ['Greywater tenant', "We came to see how it's done. The hearing. Vantry's gone, and nobody at home knows who says what's whose."],
      ['wren', 'You stand in a ring. Whoever has something to say steps into it. Nobody sits.'],
      ['Greywater tenant', 'Nobody sits.'],
      [null, 'The three of them look at one another. The oldest writes it down.'],
      c.found.ledgers === 'burned' ? ['Greywater tenant', "The rolls burned with the counting-house, so nobody knows what anybody owes. Some call that a mercy. The ones who were owed call it something else."] : null,
    ] : [
      ['Greywater tenant', "Our first hearing gave the mill to the Corbys. There are eleven of them, and they all came. We held another, and the widow has it now."],
      ['Greywater tenant', "It took two hearings to learn that the loudest ring isn't the green. Some of us aren't sure the second one learned it either."],
      c.found.ledgers === 'burned'
        ? ['Greywater tenant', 'We had to go by what everybody remembered, without the rolls. It took three days. It held.']
        : ['Greywater tenant', 'Pim read out the rolls first, every name. Some of us had never heard our own.'],
    ]) },
    { id: 'pim', name: 'Pim Asher, the clerk', npc: true, at: [16, 9], when: (c) => c.s >= 2 && c.found.ledgers === 'saved', draw: villager('arcanist', ELDER), lines: (c) => (c.s === 2 ? [
      [null, "Pim Asher, Vantry's clerk, with the Greywater rolls under his arm, reading the tally post with professional disapproval."],
      ['Pim Asher', 'Vantry wrote Hollowmarch down as paid in full. Twice. Once in his own hand, and once in his steward\'s, in different years.'],
      ['Pim Asher', "I've told Hamo. He's cutting it on the post. He says it's the best line on there."],
    ] : [
      ['Pim Asher', "I'm to keep the rolls for Greywater while you're gone. Every name and every coin. I've never been trusted with anything I wasn't told to burn."],
    ]) },
    // the last night: whoever the company was kind to on the road (bands.js) comes up for it
    { id: 'ide', name: 'Ide Carrow', npc: true, at: [9, 12], when: (c) => lastNight(c) && c.fate('b3') === 'spared', draw: villager('warden', HOMESPUN), lines: () => [
      [null, 'Ide Carrow, of the Point road, with a basket of smoked fish over her shoulder.'],
      ['Ide Carrow', "The Point heard you were going to the capital. They sent fish. I'm to say it isn't tribute. It's fish."],
    ] },
    { id: 'marta', name: 'Marta Quell', npc: true, at: [16, 12], flip: true, when: (c) => lastNight(c) && c.fate('b6') === 'sent', draw: villager('rider', HOMESPUN), lines: () => [
      ['Marta Quell', "Wennick gave us the low fields. The children have a school, if you call a barn a school. We do."],
      ['Marta Quell', "We'll not take from anybody again. If that's worth anything as a promise, it's yours."],
    ] },
    { id: 'petra', name: 'Petra Voss', npc: true, at: [19, 12], flip: true, when: (c) => lastNight(c) && c.fate('b7') === 'hired', draw: villager('duelist', HOMESPUN), lines: () => [
      ['Petra Voss', 'Paid, fought, and still alive. The first two happen to deserters all the time. The third one never does.'],
      ['Petra Voss', "If the capital wants sheep-tracks, I know a few. That one's free."],
    ] },
    { id: 'reed', name: 'a Hollow Folk child', npc: true, at: [8, 10], when: (c) => lastNight(c) && c.fate('b5') === 'beaten' && !c.found.cartLost, draw: kid, lines: () => [
      [null, 'A Hollow Folk child in reed sandals, staring up at the wisteria with deep suspicion.'],
      [null, '"We don\'t meet under trees," says the child. "We meet on the water. You can\'t lie on the water. It moves."'],
    ] },
    // the quartermaster: the march's armoury, for coin (shop.js). Old road guard; still keeps the books.
    { id: 'hob', name: 'Hob Pellam, the quartermaster', npc: true, at: [5, 12], draw: villager('warden', ELDER), lines: (c) => [
      [null, c.seen && c.seen('hob') ? 'Hob Pellam, at his counter in the west cottage door.' : "In the west cottage door, behind a counter made of a door, sits Hob Pellam: quartermaster of the old road guard, and of nothing else for twelve years. The wall behind him is hung with blades."],
      ['Hob Pellam', c.s === 0 ? 'Going down to the fords? Then you want something sharper than hope. Coin first.' : 'Back again. The wall has changed. Have you?'],
      c.s === 2 ? ['Hob Pellam', "Your Greywater tenants carted half of Vantry's armoury up the road to sell me. I've called it restitution. They called it Tuesday."] : null,
      c.s >= 2 ? ['Hob Pellam', "In the old king's time a clerk came up from the capital every autumn and wrote down what we were owed. Never paid it. But he wrote it down, and you could hold them to the writing. Hessa's hearing can't make Vantry pay. A king could have. Say that at a hearing and see how far you get."] : null,
      c.s >= 1 && c.save.lastBuy ? ['Hob Pellam', `How's the ${nameOf(c.save.lastBuy)}? Bring it back if it bends. I'll swear it was like that when you bought it.`] : null,
    ], after: (c) => c.shop && c.shop() },
    { id: 'kid1', name: 'a child', npc: true, at: [7, 8], draw: kid, lines: (c) => [
      [null, lastNight(c) ? 'The children are playing at leaving. Everybody wants to be the company. Nobody wants to be the gate.' : c.s === 0 ? "Two children are playing at hearings. One of them is the boundary stone, and is taking it very seriously." : c.fate('b4') === 'joined' ? 'The children have stopped playing at Pennants and started playing at road guard. Nobody can agree who pays whom.' : 'The children are playing at the fords. Everybody wants to be Maud on the high bank.'],
    ] },
    { id: 'kid2', name: 'a child', npc: true, at: [9, 8], flip: true, draw: kid, lines: () => [[null, '"I\'m not allowed to talk," says the child. "I\'m a stone."']] },
  ],
  things: [
    { id: 'wisteria', name: 'the wisteria', at: [[12, 8], [13, 8]], lines: () => [
      [null, 'The old wisteria over the green, older than the hall and twice as stubborn. The households meet under it because it is dry under it, and because it belongs to nobody.'],
    ] },
    { id: 'post', name: 'the tally post', at: [[8, 7]], lines: (c) => [
      [null, "The tally post. Every claim made on Hollowmarch is cut into it, a notch a demand: Odo Brask's crown tax, though Odo has no crown. Lord Vantry's levy, from down the Greywater road. The old royal tithe, last asked for in the year the King died."],
      ['maud', "We pay whoever comes with the most spears, and notch the rest."],
      ['maud', "Hessa says the notches are so we remember who we owe. Hamo says they're so we remember who we don't."],
      c.s === 0 ? ['maud', "Odo came for it himself, in the spring. Sat on Hessa's wall eating her plums."] : null,
      c.s === 0 ? ['maud', "Said it wasn't a tax. It was the price of a quiet road, and somebody had to keep it quiet, with no king."] : null,
      c.s === 0 ? ['maud', "...He wasn't wrong about the road."] : null,
      c.found.hearing || c.s >= 1 ? [null, "Under the notches, newest of all and the only one in ink: the stone at the hawthorn, and a day's ploughing owed."] : null,
      c.s >= 1 ? [null, "Somebody has cut a line clean through Odo Brask's notches."] : null,
      c.s >= 2 && c.found.ledgers === 'saved' ? [null, "Under Lord Vantry's levy, in Hamo's careful hand: PAID IN FULL. TWICE. BY HIS OWN BOOKS."] : null,
    ] },
    { id: 'hall', name: "Lord Aubric's hall", at: [[12, 4], [13, 4]], lines: (c) => [
      [null, "Lord Aubric's hall. He died the winter after the Crown fell, with no son and no will, and his steward sealed the doors with his seal and rode off to find an heir. The steward has not come back either."],
      [null, 'The roof is in good repair. There are new slates in it.'],
      ['wren', 'Who mends it?'],
      ['maud', 'Everybody. In case.'],
      [null, 'The hall stands on a course of squared stone much finer than its walls, and a hand wider all round. The corner stone has a number cut in it, in strokes and crosses. The wall on top of it is a little crooked, as if whoever built it had not quite trusted what they were building on.'],
      lastNight(c) ? [null, "Tonight the doors stand open, and the seal lies in two pieces on the step. Inside, the hall smells of eleven years and fresh bread."] : null,
      c.w.has('tamsin') ? ['tamsin', "In the capital they'd call this march in rebellion. I've never met rebels who mend their lord's roof."] : null,
    ] },
    { id: 'well', name: 'the well', at: [[18, 7]], lines: (c) => [
      [null, "The well. The rota for cleaning it is carved on the windlass, and has been argued about for so long that the carving has worn past reading. They argue about that instead."],
      [null, 'The rim is worn into hollows, the shape of hands, all the way round.'],
      c.found.cityIn ? [null, "Wren looks at the rota again. Some of the marks under it are not names. She has seen them before, on every lintel in the city with no name, where somebody took a chisel to them. Nobody here knew to."] : null,
    ] },
    { id: 'blue', name: 'the blue stones', at: [[13, 6], [16, 10], [23, 7], [22, 5]], lines: (c) => [
      [null, 'A curve of blue stones, set flush in the grass and worn smooth. It runs round the well at a distance, under the wisteria, under a corner of the hall, and on beneath two cottage walls. In places a stone is missing, and there is a blue stone in the nearest wall instead.'],
      ['Hessa Mott', "You don't stand on the blue ones at a hearing. My mother didn't, and hers didn't. You just don't."],
      c.found.cityIn ? [null, 'In the city with no name the same ring goes round the well, whole, and the benches inside it all face in.'] : null,
    ] },
    { id: 'whetstone', name: "Hob's whetstone", at: [[7, 11]], lines: (c) => [
      [null, "The stone Hob Pellam sharpens on: a squared block lying on its side by his door, dished in the middle by fifty years of knives. Under the dish, too deep to grind away, someone cut a bird with its wings spread, and a mason's count beside it."],
      ['Hob Pellam', "Came out of the lane when they dug the drain. Best edge in the march. I don't ask a stone where it's been."],
      c.save.record && c.save.record.stone ? [null, "It is the same bird as the one under the lion and the star, on the old stone in Crownfall vale."] : null,
    ] },
    { id: 'bell', name: 'the bell', at: [[17, 11]], lines: () => [
      [null, "A ship's bell on a post, though Hollowmarch is a long way from the sea and nobody remembers why. It rings for fire, for raiders and for weddings, and you are expected to tell from the way it rings."],
    ] },
    { id: 'cairn', name: 'a cairn', at: [[15, 7]], when: (c) => (c.save.lost || []).length > 0, lines: (c) => [
      [null, `A cairn at the edge of the wisteria's shade, one stone for each: ${c.save.lost.join(', ')}. The children don't play on this side of the green.`],
      c.s >= 3 ? [null, 'Someone has put a sprig of fresh wisteria on every stone tonight. Nobody saw who.'] : null,
    ] },
    { id: 'stone', name: 'the boundary stone', at: [[12, 10]], when: before, lines: () => [
      [null, "The boundary stone, dragged up to the green on a sledge for the hearing. Under the moss someone cut a rook on one side and a fern on the other, a long time ago, when both families agreed which side was which."],
    ] },
  ],
};

export const ROOMS = { city: CITY, court: COURT, hollowmarch: HOLLOW };
