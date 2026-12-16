// The game's interface: the Chronicle. Vellum panels ruled in Dusk ink, cut corners, a wax star seal.
// Everything here is drawn at native resolution into palette pixels.
(function () {
  const HM = window.HM;
  const { Pix } = HM;

  /** A vellum panel: cut corners, an ink rule, a second faint ruling inside it. */
  function panel(p, x, y, w, h, { tone = 'V', seal = false, tab = null, rule = true } = {}) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const cut = Math.min(i, w - 1 - i) + Math.min(j, h - 1 - j);
      if (cut < 2) continue;
      const edge = i === 0 || j === 0 || i === w - 1 || j === h - 1 || cut === 2;
      p.set(x + i, y + j, edge ? 'K' : tone);
    }
    p.hline(x + 3, x + w - 4, y + 1, 'w'); p.vline(x + 1, y + 3, y + h - 4, 'w');
    p.hline(x + 3, x + w - 4, y + h - 2, 'v'); p.vline(x + w - 2, y + 3, y + h - 4, 'v');
    // the ruling: a scribe's guide line, broken at the corners
    if (rule) { p.hline(x + 5, x + w - 6, y + 3, 'x'); p.hline(x + 5, x + w - 6, y + h - 4, 'x'); } // (the battle's small panels go without, to pack their lines)
    if (seal) { // wax seal with the Star, on the top edge
      const sx = x + w - 10, sy = y - 2;
      p.ellipse(sx, sy + 3, 4, 4, 's'); p.ellipse(sx, sy + 3, 3, 3, 'D'); p.ellipse(sx - 1, sy + 2, 1, 1, 'E');
      p.set(sx, sy + 1, 'F'); p.hline(sx - 1, sx + 1, sy + 3, 'F'); p.set(sx, sy + 5, 'F'); p.set(sx, sy + 3, 'S');
    }
    if (tab) { // a name tab on the top edge, in the speaker's colour
      const [label, c] = tab, tw = HM.textWidth(label) + 10, tx = x + 8, ty = y - 9;
      for (let j = 0; j < 11; j++) for (let i = 0; i < tw; i++) {
        const cut = Math.min(i, tw - 1 - i) + j; if (cut < 2) continue;
        p.set(tx + i, ty + j, i === 0 || i === tw - 1 || j === 0 || cut === 2 ? 'K' : c);
      }
      p.hline(tx + 2, tx + tw - 3, ty + 1, HM.LIGHT[c]);
      HM.text(p, label, tx + 5, ty + 2, 'w', HM.SHADE[HM.SHADE[c]]);
    }
  }
  HM.panel = panel;

  /** HP as a thin ink-ruled bar, with a tick every 5 points. */
  function hpBar(p, x, y, hp, max, w = 50, c = 'T') {
    p.rect(x, y, w + 2, 5, 'K');
    p.rect(x + 1, y + 1, w, 3, 'k');
    const f = Math.round((w * hp) / max);
    p.rect(x + 1, y + 1, f, 3, c); p.hline(x + 1, x + f, y + 1, HM.LIGHT[c]);
    for (let k = 5; k < max; k += 5) p.set(x + 1 + Math.round((w * k) / max), y + 3, 'K');
  }
  HM.hpBar = hpBar;

  /** A pointing hand, the cursor of the menus. */
  const HAND = ['.KKK.....', 'KwwwKKKK.', 'KwVwwwwwK', 'KwVVKKKK.', 'KvVVwK...', '.KvvVK...', '..KKK....'];
  HM.check('hand', HAND);

  /** Crop a portrait to a window: rows from top, columns from left. */
  const crop = (rows, x, y, w, h) => rows.slice(y, y + h).map((r) => r.slice(x, x + w));
  const portrait = (k) => (HM.portraitsA && HM.portraitsA[k]) || (HM.portraitsB && HM.portraitsB[k]) || (HM.portraits && HM.portraits[k]);
  HM.portraitOf = portrait;

  // ------------------------------------------------------------------- select: Garran chooses where to ride
  function select(ctx, t) {
    HM.drawField(ctx, t);
    const g = HM.UNITS.find((u) => u.k === 'garran');
    // his reach: everything he can ride to in 8, on the rules' own terrain
    const S = HM.saltmere, cost = { '.': 1, '-': 1, o: 1, '=': 1, v: 1, d: 3, f: 3, r: 4, T: 1 };
    const occ = new Set(HM.UNITS.map((u) => u.x + ',' + u.y));
    const best = {}, q = [[g.x, g.y, 0]]; best[g.x + ',' + g.y] = 0;
    while (q.length) {
      const [x, y, c] = q.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= S.TW || ny >= S.TH) continue;
        const k = cost[S.rows[ny][nx]]; if (!k) continue;
        const nc = c + k, key = nx + ',' + ny;
        const foe = HM.UNITS.find((u) => u.x === nx && u.y === ny && u.side === 'red');
        if (foe || nc > 8 || (best[key] != null && best[key] <= nc)) continue;
        best[key] = nc; q.push([nx, ny, nc]);
      }
    }
    const reach = new Set(Object.keys(best).filter((k) => !occ.has(k) || k === g.x + ',' + g.y));
    const strike = new Set();
    for (const k of reach) { const [x, y] = k.split(',').map(Number); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const kk = x + dx + ',' + (y + dy); if (!reach.has(kk) && cost[(S.rows[y + dy] || '')[x + dx]] && !occ.has(kk.replace(/x/, ''))) strike.add(kk); } }
    for (const u of HM.UNITS) if (u.side === 'red') { for (const k of reach) { const [x, y] = k.split(',').map(Number); if (Math.abs(x - u.x) + Math.abs(y - u.y) === 1) strike.add(u.x + ',' + u.y); } }
    // painted as washes, the edge drawn in a single pale line: the grid shows only where it matters
    const pulse = 0.46 + 0.06 * Math.sin(t / 300);
    const wash = (set, col, edge) => {
      ctx.fillStyle = col; ctx.globalAlpha = pulse;
      for (const k of set) { const [x, y] = k.split(',').map(Number); ctx.fillRect(x * 16, y * 16 + 2, 16, 16); }
      ctx.globalAlpha = 0.9; ctx.fillStyle = edge;
      for (const k of set) {
        const [x, y] = k.split(',').map(Number), X = x * 16, Y = y * 16 + 2;
        if (!set.has(x + ',' + (y - 1))) ctx.fillRect(X, Y, 16, 1);
        if (!set.has(x + ',' + (y + 1))) ctx.fillRect(X, Y + 15, 16, 1);
        if (!set.has(x - 1 + ',' + y)) ctx.fillRect(X, Y, 1, 16);
        if (!set.has(x + 1 + ',' + y)) ctx.fillRect(X + 15, Y, 1, 16);
      }
      ctx.globalAlpha = 1;
    };
    wash(reach, HM.P.b, HM.P.U);
    wash(strike, HM.P.S, HM.P.F);
    // the path he would ride: round the well, toward the pier
    const path = [[5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [10, 4]];
    ctx.fillStyle = HM.P.w;
    for (let i = 0; i + 1 < path.length; i++) {
      const [ax, ay] = path[i], [bx, by] = path[i + 1];
      const x0 = Math.min(ax, bx) * 16 + 6, y0 = Math.min(ay, by) * 16 + 8, w = Math.abs(bx - ax) * 16 + 3, h = Math.abs(by - ay) * 16 + 3;
      ctx.fillStyle = HM.P.k; ctx.fillRect(x0 - 1, y0 - 1, w + 2, h + 2);
    }
    for (let i = 0; i + 1 < path.length; i++) {
      const [ax, ay] = path[i], [bx, by] = path[i + 1];
      const x0 = Math.min(ax, bx) * 16 + 6, y0 = Math.min(ay, by) * 16 + 8, w = Math.abs(bx - ax) * 16 + 3, h = Math.abs(by - ay) * 16 + 3;
      ctx.fillStyle = HM.P.w; ctx.fillRect(x0, y0, w, h);
    }
    HM.drawUnits(ctx, t);
    // the cursor: four ink corners round the destination tile, breathing
    const [cx, cy] = path[path.length - 1], b = Math.floor(t / 400) % 2;
    const cur = new Pix(320, 180);
    const X = cx * 16 - b, Y = cy * 16 + 2 - b, Z = 15 + 2 * b;
    for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const ox = X + sx * Z, oy = Y + sy * Z, hx = sx ? -1 : 1, hy = sy ? -1 : 1;
      for (let i = 0; i < 5; i++) { cur.set(ox + hx * i, oy, 'w'); cur.set(ox, oy + hy * i, 'w'); cur.set(ox + hx * i, oy - hy, 'K'); cur.set(ox - hx, oy + hy * i, 'K'); }
    }
    // the arrowhead at the end of the path
    cur.stamp(['..K..', '.KwK.', 'KwwwK', '.KwK.', '.KwK.'], cx * 16 + 6, cy * 16 + 4);
    HM.drawFront(ctx);
    // ---- the unit window: top right, away from him
    panel(cur, 204, 6, 110, 46, { seal: true });
    const port = portrait('garran');
    if (port) {
      cur.rect(209, 11, 34, 36, 'I'); cur.rect(209, 11, 34, 1, 'K'); cur.rect(209, 46, 34, 1, 'K'); cur.vline(209, 11, 46, 'K'); cur.vline(242, 11, 46, 'K');
      cur.stamp(crop(port, 16, 6, 32, 34), 210, 12);
    }
    HM.text(cur, 'Sir Garran Vale', 247, 11, 'k');
    HM.text(cur, 'the old Guard', 247, 21, 'x');
    HM.text(cur, 'hp', 247, 33, 'k'); HM.text(cur, '27', 297, 31, 'k');
    hpBar(cur, 258, 35, 27, 27, 36, 'T');
    // ---- terrain, small, bottom left
    panel(cur, 6, 146, 76, 28);
    HM.text(cur, 'the well square', 12, 151, 'k');
    HM.text(cur, 'def 0  avo 0', 12, 162, 'x');
    // ---- the action list, beside where he will stop
    const mx = 178, my = 50;
    panel(cur, mx, my, 54, 52);
    const items = ['ride on', 'attack', 'items', 'wait'];
    items.forEach((s, i) => HM.text(cur, s, mx + 16, my + 8 + i * 10, i === 0 ? 'k' : 'x'));
    cur.stamp(HAND, mx + 3 + (Math.floor(t / 300) % 2), my + 8);
    cur.hline(mx + 16, mx + 16 + HM.textWidth('ride on'), my + 16, 'R');
    cur.draw(ctx, 0, 0);
  }

  // ------------------------------------------------------------------- talk: a conversation, in the handheld manner
  // Lessons taken from the classic handheld tactics games' conversations:
  //  - the speakers stand at the bottom of the screen, large, facing each other; the right one is mirrored;
  //  - the words sit in a balloon whose tail points at whoever is speaking, with the name on a plate;
  //  - text types out at reading speed and the speaker's mouth moves only while it does; everyone blinks;
  //  - the map stays visible, darkened, so the talk happens in a place.
  const SCRIPT = [
    ['ysolde', 'left', "They've raised the harbour chain, Garran.", 'One ship still waits at the middle pier. One.'],
    ['garran', 'right', 'Then one is enough.', 'Is the child...?'],
    ['ysolde', 'left', 'Asleep. Half the city burning, and she sleeps.', "Five years old, with her father's nerve."],
    ['garran', 'right', 'There were two cradles in the nursery, Ysolde.', 'I found one of them empty.'],
  ];
  const NAMES = { ysolde: 'Dame Ysolde', garran: 'Sir Garran', rhosk: 'Captain Rhosk', wren: 'Wren', tamsin: 'Tamsin', ansel: 'Brother Ansel' };
  const COLS = { ysolde: 'T', garran: 'T', rhosk: 'R', wren: 'G', tamsin: 'L', ansel: 'G' };
  const CPS = 34; // characters per second
  function talk(ctx, t) {
    HM.drawField(ctx, t); HM.drawUnits(ctx, t); HM.drawFront(ctx);
    ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.45; ctx.fillRect(0, 0, 320, 180); ctx.globalAlpha = 1;
    // which line, and how much of it is out
    const durs = SCRIPT.map(([, , a, b]) => ((a.length + b.length) * 1000) / CPS + 1600);
    let tt = t % durs.reduce((s, d) => s + d, 0), li = 0;
    while (tt > durs[li]) { tt -= durs[li]; li++; }
    const [who, sideNow, l1, l2] = SCRIPT[li];
    const shown = Math.floor((tt * CPS) / 1000), typing = shown < l1.length + l2.length;
    const p = new Pix(320, 180);
    // the two speakers, standing at the bottom edge
    const draw = (k, side) => {
      const port = portrait(k); if (!port) return;
      const w = port[0].length, h = port.length, x = side === 'left' ? 18 : 320 - 18 - w, y = 180 - h;
      p.stamp(port, x, y, { flip: side === 'right' });
      const an = HM.portraitAnim && HM.portraitAnim[k];
      if (!an) return;
      const patch = (set, f) => {
        const g = set.frames[f]; if (!g) return;
        const px = side === 'right' ? x + w - set.x - g[0].length : x + set.x;
        p.stamp(g, px, y + set.y, { flip: side === 'right' });
      };
      // mouth: open and close on the syllables while this speaker's text is typing
      if (an.mouth && k === who && typing) patch(an.mouth, [0, 1, 2, 1][Math.floor(t / 90) % 4]);
      // blink: every few seconds, offset per character so they never blink together
      const bp = (t + (side === 'left' ? 0 : 1700)) % 3900;
      if (an.blink && bp < 150) patch(an.blink, bp < 50 || bp > 100 ? 0 : 1);
    };
    draw('ysolde', 'left'); draw('garran', 'right');
    // the balloon, top of the screen, its tail reaching down toward the speaker
    const bx = 8, by = 14, bw = 304, bh = 44;
    panel(p, bx, by, bw, bh);
    const tx = sideNow === 'left' ? 62 : 258;
    for (let j = 0; j < 9; j++) for (let i = -5 + Math.ceil(j / 2); i <= 5 - Math.ceil(j / 2); i++) {
      const edge = i === -5 + Math.ceil(j / 2) || i === 5 - Math.ceil(j / 2);
      p.set(tx + i + (sideNow === 'left' ? -j : j) * 0.6, by + bh - 1 + j, edge ? 'K' : 'V');
    }
    // the name plate on the balloon's edge, on the speaker's side, in their colour
    const name = NAMES[who], nw = HM.textWidth(name) + 10, nx = sideNow === 'left' ? bx + 10 : bx + bw - 10 - nw, ny = by - 4;
    for (let j = 0; j < 11; j++) for (let i = 0; i < nw; i++) { const cut = Math.min(i, nw - 1 - i) + Math.min(j, 10 - j); if (cut < 2) continue; p.set(nx + i, ny + j, i === 0 || i === nw - 1 || j === 0 || j === 10 || cut === 2 ? 'K' : COLS[who]); }
    p.hline(nx + 2, nx + nw - 3, ny + 1, HM.LIGHT[COLS[who]]); HM.text(p, name, nx + 5, ny + 2, 'w', HM.SHADE[HM.SHADE[COLS[who]]]);
    HM.text(p, l1.slice(0, shown), bx + 12, by + 13, 'k');
    HM.text(p, l2.slice(0, Math.max(0, shown - l1.length)), bx + 12, by + 27, 'k');
    if (!typing && Math.floor(t / 350) % 2) p.stamp(['KKKKK', '.KwK.', '..K..'], bx + bw - 14, by + bh - 9);
    p.draw(ctx, 0, 0);
  }

  // ------------------------------------------------------------------- the cast sheet
  const CAST = [
    ['garran', 'Sir Garran Vale', 'the fallen knight'], ['wren', 'Wren', 'the reluctant heir'], ['tamsin', 'Tamsin Hale', 'the wandering scholar'],
    ['ysolde', 'Dame Ysolde Marr', 'the old-world guardian'], ['rhosk', 'Captain Rhosk', 'the mercenary'], ['ansel', 'Brother Ansel', 'the forgotten pilgrim'],
  ];
  function cast(ctx, t) {
    const p = new Pix(320, 180, 'I');
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if ((y < 88 ? y : y - 88) > 80 && (x + y) % 2) p.set(x, y, 'k');
    CAST.forEach(([k, name, arch], i) => {
      const cx = (i % 3) * 107, cy = Math.floor(i / 3) * 90;
      const port = portrait(k);
      if (port) p.stamp(port, cx + 2, cy + 14);
      HM.text(p, name, cx + 4, cy + 3, 'w', 'K');
      HM.text(p, arch, cx + 4, cy + 80, 'm');
      const u = HM.units && HM.units[k];
      if (u) {
        const dx = (u[0][0].length - 24) / 2, dy = u[0].length - 24; // a bigger sprite grows up and out from the same feet
        p.stamp(u[Math.floor(t / 420) % 2], cx + 74 - dx, cy + 22 - dy);
        p.stamp(u[0], cx + 74 - dx, cy + 50 - dy, { map: Object.fromEntries(Object.keys(HM.P).map((c) => [c, 'K'])) });
      }
    });
    p.draw(ctx, 0, 0);
  }

  // ------------------------------------------------------------------- the manuscript kit (the interface's second pass,
  // director, Dec 16: "a medieval manuscript brought to life"). One treatment each, used on every screen:
  //   heading    rubric: dark clay ('s'), with a ruled tail
  //   selection  a bookmark: an ivory-white band with a clay ribbon at its left edge
  //   statistic  label in dusk ('I'), numeral in ink ('K'), a bar where the size of the number matters
  //   prose      ink ('k'); quotations in clay ('r')
  /** a heading in rubric; with w, a ruled tail out to x + w */
  HM.rubric = (p, s, x, y, w = 0) => {
    HM.text(p, s, x, y, 's');
    if (w) { const t = x + HM.textWidth(s) + 4; if (t + 2 < x + w) { p.set(t, y + 4, 'r'); p.hline(t + 2, x + w, y + 4, 'v'); } }
  };
  /** the selection: a bookmark across a row 11 high at (x, y) */
  HM.ribbon = (p, x, y, w) => {
    p.rect(x, y, w, 11, 'w'); p.hline(x, x + w - 1, y + 10, 'v');
    p.rect(x - 4, y - 1, 3, 13, 's'); p.vline(x - 4, y - 1, y + 11, 'r'); p.set(x - 3, y + 11, 'V');
  };
  /** a ruled divider with a small fleuron at its middle */
  HM.divider = (p, x0, x1, y) => { const m = (x0 + x1) >> 1; p.hline(x0, m - 4, y, 'v'); p.hline(m + 4, x1, y, 'v'); p.stamp(['.r.', 'rsr', '.r.'], m - 1, y - 1); };
  /** a scroll caret: more of the list above or below */
  HM.caret = (p, x, y, up) => p.stamp(up ? ['..s..', '.sss.', 'sssss'] : ['sssss', '.sss.', '..s..'], x, y);
  /** a stat's bar, 3 high: filled to v of max; gold when it stands at its limit (cap: false for a bar, like hp, whose
   *  full is not a limit reached) */
  HM.statBar = (p, x, y, w, v, max, c = 'T', cap = true) => {
    const full = cap && v >= max, k = full ? 'Y' : c, f = Math.max(0, Math.round((w * Math.min(v, max)) / Math.max(1, max)));
    p.rect(x, y, w, 3, 'v'); p.rect(x, y, f, 3, k); if (f) p.hline(x, x + f - 1, y, HM.LIGHT[k]);
  };
  // icons, 9x9: the armoury's (progress.js iconOf says which a thing takes)
  HM.ICON = {
    sword: ['.......KK', '......KwK', '.....KwvK', '....KwvK.', '.K.KwvK..', 'KyKKvK...', '.KyKK....', '.KKyK....', 'KrK.KK...'],
    lance: ['......KKK', '.....KwwK', '......KvK', '.....KrKK', '....KrK..', '...KrK...', '..KrK....', '.KrK.....', 'KKK......'],
    axe: ['..KKK....', '.KwvvK.KK', 'KwvvvKKrK', 'KwvvvKrK.', 'KvvvKrK..', '.KKKrK...', '...KrK...', '..KrK....', '..KK.....'],
    bow: ['..KK.....', '..KrKK...', '..K.RrK..', '..K..KrK.', '..w..KrK.', '..K..KrK.', '..K.RrK..', '..KrKK...', '..KK.....'],
    tome: ['.KKKKKKK.', 'KAaaaaaK.', 'KAaYYaaK.', 'KAaYYaaK.', 'KAaaaaaK.', 'KAaaaaaK.', 'KAKKKKKKK', 'KAwwwwwwK', '.KKKKKKK.'],
    staff: ['...KKK...', '..KFYFK..', '..KYFYK..', '...KKK...', '....KrK..', '....KrK..', '...KrK...', '...KrK...', '...KK....'],
    flask: ['...KKK...', '...KwK...', '...KxK...', '..KwVVK..', '.KwSRRSK.', '.KSRRRrK.', '.KSRRRrK.', '..KrrrK..', '...KKK...'],
    herb: ['....K....', '...KGK.K.', '.K.KGKKGK', 'KGKKGKGK.', '.KGKGGK..', '..KGGK...', '...KgK...', '...KgK...', '...KK....'],
    lamp: ['...KKK...', '..KFYFK..', '.KYFwFYK.', '.KYFFFYK.', '..KYEYK..', '..KKKKK..', '...KyK...', '..KyyyK..', '..KKKKK..'],
    shield: ['KKKKKKKK.', 'KVwVTTTK.', 'KVwVTTTK.', 'KVVVTTTK.', 'KTTTVVVK.', 'KTTTVVvK.', '.KTTVvK..', '..KTvK...', '...KK....'],
    horn: ['.........', 'KK.......', 'KYK......', 'KyYK...KK', '.KyYKKKYK', '..KyYYYyK', '...KKyyK.', '.....KK..', '.........'],
    relic: ['..KKKK...', '.KNNNNK..', 'KNUnnNNK.', 'KNnNNnNK.', 'KNnNNnNK.', 'KNNnnNNK.', '.KNNNnK..', '..KKKK...', '.........'],
    coin: ['..KKKK...', '.KYFFYK..', 'KYFyyFYK.', 'KYyFFyYK.', 'KYyFFyYK.', 'KYFyyFYK.', '.KYyyYK..', '..KKKK...', '.........'],
    // the journal's kinds of evidence
    document: ['.KKKKKK..', 'KwwwwwwK.', '.KVxxVK..', '.KVVVVK..', '.KVxxVK..', '.KVVVVK..', '.KVxVVK..', 'KwwwwwwK.', '.KKKKKK..'],
    inscription: ['..KKKK...', '.KvVVvK..', 'KvVxxVvK.', 'KvVVVVvK.', 'KvxxxVvK.', 'KvVVVVvK.', 'KvxxVVvK.', 'KvvvvvvK.', 'KKKKKKKK.'],
    artifact: ['....K....', '...KYK...', '..KK.KK..', '.KrRRrK..', 'KrRSRRrK.', 'KrRRRRrK.', 'KrRRRrrK.', '.KrrrrK..', '..KKKK...'],
    testimony: ['.KKKKKK..', 'KwwwwwwK.', 'KwiwiiwK.', 'KwwwwwwK.', 'KwiiwiwK.', '.KwwwwK..', '..KwKK...', '..KK.....', '.........'],
    thing: ['...KK....', '..KrrK...', '.KRRRrK..', 'KRSRRRrK.', 'KRRRRRrK.', 'KRRRRrrK.', '.KrrrrK..', '..KKKK...', '.........'],
  };
  for (const [k, g] of Object.entries(HM.ICON)) HM.check(`icon ${k}`, g);
  HM.icon = (p, name, x, y) => p.stamp(HM.ICON[name] || HM.ICON.thing, x, y);
  /** a miniature in an arched niche: mist sky (clay for the other side), a strip of ground, a gold rule inside an ink
   *  line; the unit's own map sprite doubled (once, if it is already wide), stood on the ground and kept inside the arch */
  const BIG = new Map(), firstInk = (g) => Math.max(0, g.findIndex((r) => /[^. ]/.test(r)));
  HM.niche = (p, x, y, w, h, sprite, { side = 'blue', key = '' } = {}) => { // sprite: sprites.js spriteOf's { frames, map }
    const frames = sprite && sprite.frames, map = sprite && sprite.map;
    const r = w >> 1, inside = (i, j) => i >= 0 && i < w && j >= 0 && j < h && (j >= r || (i + 0.5 - r) ** 2 + (r - j) ** 2 <= r * r);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      if (!inside(i, j)) continue;
      const edge = !inside(i - 1, j) || !inside(i + 1, j) || !inside(i, j - 1) || j === h - 1;
      const gold = !edge && (!inside(i - 2, j) || !inside(i + 2, j) || !inside(i, j - 2) || j === h - 2);
      const sky = side === 'blue' ? (j < h * 0.45 ? 'U' : 'T') : (j < h * 0.45 ? 'S' : 'R');
      p.set(x + i, y + j, edge ? 'K' : gold ? 'y' : j > h - 12 ? (j > h - 8 ? 'h' : 'g') : sky);
    }
    if (!frames || !frames.length) return;
    const f = frames[0], k = f[0].length > 30 || f.length > 30 ? 1 : 2, id = `${key || f.join('').length}:${k}`;
    if (!BIG.has(id)) BIG.set(id, f.flatMap((row) => Array(k).fill([...row].map((c) => ((map && map[c]) || c).repeat(k)).join(''))));
    // too tall to stand whole in the niche: a portrait instead, the head in the arch and the rest cut by the frame
    const g = BIG.get(id), gw = g[0].length, ox = x + ((w - gw) >> 1), oy = g.length > h - 8 ? y + 6 - firstInk(g) : y + h - 6 - g.length;
    const clear = (ii, jj) => inside(ii, jj) && inside(ii - 2, jj) && inside(ii + 2, jj) && inside(ii, jj - 2) && jj < h - 2; // within the gold rule
    g.forEach((row, j) => [...row].forEach((c, i) => { if (c !== '.' && c !== ' ' && clear(ox + i - x, oy + j - y)) p.set(ox + i, oy + j, c); }));
  };

  HM.ui = { select, talk, cast };
})();
