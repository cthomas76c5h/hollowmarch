// The keepers of the wick-room under the lamp-house (the city with no name): kin of the lamplighter, green bronze with
// two small lights for a face. The keeper carries a lance; the wick-warden wears a gold crest and a gold lamp on its
// chest. Drawn by hand, pixel by pixel, facing right like the cast. sprites.js wears HM.looks[look] for a unit's look.
(function () {
  const HM = window.HM;
  const bob = (g, s) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= s ? g[j - 1] : r));
  const keeper = [
    '........................',
    '.................K......',
    '................KwK.....',
    '................KwK.....',
    '........KKKK....KvK.....',
    '.......KNNNnK...KxK.....',
    '......KNUNNnnK..KxK.....',
    '......KNFNFnnK..KxK.....',
    '......KNNNNnnK..KxK.....',
    '.......KnnnnK...KxK.....',
    '......KKYYYYKK..KxK.....',
    '.....KNNNNNNnnK.KxK.....',
    '....KNUNNNNNnnKKNxK.....',
    '....KNUNNNNNnnKNNxK.....',
    '....KnKNNNNnnKKKKxK.....',
    '....KnKNYNNnnK..KxK.....',
    '.....KKNYNNnnK..KxK.....',
    '......KNYNNnnK..KxK.....',
    '......KNNNNnnK..KxK.....',
    '......KnNNnnnK..KxK.....',
    '......KnNKnnnK..KxK.....',
    '......KnnKKnnK..KxK.....',
    '.....KKnnK.KnnK.KKK.....',
    '.....KKKKK.KKKK.........',
  ];
  const warden = [
    '..........YY.....K......',
    '.........YFFY...KwK.....',
    '.........KYYK...KwK.....',
    '........KKKKKK..KvK.....',
    '.......KNNNNnK..KYK.....',
    '......KNUNNNnnK.KxK.....',
    '......KNFNNFnnK.KxK.....',
    '......KNNNNNnnK.KxK.....',
    '.......KnnnnnK..KxK.....',
    '....KKKKYYYYYKKKKxK.....',
    '...KNNNNNNNNNnnnKxK.....',
    '...KNUNNNYNNNnnKNxK.....',
    '...KNUNNYFYNNnnKNxK.....',
    '...KnKNNNYNNNnKKKxK.....',
    '...KnKNNNNNNnnK.KxK.....',
    '....KKNNYNNNnnK.KxK.....',
    '.....KNNYNNNnnK.KxK.....',
    '.....KNNYNNNnnK.KxK.....',
    '.....KNNNNNNnnK.KxK.....',
    '.....KnNNNNnnnK.KxK.....',
    '.....KnNNKNnnnK.KxK.....',
    '.....KnnnKKnnnK.KxK.....',
    '....KKnnnK.KnnnKKKK.....',
    '....KKKKKK.KKKKK........',
  ];
  HM.looks = HM.looks || {};
  HM.looks.bronze = [keeper, bob(keeper, 9)];
  HM.looks.bronzewarden = [warden, bob(warden, 8)];
})();
