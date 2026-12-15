// The Upper Ferry (Thale's exile), expanded (rules/wide-exile.js; docs/EXPANSION.md), painted natively at a tile pitch
// of T (20). The original's hand (ferry.js), recomposed on the bigger ground: a cold slate dawn on the Hollow where it comes
// down out of the mountains; rust bracken on the hills; alders down to the bank road; one grey stone house with a turf
// roof, its woodpile stacked as squarely as a court ledger; on a line by the door, the only colour of the old life, an
// oxblood chamberlain's coat aired and never worn. One warm light: the ferry lantern at the landing, where the rope goes
// over the water. New: the gorge the river comes out of, the glen and the mountain path behind the house, the high
// pasture with its old fold, the hill country to the south. Every house, cairn and tree is drawn for its tiles at this
// size, not scaled up.
import * as K from './paintkit.js';
import { ROWS as rows, TW, TH, HOUSE, LANDING, BEACON, BYRE } from './rules/wide-exile.js';
const HM = window.HM;

export function makeFerryWide(T = 20) {
  const W = TW * T, H = TH * T, k16 = T / 16, Q = (n) => Math.round(n * k16);
  const px = (x) => Math.round(x * T), py = (y) => Math.round(y * T);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const h2 = K.h2;
  // the tile under a pixel, its edges loosened by noise so the ground reads as land, not as a board
  const loose = (X, Y) => {
    const jx = (K.vnoise(X, Y, 9, 5) - 0.5) * Q(9), jy = (K.vnoise(X, Y, 9, 11) - 0.5) * Q(9);
    return at(Math.max(0, Math.min(TW - 1, Math.floor((X + jx) / T))), Math.max(0, Math.min(TH - 1, Math.floor((Y + jy) / T)))) || '.';
  };
  // how deep into the mountains a tile is (steps to open ground), and both as smooth fields over the pixels (bilinear
  // between tile centres), so the rock has a skyline and not a staircase
  const DEEP = rows.map((r, y) => [...r].map((c, x) => { if (c !== 'M') return 0; let d = 1; for (; d < 6; d++) { let open = false; for (let j = -d; j <= d && !open; j++) for (let i = -d; i <= d; i++) { const t = at(x + i, y + j); if (t && t !== 'M' && Math.abs(i) + Math.abs(j) <= d) { open = true; break; } } if (open) break; } return d; }));
  const smooth = (fn) => (X, Y) => { const fx = X / T - 0.5, fy = Y / T - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), u = fx - x0, v = fy - y0;
    const g = (x, y) => fn(Math.max(0, Math.min(TW - 1, x)), Math.max(0, Math.min(TH - 1, y)));
    return g(x0, y0) * (1 - u) * (1 - v) + g(x0 + 1, y0) * u * (1 - v) + g(x0, y0 + 1) * (1 - u) * v + g(x0 + 1, y0 + 1) * u * v; };
  const massAt = smooth((x, y) => (rows[y][x] === 'M' ? 1 : 0)), deepAt = smooth((x, y) => DEEP[y][x]);
  const rock = (X, Y) => massAt(X, Y) + (K.vnoise(X, Y, 7, 21) - 0.5) * 0.45 > 0.5;
  const ROPE_X = px(LANDING[0]) + Q(8);
  const LAMP = [px(LANDING[0]) + Q(13), py(LANDING[1]) - Q(2)];

  function paint() {
    const p = new HM.Pix(W, H);
    // ---------------------------------------------------------------- the ground: dawn light from the east, off the snow
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const n = K.vnoise(X, Y, 14) * 0.7 + K.vnoise(X, Y, 5, 3) * 0.3, lx = ((X - W / 2) / W) * 0.12;
      const tile = at(Math.floor(X / T), Math.floor(Y / T)), sharp = tile === '~' ? '~' : rock(X, Y) && (tile === 'M' || massAt(X, Y) > 0.3) ? 'M' : tile === 'M' ? 'h' : null, c = sharp || loose(X, Y);
      if (sharp === '~') { // the Hollow, fast and dark under the mountains; the current in pale threads, quickening toward the gorge
        const fast = Math.max(0, 1 - Math.abs(X - px(19)) / Q(90)), thread = (h2((X / (9 - fast * 4)) | 0, Y) % 23 === 0) || ((X + Y * 3 + ((Y * 7) % 11)) % (29 - Math.round(fast * 12)) === 0);
        p.set(X, Y, thread ? 'T' : K.ramp(X, Y, 0.36 + (n - 0.5) * 0.35 + lx + fast * 0.08, ['k', 'u', 'u', 't'])); continue;
      }
      if (sharp === 'M') { // the range's floor between the peaks: dark slate, quiet (the peaks are drawn over it)
        p.set(X, Y, K.ramp(X, Y, 0.3 + (n - 0.5) * 0.3 + lx, ['k', 'I', 'I', 'i'])); continue;
      }
      if (c === '-') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.45 + lx, ['q', 'x', 'x', 'v'])); continue; } // the bank road: packed earth
      if (c === 'h') { p.set(X, Y, K.ramp(X, Y, 0.42 + (n - 0.5) * 0.6 + lx, ['s', 'r', 'h', 'R', 'g'])); continue; } // rust bracken through thin grass
      if (c === 'f') { p.set(X, Y, K.ramp(X, Y, 0.3 + (n - 0.5) * 0.4 + lx, ['k', 'u', 'h', 'r'])); continue; } // the alder floor, dark and leafy
      p.set(X, Y, K.ramp(X, Y, 0.42 + (n - 0.5) * 0.5 + lx, ['u', 'h', 'g', 'g', 'G'])); // meadow, cold-green in the morning
    }
    // the bank: shingle where the meadow meets the river, and the cliff-foot where the mountains do
    for (let X = 0; X < W; X++) for (let Y = 1; Y < H; Y++) {
      const here = at(Math.floor(X / T), Math.floor(Y / T)), above = at(Math.floor(X / T), Math.floor((Y - 1) / T));
      if (here !== '~' && here !== 'M' && above === '~') { for (let k = 0; k < Q(3); k++) p.set(X, Y + k, h2(X, k) % 3 ? 'x' : 'v'); if (h2(X, 2) % 4 === 0) p.set(X, Y + Q(3), 'x'); }
      if (here !== '~' && !rock(X, Y) && rock(X, Y - 1) && (here === 'M' || massAt(X, Y - 1) > 0.3)) { p.set(X, Y, 'k'); p.set(X, Y + 1, h2(X, Y) % 2 ? 'I' : p.get(X, Y + 1)); } // the cliff-foot's shadow
    }
    // the peaks: one to a mountain tile, back to front, as at Crownfall: the west face in shadow, the east taking the
    // dawn, a ridge line, and old snow only on the tops deep in the range
    { const peaks = [];
      for (let y = 0; y < rows.length; y++) for (let x = 0; x < rows[0].length; x++) if (at(x, y) === 'M') peaks.push([x, y, DEEP[y][x]]);
      peaks.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
      for (const [x, y, d] of peaks) {
        const hh = h2(x * 31, y * 17), big = d >= 3 && hh % 2 === 0; // the range's own rhythm: big peaks deep in, small ones on the shoulders
        if (!big && d >= 3 && hh % 3) continue; // deep in, not every tile raises its own peak: the big ones carry it
        const k = big ? 1.7 : 0.8 + d * 0.12, X = x * T + ((hh >> 3) % Q(10)) - Q(5), Y = y * T + ((hh >> 6) % Q(6)) - Q(3);
        const ax = X + Q(8), ay = Y + Q(16) - Math.round(Q(19) * k), base = Y + Q(17), wl = Math.round(Q(15) * k), wr = Math.round(Q(17) * k);
        p.poly([[ax - wl, base], [ax, ay], [ax + wr, base]], 'i'); // the lit east face
        p.poly([[ax - wl, base], [ax, ay], [ax + Math.round(wr * 0.15), base]], 'I'); // the west face, in shadow
        p.poly([[ax - Math.round(wl * 0.6), base], [ax - 1, ay + Math.round((base - ay) * 0.45)], [ax - Math.round(wl * 0.1), base]], 'k'); // a gully
        p.line(ax + 1, ay + 1, ax + Math.round(wr * 0.45), base - Q(2), 'l'); // the ridge catching the light
        if (big && hh % 3 !== 1) { const sh = Math.round((base - ay) * 0.32); p.poly([[ax - Math.round(sh * 0.8), ay + sh], [ax, ay], [ax + sh, ay + sh], [ax + Math.round(sh * 0.4), ay + Math.round(sh * 0.7)], [ax, ay + sh + 1], [ax - Math.round(sh * 0.3), ay + Math.round(sh * 0.65)]], 'L'); p.line(ax, ay, ax + Math.round(sh * 0.6), ay + Math.round(sh * 0.6), 'w'); }
      } }
    // the gorge: the river comes white out of the rock
    for (let k = 0; k < 160; k++) { const y = h2(k, 5) % (py(3) - 4), x = px(17) + Q(10) + y * 0.9 + (h2(5, k) % Q(22)); if (at(Math.floor(x / T), Math.floor(y / T)) === '~') { p.set(x, y, k % 3 ? 'U' : 'w'); p.set(x - 1, y, 'T'); } }

    // ---------------------------------------------------------------- the ways: the bank road, the track to the landing, the mountain path
    const track = (pts, wdt, keys) => {
      for (let k = 0; k + 1 < pts.length; k++) {
        const [ax, ay] = pts[k].map((v) => v * T), [bx, by] = pts[k + 1].map((v) => v * T), n = Math.ceil(Math.hypot(bx - ax, by - ay));
        for (let s = 0; s <= n; s++) { const cx = ax + ((bx - ax) * s) / n, cy = ay + ((by - ay) * s) / n;
          for (let j = -wdt; j <= wdt; j++) for (let i = -wdt; i <= wdt; i++) if (i * i + j * j <= wdt * wdt && h2(Math.round(cx + i), Math.round(cy + j)) % 5) p.set(Math.round(cx + i), Math.round(cy + j), K.ramp(Math.round(cx + i), Math.round(cy + j), 0.5 + (K.vnoise(cx + i, cy + j, 4) - 0.5) * 0.6, keys)); }
      }
    };
    for (let X = 0; X < px(HOUSE[0]); X++) { const y = py(7) + Q(3) + Math.round(Math.sin(X / 37) * 1.5); if (h2(X, 1) % 4) p.set(X, y, 'q'); if (h2(X, 9) % 4) p.set(X, y + Q(9), 'q'); } // wheel ruts
    track([[LANDING[0] + 0.5, 7.2], [LANDING[0] + 0.4, 5.6], [LANDING[0] + 0.5, 4.2]], Q(3), ['q', 'x', 'v']); // down to the landing
    track([[20.4, 10.4], [22.4, 10.4], [23.6, 10.2], [24.5, 11.3], [26, 12.3], [27.6, 12.4], [28.5, 11.4], [30, 10.6], [32, 10.6]], Q(2), ['q', 'x', 'v']); // the mountain path, off the pass
    track([[19.6, 7.6], [20.2, 9], [20.4, 10.4]], Q(2), ['q', 'x', 'v']); // and round behind the house

    // ---------------------------------------------------------------- the hills: boulders and grey stones in the bracken
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'h' && h2(x, y) % 3 === 0) {
      const X = px(x) + Q(3) + (h2(y, x) % Q(9)), Y = py(y) + Q(6) + (h2(x + 3, y) % Q(6));
      K.shadowBlob(p, X + 2, Y + 2, Q(3), 2); p.rect(X, Y, Q(4), Q(3), 'i'); p.hline(X, X + Q(4) - 1, Y, 'L'); p.set(X + Q(4) - 1, Y + Q(3) - 1, 'I');
    }
    // ---------------------------------------------------------------- the high pasture: an old stone fold, roofless
    { const X = px(26) + Q(4), Y = py(9) + Q(6), R = Q(13);
      for (let a = 0; a < 64; a++) { if (a > 40 && a < 46) continue; const t = (a / 64) * Math.PI * 2, x = Math.round(X + Math.cos(t) * R), y = Math.round(Y + Math.sin(t) * R * 0.7); p.rect(x, y, 2, 2, a % 3 ? 'i' : 'l'); p.set(x, y + 2, 'I'); } }

    // ---------------------------------------------------------------- the beacon on the hill: a cairn with a cold fire-basket
    { const [bx, by] = BEACON, X = px(bx) + T / 2, Y = py(by) + Q(13);
      K.shadowBlob(p, X, Y, Q(7), 3);
      for (let j = 0; j < Q(5); j++) p.hline(X - Q(6) + j, X + Q(6) - j, Y - j, j % 2 ? 'i' : 'l');
      p.vline(X, Y - Q(12), Y - Q(4), 'K'); p.rect(X - Q(3), Y - Q(15), Q(7), Q(3), 'k'); p.hline(X - Q(3), X + Q(3), Y - Q(16), 'I'); }

    // ---------------------------------------------------------------- the landing: tarred planks, the boat drawn up, the rope over the water
    { const [lx, ly] = LANDING, X0 = px(lx) + Q(2), Y0 = py(ly) - Q(10);
      for (let j = 0; j < Q(22); j += Q(3)) { p.hline(X0, X0 + Q(12), Y0 + j, 'K'); p.rect(X0, Y0 + j + 1, Q(13), Q(3) - 1, 'Q'); for (let i = 0; i < Q(13); i += 5) p.set(X0 + i + (j % 3), Y0 + j + 2, 'q'); }
      p.vline(X0 - 1, Y0, Y0 + Q(22), 'K'); p.vline(X0 + Q(13), Y0, Y0 + Q(22), 'K');
      for (let k = 0; ; k++) { const Y = Y0 - k; if (Y < 0) break; p.set(ROPE_X + (((k / 7) | 0) % 2), Y, k % 3 ? 'Q' : 'q'); } // the ferry rope, sagging north across the Hollow
      const BX = X0 - Q(13), BY = Y0 + Q(6); // the flat-boat, drawn up beside the planks
      K.shadowBlob(p, BX + Q(6), BY + Q(5), Q(8), 2);
      p.rect(BX, BY, Q(12), Q(5), 'Q'); p.hline(BX, BX + Q(12) - 1, BY, 'q'); p.hline(BX + 1, BX + Q(12) - 2, BY + Q(5), 'K'); p.hline(BX + 2, BX + Q(10), BY + Q(2), 'p');
      const [LX, LY] = LAMP; p.vline(LX + 1, LY, LY + Q(14), 'k'); K.lantern(p, LX, LY); K.warmPool(p, LX + 2, LY + Q(10), Q(16), 0.8); }

    // ---------------------------------------------------------------- alder and bracken: dark leaves over rust, back to front
    const trees = [];
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'f') {
      const n = 1 + (h2(x, y) % 2);
      for (let k = 0; k < n; k++) trees.push([px(x) + Q(3) + (h2(x * 3 + k, y) % Q(10)), py(y) + Q(3) + (h2(x, y * 5 + k) % Q(7)), x * 17 + y * 3 + k]);
    }
    trees.sort((a, b) => a[1] - b[1]);
    for (const [X, Y, seed] of trees) {
      const r = Q(5) + (seed % 2);
      K.shadowBlob(p, X + 1, Y + Q(11), r, 2);
      for (let j = 0; j < 5; j++) { p.set(X + (h2(j, seed) % (r * 2)) - r + 1, Y + Q(10) + (j % 2), 'r'); p.set(X + (h2(seed, j) % (r * 2)) - r, Y + Q(11), 'R'); } // bracken at the foot
      p.vline(X, Y + Q(3), Y + Q(11), 'q'); p.vline(X + 1, Y + Q(4), Y + Q(11), 'Q');
      K.leafClump(p, X + 1, Y + 1, r, { seed, cool: true });
    }

    // ---------------------------------------------------------------- the ferry-house: grey stone, turf roof, a squared woodpile
    { const [hx, hy] = HOUSE, X0 = px(hx) + 1, X1 = px(hx + 2) - 2, Y0 = py(hy - 1) - Q(1), Y1 = py(hy + 1) - Q(3), RF = Q(13);
      K.shadowBlob(p, (X0 + X1) >> 1, Y1 + 1, (X1 - X0) >> 1, 4);
      for (let Y = Y0 + RF; Y <= Y1; Y++) for (let X = X0; X <= X1; X++) p.set(X, Y, K.ramp(X, Y, 0.45 + (K.vnoise(X, Y, 3) - 0.5) * 0.4 + (X - X0) / (X1 - X0) * 0.25, ['i', 'l', 'l', 'L'])); // the walls, lit from the east
      for (let Y = Y0 + RF + 2; Y < Y1; Y += Q(4)) for (let X = X0 + (((Y / Q(4)) | 0) % 2) * Q(3); X < X1; X += Q(6)) p.hline(X, Math.min(X1, X + Q(4)), Y, 'I'); // coursed stone
      p.vline(X1, Y0 + RF, Y1, 'I');
      for (let j = 0; j <= RF; j++) { const a = Q(4) - Math.round((j / RF) * Q(7)); // the turf roof: ridge above, eaves overhanging the walls
        for (let X = X0 + a; X <= X1 - a; X++) p.set(X, Y0 + j, j === 0 || X === X0 + a || X === X1 - a ? 'k' : K.ramp(X, Y0 + j, 0.55 - j / RF * 0.3 + (K.vnoise(X, Y0 + j, 2.5) - 0.5) * 0.4 + (X - X0) / (X1 - X0) * 0.12, ['u', 'r', 'h', 'g', 'G'])); }
      for (let X = X0 + Q(5); X <= X1 - Q(5); X++) if (h2(X, 3) % 3) p.set(X, Y0 + 1, 'G'); // grass along the ridge, catching the light
      p.hline(X0 - Q(3), X1 + Q(3), Y0 + RF + 1, 'k'); p.hline(X0 - Q(2), X1 + Q(2), Y0 + RF + 2, 'q'); // the eave's shadow
      p.rect(X1 - Q(11), Y0 - Q(3), Q(4), Q(6), 'l'); p.vline(X1 - Q(11), Y0 - Q(3), Y0 + Q(2), 'I'); p.hline(X1 - Q(11), X1 - Q(8), Y0 - Q(3), 'k'); // the chimney, cold
      const DX = X0 + Q(5); p.rect(DX, Y1 - Q(11), Q(6), Q(11), 'Q'); p.vline(DX, Y1 - Q(11), Y1, 'K'); p.hline(DX, DX + Q(6), Y1 - Q(12), 'I'); // the door, west, onto the road
      p.rect(X1 - Q(10), Y0 + RF + Q(4), Q(5), Q(4), 'k'); p.set(X1 - Q(8), Y0 + RF + Q(5), 'Y'); // one small window, a candle in it
      // the woodpile along the south wall, stacked square: a court's habit, kept with nobody to see it
      for (let j = 0; j < 2; j++) for (let k = 0; k < 4; k++) { const X = X1 - Q(13) + k * Q(3), Y = Y1 - Q(2) - j * Q(3); p.rect(X, Y, Q(3), Q(3), 'q'); p.set(X + 1, Y + 1, 'p'); }
      // the line by the door, and on it the oxblood coat of a Lord Chamberlain, aired and never worn
      const LX = X0 - Q(14), LY = Y0 + RF + Q(1); p.vline(LX, LY, Y1 + Q(2), 'Q'); p.vline(X0 - 1, LY, LY + 2, 'Q'); p.hline(LX, X0 - 1, LY, 'k');
      p.rect(LX + Q(3), LY + 1, Q(8), Q(10), 's'); p.rect(LX + Q(4), LY + 1, Q(6), Q(9), 'r'); p.vline(LX + Q(7), LY + 1, LY + Q(9), 'Y'); p.set(LX + Q(7), LY + Q(3), 'F'); // its chain-of-office stitching
    }
    // ---------------------------------------------------------------- the byre: a hurdle pen, a hay-rack
    { const [mx, my] = BYRE, X = px(mx) + Q(1), Y = py(my) + Q(2);
      for (let k = 0; k <= Q(14); k += Q(4)) p.vline(X + k, Y + Q(4), Y + Q(13), 'Q');
      p.hline(X, X + Q(14), Y + Q(6), 'q'); p.hline(X, X + Q(14), Y + Q(10), 'q');
      p.rect(X + Q(3), Y, Q(8), Q(3), 'Y'); p.hline(X + Q(3), X + Q(11), Y + Q(3), 'Q'); for (let k = 0; k < Q(8); k += 2) p.set(X + Q(3) + k, Y - 1, 'y'); }

    K.vignette(p, Q(22));
    return p;
  }

  let baseCv = null;
  function draw(c, t) {
    if (!baseCv) { const p = paint(); baseCv = document.createElement('canvas'); baseCv.width = W; baseCv.height = H; p.draw(baseCv.getContext('2d')); }
    c.drawImage(baseCv, 0, 0);
    const k = Math.floor(Math.max(0, t) / 140);
    // the current: a few pale glints running downstream (west), and the gorge's foam
    for (let i = 0; i < 22; i++) {
      const y = 2 + ((i * 37) % (py(3) - 6)), x = (W + px(18) - ((k * 3 + i * 53) % (px(18) + 40))) % px(18);
      c.fillStyle = HM.P[i % 3 ? 'T' : 'U']; c.fillRect(x, y, Q(4), 1);
    }
    for (let i = 0; i < 8; i++) { const y = (i * 11 + k * 2) % py(3), x = px(18) + Q(4) + (y * 0.9) + ((i * 7) % Q(14)); c.fillStyle = HM.P[(i + k) % 2 ? 'w' : 'U']; c.fillRect(Math.round(x), y, 2, 1); }
    if (k % 9) { c.fillStyle = HM.P.F; c.fillRect(LAMP[0] + 2, LAMP[1] - 1, 1, 1); } // the lantern breathes
  }
  return {
    T, W, H, draw,
    ambience: { wind: 0.5, lights: [{ x: LAMP[0] + 2, y: LAMP[1] + Q(2), r: Q(14), c: 'E', flicker: 0.3 }] },
    focus: [Math.max(0, px(HOUSE[0]) - 260), Math.max(0, py(HOUSE[1]) - 112)],
  };
}
