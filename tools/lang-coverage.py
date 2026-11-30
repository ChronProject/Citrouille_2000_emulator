# Lists, for one language of menus and dialogs, every piece of the system's text that
# its dictionary does not translate yet.
#     python tools/lang-coverage.py kg
#     python tools/lang-coverage.py kg --count      (the numbers only)
# The text is js/lang/catalogue.js (rebuild it first with tools/build-lang-catalogue.py
# after changing any wording). A language whose dictionary names a parent, such as
# vn-NC, is covered by whatever the parent translates. What js/lang/keep.txt lists stays
# the same in every language and is never missing; what js/lang/ask.txt lists is a Chron
# name still waiting for its wording, and is listed on its own. Keys the dictionary has
# that the catalogue does not are listed too: wording that has changed, or a typing slip.
# Exits 1 when anything is missing.
#
# A dictionary must keep the form the existing ones have: LANG.add('<id>', { ... }, { ... })
# with every key and string in double quotes, so that this script can read it as JSON.

import io, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGDIR = os.path.join(ROOT, 'js', 'lang')


def listed(name):
    p = os.path.join(LANGDIR, name + '.txt')
    out = set()
    if os.path.exists(p):
        for ln in io.open(p, encoding='utf-8'):
            ln = ln.rstrip('\n')
            if ln and not ln.startswith('#'): out.add(ln.replace('\\n', '\n'))
    return out


def catalogue():
    src = io.open(os.path.join(LANGDIR, 'catalogue.js'), encoding='utf-8').read()
    return [json.loads(m.group(1)) for m in re.finditer(r'^  ("(?:[^"\\]|\\.)*"),', src, re.M)]


def parents():
    """id -> parent, as js/lang.js lists them"""
    src = io.open(os.path.join(ROOT, 'js', 'lang.js'), encoding='utf-8').read()
    return dict(re.findall(r"\['([\w-]+)', '[^']*', '([\w-]+)'\]", src))


def dictionary(lang):
    p = os.path.join(LANGDIR, lang + '.js')
    if not os.path.exists(p): return {}, {}
    src = io.open(p, encoding='utf-8').read()
    src = re.sub(r'/\*[\s\S]*?\*/', '', src)
    strings, helps = {}, {}
    for m in re.finditer(r"LANG\.add\(\s*'[\w-]+'\s*,([\s\S]*?)\);\s*(?=LANG\.add|$)", src):
        body = m.group(1)
        body = re.sub(r'^(\s*)([A-Za-z_$][\w$]*)\s*:', r'\1"\2":', body, flags=re.M)
        parts = json.loads('[' + body + ']')
        strings.update(parts[0] if parts else {})
        if len(parts) > 1: helps.update(parts[1])
    return strings, helps


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        print('usage: python tools/lang-coverage.py <language id> [--count]'); sys.exit(2)
    lang, count_only = args[0], '--count' in sys.argv
    par = parents()
    chain = []
    l = lang
    while l and l != 'kn':
        chain.insert(0, l); l = par.get(l)
    if not chain:
        print('kn is the Kanish of Kanland, the text itself: nothing to translate.'); return
    strings, helps = {}, {}
    for x in chain:
        s, h = dictionary(x)
        strings.update(s); helps.update(h)
    if l == 'kn' and par.get(chain[0]) == 'kn':
        print('%s is a variety of the Kanish of Kanland and holds only its differences; everything else is the base text.' % lang)
        return
    keep, ask = listed('keep'), listed('ask')
    cat = catalogue()
    missing, waiting, kept = [], [], 0
    for k in cat:
        if k.startswith('help:'):
            if k[5:] not in helps: missing.append(k)
            continue
        if k in strings: continue
        if k in keep: kept += 1; continue
        if k in ask: waiting.append(k); continue
        missing.append(k)
    catset = set(cat)
    unknown = [k for k in strings if k not in catset]
    total = len(cat)
    print('%s: %d of %d translated, %d kept as they are, %d Chron names waiting, %d missing, %d not in the catalogue'
          % (lang, total - len(missing) - kept - len(waiting), total, kept, len(waiting), len(missing), len(unknown)))
    if not count_only:
        for title, items in (('Missing', missing), ('Chron names waiting for their wording (js/lang/ask.txt)', waiting),
                             ('In the dictionary but not in the catalogue', unknown)):
            if not items: continue
            print('\n' + title + ':')
            for k in items: print('  ' + json.dumps(k, ensure_ascii=False))
    sys.exit(1 if missing else 0)


if __name__ == '__main__':
    main()
