# Builds assets/ui/welcome-banner.png, the logo on the banner of Getting Started.
# It is the "Tarte / Citrouille / 2000" lettering with the pumpkin from the boot screen,
# assets/boot.png: the box around every pixel in the top half of the screen that is not
# black, reduced to the banner's height by area averaging (Pillow's box filter), because
# the logo is smooth art, and nearest neighbour would break up its edges.
#
#   python tools/build-welcome-banner.py

import os
from PIL import Image

HEIGHT = 80     # the banner is 96px tall, which leaves 8px of black above and below

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
src = Image.open(os.path.join(root, 'assets', 'boot.png')).convert('RGB')

# The logo is the only thing above the middle of the screen; the progress bar and the
# copyright lines are below it.
top = src.crop((0, 0, src.width, src.height // 2))
box = top.point(lambda v: 255 if v > 0 else 0).convert('L').getbbox()
logo = top.crop(box)

width = int(round(logo.width * HEIGHT / float(logo.height)))
small = logo.resize((width, HEIGHT), Image.BOX)

out = os.path.join(root, 'assets', 'ui', 'welcome-banner.png')
small.save(out)
print('logo box %s, %dx%d -> %dx%d, %s' % (box, logo.width, logo.height, width, HEIGHT, out))
