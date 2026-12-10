// The Kings Who Were Asked (Act III, depth 4: processional.js; painted by throne.js drawWay). The imperial processional way,
// under the city that left: a straight road from the city's gate (west) to the stair down (east), with the kings and
// queens who were asked standing in two files along it, facing each other across the road. Colonnades either side, and
// beyond them two side aisles. The figures sleep; strike one, or stop beside one, and it wakes. The road down the middle
// is the short way, between them; the aisles are the long way round, and the expedition's rearguard holds them.
export const ROWS = [
  '####################',
  '#ooooooooooooooooo##',
  '##o##o###o##o###o###',
  '#ooToooooooooooooo##',
  '-oooooooooooooooooo#',
  '-ooooooooooooooooooC',
  '-ooooooooooooooTooo#',
  '#ooooooooooooooooo##',
  '##o###o##o###o##o###',
  '#oooooooooTooooooo##',
  '####################',
];
export const STAIR = [19, 5]; // the stair down, at the end of the way
export const VARO = [15, 6]; // the last plinth on the south file: empty
export const ILSE = [3, 4]; // the first figure on the north file
/** the figures: two files facing each other across the road, the last place on the south file empty */
export const KINGS = [[3, 4], [6, 4], [9, 4], [12, 4], [15, 4], [3, 6], [6, 6], [9, 6], [12, 6]];
export const DEPLOY = {
  blue: [[1, 5], [1, 4], [1, 6], [2, 5], [2, 4], [2, 6], [1, 3], [1, 7], [2, 3], [2, 7], [3, 5], [1, 1]],
  // the rearguard's captain before the stair, his Veyr guard about him; the Ashen Hand in the aisles; then the kings
  red: [[18, 5], [17, 4], [17, 6], [16, 3], [5, 1], [10, 1], [7, 9], [13, 9], ...KINGS],
};
export const KEEP = { blue: [1, 5], red: STAIR };
