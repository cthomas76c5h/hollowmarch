// Keeper: the director's class design sheet (Dec 15), "Keeper (promoted from Paladin)":
// heavy mounted protector, lance and sword, cross shield. Converted with ingest.py at
// 30x33 (soft-edged sheet), no hand edits. Do not redraw it: replace it with the
// director's next version.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '.....................K........',
    '.....................W........',
    '....................WK........',
    '....................mL........',
    '....................mK........',
    '............Kmm.....m.........',
    '...........Kmm.K...KK.........',
    '..........KLmmWKK..KK.........',
    '........mbKKKyKKK..R..........',
    '......KLLmmW.KYKK.KR..........',
    '......lllLmmWmKKKWRR.....s....',
    '......lKLLmyYKKKLKKK..KLKqK...',
    '........LyyKKKKKKKyKWLmLKqm...',
    '.......KRKKyYYYYYYWKrLsRLLWW..',
    '.......IIIRYYbmbYYyKKrmRlLKWm.',
    '.....KBBBIRBBbmbBByKLmRRqlRLm.',
    '....BBBIIKRBBbYbBByKLRRRKqlLRK',
    '..IBBBIIKKRBBbYbBByKRRRqKKKrRK',
    '.BBBBIIBbBRBYYYYYBYKbRqqK..KK.',
    'KRBBBIBBBBRBBbYBBBRKbbyKK.....',
    '.KRRBKBByIKyBbYBByKLbmbBB.....',
    '.KIKKsYbylKyBBYBBRKlYbbBL.....',
    '.LLKKrybYLKRBBBBBRKLmKyBlK....',
    'KLLKKLlYLLKqRBBBRKLWmWmKKK....',
    'yLsKKmmYLylKRRBBRKLWmWmmLK....',
    'KLqKlmmyqqmLKRyRKKKyyWmmLK....',
    '.qqrlyyyKyyRKRRKKKKrKYyyLK....',
    '.KqrqyKqKKKyKKKKKKrqqKKyRK....',
    '..rKWKqRKsKW.....KKRRKKK......',
    '..K...RRKs........KRRKK.......',
    '.....KqRKr........KRyKK.......',
    '......rqKrK.......KrrKqK......',
    '......KKKKK.......KKKKKK......'
  ];
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 26 ? g[j - 1] : r));
  const CLOTH = { guard: {}, pennant: { b: 'R', B: 'r' }, veyr: { b: 'A', B: 'Z' }, greywater: { b: 'L', B: 'l' }, militia: { b: 'G', B: 'g' } };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).keeper = [g, settle(g)];
  }
})();
