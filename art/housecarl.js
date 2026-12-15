// The Housecarl (rules/engine.js, the Reaver's other promotion), from the director's own art
// (experiments/art/provided/class-design-housecarl.png): sampled to 30x27 by experiments/art/tools/ingest.py, the
// sheet's Housecarl-to-Bastion proportion, each of the art's colours given the palette letter of its role; nothing
// changed by hand. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the coat and cloak are the faction's colour; the fur
// mantle, steel and gold are the same in every coat.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '.............KKKK.............',
    '............KLmmmK............',
    '............BLmmmm............',
    '...........KBLLmmLK...........',
    '..........wKLmmmmmmK..........',
    '......KKKKKKlppKpKK...........',
    '.....KKxVwwwKrpPppKRK.........',
    '.....KVVwwwVVklRRrKVVK..K.....',
    '...KxVwwwwwwwKllRRKVVK..vm....',
    '....KxVwwwwwwKBBKBKwVVmkLKK...',
    '...KxxVVVwwwVVBbbBKVVxrwlPRm..',
    '...KxxxVVVVVVKYYIYBKxxKmRRLmmm',
    '...wKKKvllKKBBbbRbBBKrKmKLLmmm',
    '...KBKrRRKKIBBbbkbBKKKKrKbLLmm',
    '..KBBKrRRrKKKKKspprKKrKKKLLLmm',
    '.KBBBKrrRrKrrRrRRRrKKrpm.LLLml',
    '.BbBIIKrRPpBBBBKRyBBKrRwwLLmm.',
    'KbBIIIIKppRbbbbYbYbbBK...Lmm..',
    'KBBIBBIKRRBbbbYVvYbbbBw..LL...',
    'KyKBBIKRBBbbbbYVVVYbbBK.......',
    '..KBBIKRRYYYYYYVVxYYYYKm......',
    '..rrrIIKlKYYYYKKKKYYLKK.......',
    '..KKKsKsrrLlKIIIKKlLLr........',
    '.....KKrrRrrKKKKKKrrrr........',
    '......KrrrsK.....KsrrRK.......',
    '......rrRrrK.....KsrrRrK......',
    '......KKKKKK.....KKKKKKK......',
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
    (T[f] || (T[f] = {})).housecarl = [g, settle(g)];
  }
})();
