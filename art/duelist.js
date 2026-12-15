// Duelist: the director's animation sheet (Dec 15), idle row, first frame (the sheet also has walk, attack, hurt
// and death rows the game does not use yet). Converted with ingest.py at 22x28 (soft-edged sheet). Hand edits: the
// forehead (sampled gold), the eyes, one stray hair pixel. The breath frame is the usual one-row settle, not the
// sheet's third idle frame: its sampling noise differs pixel by pixel and flickered. Do not redraw it: replace it
// with the director's next version.
(function () {
  const HM = window.HM, T = HM.troops || (HM.troops = {});
  const art = [
    '............KK........',
    '..........KKqqQK......',
    '.........Kqrqqqqr.....',
    '........KQQqrrrrrK....',
    '........KQQQrQqKrQ....',
    '........KQKQQPPpKK....',
    '......KqQKKKKPPKKK....',
    '.....qqqKKKRKPPKK.....',
    '....KQqKKKKKVVPPKB....',
    '.....KKKKBbKQKKKBK....',
    '.......BPVQbByyKQbB...',
    '.....KKmVVPQPPQVRRyK..',
    '.....KKVVVyKPPYVKyK...',
    '.....KPPVKKLLVYLKRRB..',
    '.....KPVKKKBLLyLKRQYK.',
    '....KBKLLKKKKQYKKKLBK.',
    '...KBBKLLKyKKrKQQKYB..',
    '...BBBKQYQrKbBBBKKQY..',
    '..BbbYKKKKRbYKBLKRKK..',
    '..BbbYKKKKbbYKBYLBKK..',
    '.KrbYKKKKRLYKKBBLBKYK.',
    '.KLbYKBBKBbbKKKBBKKKK.',
    '.KRYYKRKQBBKKKKBKKKKK.',
    '..KRy..KrRqK..KqrK.KK.',
    '...KK..KrRr...KqRK....',
    '.......QqQK...KQrRK...',
    '.......QqRrK..KKKRKK..',
    '.......KKKK...........'
  ];
  const settle = (g) => g.map((r, j) => (j === 0 ? '.'.repeat(r.length) : j <= 22 ? g[j - 1] : r));
  const CLOTH = { guard: {}, pennant: { b: 'R', B: 'r' }, veyr: { b: 'A', B: 'Z' }, greywater: { b: 'L', B: 'l' }, militia: { b: 'G', B: 'g' } };
  for (const [f, m] of Object.entries(CLOTH)) {
    const g = art.map((r) => [...r].map((c) => m[c] || c).join(''));
    (T[f] || (T[f] = {})).duelist = [g, settle(g)];
  }
})();
