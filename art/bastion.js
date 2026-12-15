// The Bastion (rules/engine.js, the Warden's promotion), from the director's own art (docs: experiments/art/provided/,
// class-design-sheet-1.png): sampled back to its pixel grid by experiments/art/tools/ingest.py, each of the art's colours
// given the palette letter of its role, and only the eyes and the emblem's upright put back by hand where the source drew
// them at half a pixel. Do not redraw it: replace it with the director's next version.
// One figure for every faction, as the fliers are (art/fliers.js): the steel, cream and gold are the same in every coat,
// the shield's field is the faction's colour.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '.......KKKK.........',
    '......KWwWmK........',
    '.....KmWwWmmK.......',
    '....KKmWWmmmK.......',
    '....KKmmWmVmLKKK....',
    '....KbbKKKKKKKWmK...',
    '..KKKLLPKPKpKKKlKKK.',
    '.KmWWWLmmPpKwFFFFYYK',
    'KLmWWWLbmmmKwFYYYYyK',
    'KbmmmWKKmmLKFYbbbByK',
    'KbmmmwKvFKKKFYbbbBBK',
    '.KmVVKlVmVYKFYbbYyBK',
    '.KKKKIlLmVbKFYbbYyBK',
    '.KvFvIBLLbbKFYbYYyyK',
    'KsrsKIIIsYyKFYbbYyBK',
    'KsvrKIKIFvmKFYbbYyBK',
    'KrrrKKmwKmmKYYbbYyBK',
    'KrrrLmVwwILKYYbbbBBK',
    'KKvrKVVwwwlKKYYbbBBK',
    '.KvKKKVwwwwwKKYYbBrK',
    '..KblmIwwwwwwKyYYyyK',
    '...KlllLmVwwVVKryyK.',
    '...KlllKKlLLLLKKyKK.',
    '...KsssKKKKKKsssKKK.',
    '..KsrvrK....KsrrrrK.',
    '..KKKKKK....KKKKKKK.',
  ];
  // the breath: everything above the greaves settles one pixel, the feet stay planted (art/promoted.js does the same)
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 21 ? g[j - 1] : r));
  const FIELD = {
    guard: {},
    pennant: { b: 'R', B: 'r' },
    veyr: { b: 'A', B: 'Z' },
    greywater: { b: 'L', B: 'l' },
    militia: { b: 'G', B: 'g' },
  };
  for (const [f, m] of Object.entries(FIELD)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).bastion = [g, settle(g)];
  }
})();
