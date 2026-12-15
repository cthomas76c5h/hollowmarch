// The Upper Ferry (Thale's exile), expanded (docs/EXPANSION.md): 20×11 became 32×22.
// The same place: the Hollow across the north, coming down out of the mountains; the landing where the ferry rope goes
// over; the grey ferry-house at the end of the bank road, with the byre and the coat on its line; the beacon on its
// bracken hill; alders and bracken down to the west edge, where the road leaves the field. New ground: the gorge the river
// comes out of in the north-east; the glen the mountain path comes down behind the house, with its high pasture; the
// hill country south of the road, alder carr and bracken under the mountains. The house is as far from the west edge as
// it was, near enough (18 tiles against 17): the chapter's ten turns stand.
// Pure data (rules/wide.js); painted by ferrywide.js.

export const ROWS = [
  '~~~~~~~~~~~~~~~~~~MMMMMMMMMMMMMM',
  '~~~~~~~~~~~~~~~~~~~MMMMMMMMMMMMM',
  '~~~~~~~~~~~~~~~~~~~~MMMMMMMMMMMM',
  'fff.f..f...o....f.hMMMMMMMMMMMMM',
  'f...ff..h.....ff...hMMMMMMMMMMMM',
  '.f......h......f....hhMMMMMMMMMM',
  '.ff.....hh.....f..vv.h.MMMMMMMMM',
  '------------------vvhh..MMMMMMMM',
  '.f..f....hhh....f..h..f..MMMMMMM',
  'ff.....hhhhh.....f.hh....f.MMMMM',
  'f..f..hhhhhh......fhh.hh.....hhh',
  '...f...hhhh...ff.....hhMhh......',
  '..fff......fffff..hhMMMMMhhh....',
  'fff...ff......f..hhMMMMMMMMhh...',
  'ff.f...f.f...ff..hMMMMMMMMMMMMMM',
  '..f..ff.hh.......hhMMMMMMMMMMMMM',
  '....fff.hhh..ff...hMMMMMMMMMMMMM',
  'ffff.ff.ffff..hhhMMMMMMMMMMMMMMM',
  'fff.fffh..fff..hhMMMMMMMMMMMMMMM',
  'ff..fhhh....ff..hMMMMMMMMMMMMMMM',
  'ffffhhhh.fffff..hMMMMMMMMMMMMMMM',
  'fffffhh.ffffff..hhMMMMMMMMMMMMMM',
];
export const TW = 32, TH = 22;
// grow(20, { 13: 1 }) (rules/wide.js): one column more, between the landing and the house; the rest of the width is new
// ground east of the house (the glen). Thale's road west is 18 tiles against 17: an escort tuned to ten turns, so the
// field grew round the road, not along it (the first layout, 20 tiles, lost him in 12 of 18 bot games against 0 of 18).
// Rows: the river a row wider, a row more between the beacon's slopes, and the south hills opened out
export const XS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20];
export const YS = [0, 2, 3, 4, 6, 7, 8, 10, 12, 14, 17];
export const MOVES = {};
/** where the chapter's people come in now, and the cache: by what they are (rules/wide.js relocate) */
export const MOVED = {
  columns: {
    hunters: [20, 10], // the foot of the mountain path, at the mouth of the glen behind the house (as near the door as it was)
    bounty: [1, 12], // out of the alders to the south-west
  },
  places: { 'A drowned skiff': [2, 13] },
};
export const DEPLOY = {
  // the company round the ferry-house, where it spent the night (the old slots, carried over)
  blue: [[17, 7], [16, 7], [17, 6], [16, 6], [17, 8], [16, 8], [15, 7], [15, 6], [15, 8]],
  // the Ashen Hand: the first boat already over, on the bank by the landing; hunters down off the path behind the house,
  // a step farther from the company than the old slots carried over (36 bot games each: 30 won against 27; the old field 34)
  red: [[13, 3], [16, 4], [20, 9], [19, 11], [18, 12], [12, 11], [10, 4]],
};
export const KEEP = { blue: [0, 7], red: [19, 8] };
export const HOUSE = [18, 7], LANDING = [11, 3], BEACON = [10, 10], BYRE = [16, 8], PATH = [20, 10];
export const PLACES = {
  '11,3': 'The ferry landing', '18,6': 'The ferry-house', '19,6': 'The ferry-house', '18,7': 'The ferry-house', '19,7': 'The ferry-house',
  '10,10': 'The beacon', '16,8': 'The byre', '20,10': 'The mountain path', '21,10': 'The mountain path', '22,10': 'The glen',
  '0,7': 'The river road west', '0,6': 'The river road west', '0,8': 'The river road west', '19,2': 'The gorge', '26,10': 'The high pasture',
};
