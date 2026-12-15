// The Marcher (rules/engine.js, the Duelist's other promotion), from the director's own art
// (experiments/art/provided/class-design-marcher.png): sampled to 27x26 by experiments/art/tools/ingest.py, the sheet's
// Marcher-to-Bastion proportion, each of the art's colours given the palette letter of its role; only the eye row under
// the brim put back by hand. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the coat is the faction's colour.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '..............KKKK.........',
    '.............KLmmmm........',
    '.............lmmmmmK.......',
    '............KlLmmmmLK......',
    '...........KLmmKKKKKKK.....',
    '..........KKKKKppKKKK......',
    '...........KKkrpPPPK.......',
    '.........KKmmmmpppKK.......',
    '........KLmmmmmmmmmmmK.....',
    '........lLmmmmYYPPmrLK.....',
    '........KPmmPKIKIKKKKPK....',
    '......KKKLKKKIbYbbbKKK.....',
    '......rRpLlKIBbbbbbKbbs....',
    '.....KKRRrKkKBBbbbBKIIPR...',
    '.....KrrrKKKKrryYYYrKRRRK..',
    '....KKpKKKKKBBbbKKKIKrrRpK.',
    '....KKRKrrKKBbbbYBKYIKKPKpK',
    '.....KRRKWKBBbbYIBKYbBKKRK.',
    '....KmmKrWBBbbbYIIIYbbKK...',
    '...Kmm...KBbbbbYKKIKYbbK...',
    '...mms..KYBbbbbYKKKIYbbyK..',
    '..smm...KKKYYYYY..KsKYYKK..',
    '.KWm.....KrKKKKK...KKKrr...',
    '.mmK.....KrrrK......KrrrK..',
    'KmK.....KrRRrK......KrrRRrK',
    'Ks......KKKKKK......KKKKKKK',
  ];
  // the breath: everything above the boots settles one pixel, the feet stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 21 ? g[j - 1] : r));
  const CLOTH = {
    guard: {},
    pennant: { b: 'R', B: 'r' },
    veyr: { b: 'A', B: 'Z' },
    greywater: { b: 'L', B: 'l' },
    militia: { b: 'G', B: 'g' },
  };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).marcher = [g, settle(g)];
  }
})();
