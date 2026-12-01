"""Draws HyperTerminal's toolbar pictures, 16 by 16, in the machine's icon style (a one pixel
black outline, flat fills, the Windows 98 pack's palette), pixel by pixel:

  ht-send.png      a page with a blue arrow leaving it to the right      (Send)
  ht-receive.png   a page with a blue arrow coming into it from the right (Receive)
  ht-props.png     a page with its lines and a green tick                 (Properties)
  ht-hang.png      the Phone Dialer's telephone (assets/icons/dialer16.png) with a red bar
                   across it                                               (Disconnect)

New, Open and Call use the existing file16.png, folder-open16.png and dialer16.png.

Run it from the repository root: python tools/build-hypertrm-art.py
"""
from PIL import Image

PAL = {'.': None, 'k': (0, 0, 0), 'w': (255, 255, 255), 'g': (128, 128, 128), 'l': (192, 192, 192),
       'b': (0, 0, 255), 'n': (0, 0, 128), 'G': (0, 128, 0), 'r': (255, 0, 0)}

PAGE = [
    '................',
    '..kkkkkkkk......',
    '..kwwwwwwkk.....',
    '..kwwwwwwkwk....',
    '..kwwwwwwkkkk...',
    '..kwwwwwwwwwk...',
    '..kwwwwwwwwwk...',
    '..kwwwwwwwwwk...',
    '..kwwwwwwwwwk...',
    '..kwwwwwwwwwk...',
    '..kwwwwwwwwwk...',
    '..kwwwwwwwwwk...',
    '..kwwwwwwwwwk...',
    '..kwwwwwwwwwk...',
    '..kkkkkkkkkkk...',
    '................',
]

# the page is drawn narrower than 16 so an arrow fits beside it
def page():
    return [list(r) for r in PAGE]

def put(g, ox, oy, rows):
    for y, r in enumerate(rows):
        for x, c in enumerate(r):
            if c != '.':
                g[oy + y][ox + x] = c

def lines(g):
    for y in (5, 7, 9, 11):
        for x in range(4, 9):
            g[y][x] = 'g'

SEND = ['...k...',
        '...kk..',
        'bbbbbk.',
        'bbbbbbk',
        'bbbbbk.',
        '...kk..',
        '...k...']
RECV = ['...k...',
        '..kk...',
        '.kbbbbb',
        'kbbbbbb',
        '.kbbbbb',
        '..kk...',
        '...k...']
TICK = ['......G',
        '.....GG',
        'G...GG.',
        'GG.GG..',
        '.GGG...',
        '..G....']


def save(name, g):
    im = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
    for y in range(16):
        for x in range(16):
            c = PAL[g[y][x]]
            if c:
                im.putpixel((x, y), c + (255,))
    im.save('assets/ui/glyphs/' + name)


g = page(); lines(g); put(g, 9, 8, SEND); save('ht-send.png', g)
g = page(); lines(g); put(g, 9, 8, RECV); save('ht-receive.png', g)
g = page(); lines(g); put(g, 6, 9, TICK); save('ht-props.png', g)

phone = Image.open('assets/icons/dialer16.png').convert('RGBA')
for i in range(14):
    for d in (0, 1):
        x, y = 1 + i, 13 - i + d
        if 0 <= y < 16:
            phone.putpixel((x, y), (255, 0, 0, 255))
phone.save('assets/ui/glyphs/ht-hang.png')
