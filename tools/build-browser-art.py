"""Cuts Citrouille Search's toolbar out of the Chron artwork, pixel for pixel, into
assets/browser/, and shrinks its icon.

The toolbar, the tab and the site icons are the browser windows drawn in
Maps/Vokando-Buravetian fancy.png. The 32px icon is Organisations/Citrouille/
Citrouille search icon.png (36 by 34) shrunk to 32 by 30 by nearest neighbour and centred
in a 32 square; the 16px one is assets/ui/pumpkin16.png.

usage: python tools/build-browser-art.py [path of the Chron folder]
"""
import os, shutil, sys
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
CHRON = sys.argv[1] if len(sys.argv) > 1 else 'H:/My Drive/Owned/Chron'
OUT = 'assets/browser'
os.makedirs(OUT, exist_ok=True)
art = Image.open(CHRON + '/Maps/Vokando-Buravetian fancy.png').convert('RGBA')


def cut(name, x0, y0, x1, y1):
    im = art.crop((x0, y0, x1, y1))
    im.save('%s/%s.png' % (OUT, name))
    return im


cut('strip', 600, 68, 601, 89)          # the dark strip the tabs stand on, 21 high
cut('tool', 58, 89, 59, 120)          # the toolbar's face and the line under it, 31 high
left = cut('tab-left', 62, 69, 70, 89)         # the tab's flared ends and a column of its face
mid = cut('tab-mid', 204, 69, 205, 89)
# the strip left of the end's outline is cleared, so that one tab can lie over the next
for y in range(left.height):
    edge = [x for x in range(left.width) if left.getpixel((x, y))[:3] == (30, 30, 30)]
    for x in range(edge[0] if edge else left.width):
        left.putpixel((x, y), (0, 0, 0, 0))
left.save(OUT + '/tab-left.png')
# the other end is its mirror image, as the artwork draws it
left.transpose(Image.FLIP_LEFT_RIGHT).save(OUT + '/tab-right.png')


def greyed(im):
    # a tab that is not in front: the same shape, its face greyed, the strip's line under it
    out = im.copy()
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = out.getpixel((x, y))
            if y == out.height - 1:
                out.putpixel((x, y), (30, 30, 30, 255))
            elif a and r + g + b > 600:
                out.putpixel((x, y), (r * 3 // 4, g * 3 // 4, b * 3 // 4, a))
    return out


greyed(left).save(OUT + '/tab-off-left.png')
greyed(left).transpose(Image.FLIP_LEFT_RIGHT).save(OUT + '/tab-off-right.png')
greyed(mid).save(OUT + '/tab-off-mid.png')

# Where two tabs meet there are no flared feet: the sides run straight down, the same width
# as an end so that nothing in a tab moves. The side's line is the end's own, in column 6.
side = left.copy()
for y in range(2, side.height):
    for x in range(6):
        side.putpixel((x, y), (0, 0, 0, 0))
    side.putpixel((6, y), (30, 30, 30, 255))
    side.putpixel((7, y), mid.getpixel((0, y)))
for name, im in (('tab-side', side), ('tab-off-side', greyed(side))):
    if name == 'tab-off-side':
        for x in range(6):
            im.putpixel((x, im.height - 1), (0, 0, 0, 0))
    im.save('%s/%s-left.png' % (OUT, name))
    im.transpose(Image.FLIP_LEFT_RIGHT).save('%s/%s-right.png' % (OUT, name))
cut('drop', 885, 98, 900, 114)          # the address list's button

# Back, Forward and Refresh: the artwork has Back and Refresh ready to press and Forward
# greyed, so each missing state is the other's face with this button's arrow on it.
back, fwd = art.crop((60, 98, 78, 114)), art.crop((81, 98, 99, 114))
cut('reload', 102, 98, 120, 114)


def glyph(button):
    return [(x, y) for x in range(2, 16) for y in range(2, 14) if sum(button.getpixel((x, y))[:3]) < 90]


def face(button, arrow, colour):
    im = button.copy()
    fill = im.getpixel((2, 2))
    for p in glyph(im):
        im.putpixel(p, fill)
    for p in arrow:
        im.putpixel(p, colour)
    return im


black = (0, 0, 0, 255)
back.save(OUT + '/back.png')
face(fwd, glyph(back), black).save(OUT + '/back-dis.png')
face(back, glyph(fwd), black).save(OUT + '/forward.png')
fwd.save(OUT + '/forward-dis.png')



def glyph_only(name, x0, y0, x1, y1, keep):
    im = art.crop((x0, y0, x1, y1))
    for y in range(im.height):
        for x in range(im.width):
            if not keep(sum(im.getpixel((x, y))[:3])):
                im.putpixel((x, y), (0, 0, 0, 0))
    im.save('%s/%s.png' % (OUT, name))


# the marks drawn on the strip, the tab and the toolbar, alone
glyph_only('close', 206, 75, 215, 83, lambda v: v < 300)       # the tab's X
# the new tab's white cross keeps its black outline; the strip's greys round it go
glyph_only('new', 223, 74, 232, 83, lambda v: v == 0 or v == 765)
glyph_only('more', 908, 98, 916, 114, lambda v: v < 330)       # the menu's three dots

# the icons the tabs of the artwork's sites carry
book = cut('site-weltenzyklopaedie', 71, 71, 95, 86)
# the tab's white behind the book is cleared, so it sits on a greyed tab too
for y in range(book.height):
    for x in range(book.width):
        if sum(book.getpixel((x, y))[:3]) > 725:
            book.putpixel((x, y), (0, 0, 0, 0))
book.save(OUT + '/site-weltenzyklopaedie.png')
cut('site-pbtimes', 2968, 105, 2984, 121)

icon = Image.open(CHRON + '/Organisations/Citrouille/Citrouille search icon.png').convert('RGBA')
small = icon.resize((32, 30), Image.NEAREST)
square = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
square.paste(small, (0, 1))
square.save('assets/icons/search-browser32.png')
# the Start menu's 24px, shrunk from the 32px like every other (tools/build-icons24.py)
square.resize((24, 24), Image.NEAREST).save('assets/icons/search-browser24.png')
shutil.copyfile('assets/ui/pumpkin16.png', 'assets/icons/search-browser16.png')
print('wrote', OUT)
