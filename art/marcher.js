// The Marcher (rules/engine.js, the Duelist's other promotion), from the director's own art
// (experiments/art/provided/class-design-marcher.png): sampled to 27x26 by experiments/art/tools/ingest.py, the sheet's
// Marcher-to-Bastion proportion, each of the art's colours given the palette letter of its role; only the eye row under
// the brim put back by hand. Do not redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the coat is the faction's colour.
// Dec 15: resampled at 29x28 from the original sheet to the scale reference (docs/DIRECTION.md: head to sole = 28
// rows, the Warden's), was 27×26 (kept as experiments/art/provided/marcher-27x26-retired.txt). Hand edits now: the eye under the brim.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '...............mKKK..........',
    '..............KLmmmm.........',
    '..............KmmmWmK........',
    '.............KlLmmmmLK.......',
    '............KllmmmmmLKK......',
    '...........KKKmKKrKKKKK......',
    '............KKKKpPPPKm.......',
    '...........KKKkKpPPPKW.......',
    '..........KmmmmmmKKKKK.......',
    '.........KLmmmmrmmmmrmL......',
    '........KLLmmmmKYPPPyPLK.....',
    '........KKPPmPKIYIKKKKPK.....',
    '.......KKllKKKIbYbbbLKKK.....',
    '......KryplIKKBbbbbbYKbKK....',
    '......KRRRrKkKBBbYbBIKIlRr...',
    '......KrrrKKKKrryRYYrKrRRRK..',
    '.....KppKKWKKIBbksYKkKKrRRpK.',
    '....KKKrKrKKKBbbbYBBYIKKKPppK',
    '.....KRRKKWKBBbbbYBBYbBKKRRK.',
    '.....KmKrWWBBbbbYKIIKYbBKKKK.',
    '....Kmmm.WKBBbbbYKIIIYbbKK...',
    '...KmmK..KBBbbbbYKKIIYbbbK...',
    '...mml...KYYbbbbYKKKIkYbYyK..',
    '..Kml....KKKKYYYY..KKKKKKK...',
    '.KWmK.....KrRrKKK...KKrrrK...',
    'KmmK.....KrrrrK......mrrrrK..',
    'KmK......rrRRrK.......KrrRRrK',
    'Ks.......KKKKKK.......KKKKKKK',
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
    (T[f] || (T[f] = {})).marcher = [g, settle(g)];
  }
})();
