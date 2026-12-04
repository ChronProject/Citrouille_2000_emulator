"""Draws assets/browser/loading.gif, the turning ring of dots a Citrouille Search tab shows
in place of its icon while its page loads (as the tabbed browsers of about 2002 did).

usage: python tools/build-loading-gif.py          (from the repository's root)
"""
from PIL import Image

# the dots' top left corners, clockwise from the top
DOTS = [(7, 1), (11, 3), (13, 7), (11, 11), (7, 13), (3, 11), (1, 7), (3, 3)]
# from the leading dot back round the ring
SHADES = [16, 56, 96, 128, 152, 176, 192, 204]

palette = [255, 0, 255] + [v for s in SHADES for v in (s, s, s)]   # 0 is the clear colour
frames = []
for step in range(len(DOTS)):
    im = Image.new('P', (16, 16), 0)
    im.putpalette(palette)
    for i, (x, y) in enumerate(DOTS):
        for dx in (0, 1):
            for dy in (0, 1):
                im.putpixel((x + dx, y + dy), 1 + (step - i) % len(DOTS))
    frames.append(im)
frames[0].save('assets/browser/loading.gif', save_all=True, append_images=frames[1:],
               duration=90, loop=0, transparency=0, disposal=2, optimize=False)
print('wrote assets/browser/loading.gif')
