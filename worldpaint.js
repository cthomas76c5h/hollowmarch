// The march, painted as one picture in the manner of the Twin Fords field (ford.js): a quiet meadow, coasts and the
// river traced smoothly over the rules grid, roads laid as lanes along their waypoints, and every tree, hill, peak and
// building placed on top with its shadow to the lower right. The grid in world.js decides where things are;
// this decides how they look. Nothing is noise: the few variations come from each tile's own coordinates.
import { WW, WH, at, ROADS } from './world.js';

const HM = window.HM;
const { Pix, SHADE, LIGHT } = HM;
const T = 16, W = WW * T, H = WH * T;
const h2 = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 997;
const ss = (u) => u * u * (3 - 2 * u);

/** A smooth 0..1 field from the tiles that match test: 1 at the centre of a matching tile, blended across edges.
 *  The sample point leans on a slow wave so shorelines wander instead of following the tile edges. */
function field(test) {
  const v = new Float32Array(WW * WH);
  for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) v[y * WW + x] = test(at(x, y), x, y) ? 1 : 0;
  const g = (x, y) => (x < 0 || y < 0 || x >= WW || y >= WH ? test(at(x, y), x, y) ? 1 : 0 : v[y * WW + x]);
  return (px, py) => {
    const fx = (px + Math.sin(py / 13) * 2.5 + Math.sin(py / 5.3) * 0.8) / T - 0.5, fy = (py + Math.sin(px / 11) * 2.5) / T - 0.5;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), w = ss(fy - y0);
    const a = g(x0, y0), b = g(x0 + 1, y0), c = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1);
    return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
  };
}

/** A curve through points (Catmull-Rom), as a list of pixel positions about a pixel apart. */
function curve(pts) {
  const out = [], P = [pts[0], ...pts, pts[pts.length - 1]];
  for (let i = 1; i + 2 < P.length; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]], n = Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]));
    for (let s = 0; s < n; s++) {
      const t = s / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([Math.round(f(p0[0], p1[0], p2[0], p3[0])), Math.round(f(p0[1], p1[1], p2[1], p3[1]))]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

export function paintWorld(flags = {}) {
  const p = new Pix(W, H);
  const centre = (x, y) => [x * T + 8, y * T + 8];

  // ---------------------------------------------------------------- the ground: one quiet meadow, broad drifts of light
  p.rect(0, 0, W, H, 'G');
  for (let by = 0; by < WH; by += 4) for (let bx = 0; bx < WW; bx += 4) {
    const r = h2(bx, by), X = bx * T + (r % 48), Y = by * T + ((r >> 3) % 48);
    p.ellipse(X, Y, 20 + (r % 14), 7 + (r % 4), r % 3 ? 'H' : 'g');
  }
  // fields of wheat: rows of gold, the furrows running east-west
  const wheat = field((c) => c === 'w');
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (wheat(x, y) > 0.5) p.set(x, y, y % 4 === 0 ? 'y' : y % 4 === 1 && (x + (y >> 2)) % 5 === 0 ? 'F' : 'Y');
  // the lanes: worn dirt, a pale verge, stones now and then
  for (const road of ROADS) {
    const c = curve(road.map(([x, y]) => centre(x, y)));
    for (const [x, y] of c) p.ellipse(x, y, 3, 2, 'v');
    for (let k = 0; k < c.length; k += 3) p.set(c[k][0] - 1, c[k][1] - 1, 'V');
    for (let k = 7; k < c.length; k += 23) p.set(c[k][0] + 1, c[k][1] + 1, 'x');
  }
  // Hollowmarch's lane down into the village green, and the vale track to Ashby
  for (const pts of [[[9, 5], [9, 6]], [[45, 25], [46, 28], [47, 31], [46, 32]]]) for (const [x, y] of curve(pts.map(([x, y]) => centre(x, y)))) p.ellipse(x, y, 2, 1, 'v');

  // ---------------------------------------------------------------- water: the sea, the river Hollow, the vale stream
  const wet = field((c) => c === '~' || c === 's' || c === '=');
  const sand = field((c) => c === 'd');
  const sea = field((c, x, y) => c === '~' && x < 36 && y >= 16);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const f = wet(x, y);
    if (f > 0.5) p.set(x, y, sea(x, y) > 0.97 ? 'u' : f > 0.8 ? 't' : f > 0.6 ? 'T' : 'U');
    else if (f > 0.4) p.set(x, y, f > 0.46 ? 'V' : 'v'); // the lip: sand, lit
    else if (sand(x, y) > 0.45) p.set(x, y, (x * 7 + y * 3) % 23 === 0 ? 'v' : 'V');
  }
  // the current: long strokes on the open water, placed by tile
  for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) if (at(x, y) === '~' && h2(x, y) % 4 === 0) {
    const X = x * T + (h2(x, y) % 9), Y = y * T + 4 + (h2(y, x) % 9);
    if (wet(X, Y) > 0.75 && wet(X + 6, Y) > 0.75) p.hline(X, X + 3 + (h2(x, y) % 4), Y, h2(x, y) % 3 ? 'U' : 'L');
  }
  // the Twin Fords: gravel shallows and stepping stones, the water breaking white over them
  { const cx = 24 * T, cy = 15 * T, rx = 19, ry = 15;
    for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      if (wet(x, y) <= 0.5 || d > 1 || (d > 0.8 && (x + y) % 2)) continue;
      p.set(x, y, (x * 5 + y * 3) % 11 === 0 ? 'G' : (y - cy + 40) % 5 < 2 ? 'U' : 'T');
    }
    for (const [dx, dy] of [[-13, -6], [-6, -2], [1, -5], [8, -1], [14, -4], [-10, 5], [-2, 3], [5, 7], [12, 4]]) {
      p.ellipse(cx + dx, cy + dy, 2, 1, 'v'); p.hline(cx + dx - 1, cx + dx + 1, cy + dy - 1, 'V'); p.set(cx + dx + 2, cy + dy + 2, 'w'); p.set(cx + dx + 3, cy + dy + 2, 'w');
    }
    for (let x = cx - 16; x < cx + 16; x += 3) p.set(x, cy + 11 + (x % 2), 'w'); // the current breaking white below them
  }
  // the vale footbridge
  { const X = 47 * T, Y = 31 * T; for (let x = X - 2; x < X + 18; x++) p.vline(x, Y + 4, Y + 11, (x >> 2) % 2 ? 'R' : 'S'); p.hline(X - 2, X + 17, Y + 3, 's'); p.hline(X - 2, X + 17, Y + 12, 'k'); }

  // ---------------------------------------------------------------- what stands up: collected, then drawn back to front
  const shade = new Pix(W, H), things = [];
  const put = (y, f) => things.push([y, f]);
  const shadow = (pts) => shade.poly(pts, 'K');

  const tree = (X, Y, r, kind) => {
    shadow([[X, Y + r], [X + r * 2 + 2, Y + r - 2], [X + r * 2 + 4, Y + r + 2], [X + 2, Y + r + 3]]);
    put(Y + r, () => {
      p.rect(X, Y + r - 2, 2, 4, 's');
      if (kind === 'pine') { p.poly([[X + 1, Y - r - 4], [X + r + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'h'); p.poly([[X + 1, Y - r - 4], [X + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'g'); return; }
      if (kind === 'old') { p.ellipse(X + 1, Y + 1, r, r - 1, 'k'); p.ellipse(X, Y, r, r - 1, 'h'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'g'); p.set(X - 2, Y - 3, 'G'); return; }
      p.ellipse(X + 1, Y + 1, r, r - 1, 'h'); p.ellipse(X, Y, r, r - 1, 'g'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'G'); p.set(X - 2, Y - 3, 'H'); p.set(X - 1, Y - 3, 'H');
    });
  };
  const wisteria = (X, Y, n) => put(Y + n + 8, () => { // hangs over the crowns it grows from
    for (let k = 0; k < n; k++) { const w = k < n * 0.4 ? 3 : k < n * 0.8 ? 2 : 1; p.hline(X - (w >> 1), X + w - 1 - (w >> 1), Y + k, k < n * 0.3 ? 'a' : k < n * 0.75 ? 'A' : 'Z'); }
  });
  const SPOTS = [[[4, 5, 6], [11, 9, 5], [5, 13, 4]], [[10, 4, 6], [4, 10, 5], [12, 13, 4]], [[7, 6, 7], [3, 13, 4], [13, 12, 4]]];
  const OLD = [[3, 3, 6], [11, 4, 6], [6, 10, 6], [13, 12, 5], [2, 14, 4]];

  const clear = (X, Y) => Math.hypot(X - (9 * T + 8), (Y - (4 * T + 6)) * 1.15) < 38; // Hollowmarch's green
  for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) {
    const c = at(x, y), X = x * T, Y = y * T, r = h2(x, y);
    if (c === 'f') SPOTS[(x * 3 + y) % 3].forEach(([dx, dy, rr], k) => { if ((r + k) % 5 && !clear(X + dx, Y + dy)) tree(X + dx, Y + dy, rr, (x + y + k) % 4 === 0 ? 'pine' : 'oak'); });
    else if (c === 'F' || c === 'R') {
      if (c === 'F') OLD.forEach(([dx, dy, rr], k) => { if ((r >> k) % 7 && !clear(X + dx, Y + dy)) tree(X + dx, Y + dy, rr, 'old'); });
      if (c === 'F' && r % 11 === 0 && !clear(X + 8, Y + 8)) for (const [dx, n] of [[-3, 6], [0, 9], [3, 7], [5, 4]]) wisteria(X + 6 + dx, Y + 1 + (dx & 1), n + (r % 3));
    } else if (c === 'h') {
      if (r % 4 === 3) continue; // the saddle between two rises
      const rx = 8 + (r % 5), ry = 5 + (r % 3), hx = X + 8 + ((r >> 2) % 7) - 3, hy = Y + 9 + ((r >> 4) % 5) - 2;
      shadow([[hx - rx + 6, hy + ry - 2], [hx + rx + 6, hy - 2], [hx + rx + 9, hy + ry + 2], [hx - rx + 8, hy + ry + 3]]);
      put(hy + ry, () => {
        p.ellipse(hx + 1, hy + 1, rx, ry, 'g'); p.ellipse(hx, hy, rx - 1, ry - 1, 'G'); p.ellipse(hx - Math.round(rx / 3), hy - Math.round(ry / 2), Math.round(rx / 2), Math.max(1, ry - 4), 'H');
        if (r % 3 === 0) { p.ellipse(hx + 4, hy + 2, 2, 1, 'v'); p.set(hx + 3, hy + 1, 'V'); }
      });
    } else if (c === 'M') {
      // a peak to a tile, tall enough to stand over the tile behind; inner peaks carry snow
      const inner = at(x, y - 1) === 'M' && at(x - 1, y) === 'M' && at(x + 1, y) === 'M';
      const ax = X + 4 + (r % 9), ay = Y - 6 - (r % 6) - (inner ? 6 : 0), l = X - 10 - (r % 4), rr = X + 26 + ((r >> 3) % 4);
      shadow([[ax + 2, ay + 4], [rr + 8, Y + 16], [ax + 4, Y + 20]]);
      put(Y + 15 + (r % 7) / 10, () => {
        p.poly([[l, Y + 16], [ax, ay], [rr, Y + 16]], 'l'); // the shaded face
        p.poly([[l, Y + 16], [ax, ay], [ax + 3, Y + 16]], 'L'); // the lit face, to the upper left
        p.poly([[l + 6, Y + 9], [ax, ay], [ax + 1, ay + 12], [ax - 4, Y + 12]], 'm');
        p.line(ax + 1, ay + 3, ax + 5, Y + 15, 'I'); p.line(ax - 5, ay + 14, ax - 2, Y + 15, 'l'); // ridges
        if (inner || ay < Y - 14) { p.poly([[ax - 5, ay + 8], [ax, ay], [ax + 5, ay + 8], [ax + 2, ay + 6], [ax, ay + 9], [ax - 2, ay + 6]], 'w'); p.poly([[ax + 1, ay + 1], [ax + 5, ay + 8], [ax + 2, ay + 6]], 'm'); }
      });
    } else if (c === ',') {
      for (const [dx, dy, col] of [[4, 6, 'w'], [11, 5, 'a'], [7, 12, 'S'], [13, 11, 'w'], [2, 10, 'm']]) if ((dx + r) % 3) { p.set(X + dx, Y + dy, col); p.set(X + dx + 1, Y + dy, LIGHT[col]); p.set(X + dx, Y + dy + 1, 'g'); }
    }
  }

  // ---------------------------------------------------------------- places: small pictures, each its own
  const house = (X, Y, w, h, { roof = 'R', burnt = false } = {}) => { // X,Y: the foot of the front wall, left
    shadow([[X + w, Y - h - 4], [X + w + 7, Y - h + 2], [X + w + 7, Y + 3], [X + 2, Y + 3]]);
    put(Y, () => {
      p.rect(X, Y - h, w, h, 'V'); p.rect(X + w - 3, Y - h, 3, h, 'v');
      p.rect(X + 2, Y - 5, 3, 5, 'k'); if (w > 9) p.rect(X + w - 7, Y - h + 2, 2, 2, 'k');
      const top = Y - h - Math.round(w * 0.55), mid = X + (w >> 1);
      p.poly([[X - 2, Y - h + 1], [mid, top], [X + w + 2, Y - h + 1]], burnt ? 'k' : SHADE[roof]);
      p.poly([[X - 2, Y - h + 1], [mid, top], [mid, Y - h + 1]], burnt ? 's' : roof);
      p.line(X - 1, Y - h, mid, top + 1, burnt ? 'r' : LIGHT[roof]); // Pix.line wants whole numbers: it walks to the end pixel
    });
  };
  const flag = (X, Y, col) => put(Y, () => { p.vline(X, Y - 10, Y, 'x'); p.rect(X + 1, Y - 10, 5, 3, col); p.set(X + 6, Y - 9, col); });
  const tower = (X, Y, col) => { // a timber watch tower in a palisade, as on the fords field
    shadow([[X + 16, Y - 14], [X + 22, Y - 8], [X + 22, Y + 3], [X + 4, Y + 3]]);
    put(Y, () => {
      for (let i = 0; i < 14; i += 2) { p.vline(X + 1 + i, Y - 11, Y, i % 4 ? 'R' : 'r'); p.set(X + 1 + i, Y - 12, 'S'); }
      p.rect(X + 5, Y - 19, 6, 8, 'r'); p.poly([[X + 4, Y - 19], [X + 8, Y - 24], [X + 12, Y - 19]], 's'); p.set(X + 7, Y - 16, 'k'); p.set(X + 8, Y - 16, 'k');
      p.rect(X + 6, Y - 5, 4, 5, 'k');
      p.vline(X + 8, Y - 31, Y - 24, 'x'); p.rect(X + 9, Y - 31, 6, 4, col); p.set(X + 15, Y - 29, col);
    });
  };

  // Hollowmarch: houses round a green, behind the gate where the company stands; a palisade on the forest side,
  // the old wisteria over the well
  { const X = 9 * T + 8, Y = 4 * T + 6; // the green
    house(X - 24, Y + 2, 14, 9); house(X + 6, Y - 6, 15, 10, { roof: 'S' }); house(X - 12, Y - 14, 12, 8); house(X + 12, Y + 12, 12, 8);
    put(Y + 24, () => { for (let i = -30; i <= -24; i += 2) for (let j = -16; j < 22; j += 2) if (i === -30 + ((j >> 3) & 1) * 2) p.vline(X + i, Y + j, Y + j + 3, j % 4 ? 'R' : 'r'); });
    put(Y + 20, () => { p.rect(X - 7, Y + 17, 2, 6, 's'); p.rect(X + 5, Y + 17, 2, 6, 's'); p.hline(X - 8, X + 7, Y + 16, 'r'); p.hline(X - 8, X + 7, Y + 15, 'R'); }); // the gate
    put(Y + 4, () => { p.ellipse(X - 3, Y + 4, 3, 2, 'v'); p.ellipse(X - 3, Y + 3, 2, 1, 'u'); p.hline(X - 5, X - 1, Y + 1, 's'); });
    shadow([[X - 2, Y + 2], [X + 14, Y], [X + 16, Y + 8], [X, Y + 9]]);
    put(Y + 5, () => {
      p.line(X - 2, Y + 6, X + 1, Y - 10, 's'); p.line(X - 1, Y + 6, X + 2, Y - 10, 'r');
      for (const [x, y, r] of [[X - 4, Y - 13, 7], [X + 6, Y - 15, 6]]) { p.ellipse(x, y, r + 1, r - 1, 'h'); p.ellipse(x - 1, y - 1, r, r - 2, 'g'); p.set(x - 3, y - 3, 'G'); }
    });
    for (const [x, y, n] of [[X - 10, Y - 10, 9], [X - 6, Y - 10, 13], [X - 2, Y - 11, 10], [X + 2, Y - 12, 12], [X + 6, Y - 12, 8], [X + 10, Y - 11, 6]]) wisteria(x, y - 8, n);
  }
  // the Twin Fords' fort, on the north bank: the Pennants' grey rag until the fords are won back
  tower(23 * T + 1, 12 * T + 14, flags.smoke ? 'T' : 'l');
  // the mill on the south bank, its wheel in the race
  { const X = 27 * T, Y = 16 * T + 14;
    shadow([[X + 16, Y - 16], [X + 24, Y - 8], [X + 24, Y + 3], [X + 4, Y + 3]]);
    put(Y, () => {
      p.rect(X, Y - 11, 15, 11, 'V'); p.rect(X + 11, Y - 11, 4, 11, 'v'); p.poly([[X - 2, Y - 10], [X + 7, Y - 18], [X + 17, Y - 10]], 's');
      p.poly([[X + 3, Y - 12], [X + 7, Y - 16], [X + 10, Y - 12]], 'k'); p.rect(X + 5, Y - 5, 3, 5, 'k');
      p.ellipse(X - 4, Y - 5, 5, 5, 'r'); p.ellipse(X - 4, Y - 5, 3, 3, 'G'); for (let a = 0; a < 8; a++) p.line(X - 4, Y - 5, X - 4 + Math.round(Math.cos(a * 0.785) * 5), Y - 5 + Math.round(Math.sin(a * 0.785) * 5), 's');
    });
  }
  // the Lamp safehouse: a low cottage, a lantern on a post that is always lit
  { const X = 19 * T + 2, Y = 21 * T + 14; house(X, Y, 11, 6, { roof: 'L' });
    put(Y + 1, () => { p.vline(X + 14, Y - 11, Y, 's'); p.hline(X + 14, X + 16, Y - 11, 's'); p.rect(X + 15, Y - 10, 3, 3, 'Y'); p.set(X + 16, Y - 9, 'F'); }); }
  // hamlets: two houses and a haystack
  for (const [x, y] of [[31, 20], [46, 32], [15, 33]]) { const X = x * T, Y = y * T; house(X + 1, Y + 12, 9, 6); house(X + 9, Y + 15, 8, 5, { roof: 'S' }); put(Y + 14, () => { p.ellipse(X + 3, Y + 13, 3, 2, 'Y'); p.hline(X + 1, X + 4, Y + 12, 'F'); }); }
  // Star shrines: a standing stone of the Empire, a gold star set on it by the Church
  for (const [x, y] of [[37, 4], [44, 9]]) { const X = x * T + 6, Y = y * T + 14;
    shadow([[X + 4, Y - 10], [X + 12, Y - 4], [X + 12, Y + 2], [X + 2, Y + 2]]);
    put(Y, () => { p.rect(X, Y - 12, 5, 12, 'V'); p.rect(X + 3, Y - 12, 2, 12, 'v'); p.hline(X, X + 4, Y - 12, 'w'); p.hline(X, X + 4, Y - 6, 'Y');
      p.set(X + 2, Y - 17, 'Y'); p.hline(X + 1, X + 3, Y - 16, 'Y'); p.set(X + 2, Y - 15, 'F'); p.set(X + 2, Y - 14, 'y'); }); }
  // the Sunken Hand: a colossal stone hand of the Well-Cities (gold seams are theirs), fingers up out of the old forest, gold in its seams
  { const X = 6 * T, Y = 23 * T + 15;
    shadow([[X + 6, Y - 24], [X + 26, Y - 8], [X + 26, Y + 4], [X - 2, Y + 4]]);
    put(Y, () => {
      p.ellipse(X + 8, Y - 3, 11, 4, 'v');
      for (const [fx, top, w] of [[X, Y - 18, 4], [X + 5, Y - 25, 4], [X + 10, Y - 23, 4], [X + 15, Y - 17, 3]]) {
        p.rect(fx, top, w, Y - 3 - top, 'V'); p.vline(fx + w - 1, top, Y - 4, 'v'); p.hline(fx, fx + w - 1, top, 'w'); p.hline(fx, fx + w - 2, top + 6, 'Y');
      }
      p.poly([[X - 4, Y - 6], [X - 2, Y - 12], [X + 2, Y - 8], [X + 1, Y - 4]], 'V'); // the thumb
      p.hline(X - 1, X + 17, Y - 8, 'Y');
    });
    for (const [x, y, n] of [[X + 3, Y - 24, 10], [X + 12, Y - 22, 8], [X + 17, Y - 16, 6]]) wisteria(x, y, n);
  }
  // Greywater: ivory curtain walls on an imperial plinth, two towers with clay cones, grey banners
  { const X = 13 * T - 6, Y = 30 * T + 15;
    shadow([[X + 26, Y - 24], [X + 36, Y - 14], [X + 36, Y + 4], [X + 4, Y + 4]]);
    put(Y, () => {
      p.rect(X, Y - 5, 28, 5, 'V'); p.hline(X, X + 27, Y - 5, 'w'); p.hline(X, X + 27, Y - 2, 'Y');
      p.rect(X + 3, Y - 14, 22, 9, 'V'); p.rect(X + 20, Y - 14, 5, 9, 'v'); for (let i = 0; i < 22; i += 3) p.set(X + 3 + i, Y - 15, 'V');
      p.rect(X + 12, Y - 9, 4, 4, 'k');
      for (const tx of [X + 1, X + 21]) { p.rect(tx, Y - 21, 6, 16, 'V'); p.vline(tx + 5, Y - 21, Y - 6, 'v'); p.poly([[tx - 1, Y - 21], [tx + 3, Y - 28], [tx + 7, Y - 21]], 'R'); p.line(tx, Y - 22, tx + 3, Y - 27, 'S'); p.set(tx + 2, Y - 17, 'k'); }
      p.vline(X + 14, Y - 26, Y - 15, 'x'); p.rect(X + 15, Y - 26, 6, 4, flags.greywater ? 'T' : 'l');
    });
  }
  // Crownfall vale: the camp of whoever holds the crown this year
  { const X = 45 * T, Y = 25 * T + 14;
    for (const [dx, dy, s, col] of [[-6, -1, 6, 'R'], [6, 1, 7, 'l'], [0, -6, 5, 'R']]) {
      shadow([[X + dx + s, Y + dy - s], [X + dx + s + 6, Y + dy], [X + dx, Y + dy + 2]]);
      put(Y + dy, () => { p.poly([[X + dx - s, Y + dy], [X + dx, Y + dy - s - 2], [X + dx + s, Y + dy]], SHADE[col]); p.poly([[X + dx - s, Y + dy], [X + dx, Y + dy - s - 2], [X + dx, Y + dy]], col); p.vline(X + dx, Y + dy - 2, Y + dy - 1, 'k'); });
    }
    flag(X + 2, Y - 10, 'l');
  }
  // the Spine checkpoint: a barricade across the pass, grey pennants on poles
  { const X = 38 * T, Y = 26 * T + 12;
    shadow([[X - 2, Y - 4], [X + 20, Y - 4], [X + 22, Y + 2], [X, Y + 2]]);
    put(Y, () => { for (let i = -2; i < 18; i += 3) { p.line(X + i, Y, X + i + 3, Y - 8, 'r'); p.line(X + i + 3, Y, X + i, Y - 8, 's'); } p.hline(X - 2, X + 18, Y - 4, 'R'); });
    flag(X - 1, Y - 6, 'l'); flag(X + 15, Y - 6, 'l');
  }

  // shadows first, then everything standing, back to front
  p.tint(SHADE, (x, y) => shade.get(x, y) === 'K' && p.get(x, y) !== 'u' && p.get(x, y) !== 't');
  things.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
  return p;
}

/** Fires that burn until a flag is set: [x, y, flag] in world pixels. */
export const FIRES = [[27 * T + 4, 16 * T + 1, 'smoke'], [27 * T + 10, 16 * T + 3, 'smoke']];
