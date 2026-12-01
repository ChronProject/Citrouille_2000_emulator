"""Draws Solitaire's cards pixel by pixel and writes

  assets/ui/cards.png       the 52 faces, 71 by 96 each, 13 across (ace to king) and 4 down (clubs,
                            diamonds, hearts, spades), the corners left clear
  assets/ui/cardbacks.png   twelve backs, 71 by 96 each, side by side
  assets/ui/cardslots.png   three 71 by 96 pictures for a place with no card: an empty pile, an empty
                            deck that can be turned over again, and an empty deck that cannot

The size, the order of the suits and the layout of the pips follow the cards of Windows 2000's
cards.dll. Nothing is copied from it: the pips are made from shapes, the figures of the jack, queen
and king are plain pictures drawn here, and the twelve backs are this machine's own designs.
The suits are the usual four. Run it from the repository root: python tools/build-cards.py
"""
from PIL import Image
import math, random

W_, H_ = 71, 96
BLACK = (0, 0, 0, 255)
RED = (255, 0, 0, 255)
WHITE = (255, 255, 255, 255)
CLEAR = (0, 0, 0, 0)


def px(im, x, y, c):
    if 0 <= x < im.width and 0 <= y < im.height:
        im.putpixel((x, y), c)


def rect(im, x0, y0, x1, y1, c):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            px(im, x, y, c)


def disc(im, cx, cy, r, c):
    for y in range(int(cy - r - 1), int(cy + r + 2)):
        for x in range(int(cx - r - 1), int(cx + r + 2)):
            if math.hypot(x - cx, y - cy) <= r:
                px(im, x, y, c)


def ring(im, cx, cy, r, c, w=1):
    for y in range(int(cy - r - 2), int(cy + r + 3)):
        for x in range(int(cx - r - 2), int(cx + r + 3)):
            d = math.hypot(x - cx, y - cy)
            if r - w < d <= r:
                px(im, x, y, c)


def line(im, x0, y0, x1, y1, c):
    n = max(abs(x1 - x0), abs(y1 - y0), 1)
    for i in range(n + 1):
        px(im, round(x0 + (x1 - x0) * i / n), round(y0 + (y1 - y0) * i / n), c)


# ---------------------------------------------------------------- suits

HAND = {
    'C': ['....###....', '...#####...', '...#####...', '....###....', '.###.#.###.', '#####.#####', '#####.#####',
          '#####.#####', '.###.#.###.', '.....#.....', '....###....', '...#####...', '..#######..'],
    'S': ['.....#.....', '....###....', '...#####...', '..#######..', '.#########.', '###########', '###########',
          '###########', '###########', '.####.####.', '....###....', '....###....', '...#####...'],
}


def mask(suit, w, h):
    """a w by h picture of a suit as rows of booleans: the club and the spade are drawn by hand
    on an 11 by 13 grid and sampled for the other sizes, the heart and the diamond are shapes"""
    if suit in HAND:
        g = HAND[suit]
        return [[g[min(12, py * 13 // h)][min(10, px_ * 11 // w)] == '#' for px_ in range(w)] for py in range(h)]
    rows = []
    for py in range(h):
        row = []
        for pxx in range(w):
            x = (pxx + 0.5) / w * 2 - 1          # -1 left to 1 right
            y = 1 - (py + 0.5) / h * 2           # 1 top to -1 bottom
            on = False
            if suit == 'D':
                on = abs(x) * 1.0 + abs(y) * 1.0 <= 1.0
            elif suit in 'HS':
                yy = y if suit == 'H' else -y
                X, Y = x * 1.18, yy * 1.15 + 0.12
                on = (X * X + Y * Y - 1) ** 3 - X * X * Y ** 3 <= 0
                if suit == 'S':
                    # a stem and a foot under the heart turned over
                    if y < -0.35 and abs(x) <= 0.12 + (-y - 0.35) * 0.55:
                        on = True
                    if y < -0.9 and abs(x) <= 0.5:
                        on = on or abs(x) <= 0.5
                    if y < -0.45 and y > -0.7 and abs(x) > 0.5:
                        on = False
            elif suit == 'C':
                for cx, cy, r in ((0, 0.52, 0.36), (-0.46, -0.08, 0.36), (0.46, -0.08, 0.36)):
                    if math.hypot(x - cx, (y - cy) * 0.95) <= r:
                        on = True
                if y < 0 and abs(x) <= 0.13 + max(0, -y - 0.45) * 0.9 and y > -1:
                    on = True
            row.append(on)
        rows.append(row)
    return rows


def blit(im, m, x0, y0, c, flip=False):
    h = len(m)
    for j in range(h):
        row = m[h - 1 - j] if flip else m[j]
        for i, on in enumerate(row):
            if on:
                px(im, x0 + i, y0 + j, c)


# ---------------------------------------------------------------- the small letters of the index

GLYPH = {
    'A': ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
    '2': ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
    '3': ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
    '4': ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
    '5': ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
    '6': ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'],
    '7': ['#####', '....#', '...#.', '..#..', '..#..', '..#..', '..#..'],
    '8': ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
    '9': ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
    '0': ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
    '1': ['.#.', '##.', '.#.', '.#.', '.#.', '.#.', '###'],
    'J': ['..###', '...#.', '...#.', '...#.', '...#.', '#..#.', '.##..'],
    'Q': ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
    'K': ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
}
RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']


def word(im, text, x, y, c):
    for ch in text:
        g = GLYPH[ch]
        for j, row in enumerate(g):
            for i, v in enumerate(row):
                if v == '#':
                    px(im, x + i, y + j, c)
        x += len(g[0]) + 1


# ---------------------------------------------------------------- pips

COLS = {'L': 22, 'C': 35, 'R': 48}
YT, YB = 21, 75
YM = 48
PIPS = {
    1: [('C', YM)],
    2: [('C', YT), ('C', YB)],
    3: [('C', YT), ('C', YM), ('C', YB)],
    4: [('L', YT), ('R', YT), ('L', YB), ('R', YB)],
    5: [('L', YT), ('R', YT), ('C', YM), ('L', YB), ('R', YB)],
    6: [('L', YT), ('R', YT), ('L', YM), ('R', YM), ('L', YB), ('R', YB)],
    7: [('L', YT), ('R', YT), ('C', 34.5), ('L', YM), ('R', YM), ('L', YB), ('R', YB)],
    8: [('L', YT), ('R', YT), ('C', 34.5), ('L', YM), ('R', YM), ('C', 61.5), ('L', YB), ('R', YB)],
    9: [('L', YT), ('R', YT), ('L', 39), ('R', 39), ('C', YM), ('L', 57), ('R', 57), ('L', YB), ('R', YB)],
    10: [('L', YT), ('R', YT), ('C', 30), ('L', 39), ('R', 39), ('L', 57), ('R', 57), ('C', 66), ('L', YB), ('R', YB)],
}
PW, PH = 11, 13

# the figures: a half picture 43 wide and 34 tall, turned round for the other half
SKIN = (255, 204, 153, 255)
GOLD = (255, 215, 0, 255)
BROWN = (150, 75, 0, 255)
PALE = (255, 255, 200, 255)
BLUE = (0, 0, 170, 255)


def figure(kind, colour):
    f = Image.new('RGBA', (43, 34), PALE)
    # shoulders
    for y in range(24, 34):
        w = 7 + (y - 24)
        rect(f, 21 - w, y, 21 + w, y, colour)
    rect(f, 19, 22, 23, 26, SKIN)
    # head
    for y in range(8, 26):
        for x in range(12, 31):
            if ((x - 21) / 8.0) ** 2 + ((y - 17) / 9.0) ** 2 <= 1:
                px(f, x, y, SKIN)
    for y in range(8, 26):
        for x in range(12, 31):
            d = ((x - 21) / 8.0) ** 2 + ((y - 17) / 9.0) ** 2
            if 0.82 < d <= 1:
                px(f, x, y, BLACK)
    rect(f, 17, 15, 18, 16, BLACK); rect(f, 24, 15, 25, 16, BLACK)       # eyes
    rect(f, 19, 21, 23, 21, RED)                                          # mouth
    if kind == 'J':
        rect(f, 12, 6, 30, 9, colour)                                     # cap
        rect(f, 14, 3, 28, 5, colour)
        line(f, 30, 5, 38, 0, GOLD); line(f, 31, 5, 39, 1, GOLD)          # feather
        rect(f, 10, 9, 13, 18, BROWN); rect(f, 29, 9, 32, 18, BROWN)      # hair
    elif kind == 'Q':
        for x in range(13, 30, 4):                                        # crown
            rect(f, x, 3, x + 1, 7, GOLD)
        rect(f, 13, 7, 29, 9, GOLD)
        rect(f, 8, 8, 12, 26, BROWN); rect(f, 30, 8, 34, 26, BROWN)       # long hair
        rect(f, 21, 4, 22, 5, RED)
    else:
        for x in range(13, 31, 6):                                        # crown
            rect(f, x, 2, x + 2, 7, GOLD)
        rect(f, 13, 7, 29, 9, GOLD)
        rect(f, 20, 4, 22, 6, RED)
        rect(f, 13, 20, 29, 25, BROWN)                                    # beard
        rect(f, 17, 19, 25, 19, BROWN)
        rect(f, 19, 21, 23, 21, BROWN)
    return f


def build_face(rank, suit):
    im = Image.new('RGBA', (W_, H_), WHITE)
    c = RED if suit in 'DH' else BLACK
    for x in range(W_):
        px(im, x, 0, BLACK); px(im, x, H_ - 1, BLACK)
    for y in range(H_):
        px(im, 0, y, BLACK); px(im, W_ - 1, y, BLACK)
    for (cx, cy, sx, sy) in ((0, 0, 1, 1), (W_ - 1, 0, -1, 1), (0, H_ - 1, 1, -1), (W_ - 1, H_ - 1, -1, -1)):
        px(im, cx, cy, CLEAR); px(im, cx + sx, cy, CLEAR); px(im, cx, cy + sy, CLEAR)
        px(im, cx + 2 * sx, cy, BLACK); px(im, cx + sx, cy + sy, BLACK); px(im, cx, cy + 2 * sy, BLACK)
    # index: the rank with a small suit beside it, so that a card showing only its top 15 pixels
    # in a stack still shows both; turned round again at the other corner
    text = RANKS[rank]
    tw = sum(len(GLYPH[ch][0]) + 1 for ch in text) - 1
    idx = Image.new('RGBA', (tw + 9, 8), CLEAR)
    word(idx, text, 0, 0, c)
    blit(idx, mask(suit, 7, 8), tw + 2, 0, c)
    for j in range(8):
        for i in range(tw + 9):
            p = idx.getpixel((i, j))
            if p[3]:
                px(im, 3 + i, 3 + j, p)
                px(im, W_ - 1 - (3 + i), H_ - 1 - (3 + j), p)
    n = rank + 1
    if n <= 10:
        big = mask(suit, PW, PH)
        if n == 1:
            blit(im, mask(suit, 27, 31), 35 - 13, 48 - 15, c)
        else:
            for col, y in PIPS[n]:
                x0 = COLS[col] - PW // 2
                y0 = int(round(y)) - PH // 2
                blit(im, big, x0, y0, c, flip=(y > YM + 0.5))
    else:
        kind = 'JQK'[n - 11]
        top = figure(kind, c)
        x0, y0 = 14, 15
        # the frame
        rect(im, x0 - 1, y0 - 1, x0 + 43, y0 + 67, BLACK)
        rect(im, x0, y0, x0 + 42, y0 + 66, PALE)
        for j in range(34):
            for i in range(43):
                px(im, x0 + i, y0 + j, top.getpixel((i, j)))
                px(im, x0 + 42 - i, y0 + 66 - j, top.getpixel((i, j)))
        # a small suit at the middle of each half
        blit(im, mask(suit, 9, 10), x0 + 1, y0 + 2, c)
        blit(im, mask(suit, 9, 10), x0 + 42 - 9, y0 + 66 - 11, c, flip=True)
    return im


sheet = Image.new('RGBA', (W_ * 13, H_ * 4), CLEAR)
for row, suit in enumerate('CDHS'):
    for rank in range(13):
        sheet.paste(build_face(rank, suit), (rank * W_, row * H_))
sheet.save('assets/ui/cards.png')

# ---------------------------------------------------------------- the backs

def back_frame(pattern):
    im = Image.new('RGBA', (W_, H_), WHITE)
    for x in range(W_):
        px(im, x, 0, BLACK); px(im, x, H_ - 1, BLACK)
    for y in range(H_):
        px(im, 0, y, BLACK); px(im, W_ - 1, y, BLACK)
    for (cx, cy, sx, sy) in ((0, 0, 1, 1), (W_ - 1, 0, -1, 1), (0, H_ - 1, 1, -1), (W_ - 1, H_ - 1, -1, -1)):
        px(im, cx, cy, CLEAR); px(im, cx + sx, cy, CLEAR); px(im, cx, cy + sy, CLEAR)
        px(im, cx + 2 * sx, cy, BLACK); px(im, cx + sx, cy + sy, BLACK); px(im, cx, cy + 2 * sy, BLACK)
    art = Image.new('RGBA', (63, 88), BLACK)
    pattern(art)
    for y in range(88):
        for x in range(63):
            px(im, 4 + x, 4 + y, art.getpixel((x, y)))
    rect(im, 3, 3, 67, 3, BLACK); rect(im, 3, 92, 67, 92, BLACK)
    rect(im, 3, 3, 3, 92, BLACK); rect(im, 67, 3, 67, 92, BLACK)
    return im


def p_crosshatch(a):
    for y in range(88):
        for x in range(63):
            on = (x + y) % 6 == 0 or (x - y) % 6 == 0
            px(a, x, y, (200, 200, 255, 255) if on else (0, 0, 160, 255))


def p_weave(a):
    for y in range(88):
        for x in range(63):
            horiz = ((x // 4) + (y // 4)) % 2 == 0
            on = (y % 2 == 0) if horiz else (x % 2 == 0)
            px(a, x, y, (255, 128, 0, 255) if on else (170, 0, 0, 255))


def p_castle(a):
    rect(a, 0, 0, 62, 87, (0, 0, 170, 255))
    stone = (170, 170, 170, 255); dark = (90, 90, 90, 255)
    rect(a, 10, 40, 52, 78, stone)
    for x in range(10, 53, 8):
        rect(a, x, 34, x + 4, 40, stone)
    for x in (4, 48):
        rect(a, x, 24, x + 10, 78, stone)
        for xx in range(x, x + 11, 4):
            rect(a, xx, 18, xx + 2, 24, stone)
        rect(a, x + 4, 34, x + 6, 40, dark)
    rect(a, 26, 56, 36, 78, dark)
    rect(a, 28, 56, 34, 58, (0, 0, 170, 255))
    for y in range(44, 78, 6):
        rect(a, 10, y, 52, y, dark)
    rect(a, 0, 78, 62, 87, (0, 130, 0, 255))
    rect(a, 31, 8, 31, 18, BLACK); rect(a, 32, 8, 38, 11, RED)


def p_island(a):
    rect(a, 0, 0, 62, 50, (0, 170, 255, 255))
    rect(a, 0, 51, 62, 87, (0, 0, 200, 255))
    disc(a, 48, 16, 8, (255, 255, 0, 255))
    for y in range(52, 88, 4):
        for x in range(((y // 4) % 2) * 4, 63, 8):
            rect(a, x, y, x + 3, y, (120, 160, 255, 255))
    for y in range(48, 62):
        for x in range(10, 54):
            if ((x - 31) / 22.0) ** 2 + ((y - 62) / 14.0) ** 2 <= 1:
                px(a, x, y, (240, 210, 120, 255))
    line(a, 31, 52, 33, 28, BROWN); line(a, 32, 52, 34, 28, BROWN)
    for (dx, dy) in ((-12, -2), (-9, -8), (10, -2), (8, -8), (0, -10)):
        line(a, 33, 28, 33 + dx, 28 + dy + 6, (0, 150, 0, 255)); line(a, 33, 29, 33 + dx, 29 + dy + 6, (0, 150, 0, 255))


def p_cardhand(a):
    rect(a, 0, 0, 62, 87, (0, 110, 0, 255))
    for k, (x, y) in enumerate(((6, 30), (20, 22), (34, 16))):
        rect(a, x, y, x + 22, y + 40, BLACK)
        rect(a, x + 1, y + 1, x + 21, y + 39, WHITE)
        blit(a, mask('HDS'[k], 9, 11), x + 7, y + 14, RED if k < 2 else BLACK)


def p_robot(a):
    rect(a, 0, 0, 62, 87, (140, 140, 255, 255))
    g = (190, 190, 190, 255); d = (90, 90, 90, 255)
    rect(a, 31, 8, 32, 16, BLACK); disc(a, 31, 7, 3, RED)
    rect(a, 16, 16, 46, 38, g); rect(a, 16, 16, 46, 16, WHITE); rect(a, 16, 38, 46, 38, d)
    rect(a, 21, 22, 26, 28, (0, 255, 255, 255)); rect(a, 36, 22, 41, 28, (0, 255, 255, 255))
    rect(a, 24, 33, 38, 34, BLACK)
    rect(a, 27, 39, 35, 43, d)
    rect(a, 14, 44, 48, 72, g); rect(a, 14, 44, 48, 44, WHITE); rect(a, 14, 72, 48, 72, d)
    rect(a, 22, 50, 40, 60, (255, 255, 0, 255)); rect(a, 22, 50, 40, 50, WHITE)
    rect(a, 6, 46, 12, 66, g); rect(a, 50, 46, 56, 66, g)
    rect(a, 18, 73, 25, 84, d); rect(a, 37, 73, 44, 84, d)


def p_roses(a):
    rect(a, 0, 0, 62, 87, (0, 90, 0, 255))
    for ry in range(7, 88, 16):
        for rx in range(((ry // 16) % 2) * 8 + 7, 63, 16):
            disc(a, rx, ry, 5, (210, 0, 0, 255))
            disc(a, rx, ry, 3, (255, 60, 60, 255))
            px(a, rx, ry, (140, 0, 0, 255)); px(a, rx + 1, ry, (140, 0, 0, 255))
            line(a, rx, ry + 5, rx, ry + 8, (0, 150, 0, 255))


def p_fish(a):
    rect(a, 0, 0, 62, 87, (0, 70, 170, 255))
    for k, (y, flip) in enumerate(((14, 0), (38, 1), (62, 0))):
        x0 = 8 + (k % 2) * 6
        for yy in range(y - 7, y + 8):
            for xx in range(x0, x0 + 34):
                if ((xx - (x0 + 17)) / 17.0) ** 2 + ((yy - y) / 7.0) ** 2 <= 1:
                    px(a, (62 - xx) if flip else xx, yy, (255, 140, 0, 255))
        for i in range(10):
            for j in range(-i, i + 1):
                px(a, (62 - (x0 + 32 + i)) if flip else (x0 + 32 + i), y + j, (255, 200, 0, 255))
        px(a, (62 - (x0 + 8)) if flip else (x0 + 8), y - 2, BLACK)
        px(a, (62 - (x0 + 9)) if flip else (x0 + 9), y - 2, WHITE)
        for yy in (y + 14, y + 18):
            for xx in range(0, 63, 6):
                px(a, xx + (yy % 3), yy, (100, 160, 255, 255))


def p_shell(a):
    for y in range(88):
        for x in range(63):
            cx, cy = (x % 14), (y % 14)
            d = math.hypot(cx - 7, cy - 14)
            band = int(d // 3) % 3
            px(a, x, y, [(255, 170, 170, 255), (220, 60, 90, 255), (255, 235, 220, 255)][band])


def p_pyramids(a):
    rect(a, 0, 0, 62, 87, (230, 200, 120, 255))
    for ry in range(0, 88, 16):
        for rx in range(((ry // 16) % 2) * 10, 70, 20):
            for j in range(14):
                w = j * 10 // 14
                rect(a, rx - w, ry + j, rx + w, ry + j, (190, 140, 50, 255))
                px(a, rx - w, ry + j, (110, 70, 20, 255)); px(a, rx + w, ry + j, (110, 70, 20, 255))
            rect(a, rx - 10, ry + 14, rx + 10, ry + 14, (110, 70, 20, 255))


def p_sun(a):
    rect(a, 0, 0, 62, 87, (200, 40, 0, 255))
    for k in range(16):
        t = k * math.pi / 8
        line(a, 31 + round(math.cos(t) * 16), 44 + round(math.sin(t) * 16),
             31 + round(math.cos(t) * 40), 44 + round(math.sin(t) * 40), (255, 150, 0, 255))
    disc(a, 31, 44, 14, (255, 220, 0, 255))
    ring(a, 31, 44, 14, (255, 150, 0, 255), 2)
    rect(a, 25, 38, 26, 40, BLACK); rect(a, 36, 38, 37, 40, BLACK)
    for x in range(25, 38):
        px(a, x, 50 + (1 if x in (25, 37) else 2 if x in (26, 36) else 3), BLACK)


def p_night(a):
    rect(a, 0, 0, 62, 87, (10, 10, 70, 255))
    r = random.Random(7)
    for _ in range(26):
        x, y = r.randrange(2, 61), r.randrange(2, 86)
        for (dx, dy) in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)):
            px(a, x + dx, y + dy, (255, 255, 160, 255))
    disc(a, 28, 42, 15, (250, 240, 180, 255))
    disc(a, 35, 38, 13, (10, 10, 70, 255))


BACKS = [p_crosshatch, p_weave, p_castle, p_island, p_cardhand, p_robot, p_roses, p_fish, p_shell, p_pyramids, p_sun, p_night]
bs = Image.new('RGBA', (W_ * len(BACKS), H_), CLEAR)
for i, p in enumerate(BACKS):
    bs.paste(back_frame(p), (i * W_, 0))
bs.save('assets/ui/cardbacks.png')

# ---------------------------------------------------------------- the empty places

DARK = (0, 96, 0, 255)
slots = Image.new('RGBA', (W_ * 3, H_), CLEAR)
for k in range(3):
    s = Image.new('RGBA', (W_, H_), CLEAR)
    for x in range(2, W_ - 2):
        px(s, x, 0, DARK); px(s, x, H_ - 1, DARK)
    for y in range(2, H_ - 2):
        px(s, 0, y, DARK); px(s, W_ - 1, y, DARK)
    for (cx, cy, sx, sy) in ((0, 0, 1, 1), (W_ - 1, 0, -1, 1), (0, H_ - 1, 1, -1), (W_ - 1, H_ - 1, -1, -1)):
        px(s, cx + sx, cy + sy, DARK)
    if k >= 1:
        ring(s, 35, 48, 14, DARK, 3)
    if k == 2:
        line(s, 25, 38, 45, 58, DARK); line(s, 26, 38, 46, 58, DARK)
        line(s, 45, 38, 25, 58, DARK); line(s, 46, 38, 26, 58, DARK)
    slots.paste(s, (k * W_, 0))
slots.save('assets/ui/cardslots.png')
print('wrote cards.png, cardbacks.png and cardslots.png')
