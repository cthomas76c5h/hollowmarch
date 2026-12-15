// The Vanguard (rules/engine.js, the Warden's mounted promotion), from the director's own art
// (experiments/art/provided/class-design-vanguard.png): sampled to 28x28 by experiments/art/tools/ingest.py, each
// of the art's colours given the palette letter of its role; by hand, only one pixel of the helm's edge put back and the paper caught between the legs cleared. Do not
// redraw it: replace it with the director's next version.
// One figure for every faction, like the Bastion (art/bastion.js): the caparison, cloak and pennon are the faction's
// colour; the horse, steel and gold are the same in every coat.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '.................KK.........',
    '.................KBbbKKK....',
    '.................mBbbbbbPKK.',
    '...........KKK...KBKKKyKK...',
    '..........KmWWmWKyK...K.....',
    '.........KmmWWmKVKK.........',
    '.........KbmmKKKKRK.........',
    '.........KKmpKPKVRK.........',
    '..........KrpPPKWRK.........',
    '.........KbIllKWVRK...KKK...',
    '........KbmmKPPmKKK.KKqKKK..',
    '........KKKlVbbIKVKKqQllRK..',
    '......KBBKImVVmKKVKQrrqRRRK.',
    '....KKBBBKBmVVmVVKsRRRrLrrRK',
    '....KBBKKKmmKKKKKKrRRRQrqrrK',
    '...KKKBBBBLmmVKlKRRRRqKKKKKK',
    '..KrKBbbbbbKKKKKKIYrrqK...K.',
    '.KRqKBbbbbbbKRKBybbYqK......',
    '.KqqKBbbbbbbKrKYYbbbBIK.....',
    '.KQKKybbbYbbKrRYkbbbBBK.....',
    'KqQKKYYYYYYYKYRYYYYYByK.....',
    'KKK.KKqYKKKYYYYKsYYYyK......',
    '....KrrqKkKKKKKKQqKKKK......',
    '...KrRKKsK......KRKKqrK.....',
    '...KrK.KQK......qrK.KrK.....',
    '...KrK.KQK......KRK.KrK.....',
    '...KqK.KKK......KrK.KqK.....',
    '....KKK.KKK.....KKK.KKKK....',
  ];
  // the breath: horse and rider settle one pixel, the hooves stay planted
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
    (T[f] || (T[f] = {})).vanguard = [g, settle(g)];
  }
})();
