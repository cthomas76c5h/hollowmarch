// Wren, the lord: the director's own class-design sheets (Dec 16), experiments/art/provided/class-design-wren.png
// (unpromoted, "Base (Field)" figure) and class-design-wren-promoted.png (promoted, the large "Wren (Lord)" figure).
// Converted by experiments/art/tools/wrenconv.py at 28 rows (the human scale, DIRECTION.md): the figure isolated from
// the sheet, each source colour given the palette letter of its role (experiments/art/provided/wren-*-anchors.json),
// one letter per cell by vote, the outline closed where the source was dark. Hand edits: the two eyes only. Do not
// redraw her: replace her with the director's next version. Replaces her old 24x24 figures in units.js and
// promoted.js, so battle, the village rooms, the overworld, dialogue and the roster all show her. Loaded after them.
(function () {
  const HM = window.HM, U = HM.units || (HM.units = {});
  const base = [
    '........KKKKK....',
    '.......KEpqqqKKK.',
    '.....KKKQqppqqpK.',
    '....KqqKQqpppppK.',
    '.....KKKssqQQYKK.',
    '..K..KEKsqqKPPKK.',
    '.KKKKqsKKqqsPsK..',
    '..wKqQsKKKqPPPK..',
    '..KqQQKKKKsEKK...',
    '.KQKKKKKwwKDKDK..',
    '.KK...KwwwwPYqqK.',
    '..K..KKwwsPPPPqK.',
    '....KYPPYKYBBBK..',
    '....KPPPEKIBiIKK.',
    '....KQYKsKqqYKKK.',
    '..KKDDDQKKKKEKKK.',
    '.KDDDDKQKEBBYBIK.',
    '.KDDDYQKIBBBPBBKK',
    'KqDYYKQKqBBPKPBKK',
    'KEEDYQQKivPPKYKQK',
    'KqpEKKQKxvKKIIKKK',
    '.KEEK.KKixKKIIKK.',
    '..KK..KYYK.KKEK..',
    '......KqEK.KsqK..',
    '.....KqqK...KqKK.',
    '.....KqqK...KqqK.',
    '.....KppK...KKqqK',
    '.....KKKK........',
  ];
  const promoted = [
    '..........KKKK...............',
    '.........KqqqKK..............',
    '.......KVYVqqqqK.............',
    '......KqKEKqppqpK............',
    '....K.KqQKQsqqqqqK...........',
    '....KKqpsKsKqKPKKK...........',
    '....KpqqK.KsqsPsK............',
    '...KppsK...KqPPPK............',
    '...KqKKK.KKKqDKKK............',
    '...KK...KPPvKIEKqK...........',
    '....K..KPPPpYKEEYVK..........',
    '......KvVPPKKYWWKPPK.........',
    '......KvvKrKIIpvKrvK.........',
    '......KKIDDKIBvvKIK..........',
    '.....KBBDDKKYYKYKKK..........',
    '...KKBBBDKKKBBKKKqVK.........',
    '..KBBBBBDqqKxBBvIKqqK........',
    '.KBBBBBYKKIYvYvPvKKYK........',
    'KqBYBBBYssKKVYPPPKKEKK.......',
    'KIYYBYYYsKKYYKvVPPQKEK.......',
    'KYYYBYYYssIBBKKpPKsKKWK......',
    '.KKYYIYKQKKPKQKIKKQQKKWK.....',
    '..KsYYYQQKYEKQQKEEQQK.KWK....',
    '..KrrrKrKqqKrDrKqKrrK..KWK...',
    '..KDDDrrKqqKDKKKqKKQK...KWK..',
    '...KKK..KqKKK..KqK.K.....KWK.',
    '........KqK....KsqK.......KWK',
    '........KKK....KKKKK.......KK',
  ];
  // the breath: everything above the boots settles one pixel, the feet stay planted
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 22 ? g[j - 1] : r));
  U.wren = [base, settle(base)];
  U['wren+'] = [promoted, settle(promoted)];
})();
