"""Builds assets/ui/tray-XX.png, the taskbar's input locale indicator for each code.

assets/ui/tray-kn.png is the user's own artwork and is never rewritten. Every other
code is drawn to match it: the same 16 by 16 navy box, white letters in the machine's
pixel UI font (assets/fonts/CitrouilleUI-Regular.ttf at 11px, the font Windows' Tahoma
was traced into), their tops on the same row as KN's and the pair centred by its ink,
any odd pixel on the right, as Windows centres. Before writing anything the script
draws KN the same way and stops unless it matches tray-kn.png pixel for pixel.

Run:  python tools/build-tray-locales.py
"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
UI = os.path.join(ROOT, 'assets', 'ui')
FONT = ImageFont.truetype(os.path.join(ROOT, 'assets', 'fonts', 'CitrouilleUI-Regular.ttf'), 11)
CODES = ['AK', 'AV', 'CU', 'FL', 'GW', 'KG', 'KR', 'SW', 'VN']

ref = Image.open(os.path.join(UI, 'tray-kn.png')).convert('RGBA')
BOX = ref.getpixel((0, 0))
INK = (255, 255, 255, 255)
def ink_rows_cols(im):
    pts = [(x, y) for y in range(im.size[1]) for x in range(im.size[0]) if im.getpixel((x, y)) == INK]
    return min(y for x, y in pts), min(x for x, y in pts)
TOP, _ = ink_rows_cols(ref)

def draw(code):
    # the letters on their own, 1-bit, to find their ink
    m = Image.new('1', (40, 30), 0)
    d = ImageDraw.Draw(m)
    d.fontmode = '1'
    d.text((4, 4), code, font=FONT, fill=1)
    bb = m.getbbox()
    w = bb[2] - bb[0]
    left = (16 - w) // 2
    out = Image.new('RGBA', (16, 16), BOX)
    for y in range(bb[1], bb[3]):
        for x in range(bb[0], bb[2]):
            if m.getpixel((x, y)):
                out.putpixel((x - bb[0] + left, y - bb[1] + TOP), INK)
    return out

test = draw('KN')
if list(test.getdata()) != list(ref.getdata()):
    test.save(os.path.join(ROOT, 'tray-kn-drawn.png'))
    sys.exit('KN drawn this way does not match tray-kn.png; see tray-kn-drawn.png')
print('KN drawn by this method matches tray-kn.png pixel for pixel')
for c in CODES:
    p = os.path.join(UI, 'tray-' + c.lower() + '.png')
    draw(c).save(p, optimize=True)
    print('wrote', os.path.normpath(p))
