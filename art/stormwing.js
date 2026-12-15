// The Stormwing (rules/engine.js, the Fenwing's promotion), from the director's own art
// (experiments/art/provided/class-design-stormwing.png): a winged pale horse in flight, rider hooded, lance couched.
// Sampled to 36x27 by experiments/art/tools/ingest.py, each of the art's colours given the palette letter of its
// role, with four empty rows beneath so it hovers over its shadow like the Fenwing; nothing changed by hand. Do not
// redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the hood and mantle are the faction's colour; the
// mount, wings and gold are the same in every coat.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '..............K......K............KK',
    'Kwmmm.........K......mK.........mmm.',
    '.IKKmmK.......xx....LmK.......KmmK..',
    'mmmmmmmwK...w..xx..kLm.......KYmI...',
    '.KKmmmmVwwwKBKBwxKKLLm......KyyK....',
    '.LmmmmmwwVwwKKBkKBBKmm.....yyKK.....',
    '..KmmmmwwwwwwWWKBBYKKv...Kyy........',
    '.KxmmmmmVVVwww.KByKKKK..KyK.........',
    '...mmmmmvwwwwwKKKKppKKKyKKW.........',
    '....KmmmmvwwVwKvxKKKKKyKKKK.........',
    '.....LKmmmvvVwwKKrKKKKVVVvyK........',
    '....KIKmmmmvvvwKyKKKKvwwmVwK........',
    '........KmmxvvvKKKKKwwwwLyYV........',
    '........KKKIKKyyrwKywwwwxbYbK.......',
    '....KKBKBBBKyKKKKKKbYwwvKKKPVK......',
    '...KbBxxBBKKKKBKKKypbbvK..KyK.......',
    '..KyYxBKKKKbbbyKBywYYYBw............',
    '..KBxKvvKBBYbysKyvwwwwKV............',
    '.KbxKVvKKyvYyyvKKvvvwVwVK...........',
    '.vKvVVvKKyyyvrxxxxKKKKsK............',
    '.KvvvvK.KvvVVKKKKK...KvK............',
    '...K....vVwvrrK....KKvv.............',
    '.......KvKKKr......KKKK.............',
    '.......KvKx.........................',
    '......KVKxK.........................',
    '.....KvKKv..........................',
    '......K.K...........................',
    '....................................',
    '....................................',
    '....................................',
    '....................................',
  ];
  // the breath: the whole flier rises and falls one pixel (there is nothing planted to hold still)
  const settle = (g) => ['.'.repeat(g[0].length), ...g.slice(0, -1)];
  const CLOTH = {
    guard: {},
    pennant: { b: 'R', B: 'r' },
    veyr: { b: 'A', B: 'Z' },
    greywater: { b: 'L', B: 'l' },
    militia: { b: 'G', B: 'g' },
  };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).stormwing = [g, settle(g)];
  }
})();
