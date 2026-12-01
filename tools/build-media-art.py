"""Draws the transport glyphs of CD Player, Sound Recorder and Citrouille Media Player:
assets/ui/media-glyphs.png, pixel by pixel, no smoothing.

The sheet is 16 cells across, each 16 by 16: the top row is the glyph in black (the record
dot red, the volume dots dark red), the bottom row the same glyph greyed the way Windows
greys a button's picture, in grey with a white copy one pixel down and to the right. The
order of the cells is in GLYPHS, and js/mmedia.js (MM.GLYPHS) lists the same names.

Run it from the repository root: python tools/build-media-art.py
"""
from PIL import Image

GLYPHS = ['play', 'stop', 'pause', 'record', 'rewind', 'forward', 'previous', 'next',
          'back', 'skip', 'eject', 'speaker', 'muted', 'dot', 'mixer', 'spare']


def blank():
    return [[0] * 16 for _ in range(16)]


def rect(g, x, y, w, h):
    for j in range(y, y + h):
        for i in range(x, x + w):
            g[j][i] = 1


def tri_right(g, x, y, h):
    """a right-pointing triangle, h rows tall (odd), the tip at the right"""
    cols = (h + 1) // 2
    for c in range(cols):
        hh = h - 2 * c
        rect(g, x + c, y + c, 1, hh)


def tri_left(g, x, y, h):
    cols = (h + 1) // 2
    for c in range(cols):
        hh = h - 2 * c
        rect(g, x + cols - 1 - c, y + c, 1, hh)


def play():
    g = blank(); tri_right(g, 5, 2, 11); return g


def stop():
    g = blank(); rect(g, 4, 4, 8, 8); return g


def pause():
    g = blank(); rect(g, 4, 3, 3, 10); rect(g, 9, 3, 3, 10); return g


def record():
    g = blank()
    for r, w in enumerate([4, 6, 8, 10, 10, 10, 10, 8, 6, 4]):
        rect(g, 8 - w // 2, 3 + r, w, 1)
    return g


def rewind():
    g = blank(); rect(g, 3, 3, 2, 10); tri_left(g, 6, 3, 9); return g


def forward():
    g = blank(); rect(g, 11, 3, 2, 10); tri_right(g, 5, 3, 9); return g


def previous():
    g = blank(); rect(g, 1, 3, 2, 10); tri_left(g, 4, 4, 7); tri_left(g, 9, 4, 7); return g


def nextg():
    g = blank(); rect(g, 13, 3, 2, 10); tri_right(g, 3, 4, 7); tri_right(g, 8, 4, 7); return g


def back():
    g = blank(); tri_left(g, 2, 4, 7); tri_left(g, 7, 4, 7); return g


def skip():
    g = blank(); tri_right(g, 4, 4, 7); tri_right(g, 9, 4, 7); return g


def eject():
    g = blank()
    for r, (x, w) in enumerate([(7, 2), (6, 4), (5, 6), (4, 8), (3, 10)]):
        rect(g, x, 2 + r, w, 1)
    rect(g, 3, 10, 10, 3)
    return g


def speaker():
    g = blank()
    rect(g, 2, 6, 3, 4)
    for c, h in enumerate([6, 8, 10, 12]):
        rect(g, 5 + c, 8 - h // 2, 1, h)
    return g


def muted():
    g = blank()
    rect(g, 1, 6, 3, 4)
    for c, h in enumerate([6, 8, 10]):
        rect(g, 4 + c, 8 - h // 2, 1, h)
    for i in range(6):
        g[5 + i][9 + i] = 1
        g[10 - i][9 + i] = 1
    return g


def dot():
    g = blank(); rect(g, 5, 5, 6, 6); return g


def mixer():
    g = blank()
    rect(g, 4, 2, 2, 12); rect(g, 10, 2, 2, 12)
    rect(g, 2, 9, 6, 3); rect(g, 8, 4, 6, 3)
    return g


def spare():
    return blank()


MAKERS = {'play': play, 'stop': stop, 'pause': pause, 'record': record, 'rewind': rewind,
          'forward': forward, 'previous': previous, 'next': nextg, 'back': back, 'skip': skip,
          'eject': eject, 'speaker': speaker, 'muted': muted, 'dot': dot, 'mixer': mixer,
          'spare': spare}
INK = {'record': (255, 0, 0, 255), 'dot': (128, 0, 0, 255)}

sheet = Image.new('RGBA', (16 * 16, 32), (0, 0, 0, 0))
px = sheet.load()
for n, name in enumerate(GLYPHS):
    g = MAKERS[name]()
    ink = INK.get(name, (0, 0, 0, 255))
    for y in range(16):
        for x in range(16):
            if g[y][x]:
                px[n * 16 + x, y] = ink
    # greyed: a white copy one pixel right and down, the grey over it
    for y in range(16):
        for x in range(16):
            if g[y][x]:
                if x + 1 < 16 and y + 1 < 16 and not g[y + 1][x + 1]:
                    px[n * 16 + x + 1, 16 + y + 1] = (255, 255, 255, 255)
    for y in range(16):
        for x in range(16):
            if g[y][x]:
                px[n * 16 + x, 16 + y] = (128, 128, 128, 255)
sheet.save('assets/ui/media-glyphs.png')
print('wrote assets/ui/media-glyphs.png')
