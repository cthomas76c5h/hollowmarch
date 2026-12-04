# Freeze a playtest build: copy exactly what the game loads into builds/<name>/, stamp the build name into it, and
# write a manifest of every file's hash. The copy never changes once made: between participants, test the same bytes.
# Run: python -I tools/build_playtest.py playtest-2          (then serve builds/<name>/ and open index.html)
# (playtest-1 was made before the game was self-contained; it lives in ../builds/playtest-1 with the old two-folder layout.)
import sys, shutil, hashlib, pathlib, datetime, re

name = sys.argv[1] if len(sys.argv) > 1 else 'playtest-1'
HERE = pathlib.Path(__file__).resolve().parent
GAME = HERE.parent                      # the game's own folder
OUT = GAME / 'builds' / name
if OUT.exists(): sys.exit(f'{OUT} already exists: a build is never rebuilt. Name a new one.')

def copy(src, dst, pattern='*'):
    for f in sorted(src.glob(pattern)):
        if f.is_file():
            (dst / f.relative_to(src)).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(f, dst / f.relative_to(src))

g = OUT
copy(GAME, g, '*.js'); copy(GAME, g, 'index.html')
for d in ('stage', 'rules', 'art'): copy(GAME / d, g / d, '**/*')
shutil.copy2(GAME / 'docs' / 'PLAYTEST_GUIDE.md', OUT / 'PLAYTEST_GUIDE.md')

stamp = f'{name} ({datetime.date.today().isoformat()})'
gj = g / 'game.js'; src = gj.read_text(encoding='utf-8')
assert "const BUILD = 'dev';" in src, 'game.js has no BUILD line to stamp'
gj.write_text(src.replace("const BUILD = 'dev';", f"const BUILD = {stamp!r};"), encoding='utf-8')

lines = [f'Hollowmarch {stamp}', 'Serve this folder and open index.html.', '']
for f in sorted(OUT.rglob('*')):
    if f.is_file() and f.name != 'BUILD.txt':
        lines.append(f'{hashlib.sha256(f.read_bytes()).hexdigest()[:16]}  {f.relative_to(OUT).as_posix()}')
(OUT / 'BUILD.txt').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print(f'built {OUT} ({len(lines) - 3} files)')
