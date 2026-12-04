"""Makes the Start menu's 24px icons: every 32 by 32 picture in assets/icons, assets/ui and
assets/finder shrunk to 24 by nearest neighbour, into assets/icons24/ under the same folder
and name, and js/icons24.js, the list the machine looks them up in. Run it after adding or
changing a 32px icon. A program with a 24px picture of its own (icon24 in its registry
entry) keeps that one.

usage: python tools/build-icons24.py     (from the repository's root)
"""
import glob, io, os, shutil
from PIL import Image

OUT = 'assets/icons24'
shutil.rmtree(OUT, ignore_errors=True)
made = []
for folder in ('icons', 'ui', 'finder'):
    for path in sorted(glob.glob('assets/%s/*.png' % folder)):
        path = path.replace(os.sep, '/')
        with Image.open(path) as im:
            if im.size != (32, 32):
                continue
            small = im.convert('RGBA').resize((24, 24), Image.NEAREST)
        os.makedirs('%s/%s' % (OUT, folder), exist_ok=True)
        small.save('%s/%s/%s' % (OUT, folder, os.path.basename(path)))
        made.append('%s/%s' % (folder, os.path.basename(path)))

with io.open('js/icons24.js', 'w', encoding='utf-8', newline='\n') as f:
    f.write("/* Written by tools/build-icons24.py; do not edit by hand.\n"
            "   The 32px pictures that have a 24px copy in assets/icons24, for the Start menu. */\n")
    f.write("var ICONS24 = {};\n[\n")
    for name in made:
        f.write("  '%s',\n" % name)
    f.write("].forEach(function (n) { ICONS24['assets/' + n] = 'assets/icons24/' + n; });\n")
print(len(made), 'icons')
