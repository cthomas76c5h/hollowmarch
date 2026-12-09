# Play Act I end to end in the real build, as a curious player, and dump everything read and fought.
# Run: python -I tools/playthrough.py <out_dir> [--adventure]   (needs the dev server: python -m http.server 8091 from this folder)
# The engine's AI plays the company's side of each battle, rotating tactician / aggressive / cautious on retries;
# after three losses the harness forces the win (logged as reason 'forced-by-harness') so the march can go on.
# Writes log.json (every page read, every menu, every battle) and save.json. See docs/ACT_I_REVIEW.md.
import sys, json, pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
OUT = pathlib.Path(sys.argv[1])
ADVENTURE = '--adventure' in sys.argv  # take Lock-Keeper's Key on the way (route.py with_adventure)
OUT.mkdir(parents=True, exist_ok=True)
URL = 'http://127.0.0.1:8091/index.html'

sys.path.insert(0, str(HERE))  # -I leaves the script's folder off the path
from route import PREF, ROUTE, ADVENTURE_PREF, with_adventure
if ADVENTURE: PREF, ROUTE = ADVENTURE_PREF + PREF, with_adventure(ROUTE)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1280, 'height': 720})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.goto(URL); pg.wait_for_function('window.ready === true', timeout=10000)
    pg.add_script_tag(path=str(HERE / 'playthrough-harness.js'))
    print(pg.evaluate('H.init()'))
    pg.evaluate('localStorage.clear()')
    pg.reload(); pg.wait_for_function('window.ready === true', timeout=10000)
    pg.add_script_tag(path=str(HERE / 'playthrough-harness.js')); pg.evaluate('H.init()')
    pg.evaluate('(a) => H.setPref(a)', PREF)
    print('start ->', pg.evaluate('H.start()'), pg.evaluate('H.at()'))
    for seg, steps in ROUTE:
        pg.evaluate('(s) => H.seg(s)', seg)
        for st in steps:
            if st[0] == 'walk':
                r = pg.evaluate('([x, y]) => H.walkTo(x, y)', [st[1], st[2]])
                print(seg, 'walk', st[1:], '->', r, pg.evaluate('H.at()'), 'stage', pg.evaluate('H.save().flags'))
            elif st[0] == 'promote':
                print(seg, 'promote ->', pg.evaluate('H.promoteReady()'), pg.evaluate('H.kit()'))
            elif st[0] == 'camp':
                print(seg, 'camp ->', pg.evaluate('H.camp()'))
            elif st[0] == 'shot':
                pg.evaluate('H.G.screen.mapOpen = true'); pg.wait_for_timeout(300)
                pg.locator('#screen').screenshot(path=str(OUT / f'{st[1]}.png'))
                pg.evaluate('H.G.screen.mapOpen = false')
    log = pg.evaluate('H.log')
    save = pg.evaluate('JSON.parse(JSON.stringify(H.save()))')
    (OUT / 'log.json').write_text(json.dumps(log, indent=1), encoding='utf-8')
    (OUT / 'save.json').write_text(json.dumps(save, indent=1), encoding='utf-8')
    pg.locator('#screen').screenshot(path=str(OUT / 'end.png'))
    print('errors:', errs[:20])
    b.close()
