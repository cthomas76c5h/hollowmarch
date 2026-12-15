// The Magister (rules/engine.js, the Arcanist's promotion), from the director's own art
// (experiments/art/provided/class-design-magister.png): hooded, mantled, with the astrolabe staff. Sampled to
// 27x30 by experiments/art/tools/ingest.py, each of the art's colours given the palette letter of its role; by
// hand, only three pixels of the face. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the hood and cloak are the faction's colour; the
// cream robe and gold are the same in every coat.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '......................k....',
    '.....................YYY...',
    '...................rysKky..',
    '...................y.wb..y.',
    '...........bbbB...KyKbwb.Y.',
    '..........BbbbbB..kyKBbb.yK',
    '..........BbbYYYK..yVBKwyy.',
    '.........KBbYykKK..yykysy..',
    '.........BBYyKpKK....yyyw..',
    '........KBByPPPKKr...yy....',
    '........KBKKpPPKKw...yy....',
    '........KKBBKKKKK....yK....',
    '.......vwwwIBIIIVx...yK....',
    '......vVYwPPYYYYYYy..yw....',
    '.....ypYYYYYYyyYYYYyKKK....',
    '.....KKYYYKBBYBBKKKBkyK....',
    '......IBBKKBBBBBKKKBKk.....',
    '.....KBBBKyYYYYYKKK..y.....',
    '.....BBBYYrrYYYyKKK..y.....',
    '....BBBYYkvVYKYVxKBK.y.....',
    '....BBBYyvVwYBYYxKBB.y.....',
    '...BBbbKxvwYYbYYVKIBKy.....',
    '..KBbbYKxVwYYbyYVxKBBy.....',
    '.KBbbYKxVwwYYbYYVVKBBy.....',
    '.KbbbYKxVwYIYbYKYVxKKK.....',
    'KxbYYKxVVwYBYxYIYVxKKKK....',
    'KYYYYKxYVYYBYxYBYYYKKxI....',
    '.IBYKKxYYYKBYxYIKYYKKKI....',
    '..IBKKKKKKKIKKKKKKKKKK.....',
    '......KKKKK....KkKKKK......',
  ];
  // the breath: everything above the hem settles one pixel, the feet stay planted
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
    (T[f] || (T[f] = {})).magister = [g, settle(g)];
  }
})();
