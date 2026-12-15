// The Hierarch (rules/engine.js, the Mender's promotion), from the director's own art
// (experiments/art/provided/class-design-hierarch.png): the tall mitre, the layered vestments and stole, the sunburst
// staff. Sampled to 28x31 by experiments/art/tools/ingest.py, each of the art's colours given the palette letter
// of its role; nothing changed by hand. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the cloak is the faction's colour; the cream
// vestments, the lilac stole and the gold are the same in every coat.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '......................K.....',
    '......................s.....',
    '............KY.......KyK....',
    '............yLy....yyYyyyy..',
    '...........KLYp....yyvK.yy..',
    '.........yyyLYYK..KyKL.vKyy.',
    '.........yKxLLLL..yyKLLLKy..',
    '.........KKBLPPx...yyKKwys..',
    '..........KIYPKY...KyKyyy...',
    '...........yPyyKK....KY.....',
    '..........KvyPPKK....yy.....',
    '.........KxIyPPPK....yy.....',
    '.........KvxKKKKvK...Ky.....',
    '........xvvxxxKsKv...KK.....',
    '........vVwPPyyYwVk..K......',
    '.......vpYYPYyyYYYpKKKK.....',
    '.....KvvpYYKBByBKKKvryp.....',
    '......KKKIKKBBBIKKIBKKK.....',
    '......KIBBKyYLYIKKKK.y......',
    '.....KBBBYKvyLLLKKY..y......',
    '.....IBBYyKvVLLLvKxI.y......',
    '....BBBBKKvVYLLYVvKB.K......',
    '...KBBBYKxVVYLLYVvKBBy......',
    '...BBBvyKvVwYLYYYVKvKy......',
    '..KBBBpyxVVYYLYYYVvKKy......',
    '.KyBBppKvVVYILpLYwvKKyK.....',
    'KByBYYyxvVVYYLpvYPvKKyB.....',
    'KyBBxYKvYPYBYvYYKYPvKyyK....',
    '.BxYYKKyYYYBYLvYKYYyKyB.....',
    '..IBxKKKKyKKYYYYKKKKKK......',
    '.......KKKrK...KKKKKKK......',
  ];
  // the breath: everything above the hem settles one pixel, the feet stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 28 ? g[j - 1] : r));
  const CLOTH = {
    guard: {},
    pennant: { b: 'R', B: 'r' },
    veyr: { b: 'A', B: 'Z' },
    greywater: { b: 'L', B: 'l' },
    militia: { b: 'G', B: 'g' },
  };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).hierarch = [g, settle(g)];
  }
})();
