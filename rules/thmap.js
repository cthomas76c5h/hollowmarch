// Thale's exile: the upper ferry on the Hollow (Act II: docs/ACT_II_PLAN.md, "Thale's exile"). One grid, shared by the
// engine (MAPS.exile), the chapter (rules/campaign.js exile), the painted field (ferry.js) and the hub (exile.js), as
// avel-place.js is for Avel. The old Lord Chamberlain has kept a ferry nobody uses for twelve years, under the mountains where
// the river comes down; tonight the Ashen Hand have found him. The company takes him west along the bank road.
//   ~ the Hollow  M the mountains  - the bank road west  v the ferry-house  o the ferry landing  h the beacon hill
//   f alder and bracken  . meadow
export const ROWS = [
  '~~~~~~~~~~~~~~~~~MMM',
  '~~~~~~~~~~~~~~~~~~MM',
  'fff..f.....o...f.hMM',
  'f...ff..hh....ff..MM',
  '.f.......h.....f.vvM',
  '-----------------vvM',
  '.f..f....hhh...f..hM',
  'ff.....hhhhh.....hhM',
  'f..ff...hhh...ff.hhM',
  '..fff.......ffff.hMM',
  'ffff..ff..ffff..hMMM',
];
export const DEPLOY = {
  // the company round the ferry-house, where it spent the night
  blue: [[16, 5], [15, 5], [16, 4], [15, 4], [16, 6], [15, 6], [14, 5], [14, 4], [14, 6]],
  // the Ashen Hand: the first boat already over the river, and hunters down off the mountain path behind the house
  red: [[13, 2], [15, 3], [18, 7], [17, 8], [16, 9], [12, 8], [10, 3]],
};
export const KEEP = { blue: [0, 5], red: [18, 6] };
export const HOUSE = [17, 5]; // where Thale starts: his own door
export const EXIT = [[0, 4], [0, 5], [0, 6]]; // the bank road west, toward Crownfall
export const LANDING = [11, 2]; // where the Ashen Hand's ferry-loads come over (the rope, a find in the hub)
export const BEACON = [10, 7]; // the beacon on the hill (old Amos, a find in the hub)
export const BYRE = [16, 6]; // Thale's mule (a find in the hub)
export const PATH = [17, 9]; // the mountain path the hunters come down
