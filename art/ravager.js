// The Ravager (rules/engine.js, the Reaver's promotion), from the director's own art
// (experiments/art/provided/class-design-ravager.png): sampled to 27x27 by experiments/art/tools/ingest.py, the
// sheet's Ravager-to-Bastion proportion, each of the art's colours given the palette letter of its role; by hand, only
// the cheek beside the eye. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the shoulder cloth is the faction's colour.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '....................KK.....',
    '...................KPK.....',
    '.........KKKKK....KmWLK.KK.',
    '........KmWWWmK...mWmLLKKWK',
    '........KmmWWmm..KmmmLLLWWK',
    '.......KmmmmWWmK.KKILmmmWWK',
    '.....KKKLLmKWWKK..KyKLLLWWK',
    '....KBbbILmPKKp...RRKKmmWK.',
    '...KbbbbbBmmPpK..KRK.KmWWK.',
    '..KBBbbbbbBIVkIK.KRK.KWWK..',
    '...KVvBbbbBBBBIpKKpK.KWK...',
    '..KVVVVIBbbBIVLpKRK..KK....',
    '.KKppppRIIIVVVLKKKK........',
    '.KPPPPKIlLLVLLLKPPpK.......',
    '.KPPPKKIILLkkkIKsPpK.......',
    'KKsPPKKkpPKVyVKKKppK.......',
    'KrRRKKKkRpKVVVKKKKK........',
    'KRRrrKlvxllIIIKlKK.........',
    'KRRPKKvvvvKLLLKvvK.........',
    'KKKPKlvvvvxILIKvvvK........',
    '.KKKkkvvvxKKKKlvvlK........',
    '..KKRpIKlK..KKlkkkK........',
    '..KrRRrsK....KKRpRK........',
    '..KrrssK.....KsrrKK........',
    '.KSppsK......KsrrSSKK......',
    '.KRpppK......KsRpSSSK......',
    '.KKKKKK......KKKKKKKK......',
  ];
  // the breath: everything above the boots settles one pixel, the feet stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 20 ? g[j - 1] : r));
  const CLOTH = {
    guard: {},
    pennant: { b: 'R', B: 'r' },
    veyr: { b: 'A', B: 'Z' },
    greywater: { b: 'L', B: 'l' },
    militia: { b: 'G', B: 'g' },
  };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).ravager = [g, settle(g)];
  }
})();
