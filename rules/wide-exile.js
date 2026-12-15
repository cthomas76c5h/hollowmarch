// The Upper Ferry (Thale's exile), expanded (docs/EXPANSION.md): 20×11 became 32×22.
// The same place: the Hollow across the north, coming down out of the mountains; the landing where the ferry rope goes
// over; the grey ferry-house at the end of the bank road, with the byre and the coat on its line; the beacon on its
// bracken hill; alders and bracken down to the west edge, where the road leaves the field. New ground: the gorge the river
// comes out of in the north-east; the glen the mountain path comes down behind the house, with its high pasture; the
// hill country south of the road, alder carr and bracken under the mountains. The house is no farther from the west
// edge than it was by much (20 tiles against 17): the chapter's ten turns stand.
// Pure data (rules/wide.js); painted by ferrywide.js.

export const ROWS = [
  '~~~~~~~~~~~~~~~~~~~~MMMMMMMMMMMM',
  '~~~~~~~~~~~~~~~~~~~~~MMMMMMMMMMM',
  '~~~~~~~~~~~~~~~~~~~~~~MMMMMMMMMM',
  'fff..f..f....o....f.hMMMMMMMMMMM',
  'f...fff..hh.....ff...hMMMMMMMMMM',
  '.f........h......f....hhMMMMMMMM',
  '.ff.......hh.....f..vv.h.MMMMMMM',
  '--------------------vvhh..MMMMMM',
  '.f...f.....hhh....f..h..f..MMMMM',
  'ff......hhhhhh.....f.hh....f.MMM',
  'f..ff..hhhhhhh......fhh.hh.....h',
  '...f....hhhhh...ff.....hhMhh....',
  '..ffff.......fffff..hhMMMMMhhh..',
  'fff.f..ff.......f..hhMMMMMMMMhh.',
  'ff.ff...f..f...ff..hMMMMMMMMMMMM',
  '..f...ff..hh.......hhMMMMMMMMMMM',
  '.....fff.hhhh..ff...hMMMMMMMMMMM',
  'ffff..ff..ffff..hhhMMMMMMMMMMMMM',
  'fff..fffhh..fff..hhMMMMMMMMMMMMM',
  'ff..ffhhhh....ff..hMMMMMMMMMMMMM',
  'fffffhhhh..fffff..hMMMMMMMMMMMMM',
  'ffffffhh..ffffff..hhMMMMMMMMMMMM',
];
export const TW = 32, TH = 22;
// grow(20, { 3: 1, 7: 1, 13: 1 }) (rules/wide.js): a column more in the alders, at the beacon hill and short of the house;
// rows: the river a row wider, a row more between the beacon's slopes, and the south hills opened out
export const XS = [0, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22];
export const YS = [0, 2, 3, 4, 6, 7, 8, 10, 12, 14, 17];
export const MOVES = {};
/** where the chapter's people come in now, and the cache: by what they are (rules/wide.js relocate) */
export const MOVED = {
  columns: {
    hunters: [22, 10], // the foot of the mountain path, at the mouth of the glen behind the house (as near the door as it was)
    bounty: [1, 12], // out of the alders to the south-west
  },
  places: { 'A drowned skiff': [2, 13] },
};
export const DEPLOY = {
  // the company round the ferry-house, where it spent the night (the old slots, carried over)
  blue: [[19, 7], [18, 7], [19, 6], [18, 6], [19, 8], [18, 8], [17, 7], [17, 6], [17, 8]],
  // the Ashen Hand: the first boat already over, on the bank by the landing; hunters down off the path behind the house
  red: [[15, 3], [18, 4], [21, 9], [20, 10], [19, 11], [14, 10], [12, 4]],
};
export const KEEP = { blue: [0, 7], red: [21, 8] };
export const HOUSE = [20, 7], LANDING = [13, 3], BEACON = [12, 10], BYRE = [19, 8], PATH = [22, 10];
export const PLACES = {
  '13,3': 'The ferry landing', '20,6': 'The ferry-house', '21,6': 'The ferry-house', '20,7': 'The ferry-house', '21,7': 'The ferry-house',
  '12,10': 'The beacon', '19,8': 'The byre', '22,10': 'The mountain path', '23,10': 'The mountain path', '24,10': 'The glen',
  '0,7': 'The river road west', '0,6': 'The river road west', '0,8': 'The river road west', '20,2': 'The gorge', '28,10': 'The high pasture',
};
