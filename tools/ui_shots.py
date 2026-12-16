# Interface screenshots at native resolution (320x180, the game's own pixels, scaled 4x without smoothing), for the
# interface refinement pass (DIRECTION.md, "Interface refinement"). Each state is reached with the game's own keys.
#   python -I tools/ui_shots.py <out_dir> [--field=smoke@ford]
# Writes muster.png, dialogue.png, hud.png, move.png, menu.png, forecast.png, inspect.png (1280x720), and sheet.png.
import sys, pathlib, mimetypes, io
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]
out = pathlib.Path(args[0]); out.mkdir(parents=True, exist_ok=True)
opt = lambda k, d: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
battle, field = opt('field', 'smoke@ford').split('@')

def serve(route):
    path = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0] or 'index.html'; f = ROOT / path
    if not f.is_file(): return route.fulfill(status=404, body='')
    route.fulfill(status=200, body=f.read_bytes(), headers={'content-type': 'text/javascript' if f.suffix in ('.js', '.mjs') else (mimetypes.guess_type(str(f))[0] or 'application/octet-stream')})

# a duelist and an archer of the company, a warden and a reaver of theirs, a few tiles apart on open ground
STAGE = r"""
async () => {
  const t = window.hollowmarch.screen, B = t.B, S = t.S, E = await import('/rules/engine.js');
  const blue = B.units.filter((u) => u.side === 'blue' && !u.dead && !u.guest), red = B.units.filter((u) => u.side === 'red' && !u.dead && !u.boss);
  const ok = (x, y) => x >= 0 && y >= 0 && x < B.M.w && y < B.M.h && Number.isFinite(E.COST.foot[B.M.t[y * B.M.w + x]]) && B.M.t[y * B.M.w + x] !== '~';
  const cast = [[0, 0, blue[0], 'sword'], [0, 2, blue[1], 'bow'], [3, 0, red[0], 'lance'], [4, 2, red[1], 'axe']];
  const [ax, ay] = blue[0].post || [blue[0].x, blue[0].y]; let anchor = null;
  for (let r = 0; r < 14 && !anchor; r++) for (let dy = -r; dy <= r && !anchor; dy++) for (let dx = -r; dx <= r && !anchor; dx++)
    if ([...Array(7)].every((_, i) => [...Array(5)].every((_, j) => ok(ax + dx - 1 + i, ay + dy - 1 + j)))) anchor = [ax + dx, ay + dy];
  const used = cast.map(([dx, dy, u, w]) => { u.x = anchor[0] + dx; u.y = anchor[1] + dy; u.moved = false; u.items = [{ id: w, uses: E.WEAPONS[w].uses }, { id: 'vulnerary', uses: 3 }]; u.eq = 0; return u; });
  for (const u of B.units) if (!used.includes(u)) { const d = Math.abs(u.x - anchor[0]) + Math.abs(u.y - anchor[1]); if (d < 9) { u.x = -9; u.y = -9; u.dead = true; S.actor(u.id).hidden = true; } }
  for (const u of used) { const a = S.actor(u.id); a.x = u.x * S.T; a.y = u.y * S.T; }
  t.cursor = [used[0].x, used[0].y]; t.view.centerOn(t.wx(anchor[0] + 2) + S.T / 2, t.wy(anchor[1] + 1) + S.T / 2, true);
  window.__a = anchor; window.__u = used.map((u) => u.id); return anchor;
}
"""

with sync_playwright() as p:
    b = p.chromium.launch(); errs = []
    pg = b.new_page(viewport={'width': 1280, 'height': 720}); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('http://game.local/**', serve); pg.goto('http://game.local/index.html'); pg.wait_for_function('window.ready === true', timeout=30000)
    shot = lambda name: pg.query_selector('#screen').screenshot(path=str(out / f'{name}.png'))
    key = lambda k, n=1, w=140: [pg.keyboard.press(k) or pg.wait_for_timeout(w) for _ in range(n)]
    pg.evaluate(f'(() => {{ const G = window.hollowmarch; G.save.flags.smoke = true; G.startChapter("{battle}", "{field}"); }})()')
    pg.wait_for_timeout(800)
    if pg.evaluate('!!window.hollowmarch.screen.picks'): shot('muster'); pg.evaluate('window.hollowmarch.screen.march()')
    pg.wait_for_timeout(900)
    if pg.evaluate('!!window.hollowmarch.screen.talk'): pg.wait_for_timeout(1200); shot('dialogue')
    for _ in range(200):
        if pg.evaluate('!window.hollowmarch.screen.talk && window.hollowmarch.screen.mode === "idle"'): break
        pg.keyboard.press('z'); pg.wait_for_timeout(100)
    pg.evaluate(STAGE); pg.wait_for_timeout(700); shot('hud')
    key('z'); pg.wait_for_timeout(300)  # select the duelist: its reach
    pg.evaluate('(() => { const t = window.hollowmarch.screen, a = window.__a; t.cursor = [a[0] + 2, a[1]]; })()'); pg.wait_for_timeout(400); shot('move')
    key('z'); pg.wait_for_timeout(900); shot('menu')  # walk beside the warden: the action menu
    items = pg.evaluate('window.hollowmarch.screen.menu ? window.hollowmarch.screen.menu.items.map((i) => i[0]) : []')
    if 'attack' in items: key('ArrowDown', items.index('attack')); key('z'); pg.wait_for_timeout(500); shot('forecast')
    key('x'); key('x'); key('x'); pg.wait_for_timeout(500)
    pg.evaluate('(() => { const t = window.hollowmarch.screen, B = t.B, r = B.units[window.__u[2]]; t.mode = "idle"; t.sel = null; t.cursor = [r.x, r.y]; })()'); pg.wait_for_timeout(300)
    key('z'); pg.wait_for_timeout(500); shot('inspect')
    print('menu items', items)
    b.close()
names = [n for n in ['muster', 'dialogue', 'hud', 'move', 'menu', 'forecast', 'inspect'] if (out / f'{n}.png').exists()]
ims = [Image.open(out / f'{n}.png').convert('RGB').resize((640, 360), Image.NEAREST) for n in names]
sheet = Image.new('RGB', (1280, 360 * ((len(ims) + 1) // 2)), (0, 0, 0))
for i, im in enumerate(ims): sheet.paste(im, ((i % 2) * 640, (i // 2) * 360))
sheet.save(out / 'sheet.png'); print('shots', names, 'errors', errs[:5])
