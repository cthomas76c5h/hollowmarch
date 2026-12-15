// Saltmere Harbor, expanded (rules/wide-saltmere.js; docs/EXPANSION.md), painted natively at a tile pitch of T (20).
// The original harbour's hand (art/saltmere.js, art/scene.js), recomposed on the bigger town: worn paving and the ring
// plan of the older city round the well; the imperial quay in gold-seamed ashlar; plastered houses on old plinths, the
// north street of them burning; the shrine of the Star on the headland; the colossal hand in the shallows; the market
// left as it stood; the ruin under wisteria; the Morna trader at the middle pier. Lit only by the fires and the quay
// lamps; the rest of the town takes the dusk. Each house and wall is drawn for its tiles at this size, not scaled up.
import * as K from './paintkit.js';
import { ROWS as rows, TW, TH } from './rules/wide-saltmere.js';
const HM = window.HM;
const { Pix, SHADE, WARM, LIGHT } = HM;

// flame tongues (art/scene.js): three frames that lean with the breeze
const TONGUE = [
  ['....F.....', '....FF....', '...FEF....', '...FEF..F.', '..FEEF..F.', '..FEEFF.EF', '.FEDEEF.EF', '.EEDDEFFEE', 'FEDDDEEFED', 'EDDsDDEEDD', 'EDssDDDDDs', '.DssssDDs.', '..s..s..s.'],
  ['.....F....', '....FF....', '....FEF...', '..F.FEF...', '..FFEEF...', '.FEEEEF.F.', '.FEDEEFFEF', 'FEEDDEEFEE', 'FEDDDEEDED', 'EDDsDDEDDD', 'EDssDDDDDs', '.DssssDDs.', '..s..s..s.'],
  ['...F......', '...FF.....', '..FEF.....', '..FEF..F..', '.FEEF..FF.', '.FEEFF.EF.', 'FEDEEF.EEF', 'EEDDEFFEDE', 'EDDDEEFEDD', 'EDDsDDEEDD', 'EDssDDDDDs', '.DssssDDs.', '..s..s..s.'],
];

export function makeSaltWide(T = 20) {
  const W = TW * T, H = TH * T, k16 = T / 16, Q = (n) => Math.round(n * k16);
  const px = (x) => Math.round(x * T), py = (y) => Math.round(y * T);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? '#' : rows[y][x]);
  const water = (x, y) => at(x, y) === '~';
  const isWaterPx = (x, y) => water(Math.floor(x / T), Math.floor(y / T));
  // what burns: the north street (the fires' centres, for the light and the flames)
  const FIRES = [[px(8.6), Q(4)], [px(10.1), Q(2)], [px(18.9), Q(6)]];
  // the quay lamps: posts along the water's edge, the only other light in the town
  const LAMPS = [[px(20.4), py(3) + Q(2)], [px(18.5), py(6)], [px(16.4), py(9)], [px(14.4), py(12)], [px(13.6), py(16)], [px(17.6), py(7) + Q(6)]];
  const WELL = [px(11) + T / 2, py(7) + T / 2 + Q(2)];

  function paint() {
    const p = new Pix(W, H);
    // ---------------------------------------------------------------- ground: worn paving, one quiet plane
    p.rect(0, 0, W, H, 'v');
    // the plaza keeps the ring plan of the city that was here first: two faint stone circles round the well
    const [wx, wy] = WELL;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const d = Math.hypot((x - wx) / 1.25, y - wy);
      if (Math.abs(d - Q(36)) < 0.7 || Math.abs(d - Q(50)) < 0.6) p.set(x, y, 'x');
      else if (d < Q(36) && d > Q(13)) p.set(x, y, 'V');
    }
    // the streets: lanes in tile units, laid where feet have worn the paving pale
    const lane = (pts, wdt) => {
      for (let k = 0; k + 1 < pts.length; k++) {
        const [ax, ay] = pts[k].map((v) => v * T), [bx, by] = pts[k + 1].map((v) => v * T), n = Math.ceil(Math.hypot(bx - ax, by - ay));
        for (let s = 0; s <= n; s++) {
          const cx = ax + ((bx - ax) * s) / n, cy = ay + ((by - ay) * s) / n;
          for (let j = -wdt; j <= wdt; j++) for (let i = -wdt; i <= wdt; i++) if (i * i + j * j * 1.6 <= wdt * wdt) p.set(Math.round(cx + i), Math.round(cy + j), 'V');
        }
        // joints worn open at the lane's edges
        for (let s = 0; s <= n; s += Q(13)) { const cx = Math.round(ax + ((bx - ax) * s) / n), cy = Math.round(ay + ((by - ay) * s) / n), o = (K.h2(cx, cy) % 2 ? 1 : -1) * (wdt - 2); p.hline(cx - 2, cx + 1, cy + o, 'x'); p.set(cx + 2, cy + o - 1, 'x'); p.hline(cx - 1, cx + 1, cy + o - 1, 'w'); }
      }
    };
    lane([[-0.5, 4.6], [3, 4.4], [6, 4.8], [8.5, 5.6], [10.4, 6.6]], Q(8)); // the high street, from the west gate to the plaza
    lane([[12, 7.8], [14, 8.2], [16.5, 8.4], [18, 8.5]], Q(7)); // down to the middle pier
    lane([[6.5, -0.4], [6.6, 2], [7.6, 3.6]], Q(5)); // the lanes between the burning houses
    lane([[11.5, -0.4], [11.4, 3], [11, 5.6]], Q(5));
    lane([[17.5, -0.4], [17.2, 2.6], [15.6, 4.6], [13, 6.4]], Q(6)); // the chandlers' stair
    lane([[11, 8.6], [9, 10.6], [7.4, 12.2], [6.8, 14.6], [6.4, 18.4]], Q(5)); // to the south houses
    lane([[1.5, 2.6], [1.6, 9], [1.8, 13.4], [3.4, 14.6]], Q(4)); // inside the wall
    lane([[12, 8.8], [12.6, 12.4], [12.4, 14.2]], Q(5)); // along behind the south quay
    lane([[20, 3.4], [18.4, 4]], Q(5)); // to the north pier

    // ---------------------------------------------------------------- the sea: shallow by the wall, deep past the piers
    // depth: how far out from the quay, the quay's line taken smoothly between rows (no steps in the deep water)
    const edge = rows.map((r) => { let e = 0; for (let x = 0; x < TW; x++) if (r[x] !== '~' && r[x] !== '=') e = x; return e + 1; });
    const shore = (y) => { const f = y / T - 0.5, a = Math.max(0, Math.min(TH - 1, Math.floor(f))), b = Math.min(TH - 1, a + 1), u = Math.max(0, Math.min(1, f - a)); return (edge[a] * (1 - u) + edge[b] * u) * T; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!isWaterPx(x, y)) continue;
      let near = false;
      for (let k = 1; k <= Q(5) && !near; k++) if (!isWaterPx(x - k, y) || !isWaterPx(x, y - k - 2)) near = true;
      const deep = (x - shore(y)) / T + (K.vnoise(x, y, 30, 5) - 0.5) * 1.4;
      p.set(x, y, near ? 'T' : deep > 3 || (deep > 2.4 && (x + y) % 2) ? 'u' : 't');
    }
    // dusk on the water: the sky's lilac in long flat strokes
    for (let k = 0; k < 60; k++) {
      const x = K.h2(k, 41) % W, y = K.h2(41, k) % H, l = Q(14 + (K.h2(k, k) % 18));
      if (!isWaterPx(x, y) || !isWaterPx(x + l, y) || !isWaterPx(x - Q(6), y)) continue;
      p.hline(x, x + l, y, 'l'); p.hline(x + 4, x + l - 6, y + 1, 'L');
    }
    for (let k = 0; k < 90; k++) { const x = K.h2(k, 83) % W, y = K.h2(83, k) % H; if (isWaterPx(x, y) && isWaterPx(x + 6, y + 2)) { p.hline(x, x + 3, y, 'U'); p.set(x + 4, y + 1, 'T'); } }

    // ---------------------------------------------------------------- the imperial quay: gold-seamed ashlar
    const C2 = T / 2;
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) {
      if (at(tx, ty) !== 'o') continue;
      const x0 = tx * T, y0 = ty * T;
      p.rect(x0, y0, T, T, 'V');
      for (let r = 0; r < 2; r++) {
        const yy = y0 + r * C2, off = (ty + r) % 2 ? 0 : C2;
        p.hline(x0, x0 + T - 1, yy, 'v');
        for (let xx = x0 - off; xx < x0 + T; xx += T) if (xx >= x0) p.vline(xx, yy, yy + C2 - 1, 'v');
        p.hline(x0 + 1, x0 + Q(6), yy + 1, 'w');
      }
      if ((tx + ty) % 2 === 0) p.hline(x0 + 2, x0 + T - Q(4), y0 + C2, 'Y');
      if ((tx * 3 + ty) % 4 === 1) p.vline(x0 + C2, y0 + 1, y0 + C2 - 1, 'y');
    }
    // the sea wall's faces: south faces lit by the sky, east faces in shadow, a dark waterline under both
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) {
      if (water(tx, ty) || at(tx, ty) === '=') continue;
      const x0 = tx * T, y0 = ty * T;
      if (water(tx, ty + 1)) {
        p.rect(x0, y0 + T, T, Q(6), 'v'); p.hline(x0, x0 + T - 1, y0 + T, 'w'); p.hline(x0, x0 + T - 1, y0 + T + Q(3), 'Y');
        p.vline(x0 + Q(5), y0 + T, y0 + T + Q(5), 'x'); p.vline(x0 + Q(13), y0 + T, y0 + T + Q(2), 'x');
        p.hline(x0, x0 + T - 1, y0 + T + Q(6), 'u'); p.hline(x0 + 2, x0 + Q(9), y0 + T + Q(6) + 1, 'U');
      }
      if (water(tx + 1, ty)) {
        p.rect(x0 + T, y0, Q(3), T, 'x'); p.vline(x0 + T + Q(3), y0, y0 + T - 1, 'u');
        if (!water(tx + 1, ty - 1)) p.rect(x0 + T, y0, Q(3), 2, 'v');
      }
    }
    // the headland: sand under the shrine, a drop to the sea
    for (let ty = 0; ty < 2; ty++) for (let tx = 20; tx < TW; tx++) if (at(tx, ty) === 'd' || at(tx, ty) === 'T') {
      p.rect(tx * T, ty * T, T, T, 'V');
      p.hline(tx * T + Q(3), tx * T + Q(6), ty * T + Q(5), 'v'); p.hline(tx * T + Q(9), tx * T + Q(12), ty * T + Q(11), 'v');
    }

    // ---------------------------------------------------------------- cast shadows (before what casts them)
    const shadow = (pts) => { const q = new Pix(W, H); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => q.get(x, y) && !isWaterPx(x, y)); };
    const bshadow = (tx, ty, tw, th) => { const x0 = tx * T, y0 = ty * T, x1 = x0 + tw * T, y1 = y0 + th * T; shadow([[x1, y0 + 2], [x1 + Q(9), y0 + Q(8)], [x1 + Q(9), y1 + Q(6)], [x0 + Q(8), y1 + Q(6)], [x0 + 2, y1]]); };
    const HOUSES = [[0, 0, 2, 2], [3, 0, 3, 2], [7, 0, 4, 2], [12, 0, 5, 2], [18, 0, 2, 2], [3, 7, 3, 2], [7, 7, 2, 2], [4, 12, 3, 2], [8, 12, 2, 2]];
    for (const h of HOUSES) bshadow(...h);
    shadow([[wx - Q(4), wy + Q(6)], [wx + Q(14), wy + Q(6)], [wx + Q(20), wy + Q(14)], [wx + Q(2), wy + Q(14)]]); // the well

    // ---------------------------------------------------------------- the town wall on the west, and its gate
    // older than the houses: imperial ashlar, its walk patched with timber; the gate is two piers and no doors left
    { const X = 0, w = T - Q(3);
      for (const [y0, y1] of [[py(2), py(4) - 1], [py(6), H - 1]]) {
        p.rect(X, y0, w, y1 - y0 + 1, 'V'); p.rect(X + w - Q(4), y0, Q(4), y1 - y0 + 1, 'v'); p.vline(X + w, y0, y1, 'x');
        for (let y = y0 + Q(6); y < y1; y += Q(8)) { p.hline(X, X + w - 1, y, 'v'); p.vline(X + ((y / Q(8)) % 2 ? Q(6) : Q(11)), y - Q(8) + 1, y - 1, 'v'); }
        for (let y = y0; y < y1; y += Q(5)) p.rect(X, y, Q(3), Q(2), 'w'); // the walk's parapet, catching the sky
      }
      // the gate piers: taller, capped, an eagle worn off the keystone long ago
      for (const y of [py(4) - Q(10), py(6)]) { p.rect(X, y, w + Q(3), Q(10), 'V'); p.rect(X + w - 1, y, Q(4), Q(10), 'v'); p.hline(X, X + w + Q(3), y, 'w'); p.hline(X, X + w + Q(3), y + Q(10) - 1, 'x'); }
      p.rect(X, py(4) - Q(4), Q(4), Q(3), 'Y'); }

    // ---------------------------------------------------------------- houses on imperial plinths
    // tx..: tiles; door and windows in tiles from the house's left (a door on a village tile is that tile's door)
    const house = (tx, ty, tw, th, o = {}) => {
      const x0 = tx * T, y0 = ty * T, w = tw * T, h = th * T, fh = Q(o.facade || 13), ry = y0 + h - fh;
      const roof = o.roof || 'R', rd = SHADE[roof], rl = LIGHT[roof], rdd = SHADE[rd];
      p.rect(x0 - 1, y0 - Q(8), w + 2, ry - y0 + Q(8), roof);
      for (let y = ry - 3; y > y0 - Q(8); y -= 3) p.hline(x0 - 1, x0 + w, y, rd);
      p.hline(x0 - 1, x0 + w, ry - 1, rdd); p.hline(x0 - 1, x0 + w, ry, 's');
      p.poly([[x0 + w - Q(8), y0 - Q(8)], [x0 + w + 1, y0 - Q(8)], [x0 + w + 1, ry], [x0 + w - 2, ry]], rd);
      p.poly([[x0 - 1, y0 - Q(8)], [x0 + Q(6), y0 - Q(8)], [x0 + 1, ry], [x0 - 1, ry]], rl);
      if (y0 > 0) p.hline(x0 + Q(4), x0 + w - Q(6), y0 - Q(8) - 1, rl);
      for (const [a, b] of o.patch || []) { const X = x0 + Math.round(a * T), Y = y0 + Math.round(b * T); p.rect(X, Y, Q(3), 2, rl); p.hline(X, X + Q(3) - 1, Y + 2, rd); }
      if (o.chimney != null) { const X = x0 + Math.round(o.chimney * T), Y = y0 - Q(13); p.rect(X, Y, Q(4), Q(7), 'v'); p.vline(X + Q(4) - 1, Y, Y + Q(7) - 1, 'x'); p.hline(X, X + Q(4) - 1, Y, 'w'); }
      p.rect(x0, ry + 1, w, fh - 1, 'V'); p.hline(x0, x0 + w - 1, ry + 1, 'x');
      for (let x = x0; x < x0 + w; x += T) p.vline(x, ry + 1, y0 + h - Q(4), 'r');
      p.vline(x0 + w - 1, ry + 1, y0 + h - Q(4), 'r'); p.rect(x0 + w - 3, ry + 2, 2, fh - Q(5), 'v');
      p.rect(x0, y0 + h - Q(3), w, Q(3), 'w'); p.hline(x0, x0 + w - 1, y0 + h - 1, 'v');
      for (let x = x0 + Q(6); x < x0 + w; x += Q(11)) p.vline(x, y0 + h - Q(3), y0 + h - 1, 'Y');
      for (const a of o.windows || []) {
        const X = x0 + Math.round(a * T), Y = ry + Q(3), lit = o.burning;
        p.rect(X, Y, Q(4), Q(5), lit ? 'E' : 'I'); if (lit) p.rect(X + 1, Y + 1, Q(4) - 2, Q(5) - 2, 'F'); else p.hline(X, X + Q(4) - 1, Y + Q(5) - 1, 'k');
        const sh = o.shutter || 'T'; p.rect(X - Q(2), Y, Q(2), Q(5), sh); p.rect(X + Q(4), Y, Q(2), Q(5), SHADE[sh]);
      }
      if (o.door != null) { // the door, centred on its tile
        const X = x0 + Math.round(o.door * T) + Math.round(T / 2) - Q(3), Y = y0 + h - Q(10);
        p.rect(X, Y, Q(6), Q(7), 's'); p.hline(X + 1, X + Q(6) - 2, Y - 1, 's'); p.vline(X + Q(3), Y, Y + Q(7) - 1, 'r'); p.set(X + Q(4), Y + Q(4), 'Y');
        p.hline(X - 1, X + Q(6), Y - 2, 'x');
      }
      if (o.awning) { const [a, aw, c1, c2] = o.awning, X = x0 + Math.round(a * T), n = Q(aw); for (let i = 0; i < n; i++) p.vline(X + i, ry + 1, ry + Q(4) + (i % 2), Math.floor(i / 3) % 2 ? c1 : c2); p.hline(X, X + n - 1, ry + 1, 'w'); }
      if (o.burning) for (const [a, b, hw] of o.holes || []) {
        const X = x0 + Math.round(a * T), Y = y0 + Math.round(b * T), r = Q(hw);
        p.ellipse(X, Y, r, Q(3), 'k'); p.ellipse(X, Y + 1, r - 2, 1, 's');
        for (let i = -r + 2; i < r; i += 3) p.line(X + i, Y - Q(3), X + i + 1, Y + Q(3), 's');
      }
    };
    house(0, 0, 2, 2, { windows: [0.4, 1.2], chimney: 0.3, patch: [[1.1, 0.4]], shutter: 'L' });
    house(3, 0, 3, 2, { door: 1, windows: [0.3, 2.3], chimney: 2.2, shutter: 'T', patch: [[0.4, 0.3]] }); // the baker's
    house(7, 0, 4, 2, { burning: true, windows: [0.4, 3.1], holes: [[1.0, 0.25, 7], [3.0, 0.5, 6]], awning: [1.8, 14, 'R', 'V'], facade: 15 });
    house(12, 0, 5, 2, { door: 2, roof: 'L', windows: [0.4, 3.4, 4.3], chimney: 4.1, patch: [[0.4, 0.25], [3.2, 0.35]], shutter: 'R', awning: [2.9, 12, 'T', 'V'] }); // the chandler's
    house(18, 0, 2, 2, { burning: true, windows: [0.4, 1.3], holes: [[0.9, 0.4, 6]] });
    house(3, 7, 3, 2, { door: 1, windows: [0.3, 2.2], chimney: 0.3, patch: [[1.9, 0.5]], shutter: 'T' }); // the shuttered house
    house(7, 7, 2, 2, { roof: 'L', windows: [0.4, 1.2], chimney: 1.4, shutter: 'R' });
    house(4, 12, 3, 2, { door: 1, windows: [0.3, 2.3], chimney: 2.2, shutter: 'L', patch: [[0.3, 0.4]] });
    house(8, 12, 2, 2, { windows: [0.4, 1.3], chimney: 0.2, shutter: 'T' });
    // a faded royal banner on the chandler's warehouse: Mist, an Ivory star half gone
    { const X = px(16) + Q(4), Y = Q(15); p.rect(X, Y, Q(7), Q(12), 'T'); p.vline(X + Q(7) - 1, Y, Y + Q(12) - 1, 't'); p.set(X + 1, Y + Q(12), 'T'); p.set(X + Q(4), Y + Q(12), 't');
      p.set(X + Q(3), Y + Q(3), 'V'); p.hline(X + Q(2), X + Q(4), Y + Q(4), 'V'); p.set(X + Q(3), Y + Q(5), 'v'); p.hline(X - 1, X + Q(7), Y - 1, 'r'); }
    // laundry strung across the lane between the burning houses: the town was living here this morning
    { const a = [px(6) - Q(2), py(2) + Q(12)], b = [px(7) + Q(6), py(2) + Q(10)]; p.line(a[0], a[1], b[0], b[1], 'x');
      for (const [f, c] of [[0.1, 'm'], [0.35, 'T'], [0.6, 'V'], [0.85, 'R']]) { const x = Math.round(a[0] + (b[0] - a[0]) * f), y = Math.round(a[1] + (b[1] - a[1]) * f); p.rect(x, y + 1, Q(4), Q(6), c); p.vline(x + Q(4) - 1, y + 2, y + Q(6), SHADE[c]); } }

    // ---------------------------------------------------------------- the shrine of the Star, on the headland
    { const X = px(22) - Q(4), Y = py(1) - Q(9);
      p.rect(X, Y + Q(8), Q(24), Q(16), 'V'); p.rect(X + Q(18), Y + Q(8), Q(6), Q(16), 'v');
      p.poly([[X - Q(2), Y + Q(9)], [X + Q(12), Y - Q(2)], [X + Q(26), Y + Q(9)]], 'l'); p.poly([[X + Q(12), Y - Q(2)], [X + Q(26), Y + Q(9)], [X + Q(16), Y + Q(9)]], 'I');
      p.line(X - Q(2), Y + Q(9), X + Q(12), Y - Q(2), 'L');
      p.set(X + Q(12), Y - Q(5), 'Y'); p.vline(X + Q(12), Y - Q(4), Y - Q(2), 'y'); p.hline(X + Q(10), X + Q(14), Y - Q(4), 'Y');
      p.rect(X + Q(8), Y + Q(14), Q(7), Q(10), 'k'); p.hline(X + Q(9), X + Q(13), Y + Q(13), 'k');
      p.set(X + Q(10), Y + Q(18), 'F'); p.set(X + Q(12), Y + Q(17), 'F'); p.set(X + Q(11), Y + Q(20), 'E');
      p.rect(X, Y + Q(22), Q(24), Q(2), 'w'); p.vline(X + Q(4), Y + Q(22), Y + Q(23), 'Y');
      p.vline(X + Q(25), Y + Q(6), Y + Q(24), 'r');
      for (const [dx, dy, n] of [[23, 7, 6], [26, 8, 8], [28, 10, 5], [21, 9, 4]]) for (let k = 0; k < Q(n); k++) p.set(X + Q(dx) + (k % 2), Y + Q(dy) + k, k % 3 === 0 ? 'a' : k % 3 === 1 ? 'A' : 'Z'); }

    // ---------------------------------------------------------------- the well: older than everything around it
    { const X = wx, Y = wy - 2;
      p.ellipse(X, Y + Q(4), Q(10), Q(6), 'n'); p.ellipse(X, Y + Q(2), Q(10), Q(6), 'N'); p.ellipse(X, Y + Q(2), Q(7), Q(4), 'k'); p.ellipse(X - 1, Y + Q(3), Q(4), Q(2), 'B');
      p.hline(X - Q(3), X - 1, Y + Q(2), 'b'); p.hline(X - Q(9), X - Q(4), Y - Q(2), 'U');
      for (const dx of [-8, -3, 2, 7]) { p.set(X + Q(dx), Y + Q(8), 'B'); p.set(X + Q(dx) + 1, Y + Q(8), 'b'); }
      p.vline(X - Q(9), Y - Q(13), Y + Q(4), 'r'); p.vline(X + Q(9), Y - Q(13), Y + Q(4), 's');
      p.hline(X - Q(10), X + Q(10), Y - Q(13), 'R'); p.hline(X - Q(10), X + Q(10), Y - Q(12), 'r');
      p.vline(X + 1, Y - Q(11), Y - Q(3), 'x'); p.rect(X - 1, Y - Q(3), Q(5), Q(4), 'r'); p.hline(X - 1, X + Q(4), Y - Q(3), 'R'); }

    // ---------------------------------------------------------------- the piers: plank decks on posts
    const runs = [];
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (at(tx, ty) === '=' && at(tx - 1, ty) !== '=') { let n = 0; while (at(tx + n, ty) === '=') n++; runs.push([tx, ty, n]); }
    for (const [tx, ty, n] of runs) {
      const x0 = px(tx) - Q(2), x1 = px(tx + n) - 1, y0 = py(ty) + Q(3);
      for (let x = x0; x <= x1; x++) p.vline(x, y0, y0 + Q(11), (x >> 2) % 2 ? 'R' : 'S');
      for (let x = x0 + 3; x <= x1; x += 4) p.vline(x, y0, y0 + Q(11), 'r');
      p.hline(x0, x1, y0 + Q(12), 's'); p.hline(x0, x1, y0 + Q(13), 'k');
      for (let x = x0 + 2; x <= x1; x += Q(16)) { p.rect(x, y0 + Q(12), 2, Q(6), 's'); p.hline(x - 1, x + 3, y0 + Q(18), 'U'); }
      p.rect(x1 - Q(3), y0 - Q(4), Q(3), Q(6), 'r'); p.hline(x1 - Q(3), x1 - 1, y0 - Q(4), 'R'); // the bollard at the end
    }
    // a rowing boat tied up at the south pier, another at the north
    for (const [X, Y] of [[px(15) + Q(4), py(15) + Q(4)], [px(23), py(5) + Q(3)]]) { p.ellipse(X, Y, Q(9), Q(3), 's'); p.ellipse(X, Y - 1, Q(8), Q(2), 'R'); p.hline(X - Q(6), X + Q(6), Y - 1, 'r'); p.vline(X - Q(2), Y - Q(2), Y, 's'); p.vline(X + Q(3), Y - Q(2), Y, 's'); p.hline(X - Q(7), X + Q(7), Y + Q(3), 'u'); }

    // ---------------------------------------------------------------- the ship that waits: a Morna trader at the middle pier
    { const ox = px(18), oy = py(8), S = (x, y) => [ox + Q(x - 240), oy + Q(y - 80)];
      const poly = (pts, c) => p.poly(pts.map(([x, y]) => S(x, y)), c), line = (a, b, c, d, col) => { const [x0, y0] = S(a, b), [x1, y1] = S(c, d); p.line(x0, y0, x1, y1, col); };
      poly([[238, 120], [252, 112], [330, 104], [334, 120], [324, 130], [264, 136], [248, 130]], 's');
      poly([[242, 118], [254, 111], [330, 103], [332, 111], [262, 117], [248, 121]], 'R');
      for (const [x0, y0] of [[256, 113], [270, 111], [284, 109], [298, 108], [312, 106]]) line(x0, y0, x0 + 12, y0 - 1, 'r');
      line(242, 118, 254, 111, 'S'); line(254, 111, 330, 103, 'S');
      poly([[240, 123], [332, 112], [333, 116], [246, 128]], 'V'); poly([[240, 123], [332, 112], [332, 113], [242, 124]], 'w');
      poly([[248, 129], [333, 117], [326, 129], [264, 136]], 'r');
      { const [x, y] = S(306, 90); p.rect(x, y, Q(22), Q(15), 'r'); p.rect(x, y, Q(22), Q(3), 'R'); p.hline(x, x + Q(22) - 1, y, 'S'); p.rect(x + Q(4), y + Q(5), Q(3), Q(4), 'F'); p.rect(x + Q(10), y + Q(5), Q(3), Q(4), 'E'); p.rect(x + Q(16), y + Q(6), Q(3), Q(5), 'F'); }
      for (const x of [262, 278, 294, 310]) line(x, 121, x, 128, 's');
      line(250, 135, 324, 133, 'u'); line(258, 137, 304, 136, 'U');
      for (const [x, y, l] of [[256, 139, 34], [262, 142, 26], [272, 145, 18]]) line(x, y, x + l, y, 'k');
      line(276, 30, 276, 110, 'r'); line(277, 30, 277, 110, 's'); line(304, 58, 304, 106, 'r');
      line(250, 60, 306, 24, 'x'); line(251, 61, 307, 25, 'V');
      for (let k = 0; k < 9; k++) { const [x, y] = S(254 + k * 6, 57 - k * 3.8); p.ellipse(x, y, Q(3), Q(2), k % 2 ? 'V' : 'w'); }
      line(276, 30, 250, 110, 'x'); line(277, 30, 320, 104, 'x');
      { const [x, y] = S(278, 30); p.rect(x, y, Q(9), Q(4), 'L'); p.rect(x + Q(8), y + 1, Q(4), Q(2), 'l'); }
      { const [x, y] = S(326, 98); p.rect(x, y, Q(3), Q(5), 'F'); for (let yy = y + Q(40); yy < y + Q(70); yy += 3) p.hline(x - 1 + ((yy >> 2) % 2), x + Q(3), yy, yy < y + Q(52) ? 'F' : 'E'); } }

    // ---------------------------------------------------------------- the harbour chain, raised across the harbour mouth
    { const a = [px(25) + Q(6), py(4) + Q(8)], b = [W + 2, py(6) + Q(4)], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]));
      for (let s = 0; s <= n; s += Q(4)) { const x = Math.round(a[0] + ((b[0] - a[0]) * s) / n), y = Math.round(a[1] + ((b[1] - a[1]) * s) / n - Math.sin((s / n) * Math.PI) * Q(6)); p.ellipse(x, y, Q(2), Q(1) + 1, (s / Q(4)) % 2 ? 'k' : 'x'); p.set(x - 1, y - 1, 'v'); if ((s / Q(4)) % 5 === 2) { p.hline(x - Q(3), x + Q(3), y + Q(5), 'w'); p.hline(x - Q(2), x + Q(2), y + Q(5) + 1, 'U'); } } }

    // ---------------------------------------------------------------- the colossal hand, sunk in the quay
    { const ox = px(12), oy = py(15) - Q(4), S = (x, y) => [ox + Q(x - 160), oy + Q(y - 144)];
      const cap = (a, b, c, d, r) => {
        const [x0, y0] = S(a, b), [x1, y1] = S(c, d), R = r * k16, n = Math.ceil(Math.hypot(x1 - x0, y1 - y0));
        for (const [dx, dy, col, rr] of [[1, 2, 'u', R], [0, 1, 'k', R], [0, 0, 'x', R], [-1, -1, 'v', R - 2], [-2, -2, 'V', R - 4.5]]) for (let s2 = 0; s2 <= n; s2++) {
          const cx = x0 + ((x1 - x0) * s2) / n + dx, cy = y0 + ((y1 - y0) * s2) / n + dy;
          for (let j = -Math.ceil(rr); j <= rr; j++) for (let i = -Math.ceil(rr); i <= rr; i++) if (i * i + j * j <= rr * rr) p.set(Math.round(cx + i), Math.round(cy + j), col);
        }
      };
      cap(134, 134, 160, 146, 9); cap(158, 144, 178, 150, 10);
      cap(180, 140, 198, 136, 3.5); cap(182, 147, 204, 146, 3.5); cap(181, 154, 203, 157, 3.5); cap(178, 160, 196, 166, 3); cap(160, 154, 168, 166, 3.5);
      for (const [x, y] of [[178, 143], [180, 150], [179, 156]]) { const [X, Y] = S(x, y); p.set(X, Y, 'x'); p.set(X, Y + 1, 'x'); }
      { const [X, Y] = S(186, 144); p.hline(X, X + Q(4), Y, 'Y'); p.hline(X, X + Q(4), Y + 1, 'y'); }
      for (const [lx, ly] of [[148, 136], [152, 139], [166, 144], [170, 147], [140, 134]]) { const [X, Y] = S(lx, ly); p.set(X, Y, 'G'); p.set(X + 1, Y, 'g'); p.set(X, Y + 1, 'g'); p.set(X + 1, Y - 1, 'G'); }
      for (const [x, y] of [[199, 141], [206, 150], [205, 160], [198, 169]]) { const [X, Y] = S(x, y); p.hline(X, X + Q(4), Y, 'U'); p.set(X + Q(5), Y + 1, 'T'); }
      { const [X, Y] = S(170, 139); for (let i = 0; i < Q(14); i++) { p.set(X + i, Y + (i % 3), 'l'); p.set(X + 1 + i, Y + Q(4) + (i % 2), 'l'); if (i % 3 === 0) p.vline(X + i, Y, Y + Q(7), 'l'); } } }

    // ---------------------------------------------------------------- the market, left as it was when the town ran
    { const X = px(13) + Q(2), Y = py(10) + Q(2);
      shadow([[X + Q(22), Y + 2], [X + Q(30), Y + Q(8)], [X + Q(30), Y + Q(20)], [X + Q(4), Y + Q(20)]]);
      p.rect(X, Y + Q(8), Q(22), Q(10), 'r'); p.hline(X, X + Q(22) - 1, Y + Q(8), 'R'); p.rect(X, Y + Q(17), Q(22), 1, 's');
      for (const [bx, c] of [[2, 'G'], [7, 'S'], [12, 'L'], [17, 'Y']]) { p.ellipse(X + Q(bx) + 1, Y + Q(7), Q(2), 1, c); p.set(X + Q(bx), Y + Q(6), LIGHT[c]); }
      p.vline(X, Y - Q(4), Y + Q(17), 's'); p.vline(X + Q(22) - 1, Y - Q(4), Y + Q(17), 's');
      for (let i = 0; i < Q(24); i++) p.vline(X - 1 + i, Y - Q(6), Y - 1 + (i % 3 === 0 ? 1 : 0), Math.floor(i / Q(4)) % 2 ? 'T' : 'V');
      p.hline(X - 1, X + Q(22), Y - Q(6), 'w'); p.hline(X - 1, X + Q(22), Y - Q(6) - 1, 'v');
      p.ellipse(X - Q(6), Y + Q(16), Q(3), Q(2), 'R'); p.hline(X - Q(8), X - Q(4), Y + Q(15), 'S'); p.ellipse(X + Q(28), Y + Q(15), Q(3), Q(2), 'x');
      p.line(X + Q(4), Y + Q(22), X + Q(18), Y + Q(25), 'L'); p.line(X + Q(4), Y + Q(23), X + Q(18), Y + Q(26), 'l'); }
    // a handcart on its side, its load spilled: someone ran for the boats
    { const X = px(9) + Q(2), Y = py(9) + Q(4);
      shadow([[X, Y + Q(10)], [X + Q(20), Y + Q(10)], [X + Q(24), Y + Q(14)], [X + Q(4), Y + Q(14)]]);
      p.rect(X, Y, Q(18), Q(8), 'R'); p.rect(X, Y, Q(18), Q(2), 'S'); p.hline(X, X + Q(18) - 1, Y + Q(8), 's'); p.vline(X + Q(6), Y, Y + Q(8) - 1, 'r'); p.vline(X + Q(12), Y, Y + Q(8) - 1, 'r');
      p.ellipse(X + Q(3), Y + Q(9), Q(4), Q(4), 's'); p.ellipse(X + Q(3), Y + Q(9), Q(2), Q(2), 'r'); p.set(X + Q(3), Y + Q(9), 's');
      p.line(X + Q(18), Y + Q(2), X + Q(28), Y - Q(6), 'r'); p.line(X + Q(18), Y + Q(3), X + Q(28), Y - Q(5), 's');
      for (const [dx, dy, c] of [[22, 8, 'S'], [26, 10, 'S'], [24, 12, 'R'], [30, 9, 'G'], [21, 12, 'S']]) { p.ellipse(X + Q(dx), Y + Q(dy), 1, 1, c); p.set(X + Q(dx) - 1, Y + Q(dy) - 1, 'w'); } }

    // ---------------------------------------------------------------- the quay's working clutter: crates, barrels, a net
    const crate = (X, Y) => { p.rect(X, Y, Q(7), Q(6), 'r'); p.rect(X, Y, Q(7), Q(2), 'R'); p.hline(X, X + Q(7) - 1, Y + Q(6), 's'); p.line(X, Y + Q(2), X + Q(7) - 1, Y + Q(6) - 1, 's'); p.hline(X + Q(7), X + Q(9), Y + Q(6), 'k'); };
    const barrel = (X, Y) => { p.ellipse(X, Y + Q(5), Q(3), Q(2), 'k'); p.rect(X - Q(3), Y, Q(6), Q(5), 'r'); p.vline(X + Q(2), Y, Y + Q(5), 's'); p.hline(X - Q(3), X + Q(2), Y + Q(2), 's'); p.ellipse(X, Y, Q(3), 1, 'R'); };
    for (const [x, y] of [[12.3, 12.2], [12.7, 12.5], [13.2, 16.2], [16.4, 5.6], [10.4, 16.1], [19.2, 2.4]]) crate(px(x), py(y));
    for (const [x, y] of [[11.6, 12.6], [13.8, 16.6], [17.1, 5.7], [10.0, 16.5], [20.1, 2.8]]) barrel(px(x), py(y));
    { const X = px(9) + Q(2), Y = py(15) + Q(4); for (let i = 0; i < Q(22); i++) for (let j = 0; j < Q(10); j += 3) p.set(X + i, Y + j + (i % 2), 'l'); for (const x of [X - 1, X + Q(22)]) p.vline(x, Y - Q(4), Y + Q(10), 's'); }

    // ---------------------------------------------------------------- trees
    const cypress = (x, y, h) => {
      p.poly([[x, y - h], [x + Q(5), y - h + Q(8)], [x + Q(6), y - Q(4)], [x + Q(3), y], [x - Q(3), y], [x - Q(6), y - Q(4)], [x - Q(5), y - h + Q(8)]], 'h');
      p.poly([[x, y - h], [x - Q(5), y - h + Q(8)], [x - Q(6), y - Q(4)], [x - Q(3), y], [x - 1, y], [x - Q(2), y - h + Q(6)]], 'g');
      for (let k = 0; k < h - Q(6); k += Q(5)) p.hline(x - Q(3), x - 1, y - h + Q(6) + k, 'G');
      p.rect(x - 1, y, 2, Q(2), 's');
      shadow([[x + 2, y], [x + Q(14), y - Q(4)], [x + Q(16), y + 1], [x + Q(4), y + Q(2)]]);
    };
    cypress(px(2) + Q(9), py(8) + Q(12), Q(30)); cypress(px(2) + Q(3), py(9) + Q(4), Q(24)); cypress(px(1) + Q(8), py(12) - Q(2), Q(28));
    const round = (X, Y, r, olive) => { // the fig and the olive: a crown of leaves, the olive's silver
      shadow([[X - 2, Y + Q(8)], [X + Q(18), Y + Q(2)], [X + Q(20), Y + Q(8)], [X + Q(4), Y + Q(11)]]);
      if (olive) { p.line(X, Y + Q(8), X - 1, Y, 'x'); p.line(X + 1, Y + Q(8), X + Q(3), Y + 1, 's'); }
      p.ellipse(X + 2, Y - Q(3), r, r - Q(4), olive ? 'g' : 'h'); p.ellipse(X, Y - Q(5), r - Q(2), r - Q(5), olive ? 'G' : 'g'); p.ellipse(X - 2, Y - Q(6), r - Q(6), Math.max(1, r - Q(8)), olive ? 'H' : 'G');
    };
    round(px(2) + Q(8), Q(12), Q(9), false); round(px(7) + Q(9), py(10) + Q(8), Q(10), true);

    // ---------------------------------------------------------------- the ruin in the corner, under wisteria
    { const X = 0, Y = py(14);
      p.rect(X, Y, Q(40), H - Y, 'V'); p.rect(X + Q(30), Y, Q(10), H - Y, 'v');
      for (let y = Y + Q(8); y < H; y += Q(12)) { p.hline(X, X + Q(40) - 1, y, 'v'); p.hline(X, X + Q(29), y + 1, 'w'); }
      p.vline(X + Q(14), Y + Q(8), Y + Q(19), 'v'); p.vline(X + Q(9), Y + Q(20), Y + Q(31), 'v'); p.vline(X + Q(20), Y + Q(32), Y + Q(43), 'v');
      p.hline(X, X + Q(29), Y + Q(20), 'Y'); p.hline(X, X + Q(29), Y + Q(44), 'Y');
      p.poly([[X, Y - Q(8)], [X + Q(30), Y - Q(4)], [X + Q(46), Y + Q(4)], [X + Q(40), Y + Q(8)], [X, Y + Q(2)]], 'V');
      p.poly([[X + Q(30), Y - Q(4)], [X + Q(46), Y + Q(4)], [X + Q(40), Y + Q(8)], [X + Q(28), Y + Q(2)]], 'v'); p.line(X, Y - Q(8), X + Q(30), Y - Q(4), 'w');
      { const cx = X + Q(14), cy = Y + Q(34); p.ellipse(cx, cy, Q(5), Q(6), 'v'); p.hline(cx - Q(3), cx - Q(2), cy - Q(2), 'x'); p.hline(cx + Q(2), cx + Q(3), cy - Q(2), 'x'); p.vline(cx, cy - 1, cy + Q(2), 'x'); p.hline(cx - Q(2), cx + Q(2), cy + Q(4), 'x'); }
      for (const [x, y] of [[34, 10], [36, 16], [32, 22], [35, 30], [33, 38], [36, 46], [31, 50]]) { const a = X + Q(x), b = Y + Q(y); p.rect(a, b, Q(3), 2, 'g'); p.set(a + 1, b + 2, 'h'); p.set(a - 1, b + 1, 'G'); }
      for (const [x, y, n] of [[3, -2, 14], [8, 0, 18], [13, 1, 12], [18, 0, 16], [23, 1, 10], [29, 4, 8], [34, 6, 6], [40, 8, 9], [5, -1, 8]]) for (let k = 0; k < Q(n); k++) {
        const wdt = k < Q(n) * 0.4 ? 2 : k < Q(n) * 0.8 ? 1 : 0, c = k < 3 ? 'a' : k < Q(n) * 0.6 ? 'A' : 'Z';
        p.hline(X + Q(x) - (wdt >> 1), X + Q(x) + wdt - (wdt >> 1), Y + Q(y) + k, c); if (k % 4 === 1) p.set(X + Q(x) + 1, Y + Q(y) + k, 'w');
      }
      for (let x = 0; x < Q(46); x += 3) p.rect(X + x, Y - Q(4) + ((x * 7) % 5) + (x > Q(26) ? Q(6) : 0), 3, 2, x % 2 ? 'g' : 'h');
      // rubble and a fallen column drum beside it
      p.ellipse(px(2) + Q(10), py(16) + Q(4), Q(6), Q(4), 'v'); p.ellipse(px(2) + Q(9), py(16) + Q(2), Q(6), Q(3), 'V'); p.ellipse(px(2) + Q(8), py(16) + 1, Q(3), 1, 'w');
      p.rect(px(3) + Q(2), py(16) + Q(8), Q(9), Q(4), 'v'); p.hline(px(3) + Q(2), px(3) + Q(10), py(16) + Q(8), 'V'); }

    // ---------------------------------------------------------------- weeds and wildflowers where stone meets stone
    for (let k = 0; k < 110; k++) {
      const x = K.h2(k, 61) % W, y = K.h2(61, k) % H, c = at(Math.floor(x / T), Math.floor(y / T));
      if (c !== '.' || p.get(x, y) !== 'v') continue;
      if (k % 5) { p.set(x, y, 'g'); p.set(x + 1, y - 1, 'G'); p.set(x + 2, y, 'g'); p.set(x + 1, y, 'h'); }
      else { const f = ['m', 'w', 'L', 'S'][k % 4]; p.set(x, y, f); p.set(x + 1, y, LIGHT[f]); p.set(x, y + 1, 'g'); }
    }

    // ---------------------------------------------------------------- firelight from the burning houses; the lamps
    const fd = (x, y) => Math.min(...FIRES.map(([fx, fy]) => Math.hypot(x - fx, (y - fy) * 1.35)));
    const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const ramp = (x, y, d, a0, a1) => (d - a0) / (a1 - a0) > (BAY[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
    const ld = (x, y) => Math.min(...LAMPS.map(([lx, ly]) => Math.hypot(x - lx, (y - ly) * 1.3)));
    p.tint(HM.DUSK, (x, y) => { const d = fd(x, y); return d > Q(70) || (d > Q(36) && ramp(x, y, d, Q(36), Q(70))); }, 0, 0, W - 1, H - 1);
    p.tint(WARM, (x, y) => { const d = fd(x, y), l = ld(x, y); return d < Q(18) || (d < Q(30) && !ramp(x, y, d, Q(18), Q(30))) || l < Q(5) || (l < Q(9) && !ramp(x, y, l, Q(5), Q(9))); });
    for (const [x, y] of LAMPS) { p.vline(x, y - 1, y + Q(14), 'k'); p.rect(x - 1, y - Q(4), Q(3), Q(4), 'F'); p.set(x, y - Q(5), 'k'); p.hline(x - 1, x + 1, y, 'E'); }
    return p;
  }

  // the flames over the north street, and three plumes carried out over the water by the land breeze
  const FLAMES = [[px(7.6), -Q(4)], [px(8.2), 0], [px(9.8), -Q(6)], [px(10.4), -Q(2)], [px(18.4), -Q(2)], [px(19.1), Q(2)], [px(9.1), -Q(3)]];
  function smoke(c, t) {
    const p = new Pix(W, Q(60));
    for (const [fx, fy, n] of [[FIRES[0][0], Q(8), 22], [FIRES[1][0], Q(6), 20], [FIRES[2][0], Q(10), 18]]) {
      for (let k = n; k >= 0; k--) {
        const drift = (t / 60) % Q(9);
        const cx = fx + k * Q(9) + drift, cy = fy - 2 - k * Q(1.6) + Math.sin(t / 500 + k * 0.9) * 1.2 + Q(4), r = Q(3.5) + k * Q(0.75);
        p.ellipse(Math.round(cx + 1), Math.round(cy + 2), Math.round(r + 1), Math.round(r * 0.7 + 1), k < 4 ? 'R' : 'l');
        p.ellipse(Math.round(cx), Math.round(cy), Math.round(r), Math.round(r * 0.7), k < 3 ? 'l' : 'L');
        p.ellipse(Math.round(cx - r * 0.35), Math.round(cy - r * 0.3), Math.max(1, Math.round(r * 0.45)), Math.max(1, Math.round(r * 0.25)), k < 3 ? 'L' : 'm');
      }
    }
    p.draw(c, 0, -Q(4));
  }
  let baseCv = null;
  function draw(c, t) {
    if (!baseCv) { const p = paint(); baseCv = document.createElement('canvas'); baseCv.width = W; baseCv.height = H; p.draw(baseCv.getContext('2d')); }
    c.drawImage(baseCv, 0, 0);
    const k = Math.floor(Math.max(0, t) / 120);
    FLAMES.forEach(([x, y], i) => HM.blit(c, TONGUE[(k + i) % 3], x, y));
    if (k % 7 === 0) { c.fillStyle = HM.P.E; c.fillRect(px(18) + Q(86), py(8) + Q(23), Q(3), Q(5)); } // the stern lantern breathes
    smoke(c, t);
  }
  return {
    T, W, H, draw,
    front: (c) => HM.drawFront(c, 2), // the wisteria bough over the top-left corner, in front of everything
    ambience: { weather: ['embers'], smoke: FIRES.map(([x, y]) => [x, y + Q(6)]), wind: 0.3,
      lights: LAMPS.map(([x, y]) => ({ x, y: y - Q(2), r: Q(14), c: 'F', flicker: 0.15 })) },
    focus: [px(10), py(3)],
  };
}
