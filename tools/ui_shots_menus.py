# Interface screenshots of the screens off the battlefield, for the interface refinement pass (DIRECTION.md): the title,
# the world map, the company (status), the quartermaster's shop, and a muster. A mid-campaign save (a sim's) is loaded so
# that every screen has something on it.
#   python -I tools/ui_shots_menus.py <out_dir> <save.json>
import sys, json, pathlib, mimetypes
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
data = json.loads(pathlib.Path(sys.argv[2]).read_text())

def serve(route):
    path = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0] or 'index.html'; f = ROOT / path
    if not f.is_file(): return route.fulfill(status=404, body='')
    route.fulfill(status=200, body=f.read_bytes(), headers={'content-type': 'text/javascript' if f.suffix in ('.js', '.mjs') else (mimetypes.guess_type(str(f))[0] or 'application/octet-stream')})

with sync_playwright() as p:
    b = p.chromium.launch(); errs = []
    pg = b.new_page(viewport={'width': 1280, 'height': 720}); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('http://game.local/**', serve); pg.goto('http://game.local/index.html'); pg.wait_for_function('window.ready === true', timeout=30000)
    shot = lambda name: pg.query_selector('#screen').screenshot(path=str(out / f'{name}.png'))
    key = lambda k, n=1, w=140: [pg.keyboard.press(k) or pg.wait_for_timeout(w) for _ in range(n)]
    pg.wait_for_timeout(1500); shot('title')
    pg.evaluate('(d) => { const s = window.hollowmarch.save; for (const k of Object.keys(s)) delete s[k]; Object.assign(s, d); }', data)
    pg.evaluate('window.hollowmarch.startWorld()'); pg.wait_for_timeout(1500)
    for _ in range(30):
        if not pg.evaluate('!!(window.hollowmarch.screen.talk || window.hollowmarch.screen.intro)'): break
        key('z')
    pg.wait_for_timeout(800); shot('world')
    pg.evaluate('(() => { const G = window.hollowmarch; G.screen = new G.CompanyView({ save: G.save, members: G.company, done: () => G.startWorld() }); })()')
    pg.wait_for_timeout(600); shot('company')
    key('z'); pg.wait_for_timeout(500); shot('company2')
    key('x'); pg.wait_for_timeout(300); key('ArrowUp'); pg.wait_for_timeout(300); shot('company3'); key('z'); pg.wait_for_timeout(200); key('ArrowDown', 12); pg.wait_for_timeout(300); shot('company4'); key('x'); key('x'); pg.wait_for_timeout(300)
    pg.evaluate('''async () => { const G = window.hollowmarch, { Shop } = await import('/shop.js');
      G.screen = new Shop({ save: G.save, stage: 2, members: G.company, done: () => G.startWorld() }); }''')
    pg.wait_for_timeout(1200)
    for _ in range(12):
        if not pg.evaluate('!!(window.hollowmarch.screen.talk)'): break
        key('z')
    pg.wait_for_timeout(500); shot('shop')
    key('z'); pg.wait_for_timeout(3500); shot('shop2')
    pg.evaluate('window.hollowmarch.startChapter("processional", "processional")'); pg.wait_for_timeout(1200)
    if pg.evaluate('!!window.hollowmarch.screen.picks'): shot('muster')
    b.close()
names = [n for n in ['title', 'world', 'company', 'company2', 'company3', 'company4', 'shop', 'shop2', 'muster'] if (out / f'{n}.png').exists()]
ims = [Image.open(out / f'{n}.png').convert('RGB').resize((640, 360), Image.NEAREST) for n in names]
sheet = Image.new('RGB', (1280, 360 * ((len(ims) + 1) // 2)), (0, 0, 0))
for i, im in enumerate(ims): sheet.paste(im, ((i % 2) * 640, (i // 2) * 360))
sheet.save(out / 'sheet.png'); print('shots', names, 'errors', errs[:5])
