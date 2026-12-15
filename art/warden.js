// Warden: the director's animation sheet (Dec 15), the first idle frame (front, shield up; the sheet also has
// turnaround, walk, attack, guard, hurt and death rows the game does not use yet). Converted with ingest.py at
// 22x28. Hand edits: a hole in the helmet and one at the shield's rim, and the cross's upright, which sampling
// broke. Do not redraw it: replace it with the director's next version.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '...........KK.........',
    '.........KLwwK........',
    '........KlmwwmK.......',
    '........KimmmLl.......',
    '.......illmKwwLi......',
    '.......KKKKKKKKK......',
    '........KrQPPyK.......',
    '......BbbKKPPyKB......',
    '.....KBBbbKKKKKKKKKK..',
    '....KbbbBbBBKYwwYYyyK.',
    '...KbBBBBBBBKYYbbbyyK.',
    '..KBKKKKKKrBKYbbYbbyK.',
    '..KBKPPrKrmYKYbbYbbyK.',
    '...KKPPKqmmmKYbYYYbyK.',
    '...KQmwKqrmmKYbbYbbyK.',
    '...BKmwKQqryKYbbYbbyK.',
    '...BBLmKRKKKKyYbYbbrK.',
    '..BbKKmKrKLRKKYbYbbrK.',
    '..bBKlmKKKmPrKybbbRKK.',
    '..bqBBKKKLmBYKKYbbRKK.',
    '.BbKBBiimPPBYmKrYyK...',
    '.iiKBBBKKKKKBKKKRKK...',
    '.KrKBBKqmqKBBKQQKBK...',
    '..K..KKrRqKBKKqRqBr...',
    '......KrRqK..KqrKKK...',
    '......KrRqK..KQQRK....',
    '.....KrrrqK..KQqrrK...',
    '....iKKKKKKKKKKKKKK...'
  ];
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 22 ? g[j - 1] : r));
  const CLOTH = { guard: {}, pennant: { b: 'R', B: 'r' }, veyr: { b: 'A', B: 'Z' }, greywater: { b: 'L', B: 'l' }, militia: { b: 'G', B: 'g' } };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).warden = [g, settle(g)];
  }
})();
