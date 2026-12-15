// The Marksman (rules/engine.js, the Archer's promotion), from the director's own art
// (experiments/art/provided/class-design-marksman.png): sampled to 28x30 by experiments/art/tools/ingest.py, the
// sheet's Marksman-to-Bastion proportion, each of the art's colours given the palette letter of its role; by hand, only
// the eye. Do not redraw it: replace it with the director's next version. Named marksmen keep their own (Maud, art/promoted.js).
// One figure for every faction, like the Bastion (art/bastion.js): the hood and cloak are the faction's colour.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '.......................V....',
    '......................KK....',
    '......................R.....',
    '......................Ks....',
    '............KKBK.......R....',
    '.......K...KBbbbK......Ky...',
    '......KsK..KBBbYLK......y...',
    '.....KKpK..BBYrKKK......RK..',
    '.....KRKKKKBBRppKK......RR..',
    '......sxKRKByPKPKK......Ry..',
    '.......KRRKIKPPPKK......Ry..',
    '.......KKIBIIKpKKKI.....Ry..',
    '........KyyBIIsIIBy.....Ry..',
    '......VKVVVsKsRskKvK....RK..',
    '.....kskvVKKrRsRRKxKKK.KRK..',
    '......KrssKIBlRLIKsrRRRKKK..',
    '......KrrKKIksKIIKKrrrsRyKkK',
    '......KrRKKRRRRyRKK..KKKK...',
    '.....KIKpRKKKRRrKKK...KRK...',
    '.....IBKyRKBBYKYBIK...RR....',
    '....BBBKKKBBBYlYbBKK..RR....',
    '...IBBBYKBBBbYlYbpIK.VRs....',
    '..KBBBYKIYBbYkllYYIK.RR.....',
    '.KIBBBYKKYYYYKKsYYKKKRk.....',
    'KyYBYYKKKKLIKKKKKLLKRk......',
    'KIYYYKKKKsssKKKKKssRk.......',
    '.KBbYKKKKrrKKKIKKsKK........',
    '..KKK..KKssK.KKKKsrK........',
    '.......KRRrK....KsrRR.......',
    '.......KKKK.....KKKKK.......',
  ];
  // the breath: everything above the boots settles one pixel, the feet stay planted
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
    (T[f] || (T[f] = {})).marksman = [g, settle(g)];
  }
})();
