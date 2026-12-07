// The company's promoted forms (DIRECTION.md, the tenth pass): each of the six as the march gives them rank. Every one is
// its own v2 sprite, changed by hand pixel for pixel, in one language: gold for rank, the company's Mist for belonging,
// and one change big enough to read at map scale that hints at the art. Garran's paladin is in units.js.
// sprites.js wears '<name>+' once a unit's class is promoted. Loaded after units.js and company.js.
(function () {
  const HM = window.HM, U = HM.units;
  /** the breath frame: the same 1px settle the original uses, found from the original's own two frames */
  const bob = (g, s) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= s ? g[j - 1] : r));
  const settleOf = (name) => { const [a, b] = U[name]; for (let s = 0; s < a.length; s++) if (bob(a, s).join() === b.join()) return s; return 12; };
  const add = (name, rows) => { U[name + '+'] = [rows, bob(rows, settleOf(name))]; };

  // Wren, blademaster (Rally): the borrowed Sage cloak is now the company's Mist, hemmed gold; a gold crossguard.
  // The heir has grown into the commander.
  add('wren', [
    '........................',
    '........................',
    '........................',
    '........................',
    '........KKKK............',
    '.......KQqQQK...........',
    '......KQqQqQQK..........',
    '......KQQqPPPK..........',
    '......KtQqPPKPK.........',
    '......KtKQPPPpK.........',
    '.....KttKQPppK..........',
    '...KtTtKYmLLLYK.........',
    '...KtTTtKYlllYK.........',
    '..KtTTtKrRRrKtK.........',
    '..KutTtKrRRrKtK.........',
    '.KuutTtKkkykKtK.........',
    '.KuuttKKrRrrKPPK........',
    '.KYutK.KrKKrrKYyK.......',
    '.KuYK..KrK.KrK..wK......',
    '..KYK..KsK.KrK...wK.....',
    '..KK...KsK..KsK...UK....',
    '......KQQK..KsK.........',
    '.....KQQQK..KQQK........',
    '.....KKKKK..KKKK........',
  ]);

  // Maud, marksman (Overwatch): a true longbow, a row longer at each end and tipped gold; a gold feather in the hood;
  // gold-fletched arrows; a gold brooch at the throat.
  add('maud', [
    '........................',
    '.......KYK......KK......',
    '........KYK.....KYK.....',
    '.........KKKKK..KxK.....',
    '........KTTTUTK.KvxK....',
    '.......KtTTTTTK.KvxK....',
    '.......KrQPPPPKKv.xK....',
    '....KKKrQPPKPKKv..xK....',
    '...KYKYKrPPPpK.v..xK....',
    '...KxKxKQKqqK..v..xK....',
    '...KxKxKgYGGgK.v..xK....',
    '...KxKxgGGGGgK.v..xK....',
    '...KxKxgGgGGgGGPPPxK....',
    '...KKKKgGgGGhK.v..xK....',
    '......KkkkykkK.v..xK....',
    '......KgGgGGgK.v..xK....',
    '......KgGgGGgK.v.xK.....',
    '.......KrKKrK...KxK.....',
    '.......KrKKrK...KYK.....',
    '.......KrKKrK...KK......',
    '.......KsKKsK...........',
    '.......KsKKsK...........',
    '......KkkKKkkK..........',
    '......KKKKKKKK..........',
  ]);

  // Ansel, hierarch (Sanctuary): the ring on his staff lit into a small sun; the Sage stole turned to gold, its stars
  // white; gold at the hood's rim and along the hem.
  add('ansel', [
    '..............FKYKF.....',
    '.............FKYFYKF....',
    '..............FKYKF.....',
    '.........KKK..RKxKL.....',
    '........KVVVK..KxK......',
    '.......KvVVVYK.KxK......',
    '......KvVVVVVYKKxK......',
    '......KvvVVVkkKKxK......',
    '......KxvVVkkqKKxK......',
    '......KxvvVkqwKKxK......',
    '......KxvVVVwwKKxK......',
    '......KxvVVYFK.KxK......',
    '......KxvVVYWKqqqK......',
    '......KxvVVYFKqqqK......',
    '......KxvVVYFK.KxK......',
    '......KxvVVYFK.KxK......',
    '......KxvVVYWK.KxK......',
    '......KxvVVYFK.KxK......',
    '.....KxvVVVYFK.KxK......',
    '.....KxvVVVYWK.KxK......',
    '.....KxvVVVYFK.KxK......',
    '.....KxvVVVYFK.KxK......',
    '.....KYvYvYYYK.KxK......',
    '.....KKKKKKKKK.KKK......',
  ]);

  // Corlis, ravager (Breach): a Mist plume swept back off the old Pennant helm, and a Mist sash across the chest: the
  // company's colours on a man who wore the grey rag. A gold collar where the axe meets the haft.
  add('corlis', [
    '..KKK...................',
    '.KVVvK....KK............',
    'KwvvxK...KUUK...........',
    'KwvxKxK.KUUK............',
    'KvYK.KxK.KKKKK..........',
    '.KK...KxKkIkIkK.........',
    '.......KxkIkkkK.........',
    '.......KKQPPPPK.........',
    '........KQPPKPK.........',
    '........KiPPPiK.........',
    '.........KiqiK..........',
    '....KKKKrRRRUUKKK.......',
    '...KPPKrRRRUURrPPK......',
    '...KpKLLKRUURRrKpK......',
    '...KpKLLKUURRrKKqK......',
    '....KKKKkkkykkKxK.......',
    '......KrRrKrRrKxK.......',
    '......KkIKKKIkKKK.......',
    '......KkK...KkK.........',
    '.....KkK.....KkK........',
    '.....KkK.....KkK........',
    '....KrK.......KrK.......',
    '...KrrK.......KrrK......',
    '...KKKK.......KKKK......',
  ]);

  // Tamsin, magister (Insight): a gold stole down the front of the robes with a white clasp, the lamp at her hip lit
  // (it shows where a thing is thin), and a gold hem.
  add('tamsin', [
    '........................',
    '........................',
    '....KYKYK...............',
    '....KrKrK...............',
    '....KrKrK.KKKw..........',
    '...KsrrrsKIkkIK.........',
    '...KsrRrsKkIPPPK........',
    '...KsrRrsKkPYKYPK.......',
    '...KsrrrsKKPPPPpK.......',
    '...KsYrrsKKkPppK........',
    '...KssssKKVVpK..........',
    '....KKKKlLVVLK..........',
    '......KlLLYFLLLK........',
    '.....KlLLmYFLKPK........',
    '.....KlLLmYFLK.x........',
    '....KlLLmYFLLKKYK.......',
    '....KlLLmWFLLKYFY.......',
    '...KvVVVVVVVVKKYK.......',
    '...KlLLLlLLLlK..........',
    '..KlLLLLlLLLLK..........',
    '..KlLLlLLLlLLK..........',
    '..KYlllYllllYK..........',
    '....KkkK.KkkK...........',
    '....KKKK.KKKK...........',
  ]);
})();
