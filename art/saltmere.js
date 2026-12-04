// Saltmere Harbor, the showcase battlefield: painted as one picture at 320×176 (20×11 tiles of 16px).
// The terrain grid is the gameplay truth; the painting is composed freely on top of it.
// Every element below is placed by hand; there is no noise or random scatter.
(function () {
  const HM = window.HM;
  const { Pix, SHADE, WARM, LIGHT } = HM;

  // Rules terrain (engine.js letters). Roads and plain cost the same, so the streets are painted where streets
  // would really run and are not marked here.
  const rows = [
    '##f###.####.##.dd~~~',
    '#v.###.##v#.##.Td~~~',
    '................o~~~',
    '...............o~~~~',
    '..............oo~~~~',
    'f.###..#.....oo===~~',
    'f.#v#.......oo~~~~~~',
    '...........oo~~~~~~~',
    '##...f....oo~~~~~~~~',
    '#r.......orr~~~~~~~~',
    '#r......oo~~~~~~~~~~',
  ];
  const TW = 20, TH = 11, W = 320, H = 176;
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? '#' : rows[y][x]);
  const water = (x, y) => at(x, y) === '~';

  function paint() {
    const p = new Pix(W, H);
    const isWaterPx = (x, y) => water(Math.floor(x / 16), Math.floor(y / 16));

    // ---------------------------------------------------------------- ground: worn paving, one quiet plane
    p.rect(0, 0, W, H, 'v');
    // the plaza keeps the ring plan of the city that was here first: two faint stone circles round the well
    const wx = 120, wy = 86;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const d = Math.hypot((x - wx) / 1.25, y - wy);
      if (Math.abs(d - 30) < 0.7 || Math.abs(d - 41) < 0.6) p.set(x, y, 'x');
      else if (d < 30 && d > 12) p.set(x, y, 'V');
    }
    // the street: one lane from the west gate, down through the square to the quay and the pier
    const lane = (pts, wdt) => {
      for (let k = 0; k + 1 < pts.length; k++) {
        const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
        for (let s = 0; s <= n; s++) {
          const cx = ax + ((bx - ax) * s) / n, cy = ay + ((by - ay) * s) / n;
          for (let j = -wdt; j <= wdt; j++) for (let i = -wdt; i <= wdt; i++) if (i * i + j * j * 1.6 <= wdt * wdt) p.set(cx + i, cy + j, 'V');
        }
      }
    };
    lane([[-4, 50], [22, 48], [48, 52], [78, 64], [100, 76]], 8);
    lane([[140, 86], [170, 88], [200, 86], [226, 86]], 7);
    lane([[103, -4], [101, 20], [103, 44], [108, 62]], 6); // north lane between the burning houses
    lane([[183, -4], [181, 24], [176, 46], [158, 70], [146, 80]], 6); // the chandlers' stair
    lane([[66, 160], [74, 140], [92, 118], [106, 100]], 5); // the lane to the southern houses
    // paving joints: a handful of stones drawn at the lane edges only, where feet have worn the joints open
    const stones = [[20, 42], [34, 44], [52, 47], [61, 52], [70, 58], [86, 66], [12, 55], [44, 58], [150, 81], [166, 82], [190, 80],
      [208, 82], [160, 93], [184, 93], [205, 92], [99, 10], [96, 30], [108, 34], [178, 14], [186, 30], [170, 52], [80, 130], [90, 112]];
    for (const [x, y] of stones) { p.hline(x, x + 3, y, 'x'); p.set(x + 4, y - 1, 'x'); p.hline(x + 1, x + 3, y - 1, 'w'); }

    // ---------------------------------------------------------------- the sea
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!isWaterPx(x, y)) continue;
      let near = false;
      for (let k = 1; k <= 5 && !near; k++) if (!isWaterPx(x - k, y) || !isWaterPx(x, y - k - 2)) near = true;
      const deep = x * 0.55 + y - 236; // the deep channel, past a line from the ship to the corner
      p.set(x, y, near ? 'T' : deep > 3 || (deep > 0 && (x + y) % 2) ? 'u' : 't');
    }
    // dusk on the water: the sky's lilac laid in long flat strokes, placed one by one
    const sky = [[262, 18, 22], [288, 30, 18], [250, 44, 26], [278, 58, 30], [300, 70, 14], [214, 116, 20], [250, 124, 16],
      [194, 140, 24], [236, 152, 30], [280, 146, 22], [172, 166, 26], [226, 170, 18], [296, 112, 16]];
    for (const [x, y, l] of sky) { p.hline(x, x + l, y, 'l'); p.hline(x + 4, x + l - 6, y + 1, 'L'); }
    // small chop near the wall
    const chop = [[284, 8], [300, 22], [272, 38], [292, 48], [262, 66], [306, 84], [210, 104], [196, 124], [182, 134], [168, 150],
      [154, 164], [214, 160], [256, 138], [304, 160]];
    for (const [x, y] of chop) { p.hline(x, x + 3, y, 'U'); p.set(x + 4, y + 1, 'T'); }

    // ---------------------------------------------------------------- the imperial quay: gold-seamed ashlar
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) {
      if (at(tx, ty) !== 'o') continue;
      const x0 = tx * 16, y0 = ty * 16;
      p.rect(x0, y0, 16, 16, 'V');
      for (let r = 0; r < 2; r++) {
        const yy = y0 + r * 8, off = (ty + r) % 2 ? 0 : 8;
        p.hline(x0, x0 + 15, yy, 'v');
        for (let xx = x0 - off; xx < x0 + 16; xx += 16) { if (xx >= x0) p.vline(xx, yy, yy + 7, 'v'); }
        p.hline(x0 + 1, x0 + 6, yy + 1, 'w');
      }
      // the seams that make it imperial: gold run along some joints, chosen, not random
      if ((tx + ty) % 2 === 0) p.hline(x0 + 2, x0 + 12, y0 + 8, 'Y');
      if ((tx * 3 + ty) % 4 === 1) p.vline(x0 + 8, y0 + 1, y0 + 7, 'y');
    }
    // the sea wall's faces: south faces lit by the sky, east faces in shadow; a dark waterline under both
    for (let ty = 0; ty < TH; ty++) for (let tx = 0; tx < TW; tx++) {
      if (water(tx, ty) || at(tx, ty) === '=') continue;
      const x0 = tx * 16, y0 = ty * 16;
      if (water(tx, ty + 1)) {
        p.rect(x0, y0 + 16, 16, 6, 'v'); p.hline(x0, x0 + 15, y0 + 16, 'w'); p.hline(x0, x0 + 15, y0 + 19, 'Y');
        p.vline(x0 + 5, y0 + 16, y0 + 21, 'x'); p.vline(x0 + 13, y0 + 16, y0 + 18, 'x');
        p.hline(x0, x0 + 15, y0 + 22, 'u'); p.hline(x0 + 2, x0 + 9, y0 + 23, 'U');
      }
      if (water(tx + 1, ty)) {
        p.rect(x0 + 16, y0, 3, 16, 'x'); p.vline(x0 + 19, y0, y0 + 15, 'u');
        if (!water(tx + 1, ty - 1)) p.rect(x0 + 16, y0, 3, 2, 'v');
      }
    }

    // ---------------------------------------------------------------- the headland and the shrine sand
    for (let ty = 0; ty < 3; ty++) for (let tx = 14; tx < 17; tx++) if (at(tx, ty) === 'd') {
      p.rect(tx * 16, ty * 16, 16, 16, 'V');
      p.hline(tx * 16 + 3, tx * 16 + 6, ty * 16 + 5, 'v'); p.hline(tx * 16 + 9, tx * 16 + 12, ty * 16 + 11, 'v');
    }
    p.rect(272, 0, 3, 34, 'x'); p.vline(275, 0, 34, 'u'); // headland drop
    p.rect(240, 32, 35, 5, 'v'); p.hline(240, 274, 32, 'w'); p.hline(240, 274, 37, 'u');

    // ---------------------------------------------------------------- cast shadows (before the objects)
    const shadow = (pts) => { const q = new Pix(W, H); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => q.get(x, y) && !isWaterPx(x, y)); };
    const bshadow = (tx, ty, tw, th) => { const x0 = tx * 16, y0 = ty * 16, x1 = x0 + tw * 16, y1 = y0 + th * 16; shadow([[x1, y0 + 2], [x1 + 9, y0 + 8], [x1 + 9, y1 + 6], [x0 + 8, y1 + 6], [x0 + 2, y1]]); };
    bshadow(0, 0, 2, 2); bshadow(3, 0, 3, 2); bshadow(7, 0, 4, 2); bshadow(12, 0, 2, 2); bshadow(2, 5, 3, 2);
    shadow([[116, 92], [134, 92], [140, 100], [122, 100]]); // the well
    shadow([[0, 128], [34, 128], [42, 140], [42, 176], [0, 176]]); // the ruin
    shadow([[255, 26], [268, 26], [274, 34], [258, 34]]); // shrine

    // ---------------------------------------------------------------- houses on imperial plinths
    const house = (tx, ty, tw, th, o = {}) => {
      const x0 = tx * 16, y0 = ty * 16, w = tw * 16, h = th * 16, fh = o.facade || 13, ry = y0 + h - fh; // roof bottom
      const roof = o.roof || 'R', rd = SHADE[roof], rl = LIGHT[roof], rdd = SHADE[rd];
      // roof: the front slope, courses every 3px, lit ridge, a darker right hip
      p.rect(x0 - 1, y0 - 8, w + 2, ry - y0 + 8, roof);
      for (let y = ry - 3; y > y0 - 8; y -= 3) p.hline(x0 - 1, x0 + w, y, rd);
      p.hline(x0 - 1, x0 + w, ry - 1, rdd); p.hline(x0 - 1, x0 + w, ry, 's');
      p.poly([[x0 + w - 8, y0 - 8], [x0 + w + 1, y0 - 8], [x0 + w + 1, ry], [x0 + w - 2, ry]], rd);
      p.poly([[x0 - 1, y0 - 8], [x0 + 6, y0 - 8], [x0 + 1, ry], [x0 - 1, ry]], rl);
      if (o.ridge !== false && y0 > 0) p.hline(x0 + 4, x0 + w - 6, y0 - 1, rl);
      // patched tiles: the town is old and repairs with what it has
      for (const [px, py] of o.patch || []) { p.rect(x0 + px, y0 + py, 3, 2, rl); p.hline(x0 + px, x0 + px + 2, y0 + py + 2, rd); }
      // chimney
      if (o.chimney) { const [cx, cy] = o.chimney; p.rect(x0 + cx, y0 + cy, 4, 7, 'v'); p.vline(x0 + cx + 3, y0 + cy, y0 + cy + 6, 'x'); p.hline(x0 + cx, x0 + cx + 3, y0 + cy, 'w'); }
      // facade: plaster and a timber frame
      p.rect(x0, ry + 1, w, fh - 1, 'V');
      p.hline(x0, x0 + w - 1, ry + 1, 'x');
      for (let x = x0; x < x0 + w; x += 16) { p.vline(x, ry + 1, y0 + h - 4, 'r'); }
      p.vline(x0 + w - 1, ry + 1, y0 + h - 4, 'r');
      p.rect(x0 + w - 3, ry + 2, 2, fh - 5, 'v');
      // the plinth: older stone than the house above it
      p.rect(x0, y0 + h - 3, w, 3, 'w'); p.hline(x0, x0 + w - 1, y0 + h - 1, 'v');
      for (let x = x0 + 6; x < x0 + w; x += 11) p.vline(x, y0 + h - 3, y0 + h - 1, 'Y');
      // windows and doors
      for (const wx of o.windows || []) {
        const lit = o.burning, X = x0 + wx, Y = ry + 3;
        p.rect(X, Y, 4, 5, lit ? 'E' : 'I'); if (lit) p.rect(X + 1, Y + 1, 2, 3, 'F'); else p.hline(X, X + 3, Y + 4, 'k');
        const sh = o.shutter || 'T'; p.rect(X - 2, Y, 2, 5, sh); p.rect(X + 4, Y, 2, 5, SHADE[sh]);
      }
      if (o.door != null) {
        const X = x0 + o.door, Y = y0 + h - 10;
        p.rect(X, Y, 6, 7, 's'); p.hline(X + 1, X + 4, Y - 1, 's'); p.vline(X + 3, Y, Y + 6, 'r'); p.set(X + 4, Y + 4, 'Y');
        p.hline(X - 1, X + 6, Y - 2, 'x');
      }
      if (o.awning) { // striped cloth over the door, faded
        const [ax, aw, c1, c2] = o.awning, Y = ry + 1;
        for (let i = 0; i < aw; i++) p.vline(x0 + ax + i, Y, Y + 4 + (i % 2), Math.floor(i / 3) % 2 ? c1 : c2);
        p.hline(x0 + ax, x0 + ax + aw - 1, Y, 'w');
      }
      if (o.burning) {
        // the fire has opened the roof: charred rafters and a dark hole for the flames to stand in
        for (const [hx, hy, hw] of o.holes || []) {
          p.ellipse(x0 + hx, y0 + hy, hw, 3, 'k'); p.ellipse(x0 + hx, y0 + hy + 1, hw - 2, 1, 's');
          for (let i = -hw + 2; i < hw; i += 3) p.line(x0 + hx + i, y0 + hy - 3, x0 + hx + i + 1, y0 + hy + 3, 's');
        }
      }
    };
    house(0, 0, 2, 2, { door: 20, windows: [6], chimney: [4, -6], patch: [[18, 6]], shutter: 'L' });
    house(3, 0, 3, 2, { burning: true, windows: [8, 26], holes: [[24, 6, 8]], chimney: [36, -7] });
    house(7, 0, 4, 2, { burning: true, door: 34, windows: [6, 50], holes: [[16, 4, 7], [48, 8, 6]], awning: [30, 14, 'R', 'V'], facade: 15 });
    house(12, 0, 2, 2, { roof: 'L', windows: [6, 22], chimney: [22, -7], patch: [[6, 4]], shutter: 'R' });
    house(2, 5, 3, 2, { door: 16, windows: [6, 34], chimney: [6, 70 - 80], patch: [[30, 8]], roof: 'R', shutter: 'T' });
    // a faded royal banner on the warehouse: Mist, an Ivory star half gone
    { const X = 162, Y = 15; p.rect(X, Y, 7, 12, 'T'); p.vline(X + 6, Y, Y + 11, 't'); p.set(X + 1, Y + 12, 'T'); p.set(X + 4, Y + 12, 't'); p.set(X + 3, Y + 13, 't');
      p.set(X + 3, Y + 3, 'V'); p.hline(X + 2, X + 4, Y + 4, 'V'); p.set(X + 3, Y + 5, 'v'); p.hline(X - 1, X + 7, Y - 1, 'r'); }
    // laundry strung across the north lane: the town was living here this morning
    p.line(88, 28, 116, 26, 'x');
    for (const [x, c] of [[91, 'm'], [97, 'T'], [104, 'V'], [110, 'R']]) { p.rect(x, 27, 4, 6, c); p.vline(x + 3, 28, 32, SHADE[c]); }

    // ---------------------------------------------------------------- the shrine of the Star, on the headland
    { const X = 244, Y = 8;
      p.rect(X, Y + 8, 24, 16, 'V'); p.rect(X + 18, Y + 8, 6, 16, 'v'); // walls
      p.poly([[X - 2, Y + 9], [X + 12, Y - 2], [X + 26, Y + 9]], 'l'); p.poly([[X + 12, Y - 2], [X + 26, Y + 9], [X + 16, Y + 9]], 'I');
      p.line(X - 2, Y + 9, X + 12, Y - 2, 'L');
      p.set(X + 12, Y - 5, 'Y'); p.vline(X + 12, Y - 4, Y - 2, 'y'); p.hline(X + 10, X + 14, Y - 4, 'Y'); // the star finial
      p.rect(X + 8, Y + 14, 7, 10, 'k'); p.hline(X + 9, X + 13, Y + 13, 'k'); // door
      p.set(X + 10, Y + 18, 'F'); p.set(X + 12, Y + 17, 'F'); p.set(X + 11, Y + 20, 'E'); // candles inside
      p.rect(X, Y + 22, 24, 2, 'w'); p.vline(X + 4, Y + 22, Y + 23, 'Y');
      // a trellis of wisteria on its seaward side
      p.vline(X + 25, Y + 6, Y + 24, 'r');
      for (const [dx, dy, n] of [[23, 7, 6], [26, 8, 8], [28, 10, 5], [21, 9, 4]]) for (let k = 0; k < n; k++) p.set(X + dx + (k % 2), Y + dy + k, k % 3 === 0 ? 'a' : k % 3 === 1 ? 'A' : 'Z');
    }

    // ---------------------------------------------------------------- the well: older than everything around it
    { const X = wx, Y = wy - 2;
      p.ellipse(X, Y + 4, 10, 6, 'n'); p.ellipse(X, Y + 2, 10, 6, 'N'); p.ellipse(X, Y + 2, 7, 4, 'k'); p.ellipse(X - 1, Y + 3, 4, 2, 'B');
      p.hline(X - 3, X - 1, Y + 2, 'b');
      p.hline(X - 9, X - 4, Y - 2, 'U'); // rim catching the sky
      for (const dx of [-8, -3, 2, 7]) { p.set(X + dx, Y + 8, 'B'); p.set(X + dx + 1, Y + 8, 'b'); } // lapis inlay on the front
      // the town's winch, bolted to a thing it doesn't understand
      p.vline(X - 9, Y - 13, Y + 4, 'r'); p.vline(X + 9, Y - 13, Y + 4, 's');
      p.hline(X - 10, X + 10, Y - 13, 'R'); p.hline(X - 10, X + 10, Y - 12, 'r');
      p.vline(X + 1, Y - 11, Y - 3, 'x'); p.rect(X - 1, Y - 3, 5, 4, 'r'); p.hline(X - 1, X + 3, Y - 3, 'R');
    }

    // ---------------------------------------------------------------- the pier and the ship that waits
    { const y0 = 5 * 16 + 2;
      for (let x = 240; x < 288; x++) { const c = (x >> 2) % 2 ? 'R' : 'S'; p.vline(x, y0, y0 + 11, c); }
      for (let x = 243; x < 288; x += 4) p.vline(x, y0, y0 + 11, 'r');
      p.hline(240, 287, y0 + 12, 's'); p.hline(240, 287, y0 + 13, 'k');
      for (const x of [242, 258, 274, 286]) { p.rect(x, y0 + 12, 2, 6, 's'); p.hline(x - 1, x + 3, y0 + 18, 'U'); }
      p.rect(284, y0 - 4, 3, 6, 'r'); p.hline(284, 286, y0 - 4, 'R'); // the bollard at the end
    }
    { // a Morna trader: low hull, a furled lateen sail, a lantern at the stern
      p.poly([[238, 120], [252, 112], [320, 105], [320, 130], [264, 136], [248, 130]], 's'); // hull
      p.poly([[242, 118], [254, 111], [320, 104], [320, 111], [262, 117], [248, 121]], 'R'); // deck
      for (const [x0, y0] of [[256, 113], [270, 111], [284, 109], [298, 108]]) p.line(x0, y0, x0 + 12, y0 - 1, 'r');
      p.line(242, 118, 254, 111, 'S'); p.line(254, 111, 320, 104, 'S');
      p.poly([[240, 123], [320, 113], [320, 117], [246, 128]], 'V'); // painted stripe
      p.poly([[240, 123], [320, 113], [320, 114], [242, 124]], 'w');
      p.poly([[248, 129], [320, 118], [320, 130], [264, 136]], 'r');
      p.rect(300, 92, 20, 14, 'r'); p.rect(300, 92, 20, 3, 'R'); p.hline(300, 319, 92, 'S'); // the stern castle
      p.rect(304, 97, 3, 4, 'F'); p.rect(310, 97, 3, 4, 'E');
      for (const x of [262, 278, 294]) p.vline(x, 121, 128, 's');
      p.hline(250, 316, 135, 'u'); p.hline(258, 300, 136, 'U');
      // reflection of the hull, broken by the chop
      for (const [x, y, l] of [[256, 138, 30], [262, 141, 22], [270, 144, 16]]) p.hline(x, x + l, y, 'k');
      // masts and the furled sail along its yard
      p.vline(276, 30, 110, 'r'); p.vline(277, 30, 110, 's'); p.vline(300, 58, 106, 'r');
      p.line(250, 60, 306, 24, 'x'); p.line(251, 61, 307, 25, 'V');
      for (let k = 0; k < 9; k++) p.ellipse(254 + k * 6, 57 - k * 3.8, 3, 2, k % 2 ? 'V' : 'w');
      p.line(276, 30, 250, 110, 'x'); p.line(277, 30, 316, 104, 'x'); // stays
      p.rect(278, 30, 9, 4, 'L'); p.rect(286, 31, 4, 2, 'l'); // a lilac pennant
      p.rect(312, 98, 3, 5, 'F'); p.set(313, 97, 'r'); // stern lantern
      for (let y = 138; y < 168; y += 3) p.hline(311 + ((y >> 2) % 2), 314, y, y < 150 ? 'F' : 'E'); // its light on the water
    }

    // ---------------------------------------------------------------- the colossal hand, sunk in the quay
    { // a forearm comes out from under the quay; the fingers rest in the sea
      const cap = (x0, y0, x1, y1, r) => {
        const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0));
        for (const [dx, dy, c, rr] of [[1, 2, 'u', r], [0, 1, 'k', r], [0, 0, 'x', r], [-1, -1, 'v', r - 2], [-2, -2, 'V', r - 4.5]]) for (let s2 = 0; s2 <= n; s2++) {
          const cx = x0 + ((x1 - x0) * s2) / n + dx, cy = y0 + ((y1 - y0) * s2) / n + dy;
          for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) if (i * i + j * j <= rr * rr) p.set(cx + i, cy + j, c);
        }
      };
      cap(134, 134, 160, 146, 9); // forearm
      cap(158, 144, 178, 150, 10); // back of the hand
      cap(180, 140, 198, 136, 3.5); cap(182, 147, 204, 146, 3.5); cap(181, 154, 203, 157, 3.5); cap(178, 160, 196, 166, 3); // fingers
      cap(160, 154, 168, 166, 3.5); // thumb, tucked under
      for (const [x, y] of [[178, 143], [180, 150], [179, 156]]) { p.set(x, y, 'x'); p.set(x, y + 1, 'x'); } // knuckles
      p.hline(186, 189, 144, 'Y'); p.hline(186, 189, 145, 'y'); // a gold ring, still on the finger
      for (const [lx, ly] of [[148, 136], [152, 139], [166, 144], [170, 147], [140, 134]]) { p.set(lx, ly, 'G'); p.set(lx + 1, ly, 'g'); p.set(lx, ly + 1, 'g'); p.set(lx + 1, ly - 1, 'G'); }
      for (const [x, y] of [[199, 141], [206, 150], [205, 160], [198, 169]]) { p.hline(x, x + 4, y, 'U'); p.set(x + 5, y + 1, 'T'); }
      // a fisher's net drying over the knuckles
      for (let i = 0; i < 14; i++) { p.set(170 + i, 139 + (i % 3), 'l'); p.set(171 + i, 143 + (i % 2), 'l'); if (i % 3 === 0) p.vline(170 + i, 139, 146, 'l'); }
    }
    // ---------------------------------------------------------------- the market, left as it was when the town ran
    { // a stall under a striped awning (Mist and Ivory: the colours of a royal licence)
      const X = 150, Y = 108;
      shadow([[X + 22, Y + 2], [X + 30, Y + 8], [X + 30, Y + 20], [X + 4, Y + 20]]);
      p.rect(X, Y + 8, 22, 10, 'r'); p.hline(X, X + 21, Y + 8, 'R'); p.rect(X, Y + 17, 22, 1, 's');
      for (const [bx, c] of [[2, 'G'], [7, 'S'], [12, 'L'], [17, 'Y']]) { p.ellipse(X + bx + 1, Y + 7, 2, 1, c); p.set(X + bx, Y + 6, LIGHT[c]); }
      p.vline(X, Y - 4, Y + 17, 's'); p.vline(X + 21, Y - 4, Y + 17, 's');
      for (let i = 0; i < 24; i++) p.vline(X - 1 + i, Y - 6, Y - 1 + (i % 3 === 0 ? 1 : 0), Math.floor(i / 4) % 2 ? 'T' : 'V');
      p.hline(X - 1, X + 22, Y - 6, 'w'); p.hline(X - 1, X + 22, Y - 7, 'v');
      // baskets and a dropped bolt of lilac cloth
      p.ellipse(X - 6, Y + 16, 3, 2, 'R'); p.hline(X - 8, X - 4, Y + 15, 'S'); p.ellipse(X + 28, Y + 15, 3, 2, 'x'); p.hline(X + 26, X + 30, Y + 14, 'v');
      p.line(X + 4, Y + 22, X + 18, Y + 25, 'L'); p.line(X + 4, Y + 23, X + 18, Y + 26, 'l');
    }
    { // a handcart on its side, its load spilled: someone ran for the boats
      const X = 86, Y = 100;
      shadow([[X, Y + 10], [X + 20, Y + 10], [X + 24, Y + 14], [X + 4, Y + 14]]);
      p.rect(X, Y, 18, 8, 'R'); p.rect(X, Y, 18, 2, 'S'); p.hline(X, X + 17, Y + 8, 's'); p.vline(X + 6, Y, Y + 7, 'r'); p.vline(X + 12, Y, Y + 7, 'r');
      p.ellipse(X + 3, Y + 9, 4, 4, 's'); p.ellipse(X + 3, Y + 9, 2, 2, 'r'); p.set(X + 3, Y + 9, 's');
      p.line(X + 18, Y + 2, X + 28, Y - 6, 'r'); p.line(X + 18, Y + 3, X + 28, Y - 5, 's');
      for (const [dx, dy, c] of [[22, 8, 'S'], [26, 10, 'S'], [24, 12, 'R'], [30, 9, 'G'], [21, 12, 'S']]) { p.ellipse(X + dx, Y + dy, 1, 1, c); p.set(X + dx - 1, Y + dy - 1, 'w'); }
    }
    // ---------------------------------------------------------------- trees
    const cypress = (x, y, h) => { // x,y = base
      p.poly([[x, y - h], [x + 5, y - h + 8], [x + 6, y - 4], [x + 3, y], [x - 3, y], [x - 6, y - 4], [x - 5, y - h + 8]], 'h');
      p.poly([[x, y - h], [x - 5, y - h + 8], [x - 6, y - 4], [x - 3, y], [x - 1, y], [x - 2, y - h + 6]], 'g');
      for (let k = 0; k < h - 6; k += 5) p.hline(x - 3, x - 1, y - h + 6 + k, 'G');
      p.rect(x - 1, y, 2, 2, 's');
      shadow([[x + 2, y], [x + 14, y - 4], [x + 16, y + 1], [x + 4, y + 2]]);
    };
    cypress(7, 92, 30); cypress(13, 104, 24);
    // the fig between the first houses
    { const X = 40, Y = 12; p.ellipse(X + 1, Y + 2, 9, 7, 'h'); p.ellipse(X - 1, Y, 8, 6, 'g'); p.ellipse(X - 3, Y - 2, 5, 3, 'G');
      for (const [dx, dy] of [[4, 4], [-4, 5], [6, -1]]) p.set(X + dx, Y + dy, 'h'); }
    // an olive above the south lane: silver leaves
    { const X = 88, Y = 136; p.line(X, Y + 8, X - 1, Y, 'x'); p.line(X + 1, Y + 8, X + 3, Y + 1, 's');
      p.ellipse(X + 2, Y - 3, 10, 6, 'g'); p.ellipse(X, Y - 5, 8, 5, 'G'); p.ellipse(X - 2, Y - 6, 4, 2, 'H');
      shadow([[X - 2, Y + 8], [X + 18, Y + 2], [X + 20, Y + 8], [X + 4, Y + 11]]); }

    // ---------------------------------------------------------------- the ruin in the corner, under wisteria
    { // an imperial pier and the spring of a broken arch: blocks taller than a man
      p.rect(0, 120, 30, 56, 'V'); p.rect(22, 120, 8, 56, 'v');
      for (let y = 128; y < 176; y += 12) { p.hline(0, 29, y, 'v'); p.hline(0, 21, y + 1, 'w'); }
      p.vline(12, 128, 139, 'v'); p.vline(8, 140, 151, 'v'); p.vline(15, 152, 163, 'v');
      p.hline(0, 21, 140, 'Y'); p.hline(0, 21, 164, 'Y');
      p.poly([[0, 112], [24, 116], [36, 124], [30, 128], [0, 122]], 'V'); // the springing of the arch
      p.poly([[24, 116], [36, 124], [30, 128], [22, 122]], 'v'); p.line(0, 112, 24, 116, 'w');
      // a relief of a face, worn almost away
      p.ellipse(11, 154, 5, 6, 'v'); p.hline(8, 9, 152, 'x'); p.hline(13, 14, 152, 'x'); p.vline(11, 153, 156, 'x'); p.hline(9, 13, 158, 'x');
      // ivy up its shaded side
      for (const [x, y] of [[26, 130], [28, 136], [24, 142], [27, 150], [25, 158], [28, 166], [23, 170]]) { p.rect(x, y, 3, 2, 'g'); p.set(x + 1, y + 2, 'h'); p.set(x - 1, y + 1, 'G'); }
      // wisteria falling from the broken arch: the signature
      const racemes = [[3, 118, 14], [8, 120, 18], [13, 121, 12], [18, 120, 16], [23, 121, 10], [29, 124, 8], [33, 126, 6], [5, 119, 8]];
      for (const [x, y, n] of racemes) for (let k = 0; k < n; k++) {
        const wdt = k < n * 0.4 ? 2 : k < n * 0.8 ? 1 : 0, c = k < 3 ? 'a' : k < n * 0.6 ? 'A' : 'Z';
        p.hline(x - (wdt >> 1), x + wdt - (wdt >> 1), y + k, c); if (k % 4 === 1) p.set(x + 1, y + k, 'w');
      }
      for (let x = 0; x < 36; x += 3) p.rect(x, 116 + ((x * 7) % 5) - (x > 20 ? -4 : 0), 3, 2, x % 2 ? 'g' : 'h');
    }
    // rubble and a fallen column drum beside the ruin
    p.ellipse(24, 152, 6, 4, 'v'); p.ellipse(23, 150, 6, 3, 'V'); p.ellipse(22, 149, 3, 1, 'w');
    p.rect(32, 168, 9, 4, 'v'); p.hline(32, 40, 168, 'V');

    // ---------------------------------------------------------------- weeds and wildflowers where stone meets stone
    const tufts = [[33, 30], [2, 30], [52, 30], [60, 30], [122, 31], [196, 31], [212, 31], [40, 108], [76, 108], [222, 34],
      [112, 98], [132, 96], [140, 70], [232, 64], [204, 76], [36, 92], [60, 120], [110, 150], [126, 166], [142, 140], [40, 140], [54, 160]];
    for (const [x, y] of tufts) { p.set(x, y, 'g'); p.set(x + 1, y - 1, 'G'); p.set(x + 2, y, 'g'); p.set(x + 1, y, 'h'); }
    const flowers = [[44, 150, 'm'], [48, 156, 'w'], [52, 148, 'L'], [58, 164, 'm'], [38, 162, 'S'], [62, 152, 'w'], [96, 150, 'm'],
      [104, 160, 'L'], [118, 156, 'w'], [42, 126, 'm'], [70, 172, 'w'], [134, 150, 'S']];
    for (const [x, y, c] of flowers) { p.set(x, y, c); p.set(x + 1, y, LIGHT[c]); p.set(x, y + 1, 'g'); }
    // grass in the corners of the square, longer where nobody walks
    for (const [x, y, w] of [[34, 132, 20], [46, 166, 26], [100, 166, 30], [120, 144, 14]]) {
      for (let i = 0; i < w; i += 2) p.vline(x + i, y - ((i * 5) % 3), y + 2, i % 4 ? 'g' : 'G');
    }

    // ---------------------------------------------------------------- firelight from the burning houses
    const fires = [[72, 4], [140, 2], [178, 6]];
    const fd = (x, y) => Math.min(...fires.map(([fx, fy]) => Math.hypot(x - fx, (y - fy) * 1.35)));
    const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const ramp = (x, y, d, a0, a1) => (d - a0) / (a1 - a0) > (BAY[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
    const lamps = HM.saltmere_lamps;
    const ld = (x, y) => Math.min(...lamps.map(([lx, ly]) => Math.hypot(x - lx, (y - ly) * 1.3)));
    p.tint(HM.DUSK, (x, y) => { const d = fd(x, y); return d > 66 || (d > 34 && ramp(x, y, d, 34, 66)); }, 0, 0, W - 1, H - 1);
    p.tint(WARM, (x, y) => { const d = fd(x, y), l = ld(x, y); return d < 18 || (d < 30 && !ramp(x, y, d, 18, 30)) || l < 4 || (l < 8 && !ramp(x, y, l, 4, 8)); });
    // the lanterns themselves, after the light
    for (const [x, y] of lamps) { p.vline(x, y - 1, y + 14, 'k'); p.rect(x - 1, y - 4, 3, 4, 'F'); p.set(x, y - 5, 'k'); p.hline(x - 1, x + 1, y, 'E'); }
    return p;
  }

  HM.saltmere_lamps = [[226, 66], [194, 98], [170, 130], [244, 78]];
  HM.saltmere = { rows, TW, TH, W, H, paint, fires: [[72, 4], [140, 2], [178, 6]] };
})();
