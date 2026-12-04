# Builds art/company.js: map sprites and dialogue portraits for the company members who had no art of their own: the
# Act I recruits (recruits.js: Kit Sallow, Odile Pennywort, Captain Edda Dunmore), Maud Fenner and Corlis.
# Run from games/hollowmarch: python tools/build_company_art.py
#
# Sprites: 24x24, facing right, feet on the bottom rows, Dusk outline, hand-placed (like art/units.js); frame 1 is
# frame 0 with the upper body settled a pixel. Portraits: 80x96 busts facing right, light from the upper left, painted
# from layered shapes with a cel shadow band, an outline, and the features placed by hand (like the archive's
# portraits_a.js). Keys are art/pal.js palette keys.
#   Kit: four hats on the hill, three kept (brown with a heron's hole, sage, ivory with a feather); a red scarf; a grin.
#   Odile: a straw hat stuck all over with dried flowers; a lens on a cord; a satchel; a staff with a ring-lens on top.
#   Dunmore: cropped grey hair, an old scar, Greywater's grey coat with the badge cut off; a sword held upright.
#   Maud: the huntress. A mist-blue headscarf over auburn hair with a grey streak, a plait, crow's feet; a sage cloak with
#     the hood down, a quiver over her near shoulder, the bow stave over her far one.
#   Corlis: young, dark hair short at the sides, stubble, a notched ear; a leather jerkin, the axe on his shoulder, and
#     the Pennants' grey rag still knotted round his arm.
import math, json, pathlib
# Portrait painter: layered shapes -> cel-shaded, outlined 80x96 grids in the pal.js keys. Light from the upper left.
SHADE = dict(w='V', V='v', v='x', x='k', m='L', L='l', l='I', I='k', i='I', k='K', K='K', U='T', T='t', t='u', u='k', H='G', G='g', g='h', h='k',
             S='R', R='r', r='s', s='K', P='p', p='q', q='Q', Q='s', F='E', E='r', D='s', a='A', A='Z', Z='K', Y='y', y='x', b='B', B='k', N='n', n='u', W='w')
LIGHT = dict(K='k', k='I', I='i', i='l', l='L', L='m', m='w', u='t', t='T', T='U', U='w', h='g', g='G', G='H', H='w', x='v', v='V', V='w', w='W',
             s='r', r='R', R='S', S='P', Q='q', q='p', p='P', P='w', E='F', F='W', D='E', Z='A', A='a', a='m', y='Y', Y='F', B='b', b='U', n='N', N='U', W='W')
W, H = 80, 96
class Canvas:
    def __init__(s):
        s.c = [['.'] * W for _ in range(H)]; s.reg = [[-1] * W for _ in range(H)]; s.n = 0; s.meta = {}
    def shape(s, inside, col, shade=3, light=True, line=True):
        """inside(x, y) -> bool. shade: width of the lower-right shadow band (0: flat)."""
        rid = s.n; s.n += 1; s.meta[rid] = (col, line)
        pts = {(x, y) for y in range(H) for x in range(W) if inside(x + .5, y + .5)}
        for (x, y) in pts:
            c = col
            if shade and ((x + shade, y + shade) not in pts or (x + shade, y) not in pts and (x, y + shade) not in pts): c = SHADE.get(col, col)
            elif light and ((x - 1, y - 1) not in pts and (x - 1, y) not in pts or (x, y - 1) not in pts and (x - 1, y - 1) not in pts): c = LIGHT.get(col, col)
            s.c[y][x] = c; s.reg[y][x] = rid
        return rid
    def px(s, x, y, c):
        if 0 <= x < W and 0 <= y < H: s.c[y][x] = c
    def row(s, y, x0, x1, c):
        for x in range(x0, x1 + 1): s.px(x, y, c)
    def finish(s):
        out = [r[:] for r in s.c]
        for y in range(H):
            for x in range(W):
                r = s.reg[y][x]
                if r < 0:  # silhouette outline
                    if any(0 <= x + dx < W and 0 <= y + dy < H and s.reg[y + dy][x + dx] >= 0 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))): out[y][x] = 'K'
                    continue
                if not s.meta[r][1]: continue
                # an outlined shape drawn over another: a dark line where it meets an earlier region
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < W and 0 <= ny < H and 0 <= s.reg[ny][nx] < r and s.meta[s.reg[ny][nx]][0] != s.meta[r][0]:
                        out[y][x] = 'K'; break
        for (x, y, c) in getattr(s, 'late', []): out[y][x] = c
        return [''.join(r) for r in out]
    def over(s, x, y, c):  # painted after outlining
        s.__dict__.setdefault('late', []).append((x, y, c))
def ell(cx, cy, rx, ry, rot=0):
    ca, sa = math.cos(rot), math.sin(rot)
    def f(x, y):
        dx, dy = x - cx, y - cy; u = dx * ca + dy * sa; v = -dx * sa + dy * ca
        return (u / rx) ** 2 + (v / ry) ** 2 <= 1
    return f
def poly(*pts):
    def f(x, y):
        inside = False; n = len(pts)
        for i in range(n):
            (x1, y1), (x2, y2) = pts[i], pts[(i + 1) % n]
            if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: inside = not inside
        return inside
    return f
def union(*fs): return lambda x, y: any(f(x, y) for f in fs)
def minus(a, b): return lambda x, y: a(x, y) and not b(x, y)
def rect(x0, y0, x1, y1): return lambda x, y: x0 <= x < x1 and y0 <= y < y1

def eye(C, x0, y, w, iris, brow, lid='K'):
    for i in range(w): C.over(x0 + i, y - 3, brow)
    C.over(x0 + w, y - 4, brow)
    for i in range(w): C.over(x0 + i, y, lid)
    C.over(x0 - 1, y + 1, lid)
    for i in range(w): C.over(x0 + i, y + 1, 'w')
    for i in range(w): C.over(x0 + i, y + 2, 'w')
    C.over(x0 + w - 3, y + 1, iris); C.over(x0 + w - 2, y + 1, 'K'); C.over(x0 + w - 3, y + 2, iris); C.over(x0 + w - 2, y + 2, iris)
    C.over(x0 + w - 3, y + 1, 'W')
def face(C, cx, cy, skin='P', eye_c='h', brow='Q', mouth='q', age=0, smile=0):
    ey = cy + 3
    eye(C, cx - 9, ey, 6, eye_c, brow)
    eye(C, cx + 4, ey, 5, eye_c, brow)
    # nose: down the far side of the face, its tip on the cheek line
    for j in range(4): C.over(cx + 11, ey + 1 + j, SHADE[skin])
    C.over(cx + 12, ey + 7, SHADE[SHADE[skin]]); C.over(cx + 11, ey + 7, SHADE[SHADE[skin]])
    my = ey + 13
    for i in range(6): C.over(cx + 4 + i, my, 'Q')
    C.over(cx + 10, my, mouth)
    if smile: C.over(cx + 3, my - 1, 'Q'); C.over(cx + 10, my - 1, 'Q')
    C.over(cx + 5, my + 2, SHADE[skin]); C.over(cx + 6, my + 2, SHADE[skin]); C.over(cx + 7, my + 2, SHADE[skin])
    if age:
        for i in range(4): C.over(cx - 9 + i, ey + 4, SHADE[skin])
        C.over(cx + 1, my - 2, SHADE[skin]); C.over(cx, my - 3, SHADE[skin])

def head(C, cx, cy, skin='P', chin=(0, 0)):
    skull = ell(cx - 1, cy - 2, 16, 18)
    j = poly((cx - 15, cy + 2), (cx + 13, cy - 2), (cx + 14, cy + 8), (cx + 13, cy + 15), (cx + 6 + chin[0], cy + 22 + chin[1]), (cx - 3, cy + 22 + chin[1]), (cx - 13, cy + 13))
    nose = poly((cx + 12, cy + 1), (cx + 17, cy + 10), (cx + 13, cy + 12))
    return C.shape(union(skull, j, nose), skin, shade=4)
def neck(C, cx, cy, skin='P', w=12):
    C.shape(rect(cx - w // 2, cy + 14, cx + w // 2 + 1, cy + 32), skin, shade=0)
    C.shape(rect(cx - w // 2, cy + 14, cx - w // 2 + 4, cy + 30), SHADE[skin], shade=0, line=False)
    C.shape(poly((cx - w // 2, cy + 18), (cx + w // 2 + 1, cy + 14), (cx + w // 2 + 1, cy + 20), (cx - w // 2, cy + 24)), SHADE[skin], shade=0, line=False)
def ear(C, cx, cy, skin='P'):
    C.shape(ell(cx - 13, cy + 4, 3, 5), skin, shade=1)
def body(C, col, top=72, shade=5):
    return C.shape(poly((0, 96), (3, 86), (14, top + 4), (28, top), (54, top), (66, top + 4), (77, 86), (80, 96)), col, shade=shade)
def kit():
    C = Canvas(); cx, cy = 40, 50
    body(C, 'g', top=74)
    C.shape(poly((32, 74), (50, 74), (48, 96), (34, 96)), 'V', shade=2)           # shirt
    C.shape(poly((22, 76), (33, 74), (37, 96), (18, 96)), 'r', shade=2)            # vest
    C.shape(poly((48, 74), (58, 76), (62, 96), (45, 96)), 'r', shade=2)
    neck(C, cx + 1, cy)
    C.shape(poly((26, 68), (56, 66), (60, 74), (46, 80), (40, 90), (36, 80), (28, 76)), 'D', shade=2)   # a red scarf, knotted
    head(C, cx, cy, chin=(0, -2)); ear(C, cx, cy)
    C.shape(poly((23, 42), (28, 34), (54, 34), (56, 40), (50, 38), (46, 42), (40, 39), (34, 43), (29, 41), (27, 56), (24, 54)), 'r', shade=2)   # hair, tousled
    C.shape(union(ell(41, 34, 25, 4), ell(40, 27, 15, 8)), 'R', shade=2)           # the bottom hat: brown, wide, a hole in it
    C.shape(rect(26, 28, 55, 31), 's', shade=0, line=False)
    C.shape(union(ell(41, 18, 15, 3), ell(41, 14, 10, 5)), 'G', shade=2)           # sage, in the middle
    C.shape(ell(42, 7, 7, 4), 'V', shade=2)                                         # an ivory cap on top
    C.shape(poly((46, 6), (60, 0), (62, 1), (50, 8)), 'a', shade=1)                 # and a feather
    C.over(48, 25, 'K'); C.over(49, 25, 'K'); C.over(48, 26, 'K')                   # the heron's hole
    face(C, cx, cy, eye_c='u', brow='s', mouth='s', smile=1)
    for (x, y) in ((cx - 6, cy + 9), (cx - 4, cy + 10), (cx - 8, cy + 10), (cx + 1, cy + 9)): C.over(x, y, 'p')   # freckles
    return C.finish()

def odile():
    C = Canvas(); cx, cy = 40, 52
    body(C, 'T', top=76)                                                             # shawl
    C.shape(poly((31, 76), (51, 76), (53, 96), (29, 96)), 'g', shade=2)             # dress
    C.shape(poly((60, 77), (65, 80), (38, 96), (31, 96)), 'r', shade=0)             # satchel strap
    neck(C, cx + 1, cy, w=11)
    C.shape(ell(25, 50, 7, 8), 'r', shade=2)                                         # her bun, pinned under the hat
    head(C, cx, cy, chin=(-1, -1)); ear(C, cx, cy)
    C.shape(poly((24, 44), (30, 36), (52, 36), (56, 42), (44, 39), (34, 41), (28, 48)), 'r', shade=2)
    C.shape(ell(41, 35, 34, 6), 'v', shade=2)                                        # the brim
    C.shape(ell(40, 26, 15, 11), 'v', shade=3)                                       # the crown
    C.shape(rect(25, 30, 56, 34), 'n', shade=0, line=False)                          # the band
    for (x, y, c) in ((28, 25, 'A'), (32, 20, 'a'), (36, 23, 'Y'), (45, 19, 'E'), (49, 24, 'a'), (52, 28, 'A'), (27, 29, 'S'), (39, 17, 'Y'), (42, 22, 'A'), (57, 31, 'a'), (22, 31, 'Y')):
        for dx, dy in ((0, 0), (1, 0), (0, 1), (1, 1)): C.over(x + dx, y + dy, c)
        C.over(x - 1, y + 1, 'g'); C.over(x + 2, y, 'h')
    face(C, cx, cy, eye_c='n', brow='x', mouth='q', age=1)
    for i in range(16): C.over(56 - i // 3, 74 + i, 'y')                              # the lens on its cord
    for a in range(0, 360, 15):
        C.over(round(51 + 5 * math.cos(math.radians(a))), round(89 + 5 * math.sin(math.radians(a))), 'Y')
    for (x, y) in ((49, 87), (50, 87), (51, 88), (49, 88), (50, 89), (52, 90), (51, 90), (50, 91)): C.over(x, y, 'U')
    C.over(49, 86, 'W'); C.over(48, 87, 'W')
    return C.finish()

def dunmore():
    C = Canvas(); cx, cy = 40, 48
    body(C, 'l', top=72)                                                             # Greywater's coat
    C.shape(poly((0, 96), (2, 84), (14, 74), (26, 72), (32, 96)), 'I', shade=3)     # the half-cape on the near shoulder
    C.shape(poly((28, 68), (56, 66), (60, 76), (24, 78)), 'L', shade=2)             # gorget
    C.shape(rect(54, 82, 64, 90), 'L', shade=0)                                      # where the badge was
    neck(C, cx + 1, cy, w=13)
    head(C, cx, cy, chin=(2, 1)); ear(C, cx, cy)
    C.shape(poly((23, 46), (24, 36), (32, 28), (48, 28), (55, 34), (55, 40), (46, 35), (36, 36), (30, 40), (28, 50)), 'm', shade=2)   # cropped grey hair
    face(C, cx, cy, eye_c='I', brow='l', mouth='q', age=1)
    for i in range(8): C.over(cx - 1 + i, cy - 3 + i, 'r'); C.over(cx + i, cy - 3 + i, 'S')                           # the old scar, brow to cheek
    for x in range(55, 64, 2): C.over(x, 82, 'k'); C.over(x, 89, 'k')                # the stitch holes
    return C.finish()

PORTRAITS = {'kit': kit(), 'odile': odile(), 'dunmore': dunmore()}

def maud():
    C = Canvas(); cx, cy = 40, 50
    C.shape(poly((60, 30), (64, 30), (70, 96), (66, 96)), 'x', shade=1)                 # the bow stave over her far shoulder
    body(C, 'g', top=74)                                                                  # sage cloak, hood down
    C.shape(poly((16, 78), (30, 70), (54, 70), (66, 78), (56, 84), (40, 80), (26, 84)), 'h', shade=2)   # the hood, fallen round her shoulders
    C.shape(poly((32, 80), (48, 80), (50, 96), (30, 96)), 'r', shade=2)                  # leather jerkin
    C.shape(poly((22, 74), (27, 72), (52, 96), (46, 96)), 's', shade=0)                  # the quiver strap
    for x in range(10, 22, 3): C.shape(poly((x, 64), (x + 2, 64), (x + 3, 76), (x + 1, 76)), 'w', shade=0)   # fletching over her near shoulder
    neck(C, cx + 1, cy)
    C.shape(poly((22, 44), (26, 52), (24, 66), (20, 70), (18, 60)), 'r', shade=2)        # her plait, down her back
    head(C, cx, cy, chin=(0, -1)); ear(C, cx, cy)
    C.shape(poly((24, 44), (27, 36), (52, 35), (56, 41), (48, 39), (40, 41), (32, 40), (28, 50)), 'r', shade=2)   # auburn hair
    C.shape(poly((40, 37), (46, 36), (44, 40), (40, 40)), 'v', shade=0, line=False)      # a grey streak
    C.shape(union(ell(39, 30, 17, 10), poly((22, 30), (56, 30), (56, 36), (22, 38))), 'T', shade=3)   # the headscarf
    C.shape(poly((22, 34), (16, 42), (20, 44), (26, 36)), 'T', shade=1)                  # its knot, tails behind
    face(C, cx, cy, eye_c='h', brow='r', mouth='q', age=1)
    for (x, y) in ((cx + 9, cy + 1), (cx + 10, cy + 2), (cx - 11, cy + 1)): C.over(x, y, 'p')   # crow's feet: she squints at things far off
    return C.finish()

def corlis():
    C = Canvas(); cx, cy = 40, 50
    C.shape(poly((8, 96), (12, 96), (70, 14), (66, 12)), 'r', shade=0)                   # the axe haft over his shoulder
    C.shape(poly((62, 14), (70, 2), (78, 8), (78, 22), (70, 22)), 'L', shade=2)   # and its head
    body(C, 'r', top=72, shade=5)                                                         # leather jerkin
    C.shape(poly((30, 74), (50, 74), (48, 96), (32, 96)), 'k', shade=2)                  # dark shirt
    C.shape(poly((8, 82), (20, 74), (24, 80), (12, 88)), 'L', shade=2)                   # the grey rag, still knotted at his shoulder
    C.shape(poly((10, 86), (6, 94), (9, 95), (13, 88)), 'L', shade=1)
    neck(C, cx + 1, cy, skin='p', w=13)
    head(C, cx, cy, skin='p', chin=(1, 0)); ear(C, cx, cy, skin='p')
    C.shape(poly((24, 46), (25, 34), (32, 26), (40, 24), (50, 26), (56, 34), (55, 40), (50, 36), (46, 40), (42, 35), (36, 40), (32, 37), (28, 44), (27, 50)), 'k', shade=2)   # dark hair, short at the sides
    C.shape(poly((40, 24), (46, 20), (44, 27)), 'k', shade=0)
    face(C, cx, cy, skin='p', eye_c='r', brow='K', mouth='Q', smile=1)
    for (x, y) in ((cx - 2, cy + 16), (cx + 1, cy + 18), (cx + 4, cy + 19), (cx + 8, cy + 18), (cx + 10, cy + 15), (cx - 4, cy + 13), (cx + 12, cy + 12), (cx + 2, cy + 20)): C.over(x, y, 'q')   # stubble
    C.over(cx - 14, cy + 1, 'K'); C.over(cx - 13, cy + 1, 'K')                            # a notch out of his ear
    return C.finish()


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

def bob(g, s):
    """frame 1: everything above row s sinks a pixel"""
    return [('.' * len(r)) if j == 0 else g[j - 1] if j <= s else r for j, r in enumerate(g)]

if __name__ == '__main__':
    sprites = {'kit': KIT, 'odile': ODILE, 'dunmore': DUNMORE, 'maud': MAUD, 'corlis': CORLIS}
    portraits = {'kit': kit(), 'odile': odile(), 'dunmore': dunmore(), 'maud': maud(), 'corlis': corlis()}
    for k, g in sprites.items(): assert len(g) == 24 and all(len(r) == 24 for r in g), k
    for k, g in portraits.items(): assert len(g) == 96 and all(len(r) == 80 for r in g), k
    units = {k: [g, bob(g, 12)] for k, g in sprites.items()}
    out = pathlib.Path(__file__).resolve().parent.parent / 'art' / 'company.js'
    out.write_text('// Generated by tools/build_company_art.py: do not edit by hand. Map sprites for the company (HM.units)\n'
                   '// and dialogue portraits (HM.portraitsC), keyed kit, odile, dunmore, maud, corlis.\n'
                   '(function () { const HM = window.HM; Object.assign(HM.units = HM.units || {}, ' + json.dumps(units) + ');\n'
                   '  HM.portraitsC = ' + json.dumps(portraits) + '; })();\n', encoding='utf-8')
    print('wrote', out)
