"""Draws Address Book's two small pictures, 16 by 16, pixel by pixel in the style of the Windows
98 icon pack (a one pixel black outline, flat fills):

  wab-group.png    two people side by side, the mark of a group in the Folders and Groups tree
  wab-delete.png   a red cross, the toolbar's Delete

Run it from the repository root: python tools/build-wab-art.py
"""
from PIL import Image

PAL = {'.': None, 'k': (0, 0, 0), 'y': (255, 255, 0), 'n': (0, 0, 128), 'G': (0, 128, 0), 'r': (255, 0, 0), 'd': (128, 0, 0)}

HEAD = ['.kkk.',
        'kyyyk',
        'kyyyk',
        'kyyyk',
        '.kkk.']
BODY = ['.kbbbk.',
        'kbbbbbk',
        'kbbbbbk',
        'kbbbbbk',
        'kkkkkkk']


def person(g, x0, y0, body):
    for y, r in enumerate(HEAD):
        for x, c in enumerate(r):
            if c != '.':
                g[y0 + y][x0 + 1 + x] = c
    for y, r in enumerate(BODY):
        for x, c in enumerate(r):
            if c != '.':
                g[y0 + 5 + y][x0 + x] = body if c == 'b' else c


def save(name, g):
    im = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
    for y in range(16):
        for x in range(16):
            c = PAL[g[y][x]]
            if c:
                im.putpixel((x, y), c + (255,))
    im.save('assets/ui/glyphs/' + name)


g = [['.'] * 16 for _ in range(16)]
person(g, 1, 2, 'n')
person(g, 8, 4, 'G')
save('wab-group.png', g)

g = [['.'] * 16 for _ in range(16)]
for i in range(3, 13):
    for x in (i, i + 1):
        g[i][x - 1] = 'r'
        g[i][14 - x + 1] = 'r'
save('wab-delete.png', g)
