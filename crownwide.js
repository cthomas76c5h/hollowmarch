// Crownfall Vale, expanded (rules/wide-crownfall.js; docs/EXPANSION.md), painted natively at a tile pitch of T (20).
// The original vale's hand (crownfall.js), recomposed on the bigger ground: noon under the King's Star, so the shadows
// are short and fall almost straight down; a bright quiet meadow in broad drifts; the lilac wall of the Spine; the river
// pale out of the gorge. The Avarran castle in ivory and Mist slate; the old imperial watchtower with its timber hoarding
// and its eagle; the head of Crownfall, its gilt crown, the wisteria at it; Veyr's violet pavilions and ivory standard.
// The castle, the watchtower and the forts are drawn for their tiles at this size (the user, Dec 15: cleaned up now
// they are bigger), not scaled up from the 16px picture.
import * as K from './paintkit.js';
import { ROWS as rows, TW, TH } from './rules/wide-crownfall.js';
const HM = window.HM;
const { Pix, SHADE, LIGHT } = HM;

const FORD = [[21, 15], [22, 15]];

export function makeCrownWide(T = 20) {
  const W = TW * T, H = TH * T, k16 = T / 16, Q = (n) => Math.round(n * k16);
  const px = (x) => Math.round(x * T), py = (y) => Math.round(y * T);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const ss = (u) => u * u * (3 - 2 * u);
  /** a smooth 0..1 field over the tiles that match test (crownfall.js field): shores wander a little */
  const field = (test) => {
    const g = (x, y) => (test(at(Math.max(0, Math.min(TW - 1, x)), Math.max(0, Math.min(TH - 1, y)))) ? 1 : 0);
    return (X, Y) => {
      const fx = (X + Math.sin(Y / 11) * 3) / T - 0.5, fy = (Y + Math.sin(X / 13) * 2) / T - 0.5;
      const x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), w = ss(fy - y0);
      const a = g(x0, y0), b = g(x0 + 1, y0), c = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1);
      return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
    };
  };
  const wet = field((c) => c === '~' || c === 's' || c === '=');
  const CASTLE = { x0: px(6), x1: px(13), y0: py(11), y1: py(18) };
  const PAV = [px(27) + T / 2, py(13) + T - 2]; // the pavilion's foot

  function paint() {
    const p = new Pix(W, H);
    // ---------------------------------------------------------------- the vale floor: noon, bright, quiet
    p.rect(0, 0, W, H, 'G');
    for (let k = 0; k < 46; k++) { // drifts of lighter grass and darker, broad and few
      const x = K.h2(k, 5) % W, y = K.h2(5, k) % H, rx = Q(18 + (K.h2(k, k) % 16)), ry = Q(6 + (K.h2(k, 9) % 4));
      p.ellipse(x, y, rx, ry, k % 3 ? 'H' : 'g');
    }
    // meadow flowers in drifts, the march's colours
    for (let k = 0; k < 70; k++) { const x = K.h2(k, 51) % W, y = K.h2(51, k) % H; if (at(Math.floor(x / T), Math.floor(y / T)) !== '.') continue; const c = ['w', 'a', 'S', 'm'][k % 4]; p.set(x, y, c); p.set(x + 1, y, LIGHT[c]); p.set(x, y + 1, 'g'); p.set(x + 2, y + 1, c); }

    // ---------------------------------------------------------------- fields: the vale's farms, ploughed and sown
    const plot = (tx, ty, tw, th, kind) => {
      for (let y = py(ty) + 2; y < py(ty + th) - 2; y++) for (let x = px(tx) + 2; x < px(tx + tw) - 2; x++) {
        if (at(Math.floor(x / T), Math.floor(y / T)) !== '.') continue;
        const r = (y - py(ty)) % 4;
        p.set(x, y, kind === 'wheat' ? (r < 2 ? 'Y' : 'y') : kind === 'plough' ? (r < 2 ? 'v' : 'x') : (r < 2 ? 'H' : 'g'));
      }
      for (let x = px(tx) + 1; x < px(tx + tw) - 1; x += 3) { if (at(Math.floor(x / T), ty) === '.') p.set(x, py(ty) + 1, 's'); if (at(Math.floor(x / T), ty + th - 1) === '.') p.set(x, py(ty + th) - 2, 's'); }
    };
    plot(1, 26, 3, 2, 'wheat'); plot(5, 23, 2, 2, 'plough'); plot(22, 26, 2, 3, 'wheat'); plot(25, 26, 3, 2, 'plough'); plot(9, 6, 2, 2, 'hay');
    plot(13, 20, 2, 2, 'wheat'); plot(35, 22, 4, 2, 'plough'); plot(31, 5, 2, 2, 'wheat');

    // ---------------------------------------------------------------- lanes: each road tile joined to its neighbours
    const lane = (ax, ay, bx, by, w) => {
      const n = Math.ceil(Math.hypot(bx - ax, by - ay)) || 1;
      for (let s = 0; s <= n; s++) p.ellipse(Math.round(ax + ((bx - ax) * s) / n), Math.round(ay + ((by - ay) * s) / n), w, Math.max(1, w - 2), 'v');
      for (let s = 0; s <= n; s += 3) p.set(Math.round(ax + ((bx - ax) * s) / n) - 1, Math.round(ay + ((by - ay) * s) / n) - 1, 'V');
    };
    const JOIN = new Set(['-', '=', 'F']);
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === '-') {
      const cx = px(tx) + T / 2, cy = py(ty) + T / 2;
      for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const c = at(tx + dx, ty + dy); if (c === null) lane(cx, cy, cx + dx * T, cy + dy * T, Q(4)); else if (JOIN.has(c) || c === 's') lane(cx, cy, cx + dx * T, cy + dy * T, Q(4)); }
      for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) if (at(tx + dx, ty + dy) === '-' && at(tx + dx, ty) !== '-' && at(tx, ty + dy) !== '-') lane(cx, cy, cx + dx * T, cy + dy * T, Q(4));
    }
    lane(px(12) + T / 2, py(14) + T / 2, px(13) + T / 2, py(14) + T / 2, Q(4)); // out of the gate
    // footpaths to each door
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === 'v') {
      let best = null; for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) if (at(tx + dx, ty + dy) === '-' && (!best || Math.abs(dx) + Math.abs(dy) < best[2])) best = [tx + dx, ty + dy, Math.abs(dx) + Math.abs(dy)];
      if (best) lane(px(tx) + T / 2, py(ty) + T - 2, px(best[0]) + T / 2, py(best[1]) + T / 2, Q(2));
    }

    // ---------------------------------------------------------------- the river, out of the gorge and down the vale
    for (let y = 0; y < H; y++) for (let x = px(15); x < px(30); x++) {
      const f = wet(x, y);
      if (f > 0.5) p.set(x, y, f > 0.85 ? 't' : f > 0.62 ? 'T' : 'U');
      else if (f > 0.4) p.set(x, y, f > 0.46 ? 'V' : 'v');
    }
    for (let k = 0; k < 60; k++) { const x = px(15) + K.h2(k, 7) % px(15), y = K.h2(7, k) % H; if (wet(x, y) > 0.8 && wet(x + 5, y) > 0.8) p.hline(x, x + Q(4), y, k % 2 ? 'U' : 'L'); }
    // the ford: shallows and stepping stones across both its tiles
    { const cx = px(22), cy = py(15) + T / 2, rx = Q(22), ry = Q(10);
      for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (wet(x, y) > 0.5 && (d < 0.8 || (d < 1 && (x + y) % 2))) p.set(x, y, (x * 5 + y * 3) % 11 === 0 ? 'G' : (y + 40) % 4 < 2 ? 'U' : 'T'); }
      for (const [dx, dy] of [[-15, -3], [-9, 2], [-3, -2], [3, 2], [9, -1], [15, 3], [-6, 6], [6, -6]]) { const x = cx + Q(dx), y = cy + Q(dy); p.ellipse(x, y, Q(2), 1, 'v'); p.hline(x - 1, x + 1, y - 1, 'V'); p.set(x + 2, y + 2, 'w'); } }
    // the imperial bridge: squared ivory stone, plain joints, older than either kingdom
    const runs = []; for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === '=' && at(tx - 1, ty) !== '=') { let n = 0; while (at(tx + n, ty) === '=') n++; runs.push([tx, ty, n]); }
    const [north, south] = runs.sort((a, b) => a[1] - b[1]);
    { const [tx, ty, n] = north, X = px(tx) - Q(6), Y = py(ty) + Q(2), w = n * T + Q(12);
      p.rect(X, Y, w, Q(13), 'V'); p.hline(X, X + w - 1, Y, 'w'); p.hline(X, X + w - 1, Y + Q(13) - 1, 'x'); p.hline(X, X + w - 1, Y + Q(7), 'v');
      for (let i = 0; i < w; i += Q(7)) p.vline(X + i, Y + 1, Y + Q(13) - 2, 'v');
      p.rect(X + Q(10), Y + Q(13), w - Q(20), Q(3), 'k'); p.hline(X + Q(10), X + w - Q(11), Y + Q(16), 'u'); // the arch's dark, and the water under it
      for (const xx of [X - Q(2), X + w - 1]) { p.rect(xx, Y - Q(3), Q(3), Q(5), 'V'); p.hline(xx, xx + Q(3) - 1, Y - Q(3), 'w'); p.set(xx + 1, Y - Q(4), 'w'); } }
    // the timber bridge on the valley road
    { const [tx, ty, n] = south, X = px(tx) - Q(5), Y = py(ty), w = n * T + Q(10);
      for (let x = X; x < X + w; x++) p.vline(x, Y + Q(3), Y + Q(13), (x >> 2) % 2 ? 'R' : 'S');
      for (let x = X; x < X + w; x += 4) p.vline(x, Y + Q(3), Y + Q(13), 'r');
      p.hline(X, X + w - 1, Y + Q(3) - 1, 's'); p.hline(X, X + w - 1, Y + Q(14), 'k');
      for (let x = X + 3; x < X + w; x += Q(10)) { p.rect(x, Y + Q(14), 2, Q(4), 's'); p.hline(x - 1, x + 3, Y + Q(18), 'U'); } }

    // ---------------------------------------------------------------- what stands up. Noon: short shadows, down and a little right
    const shadow = (pts) => { const q = new Pix(W, H); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); };

    // the mountains: the Spine, the vale's north wall, lilac, snow on the high ones
    const peaks = [];
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'M' || at(x, y) === '^') peaks.push([x, y, at(x, y) === '^']);
    peaks.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    for (const [x, y, high] of peaks) {
      const X = px(x), Y = py(y), r = (x * 7 + y * 13) % 9, ax = X + Q(4) + Q(r), ay = Y - Q(4) - Q(r % 5) - (high ? Q(8) : 0);
      shadow([[ax, ay + Q(6)], [X + Q(24), Y + Q(16)], [X + Q(10), Y + Q(19)]]);
      p.poly([[X - Q(9), Y + Q(16)], [ax, ay], [X + Q(25), Y + Q(16)]], 'l'); p.poly([[X - Q(9), Y + Q(16)], [ax, ay], [ax + Q(3), Y + Q(16)]], 'L');
      p.poly([[X - Q(3), Y + Q(10)], [ax, ay], [ax + 1, ay + Q(10)], [ax - Q(4), Y + Q(12)]], 'm');
      p.line(ax + 1, ay + Q(3), ax + Q(5), Y + Q(15), 'I');
      if (high || ay < Y - Q(6)) p.poly([[ax - Q(5), ay + Q(8)], [ax, ay], [ax + Q(5), ay + Q(8)], [ax + Q(2), ay + Q(6)], [ax, ay + Q(9)], [ax - Q(2), ay + Q(6)]], 'w');
    }
    // hills
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'h') {
      const X = px(x), Y = py(y);
      shadow([[X + Q(2), Y + Q(14)], [X + Q(18), Y + Q(13)], [X + Q(19), Y + Q(17)], [X + Q(3), Y + Q(18)]]);
      p.ellipse(X + Q(8), Y + Q(10), Q(9), Q(6), 'g'); p.ellipse(X + Q(7), Y + Q(9), Q(8), Q(5), 'G'); p.ellipse(X + Q(5), Y + Q(7), Q(5), Q(2), 'H'); p.ellipse(X + Q(11), Y + Q(11), Q(2), 1, 'v');
    }
    // woods: crownfall's oaks and pines, three to a tile, sorted by their feet
    const tree = (X, Y, r, kind) => {
      shadow([[X - 1, Y + r - 1], [X + r + 3, Y + r - 2], [X + r + 4, Y + r + 2], [X, Y + r + 2]]);
      p.rect(X, Y + r - 2, 2, Q(4), 's');
      if (kind === 'pine') { p.poly([[X + 1, Y - r - Q(4)], [X + r + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'h'); p.poly([[X + 1, Y - r - Q(4)], [X + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'g'); return; }
      p.ellipse(X + 1, Y + 1, r, r - 1, 'h'); p.ellipse(X, Y, r, r - 1, 'g'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'G'); p.set(X - 2, Y - 3, 'H'); p.set(X - 1, Y - 3, 'H');
    };
    const SPOTS = [[[4, 5, 6], [11, 9, 5], [5, 13, 4]], [[10, 4, 6], [4, 10, 5], [12, 13, 4]], [[7, 6, 7], [3, 13, 4], [13, 12, 4]]];
    const trees = [];
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'f') SPOTS[(x * 3 + y) % 3].forEach(([dx, dy, r], k) => trees.push([px(x) + Q(dx), py(y) + Q(dy), Q(r), (x + y + k) % 3 === 0 ? 'pine' : 'oak']));
    // single trees in the open: field-edge oaks, never on a road, the water or anything built
    for (let k = 0; k < 70; k++) { const tx = K.h2(k, 19) % TW, ty = K.h2(19, k) % TH; if (k % 3 || at(tx, ty) !== '.' || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => !['.', 'f', 'h', null].includes(at(tx + dx, ty + dy)))) continue; if (tx >= 5 && tx <= 13 && ty >= 10 && ty <= 18) continue; trees.push([px(tx) + Q(5 + (k % 7)), py(ty) + Q(6), Q(5 + (k % 2)), k % 4 ? 'oak' : 'pine']); }
    trees.sort((a, b) => a[1] - b[1]).forEach(([X, Y, r, kind]) => tree(X, Y, r, kind));

    // ---------------------------------------------------------------- the head of Crownfall
    // A colossal crowned head, older than the Empire (gold seams are the Well-Cities'), sunk to the chin where it fell,
    // tipped a little to its right. It looks toward the castle with its eyes shut. One point of its crown has broken off.
    { const X = px(25), Y = py(16) + Q(12), S = (n) => Math.round(n * k16 * 1.15); // a landmark: a little larger than its tiles
      shadow([[X + S(4), Y - S(14)], [X + S(20), Y - S(4)], [X + S(22), Y + S(12)], [X - S(6), Y + S(12)]]);
      p.poly([[X - S(12), Y - S(9)], [X + S(12), Y - S(11)], [X + S(12), Y - S(15)], [X - S(12), Y - S(13)]], 'Y');
      p.hline(X - S(12), X + S(12), Y - S(14), 'F'); p.hline(X - S(12), X + S(12), Y - S(10), 'y');
      for (const [dx, hgt] of [[-11, 6], [-5, 8], [1, 10], [7, 8]]) { p.poly([[X + S(dx - 2), Y - S(13)], [X + S(dx + 1), Y - S(13 + hgt)], [X + S(dx + 4), Y - S(13)]], 'Y'); p.line(X + S(dx - 1), Y - S(13), X + S(dx + 1), Y - S(12 + hgt), 'F'); p.set(X + S(dx + 1), Y - S(11 + hgt), 'Y'); }
      p.poly([[X + S(11), Y - S(14)], [X + S(13), Y - S(15)], [X + S(14), Y - S(12)]], 'y');
      p.ellipse(X, Y, S(12), S(10), 'v'); p.ellipse(X - 1, Y - 1, S(11), S(9), 'V'); p.ellipse(X - S(4), Y - S(4), S(5), S(4), 'w');
      p.hline(X - S(8), X - S(3), Y - S(3), 'x'); p.hline(X + S(2), X + S(7), Y - S(4), 'x');
      p.hline(X - S(7), X - S(4), Y - S(1), 'l'); p.hline(X + S(3), X + S(6), Y - S(2), 'l');
      p.vline(X, Y - S(2), Y + S(3), 'v'); p.hline(X - 1, X + S(2), Y + S(4), 'x'); p.set(X + S(2), Y + S(3), 'x');
      p.hline(X - S(3), X + S(3), Y + S(7), 'x'); p.hline(X - S(2), X + S(2), Y + S(8), 'v');
      p.line(X + S(8), Y - S(8), X + S(5), Y + S(1), 'x'); p.line(X + S(5), Y + S(1), X + S(7), Y + S(5), 'x');
      p.line(X - S(11), Y + S(2), X - S(7), Y + S(6), 'Y');
      p.ellipse(X, Y + S(11), S(16), S(4), 'g'); p.ellipse(X - 2, Y + S(10), S(13), S(3), 'G'); p.hline(X - S(9), X + S(7), Y + S(9), 'H');
      p.poly([[X + S(16), Y + S(6)], [X + S(23), Y + S(3)], [X + S(20), Y + S(9)]], 'Y'); p.line(X + S(17), Y + S(6), X + S(22), Y + S(4), 'F'); p.set(X + S(20), Y + S(9), 'y');
      for (const [x, y] of [[X - S(11), Y - S(2)], [X - S(12), Y + S(3)], [X - S(9), Y + S(6)]]) { p.ellipse(x, y, S(2), S(2), 'g'); p.set(x - 1, y - 1, 'G'); }
      for (const [x, n] of [[X + S(9), 7], [X + S(12), 10], [X + S(5), 5]]) for (let k = 0; k < S(n); k++) { const w = k < S(n) * 0.4 ? 3 : k < S(n) * 0.8 ? 2 : 1; p.hline(x - (w >> 1), x + w - 1 - (w >> 1), Y - S(12) + k, k < S(n) * 0.3 ? 'a' : k < S(n) * 0.75 ? 'A' : 'Z'); }
      // somebody has hung a Mist pennant from its crown
      p.vline(X + S(1), Y - S(28), Y - S(22), 'x'); p.rect(X + S(1) + 1, Y - S(28), Q(6), Q(4), 'T'); p.hline(X + S(1) + 1, X + S(1) + Q(6), Y - S(24), 't');
    }

    // ---------------------------------------------------------------- the Avarran castle the march must hold
    // A curtain wall one tile thick round a grass bailey; a round tower at each corner under a Mist-slate cone; a square
    // gatehouse in the east wall with a turret either side; the keep in the middle, the Star of Avarre on its banner.
    { const { x0, x1, y0, y1 } = CASTLE;
      shadow([[x1, y0 + Q(4)], [x1 + Q(6), y0 + Q(9)], [x1 + Q(6), y1 + Q(6)], [x0 + Q(5), y1 + Q(6)]]);
      // the wall walk: ivory ashlar, lit on its north and west faces
      p.rect(x0, y0, x1 - x0, y1 - y0, 'V');
      for (let y = y0 + Q(5); y < y1; y += Q(6)) for (let x = x0; x < x1; x += 1) if ((x < x0 + T || x >= x1 - T || y < y0 + T || y >= y1 - T) && (x - x0 + Math.floor((y - y0) / Q(6)) * Q(5)) % Q(10) === 0) p.vline(x, y - Q(5) + 1, y - 1, 'v');
      for (let y = y0 + Q(5); y < y1; y += Q(6)) { p.hline(x0, x0 + T - 1, y, 'v'); p.hline(x1 - T, x1 - 1, y, 'v'); }
      for (let x = x0; x < x1; x++) for (const y of [y0 + Q(6), y1 - Q(6)]) p.set(x, y, 'v');
      // the bailey: grass, worn to earth from the gate to the keep
      p.rect(x0 + T, y0 + T, x1 - x0 - 2 * T, y1 - y0 - 2 * T, 'G');
      for (let y = y0 + T; y < y1 - T; y++) for (let x = x0 + T; x < x1 - T; x++) { if (K.vnoise(x, y, 9, 2) > 0.7) p.set(x, y, 'H'); if (K.h2(x, y) % 97 === 0) p.set(x, y, 'g'); }
      lane(px(9) + T / 2, py(14) + T - 2, x1 - T, py(14) + T / 2, Q(4));
      p.ellipse(px(9) + T / 2, py(14) + T - Q(2), Q(10), Q(5), 'v'); p.ellipse(px(9) + T / 2 + 2, py(14) + T - Q(1), Q(6), Q(3), 'V');
      // the inner face of the north wall, standing over the bailey; the inner faces of the others in shade
      p.rect(x0 + T, y0 + T, x1 - x0 - 2 * T, Q(5), 'x'); p.hline(x0 + T, x1 - T - 1, y0 + T + 1, 'v'); p.hline(x0 + T, x1 - T - 1, y0 + T + Q(5), 'k');
      p.rect(x0 + T, y0 + T, Q(3), y1 - y0 - 2 * T, 'x'); p.rect(x1 - T - Q(2), y0 + T, Q(2), y1 - y0 - 2 * T, 'v');
      // merlons on the outer edge, the parapet's light
      for (let i = 0; i < x1 - x0; i += Q(5)) { p.rect(x0 + i, y0, Q(3), Q(3), 'x'); p.hline(x0 + i, x0 + i + Q(3) - 1, y0, 'w'); p.rect(x0 + i, y1 - Q(3), Q(3), Q(3), 'x'); }
      for (let j = 0; j < y1 - y0; j += Q(5)) { p.rect(x0, y0 + j, Q(3), Q(3), 'x'); p.rect(x1 - Q(3), y0 + j, Q(3), Q(3), 'x'); }
      p.hline(x0 + Q(3), x1 - Q(4), y0 + Q(3), 'w'); p.vline(x0 + Q(3), y0 + Q(3), y1 - Q(4), 'w');
      // the south face, standing on the field
      p.rect(x0, y1, x1 - x0, Q(7), 'v'); p.hline(x0, x1 - 1, y1 + Q(2), 'x'); p.hline(x0, x1 - 1, y1 + Q(5), 'x'); p.hline(x0, x1 - 1, y1 + Q(7), 'k');
      for (let x = x0 + Q(4); x < x1; x += Q(10)) p.vline(x, y1, y1 + Q(2), 'x');
      for (let x = x0 + Q(9); x < x1; x += Q(10)) p.vline(x, y1 + Q(2), y1 + Q(5), 'x');
      // the gatehouse in the east wall: a square tower, the arch open, the road running in; a turret either side
      { const gy = py(14), gx = x1 - T;
        for (const ty of [gy - Q(9), gy + T + 1]) { shadow([[x1 + Q(2), ty - Q(6)], [x1 + Q(8), ty], [x1 + Q(8), ty + Q(10)], [x1 - Q(4), ty + Q(10)]]);
          p.rect(x1 - Q(6), ty - Q(4), Q(10), Q(12), 'V'); p.rect(x1, ty - Q(4), Q(4), Q(12), 'v'); p.hline(x1 - Q(6), x1 + Q(3), ty - Q(4), 'w');
          for (let i = 0; i < Q(10); i += Q(4)) p.rect(x1 - Q(6) + i, ty - Q(7), Q(2), Q(3), 'V'); p.rect(x1 - Q(2), ty, 2, Q(3), 'k'); }
        p.rect(gx, gy + 1, T + 2, T - 2, 'v'); p.rect(gx + Q(3), gy + Q(3), T - Q(4), T - Q(4), 'k'); p.ellipse(gx + T / 2 + 1, gy + Q(4), (T - Q(4)) / 2, Q(3), 'k');
        p.rect(gx + Q(4), gy + Q(10), T - Q(6), T - Q(11), 'x'); for (let i = 0; i < T - Q(6); i += 2) p.vline(gx + Q(4) + i, gy + Q(3), gy + Q(6), 'x'); // the portcullis, raised
        p.hline(gx, gx + T + 1, gy + 1, 'w'); }
      // corner towers: round, ivory, Mist-slate cones
      const tower = (tx, ty) => {
        shadow([[tx + Q(7), ty - Q(16)], [tx + Q(15), ty - Q(9)], [tx + Q(15), ty + Q(10)], [tx, ty + Q(10)]]);
        p.ellipse(tx, ty + Q(3), Q(10), Q(4), 'x'); p.rect(tx - Q(10), ty - Q(9), Q(21), Q(12), 'V'); p.rect(tx + Q(5), ty - Q(9), Q(6), Q(12), 'v'); p.ellipse(tx, ty + Q(3), Q(10), Q(3), 'V'); p.ellipse(tx + Q(6), ty + Q(3), Q(5), Q(2), 'v');
        p.hline(tx - Q(10), tx + Q(10), ty - Q(3), 'Y'); p.rect(tx - 1, ty - Q(7), 2, Q(3), 'k');
        p.poly([[tx - Q(12), ty - Q(8)], [tx, ty - Q(25)], [tx + Q(12), ty - Q(8)]], 't'); p.poly([[tx - Q(12), ty - Q(8)], [tx, ty - Q(25)], [tx, ty - Q(8)]], 'T'); p.line(tx - Q(10), ty - Q(9), tx - 1, ty - Q(23), 'U');
        for (let k = 0; k < Q(16); k += 3) p.hline(tx - Q(10) + Math.round(k * 0.6), tx + Q(10) - Math.round(k * 0.6), ty - Q(9) - k, k % 6 ? 'T' : 't'); // slate courses
        p.poly([[tx - Q(12), ty - Q(8)], [tx, ty - Q(25)], [tx, ty - Q(8)]], 'T'); p.line(tx - Q(10), ty - Q(9), tx - 1, ty - Q(23), 'U');
        p.vline(tx, ty - Q(31), ty - Q(25), 'x'); p.set(tx, ty - Q(32), 'Y');
      };
      tower(x0 + Q(8), y0 + Q(10)); tower(x1 - Q(9), y0 + Q(10));
      // the keep, and the Star of Avarre on its banner
      { const X = px(9) - Q(1), Y = py(14) + Q(9), w = Q(22);
        shadow([[X + w, Y - Q(28)], [X + w + Q(7), Y - Q(21)], [X + w + Q(7), Y + Q(4)], [X + 2, Y + Q(4)]]);
        p.rect(X, Y - Q(24), w, Q(24), 'V'); p.rect(X + w - Q(6), Y - Q(24), Q(6), Q(24), 'v'); p.hline(X, X + w - 1, Y - Q(12), 'Y');
        for (let y = Y - Q(20); y < Y; y += Q(4)) p.hline(X, X + w - Q(7), y, 'v');
        p.rect(X + Q(7), Y - Q(9), Q(7), Q(9), 'k'); p.ellipse(X + Q(10), Y - Q(9), Q(3), Q(2), 'k');
        p.rect(X + Q(3), Y - Q(19), 2, Q(4), 'k'); p.rect(X + Q(12), Y - Q(19), 2, Q(4), 'k');
        for (let i = 0; i < w; i += Q(4)) p.rect(X + i, Y - Q(27), Q(2), Q(3), 'V');
        p.poly([[X - Q(3), Y - Q(24)], [X + w / 2, Y - Q(42)], [X + w + Q(3), Y - Q(24)]], 't'); p.poly([[X - Q(3), Y - Q(24)], [X + w / 2, Y - Q(42)], [X + w / 2, Y - Q(24)]], 'T'); p.line(X - 1, Y - Q(25), X + w / 2 - 1, Y - Q(40), 'U');
        const fx = X + Math.round(w / 2); p.vline(fx, Y - Q(56), Y - Q(42), 'x'); p.rect(fx + 1, Y - Q(56), Q(10), Q(7), 'T'); p.hline(fx + 1, fx + Q(10), Y - Q(49), 't');
        const sx = fx + Q(5); p.set(sx, Y - Q(55), 'w'); p.hline(sx - 1, sx + 1, Y - Q(54), 'w'); p.hline(sx - 2, sx + 2, Y - Q(53), 'w'); p.set(sx, Y - Q(52), 'w'); }
      tower(x0 + Q(8), y1 + Q(3)); tower(x1 - Q(9), y1 + Q(3));
      // Mist banners hung on the south wall
      for (const bx of [x0 + Q(36), x0 + Q(78)]) { p.rect(bx, y1 + 1, Q(5), Q(10), 'T'); p.vline(bx + Q(5) - 1, y1 + 1, y1 + Q(10), 't'); p.set(bx + Q(2), y1 + Q(4), 'w'); p.hline(bx + 1, bx + Q(3), y1 + Q(5), 'w'); p.set(bx + Q(2), y1 + Q(6), 'w'); }
    }

    // ---------------------------------------------------------------- the watchtower: imperial ashlar below, a timber hoarding the border wardens added
    { const X = px(20) + Q(3), Y = py(9) + T - 1, w = Q(14);
      shadow([[X + w, Y - Q(32)], [X + w + Q(6), Y - Q(25)], [X + w + Q(6), Y + Q(3)], [X + 1, Y + Q(3)]]);
      p.ellipse(X + w / 2, Y, Q(10), Q(3), 'v'); for (const [dx, dy] of [[-4, 1], [16, 0]]) { p.rect(X + Q(dx), Y + Q(dy) - Q(3), Q(4), Q(3), 'V'); p.hline(X + Q(dx), X + Q(dx) + Q(4) - 1, Y + Q(dy) - Q(3), 'w'); } // fallen blocks at its foot
      p.rect(X, Y - Q(23), w, Q(23), 'V'); p.rect(X + w - Q(4), Y - Q(23), Q(4), Q(23), 'v'); p.hline(X, X + w - 1, Y - Q(11), 'Y'); p.hline(X, X + w - 1, Y - Q(5), 'Y');
      for (let j = Y - Q(20), k = 0; j < Y; j += Q(4), k++) { p.hline(X, X + w - Q(5), j, 'v'); p.vline(X + (k % 2 ? Q(4) : Q(8)), j - Q(4) + 1, j - 1, 'v'); }
      p.rect(X + Q(4), Y - Q(8), Q(5), Q(8), 'k'); p.ellipse(X + Q(6), Y - Q(8), Q(3), Q(1), 'k');
      // the eagle over the door: the Empire's, wings spread, worn
      { const ex = X + Q(6), ey = Y - Q(13); p.set(ex, ey - 2, 'x'); p.hline(ex - 1, ex + 1, ey - 1, 'x'); p.line(ex - Q(4), ey - Q(2), ex - 1, ey, 'x'); p.line(ex + 1, ey, ex + Q(4), ey - Q(2), 'x'); p.vline(ex, ey, ey + 2, 'x'); p.hline(ex - 1, ex + 1, ey + 3, 'x'); }
      // the timber hoarding
      p.rect(X - Q(3), Y - Q(31), w + Q(6), Q(8), 'R'); p.rect(X + w - Q(1), Y - Q(31), Q(4), Q(8), 'r'); for (let i = 0; i < w + Q(6); i += 3) p.vline(X - Q(3) + i, Y - Q(31), Y - Q(24), 's'); p.hline(X - Q(3), X + w + Q(2), Y - Q(32), 'S'); p.hline(X - Q(3), X + w + Q(2), Y - Q(23), 'k');
      for (const dx of [0, w - 2]) p.line(X + dx, Y - Q(23), X + dx + (dx ? 3 : -3), Y - Q(19), 's');
      p.poly([[X - Q(5), Y - Q(32)], [X + w / 2, Y - Q(40)], [X + w + Q(5), Y - Q(32)]], 'r'); p.poly([[X + w / 2, Y - Q(40)], [X + w + Q(5), Y - Q(32)], [X + w / 2, Y - Q(32)]], 's');
      // ivy, and a little wisteria
      p.ellipse(X + 1, Y - Q(10), Q(3), Q(2), 'g'); p.set(X, Y - Q(11), 'G'); for (let k = 0; k < Q(7); k++) p.set(X - 1 + (k & 1), Y - Q(9) + k, k < 2 ? 'a' : 'A'); }

    // ---------------------------------------------------------------- the houses of the vale
    const house = (X, Y, w, h, roof = 'R') => { // X, Y: the foot of the front wall, left
      shadow([[X + w, Y - h], [X + w + Q(5), Y - h + Q(3)], [X + w + Q(5), Y + Q(3)], [X + 1, Y + Q(3)]]);
      p.rect(X, Y - h, w, h, 'V'); p.rect(X + w - Q(3), Y - h, Q(3), h, 'v'); p.rect(X + Q(3), Y - Q(6), Q(3), Q(6), 'k'); p.rect(X + w - Q(7), Y - h + Q(2), Q(2), Q(2), 'k');
      const top = Y - h - Math.round(w * 0.55), mid = X + (w >> 1);
      p.poly([[X - Q(2), Y - h + 1], [mid, top], [X + w + Q(2), Y - h + 1]], SHADE[roof]); p.poly([[X - Q(2), Y - h + 1], [mid, top], [mid, Y - h + 1]], roof);
      p.line(X - 1, Y - h, mid, top + 1, LIGHT[roof]);
      return { top, mid };
    };
    const door = (tx, ty, w, h, roof) => house(px(tx) + Math.round((T - Q(w)) / 2), py(ty) + T - 2, Q(w), Q(h), roof);
    const sheep = (x, y) => { p.ellipse(x, y, Q(2), Q(1), 'w'); p.set(x - Q(2), y, 'K'); p.set(x + 1, y + Q(1) + 1, 'k'); };
    // border shepherds: a hut, a fold of hurdles, sheep on the rise
    door(12, 5, 13, 8);
    { const X = px(13) + Q(2), Y = py(5) + Q(6); p.rect(X, Y, Q(14), 1, 's'); p.rect(X, Y + Q(9), Q(14), 1, 's'); p.vline(X, Y, Y + Q(9), 's'); p.vline(X + Q(14), Y, Y + Q(9), 's'); for (let x = X; x <= X + Q(14); x += Q(3)) { p.vline(x, Y - 1, Y + 1, 'r'); p.vline(x, Y + Q(9) - 1, Y + Q(9) + 1, 'r'); } sheep(X + Q(4), Y + Q(4)); sheep(X + Q(9), Y + Q(6)); }
    for (const [x, y] of [[10.4, 6.8], [11.5, 7.4], [9.2, 5.5], [13.6, 7.6]]) sheep(px(x), py(y));
    // the old watch house: stone, a squat tower beside it
    { door(14, 19, 12, 8, 'T'); const X = px(14) + Q(14), Y = py(19) + T - 2; p.rect(X, Y - Q(15), Q(6), Q(15), 'V'); p.vline(X + Q(6) - 1, Y - Q(15), Y - 1, 'v'); for (let i = 0; i < Q(6); i += Q(2)) p.set(X + i, Y - Q(16), 'V'); p.rect(X + Q(2), Y - Q(11), 2, Q(2), 'k'); }
    // the deserter's farm: the roof half fallen in
    { const { top, mid } = door(34, 6, 14, 8, 'r'); p.poly([[mid, top + 2], [mid + Q(5), top + Q(5)], [mid, top + Q(5)]], 'k'); }
    // the hilltop shrine: a little chapel, the Star carved over its door, as on the harbour shrine at Saltmere
    { const { top, mid } = door(34, 19, 12, 9, 'v'); p.set(mid, top + Q(4), 'Y'); p.hline(mid - 1, mid + 1, top + Q(5), 'Y'); p.set(mid, top + Q(6), 'Y'); p.set(mid - 2, top + Q(5), 'y'); p.set(mid + 2, top + Q(5), 'y'); }
    door(4, 25, 14, 8, 'S'); // a croft on the west road
    { door(24, 25, 13, 8); const X = px(25) + Q(2), Y = py(25) + T - 2; p.rect(X, Y - Q(9), Q(12), Q(9), 'r'); p.poly([[X - 1, Y - Q(8)], [X + Q(6), Y - Q(13)], [X + Q(13), Y - Q(8)]], 'y'); p.rect(X + Q(4), Y - Q(6), Q(4), Q(6), 'k'); } // Ashby's lower farm, its barn
    // hay stooks in the vale's fields
    for (const [x, y] of [[2.3, 26.4], [3.1, 27.2], [22.6, 27.4], [23.4, 26.6], [13.4, 20.6], [36.2, 22.5]]) { const X = px(x), Y = py(y); p.poly([[X - Q(3), Y + Q(3)], [X, Y - Q(3)], [X + Q(3), Y + Q(3)]], 'Y'); p.line(X, Y - Q(3), X + Q(3), Y + Q(3), 'y'); }

    // ---------------------------------------------------------------- Veyr's camp: violet pavilions, an ivory standard
    const tent = (X, Y, s, c) => {
      shadow([[X - s + 2, Y], [X + s + 3, Y - 2], [X + s + 4, Y + 3], [X - s + 3, Y + 3]]);
      p.poly([[X - s, Y], [X, Y - s - Q(3)], [X + s, Y]], SHADE[c]); p.poly([[X - s, Y], [X, Y - s - Q(3)], [X, Y]], c);
      p.line(X, Y - s - Q(3), X, Y - s - Q(6), 'x'); p.set(X + 1, Y - s - Q(6), 'a');
      p.vline(X, Y - Q(3), Y - 1, 'K'); p.hline(X - s, X + s, Y, SHADE[SHADE[c]]);
    };
    for (const [x, y, s, c] of [[26.2, 10.6, 7, 'w'], [29.0, 10.9, 8, 'A'], [31.6, 11.4, 8, 'w'], [25.0, 11.9, 8, 'A'], [29.8, 12.9, 7, 'A'], [32.4, 13.4, 7, 'w'], [26.6, 14.8, 7, 'w'], [28.6, 15.4, 8, 'A'], [30.6, 15.0, 9, 'A'], [32.4, 15.8, 8, 'w'], [29.6, 17.0, 7, 'w'], [33.6, 12.0, 7, 'A']]) tent(px(x), py(y) + Q(12), Q(s), c);
    // the horse lines and a wagon behind the camp
    { const Y = py(12) + Q(4); p.hline(px(34), px(37), Y, 's'); for (const x of [34, 37]) p.vline(px(x), Y - Q(3), Y + Q(6), 's');
      for (let k = 0; k < 4; k++) { const X = px(34.4 + k * 0.7), c = ['r', 'S', 'k', 'R'][k]; p.rect(X, Y + Q(2), Q(7), Q(4), c); p.rect(X - Q(2), Y, Q(3), Q(3), c); p.vline(X, Y + Q(6), Y + Q(9), 's'); p.vline(X + Q(6), Y + Q(6), Y + Q(9), 's'); } }
    { const X = px(34), Y = py(16) + Q(6); p.rect(X, Y, Q(16), Q(6), 'r'); p.rect(X, Y, Q(16), Q(2), 'R'); p.ellipse(X + Q(3), Y + Q(7), Q(3), Q(3), 's'); p.ellipse(X + Q(12), Y + Q(7), Q(3), Q(3), 's'); p.ellipse(X + Q(8), Y - Q(3), Q(8), Q(4), 'w'); p.hline(X, X + Q(16), Y - 1, 'V'); }
    // the pavilion of the princess, on the fort tile: violet, gilt-edged, Veyr's standard over it (ivory, a violet sun)
    { const [X, Y] = PAV, w = Q(24);
      shadow([[X - w / 2, Y], [X + w / 2 + Q(6), Y - Q(3)], [X + w / 2 + Q(7), Y + Q(3)], [X - w / 2 + 1, Y + Q(3)]]);
      p.rect(X - w / 2, Y - Q(12), w, Q(12), 'a'); p.rect(X + w / 2 - Q(7), Y - Q(12), Q(7), Q(12), 'A');
      p.poly([[X - w / 2 - Q(3), Y - Q(11)], [X, Y - Q(23)], [X + w / 2 + Q(3), Y - Q(11)]], 'A'); p.poly([[X - w / 2 - Q(3), Y - Q(11)], [X, Y - Q(23)], [X, Y - Q(11)]], 'a');
      for (let i = -w / 2; i < w / 2; i += Q(4)) p.vline(X + i, Y - Q(12), Y - Q(9), 'Y'); p.hline(X - w / 2, X + w / 2 - 1, Y - Q(12), 'Y');
      p.rect(X - Q(3), Y - Q(8), Q(6), Q(8), 'Z'); p.line(X - Q(3), Y - Q(8), X - Q(5), Y - 1, 'a');
      p.vline(X, Y - Q(38), Y - Q(23), 'x'); p.rect(X + 1, Y - Q(38), Q(10), Q(7), 'w'); p.hline(X + 1, X + Q(10), Y - Q(31), 'V'); p.ellipse(X + Q(5), Y - Q(35), Q(2), Q(1), 'A'); }
    return p;
  }

  let baseCv = null;
  /** B: the battle, if there is one: the meltwater drowns the ford (vale.js flood) */
  function draw(c, now, B) {
    if (!baseCv) { const p = paint(); baseCv = document.createElement('canvas'); baseCv.width = W; baseCv.height = H; p.draw(baseCv.getContext('2d')); }
    c.drawImage(baseCv, 0, 0);
    const q = new Pix(W, H), t = Math.floor(now / 500);
    if (B && FORD.some(([x, y]) => B.M.t[y * B.M.w + x] === '~')) { // the ford under the meltwater: the stones gone, the water fast and pale
      const cx = px(22), cy = py(15) + T / 2, rx = Q(24), ry = Q(12), run = Math.floor(now / 180);
      for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) {
        const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d > 1 || (d > 0.8 && (x + y) % 2) || wet(x, y) < 0.5) continue;
        const w = Math.sin((y + run) / 2.2 + x / 9);
        q.set(x, y, w > 0.88 ? 'U' : w > 0.6 ? 'T' : d < 0.45 ? 'u' : 't');
      }
      for (const [dx, dy] of [[-15, -3], [-3, -2], [9, -1], [15, 3]]) if ((t + dx) % 3) q.hline(cx + Q(dx) - 1, cx + Q(dx) + 2, cy + Q(dy) + ((run >> 1) % 2), 'w'); // foam where the stones were
    }
    // the river glints, and the standards stir
    for (let k = 0; k < 14; k++) { const y = (K.h2(k, 3) % TH) * T + (K.h2(3, k) % T); let x = 0; for (let xx = px(15); xx < px(30); xx++) if (wet(xx, y) > 0.85) { x = xx; break; } if (x && (t + k) % 4) q.hline(x + Q(3), x + Q(5), y, 'U'); }
    if (t % 2) { q.set(px(9) + Q(10), py(14) - Q(38), 'T'); q.set(PAV[0] + Q(10), PAV[1] - Q(36), 'w'); q.set(px(25) + Q(8), py(16) - Q(19), 'T'); }
    q.draw(c, 0, 0);
  }
  return {
    T, W, H, draw,
    ambience: { weather: ['pollen'], wind: 0.7, smoke: [[px(31) + Q(4), py(14) + Q(2)]], lights: [] },
    focus: [px(12), py(10)],
  };
}
