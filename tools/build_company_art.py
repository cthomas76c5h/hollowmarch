# Builds art/company.js: map sprites for the company members who had none of their own: the Act I recruits
# (recruits.js: Kit Sallow, Odile Pennywort, Captain Edda Dunmore), Maud Fenner and Corlis.
# Run from games/hollowmarch: python tools/build_company_art.py
#
# 24x24, facing right, feet on the bottom rows, Dusk outline, hand-placed like art/units.js; frame 1 is frame 0 with
# the upper body settled a pixel. Keys are art/pal.js palette keys.
#   Kit: the three hats he kept from the hill (brown, sage, ivory with a feather); a sword.
#   Odile: a straw hat stuck with dried flowers; a teal shawl; a staff with a ring-lens on top.
#   Dunmore: cropped grey hair, Greywater's grey coat, a dark half-cape; a sword held upright.
#   Maud: a mist-blue headscarf, a quiver, her bow.
#   Corlis: dark hair, a leather jerkin, the axe on his shoulder, the Pennants' grey rag still round his arm.
import json, pathlib

# ---------------------------------------------------------------- map sprites
KIT = [
    '.........KKKK..a........',
    '........KVVVvKKaK.......',
    '.......KKKKKKKK.........',
    '........KGGGgK..........',
    '......KKKgggKKKK........',
    '.......KRRRRrrK.........',
    '......KrrrrrrrrrK.......',
    '........KQPPPPK.........',
    '........KQPPKPK.....W...',
    '.........KPPPpK....wK...',
    '..........KqqK....wK....',
    '.......KVvrVvK...wK.....',
    '......KVKrRrrKKPyK......',
    '.....KVK.KrRrK..........',
    '.....KPK.KrRrK..........',
    '......K..KkYkK..........',
    '.........KiIiiK.........',
    '........KiK.KiK.........',
    '.......KiK...KiK........',
    '......KiK.....KiK.......',
    '.....KrK.......KrK......',
    '.....KrK.......KrK......',
    '....KrrK.......KrrK.....',
    '....KKKK.......KKKK.....',
]
ODILE = [
    '...............KYK......',
    '..............KY.YK.....',
    '.........KKKK..KYK......',
    '........KtTaTK.KxK......',
    '.......KTEtTAtKKxK......',
    '....KKKtttttttttKKK.....',
    '.......KQPPPPKKKxK......',
    '.......KQPPKPK.KxK......',
    '........KPPPpK.KxK......',
    '.........KqqK..KxK......',
    '.......KtTTTtK.KxK......',
    '......KtTVVVTtKKxK......',
    '.....KrKTVVVTPPPxK......',
    '.....KRrKVVVTtKKxK......',
    '.....KrrKVVVTtK.KxK.....',
    '......KKtVVVTtK.KxK.....',
    '......KtTVVVTtK.KxK.....',
    '.....KtTTVVVTTtKKxK.....',
    '.....KtTTVVVTTtKKxK.....',
    '....KtTTTVVVTTTtKxK.....',
    '....KtTTTVVVTTTtKxK.....',
    '....KuttttttttttKxK.....',
    '......KkK...KkK.KxK.....',
    '......KKK...KKK.KKK.....',
]
DUNMORE = [
    '........................',
    '................KWK.....',
    '..........KKKK..KwK.....',
    '.........KmmmLK.KwK.....',
    '........KmLLLLK.KwK.....',
    '........KLQPPPK.KwK.....',
    '........KLPPKPK.KwK.....',
    '........KQPPPpK.KwK.....',
    '.........KqPpK..KwK.....',
    '.....KKKKKqqKKKKKwK.....',
    '....KIIkKmUUmKlKKwK.....',
    '...KIIIkKlLLLlKKyyyK....',
    '...KIIIkKlLLLlKPPPK.....',
    '...KIIkKKlLLLlKKxK......',
    '...KIIkKKlLLLlK.........',
    '....KIkKKkkykkK.........',
    '....KIK.KlLlLlK.........',
    '.....K..KlLKKLlK........',
    '........KkK..KkK........',
    '........KkK..KkK........',
    '........KkK..KkK........',
    '........KkK..KkK........',
    '.......KkkK..KkkK.......',
    '.......KKKK..KKKKK......',
]

MAUD = [
    '........................',
    '........................',
    '................KK......',
    '.........KKKKK..KxK.....',
    '........KTTTUTK.KvxK....',
    '.......KtTTTTTK.KvxK....',
    '.......KrQPPPPKKv.xK....',
    '....KKKrQPPKPKKv..xK....',
    '...KwKwKrPPPpK.v..xK....',
    '...KxKxKQKqqK..v..xK....',
    '...KxKxKgGGGgK.v..xK....',
    '...KxKxgGGGGgK.v..xK....',
    '...KxKxgGgGGgGGPPPxK....',
    '...KKKKgGgGGhK.v..xK....',
    '......KkkkykkK.v..xK....',
    '......KgGgGGgK.v..xK....',
    '......KgGgGGgK.v.xK.....',
    '.......KrKKrK...KxK.....',
    '.......KrKKrK...KK......',
    '.......KrKKrK...........',
    '.......KsKKsK...........',
    '.......KsKKsK...........',
    '......KkkKKkkK..........',
    '......KKKKKKKK..........',
]
CORLIS = [
    '..KKK...................',
    '.KVVvK..................',
    'KwvvxK..................',
    'KwvxKxK.................',
    'KvxK.KxK.KKKKK..........',
    '.KK...KxKkIkIkK.........',
    '.......KxkIkkkK.........',
    '.......KKQPPPPK.........',
    '........KQPPKPK.........',
    '........KiPPPiK.........',
    '.........KiqiK..........',
    '....KKKKrRRRRrKKK.......',
    '...KPPKrRRRRRRrPPK......',
    '...KpKLLKRRRRRrKpK......',
    '...KpKLLKrRRRrKKqK......',
    '....KKKKkkkykkKxK.......',
    '......KrRrKrRrKxK.......',
    '......KkIKKKIkKKK.......',
    '......KkK...KkK.........',
    '.....KkK.....KkK........',
    '.....KkK.....KkK........',
    '....KrK.......KrK.......',
    '...KrrK.......KrrK......',
    '...KKKK.......KKKK......',
]

# Rook (Act II, the Hollowwood): Maud's archer's stance, in a rook-black hood with one black feather stood up in it,
# moss-dark clothes, a brown quiver; the same short bow.
ROOK = [r.translate(str.maketrans({'T': 'k', 'U': 'I', 't': 'K', 'g': 'h', 'G': 'g', 'h': 'k', 'w': 's', 'r': 'k'})) for r in MAUD]
ROOK[1] = '..........KK............'
ROOK[2] = '.........KIK....KK......'
ROOK[3] = '.........KKKKK..KxK.....'

# Bryony Marrow (the lock-keeper's daughter, docs/ADVENTURE_REVIEW.md): Dunmore's upright stance, in a knitted clay-red
# cap, a sea-green oilskin, a coil of rope over one shoulder; the Boathook held upright, its iron hook curled at the top.
def _tansy():
    g = [list(r) for r in DUNMORE]
    for j, r in enumerate(g):
        for i, c in enumerate(r):
            if j <= 8: r[i] = {'m': 'R', 'L': 'r'}.get(c, c)
            elif j <= 17: r[i] = {'L': 't', 'l': 'u', 'I': 'v', 'y': 'x', 'U': 'T'}.get(c, c)
            if c in 'wW': r[i] = 'x'
    g[0] = list('...............KKK......'); g[1] = list('..............KI.IK.....')
    g[2] = list('..........KKKK..KIK.....')
    return [''.join(r) for r in g]
TANSY = _tansy()

def bob(g, s):
    """frame 1: everything above row s sinks a pixel"""
    return [('.' * len(r)) if j == 0 else g[j - 1] if j <= s else r for j, r in enumerate(g)]

if __name__ == '__main__':
    sprites = {'kit': KIT, 'odile': ODILE, 'dunmore': DUNMORE, 'maud': MAUD, 'corlis': CORLIS, 'rook': ROOK, 'tansy': TANSY}
    for k, g in sprites.items(): assert len(g) == 24 and all(len(r) == 24 for r in g), k
    units = {k: [g, bob(g, 12)] for k, g in sprites.items()}
    out = pathlib.Path(__file__).resolve().parent.parent / 'art' / 'company.js'
    out.write_text('// Generated by tools/build_company_art.py: do not edit by hand. Map sprites for the company (HM.units),\n'
                   '// keyed kit, odile, dunmore, maud, corlis, rook, tansy.\n'
                   '(function () { const HM = window.HM; Object.assign(HM.units = HM.units || {}, ' + json.dumps(units) + '); })();\n', encoding='utf-8')
    print('wrote', out)
