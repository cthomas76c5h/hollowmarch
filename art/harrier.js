// The Harrier (rules/engine.js, the Fenwing's support promotion: staves and the lance it kept), from the director's own
// art (experiments/art/provided/class-design-heron-mage.png): a hooded rider on a great fen-heron, the sunburst staff
// raised. Sampled to 30x30 by experiments/art/tools/ingest.py, each of the art's colours given the palette letter of
// its role; nothing changed by hand. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the hood, scarf and mantle are the faction's colour;
// the heron, cream and gold are the same in every coat.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '..................K..w........',
    '.................Ksss.........',
    '................KKmWyW........',
    '............KWK.KKbbKK........',
    '...........BBBBKWsKyK.........',
    '.......BBBBKBBYKK.KK..........',
    '......KBBKKBByyK..KW..........',
    '....KIKKB.KBBPPK.KKW..KK......',
    '...BBWBBWWKkKKPK..K.KKBbbK....',
    '...IBKB...vVVKKKKKK..mmKKyYK..',
    '.........KvVKyKKxKKWmmmmmyyyKK',
    'KI.......KKKIbbkWKWWmmLK.....K',
    'KKbk......BKKKyKWKWmwmm.......',
    '.BBByK...KKBvwyKKKmwwwm.......',
    '.KbBbppyyvvKKKyvwvmwwwm.......',
    '..KBbyyppvpxKKKKrKKwwwmK......',
    '...KKbLyxyKKBxxyvKmmwmm.......',
    '....KIBKKBBBxyypwKmmmmK.......',
    '......KBBBbvyyVVwxmLLLK.......',
    '.....IBBYbYyVVVwKbybIK........',
    '....kIpppYyPVVwKKbyKKK........',
    '..KBIbbbYYVVwwKyKxKK..........',
    '.KBBbyyysyVwmKIIKyK...........',
    'KBBbKxVvVVVKKKKKKK............',
    'mwwKmVVmmbbKKKKK..............',
    '..bmwVBbbBKKKKK...............',
    '.IImmmBBI.KKKK................',
    '..BbbBB...K..KK...............',
    '.KBBK........KrK..............',
    '.KK..........KKKK.............',
  ];
  // the breath: bird and rider settle one pixel, the heron's feet stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 25 ? g[j - 1] : r));
  const CLOTH = {
    guard: {},
    pennant: { b: 'R', B: 'r' },
    veyr: { b: 'A', B: 'Z' },
    greywater: { b: 'L', B: 'l' },
    militia: { b: 'G', B: 'g' },
  };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).harrier = [g, settle(g)];
  }
})();
