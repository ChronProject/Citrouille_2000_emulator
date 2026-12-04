# Builds js/lang/catalogue.js, the list of every piece of text the system shows, keyed by
# its Kanish wording. The dictionaries in js/lang/<id>.js translate these keys; the
# coverage tool (tools/lang-coverage.py) lists the keys a dictionary still lacks.
#
# Run it after changing any wording in the scripts:
#     python tools/build-lang-catalogue.py
#
# How it finds the text: it reads every string literal in the scripts that hold the
# system's interface. A literal joined to variables with + becomes a template, the
# variable parts written {0}, {1} and so on, the way the dictionaries write them. Markup
# is split at its tags, since each run of text between tags is written into the page on
# its own, and a message is split into its lines, since lang.js translates a message
# line by line. What is left out: code (class names, ids, event names, CSS, file paths,
# lower-case single words), and whatever js/lang/skip.txt lists. The Help topics are not
# taken line by line: each topic is one entry, "help:<id>", translated whole.

import io, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = os.path.join(ROOT, 'js')
# the scripts whose text is not the system's: the disk, the web, the countries' names, the Unicode names,
# the scroll bars (no text), the language files themselves and sysfile.js, whose strings are
# the insides of the stand-in system files (import names, registry keys), not interface text
SKIP_FILES = {'disk.js', 'web.js', 'countries.js', 'scrollbars.js', 'lang.js', 'sysfile.js', 'charnames.js', 'icons24.js', 'wiby-index.js', 'relay-config.js', 'wikireader.js', 'wiki-words.js'}

ESC = {'n': '\n', 't': '\t', 'r': '\r', 'b': '\b', 'f': '\f', 'v': '\v', '0': '\0'}


def tokens(src):
    """A rough JavaScript tokenizer: strings, names, numbers, punctuation, regexes."""
    out, i, n = [], 0, len(src)
    line = 1
    prev = None
    while i < n:
        c = src[i]
        if c == '\n':
            line += 1; i += 1; continue
        if c in ' \t\r':
            i += 1; continue
        if src.startswith('//', i):
            j = src.find('\n', i)
            i = n if j < 0 else j
            continue
        if src.startswith('/*', i):
            j = src.find('*/', i + 2)
            line += src.count('\n', i, j)
            i = n if j < 0 else j + 2
            continue
        if c in '\'"':
            j, buf = i + 1, []
            while j < n and src[j] != c:
                if src[j] == '\\':
                    e = src[j + 1]
                    if e == 'u':
                        buf.append(chr(int(src[j + 2:j + 6], 16))); j += 6; continue
                    if e == 'x':
                        buf.append(chr(int(src[j + 2:j + 4], 16))); j += 4; continue
                    if e == '\n':
                        j += 2; continue
                    buf.append(ESC.get(e, e)); j += 2; continue
                buf.append(src[j]); j += 1
            t = ('str', ''.join(buf), line)
            i = j + 1
        elif c.isalpha() or c in '_$':
            j = i
            while j < n and (src[j].isalnum() or src[j] in '_$'):
                j += 1
            t = ('name', src[i:j], line); i = j
        elif c.isdigit():
            j = i
            while j < n and (src[j].isalnum() or src[j] == '.'):
                j += 1
            t = ('num', src[i:j], line); i = j
        elif c == '/' and (prev is None or (prev[0] == 'punct' and prev[1] not in (')', ']', '}')) or
                           (prev[0] == 'name' and prev[1] in ('return', 'typeof', 'case', 'in', 'of'))):
            j, cls = i + 1, False
            while j < n:
                if src[j] == '\\': j += 2; continue
                if src[j] == '[': cls = True
                elif src[j] == ']': cls = False
                elif src[j] == '/' and not cls: break
                j += 1
            j += 1
            while j < n and src[j].isalpha(): j += 1
            t = ('regex', src[i:j], line); i = j
        else:
            for op in ('===', '!==', '==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '=>'):
                if src.startswith(op, i):
                    t = ('punct', op, line); i += len(op); break
            else:
                t = ('punct', c, line); i += 1
        out.append(t)
        prev = t
    return out


OPEN = {'(': ')', '[': ']', '{': '}'}
CLOSE = {v: k for k, v in OPEN.items()}


def operand_right(t, i):
    """The end (exclusive) of the operand that starts at token i."""
    n = len(t)
    while i < n and t[i][0] == 'punct' and t[i][1] in ('!', '-', '+', '~'):
        i += 1
    if i < n and t[i][0] == 'name' and t[i][1] in ('typeof', 'new'):
        i += 1
    if i >= n: return i
    if t[i][0] == 'punct' and t[i][1] in OPEN:
        i = match_right(t, i)
    else:
        i += 1
    while i < n:
        if t[i][0] == 'punct' and t[i][1] == '.' and i + 1 < n:
            i += 2
        elif t[i][0] == 'punct' and t[i][1] in ('(', '['):
            i = match_right(t, i)
        else:
            break
    return i


def match_right(t, i):
    depth = 0
    while i < len(t):
        if t[i][0] == 'punct' and t[i][1] in OPEN: depth += 1
        elif t[i][0] == 'punct' and t[i][1] in CLOSE:
            depth -= 1
            if depth == 0: return i + 1
        i += 1
    return i


def match_left(t, i):
    depth = 0
    while i >= 0:
        if t[i][0] == 'punct' and t[i][1] in CLOSE: depth += 1
        elif t[i][0] == 'punct' and t[i][1] in OPEN:
            depth -= 1
            if depth == 0: return i
        i -= 1
    return 0


def operand_left(t, i):
    """The start of the operand that ends at token i (inclusive)."""
    while i >= 0:
        if t[i][0] == 'punct' and t[i][1] in (')', ']'):
            i = match_left(t, i)
            if i > 0 and t[i - 1][0] in ('name',) and t[i - 1][1] not in ('return', 'typeof', 'case', 'in'):
                i -= 1
            elif i > 0 and t[i - 1][0] == 'punct' and t[i - 1][1] in (')', ']'):
                i -= 1; continue
        if i > 1 and t[i - 1][0] == 'punct' and t[i - 1][1] == '.':
            i -= 2; continue
        return i
    return 0


def chains(t):
    """Every string literal, joined with whatever it is concatenated to. Yields
    (parts, line, context) where parts is a list of strings and None placeholders."""
    used = set()
    for k, tok in enumerate(t):
        if tok[0] != 'str' or k in used: continue
        parts = [tok[1]]
        used.add(k)
        # rightwards
        j = k + 1
        while j < len(t) and t[j] == ('punct', '+', t[j][2]):
            e = operand_right(t, j + 1)
            if e == j + 2 and t[j + 1][0] == 'str':
                parts.append(t[j + 1][1]); used.add(j + 1)
            else:
                parts.append(None)
            j = e
        # leftwards
        s = k - 1
        while s > 0 and t[s][0] == 'punct' and t[s][1] == '+' and not (t[s - 1][0] == 'punct' and t[s - 1][1] in ('(', ',', '=', ':', '?', '[')):
            b = operand_left(t, s - 1)
            if b == s - 1 and t[b][0] == 'str':
                parts.insert(0, t[b][1]); used.add(b)
            else:
                parts.insert(0, None)
            s = b - 1
        ctx = t[max(0, s - 3):s + 1]
        yield parts, tok[2], ctx


CODEY = re.compile(r'^[a-z0-9_.$#:-]*$|^[a-z]+[A-Z]\w*$|^[A-Z_0-9]+$')


def visible(piece):
    """Whether a piece of text looks like something the system shows."""
    s = re.sub(r'\{\d+\}', '', piece).strip()
    if len(re.findall(r'[A-Za-zÀ-ɏ]', s)) < 2: return False
    if CODEY.match(s): return False
    if re.search(r'\.(png|gif|bmp|wav|mp3|jpg|ttf|css|js|ani|cur)\b|assets/|url\(|://|^[a-z-]+\((?!s\))|\\\\', s): return False
    if re.search(r'(^|;)\s*[a-z-]+\s*:\s*[^;]*(px|%|#|none|auto|absolute|relative|flex|solid|inherit|hidden|\d)\b', s): return False
    if re.match(r'^[a-z-]+(\s+[a-z-]+)*$', s) and '-' in s: return False   # class lists
    if re.match(r'^[.#\[][\w-]', s) or re.match(r'^[a-z]+[\[.#:]', s): return False  # selectors
    if re.match(r'^[A-Z]:\\|^[A-Za-z]:$', s): return False               # paths
    if re.match(r'^[a-z]{2}-[A-Z]{2}$', s): return False                   # locale ids
    if re.match(r"^[dMyHhmst\s:/.,'()\u5e74\u6708\u65e5-]+$", s): return False   # date and time formats
    if re.match(r'^[a-z0-9-]+( [a-z0-9-]+)+$', s) and re.search(r'[a-z]-[a-z]|\d', s): return False  # class lists
    # key names; Delete, Insert, Home, End, Tab, Enter and Backspace are button labels too
    if re.match(r'^(Arrow|Page|Escape|Shift|Control|Alt|Meta|F\d+|Key[A-Z]|Digit\d|Numpad)\w*$', s): return False
    return True


TAG = re.compile(r'<[^>]+>')
ENT = {'&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&nbsp;': ' ', '&#39;': "'"}


def pieces(template):
    """A template cut where it would be cut in the page: at tags, and at line ends."""
    has_tag = bool(re.search(r'<(/?[a-z][a-z0-9]*)(\s[^>]*)?>', template))
    runs = TAG.split(template) if has_tag else [template]
    out = []
    for r in runs:
        if has_tag:
            r = re.sub(r'&[a-z#0-9]+;', lambda m: ENT.get(m.group(0), m.group(0)), r)
        # a label broken over lines, such as "Add New\nPrograms" on a button, is one
        # piece of text and is translated whole
        lines = [x for x in r.split('\n') if x.strip()]
        if (len(lines) > 1 and len(r.split()) <= 4 and not re.search(r'[.:!?{}-]|Citrouille', r)):
            out.append(r.strip())
            continue
        for ln in re.split(r'\n', r):
            ln = ln.strip()
            if ln: out.append(ln)
    return out


def renumber(s):
    k = [0]
    def f(m):
        r = '{%d}' % k[0]; k[0] += 1; return r
    return re.sub(r'\{\d+\}', f, s)


def scan(path, name):
    src = io.open(path, encoding='utf-8').read()
    help_ids = []
    if name == 'help.js':
        # the topics are translated whole, by id; leave their text out of the lines
        a = src.index('  var T = {')
        b = src.index('\n  };', a)
        help_ids = re.findall(r'^    ([a-z0-9]+): \[', src[a:b], re.M)
        src = src[:a] + '\n' * src.count('\n', a, b) + src[b:]
    found = []
    for parts, line, ctx in chains(tokens(src)):
        ctxs = ' '.join(x[1] for x in ctx)
        # the first argument of these is never text
        if re.search(r'(getElementById|querySelector|querySelectorAll|createElement|addEventListener|removeEventListener|classList\.\w+|getItem|setItem|removeItem|play|playOrArm|getContext|closest|matches|settings|store|run|registry|find|resolve|split|join|indexOf|replace|getPropertyValue|setProperty)\s*\($', ctxs):
            continue
        k = [0]
        tpl = ''
        for p in parts:
            if p is None:
                tpl += '{%d}' % k[0]; k[0] += 1
            else:
                tpl += p
        for pc in pieces(tpl):
            if not visible(pc): continue
            pc = renumber(pc)
            if re.fullmatch(r'\{\d+\}', pc): continue
            found.append((pc, line))
    return found, help_ids


def main():
    cat = {}
    order = []
    helps = []
    for name in sorted(os.listdir(JS)):
        if not name.endswith('.js') or name in SKIP_FILES: continue
        f, h = scan(os.path.join(JS, name), name)
        helps += h
        for s, line in f:
            if s not in cat:
                cat[s] = []
                order.append(s)
            cat[s].append('%s:%d' % (name, line))
    # the tooltips written straight into index.html
    html = io.open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    for m in re.finditer(r'data-tip="([^"]+)"', html):
        s = m.group(1)
        if s not in cat:
            cat[s] = []; order.append(s)
        cat[s].append('index.html')
    # what the scripts show but build out of other text, such as a Start menu folder
    # named by part of a path, listed by hand in js/lang/extra.txt
    xp = os.path.join(JS, 'lang', 'extra.txt')
    if os.path.exists(xp):
        for ln in io.open(xp, encoding='utf-8'):
            ln = ln.rstrip('\n')
            if not ln or ln.startswith('#'): continue
            s = ln.replace('\\n', '\n')
            if s not in cat:
                cat[s] = []; order.append(s)
            cat[s].append('extra.txt')
    skip = set()
    sp = os.path.join(JS, 'lang', 'skip.txt')
    if os.path.exists(sp):
        for ln in io.open(sp, encoding='utf-8'):
            ln = ln.rstrip('\n')
            if ln and not ln.startswith('#'): skip.add(ln.replace('\\n', '\n'))
    order = [s for s in order if s not in skip]
    out = io.StringIO()
    out.write('/* Citrouille Tarte 2000 - the catalogue of the system\'s text\n'
              '   Written by tools/build-lang-catalogue.py; do not edit by hand. Every key is a\n'
              '   piece of text in its Kanish wording, as the dictionaries in js/lang/<id>.js\n'
              '   write their keys; {0}, {1} stand for the parts that are filled in when the text\n'
              '   is shown. "help:<id>" is a whole Help topic. Beside each key is where it is used.\n'
              '   Not loaded by the machine: the coverage tool reads it. */\n\n'
              'var LANG_CATALOGUE = [\n')
    for s in order:
        out.write('  %s, // %s\n' % (json.dumps(s, ensure_ascii=False), ' '.join(cat[s][:3])))
    for h in helps:
        out.write('  %s,\n' % json.dumps('help:' + h))
    out.write('  null\n];\n')
    os.makedirs(os.path.join(JS, 'lang'), exist_ok=True)
    io.open(os.path.join(JS, 'lang', 'catalogue.js'), 'w', encoding='utf-8', newline='\n').write(out.getvalue())
    print('%d strings, %d Help topics' % (len(order), len(helps)))


if __name__ == '__main__':
    main()
