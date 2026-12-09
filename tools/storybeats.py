# Captures storybeats/: every page of each scene below, from the running game. Run: python tools/storybeats.py
# Story beats as visual-novel frames: every page of each scene, fully typed, saved per scene.
import os, shutil, json
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'storybeats') + os.sep
for d in os.listdir(ROOT):
    pth = os.path.join(ROOT, d)
    if os.path.isdir(pth): shutil.rmtree(pth)
ST = {0: {}, 1: {'smoke': True}, 2: {'smoke': True, 'greywater': True}, 3: {'smoke': True, 'greywater': True, 'crownfall': True}}
RICH = {  # a battle history: Greywater just won, and what happened in it
  'battles': 5, 'wins': 5, 'losses': 0, 'streak': 4, 'kills': {}, 'firsts': {'garranSavedWren': 5, 'corlisFellPennant': 5, 'villageLost': 5, 'wrenCloseCall': 5, 'corlisSavedMaud': 5},
  'visited': {'The gate-stone': 'Tamsin Hale'},
  'healedLow': {'Maud Fenner': 5}, 'fell': {'Corlis': 1},
  'last': {'n': 5, 'kind': 'chapter', 'id': 'greywater', 'won': True, 'flawless': False, 'fell': ['Corlis'], 'closeCalls': ['Wren'], 'razed': 1, 'kills': {},
           'firsts': ['garranSavedWren', 'corlisFellPennant', 'corlisSavedMaud'], 'healedLow': [['Brother Ansel', 'Maud Fenner']]}}
def hurt(fell=None, mended=None):  # a battle history in which one person fell, or was pulled back from the edge
    last = {**RICH['last'], 'fell': [fell] if fell else [], 'healedLow': [['Brother Ansel', mended]] if mended else []}
    return {**RICH, 'fell': {fell: 1} if fell else {}, 'healedLow': {mended: 5} if mended else {}, 'last': last}
FLAWLESS = {**RICH, 'firsts': {}, 'healedLow': {}, 'fell': {}, 'last': {**RICH['last'], 'flawless': True, 'fell': [], 'closeCalls': [], 'razed': 0, 'firsts': [], 'healedLow': []}}
# (folder, kind, args)
SCENES = [
  # ---- home, before the smoke: hearing day (rooms.js, HOLLOW)
  ('hollowmarch-hearing-day', 'room', {'room': 'hollowmarch', 'stage': 0}),
  ('hollowmarch-garrans-step', 'room', {'room': 'hollowmarch', 'stage': 0, 'found': {'hm0': 1}, 'stand': [5, 12], 'face': [-1, 0]}),
  ('hollowmarch-the-tally-post', 'room', {'room': 'hollowmarch', 'stage': 0, 'found': {'hm0': 1}, 'stand': [8, 8], 'face': [0, -1]}),
  ('hollowmarch-the-sealed-hall', 'room', {'room': 'hollowmarch', 'stage': 0, 'found': {'hm0': 1}, 'stand': [12, 5], 'face': [0, -1]}),
  ('hollowmarch-the-hearing', 'room', {'room': 'hollowmarch', 'stage': 0, 'found': {'hm0': 1}, 'stand': [11, 10], 'face': [0, -1]}),
  ('band-jory-on-the-road-home', 'ambush', {'stage': 1}),
  ('hollowmarch-after-the-fords', 'place', {'at': [9, 5], 'stage': 1, 'roster': {'Maud Fenner': {'level': 3}}}),
  ('camp-a-good-step', 'camp', {'id': 'indoors', 'stage': 1}),
  ('camp-the-knee', 'camp', {'id': 'knee', 'stage': 1}),
  ('camp-river-weed', 'camp', {'id': 'stew', 'stage': 1}),
  ('camp-the-buckle', 'camp', {'id': 'buckle', 'stage': 1, 'mood': 'day'}),
  ('camp-the-rye-loaf', 'camp', {'id': 'loaf', 'stage': 1}),
  ('camp-three-sentences', 'camp', {'id': 'unsaid', 'stage': 1, 'mood': 'deep'}),
  ('lamp-it-was-the-ninth', 'place', {'at': [19, 21], 'stage': 2}),
  ('sunken-hand-the-forest-still-counts-you', 'place', {'at': [6, 23], 'stage': 2}),
  ('wennick-what-keeping-yourselves-costs', 'place', {'at': [31, 20], 'stage': 2, 'bands': 2}),
  ('ashby-the-widows-coat', 'place', {'at': [46, 32], 'stage': 2}),
  ('camp-thirty-eight', 'camp', {'id': 'forty', 'stage': 2}),
  ('camp-misspelt', 'camp', {'id': 'gatestone', 'stage': 2, 'mood': 'day'}),
  ('camp-the-queen-of-ash', 'camp', {'id': 'cards', 'stage': 2}),
  ('camp-eleven-twelve', 'camp', {'id': 'eleven', 'stage': 2, 'mood': 'deep'}),
  ('camp-what-it-takes-to-start', 'camp', {'id': 'start', 'stage': 2}),
  ('camp-with-me', 'camp', {'id': 'first', 'stage': 2}),
  ('camp-ysolde-held-the-street', 'camp', {'id': 'street', 'stage': 2}),
  ('camp-the-chapel-gate', 'camp', {'id': 'chapel', 'stage': 2, 'mood': 'day'}),
  ('after-greywater-hew-garrow', 'road', {'stage': 2, 'chron': RICH, 'id': 'hew', 'before': [[None, 'Greywater has fallen. The Spine checkpoint stands unguarded, and beyond it, Crownfall vale.']]}),
  ('after-battle-not-five', 'camp', {'id': 'saved', 'stage': 2, 'chron': RICH}),
  ('after-battle-the-burned-village', 'camp', {'id': 'burned', 'stage': 2, 'chron': RICH}),
  ('after-battle-maud-mended', 'camp', {'id': 'mended:Maud Fenner', 'stage': 2, 'chron': RICH}),
  ('after-battle-corlis-on-a-door', 'camp', {'id': 'fell:Corlis', 'stage': 2, 'chron': RICH}),
  ('after-battle-garran-will-not-be-carried', 'camp', {'id': 'fell:Sir Garran Vale', 'stage': 2, 'chron': hurt(fell='Sir Garran Vale')}),
  ('after-battle-write-down-that-i-was-frightened', 'camp', {'id': 'fell:Tamsin Hale', 'stage': 2, 'chron': hurt(fell='Tamsin Hale')}),
  ('after-battle-it-was-a-good-door', 'camp', {'id': 'fell:Old Nan Ebbe', 'stage': 2, 'chron': hurt(fell='Old Nan Ebbe')}),
  ('after-battle-ansel-gives-instructions', 'camp', {'id': 'fell:Brother Ansel', 'stage': 2, 'chron': hurt(fell='Brother Ansel')}),
  ('after-battle-resting-his-eyes', 'camp', {'id': 'mended:Sir Garran Vale', 'stage': 2, 'chron': hurt(mended='Sir Garran Vale')}),
  ('after-battle-you-missed-one', 'camp', {'id': 'mended:Tamsin Hale', 'stage': 2, 'chron': hurt(mended='Tamsin Hale')}),
  ('after-battle-you-crossed-the-whole-field', 'camp', {'id': 'guard', 'stage': 2, 'chron': RICH}),
  ('camp-the-mill-wheel', 'camp', {'id': 'wheel', 'stage': 2, 'found': {'wheel': 1}}),
  ('camp-deal-me-in', 'camp', {'id': 'cards-again', 'stage': 2, 'chron': RICH, 'talks': {'cards': 1, 'hew': 1}}),
  ('camp-outranked', 'camp', {'id': 'ledger', 'stage': 2, 'roster': {'Maud Fenner': {'level': 6}}, 'mood': 'day'}),
  ('camp-what-odo-said', 'camp', {'id': 'count', 'stage': 2, 'chron': RICH, 'bands': 3}),
  ('after-battle-everyone-walked-home', 'camp', {'id': 'walked', 'stage': 2, 'chron': FLAWLESS}),
  # ---- the bands: who they are, the company's answer, and what it leaves behind
  ('band-odos-foragers', 'band', {'id': 'b1', 'stage': 0, 'choose': 'give them food'}),
  ('camp-two-days-of-bread', 'camp', {'id': 'jory', 'stage': 1, 'fates': {'b1': 'fed'}}),
  ('hollowmarch-harvest-hands', 'place', {'at': [9, 5], 'stage': 1, 'fates': {'b1': 'fed', 'b4': 'joined'}}),
  ('band-ide-carrow', 'band', {'id': 'b3', 'stage': 1, 'choose': 'leave them'}),
  ('camp-the-points-pennants', 'camp', {'id': 'carrow', 'stage': 1, 'fates': {'b3': 'spared'}}),
  ('band-ide-carrow-ordered-off', 'band', {'id': 'b3', 'stage': 1, 'choose': 'order them'}),
  ('greywater-point-after-carrow-left', 'place', {'at': [15, 33], 'stage': 2, 'fates': {'b3': 'driven'}}),
  ('camp-now-we-do', 'camp', {'id': 'carrow-broken', 'stage': 2, 'fates': {'b3': 'driven'}}),
  ('band-the-old-road-guard', 'band', {'id': 'b4', 'stage': 1, 'choose': 'Garran speaks'}),
  ('camp-we-can-hear-you-fenner', 'camp', {'id': 'tolley', 'stage': 2, 'fates': {'b4': 'joined'}}),
  ('band-the-ferrier', 'band', {'id': 'b5', 'stage': 1}),
  ('camp-the-ones-with-reasons', 'camp', {'id': 'ferrier', 'stage': 1, 'fates': {'b5': 'beaten'}, 'mood': 'deep'}),
  ('sunken-hand-the-children-came-home', 'place', {'at': [6, 23], 'stage': 2, 'fates': {'b5': 'beaten'}}),
  ('band-the-carts-from-avel-road', 'band', {'id': 'b6', 'stage': 1, 'choose': 'send them'}),
  ('wennick-once-is-enough', 'place', {'at': [31, 20], 'stage': 2, 'fates': {'b6': 'sent'}}),
  ('camp-a-thin-pot', 'camp', {'id': 'carts-sent', 'stage': 2, 'fates': {'b6': 'sent'}}),
  ('camp-there-were-children', 'camp', {'id': 'carts', 'stage': 2, 'fates': {'b6': 'beaten'}}),
  # ---- the siege of Greywater: the bridge up, three ways in, and what the camp says about each
  ('siege-the-bridge-is-up', 'battle', {'stage': 1, 'step': 'intro'}),
  ('siege-the-sluice-gate', 'battle', {'stage': 1, 'step': 'sluice'}),
  ('siege-turn-a-coin-over', 'battle', {'stage': 1, 'step': 'turncoat'}),
  ('siege-after-dunmore', 'camp', {'id': 'dunmore', 'stage': 2, 'extra': {'greywaterHow': 'turncoat'}}),
  ('siege-after-the-mud', 'camp', {'id': 'sluice', 'stage': 2, 'extra': {'greywaterHow': 'sluice'}}),
  ('siege-after-the-waiting', 'camp', {'id': 'waited', 'stage': 2, 'extra': {'greywaterHow': 'sortie'}, 'mood': 'deep'}),
  # ---- Crownfall: Seraphine, and the three ways Act I can end
  ('mill-the-wheel-goes-back-up', 'place', {'at': [27, 16], 'stage': 2}),
  ('mill-for-whoever-is-hungry', 'place', {'at': [27, 16], 'stage': 2, 'found': {'wheel': 1, 'millTurning': 1}}),
  ('spine-the-painted-board', 'place', {'at': [38, 26], 'stage': 2}),
  ('vale-the-gibbet', 'place', {'at': [42, 27], 'stage': 2}),
  ('vale-the-boundary-stone', 'place', {'at': [51, 22], 'stage': 2}),
  ('crownfall-the-word-on-the-crown', 'place', {'at': [45, 25], 'stage': 2}),
  ('crownfall-under-a-flag-of-truce', 'vale', {'stage': 2, 'step': 'intro'}),
  ('crownfall-through-her-guard', 'vale', {'stage': 2, 'step': 'parley'}),
  ('crownfall-you-held', 'vale', {'stage': 2, 'step': 'held'}),
  ('crownfall-well-struck', 'vale', {'stage': 2, 'step': 'fell'}),
  ('camp-odile-fane', 'camp', {'id': 'odile', 'stage': 3, 'extra': {'crownfallHow': 'parley'}}),
  ('camp-who-cuts-your-hair', 'camp', {'id': 'veyr', 'stage': 3, 'extra': {'crownfallHow': 'parley'}}),
  ('hollowmarch-so-you-could-choose', 'place', {'at': [9, 5], 'stage': 3, 'extra': {'crownfallHow': 'parley'}}),
  ('hollowmarch-the-gate', 'room', {'room': 'hollowmarch', 'stage': 3, 'found': {'courtIn': 1}, 'extra': {'crownfallHow': 'parley'}, 'leave': True, 'choose_first': True}),
  ('camp-the-song-about-the-silver-hand', 'camp', {'id': 'heir', 'stage': 2}),
  ('camp-lost-with-all-hands', 'camp', {'id': 'pilgrimage', 'stage': 2}),
  # ---- the unmapped march: what the company knows, the secret ways round the gates, and the places on no map
  ('map-what-the-company-knows', 'view', {'at': [9, 5], 'stage': 0, 'fog': True}),
  ('map-the-edge-of-the-known', 'view', {'at': [20, 10], 'stage': 0, 'fog': True, 'look': [[14, 8], [20, 10]]}),
  ('secret-the-mushroom-ring', 'place', {'at': [3, 7], 'stage': 0}),
  ('secret-the-please-stones', 'place', {'at': [9, 13], 'stage': 0}),
  ('early-greywater-not-yet', 'place', {'at': [13, 30], 'stage': 0, 'found': {'stones': 1}}),
  ('secret-the-goat', 'place', {'at': [44, 9], 'stage': 1}),
  ('secret-the-city-with-no-name', 'place', {'at': [50, 4], 'stage': 2, 'found': {'goat': 1}}),
  ('early-crownfall-sheep-in-its-ear', 'place', {'at': [45, 25], 'stage': 1, 'found': {'goat': 1, 'wellcity': 1, 'weir': 1}}),
  ('secret-the-hollow-oak-closed', 'place', {'at': [8, 20], 'stage': 1}),
  ('secret-the-court-under-the-leaves', 'place', {'at': [8, 20], 'stage': 2, 'fates': {'b5': 'beaten'}}),
  ('secret-the-hill-of-lost-hats', 'place', {'at': [15, 24], 'stage': 2}),
  ('secret-the-drowned-bell', 'place', {'at': [26, 36], 'stage': 1}),
  ('map-the-companys-map', 'view', {'at': [24, 18], 'stage': 2, 'fog': True, 'map': True, 'found': {'stones': 1, 'goat': 1, 'wellcity': 1, 'weir': 1, 'ring': 1, 'bell': 1},
    'look': [[9, 5], [14, 8], [20, 10], [23, 12], [9, 13], [9, 17], [6, 22], [24, 16], [27, 16], [24, 18], [21, 21], [19, 21], [18, 24], [15, 27], [13, 30], [15, 33], [26, 36], [29, 20], [31, 20], [33, 23], [3, 7], [30, 6], [37, 4], [44, 9], [51, 8], [50, 4], [48, 12], [48, 15], [46, 20], [45, 25], [24, 25], [33, 31]]}),
  # ---- inside: the city with no name, and the court under the leaves (rooms.js)
  ('city-through-the-gate', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1}}),
  ('city-the-lamplighter', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'stand': [10, 7], 'face': [0, -1], 'npc': ['lamplighter', 10, 6]}),
  ('city-the-well', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'stand': [13, 11], 'face': [0, -1]}),
  ('city-the-benches', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'stand': [10, 9], 'face': [0, -1]}),
  ('city-the-wheel-and-the-weir', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'stand': [16, 10], 'face': [0, -1]}),
  ('city-the-name-cut-away', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'stand': [12, 6], 'face': [0, -1]}),
  ('city-the-stone-cat', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'stand': [13, 4], 'face': [0, -1]}),
  ('city-the-star-cloth', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'stand': [4, 5], 'face': [0, -1]}),
  ('city-a-thousand-year-honey', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'stand': [22, 4], 'face': [0, -1]}),
  ('city-the-harp', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'stand': [22, 14], 'face': [1, 0]}),
  ('city-chalk-on-the-wall', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'stand': [3, 14], 'face': [-1, 0]}),
  ('city-a-little-bed', 'room', {'room': 'city', 'stage': 2, 'found': {**{'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'lampq': 1}, 'stand': [4, 15], 'face': [1, 0]}),
  ('city-the-dark-lamp-lit', 'room', {'room': 'city', 'stage': 2, 'found': {**{'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'lampq': 1, 'glass': 1}, 'stand': [23, 9], 'face': [0, -1]}),
  ('city-the-one-who-is-answered', 'room', {'room': 'city', 'stage': 2, 'found': {**{'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'lampq': 1, 'glass': 1, 'lit': 1}, 'stand': [25, 8], 'face': [0, -1]}),
  ('city-the-lamplighters-lantern', 'room', {'room': 'city', 'stage': 2, 'found': {**{'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'lampq': 1, 'glass': 1, 'lit': 1}, 'stand': [25, 9], 'face': [1, 0]}),
  ('city-the-overlook', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1, 'flow': 1}, 'stand': [2, 9], 'face': [-1, 0]}),
  ('city-the-street-of-doors-drains', 'room', {'room': 'city', 'stage': 2, 'found': {'goat': 1, 'wellcity': 1, 'cityIn': 1, 'flow': 1, 'wheeled': 1}, 'stand': [16, 10], 'face': [0, -1]}),
  ('city-the-wick-room', 'room', {'room': 'city', 'stage': 2, 'found': {**{'goat': 1, 'wellcity': 1, 'cityIn': 1}, 'lampq': 1, 'glass': 1, 'lit': 1, 'lamp': 1}, 'stand': [25, 9], 'face': [0, 1]}),
  ('court-under-the-leaves', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}}),
  ('court-we-pay-our-debts', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}, 'found': {'courtIn': 1}, 'stand': [13, 2], 'face': [-1, 0]}),
  ('court-the-bread-throne', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}, 'found': {'courtIn': 1}, 'stand': [10, 3], 'face': [0, -1]}),
  ('court-the-counting-wall', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}, 'found': {'courtIn': 1}, 'stand': [4, 4], 'face': [0, -1]}),
  ('court-the-pool', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}, 'found': {'courtIn': 1}, 'stand': [16, 5], 'face': [0, -1]}),
  ('court-the-jug', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}, 'found': {'courtIn': 1}, 'stand': [9, 8], 'face': [-1, 0]}),
  ('court-a-twist-of-reed', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}, 'found': {'courtIn': 1}, 'stand': [6, 10], 'face': [0, -1]}),
  ('court-the-very-small-door', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}, 'found': {'courtIn': 1}, 'stand': [7, 9], 'face': [0, -1]}),
  ('court-one-song', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}, 'found': {'courtIn': 1}, 'stand': [14, 11], 'face': [1, 0]}),
  ('court-not-yet', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}, 'found': {'courtIn': 1}, 'stand': [20, 8], 'face': [1, 0]}),
  ('court-the-moon-has-moved', 'room', {'room': 'court', 'stage': 2, 'fates': {'b5': 'beaten'}, 'found': {'courtIn': 1}, 'leave': True}),
]
SETUP = """async (a) => {
  const h = window.hollowmarch, s = h.save, C = await import('./company.js'), Ch = await import('./chronicle.js');
  h.screen = { update() {}, draw() {}, confirm() {}, cancel() {}, move() {} }; // park the screen while the save is rewritten
  for (const k of Object.keys(s.seen)) delete s.seen[k];
  s.flags = a.flags; s.roster = a.roster || {}; s.talks = a.talks || {}; s.chron = a.chron || Ch.freshChronicle();
  s.bands = {}; for (let i = 0; i < (a.bands || 0); i++) s.bands['x' + i] = { beaten: true, x: 0, y: 0 }; // (fake ids: only counted)
  for (const [id, fate] of Object.entries(a.fates || {})) s.bands[id] = { fate, beaten: fate === 'beaten', gone: fate !== 'paid' && fate !== 'spared', peace: fate === 'paid' || fate === 'spared', x: 0, y: 0 };
  s.stores = 6;
  s.mapped = a.fog ? (a.look ? '0'.repeat(56 * 40) : '') : '1'.repeat(56 * 40); s.found = a.found || {}; s.heard = {}; s.record = {}; s.got = {}; s.packs = [];
  return C;
}"""

# the storybeat budget (docs/DIRECTION.md): major story, character and relationship, optional discovery or encounter,
# ending; ambient (banter, props, the map) is kept and shown but not counted
MAJOR = {'hollowmarch-the-gate', 'hollowmarch-hearing-day', 'hollowmarch-the-hearing', 'crownfall-the-word-on-the-crown', 'hollowmarch-after-the-fords', 'lamp-it-was-the-ninth', 'sunken-hand-the-forest-still-counts-you',
         'siege-the-bridge-is-up', 'siege-the-sluice-gate', 'siege-turn-a-coin-over', 'crownfall-under-a-flag-of-truce',
         'crownfall-through-her-guard', 'crownfall-you-held', 'crownfall-well-struck', 'hollowmarch-so-you-could-choose'}
CHARACTER = {'heir', 'pilgrimage', 'unsaid', 'start', 'first', 'street', 'saved', 'close', 'hew', 'guard', 'wheel', 'burned', 'mended:Maud Fenner', 'fell:Corlis',
             'fell:Sir Garran Vale', 'fell:Tamsin Hale', 'fell:Old Nan Ebbe', 'fell:Brother Ansel', 'mended:Sir Garran Vale', 'mended:Tamsin Hale',
             'carrow', 'carrow-broken', 'tolley', 'ferrier', 'carts', 'carts-sent', 'dunmore', 'sluice', 'waited', 'odile'}
DISCOVERY = {'hollowmarch-the-tally-post', 'hollowmarch-the-sealed-hall', 'mill-the-wheel-goes-back-up', 'mill-for-whoever-is-hungry',
             'spine-the-painted-board', 'vale-the-gibbet', 'vale-the-boundary-stone', 'city-through-the-gate', 'city-the-lamplighter', 'city-the-dark-lamp-lit', 'city-the-one-who-is-answered',
             'city-the-lamplighters-lantern', 'city-the-overlook', 'court-under-the-leaves', 'court-we-pay-our-debts',
             'court-the-bread-throne', 'court-not-yet', 'court-the-moon-has-moved', 'hollowmarch-harvest-hands',
             'greywater-point-after-carrow-left', 'sunken-hand-the-children-came-home', 'wennick-once-is-enough'}
def category(name, kind, a):
    if name in MAJOR: return 'major'
    if kind in ('camp', 'road'): return 'character' if a['id'] in CHARACTER else 'ambient'
    if kind in ('band', 'ambush') or name.startswith(('secret-', 'early-')) or name in DISCOVERY: return 'discovery'
    return 'ambient'
CATS = [('major', 'Major narrative scenes'), ('character', 'Character and relationship scenes'),
        ('discovery', 'Optional discoveries and encounters'), ('ending', 'Endings and epilogue'), ('ambient', 'Ambient (not counted)')]

NAMES = {'wren': 'Wren', 'garran': 'Garran', 'maud': 'Maud', 'ansel': 'Ansel', 'tamsin': 'Tamsin', 'corlis': 'Corlis', 'seraphine': 'Seraphine', 'vantry': 'Vantry', 'rhosk': 'Rhosk', 'odo': 'Odo Brask', 'ysolde': 'Ysolde'}
HEAD = '# Story beats\n\nAct I as visual-novel frames: one picture per page of dialogue, fully typed. Captured from the running game.\n\n- Camp scenes are what the player sees after pressing X on the road and choosing **make camp**. Only the people in the conversation sit at the fire.\n- "After battle" scenes are raised by what actually happened in a fight (see `chronicle.js`). These were captured with a staged battle history: Greywater just won, Garran cut down the man who wounded Wren, Corlis felled a Pennant, a village burned, Ansel pulled Maud back from the edge, Corlis was carried off.\n- Place scenes are the march itself (`march.js`), at the stage of Act I each belongs to.\n- Band scenes are meetings with the Grey Pennant bands on the road (`bands.js`): who they are, the choice the player is offered (the chosen answer in bold), and what it leads to. Later scenes show what each answer left behind.\n- City and court scenes are inside the hidden places (`rooms.js`): Wren walks them alone, and Z looks at whatever she faces.\n- Map and secret scenes are the unmapped march (`explore.js`): the parchment edge of what the company knows, the secret ways round the gates (the Please Stones, the goat track, the weir), and the places on no map.\n- Crownfall scenes play the last chapter of Act I to each of its three endings (talked down, held, struck down), then the sisters at the fallen head of Crownfall.\n- Regenerate with `python tools/storybeats.py` (needs the dev server on :8091, or a Playwright route serving the folder from disk). It clears and rewrites every scene folder.'
def write_readme(index):
    out = [HEAD, '', '| Kind | Act I scenes |', '|---|---|']
    for c, label in CATS: out.append(f'| {label} | {sum(1 for i in index if i[3] == c)} |')
    out += ['', 'Each scene below is tagged with its kind. Alternatives (a band spared or driven off, the three ways into Greywater) are separate scenes, though one playthrough sees only one of each.', '']
    for folder, n, text, cat in index:
        out += [f'## {folder}  ({n} frames, {cat})', '']
        for t in text:
            who, line = t.split('|', 1)
            out.append(f'- **{NAMES.get(who, who)}:** {line}' if who else f'- *{line}*')
        out.append('')
    open(ROOT + 'README.md', 'w', encoding='utf-8').write('\n'.join(out))

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.goto('http://127.0.0.1:8091/index.html'); pg.wait_for_function('window.ready === true', timeout=8000)
    ev = pg.evaluate; ev("localStorage.clear()")
    index = []
    for n, (name, kind, a) in enumerate(SCENES, 1):
        a = {**a, 'flags': {**ST[a['stage']], **a.get('extra', {})}}; cat = category(name, kind, a)
        ev(SETUP, a)
        if kind == 'camp':
            got = ev("""async (a) => { const h = window.hollowmarch, C = await import('./company.js');
              const t = C.available(h.save).find((t) => t.id === a.id); if (!t) return 'MISSING';
              h.save.talks[a.id] = 1; h.screen = new h.Campfire({ lines: t.lines, mood: a.mood || 'dusk', done: () => {} }); return 'ok'; }""", a)
        elif kind == 'road':
            got = ev("""async (a) => { const h = window.hollowmarch, C = await import('./company.js');
              const t = C.available(h.save, { onlyAfter: true }).find((t) => t.id === a.id); if (!t) return 'MISSING';
              h.save.at = [27, 16]; h.startWorld([...a.before, ...t.lines]); return 'ok'; }""", a)
        elif kind == 'battle':
            ev("() => { const h = window.hollowmarch; h.startChapter('greywater', 'greywater'); }")
            pg.wait_for_timeout(400); got = 'ok'
            if a['step'] != 'intro':  # past the intro, then the moment itself
                for _ in range(60):
                    if not ev("!!window.hollowmarch.screen.talk"): break
                    ev("(s => { s.talk.t = 1e9; s.confirm(); })(window.hollowmarch.screen)"); pg.wait_for_timeout(20)
                pg.wait_for_timeout(1800)
                ev("""(step) => { const s = window.hollowmarch.screen, B = s.B, find = (n) => B.units.find((u) => u.name === n);
                  const go = (u, x, y) => { u.x = x; u.y = y; const a = s.S.actor(u.id); a.x = x * 16; a.y = y * 16; };
                  if (step === 'sluice') { const u = find('Maud Fenner'); go(u, 18, 7); s.act({ uid: u.id, to: 7 * 20 + 18, kind: 'wait' }); }
                  else { const u = find('Tamsin Hale'), d = find('Captain Edda Dunmore'); go(u, d.x - 1, d.y); s.act({ uid: u.id, to: u.y * 20 + u.x, kind: 'talk', target: d.id }); } }""", a['step'])
                pg.wait_for_timeout(1500)
        elif kind == 'vale':
            ev("() => window.hollowmarch.startChapter('crownfall', 'crownfall')"); pg.wait_for_timeout(400); got = 'ok'
        elif kind == 'view':  # the march itself, as far as it is known; or the company's map
            ev("""(a) => { const h = window.hollowmarch; h.save.at = a.at; h.startWorld(); const s = h.screen;
              for (const [x, y] of a.look || []) s.fog.look(x, y); s.sights = []; s.regionT = 0; if (a.map) s.mapOpen = true; }""", a)
            pg.wait_for_timeout(900); folder = f'{n:02d}-{name}'; os.makedirs(ROOT + folder)
            pg.locator('#screen').screenshot(path=f'{ROOT}{folder}/01.png')
            index.append((folder, 1, ['|' + ("The company's map (x on the road, then the map)." if a.get('map') else 'The march, as far as the company knows it: the rest is parchment until somebody walks it.')], cat)); print(folder, 1, cat); continue
        elif kind == 'room':  # inside a hidden place: Wren in front of something, and what is said about it
            got = ev("""(a) => { const h = window.hollowmarch; h.save.at = a.room === 'city' ? [50, 4] : a.room === 'hollowmarch' ? [9, 5] : [8, 20]; h.enterRoom(a.room); const s = h.screen;
              if (a.stand || a.leave) { s.talk = null; s.titleT = 0; }
              if (a.npc) { const n = s.npcs.find((n) => n.id === a.npc[0]); n.x = a.npc[1]; n.y = a.npc[2]; n.px = n.x * 16; n.py = n.y * 16; n.from = null; n.paused = 1e9; }
              if (a.stand) { const w = s.wren; w.x = a.stand[0]; w.y = a.stand[1]; w.px = w.x * 16; w.py = w.y * 16; w.face = a.face; w.flip = a.face[0] < 0; s.cam = s.camFor(w.px, w.py); }
              return 'ok'; }""", a)
            pg.wait_for_timeout(700)
            if a.get('stand'): ev("window.hollowmarch.screen.interact()")
            if a.get('leave'): ev("window.hollowmarch.screen.leave()")
            if a.get('choose_first'): ev("(s => { if (s.menu) { s.menu.i = 0; s.confirm(); } })(window.hollowmarch.screen)")  # the farewell: take the road
        elif kind == 'ambush':  # Jory's foragers on the road home from the fords: the battle's own opening
            got = ev("() => { window.hollowmarch.joryAmbush([]); return 'ok'; }")
        elif kind == 'band':
            got = ev("""async (a) => { const h = window.hollowmarch, Wd = await import('./world.js'); const d = Wd.BANDS.find((d) => d.id === a.id);
              h.save.at = [d.at[0] - 1, d.at[1]]; h.startWorld(); h.screen.meet(d); return 'ok'; }""", a)
        else:
            ev("(at) => { const h = window.hollowmarch; h.save.at = at; h.startWorld(); }", a['at'])
            pg.wait_for_timeout(300); ev("window.hollowmarch.screen.confirm()"); got = 'ok' if ev("!!window.hollowmarch.screen.talk") else 'MISSING'
        if got != 'ok': print('!!', name, got); continue
        pg.wait_for_timeout(1400)  # let the fire smoke and the fireflies come out
        folder = f'{n:02d}-{name}'; os.makedirs(ROOT + folder)
        k = 0; text = []
        def shot(st):
            global k
            k += 1; pg.wait_for_timeout(160); pg.locator('#screen').screenshot(path=f'{ROOT}{folder}/{k:02d}.png'); text.append(st)
        def vale(step, folder):
            # the intro; or skip it, end the battle one of three ways, and follow it to the fallen head of Crownfall
            page = "(s => { const t = s.talk; if (!t || t.done) return null; t.t = 1e9; return (t.page.who || '') + '|' + t.page.lines.join(' '); })(window.hollowmarch.screen)"
            if step == 'intro':
                while (st := ev(page)) is not None: shot(st); ev("window.hollowmarch.screen.confirm()"); pg.wait_for_timeout(120)
                return
            for _ in range(60):
                if not ev("!!window.hollowmarch.screen.talk"): break
                ev("(s => { s.talk.t = 1e9; s.confirm(); })(window.hollowmarch.screen)"); pg.wait_for_timeout(20)
            pg.wait_for_timeout(1800)
            ev("""(step) => { const s = window.hollowmarch.screen, B = s.B, w = B.units.find((u) => u.name === 'Wren'), d = B.units.find((u) => u.name === 'Princess Seraphine');
              if (step === 'parley') {
                d.hp = Math.floor(d.maxhp / 2); s.S.actor(d.id).hp = d.hp; const spot = [d.x - 1, d.y];
                for (const u of B.units) if (!u.dead && u.x === spot[0] && u.y === spot[1]) { u.dead = true; s.S.actor(u.id).fade = 1; }
                w.x = spot[0]; w.y = spot[1]; const a = s.S.actor(w.id); a.x = w.x * 16; a.y = w.y * 16;
                s.act({ uid: w.id, to: w.y * 20 + w.x, kind: 'talk', target: d.id }); return; }
              if (step === 'fell') { d.dead = true; d.hp = 0; s.S.actor(d.id).fade = 1; }
              B.over = 'blue'; B.reason = step === 'held' ? 'survive' : 'commander'; s.finish(); }""", step)
            pg.wait_for_timeout(1500); last = None; fire = False
            for _ in range(200):
                name = ev("window.hollowmarch.screen.constructor.name")
                if name not in ('Tactics', 'Campfire'): break
                if name == 'Tactics' and ev("!!window.hollowmarch.screen.banner"):
                    ev("(s => { s.banner.t = 1e9; s.confirm(); })(window.hollowmarch.screen)"); pg.wait_for_timeout(120); continue
                st = ev(page)
                if st is None: pg.wait_for_timeout(200); continue
                if name == 'Campfire' and not fire: fire = True; pg.wait_for_timeout(1400); ev(page)  # let the fire come up
                if st != last: shot(st); last = st
                ev("window.hollowmarch.screen.confirm()"); pg.wait_for_timeout(120 if name == 'Campfire' else 700)
        def pages():
            global k
            while True:
                st = ev("(s => { const t = s.talk; if (!t || t.done) return null; t.t = 1e9; const p = t.page; return (p.who || '') + '|' + p.lines.join(' '); })(window.hollowmarch.screen)")
                if st is None: break
                k += 1; pg.wait_for_timeout(160)
                pg.locator('#screen').screenshot(path=f'{ROOT}{folder}/{k:02d}.png'); text.append(st)
                if kind == 'battle': ev("(s => s.confirm())(window.hollowmarch.screen)"); pg.wait_for_timeout(120 if a['step'] == 'intro' else 900)
                else: ev("(s => { const t = s.talk; t.i++; t.t = 0; if (t.i >= t.pages.length) t.done = true; })(window.hollowmarch.screen)")
        if kind == 'vale': vale(a['step'], folder)
        else: pages()
        if kind == 'band':  # the choice, as the player sees it, then what it leads to
            ev("(s => { const a = s.afterTalk; s.talk = null; s.afterTalk = null; a && a(); })(window.hollowmarch.screen)")
            items = ev("(s => s.menu ? s.menu.items.map((i) => i[0]) : [])(window.hollowmarch.screen)")
            pick = next((i for i, l in enumerate(items) if a.get('choose') and a['choose'] in l), None)
            if pick is not None: ev(f"window.hollowmarch.screen.menu.i = {pick}")
            k += 1; pg.wait_for_timeout(250); pg.locator('#screen').screenshot(path=f'{ROOT}{folder}/{k:02d}.png')
            text.append('|choice: ' + ' / '.join(('**' + l + '**') if i == pick else l for i, l in enumerate(items)))
            if pick is not None: ev("window.hollowmarch.screen.confirm()"); pg.wait_for_timeout(200); pages()
        index.append((folder, k, text, cat)); print(folder, k, cat)
    write_readme(index)
    ev("localStorage.clear()"); b.close(); print(errs or 'no errors')
