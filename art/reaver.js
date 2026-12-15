// Reaver: the director's animation sheet (Dec 15), the first idle frame (hooded, fur mantle, axe low). Converted
// with ingest.py at 30x28 to the scale reference (docs/DIRECTION.md: head to sole = 28 rows, the Warden's).
// Hand edit: the ground shadow cleared from the soles' row. Do not redraw it: replace it with the director's next
// version.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '............KKKK..............',
    '...........KblbbK.............',
    '...........Kblllbb............',
    '..........KbbbllVVB...........',
    '........KKKBbbbVKKB...........',
    '.......KxKKbbbVKRKK...........',
    '......KKKbVKbKPPPK............',
    '....KKVVVKKVKKPPPK............',
    '....KVVVVVVBLKKvKBK...........',
    '...KVVVVKKKKKBbKBKVK..........',
    '...vVVKKKKVVVKBBKVVK..........',
    '..VVVVKBKVVVVKKKKVVK..........',
    '.xVVVKBBVVVVVKKKbKKK..........',
    'KVvvKbbBKVVKBbQQKKyK...KK.KK..',
    'KyKKKbbBKKKKBQBKKyVK...KLLmK..',
    'KK..KblKKKKKKKBKKRyyK..KlLKK..',
    '.....qRKKKKKKRRKKKRRVKKKLLKyK.',
    '....KvPKKKxKKKKKrKKKKRRKllLK..',
    '....KVKKQQBxvbbKRKKRyK.KllLK..',
    '...KvvKKQBlVBbbKBxKK...KlllLKw',
    '..lxxBKKxVLVKbbKBxxK...KllllwK',
    '..KxBBKRVVvKKbKKBxxK..KmlllwK.',
    '.KbKBKRRVVyKBKBKQKqKw.KmmmLK..',
    '.KbKKKqRrrKBBBBKqrrK...KKKB...',
    '..K.KQqqqKBBBBKKKQrK..........',
    '..K.KqKQKKK.KK..KQqKK.........',
    '...KqqvrKK......KQrRRK........',
    '...KKKKqK.......KKKqKKK.......'
  ];
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 22 ? g[j - 1] : r));
  const CLOTH = { guard: {}, pennant: { b: 'R', B: 'r' }, veyr: { b: 'A', B: 'Z' }, greywater: { b: 'L', B: 'l' }, militia: { b: 'G', B: 'g' } };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).reaver = [g, settle(g)];
  }
})();
