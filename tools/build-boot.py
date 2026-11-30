# Builds the boot screen's pictures from the artwork, "Citrouille Tarte 2000 loading.png":
#   assets/boot.png               the artwork with its progress bar emptied (js/main.js
#                                 fills it) and its two lines of text taken out, since
#                                 "Starting up..." and the company's name are written in
#                                 the language of menus and dialogs
#   assets/ui/boot-copyright.png  "Copyright (C)" cut from the artwork as it is, because
#                                 its "y" and its copyright sign are drawn a pixel apart
#                                 from the UI font's; Kanish shows it, the other languages
#                                 write their own word for Copyright as text
# Usage:
#     python tools/build-boot.py "<path to>\Citrouille Tarte 2000 loading.png"
# The text that replaces what is taken out is placed by css/win2k.css and js/main.js so
# that in Kanish the screen is the artwork pixel for pixel.

import os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

BAR = (325, 507, 546, 517)        # inside the progress bar's frame
START = (253, 509, 317, 519)      # "Starting up..."
COPY = (287, 531, 512, 542)       # "Copyright (C) 1979-2000   Citrouille Corporation"
SIGN = (287, 531, 350, 542)       # its first part, "Copyright (C)"


def main():
    if len(sys.argv) < 2:
        print(__doc__ if __doc__ else 'usage: python tools/build-boot.py <artwork>'); sys.exit(2)
    art = Image.open(sys.argv[1]).convert('RGB')
    if art.size != (800, 600):
        sys.exit('the artwork should be 800x600')
    art.crop(SIGN).save(os.path.join(ROOT, 'assets', 'ui', 'boot-copyright.png'), optimize=True)
    black = (0, 0, 0)
    for box in (BAR, START, COPY):
        art.paste(black, box)
    art.save(os.path.join(ROOT, 'assets', 'boot.png'), optimize=True)
    print('wrote assets/boot.png and assets/ui/boot-copyright.png')


if __name__ == '__main__':
    main()
