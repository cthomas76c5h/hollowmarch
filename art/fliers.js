// The fen-heron riders (rules/engine.js, the Fenwing and its two promotions): a rider on a great grey-white heron of the
// Hollow's marshes, wings raised, lance upright. One figure, drawn by hand in the troops' language (art/troops.js), worn by
// every faction: the bird is in colours no faction changes (ivory, grey, buff), the rider in the guard's uniform letters,
// which each faction's palette map turns into its own (maps read off the troops' riders, the same shapes in each coat).
// The bird flies: it sits higher in its 24x24 than a foot soldier, over its own shadow.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const bob = (g, s) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= s ? g[j - 1] : r));
  const heron = [
    '...............W........',
    '..KK..........KwK.......',
    '.KkiK.........KxK.......',
    '.KiwwK..KKKK..KxK.......',
    '..KiwwKKLmmLK.KxK.......',
    '..KiwwwKLmmmmKKxK.......',
    '...KiwwKlLPPPKKxK.......',
    '...KiwwKlLPKPKKxK..KKK..',
    '....KiwwKPPPpKPxK.KwwwK.',
    '....KiwwKKqqKPPxK.KwKwyK',
    '.....KiwKvVLTTLKxKwwKyFK',
    '......KKvVVLTYTLKKKwwKK.',
    '.....KvVVVKTTTKwwKwwK...',
    '..KKKvVVVKkkkKwwwwwK....',
    '.KikKxwwwwwwwwwwwxK.....',
    'KkiiKxwwwwwwwwwxxK......',
    '.KKxxKxxxxxxxxxxK.......',
    'KxxK.KKkkkkkkkKK........',
    '.KK....KKKKKKK..........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
  ];
  const MAP = {
    guard: {},
    pennant: { L: 'l', m: 'l', l: 'I', t: 'r', T: 'R', Y: 'L', u: 's', v: 'l', U: 'S', I: 'k', V: 'L' },
    veyr: { L: 'T', m: 'U', l: 't', t: 'Z', T: 'A', u: 'K', U: 'a', I: 'u' },
    greywater: { L: 'V', m: 'I', l: 'v', t: 'l', T: 'L', u: 'I', v: 'k', U: 'm', I: 'x', V: 'I' },
    militia: { L: 'v', m: 'G', l: 'x', t: 'g', T: 'G', Y: 'A', u: 'h', v: 'r', U: 'H', I: 'k', V: 'R' },
  };
  for (const [f, m] of Object.entries(MAP)) {
    const g = heron.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).fenwing = [g, bob(g, 13)]; // the breath: the rider settles, the wings stay up
  }
  // Hesper Quill (recruits.js), Veyr's heron scout who came over at Cassiel: the Veyrian rider, with her own ember-red
  // hair under the cap, so she reads apart from the heron scouts she flew with
  const U = HM.units || (HM.units = {}), hair = { L: 'R', m: 'S', l: 'r' };
  const hesper = heron.map((r, y) => [...r].map((c) => (y >= 3 && y <= 7 && hair[c] ? hair[c] : MAP.veyr[c] || c)).join(''));
  U.hesper = [hesper, bob(hesper, 13)];
})();
