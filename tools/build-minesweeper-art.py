"""Draws Minesweeper's pictures pixel by pixel, in the style of Windows 2000's own (a 16px
cell, a 13 by 23 seven-segment digit in red on black, a 24px smiley button) and writes

  assets/ui/minesweeper.png   one sheet, laid out as js/minesweeper.js reads it:
      y 0    cells, 16x16, 16 of them side by side, x = 16 * n:
             0 covered, 1 flag, 2 question mark, 3 opened and empty, 4 to 11 the numbers 1 to 8,
             12 mine, 13 mine that was hit (red), 14 flag on a square with no mine (crossed mine),
             15 question mark on a pressed square
      y 16   LED digits, 13x23, x = 13 * n: 0 to 9, 10 minus, 11 blank
      y 39   face buttons, 24x24, x = 24 * n: 0 smile, 1 smile pressed, 2 surprised, 3 dead, 4 sunglasses
  assets/ui/ms-field.png      the 3px sunken edge round the field (7x7, a border-image)
  assets/ui/ms-outer.png      the 3px raised edge round the whole game (7x7, a border-image)

Colours are the classic ones the window uses: face #D4D0C8, highlight white, shadow #808080.
Run it from the repository root: python tools/build-minesweeper-art.py
"""
from PIL import Image
import math

G = (0xD4, 0xD0, 0xC8, 255)
W = (255, 255, 255, 255)
S = (0x80, 0x80, 0x80, 255)
K = (0, 0, 0, 255)
R = (255, 0, 0, 255)
Y = (255, 255, 0, 255)
T = (0, 0, 0, 0)

NUM_COLOURS = [None, (0, 0, 255), (0, 128, 0), (255, 0, 0), (0, 0, 128),
               (128, 0, 0), (0, 128, 128), (0, 0, 0), (128, 128, 128)]

DIGITS = {
    1: ['...##..', '..###..', '.####..', '...##..', '...##..', '...##..', '...##..', '...##..', '.######'],
    2: ['.#####.', '##...##', '.....##', '....##.', '...##..', '..##...', '.##....', '##.....', '#######'],
    3: ['.#####.', '##...##', '.....##', '..####.', '.....##', '.....##', '.....##', '##...##', '.#####.'],
    4: ['....##.', '...###.', '..####.', '.##.##.', '##..##.', '#######', '....##.', '....##.', '....##.'],
    5: ['#######', '##.....', '##.....', '######.', '.....##', '.....##', '.....##', '##...##', '.#####.'],
    6: ['..####.', '.##....', '##.....', '######.', '##...##', '##...##', '##...##', '##...##', '.#####.'],
    7: ['#######', '.....##', '....##.', '....##.', '...##..', '...##..', '..##...', '..##...', '..##...'],
    8: ['.#####.', '##...##', '##...##', '.#####.', '##...##', '##...##', '##...##', '##...##', '.#####.'],
}
QUESTION = ['.#####.', '##...##', '.....##', '....##.', '...##..', '...##..', '.......', '...##..', '...##..']


def put(im, x, y, c):
    if 0 <= x < im.width and 0 <= y < im.height:
        im.putpixel((x, y), c)


def rect(im, x0, y0, x1, y1, c):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            put(im, x, y, c)


def art(im, ox, oy, rows, colour):
    for j, row in enumerate(rows):
        for i, ch in enumerate(row):
            if ch == '#':
                put(im, ox + i, oy + j, colour)


def covered(im, x0, y0):
    rect(im, x0, y0, x0 + 15, y0 + 15, G)
    rect(im, x0, y0, x0 + 14, y0 + 1, W)          # highlight, two thick, top and left
    rect(im, x0, y0, x0 + 1, y0 + 14, W)
    rect(im, x0 + 2, y0 + 14, x0 + 15, y0 + 15, S)  # shadow, two thick, bottom and right
    rect(im, x0 + 14, y0 + 2, x0 + 15, y0 + 15, S)
    put(im, x0 + 15, y0, G)
    put(im, x0, y0 + 15, G)


def opened(im, x0, y0, bg=G):
    rect(im, x0, y0, x0 + 15, y0 + 15, bg)
    rect(im, x0, y0, x0 + 15, y0, S)              # the grid: one shadow line above and left
    rect(im, x0, y0, x0, y0 + 15, S)


def flag(im, x0, y0):
    for y, (a, b) in zip(range(3, 8), [(6, 7), (5, 7), (4, 7), (5, 7), (6, 7)]):
        rect(im, x0 + a, y0 + y, x0 + b, y0 + y, R)
    rect(im, x0 + 8, y0 + 3, x0 + 8, y0 + 10, K)
    rect(im, x0 + 6, y0 + 11, x0 + 10, y0 + 11, K)
    rect(im, x0 + 4, y0 + 12, x0 + 11, y0 + 12, K)


def mine(im, x0, y0, cross=False):
    for y in range(16):
        for x in range(16):
            if math.hypot(x - 7.5, y - 7.5) <= 4.2:
                put(im, x0 + x, y0 + y, K)
    rect(im, x0 + 2, y0 + 7, x0 + 13, y0 + 8, K)  # the spikes
    rect(im, x0 + 7, y0 + 2, x0 + 8, y0 + 13, K)
    for (x, y) in [(3, 3), (4, 4), (12, 3), (11, 4), (3, 12), (4, 11), (12, 12), (11, 11)]:
        put(im, x0 + x, y0 + y, K)
    rect(im, x0 + 5, y0 + 5, x0 + 6, y0 + 6, W)   # the glint
    if cross:
        for i in range(10):
            put(im, x0 + 3 + i, y0 + 3 + i, R)
            put(im, x0 + 4 + i, y0 + 3 + i, R)
            put(im, x0 + 12 - i, y0 + 3 + i, R)
            put(im, x0 + 11 - i, y0 + 3 + i, R)


sheet = Image.new('RGBA', (16 * 16, 16 + 23 + 24), T)

# cells
covered(sheet, 0, 0)
covered(sheet, 16, 0); flag(sheet, 16, 0)
covered(sheet, 32, 0); art(sheet, 32 + 5, 3, QUESTION, K)
opened(sheet, 48, 0)
for n in range(1, 9):
    opened(sheet, 48 + 16 * n, 0)
    art(sheet, 48 + 16 * n + 5, 4, DIGITS[n], NUM_COLOURS[n])
opened(sheet, 192, 0); mine(sheet, 192, 0)
opened(sheet, 208, 0, R); mine(sheet, 208, 0)
opened(sheet, 224, 0); mine(sheet, 224, 0, True)
opened(sheet, 240, 0); art(sheet, 240 + 5, 3, QUESTION, K)

# LED digits: segments a top, b upper right, c lower right, d bottom, e lower left, f upper left, g middle
SEG = {
    'a': (3, 1, 9, 2), 'g': (3, 10, 9, 12), 'd': (3, 20, 9, 21),
    'f': (1, 4, 2, 8), 'b': (10, 4, 11, 8), 'e': (1, 14, 2, 18), 'c': (10, 14, 11, 18),
}
LIT = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg', 'g', '']
for n, segs in enumerate(LIT):
    x0 = 13 * n
    rect(sheet, x0, 16, x0 + 12, 16 + 22, K)
    for s in segs:
        a, b, c, d = SEG[s]
        rect(sheet, x0 + a, 16 + b, x0 + c, 16 + d, R)

# faces: a 16px head, then the button round it
def head(kind):
    f = Image.new('RGBA', (16, 16), T)
    for y in range(16):
        for x in range(16):
            d = math.hypot(x - 7.5, y - 7.5)
            if d <= 7.7:
                put(f, x, y, K if d > 6.6 else Y)
    def eyes():
        rect(f, 5, 5, 6, 6, K); rect(f, 9, 5, 10, 6, K)
    def smile():
        for (x, y) in [(4, 9), (5, 10), (6, 11), (7, 11), (8, 11), (9, 11), (10, 10), (11, 9)]:
            put(f, x, y, K)
    if kind == 'smile':
        eyes(); smile()
    elif kind == 'ooh':
        eyes()
        for (x, y) in [(7, 10), (8, 10), (6, 11), (9, 11), (6, 12), (9, 12), (7, 13), (8, 13)]:
            put(f, x, y, K)
    elif kind == 'dead':
        for ex in (4, 9):
            for (x, y) in [(0, 0), (2, 0), (1, 1), (0, 2), (2, 2)]:
                put(f, ex + x, 4 + y, K)
        for (x, y) in [(6, 10), (7, 10), (8, 10), (9, 10), (5, 11), (10, 11), (4, 12), (11, 12)]:
            put(f, x, y, K)
    elif kind == 'cool':
        rect(f, 3, 4, 12, 4, K)
        rect(f, 3, 5, 12, 5, K)
        rect(f, 4, 6, 6, 6, K); rect(f, 9, 6, 11, 6, K)
        put(f, 7, 5, Y); put(f, 8, 5, Y)
        smile()
    return f


def button(sheet, n, kind, pressed):
    x0, y0 = 24 * n, 16 + 23
    rect(sheet, x0, y0, x0 + 23, y0 + 23, G)
    rect(sheet, x0, y0, x0 + 23, y0, S); rect(sheet, x0, y0 + 23, x0 + 23, y0 + 23, S)
    rect(sheet, x0, y0, x0, y0 + 23, S); rect(sheet, x0 + 23, y0, x0 + 23, y0 + 23, S)
    if not pressed:
        rect(sheet, x0 + 1, y0 + 1, x0 + 22, y0 + 1, W); rect(sheet, x0 + 1, y0 + 1, x0 + 1, y0 + 22, W)
        rect(sheet, x0 + 2, y0 + 22, x0 + 22, y0 + 22, S); rect(sheet, x0 + 22, y0 + 2, x0 + 22, y0 + 22, S)
    h = head(kind)
    d = 5 if pressed else 4
    for y in range(16):
        for x in range(16):
            c = h.getpixel((x, y))
            if c[3]:
                put(sheet, x0 + d + x, y0 + d + y, c)


button(sheet, 0, 'smile', False)
button(sheet, 1, 'smile', True)
button(sheet, 2, 'ooh', False)
button(sheet, 3, 'dead', False)
button(sheet, 4, 'cool', False)
sheet.save('assets/ui/minesweeper.png')


def edge(path, tl, br):
    """A 7x7 border-image: three pixels each side, the middle stretched; tl is the colour above
    and left, br below and right, the corners cut along the diagonal"""
    im = Image.new('RGBA', (7, 7), G)
    for y in range(7):
        for x in range(7):
            top = y if y < 3 else None
            left = x if x < 3 else None
            bottom = 6 - y if y > 3 else None
            right = 6 - x if x > 3 else None
            c = None
            # distance to each side, the nearest side within 3 pixels decides, ties go to top and left
            best = None
            for name, dist in (('t', top), ('l', left), ('b', bottom), ('r', right)):
                if dist is not None and (best is None or dist < best[1]):
                    best = (name, dist)
            if best:
                c = tl if best[0] in 'tl' else br
            if c:
                im.putpixel((x, y), c)
    im.save(path)


edge('assets/ui/ms-field.png', S, W)
edge('assets/ui/ms-outer.png', W, S)
print('wrote assets/ui/minesweeper.png, ms-field.png, ms-outer.png')
