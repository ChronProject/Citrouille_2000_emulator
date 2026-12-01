"""Makes Minesweeper's two icons from the supplied artwork, assets/icons/minesweeper-source34.png
(the user's `mindsweeper icon 32.png`, copied unchanged; the file is 34 by 34, not 32).

  minesweeper32.png  the source shrunk 34 to 32 with no smoothing and no averaging: each
                     output pixel is the source pixel the nearest-neighbour rule picks,
                     which drops source rows and columns 8 and 25. Those two rows are
                     copies of the rows beside them, so nothing in the picture is lost
  minesweeper16.png  minesweeper32.png shrunk with no smoothing and no averaging: the pixel
                     at an odd column and an odd row of each 2 by 2 block is kept and the
                     other three are dropped, so the 16px icon holds only colours the
                     artwork already has

Run it from the repository root: python tools/build-minesweeper-icons.py
"""
from PIL import Image

src = Image.open('assets/icons/minesweeper-source34.png').convert('RGBA')
assert src.size == (34, 34)
keep = [min(33, int((i + 0.5) * 34 / 32)) for i in range(32)]
big = Image.new('RGBA', (32, 32))
for y in range(32):
    for x in range(32):
        big.putpixel((x, y), src.getpixel((keep[x], keep[y])))
big.save('assets/icons/minesweeper32.png')

small = Image.new('RGBA', (16, 16))
for y in range(16):
    for x in range(16):
        small.putpixel((x, y), big.getpixel((2 * x + 1, 2 * y + 1)))
small.save('assets/icons/minesweeper16.png')
print('wrote minesweeper32.png and minesweeper16.png')
