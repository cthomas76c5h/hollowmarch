// Avel, expanded (rules/wide-avel.js; docs/EXPANSION.md), painted natively at a tile pitch of T (20), in two lights:
// Sanctuary at dusk, and the Nine Lamps the next night. Redrawn for the eighth review ("a living religious community",
// not a park with four halls) with the architectural kit (art/kit20.js). The original's language stays: honey-pale old
// stone that never burned, the College's newer timber halls (each its own: the crown's hall under slate with its porch
// tower, the chapel-library under lead with its apse and bell-cote, the Veyrian hall under shingle, the east hall under
// thatch), soot where the first fire stopped, ink-blue scholars' doors, the reading-room lamp. What the scholars live
// by is drawn in at human scale: the cells against the north wall, the refectory with its chimney, the workshop and
// the storehouse, the herb garden by the north-west gate and the kitchen garden south of the halls, a well, the
// orchard they planted where the birch was cleared, vines on the east terraces, beehives, washing on a line, stalls
// inside the west gate, worn paths where people walk. The ground is kept quiet (the eighth review's hierarchy): the
// people on it, the lamps and the halls come first.
import * as K from './paintkit.js';
import * as A from './art/kit20.js';
import { ROWS, LAMP_ROWS, TW, TH } from './rules/wide-avel.js';
const HM = window.HM;
const { Pix, SHADE } = HM;
const h2 = K.h2;

/** the lamps still standing (rules/avmap.js LAMPS, carried): the two plinths and the great lamp over the stair-house */
const LAMPS = [[16, 6], [16, 16], [27, 11]];
/** the halls (their 'v' tiles), each drawn as its own building; the night leaves only two rooms of them */
const HALLS = [
  { x: 8, y: 4, w: 4, h: 3, roof: 'slate', ridge: 'x', door: 0.55, seed: 3 }, // the crown's hall
  { x: 9, y: 3, w: 2, h: 1, roof: 'tile', ridge: 'y', door: null, seed: 9, tower: true }, // its porch tower
  { x: 19, y: 4, w: 5, h: 3, roof: 'lead', ridge: 'x', door: 0.4, seed: 5, bell: true }, // the chapel-library
  { x: 21, y: 3, w: 2, h: 1, roof: 'lead', ridge: 'y', door: null, seed: 11, apse: true }, // its apse
  { x: 8, y: 16, w: 3, h: 3, roof: 'shingle', ridge: 'y', door: 0.5, seed: 7 }, // the Veyrian hall
  { x: 20, y: 16, w: 4, h: 2, roof: 'thatch', ridge: 'x', door: 0.3, seed: 13 }, // the east hall
];
/** the community's own buildings, on their '#' tiles (rules/wide-avel.js) */
const HOUSES = [
  { x: 13, y: 3, w: 3, h: 1, roof: 'tile', ridge: 'x', wall: 'plaster', cells: 3, seed: 21 }, // the cells
  { x: 2, y: 17, w: 4, h: 2, roof: 'shingle', ridge: 'x', wall: 'stone', door: 0.62, windows: 3, chimney: true, seed: 23, lit: true }, // the refectory
  { x: 9, y: 20, w: 3, h: 1, roof: 'thatch', ridge: 'x', wall: 'timber', door: 0.3, windows: 1, seed: 25 }, // the workshop
  { x: 21, y: 20, w: 2, h: 1, roof: 'tile', ridge: 'x', wall: 'stone', door: 0.5, windows: 0, seed: 27 }, // the storehouse
];

export function makeAvelWide(T = 20, { night = false } = {}) {
  const rows = night ? LAMP_ROWS : ROWS;
  const W = TW * T, H = TH * T, Q = (n) => Math.round((n * T) / 16);
  const px = (x) => x * T, py = (y) => y * T, cx = (x) => x * T + T / 2;
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const is = (x, y, set) => { const c = at(x, y); return c != null && set.includes(c); };
  const housed = (x, y) => HOUSES.some((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h && at(x, y) === '#');
  const dim = night ? -0.12 : 0;
  const STONE = 'oTFCh';

  function paint() {
    const p = new Pix(W, H);
    // ---------------------------------------------------------------- the ground: quiet, so what stands on it reads
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const x = Math.floor(X / T), y = Math.floor(Y / T), c = at(x, y) || '.';
      const n = K.vnoise(X, Y, 22) * 0.8 + K.vnoise(X, Y, 7, 3) * 0.2, lx = ((X - Y * 0.5) / W) * 0.08 + dim;
      if (STONE.includes(c)) { // the old stone: long slabs in a running bond, honey-pale, no scorch
        const row = (Y / 7) | 0, off = (row % 2) * 10, sx = (X + off) % 20, sy = Y % 7;
        p.set(X, Y, sx === 0 || sy === 0 ? 'x' : K.ramp(X, Y, 0.52 + (h2(((X + off) / 20) | 0, row) % 3) * 0.05 + (n - 0.5) * 0.15 + lx, ['v', 'v', 'V']));
        continue;
      }
      if (c === '-') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.2 + lx, ['x', 'q', 'x'])); continue; } // the walks: packed earth
      if (c === 'r') { p.set(X, Y, K.ramp(X, Y, 0.35 + (n - 0.5) * 0.25 + lx, ['k', 'I', 'I'])); continue; } // ash
      if (c === 's') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.2 + lx, ['u', 't', 't'])); continue; } // water
      if (c === 'f' || c === '.') { // grass; under the trees it darkens in soft patches, not tile squares
        const fx = X / T - 0.5, fy = Y / T - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0;
        const fv = (a, b) => (at(a, b) === 'f' ? 1 : 0);
        const wood = fv(x0, y0) * (1 - ax) * (1 - ay) + fv(x0 + 1, y0) * ax * (1 - ay) + fv(x0, y0 + 1) * (1 - ax) * ay + fv(x0 + 1, y0 + 1) * ax * ay;
        const under = wood + (K.vnoise(X, Y, 9, 5) - 0.5) * 0.7 + (K.vnoise(X, Y, 3, 8) - 0.5) * 0.2 > 0.5;
        if (under) { p.set(X, Y, K.ramp(X, Y, 0.38 + (n - 0.5) * 0.2 + lx, ['h', 'h', 'g'])); continue; }
      }
      p.set(X, Y,K.ramp(X, Y, 0.5 + (n - 0.5) * 0.22 + lx, ['g', 'g', 'G'])); // grass, kept short by feet and sheep
    }
    // the walks wear soft into the grass
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '-') for (const [dx, dy] of [[0, 1], [0, -1]]) if (is(x + dx, y + dy, '.f')) {
      for (let k = 0; k < T; k++) { const X = px(x) + k, d = h2(X, y) % 3; for (let j = 0; j < d; j++) p.set(X, dy === 1 ? py(y + 1) + j : py(y) - 1 - j, 'x'); }
    }
    // paths worn where people walk: to the halls' doors, the refectory, the cells, the gardens, the gates, the well
    const P = (pts) => A.path(p, pts.map(([x, y]) => [Math.round(x * T), Math.round(y * T)]), Q(2), { tone: ['x', 'q'], seed: pts.length });
    P([[3, 11.3], [3.4, 9.2], [2.6, 6.5]]); // the road to the north-west gate, through the herb garden's gate
    P([[4.5, 11.5], [4.2, 14.5], [4.5, 16.8]]); // to the refectory door
    P([[2.5, 16.5], [3.5, 14]]); // the south-west gate
    P([[10, 10.7], [10, 9], [10, 7.2]]); P([[10.5, 12.3], [10.5, 15.4]]); // to the west halls' doors
    P([[21.5, 10.6], [21.3, 7.3]]); P([[21.3, 12.4], [21.5, 15.6]]); // to the east halls'
    P([[14.5, 6.5], [14.5, 4.2]]); // up to the cells
    P([[10.6, 18.8], [10.5, 20.9]]); P([[6, 19.6], [9, 19.6], [10.5, 19.5]]); // past the workshop to the kitchen garden
    P([[22, 18.6], [22, 20.9]]); // to the storehouse
    // the terraces east of the stair-house step down toward the east road, and the vines are on them
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'h') {
      const X = px(x), Y = py(y);
      p.hline(X, X + T - 1, Y + T - 2, 'l'); p.hline(X, X + T - 1, Y + T - 1, 'i'); p.hline(X, X + T - 1, Y, 'V');
      for (let k = 2; k < T; k += 5) { p.vline(X + k, Y + 6, Y + T - 4, 'Q'); p.rect(X + k - 1, Y + 4, 4, 4, h2(x, k) % 3 ? 'h' : 'g'); if (h2(k, y) % 4 === 0 && !night) p.set(X + k + 1, Y + 6, 'A'); } // vines on their stakes
      p.hline(X, X + T - 1, Y + 5, 'x'); // the wire
    }
    // soot: where the first fire stopped, on the edge of the old stone
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (is(x, y, 'oTFC')) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (is(x + dx, y + dy, 'vrf')) {
      for (let k = 0; k < T; k++) for (let j = 0; j < 2; j++) {
        const X = px(x) + (dx === 1 ? T - 1 - j : dx === -1 ? j : k), Y = py(y) + (dy === 1 ? T - 1 - j : dy === -1 ? j : k);
        if (h2(X, Y) % (j ? 4 : 3)) p.set(X, Y, j ? 'k' : 'I');
      }
    }
    // the fire-pools: a stone kerb round still water
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 's') {
      const X = px(x), Y = py(y);
      p.rect(X, Y, T, 2, 'V'); p.rect(X, Y + T - 2, T, 2, 'x'); p.rect(X, Y, 2, T, 'V'); p.rect(X + T - 2, Y, 2, T, 'x');
      p.hline(X + 5, X + 9, Y + 7, 'U'); p.hline(X + 11, X + 13, Y + 12, 'T');
    }

    // ---------------------------------------------------------------- the gardens, the yard, the human things
    // the herb garden by the north-west gate, fenced in wattle against the goats
    for (const [x, y, w, h, crop] of [[3.3, 3.3, 1.5, 1.2, 'herbs'], [5.1, 3.3, 1.6, 1.2, 'flowers'], [3.3, 4.8, 1.5, 1.3, 'greens'], [5.1, 4.8, 1.6, 1.3, 'herbs']]) A.gardenBed(p, Math.round(x * T), Math.round(y * T), Math.round(w * T), Math.round(h * T), { crop, seed: x * 7 });
    A.fence(p, px(3) + 2, py(3) + 2, px(7) - 2, py(3) + 2, { kind: 'wattle', seed: 1 }); A.fence(p, px(7) - 2, py(3) + 4, px(7) - 2, py(6) + 4, { kind: 'wattle' });
    A.fence(p, px(3) + 2, py(6) + 6, px(3) + Q(10), py(6) + 6, { kind: 'wattle', seed: 2 }); A.fence(p, px(5), py(6) + 6, px(7) - 2, py(6) + 6, { kind: 'wattle', seed: 3 });
    for (const [x, y] of [[3.6, 2.9], [6.4, 6.1]]) A.beehive(p, Math.round(x * T), Math.round(y * T));
    A.well(p, px(5) + Q(6), py(8) + Q(6)); // the yard's well, where the paths meet
    A.bench(p, px(6) + 2, py(8) + Q(12), Q(10));
    // the kitchen garden south of the halls, rows of greens, and the washing out on a line by the refectory
    for (const [x, y, w, crop] of [[4.2, 20.2, 1.6, 'greens'], [6, 20.2, 1.6, 'bare'], [4.2, 21.3, 1.6, 'herbs'], [6, 21.3, 1.6, 'greens'], [7.8, 21.3, 1.4, 'greens']]) A.gardenBed(p, Math.round(x * T), Math.round(y * T), Math.round(w * T), Q(14), { crop, seed: x * 3 + y });
    A.fence(p, px(4), py(22) + Q(10), px(9) + Q(4), py(22) + Q(10), { kind: 'paling' });
    if (!night) A.washingLine(p, px(3) + 4, py(19) + Q(12), px(7) - 2, { seed: 5 });
    // the workshop's yard: a woodpile and a sawing-bench; sacks and barrels at the storehouse
    A.woodpile(p, px(8) + 2, py(20) + Q(6), Q(11)); A.bench(p, px(12) + 4, py(20) + Q(10), Q(9));
    for (const [x, y] of [[23.3, 20.4], [23.7, 21]]) A.barrel(p, Math.round(x * T), Math.round(y * T));
    A.sack(p, px(20) + Q(10), py(21) + Q(2)); A.sack(p, px(20) + Q(5), py(21) + Q(5));
    // stalls inside the west gate, where the road comes in (the College sells its copies and its honey)
    if (!night) { A.stall(p, px(4) + 2, py(9) + Q(4), { w: Q(14), awning: 'b', seed: 1 }); A.stall(p, px(5) + Q(4), py(13) + Q(5), { w: Q(13), awning: 'R', seed: 2 }); }
    else { A.barrel(p, px(4) + Q(6), py(9) + Q(10)); A.sack(p, px(6), py(13) + Q(10)); }
    A.cart(p, px(0) + 3, py(12) + Q(6), { seed: 4 });
    // benches round the plaza, a pot of something at the reading room's step
    A.bench(p, px(14) + 3, py(9) + Q(4), Q(10)); A.bench(p, px(19) + 3, py(13) + Q(9), Q(10));
    A.pot(p, px(18) + Q(4), py(12) + Q(4)); A.pot(p, px(15) + Q(12), py(10) + Q(4));

    // ---------------------------------------------------------------- walls: courses of the old stone, broken off
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '#' && !housed(x, y)) {
      const X = px(x), Y = py(y);
      for (let Yy = Y; Yy < Y + T; Yy++) for (let Xx = X; Xx < X + T; Xx++) p.set(Xx, Yy, (Yy - Y) % 5 === 0 ? 'x' : ((Xx - X + (((Yy - Y) / 5) | 0) % 2 * 5) % 10 === 0 ? 'l' : 'v'));
      if (!is(x, y - 1, '#')) for (let k = 0; k < T; k += 6) p.rect(X + k, Y, 4, 2 + (h2(x, k) % 3), 'V'); // broken-off tops
      if (!is(x, y + 1, '#') && at(x, y + 1) != null) p.tint(SHADE, (a, b) => b - (Y + T) < 3 + (h2(a, x) % 2), X, Y + T, X + T - 1, Y + T + 4);
      const ring = x === 2 || x === TW - 4 || y === 2 || y === TH - 2;
      if (ring) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (at(x + dx, y + dy) != null && !is(x + dx, y + dy, '#') && is(x - dx, y - dy, '#') && (dx === 0 ? !is(x - 1, y, '#') || !is(x + 1, y, '#') : true)) {
        const gx = X + (dx === 1 ? T - 7 : dx === -1 ? 1 : 6), gy = Y + (dy === 1 ? T - 8 : dy === -1 ? 1 : 6);
        p.rect(gx, gy - 3, 7, 9, 'V'); p.hline(gx - 1, gx + 7, gy - 4, 'w'); p.hline(gx - 1, gx + 7, gy - 3, 'x'); p.vline(gx + 6, gy - 2, gy + 5, 'x');
      }
    }

    // ---------------------------------------------------------------- trees: birch grown back in clumps, the orchard in rows
    const orchard = (x, y) => y >= 21 && y <= 23 && x >= 9 && x <= 20; // where the birch was cleared and fruit planted
    const trees = [];
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'f') {
      const s = h2(x * 5, y * 7);
      if (orchard(x, y)) { trees.push({ X: px(x) + Q(8), Y: py(y) + Q(7), r: Q(5), kind: 'fruit', s }); continue; }
      const n = 1 + (s % 3); // birch come in ones, twos and threes, never on a grid
      for (let k = 0; k < n; k++) trees.push({ X: px(x) + 3 + (h2(s, k) % (T - 6)), Y: py(y) + 2 + (h2(k, s) % (T - 8)), r: 3 + (h2(s + k, 5) % 4), kind: 'birch', s: s + k });
    }
    trees.sort((a, b) => a.Y - b.Y);
    for (const t of trees) {
      if (t.kind === 'fruit') {
        K.shadowBlob(p, t.X - 2, t.Y + 6, t.r + 2, 3);
        p.vline(t.X, t.Y, t.Y + Q(8), 'Q'); p.set(t.X + 1, t.Y + Q(8), 'Q');
        K.leafClump(p, t.X, t.Y, t.r, { seed: t.s });
        if (!night) for (let k = 0; k < 4; k++) p.set(t.X - t.r + 1 + (h2(t.s, k) % (t.r * 2 - 1)), t.Y - t.r + 2 + (h2(k, t.s) % (t.r * 2 - 2)), k % 2 ? 'R' : 'S'); // apples
        continue;
      }
      const tall = 8 + t.r * 2;
      for (let j = 0; j < tall; j++) { p.set(t.X, t.Y + j, j % 4 === 1 ? 'k' : 'w'); if (t.r > 4) p.set(t.X + 1, t.Y + j, j % 3 === 2 ? 'I' : 'm'); }
      K.leafClump(p, t.X + 1, t.Y + 1, t.r + 1, { seed: t.s, cool: true });
    }

    // ---------------------------------------------------------------- the halls: each its own building
    for (const b of HALLS) {
      const tiles = []; for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) tiles.push(at(x, y));
      if (night && tiles.every((c) => c === 'r')) continue; // burned: the ash is drawn below
      if (night) continue; // only single rooms stand the next night, drawn below
      const X = px(b.x), Y = py(b.y) - Q(4), w = b.w * T, h = b.h * T + Q(4);
      if (b.tower) { A.building(p, X + 2, Y - Q(6), w - 4, h + Q(6), { roof: b.roof, ridge: b.ridge, wall: 'stone', front: Q(9), door: null, windows: 1, seed: b.seed }); continue; }
      if (b.apse) { A.building(p, X + 2, Y, w - 4, h, { roof: b.roof, ridge: b.ridge, wall: 'stone', front: Q(6), door: null, windows: 1, seed: b.seed }); continue; }
      A.building(p, X, Y, w, h, { roof: b.roof, ridge: b.ridge, wall: 'timber', front: Q(9), door: b.door, windows: b.w, seed: b.seed, paint: 'B' });
      if (b.bell) { const bx = X + Math.round(w * 0.75), by = Y + 2; p.rect(bx - 3, by - 7, 7, 8, 'v'); p.rect(bx - 2, by - 5, 5, 4, 'K'); p.set(bx, by - 3, 'y'); p.poly([[bx - 4, by - 7], [bx, by - 11], [bx + 4, by - 7]], 'n'); } // the bell-cote
    }
    // the ash the first night left: charred posts standing out of it, a scatter of black, the line of the old eaves
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'r') {
      const X = px(x), Y = py(y), s = h2(x, y);
      for (let k = 0; k < 14; k++) p.set(X + (h2(s, k) % T), Y + (h2(k, s) % T), k % 3 ? 'K' : 'l'); // char and grey ash
      // the stone footings survive where the timber walls stood
      if (!is(x, y - 1, 'vr')) { p.hline(X, X + T - 1, Y, 'l'); p.hline(X, X + T - 1, Y + 1, 'x'); }
      if (!is(x, y + 1, 'vr')) { p.hline(X, X + T - 1, Y + T - 2, 'l'); p.hline(X, X + T - 1, Y + T - 1, 'k'); }
      if (!is(x - 1, y, 'vr')) { p.vline(X, Y, Y + T - 1, 'l'); p.vline(X + 1, Y, Y + T - 1, 'x'); }
      if (!is(x + 1, y, 'vr')) { p.vline(X + T - 2, Y, Y + T - 1, 'l'); p.vline(X + T - 1, Y, Y + T - 1, 'k'); }
      // a fallen beam, a charred post still standing, and the odd ember
      if (s % 2 === 0) { const y0 = Y + 4 + (s % 7), y1 = Y + T - 5 - (s % 5); p.line(X + 3, y0, X + T - 4, y1, 'K'); p.line(X + 3, y0 - 1, X + T - 4, y1 - 1, 'p'); }
      if (s % 3 === 0) { p.vline(X + 4 + (s % 9), Y + 2, Y + T - 5, 'K'); p.set(X + 5 + (s % 9), Y + 2, 'I'); }
      if (s % 4 === 1) { p.set(X + 6 + (s % 7), Y + 9 + (s % 5), 'D'); p.set(X + 7 + (s % 7), Y + 9 + (s % 5), 'E'); }
    }
    // the rooms still standing in the ash: roof on, the door shut on whoever is inside, a line of light under it
    if (night) for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'v') {
      const X = px(x), Y = py(y) - Q(3);
      A.building(p, X + 1, Y, T - 2, T + Q(3), { roof: 'slate', ridge: 'x', wall: 'timber', front: Q(9), door: 0.5, windows: 0, seed: x * 7 + y, paint: 'B' });
      p.hline(X + Q(7), X + Q(10), py(y) + T - 2, 'E');
    }
    // the community's own buildings
    for (const b of HOUSES) {
      const X = px(b.x), Y = py(b.y) - Q(4), w = b.w * T, h = b.h * T + Q(4);
      if (b.cells) { // a range of cells under one roof, a door to each
        A.building(p, X, Y, w, h, { roof: b.roof, ridge: b.ridge, wall: b.wall, front: Q(9), door: null, windows: 0, seed: b.seed });
        for (let k = 0; k < b.cells; k++) { A.door(p, X + Math.round(((k + 0.5) * w) / b.cells) - 2, Y + h - Q(9) + 2, { w: 4, h: Q(9) - 3, paint: 'B' }); }
        continue;
      }
      A.building(p, X, Y, w, h, { roof: b.roof, ridge: b.ridge, wall: b.wall, front: Q(9), door: b.door, windows: b.windows, chimney: b.chimney, lit: night ? false : b.lit, seed: b.seed, paint: 'Q' });
    }

    // ---------------------------------------------------------------- plinths, the reading room, the stair-house
    const plinth = (x, y, lit) => {
      const X = cx(x), Y = py(y) + Q(10);
      A.shadow(p, [[X - 9, Y + 1], [X + 3, Y + 1], [X + 1, Y + 6], [X - 11, Y + 6]]);
      p.rect(X - 5, Y - 2, 11, 6, 'V'); p.hline(X - 5, X + 5, Y + 4, 'x');
      p.vline(X, Y - 13, Y - 3, 'y'); p.rect(X - 2, Y - 17, 5, 5, lit ? 'F' : 'I'); p.set(X, Y - 18, 'y');
      if (lit) { K.warmPool(p, X, Y - 10, 12, 0.9); p.set(X, Y - 15, 'E'); }
    };
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      const c = at(x, y);
      if (c === 'T') plinth(x, y, false);
      if (c === 'F') { // the reading room: a low old building under a stone roof, one window lit
        const X = px(x), Y = py(y) - Q(3);
        A.building(p, X + 1, Y, T - 2, T + Q(3), { roof: 'slate', ridge: 'y', wall: 'ashlar', front: Q(8), door: null, windows: 0, seed: 31 });
        A.casement(p, X + Q(6), Y + T + Q(3) - Q(7), { w: 5, h: 4, lit: true }); K.warmPool(p, X + T / 2, py(y) + T + 2, 16, 1);
      }
      if (c === 'C') { // the stair-house: older still, square, a sun-disc over a door that opens downward
        const X = px(x), Y = py(y); p.rect(X + 1, Y - 4, T - 2, T + 3, 'V'); for (let j = 0; j < T + 2; j += 5) p.hline(X + 1, X + T - 2, Y - 4 + j, 'v');
        p.vline(X + T - 2, Y - 4, Y + T - 2, 'x'); p.hline(X + 1, X + T - 2, Y - 4, 'w'); p.hline(X, X + T - 1, Y + T - 1, 'k');
        p.rect(X + 6, Y + 10, 8, 9, 'K'); for (let j = 0; j < 3; j++) p.hline(X + 7, X + 12, Y + 12 + j * 2, 'I');
        K.sunStone(p, X + 10, Y + 3, 3);
      }
    }
    if (night) for (const [x, y] of LAMPS) if (at(x, y) === 'C') K.warmPool(p, cx(x), py(y) + 8, 10, 0.4);
    K.vignette(p, night ? 44 : 26);
    return p;
  }

  let cv = null;
  function draw(c) {
    if (!cv) { cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint().draw(cv.getContext('2d')); }
    c.drawImage(cv, 0, 0);
  }
  return {
    T, W, H, draw, front: () => {},
    ambience: night
      ? { wind: 0.2, lights: [{ x: cx(17), y: cx(11) + Q(2), r: Q(14), c: 'E', flicker: 0.4 }, { x: cx(3) + Q(6), y: py(18) + Q(6), r: Q(8), c: 'E', flicker: 0.2 }] }
      : { wind: 0.4, smoke: [[px(3) + Q(10), py(17) - Q(6)], [cx(26), py(4)], [cx(26), py(17)]], lights: [{ x: cx(17), y: cx(11) + Q(2), r: Q(18), c: 'E', flicker: 0.3 }] },
    focus: night ? [cx(17) - 200, cx(11) - 112] : [0, cx(11) - 112],
  };
}
