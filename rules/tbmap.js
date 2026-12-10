// The Throne Below (Act II's last chapter: capital.js; painted by throne.js). Halls cut under the capital of Avarre: the
// Empire's squared stone over the Well-City's gold-jointed work. The capital's stair comes in at the west door; the old
// well stands in the middle of the great hall, its blue ring still in the floor; the Throne is at the east end, on its
// dais. Four vaults in the corners: the two by the door hold torn pages; the Ashen Hand come down the two far ones.
export const ROWS = [
  '####################',
  '#To#oooooroooo#oooT#',
  '#oo#oo#ooooo#oo#oo##',
  '#ooooo#oorooo#ooooo#',
  '-oo#roooo~~ooooo#ooo',
  '-oooooor~~~~rooooooC',
  '-oo#roooo~~ooooo#ooo',
  '#ooooo#oorooo#ooooo#',
  '#oo#oo#ooooo#oo#oo##',
  '#To#oooooroooo#oooT#',
  '####################',
];
export const DEPLOY = {
  blue: [[1, 5], [2, 5], [1, 4], [1, 6], [2, 4], [2, 6], [3, 5], [1, 3], [1, 7], [2, 3], [2, 7], [4, 5]],
  // Calder on the Throne; the dais archers; the Captain of the Walls and his warden; the Precentor; the Keeper and his sapper; the Hand's line
  red: [[19, 5], [17, 4], [17, 6], [12, 4], [12, 6], [8, 2], [10, 2], [8, 8], [10, 8], [14, 5], [15, 3], [15, 7]],
};
export const KEEP = { blue: [0, 5], red: [19, 5] };
export const THRONE = [19, 5];
export const WELL = [9, 4];
export const VAULTS = { nw: [1, 1], sw: [1, 9], ne: [18, 1], se: [18, 9] };
export const STAIRS = { north: [16, 1], south: [16, 9] }; // where the Ashen Hand come down
export const WATERWAY = [1, 8]; // the Well-City's old water-road, for whoever the Hollow Folk send
