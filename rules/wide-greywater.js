// Greywater, expanded (docs/EXPANSION.md): Chapter 2's siege given its castle grounds, approaches and courtyards.
// 20×11 became 40×32. The same evening and the same places: the false king's moated castle on Greywater point (now a
// curtain wall round an outer bailey and an inner ward, with the keep over the north wall and an arch between the two),
// the drawbridge up over a moat two tiles wide, the counting-house against the west wall where the postern comes in, the
// sluice-gate where the moat runs out to the sea, the gate-stone at the bridge foot, the miller's widow under the
// mountains, the Lamp safehouse by the moat, the tenant farm in its wheat, the fishers' hamlet on the strand, and
// Hollowmarch's camp on the southern road. New ground: the approach fields the rain turns to mud, the sea north of the
// castle, the strand and the point to the south-east, two more farms, more woods and hills to manoeuvre in.
// Pure data (rules/wide.js); painted by greywide.js. siege.js is written on the old field: everything it names is
// carried here, and the things that grew with the map (the moat, the low fields, the drawbridge) are listed whole.

export const ROWS = [
  '^^MM..............~~~~~~~~~~~~~~~~~~~~~~',
  'M^M.h.............~~~~~~~~~~~~~~~~~~~~~~',
  'MM....f.........h.~~#############~~~~~~~',
  'h.....f.........h.~~#ooooooooooo#~~~~~~~',
  '..................~~#oooooCooooo#~~~~~~~',
  '..h..........ff...~~#ooooooooooo#~~~~~~~',
  '............fff...~~#ooooooooooo#~~~~~~~',
  '..................~~#####ooo#####~~~~~~~',
  '.....ff...........~~#ooooooooooo#~~~~~~~',
  '....fff..h........~~#ooooooooooo#~~~~~~~',
  '....f...v......v..~~#ooooooooooo#~~~~~~~',
  '..................~~#ooooooooooo#~~~~~~~',
  '.......h....h.....~~######o######~~~~~~~',
  '..................~~~~~~~~~~~~~~~~~~~~~~',
  '..................~~~~~~~~~~~~~~~~~~~~~~',
  '.................----------......~~~~~~~',
  '..............---..........-...dd~~~~~~~',
  '.............-........f.....-..vd~~~~~~~',
  '............-........ff......-.dd~~~~~~~',
  '------------.........ff...f..-dd~~~~~~~~',
  '..........-....f.......h.....-dd~~~~~~~~',
  '..........-....f..............dd~~~~~~~~',
  '..........-..v...h...........dd~~~~~~~~~',
  '..........-..................dd~~~~~~~~~',
  '....h......................h.dd~~~~~~~~~',
  '...................v........dd~~~~~~~~~~',
  '..ff..................h.....dd~~~~~~~~~~',
  '..ff..v.....................dd~~~~~~~~~~',
  '...f.......f..h.........ff.dd~~~~~~~~~~~',
  '...........f......ff.......dd~~~~~~~~~~~',
  '...........................dd~~~~~~~~~~~',
  '...........................dd~~~~~~~~~~~',
];
export const TW = 40, TH = 32;
/** old column / row -> new (the approach widened, the castle grown, the south and the strand added) */
export const XS = [0, 2, 4, 5, 7, 8, 9, 10, 11, 13, 15, 18, 20, 21, 25, 26, 27, 31, 32, 33];
export const YS = [0, 2, 4, 6, 10, 12, 13, 15, 19, 20, 24];
/** each landmark where the castle and the march have it now (old -> new) */
export const MOVES = {
  '15,3': [26, 4], // the false king's keep
  '15,5': [26, 12], // the gatehouse
  '15,6': [26, 13], // the drawbridge (its whole span: MOVED.shifts)
  '14,7': [25, 15], // the bridge foot: Captain Dunmore
  '16,7': [27, 15], // the gate-stone
  '18,7': [32, 15], // the sluice-gate, where the south arm meets the sea
  '13,3': [21, 4], // the counting-house, against the west wall
  '10,3': [17, 4], // the postern under the ivy (the lantern's way in)
  '15,4': [26, 10], // Vantry's household riders muster in the bailey
  '17,8': [32, 16], // the sluice-mouth: Bryony's boat comes ashore here
  '7,2': [8, 10], // the miller's widow
  '10,4': [15, 10], // the Lamp safehouse
  '9,9': [13, 22], // the tenant farm
  '17,9': [31, 17], // the fishers' hamlet
  '0,8': [0, 19], // the southern road, behind the company
  '0,9': [0, 20], // the horn's friends come in beside it
};
const BRIDGE = [[26, 13], [26, 14]];
const range = (x0, x1, y0, y1) => { const out = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push([x, y]); return out; };
/** the moat as the sluice drains it: the west arm (two wide, to the north sea) and the south arm (to the bay) */
const MOAT = [...range(18, 19, 0, 14), ...range(20, 32, 13, 14)];
/** the low fields between the camp and the moat that the rain turns to mud (open ground only; the roads stay hard) */
// the low fields south of the road (the old field's rows 8-10): not the whole meadow, the wet hollows of it, ragged; the
// road stays hard, as before
const wet = (x, y) => Math.sin(x * 0.9 + 0.4) + Math.cos(y * 1.1 + x * 0.45) - Math.max(0, y - 21) * 0.6 - Math.max(0, 14 - x) * 0.5;
const LOW = range(11, 28, 16, 25).filter(([x, y]) => ROWS[y][x] === '.' && wet(x, y) > -0.5);
const MUD = LOW.filter(([x, y]) => LOW.some(([a, b]) => Math.abs(a - x) + Math.abs(b - y) === 1));
export const MOVED = {
  shifts: { sluice: MOAT, rain: MUD, postern: [[18, 4], [19, 4], [20, 4]], turncoat: BRIDGE, sortie: BRIDGE, purse: BRIDGE },
  // the Imperial Survey's sea road comes out on the strand by the sluice (game.js SURVEY.greywater)
  survey: [[32, 16], [31, 17], [31, 18], [30, 16]],
};
export const DEPLOY = {
  // the company on the southern road by its camp, in a loose checkerboard; the garrison as before: Vantry on his keep,
  // the household round him and in the bailey, a warden in the gate, Dunmore at the bridge foot, an arcanist in the
  // south wood, an archer on the hill over the moat's west arm
  blue: [[9, 18], [8, 17], [10, 17], [8, 19], [10, 19], [7, 18], [11, 18], [9, 16], [7, 16], [12, 17], [11, 16]],
  red: [[26, 4], [25, 4], [27, 4], [23, 3], [29, 3], [23, 9], [29, 9], [26, 12], [25, 15], [26, 3], [22, 18], [16, 2]],
};
export const KEEP = { blue: [9, 18], red: [26, 4] };
export const PLACES = {
  '26,4': "The false king's keep", '26,12': 'The gatehouse', '26,13': 'The drawbridge', '26,14': 'The drawbridge', '32,15': 'The sluice-gate',
  '27,15': 'The gate-stone', '25,15': 'The bridge foot', '26,15': 'The bridge foot', '8,10': "The miller's widow", '15,10': 'A Lamp safehouse',
  '13,22': 'A tenant farm', '31,17': "A fishers' hamlet", '21,4': 'The counting-house', '25,7': 'The inner arch', '26,7': 'The inner arch',
  '27,7': 'The inner arch', '30,4': 'The old well', '9,18': "Hollowmarch's camp", '0,19': 'The southern road', '19,25': 'A croft', '6,27': 'A cottage under the wood',
};
