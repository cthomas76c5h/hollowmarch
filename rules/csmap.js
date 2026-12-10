// Cassiel, Morna's great port (Act II: docs/ACT_II_PLAN.md). One grid per battle, shared by the engine (MAPS), the
// chapters (rules/campaign.js), the painted fields (cassiel.js) and the hub (morna.js), as rules/hwmap.js is for the
// Hollowwood.

// ---------------------------------------------------------------- the moneychangers' quarter (the chapter battle, and the hub)
// The vault on its hill in the north-east, behind walls, one gate at the top of one stair; the town below it; the quay and
// the harbour along the south. A battle of money: every counting house pays whoever holds it, every watch post hires.
//   # walls and warehouses  o flagstones (the plaza, the vault floor)  - streets, the stair, the quay  . yards
//   v counting houses (pay; the strongroom's two alcoves are v too)  F watch posts (hire)  C the vault's strongroom (Bain's keep)
//   h the vault hill (no horse climbs it)  T the sailors' chapel  ~ the harbour  = piers  f the old wood behind the town
export const ROWS = [
  'ff......###.########',
  'f.F...v.#..-#vooCov#',
  '....ooo..v#-#oooooo#',
  '.##.ooo...#-###o####',
  '...........-hhh-hhhh',
  '--------------------',
  '##..##-.#.v..-.##-##',
  '...v..-T#..#.F...v..',
  '--------------------',
  '~~==~~~~~=~~~~~~=~~~',
  '~~==~~~~~~~~~~~~~~~~',
];
export const DEPLOY = {
  // the company off the packet, on the west piers and the quay
  blue: [[2, 8], [3, 8], [1, 8], [4, 8], [2, 7], [0, 8], [5, 8], [0, 7], [1, 7]],
  // Bain in the strongroom, Ysolde on the vault gate, the sellswords through the town
  red: [[16, 1], [15, 3], [15, 4], [11, 3], [9, 4], [13, 7], [10, 7], [17, 5], [6, 3], [14, 5], [18, 7], [7, 5]],
};
export const KEEP = { blue: [3, 8], red: [16, 1] };
/** the strongroom's two alcoves: Bain's ledgers, and the hoard of Uncrowned Sovereigns. Room to carry one. */
export const LEDGERS = [13, 1], HOARD = [18, 1];
export const COUNTING = [[6, 1], [9, 2], [3, 7], [10, 6], [17, 7]];
export const HARBOUR_POST = [13, 7], HILL_POST = [2, 1];
/** the Hollow Folk's forest way (leverage from the Hollowwood): out of the old wood behind the town */
export const FOREST_WAY = [[0, 0], [1, 0], [0, 1], [1, 1]];

// ---------------------------------------------------------------- the harbour chain (Ysolde's battle)
// The quay below the town; the harbour; a stone mole out to the chain-house, where the winch raises the great chain
// across the harbour mouth. Veyr's marines come in by boat to take the sceptre. Hold the winch, and the chain comes up.
//   C the chain-house winch  o the mole (one tile wide)  = landing stages  d the beach under the wall  F the harbour watch post
export const CHAIN_ROWS = [
  '~~~~~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~==~##~~',
  '~~~~~~~~~~~oooooC#~~',
  '~~~~~~~~~~~o~~~~##~~',
  '~~~~~~~~~~~o==~~~~~~',
  '~~~~~~~~~~~o~~~~~~~~',
  '~==~~~~~~~~o~~~~~~dd',
  '--------------------',
  '##.F.###....###.....',
  '.....##..v..##....##',
];
export const CHAIN_DEPLOY = {
  blue: [[4, 8], [5, 8], [3, 8], [6, 8], [2, 8], [7, 8], [4, 9], [8, 8], [2, 9]],
  // the first boat has run up on the beach east of the quay: the marines come along the quay for the sceptre, and the
  // mole to the winch is open, for now (a mole corked from the start was never won: docs/CASSIEL_REVIEW.md)
  red: [[17, 8], [19, 8], [18, 7], [19, 7], [16, 9], [18, 9]],
};
export const CHAIN_KEEP = { blue: [3, 9], red: [19, 7] };
export const WINCH = [16, 3];
/** where the boats tie up */
export const STAGES = { mole: [12, 5], head: [13, 2], west: [1, 7], beach: [18, 7] };
