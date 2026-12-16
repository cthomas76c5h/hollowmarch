// Maud Fenner, Archer: the director's own class-design sheet (Dec 16), experiments/art/provided/
// class-design-maud-archer.png, from docs/character-briefs/MAUD.md. The large hero figure, converted by
// experiments/art/tools/wrenconv.py at 28 rows (21x28), each source colour given the palette letter of its role
// (experiments/art/provided/maud-archer-anchors.json). Hand edits: the eye, and the bow's limb drawn in light wood where it sampled as outline (the director: she must read as an Archer first). Do not redraw her: replace her with
// the director's next version. Replaces her old 24x24 Archer figure (art/company.js); her promoted figure ('maud+',
// art/promoted.js) is left as it is for now. Loaded after company.js and promoted.js.
(function () {
  const HM = window.HM, U = HM.units || (HM.units = {});
  const archer = [
    '......KKKK...........',
    '.....KRRRRK..........',
    '...KKRRRRrKKK........',
    '..KRKRRRrrPKr........',
    '...KKRKrrKPKK........',
    '....KKPrVPPKK........',
    '...KrrKrPPsPK......KK',
    '..KrrrKKPPPK......KRK',
    '...KQKKKpKKK......RK.',
    '....VVVrKPrKK.....RK.',
    '...KVVVqpPrsK....VRK.',
    '..KVVVhVVrrxKK...VRK.',
    '..KVVKgVVVrxKK..VVRK.',
    '..KKKKgvVQKKKvK.VVRK.',
    '..KPPKKvvVvKhPK.VVRK.',
    '.KpppPPPKprKKpPKKRKDK',
    'KPPpPpKKKvvQVVPPPRKDK',
    'KPpPPpKpvVVrKVKPRK.DK',
    'KPpPpprpKKKhhVKRKK.D.',
    '.KpppKpKgKhggKRKKD...',
    '..KKKhgggKhgggK.KDK..',
    '....KhggK.KgggK..K...',
    '....KhghK.KhhhK......',
    '....KKKKK..KKKK......',
    '....KrqK...KrrK......',
    '....KrrK....KrK......',
    '....KrqK....KrrK.....',
    '....KKKK....KKKKK....',
  ];
  // the breath: everything above the boots settles one pixel, the feet stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 22 ? g[j - 1] : r));
  U.maud = [archer, settle(archer)];
})();
