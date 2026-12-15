// The Twin Fords, expanded (docs/EXPANSION.md): Chapter 1's field at 36×26 (from 14×10), the prototype of the map
// standard (DIRECTION.md). The river Hollow down the middle with five crossings (the upstream ford, the old imperial
// bridge, the march's timber bridge, the ford below it, the southern shallows), the mill stream across the east bank,
// the march's keep and watch post on the west bank, the burning mill and the Pennants' camps on the east, the farms.
// Pure data (rules/wide.js); painted by fordwide.js. The prototype chapter (prototype.js) uses its own armies on it.
export const ROWS = [
  'ffff.............~~.................',
  'fff..............~~..............ff.',
  'fff..............ss.........v.....ff',
  'ffff........ff....~~................',
  'fff......F........~~..v.............',
  'fff....h..........~~...........ff...',
  'ffff..hh..........~~................',
  'fff......---------==------..........',
  'fff....--.........~~......----------',
  '......-....ff.....~~.......F........',
  '.....-......f.....~~...hM...........',
  '...F.-...........~~....hhh..........',
  '-----------------==------...........',
  '....-............~~......---....F...',
  '....-...........~~~.........--......',
  '....-.....f.....~~~~~~~~s~~~~s~~~~~~',
  '.....-v....f...~~............-......',
  '.....-.........ss............-...ff.',
  '....v-.........~~........v....-...f.',
  'fff..-.v.....f~~.....ff.......-.....',
  'ff..-........f~~......f.....v.--....',
  'fff.-.....hh..~~~...............--..',
  'ff..-h........sss.................--',
  'fff.-..........sss...............v..',
  'ff.-...........~~~............ff....',
  'fff-...........~~~.............f....',
];
export const TW = 36, TH = 26;
/** Chapter 1 (campaign.js smoke) was written on the 14×10 Ford (ford.js): the river between, the forts and the two
 *  cottages each where this valley has them */
export const XS = [5, 7, 9, 11, 13, 15, 18, 19, 22, 24, 26, 28, 31, 33];
export const YS = [2, 4, 6, 9, 11, 13, 16, 18, 21, 23];
export const MOVES = {
  '1,1': [9, 4], // the watch post: the mill-keeper's hut
  '2,5': [3, 11], // the march's keep
  '11,4': [27, 9], // Odo Brask's fort: the Pennant camp beyond the stone bridge
  '12,8': [32, 13], // the burnt chapel
  '8,0': [28, 2], // the miller's cottage
  '9,9': [25, 18], // the ferry-house
};
export const MOVED = { places: { 'A tin box in the alder roots': [12, 3] } };
export const DEPLOY = {
  // the company at the west bank's crossroads, a short march from both bridges; the Pennants across the water, holding
  // the stone bridge's far end, the hill, the timber bridge, and the mill road
  blue: [[12, 11], [10, 10], [11, 13], [13, 9], [9, 12], [14, 11]],
  red: [[27, 9], [21, 7], [23, 11], [19, 13], [25, 8], [22, 5], [26, 11], [20, 3]],
};
export const KEEP = { blue: [3, 11], red: [27, 9] };
export const PLACES = {
  '3,11': "The march's keep", '9,4': "The mill-keeper's hut", '22,4': 'The mill, burning', '28,2': "The miller's cottage", '27,9': "Odo Brask's fort",
  '32,13': 'The burnt chapel', '24,10': 'The hilltop cairn', '6,16': 'The hamlet', '28,20': 'A farmstead', '33,23': 'A farmstead', '25,18': 'The ferry-house',
  '18,7': 'The old bridge', '19,7': 'The old bridge', '17,12': "The march's bridge", '18,12': "The march's bridge", '17,2': 'The upper ford', '18,2': 'The upper ford',
  '14,22': 'The shallows', '15,22': 'The shallows', '16,22': 'The shallows', '24,15': 'The mill-stream ford', '29,15': 'The mill-stream ford',
};
