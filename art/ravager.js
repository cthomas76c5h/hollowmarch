// The Ravager (rules/engine.js, the Reaver's promotion), from the director's own art
// (experiments/art/provided/class-design-ravager.png): sampled to 27x27 by experiments/art/tools/ingest.py, the
// sheet's Ravager-to-Bastion proportion, each of the art's colours given the palette letter of its role; by hand, only
// the cheek beside the eye. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the shoulder cloth is the faction's colour.
// Dec 15: resampled at 30x30 from the original sheet to the scale reference (docs/DIRECTION.md: head to sole = 28
// rows, the Warden's), was 27×27 (kept as experiments/art/provided/ravager-27x27-retired.txt). Hand edits now: none: this sample kept the eye and cheek.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '......................KK......',
    '.....................KPPK.....',
    '...........KKKK.....KmWWK..K..',
    '..........KmWWmK....KmWLLKKWK.',
    '.........KmWWWWmK..KmmmLLLLWWK',
    '.........KmmmmmmK..KKmmLmmLWWK',
    '........KmmmmWWWmK..KRILmmmWWK',
    '.....KKKKILLKKRKK...KyKKLLLWWK',
    '....KBbbbILmPKPKK..KRRKKKmWWK.',
    '...KbbbbbbBLmPppK..KRRK.KWWWK.',
    '..KKBBbbbbbBKVVLIK.KRK..WWWK..',
    '...KSSBbbbbbbBBIIpKKpK..WWK...',
    '..KKVVVBIbbBBbBvLpKRKK..KK....',
    '..KpVVVpRIbbIVVLLKKKK.........',
    '.KPPPPPyKlLVVVVLLKKPKK........',
    '.KPPPPKKIILLLkkLIKsPPK........',
    '.KPPPpKKkkIIVVVKIssPpK........',
    'KssssKKrppPyVyyKRKKppK........',
    'KrRRrKKkkRpKVVVKkKKKK.........',
    'KrRRrKllvxllIIIKllK...........',
    'KRRPKKxvvvvvKLLKvvvK..........',
    'KkRPKlvvvvvxILLKvvvKK.........',
    '.KKKKlvvvvvxKIIKlvvlK.........',
    '...KKkkIlvxKKKKllkklK.........',
    '...KRRRrsKK....KKkkkK.........',
    '...KrRssKK.....KrrrKK.........',
    '..KsrrsK.......KsrrKKKK.......',
    '.KrSpRsK......KsrrrSSrK.......',
    '.KRppprK......KssRpSSSK.......',
    '.KKKKKKK......KKKKKKKKK.......',
  ];
  // the breath: everything above the boots settles one pixel, the feet stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 23 ? g[j - 1] : r));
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
