// Chancellor Aurel Morvane (the shaft, Act III depth 6: shaft.js). An old man in Veyrian grey, white-haired and
// white-bearded, the chain of his office on his chest and a folded letter in his hands. No weapon drawn: he fights
// with tomes, and would rather talk. Drawn by hand, facing right like the cast. sprites.js wears HM.looks[look].
(function () {
  const HM = window.HM;
  const pad = (g) => g.map((r) => (r + '.'.repeat(24)).slice(0, 24));
  const bob = (g, s) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= s ? g[j - 1] : r));
  const man = pad([
    '........................',
    '........................',
    '..........KKKK..........',
    '.........KwwVVK.........',
    '........KwVPPPK.........',
    '........KVPPKPK.........',
    '.........KPPPpK.........',
    '.........KwVVwK.........',
    '..........KwVK..........',
    '........KKiiiKK.........',
    '.......KiIYyYIiK........',
    '......KiIiiYiiIiK.......',
    '......KiIiiiiPpwK.......',
    '......KiIiiiiKwVK.......',
    '......KiIiiiiIKK........',
    '.......KIiiiiiIK........',
    '.......KIiiiiiIK........',
    '.......KIiiAiiIK........',
    '......KIiiiAiiiIK.......',
    '......KIiiiAiiiIK.......',
    '.....KIiiiiAiiiiIK......',
    '.....KIiiiiiiiiiiIK.....',
    '.....KkkkkkkkkkkkkK.....',
    '.....KKKKKKKKKKKKKK.....',
  ]);
  HM.looks = HM.looks || {};
  HM.looks.chancellor = [man, bob(man, 9)];
})();
