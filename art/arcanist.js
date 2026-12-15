// Arcanist: the director's animation sheet (Dec 15), the first idle frame (hooded, fur mantle, tome held at the
// chest). Converted with ingest.py at 18x28 to the scale reference (docs/DIRECTION.md). Hand edit: the face, which
// sampled as cream and gold (the skin and the mantle share a colour). Do not redraw it: replace it with the director's
// next version.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '.......BKKB.......',
    '......KbbbbK......',
    '......bbbLLbK.....',
    '.....KbbYYYbBK....',
    '.....KbQQKKKBK....',
    '....KBrQPPQKyBK...',
    '...KBBQPPPPPKBB...',
    '....KBBKPPPKQK....',
    '....KvKKKYKKQvK...',
    '...KvVVvQQYVVKKK..',
    '..KvVVVVyYYVKVBK..',
    '..RvvVVYKKKKqBBBK.',
    '..KKyyKBbYbKBRBK..',
    '...KYKBBbbbKBBBK..',
    '...RbBKKKRKKKyKK..',
    '...KBbVKYryKYyKK..',
    '..KKKKKKyKyBKKKK..',
    '..BBKBmVyByYBBKBw.',
    '.KBBBbPYyByybqKBK.',
    '.KBKBmPKybyYbbKBK.',
    '.BBKbmYKybRKLbbBB.',
    'KqQbmmYKRvvKYRRKBK',
    '.KKLLVYKmLvKYbbKrK',
    '..KryYyKKKKKYyyKK.',
    '...KKKKQQKqqKKK...',
    '....wKQQKKQQKK....',
    '....KqqQQKqqqK....',
    '....KKKKKKKKKK....'
  ];
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 22 ? g[j - 1] : r));
  const CLOTH = { guard: {}, pennant: { b: 'R', B: 'r' }, veyr: { b: 'A', B: 'Z' }, greywater: { b: 'L', B: 'l' }, militia: { b: 'G', B: 'g' } };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).arcanist = [g, settle(g)];
  }
})();
