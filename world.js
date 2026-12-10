// The world of Avarre's border march, as one map. Act I of The Ash Crown happens across it.
// The map is laid down stroke by stroke below (every coast, river and road is placed by hand),
// then read as a grid of terrain letters. Gameplay reads the grid; the painter reads it too.
//
// Overworld letters:
//   .  grass        ,  meadow flowers   w  wheat           f  woods        F  old forest
//   h  hills        M  mountains (wall)  ~  water (wall)    s  ford         =  bridge
//   -  road         d  sand              r  ruin stones
//   places (stand on them to enter):  H Hollowmarch  T the Twin Fords  o the burnt mill  L Lamp safehouse
//   V a hamlet  S a Star shrine  R the Sunken Hand (a ruin)  G Greywater castle  C Crownfall  x a Pennant checkpoint

export const WW = 56, WH = 40;

/** The roads, as the waypoints they were laid along: the rules grid gets them in steps, the painter as curves. */
export const ROADS = [
  [[9, 6], [12, 8], [17, 10], [22, 12], [23, 13]],
  [[24, 16], [24, 18], [21, 21], [18, 24], [15, 27], [13, 29]],
  [[24, 18], [29, 20], [33, 23], [36, 25], [38, 26], [41, 26], [44, 25]],
];

function build() {
  const g = Array.from({ length: WH }, () => Array(WW).fill('.'));
  const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < WW && y < WH) g[y][x] = c; };
  const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(x + i, y + j, c); };
  const blob = (cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx + 0.5) + (y * y) / (ry * ry + 0.5) <= 1) set(cx + x, cy + y, c); };
  const path = (pts, c, wdt = 1) => {
    for (let k = 0; k + 1 < pts.length; k++) {
      let [x0, y0] = pts[k]; const [x1, y1] = pts[k + 1];
      while (x0 !== x1 || y0 !== y1) { // grid steps: horizontal first when farther that way
        for (let j = 0; j < wdt; j++) set(x0, y0 + j, c);
        if (Math.abs(x1 - x0) >= Math.abs(y1 - y0)) x0 += Math.sign(x1 - x0); else y0 += Math.sign(y1 - y0);
      }
      for (let j = 0; j < wdt; j++) set(x1, y1 + j, c);
    }
  };

  // ---- the sea: the western coast and the southern bay
  path([[0, 18], [2, 20], [3, 24], [2, 28], [4, 31], [8, 34], [14, 36], [22, 37], [30, 39]], '~', 1);
  for (let y = 18; y < WH; y++) for (let x = 0; x < WW; x++) { if (g[y][x] === '~') { for (let k = x - 1; k >= 0; k--) g[y][k] = '~'; break; } }
  for (let y = 34; y < WH; y++) for (let x = 0; x < 34; x++) { const edge = y >= 37 ? 30 : y >= 36 ? 22 : y >= 35 ? 14 : 8; if (x < edge + (y - 34) * 3) g[y][x] = '~'; }
  path([[1, 19], [2, 21], [3, 25], [2, 28], [4, 31], [8, 33], [14, 35], [22, 36], [30, 38]], 'd'); // the strand

  // ---- the north: Hollowmarch's woods, older forest to the west, hills and mountains to the north-east
  blob(6, 4, 6, 4, 'F'); blob(3, 11, 4, 3, 'F'); blob(16, 3, 4, 2, 'f'); blob(13, 9, 3, 2, 'f'); blob(25, 5, 5, 3, 'f'); blob(30, 9, 3, 2, 'f');
  rect(40, 0, 16, 3, 'M'); blob(48, 5, 7, 3, 'M'); blob(38, 3, 4, 2, 'h'); blob(44, 9, 5, 2, 'h'); blob(52, 11, 3, 2, 'M');
  blob(11, 5, 3, 2, ','); blob(19, 8, 2, 1, ',');
  rect(8, 7, 5, 2, 'w'); // Hollowmarch's fields

  // ---- the river Hollow: out of the mountains, across the march, into the sea. Two fords at the crossing.
  const river = [[55, 12], [50, 13], [44, 12], [38, 13], [33, 13], [28, 14], [24, 14], [20, 13], [15, 14], [10, 14], [6, 15], [2, 16], [0, 17]];
  path(river, '~', 2);
  set(23, 14, 's'); set(23, 15, 's'); set(24, 14, 's'); set(24, 15, 's');
  set(8, 14, 'r'); set(8, 15, 'r'); // a fallen bridge in the west: impassable rubble in the water
  g[14][8] = '~'; g[15][8] = '~';

  // ---- the south: farmland and the Greywater road; the Spine mountains to the east with one pass
  rect(14, 19, 6, 3, 'w'); rect(26, 22, 5, 3, 'w'); rect(10, 30, 4, 2, 'w');
  blob(7, 22, 3, 3, 'F'); blob(6, 21, 2, 2, 'F'); // the old forest of the Sunken Hand
  blob(22, 27, 3, 2, 'f'); blob(30, 31, 3, 2, 'f'); blob(18, 32, 2, 1, 'f');
  blob(27, 18, 3, 1, 'h'); blob(16, 25, 2, 1, 'h');
  for (let y = 15; y < 37; y++) { const x = 38 + Math.round(Math.sin(y / 4) * 1.5); set(x, y, 'M'); set(x + 1, y, 'M'); set(x - 1, y, y % 3 ? 'h' : 'M'); }
  // the east: Crownfall vale, rolling hills and the far woods
  blob(47, 22, 3, 2, 'h'); blob(51, 30, 3, 3, 'f'); blob(44, 34, 4, 2, 'h'); blob(53, 18, 2, 3, 'M'); rect(44, 26, 4, 2, ',');
  path([[54, 24], [50, 26], [47, 30], [49, 35], [46, 39]], '~'); // a stream through the vale

  // ---- roads: Hollowmarch to the fords, the fords to Greywater, the branch to the pass and Crownfall
  for (const r of ROADS) path(r, '-');
  set(38, 26, 'x'); set(37, 26, '-'); set(39, 26, '-'); set(38, 25, 'M'); set(38, 27, 'M');

  for (let y = 36; y < WH; y++) for (let x = 36; x <= 40; x++) set(x, y, 'M'); // the Spine runs into the sea
  set(47, 31, '='); // a footbridge over the vale stream

  // ---- the hidden valley behind the north-east mountains, where the city with no name is (explore.js)
  rect(47, 2, 8, 4, '.'); rect(48, 1, 6, 1, '.'); set(49, 2, ','); set(53, 4, ',');

  // ---- places
  const P = { H: [9, 5], T: [23, 12], o: [27, 16], L: [19, 21], V: [31, 20], S: [37, 4], R: [6, 23], G: [13, 30], C: [45, 25], x: [38, 26] };
  for (const [c, [x, y]] of Object.entries(P)) set(x, y, c);
  set(46, 32, 'V'); set(15, 33, 'V'); set(44, 9, 'S');
  set(27, 38, 'r'); // the second lock-house, on a rock in the sea at the end of Bryony Marrow's water-road (lockhouse.js)
  set(38, 37, 'r'); // a cave in the Spine, sealed in the rock above the strand: only the Lamplighter's Lantern finds the way (explore.js)
  return g.map((r) => r.join(''));
}
export const WORLD = build();

export const at = (x, y) => (x < 0 || y < 0 || x >= WW || y >= WH ? 'M' : WORLD[y][x]);

/** Places: what standing on each one does. Keys are "x,y". */
export const PLACES = {
  '9,5': { id: 'hollowmarch', name: 'Hollowmarch', kind: 'village' },
  '23,12': { id: 'fords', name: 'The Twin Fords', kind: 'battle', chapter: 'smoke' },
  '27,16': { id: 'mill', name: 'The burnt mill', kind: 'event' },
  '19,21': { id: 'lamp', name: 'A Lamp safehouse', kind: 'event' },
  '31,20': { id: 'hamlet-east', name: 'Wennick hamlet', kind: 'village' },
  '37,4': { id: 'shrine-north', name: 'The cliff shrine', kind: 'event' },
  '44,9': { id: 'shrine-hill', name: 'A hill shrine', kind: 'event' },
  '6,23': { id: 'hand', name: 'The Sunken Hand', kind: 'ruin' },
  '13,30': { id: 'greywater', name: 'Greywater', kind: 'battle', chapter: 'greywater' },
  '45,25': { id: 'crownfall', name: 'Crownfall Vale', kind: 'battle', chapter: 'crownfall' },
  '38,26': { id: 'checkpoint', name: 'The Spine checkpoint', kind: 'gate' },
  '20,35': { id: 'cassiel', name: 'The Morna packet', kind: 'village' }, // Act II: the boat to Cassiel, once the Hollow Folk are west (morna.js)
  '4,21': { id: 'hollowwood', name: 'The Hollowwood', kind: 'village' },
  '28,0': { id: 'capital', name: 'The King\'s Road', kind: 'village' }, // Act II's last chapter: the capital, once any two regions are done (capital.js)
  '55,23': { id: 'avel', name: 'The Avel road', kind: 'village' }, // Act II: the charter city's ruins, once Cassiel's chain is up (charter.js) // Act II: the old forest road's end, the forty-seventh village (hollowfolk.js)
  '46,32': { id: 'hamlet-vale', name: 'Ashby in the vale', kind: 'village' },
  '42,27': { id: 'gibbet', name: 'A rise over the road', kind: 'event' },
  '51,22': { id: 'boundary', name: 'An old stone', kind: 'event' },
  '15,33': { id: 'hamlet-coast', name: 'Greywater point', kind: 'village' },
  // hidden: on no map of the march (explore.js). secret: the id the map keeps when one is found
  '9,13': { id: 'please-stones', name: 'The Please Stones', kind: 'hidden', hidden: true, secret: 'stones' },
  '50,4': { id: 'wellcity', name: 'The city with no name', kind: 'hidden', hidden: true },
  '8,20': { id: 'court', name: 'A hollow oak', kind: 'hidden', hidden: true },
  '3,7': { id: 'ring', name: 'A ring of mushrooms', kind: 'hidden', hidden: true },
  '15,24': { id: 'hats', name: 'The Hill of Lost Hats', kind: 'hidden', hidden: true },
  '26,36': { id: 'bell', name: 'The bell in the shallows', kind: 'hidden', hidden: true },
  '16,35': { id: 'lockdoor', name: 'A door in the cliff', kind: 'hidden', hidden: true }, // the lock-house under the cliff, for whoever has the pedlar's map (lockhouse.js)
  '27,38': { id: 'lock2', name: 'The second lock-house', kind: 'hidden', hidden: true }, // at the end of the water-road
  '38,37': { id: 'lampcave', name: 'A cave in the Spine', kind: 'hidden', hidden: true },
  '46,16': { id: 'exile', name: 'The upper ferry', kind: 'hidden', hidden: true }, // Thale's exile: a ferry nobody uses, found by following evidence (exile.js)
};

/** Who can walk where. Fords open once the Twin Fords are won; the checkpoint once Greywater has fallen. */
export function walkable(c, flags) {
  if (c === '~' || c === 'M') return false;
  if (c === 's') return !!flags.smoke;
  if (c === 'x') return !!flags.greywater;
  return true;
}

/** Regions set the strength of the Grey Pennant bands met on the road. */
export function regionOf(x, y) {
  if (x >= 47 && y <= 6) return { name: 'the hidden valley', level: 3 };
  if (y < 14) return { name: 'the march', level: 1 };
  if (x > 39) return { name: 'Crownfall vale', level: 4 };
  if (x < 11 && y > 18) return { name: 'the old forest', level: 4 };
  return { name: 'the Greywater road', level: 2 };
}

/** Where bands of Grey Pennants camp. They chase the company when it comes near. */
export const BANDS = [
  { id: 'b1', at: [17, 4], home: 'north', size: 3 },
  { id: 'b3', at: [21, 25], home: 'south', size: 4, still: true }, // Ide Carrow waits on her road; she never chases
  { id: 'b4', at: [29, 27], home: 'south', size: 5 },
  { id: 'b5', at: [10, 26], home: 'forest', size: 5 },
  { id: 'b6', at: [33, 33], home: 'south', size: 5 },
  { id: 'b7', at: [43, 29], home: 'vale', size: 4 }, // Veyrian deserters in a sheepfold below the vale road, once Greywater falls
  { id: 'b8', at: [6, 26], home: 'hollow', size: 4, still: true },
  { id: 'b10', at: [16, 35], home: 'lock', size: 4, still: true }, // never on the road: Bryony Marrow's smugglers, met at the lock-house's far door (lockhouse.js)
  { id: 'b9', at: [24, 35], home: 'coast', size: 4, still: true }, // Act II: Corlis's old company on the strand road, hired by Bain (morna.js), once the Folk are west // Act II: the Ashen outriders on the old forest road (hollowfolk.js), once the company has left home
  { id: 'b11', at: [53, 22], home: 'avel', size: 4, still: true },
  { id: 'b12', at: [47, 18], home: 'exile', size: 3, still: true }, // Act II: bounty men on the river road with the Chancellor's bill for Thale (exile.js), once the ferry is a lead // Act II: the Avel road's guides, hired by the Ashen Hand (charter.js), once the harbour chain is up
];
