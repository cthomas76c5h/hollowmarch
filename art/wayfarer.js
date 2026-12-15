// The Wayfarer (rules/engine.js, the Mender's mounted promotion: heals where the fighting is), from the director's own
// art (experiments/art/provided/class-design-wayfarer-mounted.png, chosen over the foot version): a hooded traveller on a
// pale horse, bedroll behind the saddle, the staff raised. Sampled to 28x28 by experiments/art/tools/ingest.py,
// each of the art's colours given the palette letter of its role; nothing changed by hand. Do not redraw it: replace it
// with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the hood and cloak are the faction's colour; the
// horse, leather and gold are the same in every coat.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '....................Kk......',
    '............bbb....KWy......',
    '...........KbbbbK..yWsK.....',
    '...........KbbYKK...yr......',
    '..........KBbYYKK..Ky.......',
    '..........KKIYPY...KK.......',
    '..........YYYkKK...yK.......',
    '.........KrvbyyyI..K........',
    '.........IIbbbYybKKK..KKKK..',
    '.....YYYyKybbYYKKpKKxxkpxx..',
    '....YyyYyIBbYYvyKYKKxRwyrxK.',
    '....yyyyrbbYYKbKKYkRwwwywwK.',
    '....yyrrYYYYByKKKKKwwwrywwK.',
    '.....KKKYYYIByIKKKrwwwrvyww.',
    '.....rBBbbbbYwwKKrwrwwKKryyw',
    '...KKbbbbbbYKvwKyywwrrWWKrRK',
    '..KxKbYBbYYKKrKyYyy.wKKKKKK.',
    '..xRKyyYYYyyKrKyKwrrrK......',
    '..xRKysYrryKKrKyKwwwKK......',
    '.KxrKKvvxKpvrrKKvwwVvK......',
    '.RRrKKwwwKKKKsrKvwwKK.......',
    'KrrrKvwwKRRK....KwKRK.......',
    '.KKkKwwKKRK.....KwKRK.......',
    '.K..KwwWKxK.....KwKx........',
    '....KwK.KxK.....KwKx........',
    '....KvK.KxK.....KwKxK.......',
    '....KrrKKsrK....KrKsK.......',
    '....KKKK.KK.....KKKKK.......',
  ];
  // the breath: horse and rider settle one pixel, the hooves stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 21 ? g[j - 1] : r));
  const CLOTH = {
    guard: {},
    pennant: { b: 'R', B: 'r' },
    veyr: { b: 'A', B: 'Z' },
    greywater: { b: 'L', B: 'l' },
    militia: { b: 'G', B: 'g' },
  };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).wayfarer = [g, settle(g)];
  }
})();
