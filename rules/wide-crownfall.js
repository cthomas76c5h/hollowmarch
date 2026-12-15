// Crownfall Vale, expanded (docs/EXPANSION.md): Chapter 3's field, Act I's last battle, at 44×30 (from 20×11).
// The same vale at noon: the Avarran castle on the west that the march must hold; the river out of the gorge with its
// three crossings (the imperial bridge in the north under the old watchtower, the ford in the middle, the timber bridge
// on the valley road); the fallen head of Crownfall in the meadow; Veyr's vanguard round the princess's pavilion; the
// lilac wall of the Spine in the north with the shepherds' pass in it. New ground: the vale's west road and its crofts,
// the south of the vale (Ashby's land), Veyr's rear and its road from the east pass, the woods and hills between.
// Three fronts: the north (the pass and the imperial bridge), the middle (the ford and the head), the south (the valley
// bridge and the farms). Pure data (rules/wide.js); painted by crownwide.js.

export const ROWS = [
  '^^MMM^^MMM^^MM.-..MM^^MMM~~MMM^^MMM^^M-.^^MM',
  'MMMMMMMMMMMMMM.-..MMMMMMM~~MMMMMMMMMMM-.MMMM',
  'MMMMMMMMMMMMMM.-.........~~.....MMMMMM-.MMMM',
  'MMM............-.........~~...........-.MMMM',
  'M.........h....-..ff....~~............-...MM',
  'fff.........v..-..ff....~~............-....M',
  'fff........h.h.-........~~........v..-.....M',
  'fff............-........~~.ff.......-....ff.',
  '.ffh...........-..h.....~~.ff.......-....ff.',
  '.ff............-----F---==----.....-ff......',
  '.ff...........-........~~.....-....-ff......',
  '.ff...#######.-........~~......-..-.ff......',
  '......#.....#.-........~~......-.-..........',
  '......#.....#.-.......~~...F...--...........',
  '......#..C...------...~~.....-..........fff.',
  '......#.....#......--ss------..-.....h..fff.',
  '......#.....#........~~.rr.....-........fff.',
  '......#######.-......~~..r......-...........',
  'fff...........-.h....~~.........-h.h........',
  'fff...........v..h...~~...h......-v.........',
  'fff..ff.......-.....~~.ff........h.h........',
  '.....ff.......-.....~~............h---------',
  '--------------------==------------..........',
  '....................~~......................',
  '.......fff..........~~.....h................',
  '....v..fff.........~~...v...h.........ffff..',
  '................ff.~~........fff......ffff..',
  '..........fff...ff.~~........fff......ffff..',
  '..........fff...ff.~~.......................',
  '...................~~.......................',
];
export const TW = 44, TH = 30;
/** old column / row -> new. Chosen round the head of Crownfall, so the sisters' scene (game.js HEAD_SEATS, HEAD_VIEW,
 *  in fractions of the old tiles) sits round the head as before; everything else the chapter names moves by name below */
export const XS = [0, 3, 5, 7, 9, 11, 14, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27, 29, 31, 33];
export const YS = [0, 4, 8, 13, 13, 14, 15, 16, 17, 22, 26];
export const MOVES = {
  '6,1': [12, 5], // the border shepherds' croft, under the pass
  '7,7': [14, 19], // the old watch house, south of the castle
  '2,10': [4, 25], // a croft on the west road
  '12,10': [24, 25], // Ashby's lower farm
  '16,2': [34, 6], // the Veyrian deserter's farm
  '16,8': [34, 19], // the hilltop shrine
  '11,6': [21, 15], // the ford (the meltwater takes it: vale.js flood)
  '9,3': [20, 9], '7,2': [18, 8], '10,3': [21, 10], // the old watchtower and its ground (game.js SURVEY)
  '8,0': [15, 4], // out of the shepherds' pass: Veyr's riders, and Vantry's
  '0,9': [0, 21], // the west road, under the castle: Veyr's foot
  '1,7': [0, 14], // the sheep-track behind the castle (the horn; the deserters, game.js HIRED)
};
export const MOVED = {
  shifts: { flood: [[21, 15], [22, 15]] }, // the ford is two tiles across now: the meltwater takes both
  survey: [[20, 9], [18, 8], [21, 10]],
};
export const DEPLOY = {
  // inside the castle round the keep, and one in the gate
  blue: [[9, 14], [8, 13], [10, 13], [8, 15], [10, 15], [7, 14], [11, 14], [9, 12], [9, 16], [12, 14]],
  // round the princess's pavilion, kept packed (spread out, Veyr reaches the castle faster and the company's wins halve)
  red: [[27, 13], [26, 12], [28, 12], [26, 13], [28, 13], [26, 14], [27, 14], [28, 14], [27, 12], [29, 13]],
};
export const KEEP = { blue: [9, 14], red: [27, 13] };
export const PLACES = {
  '9,14': 'The castle keep', '12,14': 'The castle gate', '27,13': "The princess's pavilion", '24,9': 'The imperial bridge', '25,9': 'The imperial bridge',
  '21,15': 'The ford', '22,15': 'The ford', '20,22': 'The valley bridge', '21,22': 'The valley bridge', '20,9': 'The old watchtower',
  '24,16': 'The head of Crownfall', '25,16': 'The crown of Crownfall', '25,17': 'The crown of Crownfall', '15,0': "The shepherds' pass", '15,4': "The mouth of the shepherds' pass", '0,21': 'The west road',
  '38,0': 'The east pass', '0,14': 'The sheep-track', '12,5': 'Border shepherds', '14,19': 'The old watch house', '34,6': 'A Veyrian deserter', '34,19': 'A hilltop shrine',
  '4,25': 'A croft on the west road', '24,25': "Ashby's lower farm",
};
