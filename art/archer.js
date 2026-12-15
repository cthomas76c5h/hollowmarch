// Archer: the director's animation sheet (Dec 15), the first idle frame (hooded, quiver on the back; the bow shows
// only in the sheet's shooting frames). Converted with ingest.py at 18x28 to the scale reference (docs/DIRECTION.md).
// Hand edits: three stray white pixels. Do not redraw it: replace it with the director's next version.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '........KKKK......',
    '.......KbbbbB.....',
    '......KbbbbbbB....',
    '......bbbYYbbK....',
    '......bbKKKKyb....',
    '...K.wBKKyyyKB....',
    '.KQVKKBKRPPKKBK...',
    'KVVrVKBKPPPPKKK...',
    '.KVqKKBKYPPYKKK...',
    '.wKKyyKKKKKKKKy...',
    '...KyVVVKKKKVVyK..',
    '...KyVVVYKKVVVVy..',
    '...KyyyKKKBBKyyR..',
    '...KKBKBbbbbBKBK..',
    '...KbBKBbbBBBKBK..',
    '...KyyKQyRryQKyRK.',
    '...LmRKyyKKKyKRRK.',
    '..KKmKyRmBBYrKKyK.',
    '..KYYKQLYBBYlqKyK.',
    '..KKYKLmYKBYmrKyK.',
    '..lKKKymYKKyyRKKq.',
    '..rKKKBlBKKBBKKKq.',
    '..KRKKKBBKKBBKKKK.',
    '...K.KRyrKKRyK....',
    '.....Kryr.KryK....',
    '.....KqrQKKqyK....',
    '.....KyyrKKqyRK...',
    '.....KKKK.KKKKK...'
  ];
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 22 ? g[j - 1] : r));
  const CLOTH = { guard: {}, pennant: { b: 'R', B: 'r' }, veyr: { b: 'A', B: 'Z' }, greywater: { b: 'L', B: 'l' }, militia: { b: 'G', B: 'g' } };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).archer = [g, settle(g)];
  }
})();
