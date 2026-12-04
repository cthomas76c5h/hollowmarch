# Drive the game headless and take screenshots: python -I play.py <out_dir> <script>
# script: steps separated by ';'  —  key:<Key>[xN]  |  wait:<ms>  |  shot:<name>  |  click:<x>,<y> (in 320x180 coords)  |  eval:<js>
import sys, pathlib
from playwright.sync_api import sync_playwright

out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
steps = sys.argv[2].split(';')
url = sys.argv[3] if len(sys.argv) > 3 else 'http://127.0.0.1:8091/index.html'
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1280, 'height': 720})
    logs = []
    pg.on('console', lambda m: logs.append(f'{m.type}: {m.text}') if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: logs.append(f'pageerror: {e}'))
    pg.goto(url)
    pg.wait_for_function('window.ready === true', timeout=8000)
    for s in steps:
        s = s.strip()
        if not s: continue
        k, _, v = s.partition(':')
        if k == 'key':
            key, _, n = v.partition('x') if v not in ('x', 'X') else (v, '', '')
            for _ in range(int(n or 1)):
                pg.keyboard.press(key); pg.wait_for_timeout(60)
        elif k == 'wait': pg.wait_for_timeout(int(v))
        elif k == 'shot': pg.query_selector('#screen').screenshot(path=str(out / f'{v}.png'))
        elif k == 'click':
            x, y = map(float, v.split(','))
            box = pg.query_selector('#screen').bounding_box()
            pg.mouse.click(box['x'] + x / 320 * box['width'], box['y'] + y / 180 * box['height'])
        elif k == 'eval': print(pg.evaluate(v))
    b.close()
for l in logs: print(l)
