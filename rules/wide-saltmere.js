// Saltmere Harbor, expanded (docs/EXPANSION.md): the prologue's town given its streets back. 20×11 became 28×18.
// The same night and the same places: the burning street of houses along the north, the baker's and the chandler's doors,
// the plaza round the old well, the shuttered house, the imperial quay running diagonally down to the south, the shrine
// on the headland, the stone hand in the shallows, the ruin under wisteria in the corner. New ground: the town wall and
// its west gate (where Garran comes in), a second block of houses to the south, the quay's southern reach, and three
// piers where there was one. The ship waits at the middle one, as Ysolde says.
// Pure data (rules/wide.js); painted by saltwide.js.

export const ROWS = [
  '##f###.####.#####.##.dddd~~~',
  '##.#v#.####.##v##.##..Td~~~~',
  '#....................oo~~~~~',
  '#....................o~~~~~~',
  '....................oo====~~',
  '...................oo~~~~~~~',
  '#.................oo~~~~~~~~',
  '#.f###.##..#.....oo~~~~~~~~~',
  '#.f#v#.##.......oo=====~~~~~',
  '#..............oo~~~~~~~~~~~',
  '#......f.......o~~~~~~~~~~~~',
  '#f............oo~~~~~~~~~~~~',
  '#...###.##....o~~~~~~~~~~~~~',
  '#...#v#.##...oo~~~~~~~~~~~~~',
  '###..........o===~~~~~~~~~~~',
  '##r.........rr~~~~~~~~~~~~~~',
  '##rr.........o~~~~~~~~~~~~~~',
  '###..........o~~~~~~~~~~~~~~',
];
export const TW = 28, TH = 18;
/** old column / row -> new (the town between the gate and the quay widened, the south grown) */
export const XS = [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26];
export const YS = [0, 1, 2, 3, 5, 8, 9, 10, 12, 14, 16];
/** the landmarks, each where the town has it now */
export const MOVES = {
  '1,1': [4, 1], // the baker's door
  '9,1': [14, 1], // the chandler's
  '3,6': [4, 8], // the shuttered house
  '15,1': [22, 1], // the harbour shrine
  '7,5': [11, 7], // the old well
  '10,9': [12, 15], '11,9': [13, 15], // the stone hand
  '17,5': [22, 8], // the end of the middle pier: the ship
};
export const DEPLOY = {
  // Garran and the Guard, just inside the west gate; the Pennants holding the streets between them and the middle pier
  blue: [[2, 4], [1, 5], [3, 3], [1, 3], [2, 6], [3, 5]],
  red: [[14, 7], [17, 8], [12, 3], [10, 2], [21, 2], [14, 11], [8, 9], [16, 4], [7, 14], [19, 5]],
};
export const KEEP = { blue: [2, 4], red: [22, 8] }; // red's "keep" is the end of the middle pier: the ship
export const PLACES = {
  '4,1': "A baker's door", '14,1': "The chandler's", '4,8': 'A shuttered house', '22,1': 'The harbour shrine',
  '22,8': 'The ship', '11,7': 'The old well', '12,15': 'The stone hand', '13,15': 'The stone hand',
  '0,4': 'The west gate', '0,5': 'The west gate', '25,4': 'The north pier', '16,14': 'The south pier', '5,13': 'A house on the south lane',
  '2,15': 'The ruin', '20,8': 'The middle pier', '21,8': 'The middle pier',
};
