// Corlis, Reaver: the director's own class-design sheet (Dec 16), experiments/art/provided/class-design-corlis-reaver.png
// (the wide-hat version of the two offered: the strongest silhouette, his face under the brim as the brief asks, and a
// palette apart from Maud's sage and oatmeal), from docs/character-briefs/CORLIS.md. The large hero figure, converted by
// experiments/art/tools/wrenconv.py at 28 rows (17x28), each source colour given the palette letter of its role
// (experiments/art/provided/corlis-a-anchors.json). No hand edits. Do not redraw him: replace him with the director's
// next version. Replaces his old 24x24 Reaver figure (art/company.js); his promoted figure ('corlis+',
// art/promoted.js) is left until his Ravager sheet comes. Loaded after company.js and promoted.js.
(function () {
  const HM = window.HM, U = HM.units || (HM.units = {});
  const reaver = [
    '....KKK..........',
    '...sKKrKKKK......',
    '......rsLmmK.....',
    '......KiLmLK.....',
    '.....KLmLLLLlK...',
    '....KLLmmmmLLK...',
    '....KKKkKKKKK....',
    '.....KKKsPPK.....',
    '....QQqKQsKK.....',
    '...RRRQpppkK.....',
    '...KRRRrrPKrK....',
    '..KRRRRRsmkrK....',
    '..KRRrRRRkrrK....',
    '..KmQsRRrqrsKK...',
    '..pPLKrRRRqKqK...',
    '..LPmKLLmrrKKK...',
    '..KPKklimrrKpK...',
    '..KPPsrLrlKrKrK..',
    '..KPPsrRskKrKKkK.',
    '..KPqKRRKIirKmKLK',
    '..KKKIIIKkiiKmmmK',
    'KKrKKiiKKIIirKILK',
    'KrKKKiiK.KIKKKLK.',
    'KK.KskK..KQK..K..',
    '...KrKK..KrK.....',
    '...KQK...KkKK....',
    '...KQrK..KQQrK...',
    '...KKKK..KKKKK...',
  ];
  // the breath: everything above the boots settles one pixel, the feet stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 22 ? g[j - 1] : r));
  U.corlis = [reaver, settle(reaver)];
})();
