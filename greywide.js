// Greywater, expanded (rules/wide-greywater.js; docs/EXPANSION.md), painted natively at a tile pitch of T (20).
// greywater.js's evening and its hand (broad flat drifts of meadow, chunky trees and mounds, ivory stone gone lilac),
// recomposed on the bigger point: the false king's castle drawn whole at this size (the user, Dec 15: the castles and
// forts cleaned up now they are bigger): an imperial plinth rising out of a two-tile moat, the curtain wall with round
// corner towers under clay cones, an outer bailey and an inner ward with an arch between them, the keep over the north
// wall flying the grey banner with the gilt crown, the gatehouse and its braziers, the counting-house against the west
// wall, the Well-City well, wisteria pulling a corner down. Everything takes the lilac evening except where fire is.
// The siege changes the ground (the moat drained, the rain's mud, the drawbridge, the postern): drawn live from the
// battle's own map, as greywater.js does.
import * as K from './paintkit.js';
import { ROWS as rows, TW, TH, MOVED } from './rules/wide-greywater.js';
const HM = window.HM;
const { Pix, SHADE, LIGHT, WARM } = HM;

// Evening: one step down every ramp, greens toward Dusk, ivory stone to Lilac (greywater.js)
const EVENING = {
  G: 'g', H: 'G', g: 'h', h: 'I', T: 't', U: 'T', t: 'u', u: 'k', w: 'm', V: 'm', v: 'L', x: 'l', m: 'L', L: 'l', l: 'I',
  S: 'R', R: 'r', r: 's', Y: 'y', F: 'E', a: 'A', A: 'Z',
};
const ss = (u) => u * u * (3 - 2 * u);
const MOAT = new Set(MOVED.shifts.sluice.map(([x, y]) => `${x},${y}`));
const BRIDGE = MOVED.shifts.sortie;
const POSTERN = MOVED.shifts.postern;

export function makeGreyWide(T = 20) {
  const W = TW * T, H = TH * T, k16 = T / 16, Q = (n) => Math.round(n * k16);
  const px = (x) => Math.round(x * T), py = (y) => Math.round(y * T);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const moat = (x, y) => MOAT.has(`${x},${y}`);
  // the castle's lines
  const cx0 = px(20), cx1 = px(33), cy0 = py(2), cy1 = py(13), gateX = px(26), innerY = py(7);
  // where the firelight falls: [x, y, radius]
  const CAMP = [px(5) + Q(10), py(21) + Q(6)], LANT = [px(16) + Q(3), py(10) + Q(3)];
  const LIGHTS = [[gateX - Q(2), py(12) + Q(6), Q(15)], [gateX + T + Q(2), py(12) + Q(6), Q(15)], [gateX + T / 2, py(3) - Q(6), Q(13)],
    [LANT[0] + 1, LANT[1] + Q(2), Q(12)], [CAMP[0], CAMP[1], Q(17)], [px(31) + Q(6), py(17) + Q(9), Q(10)], [px(21) + Q(5), py(4) + Q(10), Q(8)],
    [px(8) + Q(10), py(10) + Q(10), Q(8)], [px(13) + Q(10), py(22) + Q(10), Q(8)]];

  /** a smooth 0..1 field over the tiles that match test (blends across tile edges, shores wander a little) */
  const field = (test) => {
    const g = (x, y) => (test(at(Math.max(0, Math.min(TW - 1, x)), Math.max(0, Math.min(TH - 1, y))), x, y) ? 1 : 0);
    return (X, Y) => {
      const fx = (X + Math.sin(Y / 11) * Q(2)) / T - 0.5, fy = (Y + Math.sin(X / 13) * Q(2)) / T - 0.5;
      const x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), w = ss(fy - y0);
      const a = g(x0, y0), b = g(x0 + 1, y0), c = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1);
      return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
    };
  };

  let solid = null; // 1: something stands here, 2: a shadow lies here
  function paint() {
    const p = new Pix(W, H);
    // ---------------------------------------------------------------- meadow, in broad drifts
    p.rect(0, 0, W, H, 'G');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { // broad drifts, long east-west as greywater.js's are
      const v = K.vnoise(x, y * 2.2, Q(44), 5), d = K.vnoise(x, y * 1.6, Q(36), 11);
      if (v > 0.76 || (v > 0.72 && K.dither(x, y, (v - 0.72) / 0.04))) p.set(x, y, 'H');
      else if (d < 0.16 || (d < 0.2 && K.dither(x, y, (0.2 - d) / 0.04))) p.set(x, y, 'g');
    }

    // ---------------------------------------------------------------- the sea: sand, then shallows, then deep
    const sea = field((c, x, y) => c === '~' && !moat(x, y)), sand = field((c) => c === 'd');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const tx = Math.floor(x / T), ty = Math.floor(y / T); if (moat(tx, ty) || at(tx, ty) === '#' || at(tx, ty) === 'o' || at(tx, ty) === 'C') continue;
      const f = sea(x, y);
      if (f > 0.5) p.set(x, y, f > 0.92 ? 't' : f > 0.68 ? 'T' : 'U');
      else if (f > 0.38 || sand(x, y) > 0.45) p.set(x, y, (x * 7 + y * 3) % 19 === 0 ? 'v' : (x * 5 + y * 11) % 31 === 0 ? 'x' : 'V');
    }
    for (let k = 0; k < 70; k++) { const x = K.h2(k, 71) % W, y = K.h2(71, k) % H, l = Q(4 + (k % 5)); if (sea(x, y) > 0.95 && sea(x + l, y) > 0.95) p.hline(x, x + l, y, 'U'); }

    // ---------------------------------------------------------------- the moat: a straight channel, lined in imperial stone
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) if (moat(tx, ty)) {
      const X = px(tx), Y = py(ty);
      for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) {
        const x = X + i, y = Y + j, edge = (!moat(tx - 1, ty) && at(tx - 1, ty) !== '~' && i < Q(4)) || (!moat(tx, ty + 1) && at(tx, ty + 1) !== '~' && j > T - Q(4) - 1);
        p.set(x, y, edge ? 't' : 'T');
      }
    }
    for (let k = 0; k < 40; k++) { const [tx, ty] = MOVED.shifts.sluice[K.h2(k, 5) % MOVED.shifts.sluice.length], x = px(tx) + (K.h2(5, k) % T), y = py(ty) + (K.h2(k, k) % T); p.hline(x, x + Q(4), y, 'U'); p.hline(x + 1, x + Q(4) - 1, y + 1, 't'); }
    // revetment: the bank the Empire cut, squared stone, along the outer side of both arms
    { const X = px(18); p.rect(X - Q(3), 0, Q(3), py(15), 'V'); p.vline(X - 1, 0, py(15), 'v'); p.vline(X - Q(3), 0, py(15), 'w'); for (let y = Q(4); y < py(15); y += Q(9)) p.hline(X - Q(3), X - 1, y, 'x');
      const Y = py(15); p.rect(X - Q(3), Y, px(33) - X + Q(3), Q(3), 'V'); p.hline(X - Q(3), px(33) - 1, Y, 'v'); p.hline(X - Q(3), px(33) - 1, Y + Q(3) - 1, 'x'); for (let x = X + Q(6); x < px(33); x += Q(11)) p.vline(x, Y, Y + Q(3) - 1, 'x'); }

    // ---------------------------------------------------------------- lanes: the southern road to the bridge, and a track to each door
    const lane = (pts, w) => {
      for (let k = 0; k + 1 < pts.length; k++) {
        const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
        for (let s = 0; s <= n; s++) p.ellipse(Math.round(ax + ((bx - ax) * s) / n), Math.round(ay + ((by - ay) * s) / n), w, Math.max(1, w - 2), 'v');
        for (let s = 0; s <= n; s += 3) p.set(Math.round(ax + ((bx - ax) * s) / n) - 1, Math.round(ay + ((by - ay) * s) / n) - 1, 'V');
      }
    };
    const c = (x, y) => [px(x), py(y)]; // tile units -> pixels
    lane([c(-0.3, 19.5), c(6, 19.5), c(11.5, 19.4), c(13.5, 17.5), c(15, 16.5), c(16.8, 16.2), c(18, 15.5), c(24, 15.5), c(26.5, 15.4), c(26.5, 15)], Q(5));
    lane([c(26.6, 15.6), c(28, 16.8), c(29.4, 18.4), c(29.6, 20.4), c(30.4, 22)], Q(3)); lane([c(28.4, 17.2), c(30.2, 17.8), c(31.2, 17.8)], Q(2)); // the coast road to the hamlet
    lane([c(10.5, 19.4), c(10.5, 21.6), c(12.4, 22.6), c(13.4, 22.8)], Q(3)); lane([c(10.5, 21.6), c(10.5, 23.8)], Q(2)); // to the tenant farm
    lane([c(8.4, 19.3), c(8.6, 13), c(8.5, 10.9)], Q(2)); lane([c(8.6, 10.6), c(9.4, 8.6), c(10.5, 6.5), c(13, 5.4)], Q(1)); // up to the miller's widow
    lane([c(9.0, 11.4), c(12.5, 10.8), c(15.4, 10.9)], Q(2)); // across to the Lamp safehouse
    lane([c(13.4, 22.8), c(15.5, 24), c(17, 25.6), c(19.5, 25.9)], Q(2)); // on to the croft
    lane([c(6.5, 19.6), c(6.4, 24), c(6.5, 27.7)], Q(2)); // the cottage under the wood
    lane([c(27.2, 15.5), c(30, 15.6), c(32.4, 15.5)], Q(2)); // along the moat to the sluice-gate
    // the fields: wheat in rows round the tenant farm and the croft, a stubble strip, a kitchen garden at the widow's
    const rowsOf = (X0, Y0, w, h, c1, c2, step = 4) => { for (let y = Y0; y < Y0 + h; y += step) for (let x = X0; x < X0 + w; x += Q(9)) { const tx = Math.floor(x / T), ty = Math.floor(y / T); if (at(tx, ty) !== '.') continue; p.rect(x, y, Q(7), 2, c1); p.hline(x, x + Q(7) - 1, y + 2, c2); } };
    rowsOf(px(11) + 2, py(23) + 2, px(4) - 4, py(2) - 4, 'Y', 'y'); rowsOf(px(15) + 2, py(22) + 2, px(2), py(1) - 4, 'Y', 'y'); rowsOf(px(11) + 2, py(25) + 2, px(3), py(1) - 4, 'y', 'v', 5);
    rowsOf(px(17) + 2, py(26) + 2, px(4), py(2) - 4, 'Y', 'y'); rowsOf(px(20) + 2, py(24) + 2, px(2) - 4, py(1) - 4, 'y', 'v', 5);
    rowsOf(px(6) + 2, py(10) + Q(3), px(2) - 4, Q(12), 'g', 'h', 3);

    const under = p.a.slice();
    // ---------------------------------------------------------------- what stands up casts a shadow to the lower right
    const sq = new Pix(W, H);
    const shadow = (pts) => {
      const xs = pts.map((v) => v[0]), ys = pts.map((v) => v[1]);
      const x0 = Math.max(0, Math.min(...xs)), x1 = Math.min(W - 1, Math.max(...xs)), y0 = Math.max(0, Math.min(...ys)), y1 = Math.min(H - 1, Math.max(...ys));
      sq.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!sq.get(x, y), x0, y0, x1, y1);
      for (let y = y0; y <= y1; y++) sq.a.fill(0, y * W + x0, y * W + x1 + 1);
    };

    // hedgerows along the field edges and the road: the tenants' bounds, low and dark, gapped where a gate is
    const hedge = (x0, y0, x1, y1) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      const pts = [];
      for (let s = 0; s <= n; s += 2) { const x = Math.round(x0 + ((x1 - x0) * s) / n), y = Math.round(y0 + ((y1 - y0) * s) / n), h = K.h2(x, y);
        if (h % 23 === 0) { s += Q(8); continue; } // a gate
        pts.push([x, y, h]); }
      for (const [x, y] of pts) p.ellipse(x + 1, y + 3, 3, 2, SHADE.G);
      for (const [x, y, h] of pts) p.ellipse(x, y, 3, 2 + (h % 2), 'g');
      for (const [x, y, h] of pts) { p.ellipse(x - 1, y - 1, 2, 1, 'G'); if (h % 3 === 0) p.set(x - 1, y - 2, 'H'); }
    };
    hedge(px(11), py(23), px(11), py(26)); hedge(px(11), py(26), px(15) - 2, py(26)); hedge(px(15) - 2, py(23) + 4, px(15) - 2, py(26));
    hedge(px(17), py(28), px(21), py(28)); hedge(px(21), py(26), px(21), py(28));
    hedge(px(1), py(18) + 4, px(5), py(18) + 4); hedge(px(1), py(21) - 3, px(1), py(25));
    hedge(px(9) + 8, py(13), px(13), py(13)); hedge(px(13), py(8), px(13), py(13)); hedge(px(1), py(9), px(7), py(9));
    hedge(px(21), py(20), px(26), py(19) + 6); hedge(px(4), py(29) + 6, px(10), py(29) + 6);
    // hills: low mounds (greywater.js's, at this size)
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'h') {
      const X = px(x), Y = py(y);
      shadow([[X + Q(4), Y + Q(14)], [X + Q(22), Y + Q(12)], [X + Q(24), Y + Q(18)], [X + Q(6), Y + Q(19)]]);
      p.ellipse(X + Q(8), Y + Q(10), Q(9), Q(6), 'g'); p.ellipse(X + Q(7), Y + Q(9), Q(8), Q(5), 'G'); p.ellipse(X + Q(5), Y + Q(7), Q(5), Q(2), 'H'); p.ellipse(X + Q(11), Y + Q(11), Q(2), 1, 'v'); p.set(X + Q(10), Y + Q(10), 'V');
    }
    // the mountains in the north-west corner: lilac stone, one snow-capped
    for (const [X, Y, top, snow, s] of [[px(2) + Q(4), py(2) + Q(4), -2, false, 1.1], [px(0) + Q(2), py(2) + Q(10), 0, false, 1.2], [px(3) + Q(6), py(1) - Q(2), -4, false, 0.9], [px(1) + Q(4), py(1) + Q(2), -14, true, 1.4], [px(0) - Q(2), py(0) + Q(10), -8, true, 1.1]]) {
      const R = (n) => Math.round(Q(n) * s);
      shadow([[X + R(8), Y - R(8) + R(top)], [X + R(30), Y + R(10)], [X + R(18), Y + R(14)]]);
      p.poly([[X - R(12), Y + R(12)], [X + R(6), Y - R(12) + R(top)], [X + R(24), Y + R(12)]], 'l'); p.poly([[X - R(12), Y + R(12)], [X + R(6), Y - R(12) + R(top)], [X + R(8), Y + R(12)]], 'L');
      p.poly([[X - R(4), Y + R(4)], [X + R(6), Y - R(12) + R(top)], [X + R(7), Y + R(2)]], 'm'); p.line(X + R(7), Y - R(9) + R(top), X + R(12), Y + R(11), 'I');
      if (snow) p.poly([[X + R(1), Y - R(3) + R(top)], [X + R(6), Y - R(12) + R(top)], [X + R(11), Y - R(3) + R(top)], [X + R(6), Y - R(5) + R(top)]], 'w');
    }
    // trees: round oaks and dark pines, a few to a wood tile, never in a row
    const tree = (X, Y, r, kind) => {
      shadow([[X, Y + r], [X + r * 2 + 2, Y + r - 2], [X + r * 2 + 4, Y + r + 2], [X + 2, Y + r + 3]]);
      p.rect(X, Y + r - 2, 2, Q(4), 's');
      if (kind === 'pine') { p.poly([[X + 1, Y - r - Q(4)], [X + r + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'h'); p.poly([[X + 1, Y - r - Q(4)], [X + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'g'); return; }
      p.ellipse(X + 1, Y + 1, r, r - 1, 'h'); p.ellipse(X, Y, r, r - 1, 'g'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'G'); p.set(X - 2, Y - 3, 'H'); p.set(X - 1, Y - 3, 'H');
    };
    const SPOTS = [[[4, 5, 6], [12, 9, 5], [5, 14, 4], [15, 15, 4]], [[11, 4, 6], [4, 11, 5], [13, 14, 4]], [[8, 6, 7], [3, 14, 4], [15, 12, 4], [16, 3, 3]]];
    const TREES = [];
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'f') SPOTS[(x * 3 + y) % 3].forEach(([dx, dy, r], k) => TREES.push([px(x) + Q(dx), py(y) + Q(dy), Q(r), (x + y + k) % 4 === 0 ? 'pine' : 'oak']));
    // lone trees along the hedgerows and the road, out in the open
    for (let k = 0; k < 40; k++) { const tx = K.h2(k, 29) % TW, ty = K.h2(29, k) % TH; if (at(tx, ty) !== '.' || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => ['-', '~', 'v', '#', 'd'].includes(at(tx + dx, ty + dy))) || k % 3) continue; TREES.push([px(tx) + Q(6 + (k % 6)), py(ty) + Q(7), Q(5), k % 4 ? 'oak' : 'pine']); }
    TREES.sort((a, b) => a[1] - b[1]).forEach(([X, Y, r, kind]) => tree(X, Y, r, kind));

    // ---------------------------------------------------------------- the castle
    shadow([[cx1, cy0], [cx1 + Q(12), cy0 + Q(10)], [cx1 + Q(12), cy1 + Q(16)], [cx0 + Q(10), cy1 + Q(16)], [cx0 + Q(10), cy1]]);
    // the plinth's face where it rises out of the moat and the sea: imperial ashlar, plain courses, the waterline
    p.rect(cx0, cy1, cx1 - cx0, Q(9), 'V'); p.hline(cx0, cx1 - 1, cy1 + Q(4), 'v'); p.hline(cx0, cx1 - 1, cy1 + Q(8), 'U'); p.hline(cx0, cx1 - 1, cy1 + Q(9), 'T');
    for (let x = cx0 + Q(3); x < cx1; x += Q(12)) { p.vline(x, cy1, cy1 + Q(3), 'v'); p.vline(x + Q(6), cy1 + Q(5), cy1 + Q(7), 'v'); }
    p.rect(cx1, cy0 + Q(4), Q(4), cy1 - cy0 + Q(5), 'v'); p.vline(cx1 + Q(4), cy0 + Q(4), cy1 + Q(9), 'x'); // its east face, in shadow, in the sea
    // the wall walk: a ring one tile thick, lit on its north and west, crenels on the outer edge
    p.rect(cx0, cy0, cx1 - cx0, cy1 - cy0, 'V');
    const yard = (x0, y0, x1, y1) => { // flagstones, worn
      p.rect(x0, y0, x1 - x0, y1 - y0, 'v');
      for (let y = y0 + Q(5); y < y1; y++) for (let x = x0; x < x1; x++) { const row = ((y - y0) / Q(5)) | 0; if ((y - y0) % Q(5) === 0 || (x + row * Q(4)) % Q(9) === 0) p.set(x, y, 'x'); else if ((x * 3 + y) % 17 === 0) p.set(x, y, 'V'); }
    };
    yard(px(21), py(3), px(32), innerY); yard(px(21), py(8), px(32), py(12));
    for (let i = 0; i < cx1 - cx0; i += Q(4)) { p.rect(cx0 + i, cy0, Q(2), Q(2), 'x'); p.rect(cx0 + i, cy1 - Q(2), Q(2), Q(2), 'x'); }
    for (let j = 0; j < cy1 - cy0; j += Q(4)) { p.rect(cx0, cy0 + j, Q(2), Q(2), 'x'); p.rect(cx1 - Q(2), cy0 + j, Q(2), Q(2), 'x'); }
    p.hline(cx0 + Q(2), cx1 - Q(3), cy0 + Q(2), 'w'); p.vline(cx0 + Q(2), cy0 + Q(2), cy1 - Q(3), 'w');
    // the inner faces of the walls standing over the yards: the north wall over the ward, the inner wall over the bailey
    p.rect(px(21), py(3), px(32) - px(21), Q(5), 'x'); p.hline(px(21), px(32) - 1, py(3) + Q(2), 'y');
    p.rect(px(21), py(8), px(32) - px(21), Q(5), 'x'); p.hline(px(21), px(32) - 1, py(8) + Q(2), 'y');
    p.vline(px(21), py(3), py(12) - 1, 'x'); p.vline(px(32) - 1, py(3), py(12) - 1, 'x'); p.hline(px(21), px(32) - 1, py(12) - 1, 'x'); // the walk's inner edge
    // the way up from the gate to the keep: big worn slabs, set by the Empire, the yard's cobbles round them
    { const m = gateX + (T >> 1), hw = Q(9);
      for (const [y0, y1] of [[py(5) + Q(4), innerY], [py(8) + Q(5), py(12) - 1]]) {
        p.rect(m - hw, y0, 2 * hw, y1 - y0, 'V'); p.vline(m - hw, y0, y1 - 1, 'x'); p.vline(m + hw - 1, y0, y1 - 1, 'x');
        for (let y = y0 + Q(8); y < y1; y += Q(8)) { p.hline(m - hw, m + hw - 1, y, 'v'); p.vline(m + ((y >> 3) % 2 ? -Q(3) : Q(3)), y - Q(8) + 1, y - 1, 'v'); }
      }
      // grass has the bailey's corners, where nobody walks
      for (const [cx, cy] of [[px(21) + Q(4), py(11) + Q(6)], [px(31), py(8) + Q(10)], [px(21) + Q(4), py(6) + Q(4)]])
        for (let j = -Q(6); j <= Q(6); j++) for (let i = -Q(10); i <= Q(10); i++) if ((i * i) / Q(10) ** 2 + (j * j) / Q(6) ** 2 < 1 && K.dither(cx + i, cy + j, 0.75 - (i * i) / Q(10) ** 2)) p.set(cx + i, cy + j, (i + j) % 5 ? 'g' : 'h');
    }
    // the inner wall between ward and bailey: crenelled both sides, open in the middle under an arch
    { p.rect(px(21), innerY, px(32) - px(21), T, 'V'); for (let x = px(21); x < px(32); x += Q(4)) { p.rect(x, innerY, Q(2), Q(2), 'x'); p.rect(x, innerY + T - Q(2), Q(2), Q(2), 'x'); } p.hline(px(21), px(32) - 1, innerY + Q(2), 'w');
      const ax0 = px(25), ax1 = px(28);
      yard(ax0, innerY, ax1, innerY + T); // the paving runs on through the arch
      for (const [X, side] of [[ax0 - Q(8), -1], [ax1, 1]]) { // the arch's two piers, square, capped
        shadow([[X + Q(8), innerY - Q(6)], [X + Q(14), innerY], [X + Q(14), innerY + T + Q(2)], [X + Q(2), innerY + T + Q(2)]]);
        p.rect(X, innerY - Q(6), Q(8), T + Q(6), 'V'); p.rect(X + Q(5), innerY - Q(6), Q(3), T + Q(6), 'v'); p.hline(X, X + Q(7), innerY - Q(6), 'w');
        for (let i = 0; i < Q(8); i += Q(3)) p.rect(X + i, innerY - Q(8), Q(2), Q(2), 'V'); p.hline(X, X + Q(7), innerY + Q(4), 'Y'); p.rect(X + Q(3), innerY - Q(2), Q(2), Q(3), 'k');
      }
      p.rect(ax0, innerY - Q(4), ax1 - ax0, Q(5), 'V'); p.hline(ax0, ax1 - 1, innerY - Q(4), 'w'); p.hline(ax0, ax1 - 1, innerY + 1, 'x'); // the span over the arch
      for (let x = ax0 + Q(2); x < ax1 - Q(2); x += Q(6)) p.vline(x, innerY - Q(3), innerY, 'v');
    }
    // the Well-City well in the ward, bronze and lapis, that the castle was built round
    { const X = px(30) + T / 2, Y = py(4) + Q(11); p.ellipse(X, Y, Q(7), Q(5), 'n'); p.ellipse(X, Y - 1, Q(7), Q(4), 'N'); p.ellipse(X, Y - 1, Q(5), Q(3), 'B'); p.ellipse(X, Y - 1, Q(2), 1, 'K'); p.set(X - Q(4), Y - Q(3), 'U'); for (const dx of [-6, 0, 5]) p.set(X + Q(dx), Y + Q(2), 'Y'); }
    // the counting-house against the west wall: slate roof, an iron-bound door, shutters (siege.js SIEGE.counting)
    { const X = px(21), Y = py(4) - Q(4), w = Q(19), h = Q(14);
      shadow([[X + w, Y + 1], [X + w + Q(4), Y + Q(4)], [X + w + Q(4), Y + h + Q(4)], [X + w, Y + h + Q(4)]]);
      p.rect(X + 1, Y + Q(5), w - 2, h - Q(1), 'V'); p.rect(X + w - Q(5), Y + Q(5), Q(4), h - Q(1), 'v'); for (let j = Y + Q(7); j < Y + h + Q(4); j += Q(3)) p.hline(X + 1, X + w - 2, j, 'x');
      p.rect(X, Y - Q(1), w, Q(7), 'l'); for (let j = Y; j < Y + Q(6); j += 2) p.hline(X, X + w - 1, j, 'L'); p.hline(X, X + w - 1, Y + Q(6), 'k');
      p.rect(X + Q(10), Y + Q(9), Q(6), Q(9), 'r'); p.hline(X + Q(10), X + Q(15), Y + Q(12), 'x'); p.hline(X + Q(10), X + Q(15), Y + Q(15), 'x'); p.set(X + Q(14), Y + Q(13), 'Y');
      p.rect(X + Q(3), Y + Q(9), Q(4), Q(4), 'k'); p.vline(X + Q(5), Y + Q(9), Y + Q(12), 's'); p.set(X + Q(4), Y + Q(10), 'F'); }
    // a well-house and a stable in the bailey: the household's riders keep their horses here
    { const X = px(29) + Q(4), Y = py(9) + Q(2); shadow([[X + Q(36), Y], [X + Q(40), Y + Q(4)], [X + Q(40), Y + Q(18)], [X + Q(36), Y + Q(18)]]);
      p.rect(X, Y + Q(5), Q(36), Q(12), 'r'); for (let x = X; x < X + Q(36); x += Q(4)) p.vline(x, Y + Q(5), Y + Q(16), 's'); p.rect(X - 1, Y, Q(38), Q(6), 'R'); for (let j = Y + 1; j < Y + Q(6); j += 2) p.hline(X - 1, X + Q(36), j, 'S'); p.hline(X - 1, X + Q(36), Y + Q(6), 'k');
      for (const dx of [Q(4), Q(14), Q(24)]) { p.rect(X + dx, Y + Q(9), Q(6), Q(8), 'k'); p.hline(X + dx, X + dx + Q(5), Y + Q(12), 'r'); } }
    { const X = px(21) + Q(6), Y = py(10) + Q(4); for (let i = 0; i < 3; i++) { p.ellipse(X + i * Q(7), Y + Q(5), Q(3), Q(2), 'k'); p.rect(X + i * Q(7) - Q(3), Y, Q(6), Q(5), 'r'); p.ellipse(X + i * Q(7), Y, Q(3), 1, 'R'); } p.rect(X + Q(20), Y + Q(1), Q(8), Q(6), 'R'); p.hline(X + Q(20), X + Q(27), Y + Q(1), 'S'); } // barrels and a crate: the siege stores
    // wisteria has the south-west corner of the curtain, and is pulling it down
    for (const [x, n] of [[6, 11], [10, 15], [14, 9], [19, 13], [24, 7], [30, 10], [35, 8], [40, 12]]) {
      const X = cx0 + Q(x); p.ellipse(X, cy1 - Q(3), Q(3), Q(2), 'g');
      for (let k = 0; k < Q(n); k++) { const w = k < Q(n) * 0.4 ? 3 : k < Q(n) * 0.8 ? 2 : 1; p.hline(X - (w >> 1), X + w - 1 - (w >> 1), cy1 - 1 + k, k < Q(n) * 0.3 ? 'a' : k < Q(n) * 0.75 ? 'A' : 'Z'); }
    }
    // towers: round, ivory, clay cones; one at each corner and one halfway down each long wall
    const tower = (X, Y, r = 11) => {
      const R = Q(r);
      shadow([[X + Q(6), Y - Q(22)], [X + R + Q(8), Y - Q(8)], [X + R + Q(8), Y + Q(12)], [X, Y + Q(12)]]);
      p.ellipse(X, Y + Q(2), R + 1, Q(5) + 1, 'k'); p.rect(X - R - 1, Y - Q(10), 2 * R + 3, Q(12), 'x'); p.ellipse(X, Y + Q(2), R, Q(5), 'x'); p.rect(X - R, Y - Q(10), 2 * R + 1, Q(12), 'V'); p.rect(X + Q(4), Y - Q(10), R - Q(3), Q(12), 'v'); p.ellipse(X, Y + Q(2), R, Q(4), 'V'); p.ellipse(X + Q(5), Y + Q(2), R - Q(5), Q(2), 'v');
      p.hline(X - R, X + R, Y - Q(3), 'Y'); p.rect(X - 1, Y - Q(8), Q(2), Q(4), 'k');
      p.poly([[X - R - Q(2), Y - Q(9)], [X, Y - Q(27)], [X + R + Q(2), Y - Q(9)]], 'r'); p.poly([[X - R - Q(2), Y - Q(9)], [X, Y - Q(27)], [X, Y - Q(9)]], 'R'); p.line(X - R, Y - Q(10), X - 1, Y - Q(25), 'S');
      p.set(X, Y - Q(28), 'x');
    };
    // the keep, rising over the north wall: the false king's hall, lit
    { const w = Q(40), X = gateX + (T >> 1) - (w >> 1), Y = py(5) + Q(4), h = Q(44), m = X + (w >> 1);
      shadow([[X + w, Y - h - Q(6)], [X + w + Q(14), Y - h + Q(6)], [X + w + Q(14), Y + Q(8)], [X + Q(6), Y + Q(8)]]);
      p.rect(X - 1, Y - h - 1, w + 2, h + 1, 'x'); p.rect(X, Y - h, w, h, 'V'); p.rect(X + w - Q(10), Y - h, Q(10), h, 'v'); p.hline(X, X + w - 1, Y - Q(20), 'Y'); p.hline(X, X + w - 1, Y - h, 'w');
      for (let y = Y - h + Q(5); y < Y; y += Q(6)) p.hline(X + 1, X + w - Q(11), y, 'v'); // the courses
      for (const bx of [X, X + w - Q(4)]) { p.rect(bx, Y - h, Q(4), h, 'V'); p.vline(bx + Q(4) - 1, Y - h, Y - 1, 'x'); } // the buttresses
      p.rect(m - Q(5), Y - Q(13), Q(10), Q(13), 'k'); p.ellipse(m, Y - Q(13), Q(5), Q(4), 'k'); p.hline(m - Q(6), m + Q(5), Y - Q(18), 'x'); p.rect(m - Q(5), Y - Q(2), Q(10), Q(2), 'x');
      for (const wx of [X + Q(7), m - Q(2), X + w - Q(11)]) { p.rect(wx, Y - h + Q(7), Q(4), Q(7), 'F'); p.set(wx + 1, Y - h + Q(7), 'E'); p.rect(wx, Y - h + Q(19), Q(4), Q(5), 'F'); p.hline(wx, wx + Q(4) - 1, Y - h + Q(14), 'x'); }
      for (let i = 0; i < w; i += Q(5)) p.rect(X + i, Y - h - Q(4), Q(3), Q(4), 'V'); // battlements
      const top = Y - h - Q(20);
      p.poly([[X + Q(2), Y - h - Q(1)], [m, top], [X + w - Q(2), Y - h - Q(1)]], 'r'); p.poly([[X + Q(2), Y - h - Q(1)], [m, top], [m, Y - h - Q(1)]], 'R'); p.line(X + Q(3), Y - h - Q(2), m - 1, top + 2, 'S');
      // the banner of the King of Avarre, so-called: grey, a gilt crown sewn on it
      const fx = m; p.vline(fx, top - Q(14), top, 'x'); p.rect(fx + 1, top - Q(14), Q(12), Q(8), 'l'); p.hline(fx + 1, fx + Q(12), top - Q(7), 'I'); p.set(fx + Q(13), top - Q(11), 'l');
      p.set(fx + Q(4), top - Q(11), 'Y'); p.set(fx + Q(6), top - Q(12), 'Y'); p.set(fx + Q(8), top - Q(11), 'Y'); p.hline(fx + Q(4), fx + Q(8), top - Q(10), 'Y');
    }
    tower(cx0 + Q(6), cy0 + Q(12)); tower(cx1 - Q(7), cy0 + Q(12));
    tower(cx0 + Q(5), innerY + Q(14), 9); tower(cx1 - Q(6), innerY + Q(14), 9);
    // the gatehouse: two square towers, the arch open, the portcullis raised; braziers either side
    { const X = gateX, Y = cy1 + Q(4);
      for (const tx of [X - Q(11), X + T]) { shadow([[tx + Q(11), Y - Q(24)], [tx + Q(18), Y - Q(16)], [tx + Q(18), Y + Q(5)], [tx + Q(2), Y + Q(5)]]); p.rect(tx - 1, Y - Q(24) - 1, Q(11) + 2, Q(26) + 2, 'x'); p.rect(tx, Y - Q(24), Q(11), Q(26), 'V'); p.rect(tx + Q(8), Y - Q(24), Q(3), Q(26), 'v'); for (let i = 0; i < Q(11); i += Q(4)) { p.rect(tx + i - 1, Y - Q(27) - 1, Q(2) + 2, Q(3) + 1, 'x'); p.rect(tx + i, Y - Q(27), Q(2), Q(3), 'V'); } p.hline(tx, tx + Q(10), Y - Q(8), 'Y'); p.rect(tx + Q(4), Y - Q(18), Q(2), Q(4), 'k'); p.hline(tx, tx + Q(10), Y - Q(24), 'w'); }
      p.hline(X, X + T - 1, Y - Q(17) - 1, 'x'); p.rect(X, Y - Q(17), T, Q(19), 'V'); p.rect(X + Q(3), Y - Q(10), T - Q(6), Q(12), 'k'); p.ellipse(X + T / 2, Y - Q(10), T / 2 - Q(3), Q(4), 'k');
      for (let i = 0; i < T - Q(6); i += 2) p.vline(X + Q(3) + i, Y - Q(13), Y - Q(8), 'x'); p.hline(X + Q(3), X + T - Q(4), Y - Q(8), 'x');
      p.hline(X, X + T - 1, Y - Q(17), 'w'); p.hline(X, X + T - 1, Y - Q(13), 'v');
    }
    tower(cx0 + Q(6), cy1 + Q(2)); tower(cx1 - Q(7), cy1 + Q(2));
    // (the drawbridge, the moat's mud, the postern are drawn live, from the battle's ground: see draw)

    // ---------------------------------------------------------------- the sluice-gate and the gate-stone
    { const X = px(32) + Q(2), Y = py(15) + Q(2); // an iron wheel in an older housing, gold in every joint
      shadow([[X + Q(14), Y], [X + Q(18), Y + Q(4)], [X + Q(18), Y + Q(14)], [X + Q(14), Y + Q(14)]]);
      p.rect(X, Y, Q(14), Q(12), 'V'); p.rect(X + Q(10), Y, Q(4), Q(12), 'v'); p.hline(X, X + Q(13), Y, 'w'); for (let j = Y + Q(4); j < Y + Q(12); j += Q(4)) p.hline(X, X + Q(13), j, 'Y');
      const wx = X + Q(6), wy = Y - Q(2); for (let a = 0; a < 24; a++) { const t = (a / 24) * Math.PI * 2; p.set(Math.round(wx + Math.cos(t) * Q(5)), Math.round(wy + Math.sin(t) * Q(5)), 'k'); } for (let a = 0; a < 4; a++) { const t = (a / 4) * Math.PI; p.line(Math.round(wx - Math.cos(t) * Q(5)), Math.round(wy - Math.sin(t) * Q(5)), Math.round(wx + Math.cos(t) * Q(5)), Math.round(wy + Math.sin(t) * Q(5)), 'x'); }
      p.rect(X + Q(5), Y + Q(5), Q(3), Q(3), 'Y'); } // the eagle on the keystone
    { const X = px(27) + Q(5), Y = py(15) + Q(2); // cut over the bridge foot: LORD MERCER VANTRY, REX AVARIAE
      shadow([[X + Q(9), Y], [X + Q(14), Y + Q(4)], [X + Q(14), Y + Q(16)], [X + Q(9), Y + Q(16)]]);
      p.rect(X, Y, Q(9), Q(15), 'V'); p.rect(X + Q(7), Y, Q(2), Q(15), 'v'); p.hline(X, X + Q(8), Y, 'w'); for (const y of [Q(4), Q(6), Q(8)]) p.hline(X + Q(1), X + Q(5), Y + y, 'x'); p.rect(X + Q(3), Y + Q(11), Q(3), Q(2), 'k'); }

    // ---------------------------------------------------------------- the villages
    const house = (X, Y, w, h, roof = 'R') => { // X,Y: the foot of the front wall, left; w, h at 16px
      w = Q(w * 1.3); h = Q(h * 1.25);
      shadow([[X + w, Y - h - Q(4)], [X + w + Q(7), Y - h + Q(2)], [X + w + Q(7), Y + Q(3)], [X + Q(2), Y + Q(3)]]);
      p.rect(X, Y - h, w, h, 'V'); p.rect(X + w - Q(3), Y - h, Q(3), h, 'v'); p.rect(X + Q(2), Y - Q(6), Q(3), Q(6), 'k');
      const top = Y - h - Math.round(w * 0.55), mid = X + (w >> 1);
      p.poly([[X - Q(2), Y - h + 1], [mid, top], [X + w + Q(2), Y - h + 1]], SHADE[roof]); p.poly([[X - Q(2), Y - h + 1], [mid, top], [mid, Y - h + 1]], roof);
      p.line(X - 1, Y - h, mid, top + 1, LIGHT[roof]);
      return { win: (dx) => { p.rect(X + Q(dx * 1.3), Y - h + Q(3), Q(3), Q(3), 'F'); } };
    };
    // the miller's widow: a cottage, the millstone leant against it
    house(px(8) + Q(2), py(10) + Q(15), 13, 8).win(9);
    p.ellipse(px(9) + Q(8), py(10) + Q(11), Q(3), Q(4), 'l'); p.ellipse(px(9) + Q(8), py(10) + Q(11), 1, 1, 'I');
    // the Lamp safehouse: lilac roof, a lantern on a post that never goes out
    house(px(15) + Q(1), py(10) + Q(15), 11, 7, 'L').win(6);
    p.vline(LANT[0], LANT[1] - Q(1), LANT[1] + Q(12), 's'); p.rect(LANT[0] - 1, LANT[1], Q(3), Q(3), 'Y'); p.set(LANT[0], LANT[1] + 1, 'F');
    // the tenant farm, in its wheat; the croft; the cottage under the wood
    house(px(13) + Q(2), py(22) + Q(14), 13, 8, 'S').win(9); house(px(12) + Q(4), py(22) + Q(14), 6, 5, 'r'); // and its byre
    house(px(19) + Q(2), py(25) + Q(14), 12, 7).win(8);
    house(px(6) + Q(2), py(27) + Q(14), 11, 7, 'S').win(7);
    // the fishers' hamlet: a hut on the sand, nets on poles, a boat turned over, the jetty
    house(px(31) + Q(2), py(17) + Q(14), 11, 7).win(6);
    for (const x of [px(31) + Q(2), px(31) + Q(12)]) p.vline(x, py(18) + Q(4), py(18) + Q(14), 's');
    for (let i = 0; i < Q(9); i++) for (let j = 0; j < Q(7); j += 2) p.set(px(31) + Q(3) + i, py(18) + Q(5) + j + (i % 2), 'l');
    p.ellipse(px(31) + Q(4), py(19) + Q(12), Q(7), Q(2), 'r'); p.hline(px(31) - Q(2), px(31) + Q(10), py(19) + Q(11), 'R');
    for (let x = px(32) + Q(4); x < px(34) + Q(8); x++) p.vline(x, py(17) + Q(6), py(17) + Q(10), (x >> 2) % 2 ? 'R' : 'r');
    for (const x of [px(33) + Q(4), px(34) + Q(6)]) { p.vline(x, py(17) + Q(10), py(17) + Q(14), 's'); p.hline(x - 1, x + 2, py(17) + Q(14), 'U'); }

    // ---------------------------------------------------------------- Hollowmarch's camp on the road: a tent, a banner, a fire
    { const X = px(4) + Q(10), Y = py(21) + Q(2);
      shadow([[X + Q(10), Y - Q(12)], [X + Q(22), Y - Q(2)], [X + Q(20), Y + Q(4)], [X, Y + Q(4)]]);
      p.poly([[X - Q(11), Y + Q(3)], [X, Y - Q(13)], [X + Q(11), Y + Q(3)]], 't'); p.poly([[X - Q(11), Y + Q(3)], [X, Y - Q(13)], [X, Y + Q(3)]], 'T'); p.vline(X, Y - Q(4), Y + Q(2), 'k');
      p.vline(X + Q(16), Y - Q(22), Y + Q(2), 'x'); p.rect(X + Q(17), Y - Q(22), Q(8), Q(5), 'U'); p.set(X + Q(25), Y - Q(20), 'U'); p.hline(X + Q(17), X + Q(24), Y - Q(18), 'T');
      p.ellipse(CAMP[0], CAMP[1] + Q(2), Q(5), Q(2), 'x'); p.hline(CAMP[0] - Q(4), CAMP[0] + Q(4), CAMP[1] + Q(1), 's');
      for (const [dx, dy] of [[-Q(8), Q(4)], [Q(7), Q(5)]]) { p.rect(CAMP[0] + dx, CAMP[1] + dy, Q(5), Q(2), 'r'); p.hline(CAMP[0] + dx, CAMP[0] + dx + Q(5) - 1, CAMP[1] + dy, 'R'); } // logs to sit on
    }

    // ---------------------------------------------------------------- evening falls on all of it, except where fire is
    // what stands on the ground (not its shadow): the rain's mud goes round it
    solid = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) { const a = p.a[i], u = under[i]; if (a !== u && a !== SHADE[u] && a !== SHADE[SHADE[u]]) solid[i] = 1; else if (a !== u) solid[i] = 2; }
    p.tint(EVENING, (x, y) => {
      for (const [lx, ly, r] of LIGHTS) { const d = Math.hypot(x - lx, (y - ly) * 1.2); if (d < r - 2 || (d < r && (x + y) % 2 === 0)) return false; }
      return true;
    });
    p.tint(WARM, (x, y) => {
      for (const [lx, ly, r] of LIGHTS) { const d = Math.hypot(x - lx, (y - ly) * 1.2); if (d < r - Q(6) || (d < r - Q(4) && (x + y) % 2 === 0)) return true; }
      return false;
    });
    return p;
  }

  /** what the siege has done to the ground: the moat drained to mud, the rain's mud, the drawbridge up or down, the
   *  postern open (evening colours) */
  let groundKey = null, groundCv = null;
  function ground(tiles) {
    const t = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : tiles ? tiles[y * TW + x] : at(x, y));
    const key = tiles || 'start';
    if (key === groundKey) return groundCv;
    const q = new Pix(W, H), mset = (x, y, st, c) => q.set(x, y, st === 2 ? SHADE[c] || c : c);
    // mud where the moat ran out: dark silt, the stone lining showing, puddles left behind
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (moat(x, y) && t(x, y) === 's') {
      const X = px(x), Y = py(y), top = y === 13 && x >= 20 && x <= 32 ? Q(9) : 0; // the plinth stands in the south arm
      for (let j = top; j < T; j++) for (let i = 0; i < T; i++) {
        const gx = X + i, gy = Y + j, h = ((gx * 73856093) ^ (gy * 19349663)) >>> 0, pool = Math.sin(gx / 7) + Math.sin(gy / 3 + gx / 11);
        q.set(gx, gy, pool > 1.55 ? 't' : pool > 1.42 ? 'u' : h % 31 === 0 ? 'x' : h % 11 === 0 ? 'K' : K.dither(gx, gy, 0.45 + 0.35 * Math.sin(gy / 5 + gx / 9)) ? 'I' : 'k');
      }
      if (!top && !moat(x, y - 1)) q.hline(X, X + T - 1, Y, 'k');
      if (!moat(x - 1, y)) q.vline(X, Y + top, Y + T - 1, 'k');
    }
    // the rain's mud on the low fields (siege.js, the rain): the grass trodden into wet grey-brown earth, puddles holding
    // the sky. A soft field, not tiles: its edge wanders, and the grass shows through.
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (t(x, y) === 'm') {
      const X = px(x), Y = py(y), soft = (dx, dy) => t(x + dx, y + dy) !== 'm';
      for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) {
        const gx = X + i, gy = Y + j, st = solid ? solid[gy * W + gx] : 0; if (st === 1) continue;
        const h = ((gx * 73856093) ^ (gy * 19349663)) >>> 0, wob = Q(2.5) + Q(2.5) * Math.sin(gx / 3.1 + gy / 4.7) * Math.cos(gy / 2.3 - gx / 5.9);
        const edge = Math.min(soft(-1, 0) ? i : 99, soft(1, 0) ? T - 1 - i : 99, soft(0, -1) ? j : 99, soft(0, 1) ? T - 1 - j : 99);
        if (edge < wob || (edge < wob + 2 && h % 3)) continue;
        const pool = Math.sin(gx / 6 + gy / 11) + Math.sin(gy / 2.7 - gx / 14), patch = Math.sin(gx / 4.3 + gy / 6.1) + 0.7 * Math.sin(gy / 3.3 - gx / 8.9);
        if (pool > 1.62) mset(gx, gy, st, pool > 1.66 && Math.sin(gy / 2.7 - gx / 14 + 0.5) > 0.97 ? 'T' : 't');
        else if (pool > 1.52) mset(gx, gy, st, 'h');
        else if (patch > 1.1 && h % 9) mset(gx, gy, st, 'h');
        else if (patch < -1.2 && h % 4) continue;
        else mset(gx, gy, st, h % 53 === 0 ? 'v' : 'x');
      }
    }
    // the postern the Lamplighter's Lantern found (siege.js): stepping stones over the moat, a low dark door in the wall
    { const [a, b, d] = POSTERN;
      if (t(d[0], d[1]) === 's') {
        for (const [tx, ty] of [a, b]) { const X = px(tx), Y = py(ty); for (const [ox, oy] of [[3, 5], [11, 11], [5, 15]]) { q.ellipse(X + Q(ox) + 2, Y + Q(oy) + 1, Q(3), Q(2), 'k'); q.ellipse(X + Q(ox) + 2, Y + Q(oy), Q(3), Q(2), 'v'); q.hline(X + Q(ox) + 1, X + Q(ox) + Q(3), Y + Q(oy) - 1, 'V'); } }
        const D = px(d[0]), Y = py(d[1]); q.rect(D + Q(3), Y - Q(2), Q(11), T + Q(1), 'K'); q.rect(D + Q(4), Y - Q(1), Q(9), T, 'k'); q.hline(D + Q(2), D + Q(14), Y - Q(3), 'v'); q.hline(D + Q(2), D + Q(14), Y - Q(4), 'V');
        for (const [ox, oy] of [[1, 17], [14, 16], [15, 12]]) q.rect(D + Q(ox), Y + Q(oy), Q(3), Q(2), 'r');
        q.set(D + Q(8), Y + Q(7), 'T'); q.set(D + Q(9), Y + Q(11), 'T');
      }
    }
    // the drawbridge: down across the whole moat, or up, its underside shut over the gate arch
    { const X = gateX, Y0 = py(BRIDGE[0][1]), Y1 = py(BRIDGE[BRIDGE.length - 1][1]) + T;
      if (t(BRIDGE[0][0], BRIDGE[0][1]) === '=') {
        for (let x = X + Q(2); x < X + T - Q(2); x++) q.vline(x, Y0 + Q(1), Y1 - 1, (x >> 1) % 2 ? 'r' : 'R');
        for (let y = Y0 + Q(4); y < Y1; y += Q(5)) q.hline(X + Q(2), X + T - Q(3), y, 's');
        q.hline(X + Q(2), X + T - Q(3), Y1, 'k'); q.vline(X + Q(2), Y0, Y1, 's'); q.vline(X + T - Q(3), Y0, Y1, 's');
        q.line(X + Q(2), Y0 + Q(10), X - Q(3), Y0 - Q(6), 'l'); q.line(X + T - Q(3), Y0 + Q(10), X + T + Q(2), Y0 - Q(6), 'l');
      } else {
        for (let x = X + Q(3); x < X + T - Q(3); x++) q.vline(x, Y0 - Q(12), Y0 + Q(3), (x >> 1) % 2 ? 'r' : 'R');
        q.hline(X + Q(3), X + T - Q(4), Y0 - Q(12), 'k'); q.hline(X + Q(3), X + T - Q(4), Y0 + Q(3), 'k'); q.vline(X + Q(3), Y0 - Q(12), Y0 + Q(3), 's'); q.vline(X + T - Q(4), Y0 - Q(12), Y0 + Q(3), 's');
        for (const yy of [Y0 - Q(7), Y0 - Q(1)]) q.hline(X + Q(4), X + T - Q(5), yy, 'k');
        q.line(X + Q(4), Y0 - Q(11), X - Q(2), Y0 - Q(17), 'l'); q.line(X + T - Q(5), Y0 - Q(11), X + T + Q(1), Y0 - Q(17), 'l');
      }
    }
    groundCv = document.createElement('canvas'); groundCv.width = W; groundCv.height = H; q.draw(groundCv.getContext('2d'));
    groundKey = key; return groundCv;
  }

  let baseCv = null;
  /** B: the battle, if there is one; the ground is drawn from its map (the siege changes it) */
  function draw(c, now, B) {
    if (!baseCv) { const p = paint(); baseCv = document.createElement('canvas'); baseCv.width = W; baseCv.height = H; p.draw(baseCv.getContext('2d')); }
    c.drawImage(baseCv, 0, 0);
    c.drawImage(ground(B ? B.M.t : null), 0, 0);
    const f = Math.floor(now / 120) % 3, P = HM.P, dot = (x, y, w, h, k) => { c.fillStyle = P[k]; c.fillRect(x, y, w, h); };
    // braziers at the gate and the camp fire: each flame its own flicker
    for (const [x, y, k, big] of [[gateX - Q(4), py(12) + Q(3), 0, false], [gateX + T + Q(3), py(12) + Q(3), 1, false], [CAMP[0], CAMP[1] - Q(1), 2, true]]) {
      const g = (f + k) % 3, r = big ? Q(2) : 0;
      if (!big) { dot(x - Q(2), y + Q(2), Q(5), Q(3), 's'); dot(x - Q(2), y + Q(2), Q(5), 1, 'r'); }
      dot(x - Q(2) - (r >> 1), y - Q(3) - r + (g === 2 ? 1 : 0), Q(4) + r, Q(5) + r, 'D');
      dot(x - Q(1) - (r >> 2), y - Q(4) - r + (g % 2), Q(2) + (r >> 1), Q(4) + (r >> 1), 'E');
      dot(x - (g === 1 ? 1 : 0), y - Q(6) - r - g, 1, 2, 'F');
    }
    // the lantern at the Lamp safehouse breathes
    if (Math.floor(now / 700) % 2) dot(LANT[0] - 1, LANT[1], Q(3), Q(3), 'F');
    // the moat and the sea catch the last of the sky
    for (const [x, y, l, ph] of [[px(18) + Q(6), py(4), Q(4), 0], [px(18) + Q(10), py(9), Q(5), 2], [px(23), py(14) + Q(4), Q(6), 1], [px(29), py(13) + Q(8), Q(5), 3],
      [px(35), py(4), Q(7), 1], [px(37), py(10), Q(6), 2], [px(34), py(18), Q(8), 0], [px(35), py(26), Q(7), 3], [px(25), py(0) + Q(8), Q(6), 2]]) {
      const tx = Math.floor(x / T), ty = Math.floor(y / T); if (B && moat(tx, ty) && B.M.t[ty * TW + tx] !== '~') continue;
      if ((Math.floor(now / 600) + ph) % 4) dot(x, y, l, 1, 'T');
    }
  }
  return { T, W, H, draw, ambience: { weather: ['rain'], wind: 0.6, lights: LIGHTS.slice(0, 6).map(([x, y, r]) => ({ x, y, r: Math.round(r * 0.9), c: 'E', flicker: 0.25 })) }, focus: [px(14), py(10)] };
}
