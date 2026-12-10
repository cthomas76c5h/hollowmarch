# The road a simulated player walks through Act I (shared by playthrough.py and campaign.py).
# who the player is: answers a curious, decent player would choose
PREF = ['give them food', 'leave them', 'Garran speaks', 'walk into the city', 'go down the stair', 'walk into hollowmarch',
        'march on the fords', 'lay siege', 'hold the vale', '^fight$']
# Stage 0 is played inside start(): Saltmere, Hollowmarch and its hearing, the fords, Jory's ambush, home again.
ROUTE = [
  ('stage1', [('walk', 3, 7), ('walk', 37, 4), ('camp',), ('walk', 44, 9), ('walk', 50, 4), ('walk', 9, 13), ('camp',),
              ('promote',), ('walk', 9, 5), ('camp',), ('walk', 27, 16), ('walk', 19, 21), ('walk', 31, 20), ('camp',),
              ('walk', 21, 24), ('walk', 15, 24), ('walk', 6, 23), ('walk', 10, 25), ('walk', 8, 20), ('camp',),
              ('walk', 29, 26), ('walk', 33, 32), ('walk', 15, 33), ('walk', 26, 36), ('camp',), ('walk', 6, 23), ('walk', 31, 20),
              ('shot', 'stage1-map'), ('walk', 13, 30)]),
  ('stage2', [('camp',), ('promote',), ('walk', 15, 33), ('walk', 9, 5), ('camp',), ('walk', 27, 16), ('walk', 31, 20), ('camp',), ('walk', 38, 26), ('walk', 46, 32), ('camp',),
              ('walk', 42, 27), ('walk', 51, 22), ('camp',), ('walk', 19, 21), ('walk', 27, 16), ('promote',), ('shot', 'stage2-map'), ('walk', 45, 25)]),
  ('stage3', [('camp',), ('walk', 46, 32), ('walk', 9, 5), ('camp',)]),
  # Act II's first region (hollowfolk.js): out by the old forest road, past the Ashen outriders, into the forty-seventh village
  ('hollowwood', [('camp',), ('promote',), ('walk', 6, 25), ('walk', 6, 26), ('walk', 4, 21)]),
  # Act II's second region (morna.js): along the strand road past Corlis's old company (b9), the packet to Cassiel
  ('cassiel', [('camp',), ('promote',), ('walk', 25, 35), ('walk', 20, 35)]),
  # Act II's third (charter.js): east past Crownfall and the old stone, by the guides on the Avel road (b10), to the College
  ('avel', [('camp',), ('promote',), ('walk', 52, 22), ('walk', 55, 23)]),
  # Act II's fourth (exile.js): north up the Hollow past the bounty men (b12), to the upper ferry, once two regions point there
  ('exile', [('camp',), ('promote',), ('walk', 47, 19), ('walk', 47, 18), ('walk', 46, 16)]),
  # Act II's last chapter (capital.js): the King's Road north to the capital, and down under it to the Throne
  ('capital', [('camp',), ('promote',), ('walk', 24, 16), ('camp',), ('walk', 24, 6), ('camp',), ('walk', 28, 1), ('walk', 28, 0)]),  # round by the ford: two nights on the road (Merrin reads at camp)
  # Act III's first chapter (square.js): back into the capital for Seraphine, after a night's camp outside the walls
  ('square', [('camp',), ('promote',), ('walk', 28, 1), ('walk', 28, 0)]),
  # Act III, depth 2 (genealogist.js): a night outside the walls, then back in and down under the palace
  ('genealogist', [('camp',), ('promote',), ('walk', 28, 1), ('walk', 28, 0)]),
  # Act III, depth 3 (cityleft.js): no battle, back down past the cellars into the city that left, every thing looked at
  ('citythatleft', [('camp',), ('walk', 28, 1), ('walk', 28, 0)]),
]


# Act II's regions in another order (docs/ACT_II_REVIEW.md): the act's replayability is leverage between regions, so a
# second order has to play differently. ORDERS['b']: Avel first, then Cassiel, then straight to the capital after only
# two regions (no Hollowwood, no exile). Opt in with --order=b.
def in_order(route, segs):
    act1 = [s for s in route if s[0] in ('prologue', 'stage1', 'stage2', 'stage3')]
    by = dict(route)
    return act1 + [(s, by[s]) for s in segs]
ORDERS = {'a': ['hollowwood', 'cassiel', 'avel', 'exile', 'capital', 'square', 'genealogist', 'citythatleft'], 'b': ['avel', 'cassiel', 'capital', 'square', 'genealogist', 'citythatleft']}
# all six orders of the three regions (the director's P1), each then the exile, the capital and the Square: --order=hca etc.
_R = {'h': 'hollowwood', 'c': 'cassiel', 'a': 'avel'}
for _p in ('hca', 'hac', 'cha', 'cah', 'ahc', 'ach'): ORDERS[_p] = [_R[k] for k in _p] + ['exile', 'capital', 'square', 'genealogist', 'citythatleft']


# Lock-Keeper's Key (lockhouse.js, docs/ADVENTURE_REVIEW.md), taken by a player who follows the rumours: buy the pedlar's
# map in Hollowmarch, go down the cliff stair at the strand (16,35), meet Bryony on the water-stair (the wheel, else Maud),
# then out along the water-road to the second lock (27,38). Played before Greywater, so her crew come to the sluice.
# Opt in with --adventure (playthrough.py, campaign.py); the plain ROUTE stays the baseline.
ADVENTURE_PREF = ['buy the map', 'go down the cliff stair', 'show her the bronze wheel', 'Maud talks to her']
ADVENTURE_STEPS = [('walk', 16, 35), ('walk', 28, 37), ('walk', 27, 38), ('shot', 'adventure-map')]

def with_adventure(route):
    """the same road, with the detour taken once the company has been back to Hollowmarch and to the lamp-house"""
    out = []
    for seg, steps in route:
        if seg == 'stage1':
            k = steps.index(('walk', 15, 33)) + 1  # on the strand road, after the city (the lantern) and Hollowmarch (the map)
            steps = steps[:k] + ADVENTURE_STEPS + steps[k:]
        out.append((seg, steps))
    return out
