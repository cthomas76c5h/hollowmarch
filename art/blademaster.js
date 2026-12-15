// The Blademaster (rules/engine.js, the Duelist's promotion), from the director's own art
// (experiments/art/provided/class-design-blademaster.png): sampled to 27x29 by experiments/art/tools/ingest.py, the size
// that keeps the sheet's Blademaster-to-Bastion proportion, each of the art's colours given the palette letter of its
// role; only the lit cheek put back by hand. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the headscarf and tunic are the faction's colour.
// Dec 15: resampled at 26x28 from the original sheet to the scale reference (docs/DIRECTION.md: head to sole = 28
// rows, the Warden's), was 27×29 (kept as experiments/art/provided/blademaster-27x29-retired.txt). Hand edits now: the lit cheek (sampled cream) and the eye.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '.........KKKKK...........K',
    '........BBbbbbK.........WK',
    '.......BBBbbbbBK.......KWK',
    '....KKKBBBbbbbBK.......Wm.',
    '.KKKKBKBBBKKKKK.......KWK.',
    '.K.BBKKBBpPPKPK.......WK..',
    '...KK..KBIpPPPK......KWK..',
    '......KKKIpPPPK.....KWK...',
    '.....KmWWWKKKKK.....KWK...',
    '.....lLmWWKBPKmK...KWK....',
    '.....KLLLmKYbYKbK..KWK....',
    '.....KKKLKbbYbbK.KKWK.....',
    '....KVVvKBbblbKK.KYYK.....',
    '...KRVvKKBBBBBKvsKKYY.....',
    '...rRrKKKRpYYYKssKRKK.....',
    '..KPrKKKIKKKYKKKKKrK......',
    '..KPPKKBbbbYBVxKKKK.......',
    '..KRKKBbbbbYKVVvK.........',
    '....KBYbbbYBKVVVKK........',
    '....KKKYbbYBKvVVVK........',
    '....KVVKYYBKKxVVVVK.......',
    '...KVVVvKKKK.KvVVVK.......',
    '..KKVVVxK.....KvVvK.......',
    '.KrrKKKK.......KKKK.......',
    '.KrRRKK.......KsrRK.......',
    '.KsssK.........KrrrKK.....',
    'KrRRsK.........KsrRRrK....',
    'KKKKKK.........KKKKKKK....',
  ];
  // the breath: everything above the boots settles one pixel, the feet stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 22 ? g[j - 1] : r));
  const CLOTH = {
    guard: {},
    pennant: { b: 'R', B: 'r' },
    veyr: { b: 'A', B: 'Z' },
    greywater: { b: 'L', B: 'l' },
    militia: { b: 'G', B: 'g' },
  };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).blademaster = [g, settle(g)];
  }
})();
