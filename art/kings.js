// The kings who were asked (the processional way, Act III depth 4: processional.js). Stone figures twice a man's height in
// life, here the height of the cast: a crowned king with a sword point-down, and a veiled queen with her hands folded
// over a closed book. Asleep, their eyes are shut; awake, two small lights, like the bronze keepers'. Pale limestone
// lit from the upper right. sprites.js wears HM.looks[look]; the engine swaps to `wakeLook` when one wakes.
(function () {
  const HM = window.HM;
  const pad = (g) => g.map((r) => (r + '.'.repeat(24)).slice(0, 24));
  const bob = (g, s) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= s ? g[j - 1] : r));
  const king = pad([
    '........................',
    '........K.K.K...........',
    '.......KVKVKVK..........',
    '.......KVVVVVK..........',
    '......KVVVVVVxK.........',
    '......KVwVVVVxK.........',
    '......KVKKVKKxK.........',
    '......KVVVVVVxK.........',
    '.......KvVVVxK..........',
    '......KKvvvvvKK.........',
    '.....KVVVVVVVvxK........',
    '....KVwVVKKVVvxxK.......',
    '....KVVVKwVKVvxxK.......',
    '....KvVVKKKKVvxxK.......',
    '....KvVVVKVVVvxxK.......',
    '.....KVVVKVVVvxK........',
    '.....KVVVKVVvvxK........',
    '.....KVVVKVVvvxK........',
    '.....KVVVKVVvvxK........',
    '....KVVVVxVVvvxxK.......',
    '....KVVVVVVvvvxxK.......',
    '...KVVVVVVVvvvxxxK......',
    '..KxxxxxxxxxxxxxxxK.....',
    '..KKKKKKKKKKKKKKKKK.....',
  ]);
  const queen = pad([
    '........................',
    '........................',
    '.........KKKK...........',
    '........KVVVVK..........',
    '.......KVwVVVxK.........',
    '......KVVVVVVxxK........',
    '......KVKKVKKxxK........',
    '......KVVVVVVxxK........',
    '......KVVvVVVxxK........',
    '.....KVVVKKKVVxxK.......',
    '.....KVVVVVVVVxxK.......',
    '....KVwVVVVVVvvxxK......',
    '....KVVKKKKKKvvxxK......',
    '....KVVKvvvvKvvxxK......',
    '....KVVKKKKKKvvxxK......',
    '....KVVVVVVVVvvxxK......',
    '....KVVVVVVVvvvxxK......',
    '....KVVVVVVVvvvxxK......',
    '...KVVVVVVVVvvvxxxK.....',
    '...KVVVVVVVvvvvxxxK.....',
    '...KVVVVVVVvvvxxxxK.....',
    '..KVVVVVVVvvvvxxxxxK....',
    '..KxxxxxxxxxxxxxxxxK....',
    '..KKKKKKKKKKKKKKKKKK....',
  ]);
  const open = (g) => g.map((r, j) => (j === 6 ? r.replace('KKVKK', 'FKVKF') : r)); // eyes: two small lights
  HM.looks = HM.looks || {};
  HM.looks.stoneking = [king, king];
  HM.looks.stonequeen = [queen, queen];
  HM.looks.stonekingawake = [open(king), bob(open(king), 9)];
  HM.looks.stonequeenawake = [open(queen), bob(open(queen), 9)];
  // the Well-City's own people (the shaft, depth 6: shaft.js): bareheaded, a basket held at the waist; no crown, no book
  const folk = pad([
    '........................',
    '........................',
    '........................',
    '.........KKKK...........',
    '........KVVVVK..........',
    '........KVwVVxK.........',
    '........KVKVKxK.........',
    '........KVVVVxK.........',
    '.........KvVxK..........',
    '........KKvvvKK.........',
    '.......KVVVVVVxK........',
    '......KVwVVVVVxxK.......',
    '......KVVVVVVVxxK.......',
    '.....KVVKKKKKKKxxK......',
    '.....KVKvxvxvxvKxK......',
    '.....KVKxvxvxvxKxK......',
    '......KKKKKKKKKKxK......',
    '......KVVVVVVVvxK.......',
    '......KVVVVVVvvxK.......',
    '......KVVVVVVvvxK.......',
    '.....KVVVVVVVvvxxK......',
    '....KVVVVVVVvvvxxxK.....',
    '...KxxxxxxxxxxxxxxxK....',
    '...KKKKKKKKKKKKKKKKK....',
  ]);
  const look = (g) => g.map((r, j) => (j === 6 ? r.replace('KVKVK', 'KFKFK') : r));
  HM.looks.stonefolk = [folk, folk];
  HM.looks.stonefolkawake = [look(folk), bob(look(folk), 9)];
})();
