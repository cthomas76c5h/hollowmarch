// What the Genealogist Kept (Act III, depth 2: genealogist.js; painted by throne.js drawCellars). The royal cellars
// under the palace, Avarran brick, and past the old wall the charter halls the brick was built against (WE DID NOT DIG
// THIS). West: the wine cellar and the stair down from the palace. Middle: Hollin Crewe's archive, two blocks of wooden
// stacks with the rolls in them. East: the charter halls, older stone, with Crewe's desk and the stair the Chancellor's
// expedition went down. Crewe's clerks wait in the wooden stacks (f), a shelf from the records (v), and from the
// second turn go for them with their knives.
export const ROWS = [
  '####################',
  '#oorr#ffffvff#ovooT#',
  '#oooo#fffffff#oroo##',
  '#oroooorooooo#ooooo#',
  '-oooooooooooo#ooroo#',
  '-ooroooroooooooooooC',
  '-oooooooooooo#ooroo#',
  '#oroooorooooo#ooooo#',
  '#oooo#fffffff#orooo-',
  '#oorr#ffvffvf~~oooT#',
  '####################',
];
export const DESK = [19, 5]; // Crewe's desk, against the far wall of the charter halls
export const DOOR = [13, 5]; // the one way through the old wall (and the counters' water-road, if they come)
export const STAIR_DOWN = [19, 8]; // where the expedition went down, and comes back up
export const FIRE = [[12, 1], [12, 2], [12, 8], [12, 9]]; // the stacks' east ends, by the old wall
export const WATERROAD = [13, 8]; // under the old wall: the counters' water-road comes up in the cistern beside it
export const AT = { firstroll: [10, 1], secondroll: [11, 9], letter: [8, 9], avel: [15, 1], refusal: [18, 1], physician: [18, 9] };
export const DEPLOY = {
  blue: [[1, 5], [2, 4], [2, 6], [1, 4], [1, 6], [3, 4], [3, 6], [2, 5], [4, 5], [1, 3], [1, 7], [4, 3]],
  // Crewe at his desk; the Ashen Hand in the archive aisles; his three clerks in the stacks, a shelf from the rolls
  // (REFINEMENT_1); the expedition's rearguard in the charter halls
  red: [[19, 5], [9, 4], [10, 6], [11, 2], [12, 9], [9, 8], [14, 5], [15, 6], [16, 3], [16, 7], [8, 5], [17, 2]],
};
export const KEEP = { blue: [1, 5], red: DESK };
