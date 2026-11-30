# Cuts the Start button's pumpkin out of its sprite, assets/ui/start.png, for the button
# that is now drawn by css/win2k.css with its word as text in the language of menus and
# dialogs: the 15x14 block at x 4 to 18, y 3 to 16, every pixel that is the button face
# made clear. Writes assets/ui/start-pumpkin.png.
#     python tools/cut-start-pumpkin.py

import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FACE = (212, 208, 200, 255)

im = Image.open(os.path.join(ROOT, 'assets', 'ui', 'start.png')).convert('RGBA').crop((4, 3, 19, 17))
im.putdata([(0, 0, 0, 0) if p == FACE else p for p in im.getdata()])
im.save(os.path.join(ROOT, 'assets', 'ui', 'start-pumpkin.png'), optimize=True)
print('wrote assets/ui/start-pumpkin.png')
