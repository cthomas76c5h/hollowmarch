// The Paladin (rules/engine.js, the Rider's promotion), from the director's own art
// (experiments/art/provided/class-design-paladin.png): sampled to 28x29 by experiments/art/tools/ingest.py, each of
// the art's colours given the palette letter of its role; by hand, only the lance above the shield (narrower than a pixel
// here, so it sampled as a dark bar). Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the caparison, cloak and shield field are the
// faction's colour; the horse, steel and gold are the same in every coat. Named paladins keep their own (art/units.js).
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '.................KK.........',
    '.................WK.........',
    '.................WK.........',
    '.................WK.........',
    '............mmk..yK.........',
    '...........LmWWK.yK.........',
    '..........KLmmmLKyK.........',
    '..........KLLYKKKyK.........',
    '..........KKyYPPWWK.........',
    '.........WmWKKKKVKKK........',
    '.........LLmmmmKYYYyyWKKK...',
    '.......KKImmKVVYLbbByrskkK..',
    '.....KBBbByVLmmKbLYByPVVVm..',
    '....bbbbbKmVVVkYLYYByPmVyVK.',
    '...BbbBbBKImmVKYbbYByymmVVV.',
    '...yBBbbKLLmLKIKLLBBRLRmmVVK',
    '....KyBBKLmVVVIKybbyKRrKKlRK',
    '...WKKKyYImVVVLLyyyyVmKV.KK.',
    '..sRrKBBBBIKrKIyKyyVVmLK....',
    '.KRRrBbbbbBBrKKyKBKVYmLK....',
    '.RpRKBbYbbbKrRKYKbbbIIIK....',
    '.RpRKBbYbbbbKKKYKbbbbbBK....',
    '.KRrKbbYbbbbbbKYKbbbbbBK....',
    'KRrsKYYbbYYYbYKyKYYYYYBy....',
    'KrKKyYYYYYYYYyKyKYYYYYYy....',
    '....yYKKKKYYYKVKKKrKKsKK....',
    '....KrKWKsKKK....KRKKsK.....',
    '....KrRVKsK......KrKKsr.....',
    '.....KKWWKK......KKKWKK.....',
  ];
  // the breath: horse and rider settle one pixel, the hooves stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 24 ? g[j - 1] : r));
  const CLOTH = {
    guard: {},
    pennant: { b: 'R', B: 'r' },
    veyr: { b: 'A', B: 'Z' },
    greywater: { b: 'L', B: 'l' },
    militia: { b: 'G', B: 'g' },
  };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).paladin = [g, settle(g)];
  }
})();
