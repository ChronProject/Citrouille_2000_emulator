"""Builds assets/ui/tzmap.png, the world map under Date/Time's time zone list.

Windows 2000 drew that map in two colours, navy sea and green land, as a 356 by 184
bitmap of the whole world that it slid sideways so the chosen zone sat in the middle.
This makes the same thing out of the user's Chron_Timezones.png:

1. Cut out the map body inside the frame, and count the strip of hour labels as sea.
2. Mark every pixel sea (the four pale band tints), land (the four stronger tints
   the countries are filled with) or neither (coasts, borders, zone lines, labels).
3. Reduce both masks to 356 pixels wide by area averaging, so each output pixel holds
   the share of sea and of land in the source pixels it covers, and call it land when
   land fills at least half of the part that is one or the other. Lines and labels
   so count for neither side, and a zone line or the date line across open sea does
   not leave a trail of land behind.
4. Pad the top with sea to Windows' 184 rows; the map's southern land reaches the
   bottom edge, as the source does.
5. Write it in Windows' two colours, the 16-colour palette's navy and green.

Run:  python tools/build-tz-map.py [path to Chron_Timezones.png]
"""
import os, sys
from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else r'H:\My Drive\Owned\Chron\Maps\Chron_Timezones.png'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'ui', 'tzmap.png')
W, H = 356, 184
SEA_TINTS = [(218, 223, 194), (242, 227, 197), (240, 210, 189), (207, 218, 218)]
LAND_TINTS = [(201, 208, 138), (225, 167, 128), (229, 201, 140), (162, 183, 185)]
SEA, LAND = (0, 0, 128), (0, 128, 0)

im = Image.open(SRC).convert('RGB')
sw, sh = im.size
px = im.load()

# The frame, measured on the 6022 by 3281 original: its lines run x 8 to 11 and 6012 to
# 6013, y 95 to 97 and 3098 to 3100. The strip of hour labels inside its top holds
# only text on the sea tints, which ends by row 191; the first land starts at row 269.
left, top, right, bottom = 12, 98, 6011, 3097
STRIP = 200
body = im.crop((left, top, right + 1, bottom + 1))
print('map body', (left, top, right, bottom), body.size)

sea, land = set(SEA_TINTS), set(LAND_TINTS)
bw = body.size[0]
pix = list(body.getdata())
strip = (STRIP - top) * bw
seam, landm = Image.new('L', body.size), Image.new('L', body.size)
seam.putdata([255 if (i < strip or c in sea) else 0 for i, c in enumerate(pix)])
landm.putdata([255 if (i >= strip and c in land) else 0 for i, c in enumerate(pix)])

h = round(body.size[1] * W / body.size[0])
s_sea = list(seam.resize((W, h), Image.BOX).getdata())      # area averaging
s_land = list(landm.resize((W, h), Image.BOX).getdata())
out = Image.new('P', (W, H))
out.putpalette(list(SEA) + list(LAND) + [0] * 762)
pad = H - h
data = [0] * (W * pad) + [1 if l > 0 and l >= sv else 0 for sv, l in zip(s_sea, s_land)]
out.putdata(data[:W * H])
out.save(OUT, optimize=True)
print('wrote', os.path.normpath(OUT), (W, H), 'rows of sea on top:', pad)
