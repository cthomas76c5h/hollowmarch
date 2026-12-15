// Rider: the director's animation sheet (Dec 15), the first idle frame (hooded rider, scarf, spear upright, cross
// shield on the horse's flank). Converted with ingest.py at 33x30: the rider's head at the infantry scale reference
// (docs/DIRECTION.md), the horse taking the room it needs. Hand edit: the ground shadow cleared from the hooves' row.
// Do not redraw it: replace it with the director's next version.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '..........................K......',
    '...............KKK.......KK......',
    '..............KbbbbK.....wK......',
    '..............bbbbbY....KwK......',
    '...........KbKbbbRKK....KLK......',
    '..........bbbBbbRKPK...KLK.......',
    '......bbbbbK.KKBPPPK...KRK.......',
    '.....KBbbb..KKKBKPKK...KKK.......',
    '............KRyKKKKL...RK........',
    '...........KRvVYYKKVK.KR..KKKKK..',
    '...........RRvYYKVVKKRKKKrKyqqK..',
    '..........KRRRKrKRiKKKKKqKKVVRK..',
    '.......KKrRRRyKQVKKKKKKqQRBVKVV..',
    '....KKvyyvvvVVVKVwLKYPKRvymVyvVi.',
    '....KKKRKKVVVVVQKViKYYKyvyQyVlmK.',
    '...KRqKKbKVVVVqLKKKKKKRvvRRKRlRvK',
    '..qyRQKRbbKKKKKKRRVKKKRvyRrKKKRRK',
    '.KrRqKKbbYbbbyKKKRRKRbbbYRK...KK.',
    '.KRRRKRbbYbbbYKKiiKKKbbbbbBK.....',
    '.KRRK.RYbbbbbKiKiRKKKKYbbbYK.....',
    'KqrRK.RRRbbbYKRKrKiKKRRYYbK......',
    'KKqqK.KKKbYYKRRKqVKRRvvRKKK......',
    '.KqQK.KrrvYKKKRKiLKRRvvKrKK......',
    '.KQK..RRRKKKK..KKKKKRvRKK........',
    '..K..KRRKKQQK.....KKRvRKR........',
    '......RRwKqK......KiKRKqK........',
    '......RywKrK......liKRKRK........',
    '......RRKKrK......KLKRKqK........',
    '......KrKKKqK.....KiKryKRK.......',
    '......KKKKKK........KKKKKK.......'
  ];
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 23 ? g[j - 1] : r));
  const CLOTH = { guard: {}, pennant: { b: 'R', B: 'r' }, veyr: { b: 'A', B: 'Z' }, greywater: { b: 'L', B: 'l' }, militia: { b: 'G', B: 'g' } };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).rider = [g, settle(g)];
  }
})();
