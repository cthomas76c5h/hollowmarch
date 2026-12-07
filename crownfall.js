// Crownfall Vale, painted: the Chapter 3 battlefield, on the old border between Avarre and Veyr. Noon, and the King's
// Star is bright enough to cast shadows of its own, so they are short and fall almost straight down.
// West: an Avarran border castle (Ivory stone, Mist slate, the Star on its banner) that the march must hold.
// East: Veyr's vanguard camped in violet pavilions. Between them a river with three crossings: an imperial bridge,
// a ford, and a timber bridge on the valley road. In the meadow lies what named the vale: the head of a colossal
// crowned statue of the Empire, fallen on its cheek, the ivy and the wisteria at it.
// The rules grid is 20×11 tiles and fills the screen, 2px down. The north pass and the west road are where Veyr's
// columns come in. The old imperial watchtower by the pass road belongs to neither side: whoever holds it can muster there.
const HM = window.HM;
const { Pix, SHADE, LIGHT } = HM;

export const OX = 0, OY = 2;
const T = 16;
export const rows = [
  '^MMMMMM......~MMMM^^',
  'MM....v.-ff..~..MMM^',
  '.......h-.f.~...v..M',
  '.#####..-F..=.ff..f.',
  '.#...#..-...~.......',
  '.#.C.------~.f..-F..',
  '.#...#-...-s-----...',
  '.#####-v.f.~.rr....f',
  'ff....-...~...rhvhf.',
  '----------=---------',
  '..v.f...f.~.v..hh.h.',
];
/** where each of the chapter's columns comes in, in order: the north pass, the west road, the pass, the road */
export const ENTRIES = [[8, 0], [0, 9], [8, 0], [0, 9]];
const at = (x, y) => (x < 0 || y < 0 || x >= 20 || y >= 11 ? null : rows[y][x]);
const px = (x) => OX + x * T, py = (y) => OY + y * T;
const ss = (u) => u * u * (3 - 2 * u);

function field(test) {
  const g = (x, y) => (test(at(Math.max(0, Math.min(19, x)), Math.max(0, Math.min(10, y)))) ? 1 : 0);
  return (X, Y) => {
    const fx = (X - OX + Math.sin(Y / 9) * 2.5) / T - 0.5, fy = (Y - OY + Math.sin(X / 11) * 1.5) / T - 0.5;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), w = ss(fy - y0);
    const a = g(x0, y0), b = g(x0 + 1, y0), c = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1);
    return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
  };
}

function paint() {
  const p = new Pix(320, 180);
  // ---------------------------------------------------------------- the vale floor: noon, bright, quiet
  p.rect(0, 0, 320, 180, 'G');
  for (const [x, y, rx, ry] of [[70, 40, 30, 9], [130, 110, 26, 8], [250, 30, 26, 8], [210, 160, 30, 8], [40, 168, 26, 6], [180, 70, 20, 7]]) p.ellipse(x, y, rx, ry, 'H');
  for (const [x, y, rx, ry] of [[110, 60, 16, 7], [300, 120, 16, 10], [60, 140, 18, 6]]) p.ellipse(x, y, rx, ry, 'g');
  // drifts of meadow flowers on the castle side, the march's colours
  for (const [x, y, c] of [[112, 44, 'w'], [116, 47, 'a'], [120, 43, 'w'], [140, 130, 'S'], [144, 133, 'w'], [44, 50, 'a'], [48, 53, 'w'], [228, 118, 'w'], [232, 121, 'm'], [100, 168, 'S']]) { p.set(x, y, c); p.set(x + 1, y, LIGHT[c]); p.set(x, y + 1, 'g'); p.set(x + 2, y + 1, c); }

  // ---------------------------------------------------------------- lanes
  const lane = (pts, w) => {
    for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s = 0; s <= n; s++) p.ellipse(Math.round(ax + ((bx - ax) * s) / n), Math.round(ay + ((by - ay) * s) / n), w, Math.max(1, w - 2), 'v');
      for (let s = 0; s <= n; s += 3) p.set(Math.round(ax + ((bx - ax) * s) / n) - 1, Math.round(ay + ((by - ay) * s) / n) - 1, 'V');
    }
  };
  lane([[-6, py(9) + 9], [px(3), py(9) + 7], [px(6) + 8, py(9) + 9], [px(10) + 8, py(9) + 8], [px(14), py(9) + 9], [px(17), py(9) + 6], [326, py(9) + 8]], 4); // the valley road
  lane([[px(5) + 8, py(5) + 8], [px(8) + 8, py(5) + 9], [px(10) + 6, py(5) + 11], [px(11) + 8, py(6) + 8], [px(13), py(6) + 9], [px(16), py(6) + 6], [px(17) + 4, py(5) + 10]], 3); // gate to ford to camp
  lane([[px(6) + 8, py(5) + 10], [px(6) + 6, py(7)], [px(6) + 9, py(9) + 6]], 3);
  lane([[px(8) + 8, -6], [px(8) + 6, py(2)], [px(8) + 9, py(4)], [px(8) + 8, py(5) + 6]], 3); // down from the north pass
  lane([[px(12) + 8, py(3) + 8], [px(14), py(3) + 12], [px(16) + 6, py(2) + 12]], 2);
  lane([[px(7) + 8, py(7) + 8], [px(6) + 10, py(7) + 8]], 2);

  // ---------------------------------------------------------------- the river, out of the mountains and down the vale
  const wet = field((c) => c === '~' || c === 's' || c === '=');
  for (let y = 0; y < 180; y++) for (let x = 140; x < 236; x++) {
    const f = wet(x, y);
    if (f > 0.5) p.set(x, y, f > 0.85 ? 't' : f > 0.62 ? 'T' : 'U');
    else if (f > 0.4) p.set(x, y, f > 0.46 ? 'V' : 'v');
  }
  for (const [x, y, l, c] of [[200, 10, 4, 'U'], [194, 40, 5, 'L'], [186, 70, 4, 'U'], [176, 118, 5, 'L'], [170, 160, 4, 'U']]) p.hline(x, x + l, y, c);
  // the ford: shallows and stepping stones
  { const cx = px(11) + 8, cy = py(6) + 8;
    for (let y = cy - 9; y <= cy + 9; y++) for (let x = cx - 14; x <= cx + 14; x++) { const d = ((x - cx) / 14) ** 2 + ((y - cy) / 9) ** 2; if (wet(x, y) > 0.5 && (d < 0.8 || (d < 1 && (x + y) % 2))) p.set(x, y, (x * 5 + y * 3) % 11 === 0 ? 'G' : (y + 40) % 4 < 2 ? 'U' : 'T'); }
    for (const [dx, dy] of [[-9, -3], [-3, 1], [3, -2], [8, 2], [-6, 5]]) { p.ellipse(cx + dx, cy + dy, 2, 1, 'v'); p.hline(cx + dx - 1, cx + dx + 1, cy + dy - 1, 'V'); p.set(cx + dx + 2, cy + dy + 2, 'w'); }
  }
  // the imperial bridge in the north: squared ivory stone, plain joints, older than either kingdom
  { const X = px(12) - 6, Y = py(3) + 2;
    p.rect(X, Y, 28, 12, 'V'); p.hline(X, X + 27, Y, 'w'); p.hline(X, X + 27, Y + 11, 'x'); p.hline(X, X + 27, Y + 6, 'v');
    for (let i = 0; i < 28; i += 7) p.vline(X + i, Y + 1, Y + 10, 'v');
    p.rect(X + 8, Y + 12, 12, 3, 'k'); p.hline(X + 8, X + 19, Y + 15, 'u');
    for (const xx of [X - 2, X + 27]) { p.rect(xx, Y - 3, 3, 5, 'V'); p.hline(xx, xx + 2, Y - 3, 'w'); p.set(xx + 1, Y - 4, 'w'); }
  }
  // the timber bridge on the valley road
  { const X = px(10) - 5, Y = py(9);
    for (let x = X; x < X + 26; x++) p.vline(x, Y + 3, Y + 13, (x >> 2) % 2 ? 'R' : 'S');
    for (let x = X; x < X + 26; x += 4) p.vline(x, Y + 3, Y + 13, 'r');
    p.hline(X, X + 25, Y + 2, 's'); p.hline(X, X + 25, Y + 14, 'k');
  }

  // ---------------------------------------------------------------- what stands up. Noon: short shadows, down and a little right
  const shadow = (pts) => { const q = new Pix(320, 180); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); };

  // the mountains: the north wall of the vale, the pass between them
  const peaks = [];
  for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++) if (at(x, y) === 'M' || at(x, y) === '^') peaks.push([x, y, at(x, y) === '^']);
  peaks.sort((a, b) => a[1] - b[1]);
  for (const [x, y, high] of peaks) {
    const X = px(x), Y = py(y), r = (x * 7 + y * 13) % 9, ax = X + 4 + r, ay = Y - 4 - (r % 5) - (high ? 8 : 0);
    shadow([[ax, ay + 6], [X + 24, Y + 16], [X + 10, Y + 19]]);
    p.poly([[X - 9, Y + 16], [ax, ay], [X + 25, Y + 16]], 'l'); p.poly([[X - 9, Y + 16], [ax, ay], [ax + 3, Y + 16]], 'L');
    p.poly([[X - 3, Y + 10], [ax, ay], [ax + 1, ay + 10], [ax - 4, Y + 12]], 'm');
    p.line(ax + 1, ay + 3, ax + 5, Y + 15, 'I');
    if (high || ay < Y - 6) p.poly([[ax - 5, ay + 8], [ax, ay], [ax + 5, ay + 8], [ax + 2, ay + 6], [ax, ay + 9], [ax - 2, ay + 6]], 'w');
  }
  // hills and woods
  for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++) if (at(x, y) === 'h') {
    const X = px(x), Y = py(y);
    shadow([[X + 2, Y + 14], [X + 18, Y + 13], [X + 19, Y + 17], [X + 3, Y + 18]]);
    p.ellipse(X + 8, Y + 10, 9, 6, 'g'); p.ellipse(X + 7, Y + 9, 8, 5, 'G'); p.ellipse(X + 5, Y + 7, 5, 2, 'H'); p.ellipse(X + 11, Y + 11, 2, 1, 'v');
  }
  const tree = (X, Y, r, kind) => {
    shadow([[X - 1, Y + r - 1], [X + r + 3, Y + r - 2], [X + r + 4, Y + r + 2], [X, Y + r + 2]]);
    p.rect(X, Y + r - 2, 2, 4, 's');
    if (kind === 'pine') { p.poly([[X + 1, Y - r - 4], [X + r + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'h'); p.poly([[X + 1, Y - r - 4], [X + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'g'); return; }
    p.ellipse(X + 1, Y + 1, r, r - 1, 'h'); p.ellipse(X, Y, r, r - 1, 'g'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'G'); p.set(X - 2, Y - 3, 'H'); p.set(X - 1, Y - 3, 'H');
  };
  const SPOTS = [[[4, 5, 6], [11, 9, 5], [5, 13, 4]], [[10, 4, 6], [4, 10, 5], [12, 13, 4]], [[7, 6, 7], [3, 13, 4], [13, 12, 4]]];
  for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++) if (at(x, y) === 'f') SPOTS[(x * 3 + y) % 3].forEach(([dx, dy, r], k) => tree(px(x) + dx, py(y) + dy, r, (x + y + k) % 3 === 0 ? 'pine' : 'oak'));

  // ---------------------------------------------------------------- the head of Crownfall
  // A colossal crowned head, older than the Empire (gold seams are the Well-Cities'), sunk to the chin where it fell, tipped a little to its right. It looks
  // toward the castle with its eyes shut. One point of its crown has broken off and lies in the grass.
  { const X = px(14), Y = py(7) + 10; // the middle of the face
    shadow([[X + 4, Y - 14], [X + 20, Y - 4], [X + 22, Y + 12], [X - 6, Y + 12]]);
    // the crown: a gold band, five points, the middle one tallest, the right-hand one gone
    p.poly([[X - 12, Y - 9], [X + 12, Y - 11], [X + 12, Y - 15], [X - 12, Y - 13]], 'Y');
    p.hline(X - 12, X + 12, Y - 14, 'F'); p.hline(X - 12, X + 12, Y - 10, 'y');
    for (const [dx, hgt] of [[-11, 6], [-5, 8], [1, 10], [7, 8]]) { p.poly([[X + dx - 2, Y - 13], [X + dx + 1, Y - 13 - hgt], [X + dx + 4, Y - 13]], 'Y'); p.line(X + dx - 1, Y - 13, X + dx + 1, Y - 12 - hgt, 'F'); p.set(X + dx + 1, Y - 11 - hgt, 'Y'); }
    p.poly([[X + 11, Y - 14], [X + 13, Y - 15], [X + 14, Y - 12]], 'y'); // the snapped stump
    // the face: broad ivory planes, lit from the left, a gold seam where the stone was jointed
    p.ellipse(X, Y, 12, 10, 'v'); p.ellipse(X - 1, Y - 1, 11, 9, 'V'); p.ellipse(X - 4, Y - 4, 5, 4, 'w');
    p.hline(X - 8, X - 3, Y - 3, 'x'); p.hline(X + 2, X + 7, Y - 4, 'x'); // brows
    p.hline(X - 7, X - 4, Y - 1, 'l'); p.hline(X + 3, X + 6, Y - 2, 'l'); // closed eyes
    p.vline(X, Y - 2, Y + 3, 'v'); p.hline(X - 1, X + 2, Y + 4, 'x'); p.set(X + 2, Y + 3, 'x'); // the nose and its shadow
    p.hline(X - 3, X + 3, Y + 7, 'x'); p.hline(X - 2, X + 2, Y + 8, 'v'); // the mouth, set
    p.line(X + 8, Y - 8, X + 5, Y + 1, 'x'); p.line(X + 5, Y + 1, X + 7, Y + 5, 'x'); // a crack
    p.line(X - 11, Y + 2, X - 7, Y + 6, 'Y');
    // the earth it sank into, heaped round the chin
    p.ellipse(X, Y + 11, 16, 4, 'g'); p.ellipse(X - 2, Y + 10, 13, 3, 'G'); p.hline(X - 9, X + 7, Y + 9, 'H');
    // the broken crown point, in the grass to the south-east
    p.poly([[X + 16, Y + 6], [X + 23, Y + 3], [X + 20, Y + 9]], 'Y'); p.line(X + 17, Y + 6, X + 22, Y + 4, 'F'); p.set(X + 20, Y + 9, 'y');
    // ivy has the left cheek; wisteria hangs from the crown
    for (const [x, y] of [[X - 11, Y - 2], [X - 12, Y + 3], [X - 9, Y + 6]]) { p.ellipse(x, y, 2, 2, 'g'); p.set(x - 1, y - 1, 'G'); }
    for (const [x, n] of [[X + 9, 7], [X + 12, 10], [X + 5, 5]]) for (let k = 0; k < n; k++) { const w = k < n * 0.4 ? 3 : k < n * 0.8 ? 2 : 1; p.hline(x - (w >> 1), x + w - 1 - (w >> 1), Y - 12 + k, k < n * 0.3 ? 'a' : k < n * 0.75 ? 'A' : 'Z'); }
  }

  // ---------------------------------------------------------------- the Avarran castle the march must hold
  { const x0 = px(1), x1 = px(6), y0 = py(3), y1 = py(8);
    shadow([[x1, y0 + 4], [x1 + 5, y0 + 8], [x1 + 5, y1 + 4], [x0 + 4, y1 + 4]]);
    p.rect(x0, y0, x1 - x0, y1 - y0, 'V');
    p.rect(x0 + T, y0 + T, x1 - x0 - 2 * T, y1 - y0 - 2 * T, 'G'); // the bailey is grass, worn to earth by the gate
    p.ellipse(px(4) + 4, py(5) + 8, 8, 5, 'v'); p.ellipse(px(4) + 6, py(5) + 9, 5, 3, 'V');
    p.rect(x0 + T, y0 + T, x1 - x0 - 2 * T, 4, 'x'); p.hline(x0 + T, x1 - T - 1, y0 + T + 1, 'v'); // the inner face of the north wall
    for (let i = 0; i < x1 - x0; i += 4) { p.rect(x0 + i, y0, 2, 2, 'x'); p.rect(x0 + i, y1 - 2, 2, 2, 'x'); }
    for (let j = 0; j < y1 - y0; j += 4) { p.rect(x0, y0 + j, 2, 2, 'x'); p.rect(x1 - 2, y0 + j, 2, 2, 'x'); }
    p.hline(x0 + 2, x1 - 3, y0 + 2, 'w'); p.vline(x0 + 2, y0 + 2, y1 - 3, 'w');
    // the south face, standing on the field
    p.rect(x0, y1, x1 - x0, 6, 'v'); p.hline(x0, x1 - 1, y1 + 2, 'x'); p.hline(x0, x1 - 1, y1 + 5, 'x');
    for (let x = x0 + 4; x < x1; x += 10) p.vline(x, y1, y1 + 2, 'x');
    // the gate in the east wall: an arch, open, and the road running in
    p.rect(x1 - T, py(5) + 2, T, 12, 'v'); p.rect(x1 - 13, py(5) + 4, 10, 10, 'k'); p.ellipse(x1 - 8, py(5) + 5, 5, 2, 'k'); p.rect(x1 - 12, py(5) + 9, 8, 5, 'x');
    for (let i = 0; i < 8; i += 2) p.vline(x1 - 12 + i, py(5) + 3, py(5) + 5, 'x');
    // corner towers, Mist slate
    for (const [tx, ty] of [[x0 + 6, y0 + 8], [x1 - 7, y0 + 8], [x0 + 6, y1 + 2], [x1 - 7, y1 + 2]]) {
      shadow([[tx + 6, ty - 14], [tx + 13, ty - 8], [tx + 13, ty + 8], [tx, ty + 8]]);
      p.ellipse(tx, ty + 2, 8, 3, 'x'); p.rect(tx - 8, ty - 7, 17, 9, 'V'); p.rect(tx + 4, ty - 7, 5, 9, 'v'); p.ellipse(tx, ty + 2, 8, 2, 'V');
      p.rect(tx - 1, ty - 5, 2, 3, 'k');
      p.poly([[tx - 10, ty - 6], [tx, ty - 20], [tx + 10, ty - 6]], 't'); p.poly([[tx - 10, ty - 6], [tx, ty - 20], [tx, ty - 6]], 'T'); p.line(tx - 8, ty - 7, tx - 1, ty - 18, 'U');
    }
    // the keep, and the Star of Avarre on its banner
    const X = px(3), Y = py(5) + 13;
    shadow([[X + 15, Y - 26], [X + 21, Y - 20], [X + 21, Y + 3], [X + 2, Y + 3]]);
    p.rect(X - 1, Y - 20, 18, 20, 'V'); p.rect(X + 12, Y - 20, 5, 20, 'v'); p.rect(X + 5, Y - 7, 6, 7, 'k');
    p.rect(X + 2, Y - 16, 2, 3, 'k'); p.rect(X + 9, Y - 16, 2, 3, 'k');
    p.poly([[X - 3, Y - 19], [X + 8, Y - 33], [X + 19, Y - 19]], 't'); p.poly([[X - 3, Y - 19], [X + 8, Y - 33], [X + 8, Y - 19]], 'T'); p.line(X - 1, Y - 20, X + 7, Y - 31, 'U');
    p.vline(X + 8, Y - 45, Y - 33, 'x'); p.rect(X + 9, Y - 45, 9, 7, 'T'); p.hline(X + 9, X + 17, Y - 39, 't');
    p.set(X + 13, Y - 44, 'w'); p.hline(X + 12, X + 14, Y - 43, 'w'); p.set(X + 13, Y - 42, 'w'); p.set(X + 11, Y - 43, 'V'); p.set(X + 15, Y - 43, 'V');
  }

  // ---------------------------------------------------------------- Veyr's camp: violet pavilions, an ivory standard
  const tent = (X, Y, s, c) => {
    shadow([[X - s + 2, Y], [X + s + 3, Y - 2], [X + s + 4, Y + 3], [X - s + 3, Y + 3]]);
    p.poly([[X - s, Y], [X, Y - s - 3], [X + s, Y]], SHADE[c]); p.poly([[X - s, Y], [X, Y - s - 3], [X, Y]], c);
    p.line(X, Y - s - 3, X, Y - s - 6, 'x'); p.set(X + 1, Y - s - 6, 'a');
    p.vline(X, Y - 3, Y - 1, 'K'); p.hline(X - s, X + s, Y, SHADE[SHADE[c]]);
  };
  tent(px(18) + 6, py(4) + 12, 7, 'A'); tent(px(16) + 4, py(4) + 10, 6, 'w'); tent(px(18) + 10, py(6) + 13, 6, 'A'); tent(px(19) + 6, py(3) + 12, 5, 'w');
  { const X = px(17) + 4, Y = py(5) + 14; // the pavilion of the princess, on the fort tile
    shadow([[X - 7, Y], [X + 14, Y - 2], [X + 15, Y + 3], [X - 6, Y + 3]]);
    p.rect(X - 6, Y - 10, 18, 10, 'a'); p.rect(X + 6, Y - 10, 6, 10, 'A'); p.poly([[X - 8, Y - 9], [X + 3, Y - 18], [X + 14, Y - 9]], 'A'); p.poly([[X - 8, Y - 9], [X + 3, Y - 18], [X + 3, Y - 9]], 'a');
    p.rect(X + 1, Y - 6, 4, 6, 'Z'); p.hline(X - 6, X + 11, Y - 10, 'Y');
    p.vline(X + 3, Y - 30, Y - 18, 'x'); p.rect(X + 4, Y - 30, 8, 6, 'w'); p.hline(X + 4, X + 11, Y - 25, 'V'); p.ellipse(X + 8, Y - 28, 1, 1, 'A'); // Veyr: ivory, a violet sun
  }

  // ---------------------------------------------------------------- the watchtower: imperial ashlar below, a timber hoarding the border wardens added
  { const X = px(9) + 3, Y = py(3) + 14;
    shadow([[X + 10, Y - 26], [X + 15, Y - 20], [X + 15, Y + 3], [X + 1, Y + 3]]);
    p.ellipse(X + 5, Y, 8, 3, 'v'); // fallen blocks at its foot
    p.rect(X, Y - 18, 11, 18, 'V'); p.rect(X + 8, Y - 18, 3, 18, 'v'); p.hline(X, X + 10, Y - 9, 'Y'); p.hline(X, X + 10, Y - 4, 'Y');
    for (let j = Y - 16; j < Y; j += 4) p.hline(X, X + 7, j, 'v');
    p.rect(X + 3, Y - 6, 4, 6, 'k'); p.ellipse(X + 5, Y - 6, 2, 1, 'k');
    p.rect(X - 2, Y - 24, 15, 6, 'R'); p.rect(X + 9, Y - 24, 4, 6, 'r'); for (let i = 0; i < 15; i += 3) p.vline(X - 2 + i, Y - 24, Y - 19, 's'); p.hline(X - 2, X + 12, Y - 25, 'S');
    p.ellipse(X + 1, Y - 9, 3, 2, 'g'); p.set(X, Y - 10, 'G'); for (let k = 0; k < 6; k++) p.set(X - 1 + (k & 1), Y - 8 + k, k < 2 ? 'a' : 'A'); // ivy, and a little wisteria
  }

  // ---------------------------------------------------------------- the villages
  const house = (X, Y, w, h, roof = 'R') => {
    shadow([[X + w, Y - h], [X + w + 4, Y - h + 3], [X + w + 4, Y + 3], [X + 1, Y + 3]]);
    p.rect(X, Y - h, w, h, 'V'); p.rect(X + w - 3, Y - h, 3, h, 'v'); p.rect(X + 2, Y - 5, 3, 5, 'k');
    const top = Y - h - Math.round(w * 0.55), mid = X + (w >> 1);
    p.poly([[X - 2, Y - h + 1], [mid, top], [X + w + 2, Y - h + 1]], SHADE[roof]); p.poly([[X - 2, Y - h + 1], [mid, top], [mid, Y - h + 1]], roof);
    p.line(X - 1, Y - h, mid, top + 1, LIGHT[roof]);
  };
  // border shepherds: a hut, a fold of hurdles, sheep
  house(px(6) + 2, py(1) + 13, 10, 6);
  p.rect(px(5) + 2, py(1) + 9, 12, 1, 's'); p.rect(px(5) + 2, py(1) + 14, 12, 1, 's'); p.vline(px(5) + 2, py(1) + 9, py(1) + 14, 's');
  for (const [x, y] of [[px(5) + 5, py(1) + 11], [px(5) + 9, py(1) + 12], [px(4) + 12, py(2) + 4]]) { p.ellipse(x, y, 2, 1, 'w'); p.set(x - 2, y, 'K'); }
  // the old watch house: stone, a squat tower beside it
  house(px(7) + 1, py(7) + 14, 9, 6, 'T');
  p.rect(px(7) + 10, py(7) + 2, 5, 12, 'V'); p.vline(px(7) + 14, py(7) + 2, py(7) + 13, 'v'); for (let i = 0; i < 5; i += 2) p.set(px(7) + 10 + i, py(7) + 1, 'V'); p.rect(px(7) + 11, py(7) + 5, 2, 2, 'k');
  // the deserter's farm: the roof half fallen in
  house(px(16) + 2, py(2) + 13, 11, 6, 'r'); p.poly([[px(16) + 8, py(2) + 2], [px(16) + 12, py(2) + 6], [px(16) + 8, py(2) + 6]], 'k');
  // the hilltop shrine: a little chapel, the Star carved over its door, as on the harbour shrine at Saltmere
  { const X = px(16) + 3, Y = py(8) + 13; house(X, Y, 10, 7, 'v'); p.set(X + 5, Y - 15, 'Y'); p.hline(X + 4, X + 6, Y - 14, 'Y'); p.set(X + 5, Y - 13, 'Y'); p.set(X + 3, Y - 14, 'y'); p.set(X + 7, Y - 14, 'y'); }
  house(px(2) + 2, py(10) + 13, 11, 6, 'S'); house(px(12) + 2, py(10) + 13, 10, 6);
  return p;
}

let baseCv = null;
/** B: the battle, if there is one: the meltwater drowns the ford (vale.js `flood`) */
export function drawCrownfall(c, now, B) {
  if (!baseCv) { const p = paint(); baseCv = document.createElement('canvas'); baseCv.width = 320; baseCv.height = 180; p.draw(baseCv.getContext('2d')); }
  c.drawImage(baseCv, 0, 0);
  // the river glints, and the standards stir
  const q = new Pix(320, 180), t = Math.floor(now / 500);
  if (B && B.M.t[6 * 20 + 11] === '~') { // the ford under the meltwater: the stones gone, the water fast and pale
    const cx = px(11) + 8, cy = py(6) + 8, run = Math.floor(now / 180);
    for (let y = cy - 10; y <= cy + 10; y++) for (let x = cx - 15; x <= cx + 15; x++) {
      const d = ((x - cx) / 15) ** 2 + ((y - cy) / 10) ** 2; if (d > 1 || (d > 0.8 && (x + y) % 2)) continue;
      const w = Math.sin((y + run) / 2.2 + x / 9);
      q.set(x, y, w > 0.88 ? 'U' : w > 0.6 ? 'T' : d < 0.45 ? 'u' : 't');
    }
    for (const [dx, dy] of [[-9, -3], [3, -2], [8, 2]]) if ((t + dx) % 3) q.hline(cx + dx - 1, cx + dx + 2, cy + dy + ((run >> 1) % 2), 'w'); // foam where the stones were
  }
  for (const [x, y, ph] of [[196, 26, 0], [190, 58, 1], [181, 90, 2], [172, 140, 1], [168, 172, 3]]) if ((t + ph) % 4) q.hline(x, x + 2, y, 'U');
  if (t % 2) { q.set(px(3) + 18, py(5) - 30, 'T'); q.set(px(17) + 12, py(5) - 14, 'w'); }
  q.draw(c, 0, 0);
}
