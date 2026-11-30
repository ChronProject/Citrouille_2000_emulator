# Builds assets/ui/welcome-banner.png, the logo on the banner of Getting Started.
# It is cut from the official artwork, assets/tarte-logo.png, which has the "Tarte /
# Citrouille / 2000" lettering on the left and the pumpkin on the right. On the banner
# the two swap places: the pumpkin comes first and the lettering follows it, each keeping
# its height in the artwork. The result is reduced to the banner's height by area
# averaging (Pillow's box filter, on premultiplied alpha), because the logo is smooth art
# and nearest neighbour would break up its edges. It keeps its transparency, so the
# banner's black-to-orange gradient shows through around it.
#
#   python tools/build-welcome-banner.py

import os
from PIL import Image

HEIGHT = 46     # the banner is 64px tall, which leaves 9px above and below
GAP = 50        # between the pumpkin and the lettering, in the artwork's pixels

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
src = Image.open(os.path.join(root, 'assets', 'tarte-logo.png')).convert('RGBA')
src = src.crop(src.getchannel('A').getbbox())
px = src.load()

# The lettering is white apart from the orange "2000" under it; the pumpkin is the
# orange and green to its right. The "e" of Tarte touches the pumpkin, so the cut is the
# first column right of the "2000" that holds an opaque pixel which is not white.
def white(p):
    return p[3] >= 40 and p[0] > 235 and p[1] > 235 and p[2] > 235

def coloured(p):
    return p[3] >= 40 and not white(p)

last_2000 = max(x for x in range(src.width // 2) for y in range(src.height * 3 // 4, src.height)
                if coloured(px[x, y]))
cut = next(x for x in range(last_2000 + 1, src.width)
           if any(coloured(px[x, y]) for y in range(src.height)))
assert not any(white(px[x, y]) for x in range(cut, src.width) for y in range(src.height // 6, src.height)), \
    'white lettering right of the cut'

letters = src.crop((0, 0, cut, src.height))
pumpkin = src.crop((cut, 0, src.width, src.height))
pumpkin = pumpkin.crop((pumpkin.getchannel('A').getbbox()[0], 0, pumpkin.width, pumpkin.height))

joined = Image.new('RGBA', (pumpkin.width + GAP + letters.width, src.height), (0, 0, 0, 0))
joined.alpha_composite(pumpkin, (0, 0))
joined.alpha_composite(letters, (pumpkin.width + GAP, 0))

width = int(round(joined.width * HEIGHT / float(joined.height)))
small = joined.convert('RGBa').resize((width, HEIGHT), Image.BOX).convert('RGBA')

out = os.path.join(root, 'assets', 'ui', 'welcome-banner.png')
small.save(out)
print('cut at x=%d of %dx%d; pumpkin %d wide, lettering %d wide -> %dx%d, %s'
      % (cut, src.width, src.height, pumpkin.width, letters.width, width, HEIGHT, out))
