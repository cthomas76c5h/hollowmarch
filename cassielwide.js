// Cassiel's moneychangers' quarter at the battlefield standard (docs/EXPANSION.md; rules/wide-cassiel.js), painted
// natively at tile pitch T in cassiel.js's own hand: moonlit cobbles and clay roofs, a lantern on every counting house,
// the vault's old verdigris dome on its hill, the moon lying on the harbour. The same vocabulary, drawn at the new
// pitch rather than scaled; houses are read as whole blocks (a ridge along the top, the eave and its lit windows along
// the bottom), so a street of them reads as a street.
import { ROWS as rows, TW, TH } from './rules/wide-cassiel.js';
import * as K from './paintkit.js';
const HM = window.HM;
const { Pix } = HM;
const h2 = K.h2;

export function makeCassielWide(T = 20) {
  const W = TW * T, H = TH * T, Q = (n) => Math.round((n * T) / 16);
  const px = (x) => x * T, py = (y) => y * T;
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const is = (x, y, set) => set.includes(at(x, y));
  const vaultAt = (x, y) => x >= 20 && y >= 1 && y <= 7; // the vault's wall: old stone, not pantiles
  const LIGHTS = [], SMOKE = [];

  function paint() {
    const p = new Pix(W, H);
    // ---------------------------------------------------------------- the ground: cobbles and yards, moon-pale, worn
    const S = Q(11), R = Q(7), C4 = Math.max(4, Q(4));
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const x = Math.floor(X / T), y = Math.floor(Y / T), c = at(x, y) || '.';
      const n = K.vnoise(X, Y, Q(14)) * 0.7 + K.vnoise(X, Y, Q(4), 7) * 0.3, lx = ((X - Y * 0.5) / W) * 0.12;
      if (c === '~') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.45 + lx + (Y % 3 === 0 ? 0.05 : 0), ['K', 'k', 'u', 'u', 't'])); continue; } // Morna's sea: green-black
      if (c === 'o' || c === 'C' || (c === 'v' && vaultAt(x, y))) { // flagstones: worn slabs of different sizes, moon-grey
        const row = (Y / R) | 0, off = (row % 2) * Q(5) + (h2(row, 3) % 3), sx = (X + off) % S, sy = Y % R;
        const slab = (h2(((X + off) / S) | 0, row) % 5) * 0.04;
        p.set(X, Y, sx === 0 || sy === 0 ? (h2(X, Y) % 4 === 0 ? 'h' : 'I') : K.ramp(X, Y, 0.42 + slab + (n - 0.5) * 0.4 + lx, ['I', 'i', 'i', 'l', 'L']));
        continue;
      }
      if (c === '-' || c === '=') { // cobbles: round stones with dark joints
        const cx = X % C4, cy = (Y + ((X / C4) | 0) * 2) % C4;
        p.set(X, Y, cx === 0 || cy === 0 ? 'I' : K.ramp(X, Y, 0.45 + (n - 0.5) * 0.5 + lx + (cx === 1 && cy === 1 ? 0.15 : 0), ['i', 'l', 'L', 'm']));
        continue;
      }
      if (c === 'h' || c === 'f') { p.set(X, Y, K.ramp(X, Y, 0.38 + (n - 0.5) * 0.5 + lx, ['u', 'h', 't', 'g', 'G'])); continue; }
      p.set(X, Y, K.ramp(X, Y, 0.42 + (n - 0.5) * 0.38 + lx, ['k', 'I', 'I', 's', 'i'])); // yards: packed clay, the town's own earth (moon-grey; the clay shows where it's worn)
    }
    // gutters: a darker line where a street meets a yard, so the streets read as streets
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '-') {
      if (is(x, y - 1, '.v')) p.hline(px(x), px(x) + T - 1, py(y), 'I');
      if (is(x, y + 1, '.v')) p.hline(px(x), px(x) + T - 1, py(y) + T - 1, 'I');
    }

    // ---------------------------------------------------------------- the harbour: the moon lying on it, the quay's lip
    const water = (X, Y) => at(Math.floor(X / T), Math.floor(Y / T)) === '~';
    for (let k = 0; k < 420; k++) { const X = h2(k, 11) % W, Y = h2(11, k) % H; if (water(X, Y) && water(X + 3, Y)) p.hline(X, X + 2 + (k % 3), Y, k % 4 ? 't' : 'T'); } // ripples
    K.moonOnWater(p, px(17) + Q(8), py(22) + Q(4), water);
    K.moonOnWater(p, px(17) + Q(8) + 1, py(22) + Q(4) + 1, water);
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '~' && at(x, y - 1) && !'~='.includes(at(x, y - 1))) { p.hline(px(x), px(x) + T - 1, py(y), 'I'); p.hline(px(x), px(x) + T - 1, py(y) + 1, 'k'); p.hline(px(x), px(x) + T - 1, py(y) + 2, 'K'); }

    // ---------------------------------------------------------------- piers: weathered planks on posts, boats moored
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '=') {
      const X = px(x), Y = py(y), wide = is(x - 1, y, '=') || is(x + 1, y, '='), along = !wide;
      const a = is(x - 1, y, '=') ? 0 : Q(3), b = is(x + 1, y, '=') ? T : T - Q(3);
      for (let j = 0; j < T; j++) for (let k = a; k < b; k++) { const plank = along ? j % 3 === 2 : k % 3 === 2; p.set(X + k, Y + j, plank ? 'I' : K.ramp(X + k, Y + j, 0.5 + (K.vnoise(X + k, Y + j, 2) - 0.5) * 0.5, ['i', 'l', 'L'])); }
      if (a) for (let j = 0; j < T; j++) p.set(X + a - 1, Y + j, 'k');
      if (b < T) for (let j = 0; j < T; j++) p.set(X + b, Y + j, 'k');
      for (const [dx, dy] of [[a - 2, Q(2)], [b - 1, Q(2)], [a - 2, T - Q(4)], [b - 1, T - Q(4)]]) { p.rect(X + dx, Y + dy, 2, 3, 'k'); p.set(X + dx + 1, Y + dy, 'x'); }
      if (h2(x, y) % 2 && is(x + 1, y, '~')) { const bx = X + T, by = Y + Q(4); for (let j = 0; j < Q(9); j++) p.hline(bx, bx + Q(5) - Math.abs(j - Q(4.5)) / 2, by + j, j < 2 ? 'R' : 'r'); p.vline(bx + Q(2), by - Q(7), by + 2, 'x'); } // a moored boat
    }
    // the company's packet at the west piers, and a rowing boat or two off the quay
    const boat = (X, Y, L) => { K.shadowBlob(p, X + L / 2, Y + 2, L / 2 + 2, 4); for (let j = 0; j < Q(7); j++) p.hline(X + Math.abs(j - Q(3.5)), X + L - Math.abs(j - Q(3.5)), Y + j, j < 2 ? 'R' : j === Q(7) - 1 ? 'K' : 'r'); p.hline(X + 3, X + L - 3, Y + Q(2), 'k'); };
    boat(px(14) + Q(2), py(21) + Q(5), Q(36)); p.vline(px(15) + Q(10), py(21) - Q(10), py(21) + Q(6), 'x'); p.vline(px(15) + Q(10) + 1, py(21) - Q(10), py(21) + Q(6), 'k'); // the company's packet at the middle pier, mast up
    for (let j = 0; j < Q(10); j++) p.hline(px(15) + Q(11), px(15) + Q(11) + Q(8) - Math.abs(j - Q(5)), py(21) - Q(9) + j, j % 3 ? 'L' : 'l'); // a furled-loose sail
    boat(px(5) + Q(4), py(22) + Q(6), Q(14)); boat(px(22) + Q(2), py(21) + Q(9), Q(12)); boat(px(29), py(22) + Q(2), Q(13));

    // ---------------------------------------------------------------- the vault wall: pale old stone, coursed, battlemented
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '#' && vaultAt(x, y)) {
      const X = px(x), Y = py(y), cs = Q(5);
      for (let j = 0; j < T; j++) for (let k = 0; k < T; k++) { const course = j % cs === 0 || (k + ((j / cs) | 0) * Q(4)) % Q(8) === 0; p.set(X + k, Y + j, course ? 'l' : K.ramp(X + k, Y + j, 0.55 + (K.vnoise(X + k, Y + j, 3) - 0.5) * 0.4, ['L', 'm', 'V'])); }
      const out = (dx, dy) => !(at(x + dx, y + dy) === '#' && vaultAt(x + dx, y + dy));
      if (out(0, -1)) for (let k = 0; k < T; k += Q(4)) p.rect(X + k, Y, Q(2), Q(2), 'I'); // battlements
      if (out(0, 1)) { p.hline(X, X + T - 1, Y + T - 1, 'k'); p.hline(X, X + T - 1, Y + T, 'K'); if (h2(x, y) % 2) for (let j = Q(6); j < T - 1; j++) if (h2(x, j) % 3) p.set(X + 3 + (h2(x, y) % (T - 6)), Y + j, 'n'); } // green weather-streaks under the coping
      if (out(-1, 0)) p.vline(X, Y, Y + T - 1, 'I');
      if (out(1, 0)) p.vline(X + T - 1, Y, Y + T - 1, 'k');
      if (y >= 2 && y <= 6 && is(x, y, '#') && is(x, y - 1, 'o') && is(x, y + 1, 'o')) { // a colonnade pier: a square column with its shadow
        K.shadowBlob(p, X + T / 2, Y + T - 2, Q(7), Q(3));
      }
    }
    // the wisteria over the vault wall, here and there (the only colour on it)
    for (const [x, y] of [[20, 2], [31, 4], [24, 7], [29, 7]]) for (let k = 0; k < Q(18); k++) { const X = px(x) + (h2(k, x) % T), Y = py(y) + (h2(x, k) % T); p.set(X, Y, k % 3 ? 'p' : 'P'); }

    // ---------------------------------------------------------------- houses: clay roofs in rows, read as whole blocks
    const roofed = (x, y) => at(x, y) === '#' && !vaultAt(x, y);
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (roofed(x, y)) {
      const X = px(x), Y = py(y), top = !roofed(x, y - 1), bot = !roofed(x, y + 1), lft = !roofed(x - 1, y), rgt = !roofed(x + 1, y);
      if (bot) K.shadowBlob(p, X + T / 2, Y + T - Q(4), T / 2 + 1, Q(5));
      const rh = Q(4);
      for (let j = 0; j < T; j++) for (let k = 0; k < T; k++) { // pantiles: rows of half-rounds, lit on the moon side
        const row = j % rh, tile = (k + ((j / rh) | 0) % 2 * 2) % 4, lit = tile === 1 || (tile === 2 && row < 2);
        p.set(X + k, Y + j, row === rh - 1 ? 's' : lit ? (row === 0 ? 'S' : 'R') : 'r');
      }
      if (top) { p.hline(X, X + T - 1, Y, 'S'); p.hline(X, X + T - 1, Y + 1, 'R'); } // the ridge, catching the moon
      if (lft) p.vline(X, Y, Y + T - 1, 's');
      if (rgt) p.vline(X + T - 1, Y, Y + T - 1, 'k');
      if (bot) { // the eave, and a lit window under it
        p.hline(X, X + T - 1, Y + T - 2, 'k'); p.hline(X, X + T - 1, Y + T - 1, 'K');
        if (h2(x, y) % 3 !== 1 && at(x, y + 1) !== '~') { p.rect(X + Q(6), Y + T - 1, Q(3), 1, 'F'); K.warmPool(p, X + Q(7), Y + T + Q(3), Q(6), 0.6); }
      }
      if (top && h2(x, y) % 4 === 0) { const cx = X + Q(11), cy = Y + Q(2); p.rect(cx, cy, Q(3), Q(4), 'I'); p.set(cx + 1, cy - 1, 'l'); SMOKE.push([cx + 1, cy - 2]); } // a chimney, smoking
    }

    // ---------------------------------------------------------------- the vault hill: terraced turf, cypress, the stair's edges
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'h') {
      const X = px(x), Y = py(y);
      for (let j = 0; j < T; j += Q(5)) p.hline(X, X + T - 1, Y + j + Q(3), 'h');
      if (h2(x, y) % 3 === 0) K.yew(p, X + T / 2, Y + Q(6), Q(4), x + y);
    }
    for (let y = 8; y <= 11; y++) { p.vline(px(25) - 1, py(y), py(y) + T - 1, 'k'); p.vline(px(26), py(y), py(y) + T - 1, 'k'); for (let j = 0; j < T; j += Q(4)) p.hline(px(25), px(25) + T - 1, py(y) + j, 'I'); } // the stair: one flight of steps

    // ---------------------------------------------------------------- the old wood behind the town (the forest way comes out of it)
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'f') K.yew(p, px(x) + T / 2, py(y) + Q(6), Q(6), x * 9 + y);

    // ---------------------------------------------------------------- counting houses, watch posts, the dome, the chapel
    const counting = (x, y, strong) => {
      const X = px(x) + T / 2, Y = py(y) + Q(12);
      K.warmPool(p, X, Y + 2, Q(12), 0.9); LIGHTS.push([X, Y]);
      if (strong) { p.rect(X - Q(5), Y - Q(7), Q(10), Q(8), 'k'); p.rect(X - Q(4), Y - Q(6), Q(8), Q(6), 'Y'); p.hline(X - Q(4), X + Q(4) - 1, Y - Q(4), 'y'); p.set(X, Y - Q(3), 'K'); return; } // an alcove: an iron-bound chest
      p.rect(X - Q(7), Y - Q(8), Q(15), Q(9), 'l'); for (let k = -Q(7); k <= Q(7); k += Q(3)) p.vline(X + k, Y - Q(8), Y, 'i'); // a stone front
      for (let j = -Q(13); j <= -Q(8); j++) { const e = j + Q(13) > Q(3) ? 0 : 1; p.hline(X - Q(8) + e, X + Q(8) - e, Y + j, j === -Q(8) ? 's' : (j % 2 ? 'R' : 'r')); } // its own little roof
      p.rect(X - Q(2), Y - Q(5), Q(4), Q(5), 'E'); p.rect(X - Q(1), Y - Q(4), Q(2), Q(4), 'F'); // the door, open late
      p.ellipse(X + Q(5), Y - Q(4), Q(2), Q(2), 'Y'); p.set(X + Q(5), Y - Q(4), 'y'); p.vline(X + Q(5), Y - Q(8), Y - Q(7), 'k'); // the coin-sign
    };
    const post = (x, y) => { // a round stone tower-top with a brazier
      const X = px(x) + T / 2, Y = py(y) + T / 2, r = Q(7.4);
      K.shadowBlob(p, X, Y + 2, Q(8), Q(6));
      for (let j = -r; j <= r; j++) for (let k = -r; k <= r; k++) { const d = Math.hypot(k, j); if (d > r) continue; p.set(X + k, Y + j, d > r - 1.2 ? ((k + j) & 1 ? 'I' : 'l') : K.ramp(X + k, Y + j, 0.5 + (k * 0.4 - j * 0.6) / (2 * r), ['i', 'l', 'L', 'm'])); }
      K.warmPool(p, X, Y, Q(8), 1); p.ellipse(X, Y, Q(2), Q(2), 'D'); p.set(X, Y, 'F'); p.set(X - 1, Y - 1, 'E'); p.set(X + 1, Y - 2, 'F'); LIGHTS.push([X, Y]);
    };
    const dome = (x, y) => { // the strongroom: an old verdigris dome, a gold finial; older than Bain, older than Morna's mint
      const X = px(x) + T / 2, Y = py(y) + Q(9), a = Q(8), b = Q(7.5);
      K.shadowBlob(p, X, Y + Q(4), a + 2, Q(5));
      for (let j = -a; j <= Q(6); j++) for (let k = -a; k <= a; k++) { const d = (k * k) / (a * a) + (j * j) / (b * b); if (d > 1) continue; p.set(X + k, Y + j, d > 0.82 ? 'u' : K.ramp(X + k, Y + j, 0.5 + (k * 0.4 - j * 0.6) / (a + 2), ['u', 'n', 'N', 'U'])); }
      for (let k = -Q(6); k <= Q(6); k += Q(3)) p.vline(X + k, Y - Q(6) + Math.abs(k) / 2, Y + Q(5), 'n');
      p.vline(X, Y - Q(11), Y - Q(8), 'y'); p.set(X, Y - Q(12), 'Y'); p.set(X + 1, Y - Q(11), 'F');
    };
    const chapel = (x, y) => { // a star over the door, candles inside
      const X = px(x) + T / 2, Y = py(y) + Q(12); K.warmPool(p, X, Y + 1, Q(10), 0.7); LIGHTS.push([X, Y - Q(3)]);
      p.rect(X - Q(6), Y - Q(9), Q(13), Q(10), 'L'); p.hline(X - Q(7), X + Q(7), Y - Q(10), 'l'); p.rect(X - Q(2), Y - Q(6), Q(4), Q(6), 'k'); p.set(X - 1, Y - Q(3), 'F'); p.set(X + 1, Y - Q(2), 'E');
      const sy = Y - Q(13); p.set(X, sy, 'w'); p.set(X - 1, sy, 'm'); p.set(X + 1, sy, 'm'); p.set(X, sy - 1, 'm'); p.set(X, sy + 1, 'm');
    };
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      const c = at(x, y);
      if (c === 'v') counting(x, y, vaultAt(x, y));
      if (c === 'F') post(x, y);
      if (c === 'T') chapel(x, y);
      if (c === 'C') dome(x, y);
    }
    // the vault gate: a sun-disc carved over it, as at every old door in Avarre; braziers either side
    K.sunStone(p, px(25) + T / 2, py(7) + Q(3), Q(4));
    for (const gx of [24, 26]) { const X = px(gx) + T / 2, Y = py(8) + Q(3); K.warmPool(p, X, Y, Q(9), 1); p.rect(X - 1, Y - 1, 3, 3, 'D'); p.set(X, Y - 2, 'F'); p.set(X, Y - 3, 'E'); LIGHTS.push([X, Y]); }

    // lanterns along the main street and the quay
    for (const y of [12, 20]) for (let x = 2; x < TW; x += 6) if (!is(x, y - 1, '#~')) { K.lantern(p, px(x) + 2, py(y) - 2); LIGHTS.push([px(x) + 4, py(y) + 3]); }
    // the quay's clutter: barrels (round tops, a hoop), a crate, a coil of rope; in the yards a handcart or two
    const barrel = (X, Y) => { K.shadowBlob(p, X, Y + 2, Q(4), Q(2)); p.ellipse(X, Y, Q(3), Q(3), 'k'); p.ellipse(X, Y, Q(3) - 1, Q(3) - 1, 'x'); p.ellipse(X - 1, Y - 1, 1, 1, 'I'); };
    const crate = (X, Y) => { K.shadowBlob(p, X + Q(3), Y + Q(5), Q(5), Q(2)); p.rect(X, Y, Q(7), Q(6), 'k'); p.rect(X + 1, Y + 1, Q(7) - 2, Q(6) - 2, 'x'); p.line(X + 1, Y + 1, X + Q(7) - 2, Y + Q(6) - 2, 'k'); p.hline(X + 1, X + Q(7) - 2, Y + 1, 'I'); };
    const rope = (X, Y) => { p.ellipse(X, Y, Q(3), Q(2), 'I'); p.ellipse(X, Y, Q(2), 1, 'k'); };
    for (const [x, y, what] of [[9, 20, 'b'], [16, 20, 'c'], [23, 20, 'r'], [28, 20, 'b'], [2, 20, 'c'], [18, 20, 'b']]) {
      const X = px(x) + Q(3), Y = py(y) + Q(4); // along the top of the quay, under the eaves
      if (what === 'b') { barrel(X + Q(2), Y + Q(2)); barrel(X + Q(8), Y + Q(3)); } else if (what === 'c') crate(X, Y); else rope(X + Q(4), Y + Q(3));
    }
    const cart = (X, Y) => { K.shadowBlob(p, X + Q(5), Y + Q(5), Q(7), Q(3)); p.rect(X, Y, Q(10), Q(4), 'x'); p.hline(X, X + Q(10) - 1, Y, 'I'); p.line(X + Q(10), Y + Q(2), X + Q(15), Y - Q(1), 'x'); p.ellipse(X + Q(3), Y + Q(5), Q(2), Q(2), 'k'); p.set(X + Q(3), Y + Q(5), 'I'); };
    for (const [x, y] of [[4, 9], [19, 5], [20, 13], [1, 16], [30, 19]]) cart(px(x) + Q(2), py(y) + Q(7));
    { const X = px(7) + T / 2, Y = py(6) + T / 2; K.shadowBlob(p, X, Y + 2, Q(7), Q(4)); p.ellipse(X, Y, Q(6), Q(5), 'l'); p.ellipse(X, Y, Q(6) - 1, Q(5) - 1, 'L'); p.ellipse(X, Y, Q(4), Q(3), 'K'); p.ellipse(X, Y - 1, Q(2), 1, 'u'); p.set(X + 1, Y - 1, 'T'); } // the plaza's well
    K.vignette(p, Q(16));
    return p;
  }

  let cv = null;
  const draw = (c) => {
    if (!cv) { cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint().draw(cv.getContext('2d')); }
    c.drawImage(cv, 0, 0);
  };
  draw.warm = () => { if (!cv) draw({ drawImage() {} }); };
  draw.warm();
  return {
    T, W, H, draw,
    ambience: { wind: 0.3, smoke: SMOKE.slice(0, 8),
      lights: LIGHTS.map(([x, y]) => ({ x, y, r: Q(16), c: 'E', flicker: 0.3 })) },
    focus: [0, py(13) - Q(10)],
  };
}
