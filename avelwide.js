// Avel, expanded (rules/wide-avel.js; docs/EXPANSION.md), painted natively at a tile pitch of T (20), in two lights:
// Sanctuary at dusk, and the Nine Lamps the next night. The original's hand (avel.js) and its language, the record and
// its erasure: honey-pale old stone in a running bond far older than anything Avarran, that never burned; the College's
// newer halls in dark timber with shelves to the roof (and, the next night, their ash); twenty years of birch grown up
// through the rest; soot exactly where the first fire stopped, at the edge of the old stone; ink-blue scholars' doors;
// one warm light, the reading-room lamp. New at this size: the College's ring of old stone, broken, with its gates; the
// yards and the foundations in them; the fire-pools; the terraces stepping down east of the stair-house. Each is drawn
// for its tiles at 20 px, not scaled up.
import * as K from './paintkit.js';
import { ROWS, LAMP_ROWS, TW, TH } from './rules/wide-avel.js';
const HM = window.HM;
const { Pix, SHADE } = HM;
const h2 = K.h2;

/** the lamps still standing (rules/avmap.js LAMPS, carried): the two plinths and the great lamp over the stair-house */
const LAMPS = [[16, 5], [16, 17], [27, 11]];

export function makeAvelWide(T = 20, { night = false } = {}) {
  const rows = night ? LAMP_ROWS : ROWS;
  const W = TW * T, H = TH * T, Q = (n) => Math.round((n * T) / 16);
  const px = (x) => x * T, py = (y) => y * T;
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const is = (x, y, set) => { const c = at(x, y); return c != null && set.includes(c); };
  const dim = night ? -0.14 : 0;
  const STONE = 'oTFCh';

  function paint() {
    const p = new Pix(W, H);
    // ---------------------------------------------------------------- the ground
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const x = Math.floor(X / T), y = Math.floor(Y / T), c = at(x, y) || '.';
      const n = K.vnoise(X, Y, 15) * 0.7 + K.vnoise(X, Y, 5, 3) * 0.3, lx = ((X - Y * 0.5) / W) * 0.12 + dim;
      if (STONE.includes(c)) { // the old stone: long slabs in a running bond, honey-pale, no scorch
        const row = (Y / 6) | 0, off = (row % 2) * 9, sx = (X + off) % 18, sy = Y % 6;
        p.set(X, Y, sx === 0 || sy === 0 ? 'x' : K.ramp(X, Y, 0.5 + (h2(((X + off) / 18) | 0, row) % 4) * 0.04 + (n - 0.5) * 0.35 + lx, ['x', 'v', 'v', 'V', 'w']));
        continue;
      }
      if (c === '-') { p.set(X, Y, K.ramp(X, Y, 0.42 + (n - 0.5) * 0.5 + lx, ['q', 'x', 'x', 'v'])); continue; } // the walks: packed earth over stone
      if (c === 'v' || c === 'r') { p.set(X, Y, K.ramp(X, Y, 0.35 + (n - 0.5) * 0.4 + lx, c === 'r' ? ['k', 'I', 'i', 'I'] : ['Q', 'q', 'q', 'p'])); continue; } // timber halls (and, after, their ash)
      if (c === '#') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.4 + lx, ['I', 'i', 'l', 'x'])); continue; } // ruined walls: grey rubble on honey footings
      if (c === 's' || c === '~') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.4 + lx, ['u', 't', 'T'])); continue; } // water
      p.set(X, Y, K.ramp(X, Y, 0.42 + (n - 0.5) * 0.5 + lx, ['h', 'g', 'g', 'G'])); // grass, and the ground under the birch
    }
    // the walks wear soft at their edges: a ragged lip of earth into the grass
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '-') for (const [dx, dy] of [[0, 1], [0, -1]]) if (is(x + dx, y + dy, '.f')) {
      for (let k = 0; k < T; k++) { const X = px(x) + k, d = 1 + (h2(X, y) % 3); for (let j = 0; j < d; j++) p.set(X, dy === 1 ? py(y + 1) + j : py(y) - 1 - j, (h2(X, j) % 3) ? 'q' : 'x'); }
    }
    // the terraces east of the stair-house step down toward the east road: a shadowed riser at the foot of each course
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'h') {
      const X = px(x), Y = py(y);
      p.hline(X, X + T - 1, Y + T - 2, 'l'); p.hline(X, X + T - 1, Y + T - 1, 'i');
      p.hline(X, X + T - 1, Y, 'w');
      if (h2(x, y) % 3 === 0) { p.set(X + 4 + (h2(y, x) % 10), Y + T - 3, 'g'); p.set(X + 5 + (h2(y, x) % 10), Y + T - 3, 'G'); } // a tuft in the joint
    }
    // soot: where the first fire stopped, on the edge of the old stone (the evidence, laid down plainly)
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (is(x, y, 'oTFC')) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (is(x + dx, y + dy, 'vrf')) {
      for (let k = 0; k < T; k++) for (let j = 0; j < 2; j++) {
        const X = px(x) + (dx === 1 ? T - 1 - j : dx === -1 ? j : k), Y = py(y) + (dy === 1 ? T - 1 - j : dy === -1 ? j : k);
        if (h2(X, Y) % (j ? 4 : 3)) p.set(X, Y, j ? 'k' : 'I');
      }
    }
    // the fire-pools: a stone kerb round still water, a glint
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 's') {
      const X = px(x), Y = py(y);
      p.rect(X, Y, T, 2, 'x'); p.rect(X, Y + T - 2, T, 2, 'l'); p.rect(X, Y, 2, T, 'x'); p.rect(X + T - 2, Y, 2, T, 'l');
      p.hline(X + 5, X + 9, Y + 7, 'U'); p.hline(X + 11, X + 13, Y + 12, 'T');
    }

    // ---------------------------------------------------------------- the halls: dark timber, shelf-lines, a blue door
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'v') {
      const X = px(x), Y = py(y);
      for (let j = 2; j < T; j += 4) p.hline(X + 1, X + T - 2, Y + j, 'Q'); // the shelves, seen through the gaps in the boards
      for (let k = 3; k < T; k += 5) p.vline(X + k, Y, Y + T - 1, 's');
      if (!is(x, y - 1, 'v')) { p.hline(X, X + T - 1, Y, 'p'); p.hline(X, X + T - 1, Y + 1, 'q'); p.hline(X, X + T - 1, Y + 2, 'Q'); } // the eaves
    }
    // one scholar's door to each hall, ink-blue, in the middle of the side facing the walk
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'v' && !is(x, y + 1, 'v') && is(x - 1, y, 'v') && !is(x - 2, y, 'v')) {
      const D = px(x) + T - Q(3), Y = py(y); p.rect(D, Y + T - Q(8), Q(6), Q(8), 'B'); p.vline(D, Y + T - Q(8), Y + T - 1, 'b'); p.hline(D, D + Q(6) - 1, Y + T - Q(8), 'b');
    }
    // the ash the first night left: charred posts standing out of it, a scatter of black
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'r') {
      const X = px(x), Y = py(y), s = h2(x, y);
      if (s % 3 === 0) { p.vline(X + 4 + (s % 9), Y + 3, Y + T - 4, 'K'); p.set(X + 5 + (s % 9), Y + 3, 'k'); }
      for (let k = 0; k < 6; k++) p.set(X + (h2(s, k) % T), Y + (h2(k, s) % T), k % 2 ? 'I' : 'K');
      if (!is(x, y - 1, 'vr')) p.hline(X, X + T - 1, Y, 'k');
    }
    // the rooms still standing in the ash: a hall's room, roof on, the door shut on whoever is inside
    if (night) for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'v') {
      const X = px(x), Y = py(y);
      p.rect(X + 2, Y + Q(5), T - 4, T - Q(5), 'Q'); p.hline(X + 1, X + T - 2, Y + Q(4), 'p'); p.hline(X + 1, X + T - 2, Y + Q(4) + 1, 'q');
      p.rect(X + T / 2 - 3, Y + T - Q(7), 6, Q(7), 'B'); p.vline(X + T / 2 - 3, Y + T - Q(7), Y + T - 1, 'b');
    }

    // ---------------------------------------------------------------- walls: courses of the old stone, broken off
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '#') {
      const X = px(x), Y = py(y);
      for (let j = 0; j < T; j += 5) p.hline(X, X + T - 1, Y + j, 'x');
      for (let j = 0; j < T; j += 5) for (let k = ((j / 5) % 2) * 5; k < T; k += 10) p.vline(X + k, Y + j, Y + j + 4, 'l'); // the bond
      if (!is(x, y - 1, '#')) for (let k = 0; k < T; k += 6) p.rect(X + k, Y, 4, 2 + (h2(x, k) % 3), 'v'); // broken-off tops
      // the wall's shadow on the ground south of it
      if (!is(x, y + 1, '#') && at(x, y + 1) != null) p.tint(SHADE, (a, b) => b - (Y + T) < 3 + (h2(a, x) % 2) && K.dither(a, b, 0.6), X, Y + T, X + T - 1, Y + T + 4);
      // a gate's piers: where the wall ends at an opening, a taller pier with a capstone
      const ring = x === 2 || x === TW - 4 || y === 2 || y === TH - 2; // the College's ring (its gates), not a hall's side-walls
      if (ring) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (at(x + dx, y + dy) != null && !is(x + dx, y + dy, '#') && is(x - dx, y - dy, '#') && (dx === 0 ? !is(x - 1, y, '#') || !is(x + 1, y, '#') : true)) {
        const cx = X + (dx === 1 ? T - 7 : dx === -1 ? 1 : 6), cy = Y + (dy === 1 ? T - 8 : dy === -1 ? 1 : 6);
        p.rect(cx, cy - 3, 7, 9, 'V'); p.hline(cx - 1, cx + 7, cy - 4, 'w'); p.hline(cx - 1, cx + 7, cy - 3, 'x'); p.vline(cx + 6, cy - 2, cy + 5, 'x');
      }
    }
    // ---------------------------------------------------------------- birch: white trunks, pale leaves, twenty years of them
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'f') {
      const X = px(x) + 4 + (h2(x, y) % 10), Y = py(y) + 3;
      for (let j = 0; j < 14; j++) { p.set(X, Y + j, j % 4 === 1 ? 'k' : 'w'); p.set(X + 1, Y + j, j % 3 === 2 ? 'I' : 'm'); }
      K.leafClump(p, X + 1, Y + 1, 6, { seed: x * 13 + y, cool: true });
      if (h2(y, x) % 2) { const X2 = px(x) + 15 - (h2(x, y) % 6); for (let j = 5; j < 17; j++) p.set(X2, py(y) + j, j % 4 ? 'm' : 'k'); K.leafClump(p, X2, py(y) + 5, 3, { seed: x + y * 7, cool: true }); }
    }
    // ---------------------------------------------------------------- the yards: foundations that never burned, and what lies on them
    for (const [x, y, len] of [[4, 4, 11], [4, 18, 9], [20, 9, 12], [10, 20, 13]]) if (at(x, y) === 'o') K.columnDrum(p, px(x) + 4, py(y) + 7, len);
    for (const [x, y] of [[5, 5], [21, 13], [5, 17], [22, 20]]) if (at(x, y) === 'o') K.sunStone(p, px(x) + 10, py(y) + 10, 4);
    // star-flowers in the grass of the yards, a few
    for (let y = 3; y < 24; y++) for (let x = 3; x < 28; x++) if (at(x, y) === '.' && h2(x * 3, y) % 9 === 0) K.flowers(p, px(x) + 4 + (h2(x, y) % 11), py(y) + 5 + (h2(y, x) % 10), h2(x, y) % 2);

    // ---------------------------------------------------------------- plinths, the reading room, the stair-house
    const plinth = (x, y, lit) => {
      const X = px(x) + T / 2, Y = py(y) + Q(10);
      p.rect(X - 5, Y - 2, 11, 6, 'V'); p.hline(X - 5, X + 5, Y + 4, 'x');
      p.vline(X, Y - 13, Y - 3, 'y'); p.rect(X - 2, Y - 17, 5, 5, lit ? 'F' : 'I'); p.set(X, Y - 18, 'y');
      if (lit) { K.warmPool(p, X, Y - 10, 12, 0.9); p.set(X, Y - 15, 'E'); }
    };
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      const c = at(x, y);
      if (c === 'T') plinth(x, y, false);
      if (c === 'F') { // the reading room: a low old building with one window lit
        const X = px(x), Y = py(y); p.rect(X + 1, Y + 2, T - 2, T - 3, 'v'); p.hline(X, X + T - 1, Y + 1, 'V'); p.hline(X, X + T - 1, Y + 2, 'w'); p.hline(X + 1, X + T - 2, Y + T - 2, 'x');
        for (let j = Y + 5; j < Y + T - 2; j += 4) p.hline(X + 1, X + T - 2, j, 'x');
        p.rect(X + 6, Y + 7, 7, 7, 'F'); p.vline(X + 9, Y + 7, Y + 13, 'E'); p.hline(X + 6, X + 12, Y + 10, 'E'); K.warmPool(p, X + 9, Y + 15, 16, 1);
      }
      if (c === 'C') { // the stair-house: older still, square, a sun-disc over a door that opens downward
        const X = px(x), Y = py(y); p.rect(X + 1, Y + 1, T - 2, T - 2, 'V'); for (let j = 4; j < T - 1; j += 5) p.hline(X + 1, X + T - 2, Y + j, 'v');
        p.vline(X + T - 2, Y + 1, Y + T - 2, 'x'); p.hline(X + 1, X + T - 2, Y + 1, 'w');
        p.rect(X + 6, Y + 10, 8, 9, 'K'); p.hline(X + 6, X + 13, Y + 10, 'k'); for (let j = 0; j < 3; j++) p.hline(X + 7, X + 12, Y + 12 + j * 2, 'I'); // the steps going down inside
        K.sunStone(p, X + 10, Y + 5, 3);
      }
    }
    if (night) for (const [x, y] of LAMPS) if (at(x, y) === 'C') K.warmPool(p, px(x) + T / 2, py(y) + 8, 10, 0.4); // the stair-house's great lamp, cold
    K.vignette(p, night ? 48 : 30);
    return p;
  }

  let cv = null;
  function draw(c) {
    if (!cv) { cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint().draw(cv.getContext('2d')); }
    c.drawImage(cv, 0, 0);
  }
  const rr = (x) => x * T + T / 2;
  return {
    T, W, H, draw, front: () => {},
    ambience: night
      ? { wind: 0.2, lights: [{ x: rr(17), y: rr(11) + Q(2), r: Q(14), c: 'E', flicker: 0.4 }] }
      : { wind: 0.4, smoke: [[rr(26), py(4)], [rr(26), py(17)]], lights: [{ x: rr(17), y: rr(11) + Q(2), r: Q(18), c: 'E', flicker: 0.3 }] },
    focus: night ? [rr(17) - 200, rr(11) - 112] : [0, rr(11) - 112],
  };
}
