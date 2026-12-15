// The Banneret (rules/engine.js, the Rider's other promotion: lance and bow, and allies beside her strike and dodge
// better), from the director's own art (experiments/art/provided/class-design-outrider.png, the lancer drawn first for the
// Outrider and given to the Banneret by the director): sampled to 27x30 by experiments/art/tools/ingest.py, each
// of the art's colours given the palette letter of its role; by hand, only the paper caught between the legs cleared.
// Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the scarf, cloak and caparison are the faction's
// colour; the horse, steel and gold are the same in every coat.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '........................K..',
    '.......................KK..',
    '......................Km...',
    '......................YK...',
    '.........IBBKImWK....KK....',
    '........BBBBBbmWWm..KK.....',
    '.....K.BBB...bmmmm..K......',
    '....KbbBB...KbmKKKKK.......',
    '.............KRPPKKK.......',
    '............KmlpPKK........',
    '...........lmmmLKK.....K...',
    '..........KKKKKmmK..KKKK...',
    '.........BBIKVILlKKQQrrQK..',
    '.....KBBBBBKsmVlKKQQRlrKPK.',
    '....KBBBBBKKKLVVKPrrrrrrRr.',
    '.....BBIKKImmmKKKrrRrqrrqrK',
    '...KKKBBBBBBlVVKRrRrqsKKQQK',
    '..KrKBBBBBBBKKKKlYrrqK..KK.',
    '.KRqKBBBbbbBKqKYbbYqK......',
    '.KrqKlLbbYbYKrKYbbbBIK.....',
    '.KqQKYYYYYYRKRKYYbbBBK.....',
    '.KqKKsYYYKqRrKKRRYYYRK.....',
    'KQQKKQqqQKKssqKqRRYqK......',
    'KKK.KrRRKKKKKKKqRKKKK......',
    '....qRRKKsK....KRKKQK......',
    '....qR.KsK.r...KR.KRK......',
    '....qR..Kq.....KR.KqK......',
    '....KR..KK....KQR.KQK......',
    '....KqK.KQK....Kq.KKK......',
    '.........KK....KK..KK......',
  ];
  // the breath: horse and rider settle one pixel, the hooves stay planted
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
    (T[f] || (T[f] = {})).banneret = [g, settle(g)];
  }
})();
