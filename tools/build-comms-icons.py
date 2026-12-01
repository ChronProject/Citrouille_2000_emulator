"""Copies the icons of Character Map, Phone Dialer, HyperTerminal and Address Book out of the
Windows 98 icon pack in assets/win98_icons, changing no pixel:

  charmap32.png, charmap16.png    charmap_w2k-0 and -1 (the pack's Windows 2000 Character Map)
  dialer32.png, dialer16.png      phone_desk.ico, its 32 and 16 pixel pictures (the pack has no
                                  png of it, so the two are read out of the .ico)
  hypertrm32.png, hypertrm16.png  modem-2 and modem-0 (the pack has no HyperTerminal icon; the
                                  telephone on its modem is the nearest, and a saved connection
                                  shows the same)
  wab32.png, wab16.png            address_book-0 and -1

Run it from the repository root: python tools/build-comms-icons.py
"""
import os, shutil
from PIL import Image

PACK = 'assets/win98_icons/windows98-icons'
OUT = 'assets/icons'

for name, src in (('charmap32', 'charmap_w2k-0'), ('charmap16', 'charmap_w2k-1'),
                  ('hypertrm32', 'modem-2'), ('hypertrm16', 'modem-0'),
                  ('wab32', 'address_book-0'), ('wab16', 'address_book-1')):
    shutil.copyfile(os.path.join(PACK, 'png', src + '.png'), os.path.join(OUT, name + '.png'))

ico = Image.open(os.path.join(PACK, 'ico', 'phone_desk.ico'))
for size in (32, 16):
    ico.size = (size, size)
    ico.convert('RGBA').save(os.path.join(OUT, 'dialer%d.png' % size))
