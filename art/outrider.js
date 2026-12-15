// The Outrider (rules/engine.js, the Archer's mounted promotion), from the director's own art
// (experiments/art/provided/class-design-outrider-bow.png): a mounted archer, bow drawn. Sampled to 28x29 by
// experiments/art/tools/ingest.py, each of the art's colours given the palette letter of its role; nothing changed by
// hand. Do not redraw it: replace it with the director's next version. (The director's earlier lancer is kept in
// experiments/art/provided/lancer-final.txt for another class.)
// One figure for every faction, like the Bastion (art/bastion.js): the hood, scarf and caparison are the faction's
// colour; the horse, leather and gold are the same in every coat.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '..................K.........',
    '..................K.........',
    '...................R........',
    '....................R.......',
    '............KK.......R......',
    '........BB.Kbbb......KR.....',
    '.......BBBKBbbbK......R.....',
    '....BBBBV.KBBpKK......R.....',
    '....KBKKy..KRPPP......K.....',
    '.......RKKKKBpPK..WKKKy.....',
    '........KKVPBBKKsRRRKKK.....',
    '........KVVKKKKKKKK...KK.K..',
    '........KyKKBxIK.....KKsqK..',
    '.........KKqqRKK....sQQrqq..',
    '........BBKKKKRRP.KssRRrrRx.',
    '......KBBIKxVVKKKKKRRRRRRRR.',
    '......yKKKBxVvVVsRRRRRrKRrRR',
    '....KKBBBBBBKKVVKRRRRRKKKqrK',
    '...RsKBBbBBBBBKRKbbRRqK...K.',
    '..RQKBBBbbbbYYqKYbbbBK......',
    '..rQKRYYbYYYYKrYYYbYBK......',
    '.KqQKKYYYYYYRRKRRyYYRK......',
    '.QQs.KqrQKKsssQKRRRQK.......',
    'KQQK.qRRKKsKKKKKqRKKqR......',
    '....KRRKKQ......qRK.KRK.....',
    '....KRK.sr......KR...qK.....',
    '....Kq...r......KR..Kq......',
    '....KqK..Kq.....KR..KQ......',
    '....KKK...K.....KKK.........',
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
    (T[f] || (T[f] = {})).outrider = [g, settle(g)];
  }
})();
