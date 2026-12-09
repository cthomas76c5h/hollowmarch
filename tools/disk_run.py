# Run a Hollowmarch tool with the game served from disk (no dev server): routes 127.0.0.1:8091 to the folder.
# usage: python disk_run.py <game_root> <tool.py> [tool args...]
import sys, os, mimetypes, runpy
from playwright.sync_api import Browser
ROOT = sys.argv[1]
_orig = Browser.new_page
def new_page(self, *a, **k):
    pg = _orig(self, *a, **k)
    def handle(route):
        path = route.request.url.split('8091/', 1)[1].split('?')[0].split('#')[0] or 'index.html'
        f = os.path.join(ROOT, *path.split('/'))
        if not os.path.isfile(f): return route.fulfill(status=404, body='')
        ct = 'text/javascript' if f.endswith(('.js', '.mjs')) else (mimetypes.guess_type(f)[0] or 'application/octet-stream')
        route.fulfill(status=200, body=open(f, 'rb').read(), headers={'Content-Type': ct})
    pg.route('http://127.0.0.1:8091/**', handle)
    return pg
Browser.new_page = new_page
script = sys.argv[2]; sys.argv = [script] + sys.argv[3:]
runpy.run_path(script, run_name='__main__')
