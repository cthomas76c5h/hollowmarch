// Cassiel's moneychangers' quarter, expanded (docs/EXPANSION.md): Chapter 6, The Moneychangers. 20×11 became 32×24.
// The same quarter, a whole one now: the old wood behind the town and the hill watch post on its edge; the upper town
// round its plaza, with two counting houses; the alley up the side of the vault hill; the vault itself, walled, with
// the strongroom (Bain's seat between the ledgers and the hoard) and ONE gate at the top of ONE stair, as before; the
// main street; the lower town with the sailors' chapel, the harbour watch post and three counting houses; the quay and
// the harbour, the company's packet at the west piers. New ground: the warehouses' street along the north, a house or
// two off the plaza, the houses on the main street's north side, a colonnade in the vault court, more of the lower
// town's lanes and yards, the hill's shoulder by the alley. No counting house, watch post or chapel was added or taken
// away: the battle of money pays and hires exactly as it did.
// Pure data (rules/wide.js); painted by cassielwide.js.
//   # houses, warehouses, the vault wall  o flagstones (the plaza, the vault court)  - streets, the stair, the quay
//   . yards  v counting houses (and the strongroom's two alcoves)  F watch posts  C the strongroom  h the vault hill
//   T the sailors' chapel  ~ the harbour  = piers  f the old wood

export const ROWS = [
  'ffffff####.#####....hhhhhhhhhhhh',
  'fffff.####.#####....############',
  'fffff............-..#oooooooooo#',
  'ff.F....v..##....-###ovoooCoovo#',
  'f..........##..##-###oooooooooo#',
  '.....ooooo...v.##-..#oo#oooo#oo#',
  '.###.ooooo##...##-..#oooooooooo#',
  '.###.ooooo##...##-..#####o######',
  '.....ooooo.......-hhhhhhh-hhhhhh',
  '.................-hhhhhhh-hhhhhh',
  '.##..##..###..##.-hhhhhhh-hhhhhh',
  '.##..##..###..##.-hhhhhhh-hhhhhh',
  '--------------------------------',
  '........-.............-....-....',
  '##.##.##-..####.##.##.-.###-.###',
  '##.##.##-..##..v...##.-.###-.###',
  '........-..##....##...-....-....',
  '.....v..-.T##....##...F....v..##',
  '.##.....-....###...##...##....##',
  '.##.....-....###...##...##......',
  '--------------------------------',
  '~~~==~~~~~~~~=~~~~~==~~~~~=~~~~~',
  '~~~==~~~~~~~~=~~~~~~~~~~~~=~~~~~',
  '~~~==~~~~~~~~~~~~~~~~~~~~~~~~~~~',
];
export const TW = 32, TH = 24;
// the old columns and rows, spread: the upper town and the lower town each gained a lane between their old ones, the
// vault widened from six court tiles to ten, and the hill between the vault gate and the main street became four rows
export const XS = [0, 1, 3, 5, 6, 7, 8, 10, 11, 13, 15, 17, 20, 22, 23, 25, 26, 27, 29, 31];
export const YS = [1, 3, 5, 7, 9, 12, 15, 17, 20, 22, 23];
export const MOVES = {};
export const DEPLOY = {
  // the company off the packet at the middle pier, on the quay and the yards above it (the quarter is wider than it
  // was: landing at the west piers, the company spent two turns walking and ran out the clock on the vault)
  blue: [[11, 20], [12, 20], [10, 20], [14, 20], [11, 19], [9, 20], [15, 20], [10, 19], [12, 19]],
  // Bain in the strongroom, Ysolde on the vault gate, the house guard on the stair, the sellswords through the town
  // (each where the old map had it, carried across)
  red: [[26, 3], [25, 7], [25, 9], [17, 7], [13, 9], [22, 17], [15, 17], [27, 12], [8, 7], [23, 12], [29, 17], [10, 12]],
};
export const KEEP = { blue: [12, 20], red: [26, 3] };
export const PLACES = {
  '26,3': 'The strongroom', '22,3': "Bain's ledgers", '29,3': 'The hoard', '25,7': 'The vault gate', '25,8': 'The vault stair', '25,9': 'The vault stair',
  '25,10': 'The vault stair', '25,11': 'The vault stair', '3,3': 'The hill watch post', '22,17': 'The harbour watch post',
  '8,3': 'A counting house', '13,5': 'A counting house', '5,17': 'A counting house', '15,15': 'A counting house', '27,17': 'A counting house',
  '10,17': "The sailors' chapel", '0,1': 'The old wood', '0,0': 'The old wood', '7,6': 'The plaza', '17,5': 'The alley', '12,12': 'The main street', '14,20': 'The quay',
};
export const MOVED = {};
