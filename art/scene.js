// Saltmere at dusk, alive: the painted field (saltmere.js) with its flames, its smoke and the wisteria bough in front.
// HM.drawField(ctx, t, y0) paints the ground and the fire; HM.drawFront(ctx, y0) paints what hangs in front of the units.
(function () {
  const HM = window.HM;
  const S = HM.saltmere;
  const base = S.paint();
  const baseCv = document.createElement('canvas'); baseCv.width = S.W; baseCv.height = S.H;
  base.draw(baseCv.getContext('2d'));

  // ------------------------------------------------------------ flames and smoke: a few authored frames each
  // flames: tongues that lean with the breeze, three frames, drawn tall enough to be the focal point
  const TONGUE = [
    ['....F.....', '....FF....', '...FEF....', '...FEF..F.', '..FEEF..F.', '..FEEFF.EF', '.FEDEEF.EF', '.EEDDEFFEE', 'FEDDDEEFED', 'EDDsDDEEDD', 'EDssDDDDDs', '.DssssDDs.', '..s..s..s.'],
    ['.....F....', '....FF....', '....FEF...', '..F.FEF...', '..FFEEF...', '.FEEEEF.F.', '.FEDEEFFEF', 'FEEDDEEFEE', 'FEDDDEEDED', 'EDDsDDEDDD', 'EDssDDDDDs', '.DssssDDs.', '..s..s..s.'],
    ['...F......', '...FF.....', '..FEF.....', '..FEF..F..', '.FEEF..FF.', '.FEEFF.EF.', 'FEDEEF.EEF', 'EEDDEFFEDE', 'EDDDEEFEDD', 'EDDsDDEEDD', 'EDssDDDDDs', '.DssssDDs.', '..s..s..s.'],
  ];
  const flames = [[66, -4], [76, 0], [132, -6], [144, -2], [170, -2], [182, 2], [116, -4]];
  // smoke: three plumes carried out over the water by the land breeze, lit from beneath by the fire
  function smoke(c, t) {
    const p = new HM.Pix(S.W, 40);
    for (const [fx, fy, n] of [[70, 8, 18], [140, 6, 16], [178, 10, 14]]) {
      for (let k = n; k >= 0; k--) {
        const drift = (t / 60) % 9;
        const cx = fx + k * 9 + drift, cy = fy - 2 - k * 1.6 + Math.sin(t / 500 + k * 0.9) * 1.2, r = 3.5 + k * 0.75;
        const under = k < 4 ? 'R' : 'l';
        p.ellipse(Math.round(cx + 1), Math.round(cy + 2), Math.round(r + 1), Math.round(r * 0.7 + 1), under);
        p.ellipse(Math.round(cx), Math.round(cy), Math.round(r), Math.round(r * 0.7), k < 3 ? 'l' : 'L');
        p.ellipse(Math.round(cx - r * 0.35), Math.round(cy - r * 0.3), Math.max(1, Math.round(r * 0.45)), Math.max(1, Math.round(r * 0.25)), k < 3 ? 'L' : 'm');
      }
    }
    p.draw(c, 0, 0);
  }
  // foreground: a wisteria bough across the top-left corner, in front of everything, in shadow
  const front = new HM.Pix(S.W, 60);
  (() => {
    const f = front;
    f.line(0, 3, 30, 6, 'K'); f.line(0, 4, 30, 7, 'K'); f.line(0, 5, 22, 8, 'k'); f.line(30, 6, 52, 2, 'K'); f.line(30, 7, 52, 3, 'k');
    f.line(18, 6, 26, 18, 'K'); f.line(40, 4, 46, 12, 'K');
    for (const [x, y, r] of [[4, 2, 6], [16, 4, 5], [30, 3, 6], [44, 1, 5], [54, 2, 4]]) { f.ellipse(x, y, r + 2, r, 'u'); f.ellipse(x - 1, y - 1, r, r - 2, 'h'); }
    const rac = [[3, 6, 22], [8, 8, 30], [13, 7, 18], [19, 9, 26], [24, 10, 34], [29, 8, 20], [34, 7, 24], [40, 6, 16], [45, 8, 22], [50, 5, 12], [26, 18, 10]];
    for (const [x, y, n] of rac) for (let k = 0; k < n; k++) {
      const w = k < n * 0.35 ? 3 : k < n * 0.7 ? 2 : 1, c = k < n * 0.3 ? 'a' : k < n * 0.75 ? 'A' : 'Z';
      f.hline(x - (w >> 1), x + w - 1 - (w >> 1), y + k, c);
      if (k % 5 === 2 && k < n * 0.6) f.set(x - 1, y + k, 'a');
    }
  })();
  HM.drawFront = (c, y0 = 2) => front.draw(c, 0, y0 - 2);

  function drawField(c, t, y0 = 2) {
    c.fillStyle = HM.P.K; c.fillRect(0, 0, 320, 180);
    c.drawImage(baseCv, 0, y0);
    const k = Math.floor(Math.max(0, t) / 120); // the first frame's clock can sit a hair below zero
    flames.forEach(([x, y], i) => HM.blit(c, TONGUE[(k + i) % 3], x, y + y0));
    // the stern lantern breathes
    if (k % 7 === 0) { c.fillStyle = HM.P.E; c.fillRect(312, 98 + y0, 3, 5); }
    smoke(c, t);
  }
  HM.drawField = drawField;
})();
