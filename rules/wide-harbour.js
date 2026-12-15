// Cassiel harbour, the night of the chain (Chapter 7), expanded (docs/EXPANSION.md). 20×11 became 36×26.
// The same harbour: the basin under the quarter, the quay along its south side, the mole one stone wide running out
// from the quay and turning east to the chain-house and its winch, the two landing stages on the mole, the west quay
// steps, the beach under the sea wall to the east, the harbour watch post and the counting house in the first street.
// New ground: the open water of the harbour mouth to the north (where the boats row in from the flagship), the
// headland to the east with the chain's far tower, a fishing pier and a boat-slip in the basin, and the rest of the
// harbour quarter behind the quay: two more streets, the high street, lanes down to it, and the terraced hill behind.
// The critical path is kept: from the company's line on the quay to the mole is as far as it was, and the mole is a
// tile longer each way (six up, five across); the boats' landings are where they were, relative to it.
// Pure data (rules/wide.js); painted by harbourwide.js.

export const ROWS = [
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~hhhh',
  '~~~~~~~~~~~~~~~~~~~~==~##~~~~~~hh##h',
  '~~~~~~~~~~~~~~~~~~oooooC#~~~~~~hh##h',
  '~~~~~~~~~~~~~~~~~~o~~~~##~~~~~~hhhhh',
  '~~~~~~~~~~~~~~~~~~o~~~~~~~~~~~~~hhhh',
  '~~~~~~~~~~~~=~~~~~o==~~~~~~~~~ddhhhh',
  '~=~~~~~~~~~~=~~~~~o~~~~~~~~~ddddhhhh',
  '~=~~~==~~~~~=~~~~~o~~~~~~~ddddddhhhh',
  '------------------------------------',
  '................-.........-.........',
  '....##.F.###....-..###....-.....###.',
  '###.##.-.###....-..###.##.-.###.###.',
  '###....-.##....v-..##..##.-.###.###.',
  '..###..-.##.##..-.........-..##.....',
  '.......-........-.........-.........',
  '------------------------------------',
  '###.##.-###.###.-###.###..-###.###..',
  '###.##.-###.###.-###.###..-###.###..',
  '.......-........-.........-.........',
  'hhhffhh-ffhhhffh-hffhhhffh-hffhhhffh',
  'hfffhff-hfffhfff-fffhfffhf-fhfffhfff',
];
export const TW = 36, TH = 26;
// old column x → new: the west quay grew a little, the mole (old 11) is at 18, the chain-house (old 16, 17) at 23, 24,
// the beach (old 18, 19) at 28, 30; old row y → new: the open water grew to the north, the mole's rows each one apart,
// the quay (old 8) at 13, the first street (old 9, 10) at 15, 17
export const XS = [4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 18, 19, 20, 21, 22, 23, 24, 28, 30];
export const YS = [2, 4, 6, 7, 8, 10, 11, 12, 13, 15, 17];
export const MOVES = {};
export const DEPLOY = {
  // the company along the quay west of the mole, as far from its foot as it was (old x + 7)
  blue: [[11, 13], [12, 13], [10, 13], [13, 13], [9, 13], [14, 13], [11, 14], [15, 13], [9, 14]],
  // the first boat's marines, run up on the beach and along the quay east of the mole
  red: [[24, 13], [30, 13], [28, 12], [30, 12], [23, 15], [28, 15]],
};
export const KEEP = { blue: [7, 15], red: [30, 12] };
export const PLACES = {
  '23,7': 'The chain-house winch', '18,7': 'The mole', '18,8': 'The mole', '18,9': 'The mole', '18,10': 'The mole', '18,11': 'The mole', '18,12': 'The mole',
  '19,7': 'The mole', '20,7': 'The mole', '21,7': 'The mole', '22,7': 'The mole',
  '19,10': 'A landing stage', '20,10': 'A landing stage', '20,6': 'A landing stage', '21,6': 'A landing stage',
  '5,12': 'The west quay steps', '6,12': 'The west quay steps', '12,10': 'A fishing pier', '12,11': 'A fishing pier', '12,12': 'A fishing pier', '1,11': 'The boat-slip', '1,12': 'The boat-slip',
  '7,15': 'The harbour watch post', '15,17': 'A counting house',
  '26,12': 'The beach under the wall', '27,12': 'The beach under the wall', '28,12': 'The beach under the wall', '29,12': 'The beach under the wall', '30,12': 'The beach under the wall', '31,12': 'The beach under the wall',
  '28,11': 'The beach under the wall', '29,11': 'The beach under the wall', '30,11': 'The beach under the wall', '31,11': 'The beach under the wall', '30,10': 'The beach under the wall', '31,10': 'The beach under the wall',
  '33,6': 'The chain tower', '34,6': 'The chain tower', '33,7': 'The chain tower', '34,7': 'The chain tower',
};
for (let x = 0; x < TW; x++) { PLACES[`${x},13`] = PLACES[`${x},13`] || 'The quay'; PLACES[`${x},20`] = 'The high street'; }
for (let x = 0; x < TW; x++) for (const y of [24, 25]) if (ROWS[y][x] !== '-') PLACES[`${x},${y}`] = 'The hill behind the town';
export const MOVED = {};
