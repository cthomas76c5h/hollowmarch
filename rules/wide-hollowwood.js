// The forty-seventh village, expanded (docs/EXPANSION.md): Chapter 4's field, 20×11 became 36×26.
// The same village: the elders' long-house in its hollow oak by the brook, the brook with its two footbridges and the
// ford on the road, the round houses on the green, the star shrine, the counting-house in the trees, the wood the Ashen
// Hand fire behind them, the road east where the torch-captain stands. New ground: the old wood behind the long-house,
// with the forest road coming in through it from the west; the brook-head glade to the north, where the second line
// comes round; heath and meadow north and south of the village; more road behind the fire.
// The fire's distances are kept: between the fire line and the village edge no column was added, so the fire reaches
// each house on the turn it always did (engine.js burn: a tile a turn). The fire-ditch runs the wood's whole edge.
// Pure data (rules/wide.js); painted by hwwide.js.
//   f wood (burns)  v a house (burns)  ~ the brook  = a footbridge  s the ford  - paths and the road  T the star shrine
//   F the elders' long-house (the company's keep)  h a knoll  . turf
export const ROWS = [
  'ffffffff.~..........ffffffffffffffff',
  'ffffffff.~...hh..f..ffffffffffffffff',
  'fffffff..~..f.......ffffffffffffffff',
  'ffffff...~..........ffffffffffffffff',
  'fffffffff~......f...ffffffffffffffff',
  'fffffff..~...........fffffffffffffff',
  'fffffff..~.....v.....fvfffffffffffff',
  'ffffff...~...........fffffffffffffff',
  'ff..ff...=-----------fffffffffffffff',
  'fff.ff...~...........fffffffffffffff',
  'ffffff...~.....f....vfffffffffffffff',
  'ffff.....~...T....-..fffffffffffffff',
  'ff.......~........-..fffffffffffffff',
  '------F..s--------------------------',
  'ff.......~...........fffffffffffffff',
  'ffff.....~......v....fffffffffffffff',
  'ffffff...~..........ffffffffffffffff',
  'ffffff...~..........ffffffffffffffff',
  'ffffff...=-----...f.vfffffffffffffff',
  'ffffff...~...........fffffffffffffff',
  'fffffff..~...........fffffffffffffff',
  'fffffffff~........ffffffffffffffffff',
  'fffffff..~.....f..ffffffffffffffffff',
  'fffffffff~..h.....ffffffffffffffffff',
  'fffffffff~...f....ffffffffffffffffff',
  'fffffffff~........ffffffffffffffffff',
];
export const TW = 36, TH = 26;
// grow(20, { 0: 1, 2: 1, 3: 1, 7: 1, 16: 1, 17: 1, 18: 1, 19: 3 }, 6) and grow(11, { 0: 1, 1: 1, 2: 1, 4: 1, 5: 1, 7: 1, 8: 1 }, 4)
// (rules/wide.js): the old wood west, a little more village, more road east; nothing between the wood's edge (11) and
// the fire line (16)
export const XS = [6, 8, 9, 11, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 28, 30, 32];
export const YS = [4, 6, 8, 10, 11, 13, 15, 16, 18, 20, 21];
export const MOVES = {};
export const DEPLOY = {
  // the company round the long-house, between it and the brook, as before
  blue: [[6, 12], [7, 13], [6, 14], [7, 12], [7, 14], [6, 11], [6, 15], [8, 12], [8, 14]],
  // the Ashen Hand in the wood, their torch-captain and his warden on the road behind the fire
  red: [[32, 13], [30, 13], [25, 13], [24, 11], [24, 15], [24, 18], [25, 18], [25, 8], [23, 20], [25, 16]],
};
export const KEEP = { blue: [6, 13], red: [32, 13] };
/** the old fire-ditch, down the wood's whole west edge (old column 11) */
export const DITCH = Array.from({ length: TH }, (_, y) => [21, y]).filter(([, y]) => y !== 13);
export const COUNTING = [22, 6];
export const PLACES = {
  '6,13': "The elders' long-house", '22,6': 'The counting-house', '13,11': 'The star shrine', '21,13': 'The fire-ditch sluice', '32,13': 'The road east', '35,13': 'The road east',
  '15,6': "The weaver's house", '20,10': "The smith's house", '16,15': 'A house on the green', '20,18': "The bee-keeper's house", '9,13': 'The brook ford',
  '9,8': 'The north footbridge', '9,18': 'The south footbridge', '0,13': 'The forest road', '8,0': 'The brook-head', '13,1': 'A knoll on the heath', '14,1': 'A knoll on the heath', '12,23': 'A knoll in the meadow',
};
export const MOVED = {
  columns: {
    // (the outriders keep the old place, carried over: up the road behind the fire, where the warden stands)
    // round through the old wood: they come out of the trees at the head of the brook-head track, as near the
    // long-house as the old brook-head was (six moves), so the second line is still a threat to whoever holds it
    'White coats at the brook-head': [6, 7],
    ulla: [0, 13], // Ulla Hask's sellswords, up the forest road from the west
  },
  shifts: { ditch: DITCH }, // the ditch fills along the wood's whole edge, not only the old rows
};
// (the fire line is carried by relocate, tile by tile, onto old column 16's rows; the rows between catch from them on
// the next turn, and every house stands on an old row, so each still catches on the turn it always did)
