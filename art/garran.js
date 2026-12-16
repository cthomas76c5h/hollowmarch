// Sir Garran Vale, Paladin: the director's own class-design sheet (Dec 16), experiments/art/provided/
// class-design-garran-paladin.png, from the brief docs/character-briefs/GARRAN.md (approved). The large hero figure,
// converted by experiments/art/tools/wrenconv.py at 31 rows (24x31: his horse the generic Paladin's size, his lance
// taller), each source colour given the palette letter of its role (experiments/art/provided/garran-paladin-anchors.json).
// Hand edits: the eye only. Do not redraw him: replace him with the director's next version. Replaces his old 24x24
// figures in units.js. Loaded after units.js.
// Keeper (his branch): class-design-garran-keeper.png, the same way at the same scale (23x31, the same horse;
// garran-keeper-anchors.json). Hand edits: the eye, and the shield's doorway cleaned to a plain ivory arch with a dark
// edge (the director's note: a few ivory pixels against the teal). Worn only as a Keeper: 'garran:keeper' (sprites.js,
// rooms.js); as a Paladin he wears 'garran+', the figure above.
(function () {
  const HM = window.HM, U = HM.units || (HM.units = {});
  const paladin = [
    '...............K........',
    '...............KK.......',
    '...............KK.......',
    '...............mK.......',
    '...............mK.......',
    '.........KKKK..mK.......',
    '........KmmWLK.KK.......',
    '.......KLmmPsK.KK.......',
    '......KlLmmPPK.KK.......',
    '.......KKKKVV..KK.......',
    '......lmWVKKKKKKK.......',
    '.....KmmWmmVVKLKK.......',
    '....KlmmmmKVpPKKK.......',
    '....uKKuKmKVVKKKK.......',
    '...KuTtKKKlmKPKPKK......',
    '...KtTmLKKKKKpKKxxxK....',
    '.KuuuKmVKmVVlpKQxxxxxK..',
    '.ttTtuKpKVVVVKpKqQKQxxK.',
    '.tTTtttKKmmVKKKRRRRrKKQK',
    '.tTTTTPuuKKlKuKpRRqrQKxK',
    'KKTTTPKutKmVKtKpRrKqRRKK',
    '.KPTTPrrrKmKKRRpPKKqqRK.',
    '.KPPPKqrrKRmrRRrlKKKRRK.',
    '.xKPPrRQrKKKKRRqrK.KmRK.',
    '.xsKrRRQKKrsKRRrKK.KRR..',
    'xxKrRqKQK.KKKRKKK...KK..',
    'sKKqqKrK....KRKrK.......',
    '...KK.KK....KqWrR.......',
    '..KqK.KqK...KqWQK.......',
    '..KQl.KxK...KxKKQK......',
    '...KKKKKK...KKKKKK......',
  ];
  const keeper = [
    '..............K........',
    '..............K........',
    '.............KWK.......',
    '.............KmK.......',
    '..............KKT......',
    '.........KK..uuuuK.....',
    '........mWmm..KumA.....',
    '.......KmmVsK.KAmK.....',
    '......KmmLPVK.K.AK.....',
    '......LKKmmK..K........',
    '.....KmumRmKK.K........',
    '....KLmWmKKpKKK........',
    '....KLmmmKVVKLK..KKKK..',
    '....KuKLsKVVKKKKQsqQK..',
    '...KKuuWVVVVVKKrsrrqWK.',
    '...KRRKttttttKQsRqqRRp.',
    '..KKKrKttVVttKsrRrqqrqK',
    '..KtuKKtVttVtKKrRrKrrrK',
    '.KTTtuKtVttVtKrRrrKKKK.',
    '.KTTTuKtVttVtKqRRrK....',
    '.KTTTuKtVttVtKVRRrK....',
    '.KTTTTKttttttKrVPPK....',
    '.KttTTKPtttttKqqRRK....',
    '.KpTTTPsttttKrRrqR.....',
    '.rKVVPKQKttpKrRrrK.....',
    'KssKrrKQKKPKKRRQrK.....',
    'KQKRqKQQ..K.KRKQK......',
    'KKKRK.rK.....rWrK......',
    '...RK.rK.....RWrK......',
    '..KrKKrK....KrKQK......',
    '...KKKKKK....KKKKK.....',
  ];
  // the breath: the rider and lance settle one pixel, the horse stays planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 13 ? g[j - 1] : r));
  U.garran = [paladin, settle(paladin)];
  U['garran+'] = U.garran;
  U['garran:keeper'] = [keeper, settle(keeper)];
})();
