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
]

