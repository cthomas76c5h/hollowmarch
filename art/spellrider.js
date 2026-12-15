// The Spellrider (rules/engine.js, the Arcanist's mounted promotion), from the director's own art
// (experiments/art/provided/class-design-spellrider.png): hooded, cloak streaming, the astrolabe staff raised. Sampled to
// 28x29 by experiments/art/tools/ingest.py, each of the art's colours given the palette letter of its role; by
// hand, only the staff's shaft (narrower than a pixel, so it sampled as outline). Do not redraw it: replace it with the
// director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the hood, cloak and caparison are the faction's
// colour; the horse, cream and gold are the same in every coat.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '....................KQKR....',
    '....................rBbwK...',
    '....................KBbBK...',
    '....................qQwwK...',
    '.............BBbb....KKK....',
    '.............BBbKK...yK.....',
    '..........BBBBBRKK...y......',
    '......K.BBBIIBrypK..Ky......',
    '......BBBB.KIIIypK..yK......',
    '............xIIIK..yK.......',
    '...........KVVKKYxKKy.......',
    '...........IIBkYVvKKK...K...',
    '..........BBBQVVvK.KKKKqK...',
    '.........BBBRvVVK..KKQxxrK..',
    '......KBBBBKKRVVVKKKsRxRRy..',
    'KRBBBBBBBRKKVVKKKKKsRyRRRvv.',
    '.xRxxByKBBBrvPVVKKRRyRQRRxRK',
    '...kKKKBBYyyvRxVVKRRRRQKKKRK',
    '...KrqKBYYYYvKKRKbbYRrK...k.',
    '...RqKkxYvyxYkKRKbbbbRK.....',
    '..KqqKYbYbYYRYKKRYvbbBK.....',
    '..KqQKYYYYYRYYsKRYYYbRk.....',
    '.KqqK.KqYYQQYYYRRRYYYR......',
    '......RRRKKKKKqqKRYRYR......',
    '.....KRyRKQ......ryKKrR.....',
    '.....KyKKr.......Kyy.wR.....',
    '.....KRwKr........y..rK.....',
    '.....KRKKrK......KyKKK......',
    '......KKKKK.......KKK.......',
  ];
  // the breath: horse and rider settle one pixel, the hooves stay planted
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
    (T[f] || (T[f] = {})).spellrider = [g, settle(g)];
  }
})();
