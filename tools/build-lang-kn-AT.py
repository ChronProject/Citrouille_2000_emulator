# Builds js/lang/kn-AT.js, the Kanish of Athanasia, from the catalogue and the Help
# topics. Athanasian Kanish is Kanland's with the American spellings (Color, Center,
# Customize, Dialing, Favorites and so on), so the dictionary is made, not written: every
# catalogue key and every Help topic is respelled, and the ones that change are kept.
# Run it after tools/build-lang-catalogue.py, whenever the wording changes:
#     python tools/build-lang-kn-AT.py
# It needs node, to read the Help topics out of js/help.js.

import io, json, os, re, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# whole words and word starts, British to American
WORDS = [
    (r'\b([Cc])olour', r'\1olor'), (r'\b([Cc])entred\b', r'\1entered'), (r'\b([Cc])entre', r'\1enter'),
    (r'\b([Cc])ustomis', r'\1ustomiz'), (r'\b([Ss])ynchronis', r'\1ynchroniz'), (r'\b([Oo])ptimis', r'\1ptimiz'),
    (r'\b([Mm])inimis', r'\1inimiz'), (r'\b([Mm])aximis', r'\1aximiz'), (r'\b([Rr])ecognis', r'\1ecogniz'),
    (r'\b([Ss])pecialis', r'\1pecializ'), (r'\b([Oo])rganis', r'\1rganiz'), (r'\b([Rr])asteris', r'\1asteriz'),
    (r'\b([Aa])nalys(?=e\b|ed\b|ing\b)', r'\1nalyz'), (r'\b([Cc])ancelled', r'\1anceled'), (r'\b([Cc])atalogued', r'\1ataloged'),
    (r'\b([Pp])ersonalis', r'\1ersonaliz'), (r'\b([Dd])ialling', r'\1ialing'), (r'\b([Ff])avourite', r'\1avorite'), (r'\b([Dd])efence', r'\1efense'),
]
# labels whose access key sat elsewhere in the American wording, as it did before the
# British respelling
LABELS = {'&Customise This Folder...': 'Customi&ze This Folder...', 'Colour|S&olid': 'Color|S&olid'}


def american(s):
    if s in LABELS: return LABELS[s]
    # an access key inside a respelled word: take it out, respell, put it back
    key = None
    m = re.search(r'&([^&])', s)
    plain = s
    if m:
        key = m.start()
        plain = s[:key] + s[key + 1:]
    out = plain
    for a, b in WORDS:
        out = re.sub(a, b, out)
    if out == plain: return s
    if key is not None:
        # the letter keeps its place counted from the start; the respellings only
        # touch letters after it in the cases the system has (Mi&nimise, F&avourites)
        out = out[:key] + '&' + out[key:]
    return out


def main():
    src = io.open(os.path.join(ROOT, 'js', 'lang', 'catalogue.js'), encoding='utf-8').read()
    keys = [json.loads(m.group(1)) for m in re.finditer(r'^  ("(?:[^"\\]|\\.)*"),', src, re.M)]
    strings = {}
    for k in keys:
        if k.startswith('help:') or '\\' in k: continue      # topics below; paths are code
        v = american(k)
        if v != k: strings[k] = v
    # the Help topics, evaluated the way help.js builds them
    h = io.open(os.path.join(ROOT, 'js', 'help.js'), encoding='utf-8').read()
    a = h.index('  function steps(')
    b = h.index('\n  };', h.index('  var T = {')) + 5
    js = h[a:b] + '\nprocess.stdout.write(JSON.stringify(T));'
    # the script goes in on standard input: help.js is too long for a command line
    topics = json.loads(subprocess.run(['node', '-'], input=js, capture_output=True, check=True,
                                       encoding='utf-8').stdout)
    help_ = {}
    for tid, t in topics.items():
        nt = [american(t[0]), [american(w) for w in t[1]], american(t[2])]
        if nt != t[:3]: help_[tid] = nt
    out = io.StringIO()
    out.write('/* Citrouille Tarte 2000 - menus and dialogs in the Kanish of Athanasia\n'
              '   Written by tools/build-lang-kn-AT.py; do not edit by hand. It holds only what\n'
              '   differs from the Kanish of Kanland, which is the American spelling; everything\n'
              '   else falls back to it. See README.md, "Languages". */\n\n'
              "LANG.add('kn-AT', {\n")
    out.write(',\n'.join('  %s: %s' % (json.dumps(k, ensure_ascii=False), json.dumps(v, ensure_ascii=False))
                         for k, v in strings.items()))
    out.write('\n}, {\n')
    out.write(',\n'.join('  %s: %s' % (k, json.dumps(v, ensure_ascii=False)) for k, v in help_.items()))
    out.write('\n});\n')
    io.open(os.path.join(ROOT, 'js', 'lang', 'kn-AT.js'), 'w', encoding='utf-8', newline='\n').write(out.getvalue())
    print('%d strings, %d Help topics' % (len(strings), len(help_)))


if __name__ == '__main__':
    main()
