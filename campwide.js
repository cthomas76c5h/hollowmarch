// A Pennant camp by the road, expanded (rules/wide-camp.js; docs/EXPANSION.md), painted natively at a tile pitch of T
// (20), in camp.js's hand and its three lights: afternoon (the march and the vale), evening (the Greywater road), the
// deep shade of the old forest. The camp's own pieces (the tents, the stumps, the fire, the rag, the cart) are where
// camp.js put them, carried across by the remap; the woods are painted from the rules grid, as masses with a floor of
// shade, the trees placed one by one and not to a pattern.
import * as K from './paintkit.js';
import { ROWS as rows, TW, TH, XS, YS } from './rules/wide-camp.js';
import { remapper } from './rules/wide.js';
const HM = window.HM;
const { Pix, SHADE, WARM } = HM;

const EVENING = {
  G: 'g', H: 'G', g: 'h', h: 'I', T: 't', U: 'T', t: 'u', u: 'k', w: 'm', V: 'm', v: 'L', x: 'l', m: 'L', L: 'l', l: 'I',
  S: 'R', R: 'r', r: 's', Y: 'y', F: 'E', a: 'A', A: 'Z',
};
const DEEP = { ...EVENING, G: 'g', H: 'g', g: 'h', h: 'k', V: 'L', v: 'l', w: 'L', Y: 's', y: 's', L: 'I', l: 'k' };
const LIGHT_R = { day: 0, dusk: 30, deep: 34 };

export function makeCampWide(T = 20) {
  const W = TW * T, H = TH * T, k16 = T / 16, Q = (n) => Math.round(n * k16);
  const px = (x) => Math.round(x * T), py = (y) => Math.round(y * T);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const ss = (u) => u * u * (3 - 2 * u);
  const R = remapper({ xs: XS, ys: YS });
  /** a point camp.js placed (its pixels, its 2px offset): where it is on this ground */
  const P = (ox, oy) => { const [tx, ty] = R(ox / 16, (oy - 2) / 16); return [Math.round(tx * T), Math.round(ty * T)]; };
  const FIRE = P(17 * 16 + 4, 2 + 5 * 16 + 9);
  /** a smooth 0..1 field over the tiles that match test (banks wander a little) */
  const field = (test, wob = 3) => {
    const g = (x, y) => (test(at(Math.max(0, Math.min(TW - 1, x)), Math.max(0, Math.min(TH - 1, y)))) ? 1 : 0);
    return (X, Y) => {
      const fx = (X + Math.sin(Y / 7) * Q(wob)) / T - 0.5, fy = Y / T - 0.5;
      const x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), w = ss(fy - y0);
      const a = g(x0, y0), b = g(x0 + 1, y0), c = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1);
      return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
    };
  };

  function paint(mood) {
    const p = new Pix(W, H);
    // ---------------------------------------------------------------- meadow, in broad drifts
    p.rect(0, 0, W, H, 'G');
    for (let k = 0; k < 16; k++) { const x = K.h2(k, 7) % W, y = K.h2(7, k) % H; p.ellipse(x, y, Q(18 + (k * 7) % 16), Q(6 + (k * 3) % 5), k % 3 ? 'H' : 'g'); }
    // ---------------------------------------------------------------- the brook, the fords above and below the bridge
    const wet = field((c) => c === '~' || c === 's' || c === '='), shallow = field((c) => c === 's');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const f = wet(x, y);
      if (f > 0.55) { const s = shallow(x, y) > 0.4; p.set(x, y, s ? (f > 0.8 ? 'U' : 'T') : f > 0.85 ? 't' : f > 0.68 ? 'T' : 'U'); }
      else if (f > 0.45) p.set(x, y, 'v');
    }
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) {
      if (at(tx, ty) === '~' && ty % 3 === 1) p.hline(px(tx) + Q(6), px(tx) + Q(11), py(ty) + Q(8), 'L');
      if (at(tx, ty) === 's') for (let i = 0; i < 5; i++) { const X = px(tx) + 1 + i * Q(3) + (i % 2), Y = py(ty) + Q(4) + ((i * 5) % Q(9)); p.ellipse(X, Y, 1, 1, 'v'); p.set(X - 1, Y - 1, 'V'); p.set(X + 2, Y + 1, 'w'); }
    }
    // ---------------------------------------------------------------- the road, and the tracks through the woods
    const lane = (pts, w) => {
      for (let k = 0; k + 1 < pts.length; k++) {
        const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
        for (let s = 0; s <= n; s++) p.ellipse(Math.round(ax + ((bx - ax) * s) / n), Math.round(ay + ((by - ay) * s) / n), w, Math.max(1, w - 2), 'v');
        for (let s = 0; s <= n; s += 3) p.set(Math.round(ax + ((bx - ax) * s) / n) - 1, Math.round(ay + ((by - ay) * s) / n) - 1, 'V');
      }
    };
    const tl = (pts) => pts.map(([x, y]) => [px(x), py(y)]);
    lane(tl([[-0.4, 10.6], [3.2, 10.55], [6.5, 10.4], [10, 10.5], [13, 10.55], [14.6, 10.55]]), Q(4));
    lane(tl([[16.5, 10.55], [18, 10.4], [19.5, 10.6]]), Q(3));
    lane(tl([[19.5, 10.6], [21, 9.2], [22.3, 8.4], [24.4, 8.2]]), Q(2)); // the cart track, out east through the trees
    lane(tl([[16.3, 7.5], [18.2, 8.6], [19.4, 9.8]]), Q(2)); // trodden down to the upper ford
    lane(tl([[9.5, -0.4], [9.6, 2.6], [11, 4.4], [13.4, 5.6], [14.6, 7.3]]), Q(2)); // the forest track from the north
    lane(tl([[12.5, 20.4], [12.6, 18.2], [13.6, 16.6], [14.6, 14.6]]), Q(2)); // the deer path from the south
    // ---------------------------------------------------------------- what stands up casts a shadow to the lower right
    const shadow = (pts) => { const q = new Pix(W, H); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); };
    // the timber bridge
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === '=') {
      const X0 = px(tx) - Q(4), X1 = px(tx + 1) + Q(3), Y = py(ty);
      shadow([[X0, Y + Q(13)], [X1 + 2, Y + Q(13)], [X1 + 4, Y + Q(17)], [X0 + 2, Y + Q(17)]]);
      for (let x = X0; x <= X1; x++) p.vline(x, Y + Q(3), Y + Q(12), (x >> 2) % 2 ? 'R' : 'S');
      for (let x = X0; x <= X1; x += 4) p.vline(x, Y + Q(3), Y + Q(12), 'r');
      p.hline(X0, X1, Y + Q(2), 's'); p.hline(X0, X1, Y + Q(13), 's'); p.hline(X0, X1, Y + Q(13) + 1, 'k');
      for (const x of [X0 + 1, X1 - 2]) { p.rect(x, Y + Q(13) + 1, 2, Q(3), 's'); p.hline(x - 1, x + 3, Y + Q(17), 'L'); }
    }
    // hills: one rolling rise each, a rise of two run together
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === 'h') {
      const X = px(tx), Y = py(ty);
      shadow([[X + Q(4), Y + Q(14)], [X + Q(22), Y + Q(12)], [X + Q(24), Y + Q(18)], [X + Q(6), Y + Q(19)]]);
      p.ellipse(X + Q(8), Y + Q(10), Q(9), Q(6), 'g'); p.ellipse(X + Q(7), Y + Q(9), Q(8), Q(5), 'G'); p.ellipse(X + Q(5), Y + Q(7), Q(5), Q(2), 'H'); p.ellipse(X + Q(11), Y + Q(11), Q(2), 1, 'v'); p.set(X + Q(10), Y + Q(10), 'V');
    }
    // the waystation: the imperial post the band uses for walls, its stumps on the rubble tiles
    for (const [ox, oy, hgt] of [[15, 3, 12], [17, 3, 7], [15, 6, 9]]) {
      const [X0, Y0] = P(ox * 16 + 3, 2 + oy * 16 + 14), X = X0, Y = Y0, h = Q(hgt), w = Q(10);
      shadow([[X + Q(9), Y - h], [X + Q(15), Y - h + Q(4)], [X + Q(16), Y + 2], [X + 2, Y + 2]]);
      p.rect(X, Y - h, w, h, 'V'); p.rect(X + w - Q(3), Y - h, Q(3), h, 'v'); p.hline(X, X + w - 1, Y - h, 'w');
      for (let k = Y - h + Q(4); k < Y; k += Q(4)) p.hline(X, X + w - 1, k, 'x');
      p.set(X + Q(2), Y - h - 1, 'V'); p.set(X + Q(3), Y - h - 1, 'w');
      for (const [dx, dy] of [[-4, 1], [12, 0], [-2, -2]]) { p.rect(X + Q(dx), Y + Q(dy), Q(3), 2, 'V'); p.set(X + Q(dx) + 2, Y + Q(dy) + 1, 'v'); }
    }
    // ---------------------------------------------------------------- the woods: masses on a floor of shade, trees placed one by one
    const tree = (X, Y, r, kind) => {
      shadow([[X, Y + r], [X + r * 2 + 2, Y + r - 2], [X + r * 2 + 4, Y + r + 2], [X + 2, Y + r + 3]]);
      p.rect(X, Y + r - 2, 2, Q(4), 's');
      if (kind === 'pine') { p.poly([[X + 1, Y - r - Q(4)], [X + r + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'h'); p.poly([[X + 1, Y - r - Q(4)], [X + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'g'); return; }
      p.ellipse(X + 1, Y + 1, r, r - 1, 'h'); p.ellipse(X, Y, r, r - 1, 'g'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'G'); p.set(X - 2, Y - 3, 'H'); p.set(X - 1, Y - 3, 'H');
    };
    const wood = field((c) => c === 'f', 2);
    p.tint(SHADE, (X, Y) => { const w = wood(X, Y) + (K.vnoise(X, Y, 9, 3) - 0.5) * 0.3; return w > 0.48 && (w > 0.56 || K.dither(X, Y, 0.5)); });
    const stands = [];
    for (let gy = -Q(4); gy < H + T; gy += Q(7)) for (let gx = -Q(4); gx < W + T; gx += Q(8)) {
      const X = gx + (K.h2(gx, gy) % Q(6)) - Q(3), Y = gy + (K.h2(gy, gx) % Q(6)) - Q(3);
      if (wood(X, Y) < 0.6) continue;
      const pine = K.vnoise(X, Y, 36, 11) > (mood === 'deep' ? 0.42 : 0.6);
      stands.push([X, Y, Q(4 + (K.h2(X, Y) % 4)), pine ? 'pine' : 'oak']);
    }
    stands.sort((a, b) => a[1] - b[1]).forEach(([X, Y, r, kind]) => tree(X, Y, r, kind));
    // ---------------------------------------------------------------- the band's camp
    const tent = (X, Y, w) => {
      shadow([[X + w, Y - Q(12)], [X + w + Q(10), Y - Q(2)], [X + w + Q(8), Y + Q(3)], [X, Y + Q(3)]]);
      p.poly([[X - w, Y + Q(2)], [X, Y - Q(12)], [X + w, Y + Q(2)]], 'l'); p.poly([[X - w, Y + Q(2)], [X, Y - Q(12)], [X, Y + Q(2)]], 'L');
      p.line(X, Y - Q(12), X, Y + 1, 'I'); p.poly([[X - Q(3), Y + Q(2)], [X, Y - Q(5)], [X + Q(3), Y + Q(2)]], 'k');
      p.rect(X + Q(3), Y - Q(4), Q(3), Q(3), 'r'); p.set(X - 1, Y - Q(13), 's'); p.set(X, Y - Q(14), 's');
    };
    tent(...P(16 * 16 + 6, 2 + 4 * 16 + 6), Q(9)); tent(...P(18 * 16 + 6, 2 + 6 * 16 + 10), Q(8)); tent(...P(14 * 16 + 10, 2 + 7 * 16 + 12), Q(7));
    { const [X, Y] = FIRE; // the cook fire: a ring of stones and a pot on a tripod
      p.ellipse(X, Y + 2, Q(6), Q(3), 'k'); for (let a = 0; a < 10; a++) p.set(X + Math.round(Math.cos(a * 0.628) * Q(6)), Y + 2 + Math.round(Math.sin(a * 0.628) * Q(3)), 'L');
      p.line(X - Q(5), Y + 2, X, Y - Q(9), 's'); p.line(X + Q(5), Y + 2, X, Y - Q(9), 's'); p.vline(X, Y - Q(9), Y - Q(4), 'x'); p.rect(X - Q(2), Y - Q(4), Q(5), Q(3), 'I'); p.hline(X - Q(2), X + Q(2), Y - Q(4), 'i'); }
    { const [X, Y] = P(18 * 16 + 10, 2 + 3 * 16 + 14); // the grey rag on its pole
      shadow([[X, Y], [X + Q(10), Y - Q(4)], [X + Q(12), Y], [X + 2, Y + 2]]);
      p.vline(X, Y - Q(22), Y, 's'); p.vline(X + 1, Y - Q(22), Y, 'r');
      p.rect(X + 2, Y - Q(22), Q(9), Q(6), 'l'); p.rect(X + 2, Y - Q(22), Q(9), Q(2), 'L'); p.set(X + Q(11), Y - Q(20), 'l'); p.rect(X + Q(8), Y - Q(16), Q(3), 1, 'l'); }
    { const [X, Y] = P(18 * 16 + 4, 2 + 8 * 16 + 8); // a cart with a broken wheel, and the crown-tax sacks
      shadow([[X + Q(14), Y - Q(6)], [X + Q(20), Y], [X + Q(18), Y + Q(4)], [X, Y + Q(4)]]);
      p.rect(X, Y - Q(6), Q(14), Q(6), 'R'); p.hline(X, X + Q(14) - 1, Y - Q(6), 'S'); p.hline(X, X + Q(14) - 1, Y - 1, 'r');
      p.ellipse(X + Q(3), Y + 1, Q(3), Q(3), 's'); p.ellipse(X + Q(3), Y + 1, 1, 1, 'r'); p.line(X + Q(11), Y - 1, X + Q(14), Y + Q(3), 's');
      for (const [dx, c] of [[2, 'V'], [6, 'v'], [10, 'V']]) { p.ellipse(X + Q(dx), Y - Q(8), Q(2), Q(2), c); p.set(X + Q(dx), Y - Q(10), 'x'); }
      p.line(X + Q(14), Y - Q(3), X + Q(22), Y - 1, 's'); }
    // a woodcutter's stack at the forest's edge, and stumps along the track: somebody keeps this road
    { const [X, Y] = [px(7) + Q(4), py(2) + Q(12)]; for (let j = 0; j < 3; j++) for (let i = 0; i < 4 - j; i++) { const cx = X + i * Q(5) + j * Q(2), cy = Y - j * Q(4); p.ellipse(cx, cy, Q(2), Q(2), 'r'); p.ellipse(cx, cy, 1, 1, 'Y'); } }
    for (const [x, y] of [[8.6, 3.4], [12.2, 6.2], [11.3, 17.2], [16.6, 16.6], [21.4, 7.2]]) { const X = px(x), Y = py(y); p.ellipse(X, Y + 1, Q(3), Q(2), 's'); p.ellipse(X, Y, Q(3), Q(2), 'r'); p.ellipse(X, Y, Q(2), 1, 'Y'); }
    // wildflowers where the grass is long
    for (let k = 0; k < 40; k++) { const x = K.h2(k, 29) % W, y = K.h2(29, k) % H; if (at(Math.floor(x / T), Math.floor(y / T)) !== '.' || p.get(x, y) !== 'G') continue; const c = ['w', 'a', 'S', 'm'][k % 4]; p.set(x, y, c); p.set(x, y + 1, 'g'); p.set(x + 2, y + 1, c); }
    // ---------------------------------------------------------------- the light
    const r = Q(LIGHT_R[mood]);
    if (r) {
      const inside = (x, y, k) => { const d = Math.hypot(x - FIRE[0], (y - FIRE[1]) * 1.2); return d < r - k || (d < r - k + 2 && (x + y) % 2 === 0); };
      p.tint(mood === 'deep' ? DEEP : EVENING, (x, y) => !inside(x, y, 2));
      p.tint(WARM, (x, y) => inside(x, y, Q(12)));
    }
    return p;
  }

  const CACHE = {};
  const glints = []; for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === '~' && (tx * 7 + ty * 3) % 4 === 0) glints.push([px(tx) + Q(4) + (ty % 3), py(ty) + Q(8), Q(4), (tx + ty) % 4]);
  /** the camp in a given light: 'day', 'dusk' or 'deep' */
  function draw(c, now, mood) {
    if (!CACHE[mood]) { const p = paint(mood), cv = document.createElement('canvas'); cv.width = W; cv.height = H; p.draw(cv.getContext('2d')); CACHE[mood] = cv; }
    c.drawImage(CACHE[mood], 0, 0);
    const q = new Pix(W, H), f = Math.floor(now / 120) % 3, [X, Y] = FIRE;
    q.ellipse(X, Y + 1, Q(3), Q(2), 'D'); q.ellipse(X - 1 + (f % 2), Y - (f % 2), 1, Q(2) + (f === 1 ? 1 : 0), 'E'); q.set(X + (f === 2 ? 1 : 0), Y - Q(3), 'F');
    for (const [x, y, l, ph] of glints) if ((Math.floor(now / 600) + ph) % 4) q.hline(x, x + l, y, mood === 'day' ? 'w' : 'T');
    q.draw(c, 0, 0);
  }
  return { T, W, H, FIRE, draw };
}
