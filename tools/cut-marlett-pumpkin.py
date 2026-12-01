# Writes tools/marlett-pumpkin.txt, the one-colour pumpkin that stands where Marlett's
# Windows flag stood (see PixelFont.SetGlyphOverride and tools/build-fonts.ps1). The pumpkin
# is the one of the Tarte logo, assets/tarte-logo.png, cut the way tools/build-welcome-banner.py
# cuts it: everything right of the "2000" lettering. Its body and stem are one silhouette,
# a pixel is ink where at least half of it is opaque. The file is the master, 48 columns,
# which the font build cuts down to each pixel size; sizes that come out unreadable have a
# hand-drawn "size N" picture below it, which this script keeps when it writes the file again.
#     python tools/cut-marlett-pumpkin.py

import os
from PIL import Image

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
out = os.path.join(here, 'marlett-pumpkin.txt')
COLS = 48

src = Image.open(os.path.join(root, 'assets', 'tarte-logo.png')).convert('RGBA')
src = src.crop(src.getchannel('A').getbbox())
px = src.load()
white = lambda p: p[3] >= 40 and p[0] > 235 and p[1] > 235 and p[2] > 235
coloured = lambda p: p[3] >= 40 and not white(p)
last = max(x for x in range(src.width // 2) for y in range(src.height * 3 // 4, src.height) if coloured(px[x, y]))
cut = next(x for x in range(last + 1, src.width) if any(coloured(px[x, y]) for y in range(src.height)))
pk = src.crop((cut, 0, src.width, src.height))
pk = pk.crop(pk.getchannel('A').getbbox())

rows = round(COLS * pk.height / pk.width)
a = pk.getchannel('A').resize((COLS, rows), Image.BOX)       # area average of the opacity
m = a.load()
master = [''.join('#' if m[x, y] >= 128 else '.' for x in range(COLS)) for y in range(rows)]

hand = ''
if os.path.exists(out):
    t = open(out, encoding='ascii').read()
    i = t.find('\nsize ')
    if i >= 0:
        hand = t[i:]
head = ('// The pumpkin of the Tarte logo as a one-colour picture, # for ink. Written by\n'
        '// tools/cut-marlett-pumpkin.py; the "size N" pictures are drawn by hand and kept.\n')
open(out, 'w', encoding='ascii', newline='\n').write(head + 'master\n' + '\n'.join(master) + '\n' + hand)
print('wrote', out, COLS, 'x', rows)
