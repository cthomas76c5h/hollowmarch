// A Pennant camp by the road, expanded (docs/EXPANSION.md): the woodland encounters' field, where the company meets
// every roaming band (bands.js) and makes camp for the evening's talk (campfire.js). 20×11 became 24×20.
// The same camp: the road in from the west, the brook and its timber bridge, the fords above and below, the waystation's
// stumps, the tents round the cook fire, the grey rag, the cart. New ground: the old forest closing in north and south,
// with a forest track down to the upper ford and a deer path up to the lower one, the cart track out east through the
// trees, a few stands and rises in the meadow. The camp itself was not pulled apart: no line was added through it, so
// the evening's seats round the fire are where they were.
// Pure data (rules/wide.js); painted by campwide.js in three lights.

export const ROWS = [
  'fffffffff.ffff.~.fffffff',
  'fffffffff.ffff.~.fffffff',
  'fffffff...fff..~..ffffff',
  '...ff.....h....~...ff.hf',
  '..fff...f......~..f..hhf',
  '.........f..f..~......ff',
  '...............~...f..ff',
  '...f.....f.....s........',
  '.........ffh...~..r.r...',
  '....h..........~.......f',
  '---------------=---....f',
  '...f......h....~..r....f',
  '..ff........f..~...f...f',
  '.............f.~......ff',
  '.f.f...hh......s..ff..hf',
  '......h.f......~.f....ff',
  '..f..f...f.....~.....hhf',
  'fff..ffff.f....~..fffhhf',
  'ffffffffffff.ff~ffffffff',
  'ffffffffffff.ff~ffffffff',
];
export const TW = 24, TH = 20;
// grow(20, { 4: 1, 9: 1 }, 1) and grow(11, { 1: 2, 7: 1, 8: 1 }, 3) (rules/wide.js): the meadow west of the brook and the
// woods north and south grew; between the brook and the camp's far side, nothing was added
export const XS = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
export const YS = [3, 4, 7, 8, 9, 10, 11, 12, 14, 16, 17];
export const MOVES = {};
export const DEPLOY = {
  // the company on the road and the meadow west of the brook, a little nearer than the old map's edge (the meadow grew)
  blue: [[4, 10], [5, 9], [5, 11], [3, 8], [4, 12], [6, 10], [3, 9], [2, 11], [6, 8], [6, 12], [2, 10]],
  // the band round its fire, as it was
  red: [[19, 10], [18, 9], [20, 9], [18, 11], [20, 11], [19, 8], [21, 10], [19, 12]],
};
export const KEEP = { blue: [4, 10], red: [19, 10] };
/** where the fire and the camp's people are (campwide.js paints from these) */
export const FIRE = [20, 10];
