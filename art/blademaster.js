// The Blademaster (rules/engine.js, the Duelist's promotion), from the director's own art
// (experiments/art/provided/class-design-blademaster.png): sampled to 27x29 by experiments/art/tools/ingest.py, the size
// that keeps the sheet's Blademaster-to-Bastion proportion, each of the art's colours given the palette letter of its
// role; only the lit cheek put back by hand. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the headscarf and tunic are the faction's colour.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '.........KKKKK............K',
    '........KBBbbbK..........WK',
    '.......KBBBbbbBK........KWK',
    '.....KKBBBbbbbbBK.......Wm.',
    '.KKKKBBKBBBKKKKK.......KWK.',
    '.KBBBBKKBpqPKPKK......KWL..',
    '...KBK.KBBpPPPPK......WWK..',
    '.......KKKppPPpK.....KWK...',
    '......KmWWKIPpK......KWK...',
    '.....KLmWWKBKKLmK...KWK....',
    '.....KLLLmKYbYKLK...WWK....',
    '.....KKLLLbbYYbKK..KWK.....',
    '....KVVvKKbbbbbKK.YYKK.....',
    '...KvVVKKBBBBBBKvKKYYK.....',
    '...KRrvKKrRrYYRKssKRKK.....',
    '...KrrKKKKKKYYKKssKRK......',
    '..KPPKKKBbbBKKlKKKKKK......',
    '..KPPKKBbbbbbVVKKKK........',
    '...KKKBbbbbYbVVVv..........',
    '....KKYbbbYbBvVVVK.........',
    '....KvKYYbYBKxVVVVK........',
    '....KVVKKYYBKKRVVVKK.......',
    '...KVVVVKKKK..KvVVVK.......',
    '..KKVVVxK......KVVK........',
    '.KrrRKKK.......KKKKK.......',
    '.KrrRsK........KrRRK.......',
    'KssssK..........srrKKK.....',
    'KrRRsK..........ssrRRrK....',
    'KKKKKK..........KKKKKK.....',
  ];
  // the breath: everything above the boots settles one pixel, the feet stay planted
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
    (T[f] || (T[f] = {})).blademaster = [g, settle(g)];
  }
})();
