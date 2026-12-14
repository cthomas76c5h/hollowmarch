// The Square (Act III's first chapter: square.js; painted by throne.js drawSquare). The capital's square the next night, the hub's
// own ground (throne.js HUB_ROWS) with the palace gate standing open and the market's carts still out. Seraphine is
// in chains in the palace gateway; the way out is the west street, or, for a company the Hollow Folk trust, the
// water-road that comes up inside the well-head. The company comes in by the south street; the way out is the west.
/** R: the roofs of the houses either side and the palace's lower front, where only a flier can go (the Phase 3 audit:
 *  somewhere in Act III for a flier to be a flier). The ledge at [8, 2] is beside Seraphine's chains. */
export const ROWS = [
  '####################',
  '####################',
  'RRRRRRRRRooRRRRRRRRR',
  'RRRRooooooooooooRRRR',
  'RRRRooroooooorooRRRR',
  'RRRRooooooooooooRRRR',
  'RRRRooooorroooooRRRR',
  'oooooooooooooooooooo',
  'oooroooooooooooroooo',
  'oooooooooooooooooooo',
  '##########o#########',
];
export const SERA_AT = [9, 2]; // in the palace gateway, in chains, behind her guard
export const GATE = [10, 2]; // where Veyr's guard comes out of the palace
export const STREETS = { west: [0, 7], east: [19, 8] };
export const EXIT = [0, 8]; // the west street, the Rolls-house lane: the way out
export const WELL = [9, 6]; // the water-road, under the well-head
export const DEPLOY = {
  blue: [[10, 9], [9, 9], [11, 9], [8, 9], [12, 9], [10, 8], [9, 8], [11, 8], [7, 9], [13, 9], [8, 8], [12, 8]],
  // Veyr's captain on the steps and a guard in the gateway, holding the prisoner between them; the Palace Guard; the
  // Ashen Hand's bows; the watch's officer; on the well-head, a guard who doesn't know what's under it
  red: [[9, 3], [10, 2], [10, 4], [6, 5], [13, 5], [5, 3], [14, 3], [12, 6], [7, 7], [12, 7], [4, 5], [9, 6]],
};
export const KEEP = { blue: [10, 9], red: EXIT };
export const KEEP_WELL = { blue: [10, 9], red: WELL };
