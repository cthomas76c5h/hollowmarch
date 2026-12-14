# Campaign simulations: play the whole of Act I as one kind of player, on several seeds, with NO forced victories.
# Run: python -I tools/campaign.py <out_dir> <doctrine> <seed> [<seed> ...] [--classic]   (needs the dev server on :8091)
# --adventure takes Lock-Keeper's Key on the way (route.py with_adventure; files are named <doctrine>-adv-<seed>).
# --classic plays the march in classic mode (classic.js: the fallen of a won battle are lost); the default is casual.
# --shots also saves the highlights as a player would see them (playthrough-harness.js snap): each battle's field and
# result, level-ups and promotions with their panels, falls, bosses, talks, recruits, rewards, who goes, camp scenes.
# They go to <out_dir>/<doctrine>-<seed>-shots/: numbered PNGs at 3x, shots.json, and contact sheets (needs Pillow).
# --snapshot=<battle> saves the game as that battle first begins, to <out_dir>/<doctrine>-<seed>-<battle>.save.json
# (tools/experiment.py replays the battle from it under controlled changes).
# Writes <out_dir>/<doctrine>-<seed>.json: the metrics (tools/playthrough-harness.js, metrics()) and the battle log.
#
# A campaign run is a balance measurement only when it says forced: 0. A chapter lost `tries` times in a row ends the
# campaign (completed: false, failed: <chapter>); a band lost `bandTries` times is given up, the way a player would
# walk round it. The engine's AI plays the company in every case: it is a stand-in for a player, not a player.
import sys, json, pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
sys.path.insert(0, str(HERE))
from route import ROUTE, ADVENTURE_PREF, with_adventure, in_order, ORDERS

URL = 'http://127.0.0.1:8091/index.html'
COMMON = ['walk into the city', 'go down the stair', 'walk into hollowmarch', 'walk into the hollowwood', 'take the packet to cassiel', 'walk into the college', 'knock at the ferry-house', 'walk into the capital', 'go down the well-stair tonight', 'go into the square for Seraphine', 'go down into the royal cellars', 'go down past the cellars', 'go on down the processional way', 'go down past the processional way', 'go down the shaft', 'stay the night at the ferry-house', 'march on the fords', 'lay siege', 'hold the vale']
DOCTRINES = {
    # kills what is in front of it, never talks, takes every fight on the road
    'aggressive': dict(policy='aggressive', hold=0, talk=False, spare=None, pref=['^break the regalia', '^fight$', 'order them off', *COMMON]),
    # holds ground, talks when it can, will not land a blow likely to kill someone who could be talked down,
    # and answers bands with food and words; fights only where there is nothing to say (the Ferrier)
    'restrained': dict(policy='cautious', hold=5, talk=True, errands=True, spare=0.25, pref=['^ask everyone first', 'give them food', 'leave them', 'Garran speaks', 'Ansel speaks', 'Corlis talks', 'Tamsin talks', '^change', 'pay the watch', *COMMON, '^fight$']),
    # a sensible player with no creed: waits for the enemy to come to it, then commits; talks when it is handy,
    # makes peace with some bands and fights others
    'mixed': dict(policy='aggressive', hold=5, talk=True, errands=True, spare=None, pref=['^sit, and answer', 'Garran speaks', 'Ansel speaks', 'leave them', 'pay them', '^change', 'pay the watch', *COMMON, '^fight$']),
    # takes no fight it can decline (the director: "make the band fights optional"): answers bands with food and words,
    # slips away from the rest, and plays only the chapters and whatever the story makes it fight; fights as mixed does
    'peaceful': dict(policy='aggressive', hold=5, talk=True, errands=True, spare=None, pref=['^give the regalia to Seraphine', '^let the College', 'give them food', 'leave them', 'Garran speaks', 'Ansel speaks', 'Corlis talks', 'Tamsin talks', '^change', 'pay the watch', *COMMON, 'slip away', 'walk on']),
}

# the five endings, as the well-head menu labels them (endings.js). Each style has its own; peaceful has two (it would rather
# give the burden to someone willing than decide), and takes Seraphine's on odd seeds and the College's on even ones, so a
# two-seed sweep reaches all five. --ending=<key> makes any style choose that one instead.
ENDING_PREF = {'queen': '^sit, and answer', 'unasked': '^break the regalia', 'sister': '^give the regalia to Seraphine', 'buried': '^let the College', 'realm': '^ask everyone first'}
FORCE_ENDING = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--ending=')), None)
def ending_pref(name, seed, pref):
    rest = [p for p in pref if p not in ENDING_PREF.values()]
    if FORCE_ENDING: return [ENDING_PREF[FORCE_ENDING], *rest]
    if name == 'peaceful': return [ENDING_PREF['sister' if seed % 2 else 'buried'], *rest]
    return pref

out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
args = [a for a in sys.argv[3:] if not a.startswith('--')]; MODE = 'classic' if '--classic' in sys.argv else 'casual'
name, seeds = sys.argv[2], [int(s) for s in args]
SHOTS = '--shots' in sys.argv
ADVENTURE = '--adventure' in sys.argv
if ADVENTURE: ROUTE = with_adventure(ROUTE)
ORDER = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--order=')), 'a')  # Act II's region order (route.py ORDERS)
if ORDER != 'a': ROUTE = in_order(ROUTE, ORDERS[ORDER])
FOE = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--foe=')), None)  # --foe=<curve>,<rank>: the enemy's growth (engine.js FOE); --foe=0,99 is the enemy before it grew
FOE_D = dict(zip(('curve', 'rank'), map(float, FOE.split(',')))) if FOE else None
TAG = f"-foe{FOE.replace(',', '_')}" if FOE else ''
CATCHUP = next((float(a.split('=', 1)[1]) for a in sys.argv if a.startswith('--catchup=')), None)  # M1.5: engine.js TUNE.catchUp, off unless named
TRADE = '--trade' in sys.argv  # M1.5: the bot trades (harness D.trade; engine.js tradePlan): an evaluation-policy change, swept separately
SNAP = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--snapshot=')), None)  # --snapshot=crownfall: save the game as that battle begins

def save_shots(shots, folder):
    """the highlights: each at 3x, then contact sheets of 24 with a caption under each"""
    import base64, io, re
    from PIL import Image, ImageDraw, ImageFont
    folder.mkdir(parents=True, exist_ok=True)
    for old in folder.glob('*.png'): old.unlink()
    font = ImageFont.load_default(size=15)
    thumbs, index = [], []
    for i, sh in enumerate(shots):
        im = Image.open(io.BytesIO(base64.b64decode(sh['png'].split(',', 1)[1]))).convert('RGB')
        slug = re.sub(r'[^a-z0-9]+', '-', sh['label'].lower()).strip('-')[:60]
        f = f"{i + 1:03d}-{sh['tag']}-{slug}.png"
        im.resize((im.width * 3, im.height * 3), Image.NEAREST).save(folder / f)
        index.append({'file': f, 'label': sh['label'], 'tag': sh['tag'], 'segment': sh['seg'], 'steps': sh['steps']})
        thumbs.append((im.resize((im.width * 2, im.height * 2), Image.NEAREST), f"{i + 1}. {sh['label']}"))
    (folder / 'shots.json').write_text(json.dumps(index, indent=1), encoding='utf-8')
    W, H, CAP, COLS, PER = 640, 360, 26, 4, 24
    for k in range(0, len(thumbs), PER):
        page = thumbs[k:k + PER]; rows = (len(page) + COLS - 1) // COLS
        sheet = Image.new('RGB', (COLS * (W + 8) + 8, rows * (H + CAP + 8) + 8), (31, 28, 42)); d = ImageDraw.Draw(sheet)
        for j, (im, cap) in enumerate(page):
            x, y = 8 + (j % COLS) * (W + 8), 8 + (j // COLS) * (H + CAP + 8)
            sheet.paste(im, (x, y)); d.text((x + 4, y + H + 4), cap[:80], fill=(243, 235, 215), font=font)
        sheet.save(folder / f'sheet-{k // PER + 1}.png')
    return len(shots)
with sync_playwright() as p:
    b = p.chromium.launch()
    for seed in seeds:
        pg = b.new_page(viewport={'width': 1280, 'height': 720})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(URL); pg.wait_for_function('window.ready === true', timeout=10000)
        pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_function('window.ready === true', timeout=10000)
        pg.add_script_tag(path=str(HERE / 'playthrough-harness.js')); pg.evaluate('H.init()')
        pref = ending_pref(name, seed, DOCTRINES[name]['pref'])
        pg.evaluate('(d) => H.setDoctrine(d)', {**DOCTRINES[name], 'pref': (ADVENTURE_PREF + pref) if ADVENTURE else pref, 'name': name, 'seed': seed, 'tries': 5, 'bandTries': 3, 'force': False, 'mode': MODE, 'foe': FOE_D, 'shots': SHOTS, 'snapshot': SNAP, 'trade': TRADE, 'catchUp': CATCHUP})
        pg.evaluate('H.start()')
        NEEDS = {'stage1': 'flags.greywater', 'stage2': 'flags.crownfall', 'stage3': 'found?.departed', 'hollowwood': 'flags.hollowway', 'cassiel': 'flags.harbour', 'avel': 'flags.lamps', 'exile': 'flags.exile', 'capital': 'flags.throne', 'square': 'flags.square', 'genealogist': 'flags.genealogist', 'citythatleft': 'flags.citythatleft'}  # what each segment must reach (a band met on the way can turn it back)  # the chapter each segment ends by marching on
        for seg, steps in ROUTE:
            if pg.evaluate('H.failed()'): break
            pg.evaluate('(s) => H.seg(s)', seg)
            for st in steps:
                if pg.evaluate('H.failed()'): break
                if st[0] == 'walk': pg.evaluate('([x, y]) => H.walkTo(x, y)', [st[1], st[2]])
                elif st[0] == 'camp': pg.evaluate('H.camp()')
                elif st[0] == 'promote': pg.evaluate('H.promoteReady()')
            # a band on the road can turn the company back before it reaches the battle: go again, as a player would
            goal, walks = NEEDS.get(seg), [s for s in steps if s[0] == 'walk']
            for _ in range(5):
                if not goal or len(walks) < 2 or pg.evaluate('H.failed()') or pg.evaluate(f'!!H.save().{goal}'): break
                for w in walks[-2:]: pg.evaluate('([x, y]) => H.walkTo(x, y)', [w[1], w[2]])  # step off, and back on
            if goal and not pg.evaluate('H.failed()') and not pg.evaluate(f'!!H.save().{goal}'): break  # stuck on the road: report it as it stands
        m = pg.evaluate('H.metrics()')
        m['errors'] = errs[:10]
        log = [e for e in pg.evaluate('H.log') if e['type'] in ('battle', 'promote', 'promotable', 'campaign-failed', 'band-avoided', 'camp', 'kit', 'buy', 'afterwards', 'end')]
        (out / f'{name}{"-classic" if MODE == "classic" else ""}{"-adv" if ADVENTURE else ""}{TAG}-{seed}.json').write_text(json.dumps({'metrics': m, 'log': log}, indent=1), encoding='utf-8')
        # everything read, scene by scene: what a page budget is spent on (docs/ACT_I_REVIEW_5.md)
        talk = [e for e in pg.evaluate('H.log') if e['type'] == 'talk']
        (out / f'{name}{"-classic" if MODE == "classic" else ""}{"-adv" if ADVENTURE else ""}{TAG}-{seed}.talk.json').write_text(json.dumps(talk, indent=1), encoding='utf-8')
        if SNAP:
            sv = pg.evaluate('H.snapshot()')
            if sv: (out / f'{name}-{seed}-{SNAP}.save.json').write_text(json.dumps(sv), encoding='utf-8')
        if SHOTS: print('shots:', save_shots(pg.evaluate('H.shots()'), out / f'{name}{"-classic" if MODE == "classic" else ""}{"-adv" if ADVENTURE else ""}{TAG}-{seed}-shots'))
        print(name, seed, json.dumps({k: m[k] for k in ('completed', 'act2', 'failed', 'won', 'lost', 'forced', 'killed', 'talkedDown', 'casualties', 'avgLevel', 'promoted', 'crownfallHow', 'mode', 'lost', 'arts', 'adventure', 'cassiel', 'avel', 'exile', 'throne')}), m['errors'][:2])
        pg.close()
    b.close()
