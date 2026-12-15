// The Mender (rules/engine.js, the healer: staves), from the director's own art
// (experiments/art/provided/class-design-wayfarer-foot.png, the foot traveller made the Mender so that it rides on as the
// Wayfarer, art/wayfarer.js): hooded, bedroll on the back, satchel and staff. Sampled to 27x27 by
// experiments/art/tools/ingest.py, each of the art's colours given the palette letter of its role; by hand, only the paper
// showing beside the staff and a boot cleared. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the hood, cloak and coat are the faction's colour.
// The Hollow Folk on the road west keep the old Mender's plain figure (sprites.js: troops.militia.folk).
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '.............bbbB..........',
    '.......bbbbBBbbbbB.........',
    '...I..bbbbBBbbbbbbK........',
    '...bbbbb...BbbbYKKK.....Ks.',
    '.....xWW..KBbbyyyKK....sWWy',
    '.....yYYYyyKBIyPPP.....yxbk',
    '....yyyYYykyYBIPPKK.....yk.',
    '....yRkyRkKKYyBKKBKV....K..',
    '....KRRyrvPPPyxBBPvkk..Ky..',
    '.....KKKypPPPPYYyPprK..KK..',
    '.yxBKKKKYYYYYYyysYyyK..KK..',
    'xyBbBbbbKBBKBxvYYBKBxVKKK..',
    '.yxYbbbbBbBKBxxyxBKBxxkyp..',
    '..yyxxxyBbKKsxYyBKKKBBKKK..',
    '..yyyYYKYYyyKyYyYRK....K...',
    '..xxIKKKyyyykxYKyKRk..yK...',
    '...IBBIkryyyxxYxyxrK..KR...',
    '....BBIKryyyxYyKYxRR..ky...',
    '....BBBKKKKKyYKyYxKK..yR...',
    '......BKxxxxYYKRyyxK..Kr...',
    '.......sKKkYYKKKyYy...KK...',
    '......ssKsssKKKKkrx...Ry...',
    '......KKKrrKKKKKsRK...RK...',
    '........srr.....sRK...y....',
    '........sRK.....KRK...y....',
    '.......KsRk.....KrRx.Ky....',
    '........KKKK....KKKK..K....',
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
    const t = T[f] || (T[f] = {});
    if (f === 'militia' && t.mender && !t.folk) t.folk = t.mender; // the villagers' plain figure, kept
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    t.mender = [g, settle(g)];
  }
})();
