// Greywater, painted: the Chapter 2 battlefield. Evening on the southern road. A lord who calls himself King of Avarre
// holds a moated castle on Greywater point: a medieval curtain wall raised on an imperial plinth (pale ashlar, plain
// joints, round an older gold-jointed sluice), with a Well-City well in the courtyard nobody remembers digging. The moat runs out into the sea.
// The sun is down: everything takes the lilac evening, except the circles of firelight round the braziers and windows.
// The rules grid is 20×11 tiles and fills the screen, set 2px down like Saltmere's.
const HM = window.HM;
const { Pix, SHADE, LIGHT, WARM } = HM;

export const OX = 0, OY = 2;
const T = 16;
export const rows = [
  '^M..f.....h~~~~~~~~~',
  'M...ff.....~#######~',
  '...fff.v...~#ooooo#~',
  '....f......~#ooCoo#~',
  '..h.....f.v~#ooooo#~',
  '.......h...~###o###~',
  '.........f.~~~~~~~~~', // the drawbridge is up: (15, 6) is water until something lowers it
  '......----------...~',
  '-------....ff....d~~',
  '......h..v..f...dv~~',
  '....f........f..d~~~',
];
const at = (x, y) => (x < 0 || y < 0 || x >= 20 || y >= 11 ? null : rows[y][x]);
const px = (x) => OX + x * T, py = (y) => OY + y * T;
const ss = (u) => u * u * (3 - 2 * u);

// Evening: one step down every ramp, greens toward Dusk, ivory stone to Lilac. Water and grass stay apart.
const EVENING = {
  G: 'g', H: 'G', g: 'h', h: 'I', T: 't', U: 'T', t: 'u', u: 'k', w: 'm', V: 'm', v: 'L', x: 'l', m: 'L', L: 'l', l: 'I',
  S: 'R', R: 'r', r: 's', Y: 'y', F: 'E', a: 'A', A: 'Z',
};
// where the firelight falls: [x, y, radius]
const LIGHTS = [[px(15) - 2, py(5) + 6, 13], [px(16) + 2, py(5) + 6, 13], [px(15) + 8, py(3) - 10, 11], [px(10) + 14, py(4) + 5, 11], [36, 166, 15], [px(17) + 5, py(9) + 8, 9]];

/** a smooth 0..1 field over the tiles that match test (blends across tile edges, shores wander a little) */
function field(test) {
  const g = (x, y) => (test(at(Math.max(0, Math.min(19, x)), Math.max(0, Math.min(10, y)))) ? 1 : 0);
  return (X, Y) => {
    const fx = (X - OX + Math.sin(Y / 9) * 2) / T - 0.5, fy = (Y - OY + Math.sin(X / 11) * 2) / T - 0.5;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), w = ss(fy - y0);
    const a = g(x0, y0), b = g(x0 + 1, y0), c = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1);
    return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
  };
}

function paint() {
  const p = new Pix(320, 180);
  // ---------------------------------------------------------------- meadow, in broad drifts
  p.rect(0, 0, 320, 180, 'G');
  for (const [x, y, rx, ry] of [[60, 30, 30, 9], [120, 100, 28, 8], [40, 120, 24, 7], [200, 140, 30, 8], [140, 20, 22, 7]]) p.ellipse(x, y, rx, ry, 'H');
  for (const [x, y, rx, ry] of [[20, 60, 20, 10], [100, 160, 26, 9], [170, 70, 14, 20]]) p.ellipse(x, y, rx, ry, 'g');

  // ---------------------------------------------------------------- the sea at Greywater point: sand, then shallows, then deep
  const sea = field((c) => c === '~'), sand = field((c) => c === 'd');
  for (let y = py(6); y < 180; y++) for (let x = px(14); x < 320; x++) {
    const f = sea(x, y);
    if (f > 0.5) p.set(x, y, f > 0.9 ? 't' : f > 0.65 ? 'T' : 'U');
    else if (f > 0.4 || sand(x, y) > 0.45) p.set(x, y, (x * 7 + y * 3) % 19 === 0 ? 'v' : 'V');
  }
  // ---------------------------------------------------------------- lanes: the southern road to the bridge, and tracks to each door
  const lane = (pts, w) => {
    for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s = 0; s <= n; s++) p.ellipse(Math.round(ax + ((bx - ax) * s) / n), Math.round(ay + ((by - ay) * s) / n), w, Math.max(1, w - 2), 'v');
      for (let s = 0; s <= n; s += 3) p.set(Math.round(ax + ((bx - ax) * s) / n) - 1, Math.round(ay + ((by - ay) * s) / n) - 1, 'V');
    }
  };
  lane([[-6, py(8) + 9], [px(4), py(8) + 8], [px(6) + 4, py(8) + 2], [px(8), py(7) + 8], [px(13), py(7) + 7], [px(15) + 8, py(7) + 4], [px(15) + 8, py(6)]], 4);
  lane([[px(6) + 8, py(7) + 6], [px(6) + 10, py(5)], [px(7) + 8, py(3) + 4]], 2);
  lane([[px(10) + 8, py(7) + 6], [px(10) + 8, py(5) + 4]], 2);
  lane([[px(8) + 4, py(7) + 10], [px(9) + 6, py(9) + 4]], 2);
  lane([[px(15) + 10, py(7) + 8], [px(16) + 8, py(8) + 6], [px(17) + 6, py(9) + 4]], 2);
  // the tenant farm's wheat, in rows
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const X = px(8) + 2 + i * 9, Y = py(10) + 1 + j * 4; if (X < px(11) + 6) { p.rect(X, Y, 7, 2, 'Y'); p.hline(X, X + 6, Y + 2, 'y'); } }
  for (let j = 0; j < 3; j++) { const X = px(10) + 4, Y = py(9) + 2 + j * 4; p.rect(X, Y, 10, 2, 'Y'); p.hline(X, X + 9, Y + 2, 'y'); }

  // ---------------------------------------------------------------- the moat: a straight channel, lined in imperial stone
  const mx0 = px(11), my1 = py(7), cx0 = px(12), cx1 = px(19), cy0 = py(1), cy1 = py(6);
  p.rect(mx0, 0, 320 - mx0, my1, 't');
  for (let y = 0; y < my1; y++) for (let x = mx0; x < 320; x++) if (x >= cx0 && x < cx1 && y >= cy0 && y < cy1) continue; else if ((x - mx0 < 4) || (my1 - y < 4)) p.set(x, y, 'T');
  for (const [x, y, l] of [[mx0 + 5, 20, 5], [mx0 + 7, 60, 4], [mx0 + 4, 84, 6], [210, my1 - 8, 7], [262, my1 - 7, 5], [cx1 + 4, 40, 5]]) p.hline(x, x + l, y, 'U');
  // revetment: the bank the Empire cut, squared stone
  p.rect(mx0 - 3, 0, 3, my1 + 3, 'V'); p.vline(mx0 - 1, 0, my1 + 1, 'v'); p.vline(mx0 - 3, 0, my1 + 2, 'w');
  p.rect(mx0 - 3, my1, 320 - mx0 - 4 - 16, 3, 'V'); p.hline(mx0 - 3, 320 - 21, my1, 'v'); p.hline(mx0 - 3, 320 - 21, my1 + 2, 'x');
  for (let y = 4; y < my1; y += 9) p.hline(mx0 - 3, mx0 - 1, y, 'x');
  for (let x = mx0 + 6; x < 300; x += 11) p.vline(x, my1, my1 + 2, 'x');

  // ---------------------------------------------------------------- what stands up casts a shadow to the lower right
  const shadow = (pts) => { const q = new Pix(320, 180); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); };

  // hills, the mountains in the north-west corner, woods
  for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++) if (at(x, y) === 'h') {
    const X = px(x), Y = py(y);
    shadow([[X + 4, Y + 14], [X + 22, Y + 12], [X + 24, Y + 18], [X + 6, Y + 19]]);
    p.ellipse(X + 8, Y + 10, 9, 6, 'g'); p.ellipse(X + 7, Y + 9, 8, 5, 'G'); p.ellipse(X + 5, Y + 7, 5, 2, 'H'); p.ellipse(X + 11, Y + 11, 2, 1, 'v'); p.set(X + 10, Y + 10, 'V');
  }
  for (const [X, Y, top, snow] of [[px(1) - 2, py(1) + 4, -6, false], [px(0) - 4, py(2) + 2, 0, false], [px(0) + 4, py(1) - 2, -14, true]]) {
    shadow([[X + 8, Y - 8 + top], [X + 30, Y + 10], [X + 18, Y + 14]]);
    p.poly([[X - 10, Y + 12], [X + 6, Y - 10 + top], [X + 24, Y + 12]], 'l'); p.poly([[X - 10, Y + 12], [X + 6, Y - 10 + top], [X + 8, Y + 12]], 'L');
    p.poly([[X - 4, Y + 4], [X + 6, Y - 10 + top], [X + 7, Y + 2]], 'm'); p.line(X + 7, Y - 7 + top, X + 12, Y + 11, 'I');
    if (snow) p.poly([[X + 1, Y - 2 + top], [X + 6, Y - 10 + top], [X + 11, Y - 2 + top], [X + 6, Y - 4 + top]], 'w');
  }
  const tree = (X, Y, r, kind) => {
    shadow([[X, Y + r], [X + r * 2 + 2, Y + r - 2], [X + r * 2 + 4, Y + r + 2], [X + 2, Y + r + 3]]);
    p.rect(X, Y + r - 2, 2, 4, 's');
    if (kind === 'pine') { p.poly([[X + 1, Y - r - 4], [X + r + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'h'); p.poly([[X + 1, Y - r - 4], [X + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'g'); return; }
    p.ellipse(X + 1, Y + 1, r, r - 1, 'h'); p.ellipse(X, Y, r, r - 1, 'g'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'G'); p.set(X - 2, Y - 3, 'H'); p.set(X - 1, Y - 3, 'H');
  };
  const SPOTS = [[[4, 5, 6], [11, 9, 5], [5, 13, 4]], [[10, 4, 6], [4, 10, 5], [12, 13, 4]], [[7, 6, 7], [3, 13, 4], [13, 12, 4]]];
  for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++) if (at(x, y) === 'f') SPOTS[(x * 3 + y) % 3].forEach(([dx, dy, r], k) => tree(px(x) + dx, py(y) + dy, r, (x + y + k) % 4 === 0 ? 'pine' : 'oak'));

  // ---------------------------------------------------------------- the castle
  shadow([[cx1, cy0], [cx1 + 10, cy0 + 8], [cx1 + 10, cy1 + 14], [cx0 + 8, cy1 + 14], [cx0 + 8, cy1]]);
  // the plinth's face where it rises out of the moat: imperial ashlar, plain courses, the waterline
  p.rect(cx0, cy1, cx1 - cx0, 9, 'V'); p.hline(cx0, cx1 - 1, cy1 + 4, 'v'); p.hline(cx0, cx1 - 1, cy1 + 8, 'U'); p.hline(cx0, cx1 - 1, cy1 + 9, 'T');
  for (let x = cx0 + 3; x < cx1; x += 12) { p.vline(x, cy1, cy1 + 3, 'v'); p.vline(x + 6, cy1 + 5, cy1 + 7, 'v'); }
  // the wall walk: a ring one tile thick, lit on its north and west, crenels on the outer edge
  p.rect(cx0, cy0, cx1 - cx0, cy1 - cy0, 'V');
  p.rect(cx0 + T, cy0 + T, cx1 - cx0 - 2 * T, cy1 - cy0 - 2 * T, 'v'); // the courtyard, paved below
  for (let i = 0; i < cx1 - cx0; i += 4) { p.rect(cx0 + i, cy0, 2, 2, 'x'); p.rect(cx0 + i, cy1 - 2, 2, 2, 'x'); }
  for (let j = 0; j < cy1 - cy0; j += 4) { p.rect(cx0, cy0 + j, 2, 2, 'x'); p.rect(cx1 - 2, cy0 + j, 2, 2, 'x'); }
  p.hline(cx0 + 2, cx1 - 3, cy0 + 2, 'w'); p.vline(cx0 + 2, cy0 + 2, cy1 - 3, 'w');
  // the inner face of the north wall, standing over the courtyard
  p.rect(cx0 + T, cy0 + T, cx1 - cx0 - 2 * T, 5, 'x'); p.hline(cx0 + T, cx1 - T - 1, cy0 + T + 2, 'y');
  // the courtyard: flagstones, a Well-City well in bronze and lapis that the castle was built round
  for (let y = cy0 + T + 5; y < cy1 - T; y++) for (let x = cx0 + T; x < cx1 - T; x++) {
    const row = ((y - cy0) / 5) | 0;
    if ((y - cy0) % 5 === 0 || (x + row * 4) % 9 === 0) p.set(x, y, 'x'); else if ((x * 3 + y) % 17 === 0) p.set(x, y, 'V');
  }
  { const X = px(17) + 8, Y = py(3) + 9; p.ellipse(X, Y, 6, 4, 'n'); p.ellipse(X, Y - 1, 6, 3, 'N'); p.ellipse(X, Y - 1, 4, 2, 'B'); p.ellipse(X, Y - 1, 2, 1, 'K'); p.set(X - 4, Y - 3, 'U'); for (const dx of [-6, 0, 5]) p.set(X + dx, Y + 1, 'Y'); }
  // the counting-house against the west wall: slate roof, an iron-bound door, shutters (siege.js SIEGE.counting)
  { const X = px(13), Y = py(3);
    shadow([[X + 15, Y + 1], [X + 18, Y + 4], [X + 18, Y + 15], [X + 15, Y + 15]]);
    p.rect(X + 1, Y + 4, 14, 11, 'V'); p.rect(X + 11, Y + 4, 4, 11, 'v'); for (let j = Y + 6; j < Y + 15; j += 3) p.hline(X + 1, X + 14, j, 'x');
    p.rect(X, Y - 1, 16, 6, 'l'); for (let j = Y; j < Y + 5; j += 2) p.hline(X, X + 15, j, 'L'); p.hline(X, X + 15, Y + 5, 'k');
    p.rect(X + 8, Y + 8, 5, 7, 'r'); p.hline(X + 8, X + 12, Y + 10, 'x'); p.hline(X + 8, X + 12, Y + 13, 'x'); p.set(X + 11, Y + 11, 'Y'); // iron-bound door
    p.rect(X + 3, Y + 8, 3, 3, 'k'); p.vline(X + 4, Y + 8, Y + 10, 's'); } // shutters
  // wisteria has the south-west corner, and is pulling it down
  for (const [x, n] of [[cx0 + 6, 9], [cx0 + 10, 13], [cx0 + 14, 8], [cx0 + 19, 11], [cx0 + 24, 6], [cx0 + 30, 9]]) {
    p.ellipse(x, cy1 - 3, 3, 2, 'g');
    for (let k = 0; k < n; k++) { const w = k < n * 0.4 ? 3 : k < n * 0.8 ? 2 : 1; p.hline(x - (w >> 1), x + w - 1 - (w >> 1), cy1 - 1 + k, k < n * 0.3 ? 'a' : k < n * 0.75 ? 'A' : 'Z'); }
  }
  // corner towers: round, ivory, clay cones
  const tower = (X, Y) => {
    shadow([[X + 6, Y - 18], [X + 16, Y - 6], [X + 16, Y + 10], [X, Y + 10]]);
    p.ellipse(X, Y + 2, 9, 4, 'x'); p.rect(X - 9, Y - 8, 19, 10, 'V'); p.rect(X + 4, Y - 8, 6, 10, 'v'); p.ellipse(X, Y + 2, 9, 3, 'V'); p.ellipse(X + 5, Y + 2, 4, 2, 'v');
    p.hline(X - 9, X + 9, Y - 2, 'Y'); p.rect(X - 1, Y - 6, 2, 3, 'k');
    p.poly([[X - 11, Y - 7], [X, Y - 22], [X + 11, Y - 7]], 'r'); p.poly([[X - 11, Y - 7], [X, Y - 22], [X, Y - 7]], 'R'); p.line(X - 9, Y - 8, X - 1, Y - 20, 'S');
  };
  // the keep, rising over the north wall: the false king's hall, lit
  { const X = px(15), Y = py(3) + 14;
    shadow([[X + 16, Y - 30], [X + 26, Y - 20], [X + 26, Y + 4], [X + 4, Y + 4]]);
    p.rect(X - 2, Y - 24, 20, 24, 'V'); p.rect(X + 12, Y - 24, 6, 24, 'v'); p.hline(X - 2, X + 17, Y - 12, 'Y');
    p.rect(X + 5, Y - 7, 6, 7, 'k'); p.hline(X + 5, X + 10, Y - 8, 'x');
    for (const wx of [X + 1, X + 8]) { p.rect(wx, Y - 20, 3, 4, 'F'); p.set(wx + 1, Y - 20, 'E'); }
    p.poly([[X - 4, Y - 23], [X + 8, Y - 40], [X + 20, Y - 23]], 'r'); p.poly([[X - 4, Y - 23], [X + 8, Y - 40], [X + 8, Y - 23]], 'R'); p.line(X - 2, Y - 24, X + 7, Y - 38, 'S');
    // the banner of the King of Avarre, so-called: grey, a gilt crown sewn on it
    p.vline(X + 8, Y - 52, Y - 40, 'x'); p.rect(X + 9, Y - 52, 9, 6, 'l'); p.hline(X + 9, X + 17, Y - 47, 'I');
    p.set(X + 11, Y - 50, 'Y'); p.set(X + 13, Y - 51, 'Y'); p.set(X + 15, Y - 50, 'Y'); p.hline(X + 11, X + 15, Y - 49, 'Y');
  }
  tower(cx0 + 4, cy0 + 10); tower(cx1 - 5, cy0 + 10);
  // the gatehouse: two square towers, the arch open, the portcullis raised; braziers either side
  { const X = px(15), Y = cy1 + 4;
    for (const tx of [X - 9, X + 16]) { shadow([[tx + 9, Y - 20], [tx + 15, Y - 14], [tx + 15, Y + 4], [tx + 2, Y + 4]]); p.rect(tx, Y - 20, 9, 22, 'V'); p.rect(tx + 6, Y - 20, 3, 22, 'v'); for (let i = 0; i < 9; i += 3) p.rect(tx + i, Y - 22, 2, 2, 'V'); p.hline(tx, tx + 8, Y - 6, 'Y'); p.rect(tx + 3, Y - 15, 2, 3, 'k'); }
    p.rect(X, Y - 14, 16, 16, 'V'); p.rect(X + 3, Y - 9, 10, 11, 'k'); p.ellipse(X + 8, Y - 9, 5, 3, 'k');
    for (let i = 0; i < 10; i += 2) p.vline(X + 3 + i, Y - 11, Y - 7, 'x'); p.hline(X + 3, X + 12, Y - 7, 'x');
    p.hline(X, X + 15, Y - 14, 'w');
  }
  tower(cx0 + 4, cy1 + 2); tower(cx1 - 5, cy1 + 2);
  // (the drawbridge and the moat's mud are drawn live, from the battle's ground: see drawGreywater)

  // ---------------------------------------------------------------- the villages
  const house = (X, Y, w, h, roof = 'R') => { // X,Y: the foot of the front wall, left
    shadow([[X + w, Y - h - 4], [X + w + 7, Y - h + 2], [X + w + 7, Y + 3], [X + 2, Y + 3]]);
    p.rect(X, Y - h, w, h, 'V'); p.rect(X + w - 3, Y - h, 3, h, 'v'); p.rect(X + 2, Y - 5, 3, 5, 'k');
    const top = Y - h - Math.round(w * 0.55), mid = X + (w >> 1);
    p.poly([[X - 2, Y - h + 1], [mid, top], [X + w + 2, Y - h + 1]], SHADE[roof]); p.poly([[X - 2, Y - h + 1], [mid, top], [mid, Y - h + 1]], roof);
    p.line(X - 1, Y - h, mid, top + 1, LIGHT[roof]);
    return { win: (dx) => { p.rect(X + dx, Y - h + 2, 2, 2, 'F'); } };
  };
  // the miller's widow: a cottage, the millstone leant against it
  house(px(7) + 2, py(2) + 14, 12, 7).win(8);
  p.ellipse(px(7) + 15, py(2) + 11, 3, 4, 'l'); p.ellipse(px(7) + 15, py(2) + 11, 1, 1, 'I');
  // the Lamp safehouse: lilac roof, a lantern on a post that never goes out
  house(px(10) + 1, py(4) + 14, 10, 6, 'L').win(5);
  p.vline(px(10) + 14, py(4) + 2, py(4) + 14, 's'); p.rect(px(10) + 13, py(4) + 3, 3, 3, 'Y'); p.set(px(10) + 14, py(4) + 4, 'F');
  // the tenant farm, in its wheat
  house(px(9) + 2, py(9) + 13, 12, 7, 'S').win(8);
  // the fishers' hamlet: a hut on the sand, nets on poles, a boat turned over
  house(px(17) + 2, py(9) + 13, 10, 6).win(5);
  for (const x of [px(16) + 2, px(16) + 10]) p.vline(x, py(8) + 6, py(8) + 14, 's');
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j += 2) p.set(px(16) + 3 + i, py(8) + 7 + j + (i % 2), 'l');
  p.ellipse(px(16) + 8, py(10) + 8, 6, 2, 'r'); p.hline(px(16) + 3, px(16) + 13, py(10) + 7, 'R');
  for (let x = px(18) - 2; x < px(19) + 6; x++) p.vline(x, py(9) + 4, py(9) + 7, (x >> 2) % 2 ? 'R' : 'r'); // the jetty

  // ---------------------------------------------------------------- Hollowmarch's camp on the road: a tent, a banner, a fire
  { const X = 14, Y = 158;
    shadow([[X + 8, Y - 10], [X + 18, Y - 2], [X + 16, Y + 3], [X, Y + 3]]);
    p.poly([[X - 9, Y + 2], [X, Y - 11], [X + 9, Y + 2]], 't'); p.poly([[X - 9, Y + 2], [X, Y - 11], [X, Y + 2]], 'T'); p.vline(X, Y - 3, Y + 1, 'k');
    p.vline(X + 14, Y - 18, Y + 1, 'x'); p.rect(X + 15, Y - 18, 6, 4, 'U'); p.set(X + 21, Y - 16, 'U'); p.hline(X + 15, X + 20, Y - 15, 'T');
    p.ellipse(36, 168, 4, 2, 'x'); p.hline(33, 39, 167, 's');
  }

  // ---------------------------------------------------------------- evening falls on all of it, except where fire is
  p.tint(EVENING, (x, y) => {
    for (const [lx, ly, r] of LIGHTS) { const d = Math.hypot(x - lx, (y - ly) * 1.2); if (d < r - 2 || (d < r && (x + y) % 2 === 0)) return false; }
    return true;
  });
  p.tint(WARM, (x, y) => {
    for (const [lx, ly, r] of LIGHTS) { const d = Math.hypot(x - lx, (y - ly) * 1.2); if (d < r - 6 || (d < r - 4 && (x + y) % 2 === 0)) return true; }
    return false;
  });
  return p;
}

let baseCv = null;
/** what the siege has done to the ground: the moat drained to mud, the drawbridge up or down (evening colours) */
let groundKey = null, groundCv = null;
function ground(tiles) {
  const t = (x, y) => (tiles ? tiles[y * 20 + x] : at(x, y));
  const key = tiles || 'start';
  if (key === groundKey) return groundCv;
  const q = new Pix(320, 180);
  // mud where the moat ran out: dark silt, the stone lining showing, puddles left behind
  for (let y = 0; y < 11; y++) for (let x = 11; x < 20; x++) if (t(x, y) === 's') {
    const X = px(x), Y = py(y), top = y === 6 && x > 11 ? 9 : 0; // the castle's plinth stands in the south arm: mud below it
    for (let j = top; j < T; j++) for (let i = 0; i < T; i++) {
      const gx = X + i, gy = Y + j; if (gy >= 180) continue;
      const h = ((gx * 73856093) ^ (gy * 19349663)) >>> 0, pool = Math.sin(gx / 7) + Math.sin(gy / 3 + gx / 11);
      q.set(gx, gy, pool > 1.55 ? 't' : pool > 1.4 ? 'T' : h % 29 === 0 ? 'K' : h % 9 === 0 ? 'r' : 's');
    }
    if (!top) q.hline(X, X + T - 1, Y, 'k'); // wet silt along the lining
  }
  // the rain's mud on the low fields (siege.js MUD): the grass trodden into wet grey-brown earth, puddles holding the
  // sky. Drawn as a soft field, not tiles: its edge wanders by up to a third of a tile, and the grass shows through.
  for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) if (t(x, y) === 'm') {
    const X = px(x), Y = py(y), soft = (dx, dy) => t(x + dx, y + dy) !== 'm';
    for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) {
      const gx = X + i, gy = Y + j; if (gy >= 180) continue;
      const h = ((gx * 73856093) ^ (gy * 19349663)) >>> 0, wob = 2.5 + 2.5 * Math.sin(gx / 3.1 + gy / 4.7) * Math.cos(gy / 2.3 - gx / 5.9);
      const edge = Math.min(soft(-1, 0) ? i : 99, soft(1, 0) ? T - 1 - i : 99, soft(0, -1) ? j : 99, soft(0, 1) ? T - 1 - j : 99);
      if (edge < wob || (edge < wob + 2 && h % 3)) continue; // ragged into the grass
      const pool = Math.sin(gx / 6 + gy / 11) + Math.sin(gy / 2.7 - gx / 14), patch = Math.sin(gx / 4.3 + gy / 6.1) + 0.7 * Math.sin(gy / 3.3 - gx / 8.9);
      if (pool > 1.62) q.set(gx, gy, pool > 1.66 && Math.sin(gy / 2.7 - gx / 14 + 0.5) > 0.97 ? 'T' : 't'); // a puddle, the grey sky in it
      else if (pool > 1.52) q.set(gx, gy, 'h'); // its wet rim
      else if (patch > 1.1 && h % 9) q.set(gx, gy, 'h'); // trodden darker
      else if (patch < -1.2 && h % 4) continue; // grass still standing
      else q.set(gx, gy, h % 53 === 0 ? 'v' : 'x');
    }
  }
  // the postern the Lamplighter's Lantern found (siege.js): stepping stones in the moat, a low dark door in the wall
  if (t(12, 3) === 's') {
    const X = px(11), Y = py(3);
    for (const [ox, oy] of [[2, 4], [8, 9], [3, 13]]) { q.ellipse(X + ox + 2, Y + oy + 1, 3, 2, 'k'); q.ellipse(X + ox + 2, Y + oy, 3, 2, 'v'); q.hline(X + ox + 1, X + ox + 3, Y + oy - 1, 'V'); }
    const D = px(12); q.rect(D + 3, Y - 2, 10, 17, 'K'); q.rect(D + 4, Y - 1, 8, 16, 'k'); q.hline(D + 2, D + 13, Y - 3, 'v'); q.hline(D + 2, D + 13, Y - 4, 'V');
    for (const [ox, oy] of [[1, 15], [13, 14], [14, 11]]) q.rect(D + ox, Y + oy, 3, 2, 'r'); // the bricks, pulled out and dropped
    q.set(D + 8, Y + 6, 'T'); q.set(D + 9, Y + 9, 'T'); // water inside, catching the light
  }
  // the drawbridge: down across the moat, or up, its underside shut over the gate arch
  const X = px(15), Y = py(6);
  if (t(15, 6) === '=') {
    for (let x = X + 1; x < X + 15; x++) q.vline(x, Y + 3, Y + 16, (x >> 1) % 2 ? 'r' : 'R');
    q.hline(X + 1, X + 14, Y + 16, 'k'); q.vline(X + 1, Y + 3, Y + 16, 's'); q.vline(X + 14, Y + 3, Y + 16, 's');
    q.line(X + 1, Y + 14, X - 3, Y - 2, 'l'); q.line(X + 14, Y + 14, X + 18, Y - 2, 'l');
  } else {
    for (let x = X + 2; x < X + 14; x++) q.vline(x, Y - 10, Y + 3, (x >> 1) % 2 ? 'r' : 'R');
    q.hline(X + 2, X + 13, Y - 10, 'k'); q.hline(X + 2, X + 13, Y + 3, 'k'); q.vline(X + 2, Y - 10, Y + 3, 's'); q.vline(X + 13, Y - 10, Y + 3, 's');
    for (const yy of [Y - 6, Y - 1]) q.hline(X + 3, X + 12, yy, 'k'); // the iron straps
    q.line(X + 3, Y - 9, X - 2, Y - 14, 'l'); q.line(X + 12, Y - 9, X + 17, Y - 14, 'l'); // the chains, taut
  }
  groundCv = document.createElement('canvas'); groundCv.width = 320; groundCv.height = 180; q.draw(groundCv.getContext('2d'));
  groundKey = key; return groundCv;
}

/** B: the battle, if there is one; the ground is drawn from its map (the siege changes it) */
export function drawGreywater(c, now, B) {
  if (!baseCv) { const p = paint(); baseCv = document.createElement('canvas'); baseCv.width = 320; baseCv.height = 180; p.draw(baseCv.getContext('2d')); }
  c.drawImage(baseCv, 0, 0);
  c.drawImage(ground(B ? B.M.t : null), 0, 0);
  const q = new Pix(320, 180), f = Math.floor(now / 120) % 3;
  // braziers at the gate and the camp fire: each flame its own flicker
  for (const [x, y, k] of [[px(15) - 3, py(5) + 2, 0], [px(16) + 3, py(5) + 2, 1], [36, 165, 2]]) {
    const g = (f + k) % 3;
    if (k < 2) { q.rect(x - 2, y + 2, 5, 3, 's'); q.hline(x - 2, x + 2, y + 2, 'r'); }
    q.ellipse(x, y, 2, 3, 'D'); q.ellipse(x, y - (g % 2), 1, 2 + (g === 1 ? 1 : 0), 'E'); q.set(x, y - 3 - g, 'F');
  }
  // the lantern at the Lamp safehouse breathes
  if (Math.floor(now / 700) % 2) q.set(px(10) + 14, py(4) + 3, 'W');
  // the moat and the sea catch the last of the sky
  for (const [x, y, l, ph] of [[px(11) + 5, 30, 4, 0], [px(13), py(6) + 8, 6, 2], [px(18) + 4, py(8) + 4, 5, 1], [px(18) + 2, py(10) + 6, 7, 3], [cx(), 70, 4, 1]]) if ((Math.floor(now / 600) + ph) % 4) q.hline(x, x + l, y, 'T');
  q.draw(c, 0, 0);
}
const cx = () => px(19) + 6;
