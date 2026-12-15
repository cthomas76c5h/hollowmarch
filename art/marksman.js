// The Marksman (rules/engine.js, the Archer's promotion), from the director's own art
// (experiments/art/provided/class-design-marksman.png): sampled to 28x30 by experiments/art/tools/ingest.py, the
// sheet's Marksman-to-Bastion proportion, each of the art's colours given the palette letter of its role; by hand, only
// the eye. Do not redraw it: replace it with the director's next version. Named marksmen keep their own (Maud, art/promoted.js).
// One figure for every faction, like the Bastion (art/bastion.js): the hood and cloak are the faction's colour.
// Dec 15: resampled at 30x32 from the original sheet to the scale reference (docs/DIRECTION.md: head to sole = 28
// rows, the Warden's), was 28×30 (kept as experiments/art/provided/marksman-28x30-retired.txt). Hand edits now: the eye.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '........................K.....',
    '........................y.....',
    '.......................VR.....',
    '........................R.....',
    '.............KKKK.......KR....',
    '............KBbbbK......Vy....',
    '.......KK...KBbbbbK......Ry...',
    '......KrsK.VBBBYKKK......KR...',
    '......RKKR.KBBYRRKK......KR...',
    '......kxRKKKByRpPKK.......RK..',
    '.......vKrRKIyPKPPKK......Ry..',
    '........KRKKKKyPpKK.......Ry..',
    '........KKIBIIIKKKII......Rs..',
    '........KKYyBIIsIIByK....KRs..',
    '......VKvVVskKsRskKvK....RRK..',
    '......KkvVVKKrYsRRKxxKK..KRK..',
    '.......KsxKKIBlRLIKssRRRKKKK..',
    '.......rrrKKIksKIIKKKrrrRpyVkK',
    '......KKrRKKRKKRyKKK.KKKKyK...',
    '......KKrsRKKKyRyKKK....KK....',
    '.....KBBypRKIBRKRBBK...KRR....',
    '....KBBBKKKBBBYlYbBKK..KRK....',
    '...KBBBBKKBBBbYlYbbBK..RR.....',
    '..KIBBBYKIBBbYYlYYpIK.VRR.....',
    '..IBBBYKKRYYLYKKsYYYRKKR......',
    '.KIBBYYKKKKYYYKKKYYKKKRk......',
    'KyYYYYKKKKLLIKKKKKLLKRR.......',
    'KIBYYYKKKKssKKKKKKssKR........',
    '.KKBYKKKKKrrKKKIKKsKrK........',
    '...KK...VkssK.KK.KsRr.........',
    '........rRrr.....KsrRRK.......',
    '........KKKK.....KKKKKK.......',
  ];
  // the breath: everything above the boots settles one pixel, the feet stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 26 ? g[j - 1] : r));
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
