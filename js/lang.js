/* Citrouille Tarte 2000 - the language of menus and dialogs

   The system's text is written in Kanish all through the scripts. Regional Options'
   "Menus and dialogs" list picks another language, kept with the Control Panel settings
   (c2k.cpl.language), and like the Multilingual User Interface of Windows 2000 it takes
   effect at the next startup: this file reads the choice once, when the machine starts.

   Each language's dictionary is a file in js/lang/, js/lang/<id>.js, which calls
   LANG.add with the language's id and an object whose keys are the Kanish text and whose
   values are the translation. js/lang/catalogue.js lists every key there is (see
   tools/build-lang-catalogue.py); tools/lang-coverage.py lists what a dictionary lacks.
   A key may hold {0}, {1} and so on, for the parts that are filled in when the text is
   shown: "Cannot find \"{0}\"." matches any such message and puts the name back where the
   translation has its {0}. A menu label keeps its access key the way Windows wrote it,
   with an ampersand before the letter; the translation carries its own.

   With Kanish nothing here touches the page. With any other language the page's text
   setters are wrapped, so whatever the scripts write into it (textContent, innerHTML, a
   text node, a pop-up description, a tooltip) is looked up as it is written. A string
   that is in the dictionary is replaced; one that is not is written as it was, which is
   also how a language with an empty dictionary falls back to Kanish. A message of
   several lines is looked up whole, and failing that line by line. The code itself keeps
   working on the Kanish text, so a button is still known by its Kanish label. What must
   not be translated, such as a document's own text, a web page or a file's name, is
   written with LANG.put or inside LANG.raw.

   Krenish and Gweraeg are written in the Krenish-Gwerinish runes: their dictionaries are
   in Latin letters, Swedish and Welsh, and everything the system writes is turned into
   runes as it is shown, translated or not, names kept as they are included, so that no
   Latin letter is left on the screen; only what the user types or a document holds stays
   as it is. A label's access key then cannot be drawn under a rune, so it follows the
   label in Latin, the way Japanese Windows put it: "ᚨᛁᚴ(&F)". Akasoran writes the Chron
   names kept in every other language (Citrouille, Tarte and the rest) in katakana, also
   as they are shown. js/lang/names.txt records these and the other names per language. */

var LANG = (function () {

  /* id, the language's name in the Menus and dialogs list, and the language a missing
     translation falls back to before Kanish. The ids are those of the locales, so kr is
     Krenish and gw Gweraeg; a country's own variety adds the country, as kn-AT for the
     Kanish of Athanasia. A variety's dictionary holds only what differs from its parent.
     Swanish has no UI language. The names are each language's own, from the wiki's
     Weltenzyklopädie:Lang, and the same whatever the language of the menus: Kagansch,
     Fellnorsk, Avansk, Cunariano, Vosenais, 赤空語, and Krenish and Gweraeg in their runes. */
  var LIST = [['kn', 'Kanish (Kanland)'], ['kn-AT', 'Kanish (Athanasia)', 'kn'], ['kg', 'Kagansch'],
              ['fl', 'Fellnorsk'], ['av', 'Avansk'], ['cu', 'Cunariano'], ['vn', 'Vosenais (Vosennac)'],
              ['vn-NC', 'Vosenais (Nouvelle Cona)', 'vn'], ['ak', '\u8d64\u7a7a\u8a9e'], ['kr', '\u16f2\u16b1\u16c6\u16bf\u16cc\u16f2\u16c5'], ['gw', '\u16b8\u16a2\u16a2\u16c6\u16b1\u16c5\u16c6\u16b8']];
  var PARENT = {};
  LIST.forEach(function (x) { if (x[2]) PARENT[x[0]] = x[2]; });
  var RUNIC = { kr: true, gw: true };

  /* The Krenish-Gwerinish runes, letter by letter, from the user's script converter
     (the "krenogwero" table). The script has no case; some letters are two runes. */
  var RUNE = { a: 'ᛅ', b: 'ᛓ', c: 'ᛋ', d: 'ᚦ', e: 'ᛆ', f: 'ᚨ', g: 'ᚸ', h: 'ᚼ',
               i: 'ᛁ', j: 'ᛁᛁ', k: 'ᛲ', l: 'ᚴ', m: 'ᛘ', n: 'ᚿ', o: 'ᛰ',
               p: '𐋐', q: 'ᛩ', r: 'ᚱ', s: 'ᛌ', t: 'ᛐ', u: 'ᚢ', v: 'ᚢᛁ',
               w: 'ᚢᚢ', x: 'ᛋᛌ', y: 'ᛠ', z: 'ᛁᛌ', 'å': 'ᛅᚼ',
               'ä': 'ᚯ', 'â': 'ᚯ', 'á': 'ᚯ', 'ê': 'ᚬ', 'é': 'ᚬ',
               'î': 'ᚮ', 'í': 'ᚮ', 'ö': 'ᛦ', 'ô': 'ᛦ', 'ó': 'ᛦ',
               'û': 'ᛷ', 'ú': 'ᛷ', 'ŵ': 'ᛷᛷ', 'ŷ': 'ᚩ' };
  function runes(s) {
    s = String(s);
    if (LATIN_RE) return s.split(LATIN_RE).map(function (p, i) { return i % 2 ? p : letters(p); }).join('');
    return letters(s);
  }
  function letters(s) {
    return s.toLowerCase().split('').map(function (c) { return RUNE[c] || c; }).join('');
  }
  /* The language and locale names stay in Latin letters in the runes: they are Kanish
     words, and the runes would only spell them out letter by letter (the user's ruling).
     A full name with its country, "Kanish (Kanland)", is kept wherever it appears; a bare
     language name only when it is the whole text, so that a translation using the word,
     such as the Welsh "Rwnau Kreneg-Gweraeg", is still in runes. regional.js adds the
     locale names. */
  var LATIN_RE = null, LATIN_PARTS = [], LATIN_WHOLE = {};
  function latin(parts, wholes) {
    (parts || []).forEach(function (n) { if (LATIN_PARTS.indexOf(n) < 0) LATIN_PARTS.push(n); });
    (wholes || []).forEach(function (n) { LATIN_WHOLE[n] = true; });
    LATIN_PARTS.sort(function (a, b) { return b.length - a.length; });
    LATIN_RE = LATIN_PARTS.length ? new RegExp('(' + LATIN_PARTS.map(esc).join('|') + ')') : null;
  }
  latin(LIST.map(function (x) { return x[1]; }).filter(function (n) { return n.indexOf(' (') > 0; }),
        LIST.map(function (x) { return x[1]; }));
  /* Runes for the words of a translation only: its markup, its entities, its {0}
     placeholders and its access key stay as they are. */
  function runeText(s) {
    var key = '';
    s = String(s).replace(/&(&|[^&\s])/, function (m, c) {
      if (c === '&') return m;
      key = c.toUpperCase();
      return c;
    });
    var out = s.split(/(<[^>]*>|&[a-z#0-9]+;|\{\d+\})/).map(function (p, i) { return i % 2 ? p : runes(p); }).join('');
    return key ? out + '(&' + key + ')' : out;
  }

  /* runes for shown text, its markup and entities kept */
  function runePlain(s) {
    return String(s).split(/(<[^>]*>|&[a-z#0-9]+;)/).map(function (p, i) { return i % 2 ? p : runes(p); }).join('');
  }
  /* the Chron names in Akasoran katakana, the longest first so that Tarte Actualisation
     is not taken for Tarte */
  var KANA = [['Tarte Actualisation', 'タルト・アクチュアリザシオン'], ['Taperlettre', 'タペレットル'],
              ['Citrouille', 'シトルイユ'], ['Finder', 'ファインダー'], ['Tarte', 'タルト']];
  /* The Start button's word, a noun for "beginning" after the user's Voseni Début, not
     the dictionaries' "Start" (which is a verb on other buttons); js/lang/names.txt has
     these for review. The runes and the katakana are applied as for any other text. */
  var START = { kn: 'Start', 'kn-AT': 'Start', kg: 'Beginn', fl: 'Begynn', av: 'Begynd', cu: 'Inizio',
                vn: 'Début', 'vn-NC': 'Début', ak: '開始', kr: 'Början', gw: 'Dechrau' };
  function kana(s) {
    KANA.forEach(function (k) { s = s.split(k[0]).join(k[1]); });
    return s;
  }

  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* ---------- the choice ---------- */

  function known(id) { return LIST.some(function (x) { return x[0] === id; }); }
  function chosen() {
    try {
      var s = JSON.parse(localStorage.getItem('c2k.cpl.language') || 'null');
      if (s && known(s.ui)) return s.ui;
    } catch (e) { }
    return 'kn';
  }
  /* the language this session runs in, fixed when the machine starts, marked on the page
     for the CSS that draws a language differently (the boot screen's copyright line) */
  var id = chosen();
  document.documentElement.setAttribute('data-ui', id);

  /* ---------- the dictionaries ---------- */

  var WORDS = {}, TEMPLATES = [], HELP = {}, raw = {};
  /* LANG.add(id, strings, help): strings maps Kanish to the language; help maps a Help
     topic's id to [title, index words, body]. A file may call it more than once. */
  function add(lang, strings, help) {
    var d = raw[lang] = raw[lang] || { strings: {}, help: {} };
    Object.keys(strings || {}).forEach(function (k) { d.strings[k] = strings[k]; });
    Object.keys(help || {}).forEach(function (k) { d.help[k] = help[k]; });
    if (chain(id).indexOf(lang) >= 0) compile();
  }
  /* the language and its parents, the language itself last */
  function chain(lang) {
    var out = [];
    for (var l = lang; l; l = PARENT[l]) out.unshift(l);
    return out;
  }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function compile() {
    /* the parents first, so that the language's own translations win */
    var d = { strings: {}, help: {} };
    chain(id).forEach(function (l) {
      var x = raw[l];
      if (!x) return;
      Object.keys(x.strings).forEach(function (k) { d.strings[k] = x.strings[k]; });
      Object.keys(x.help).forEach(function (k) { d.help[k] = x.help[k]; });
    });
    WORDS = {}; TEMPLATES = [];
    Object.keys(d.strings).forEach(function (k) {
      var v = d.strings[k];
      if (typeof v !== 'string' || !v) return;
      if (!/\{\d+\}/.test(k)) { WORDS[k] = v; return; }
      /* a template: the literal parts must match, the placeholders take anything */
      var order = [], lits = k.split(/\{(\d+)\}/), any = k.indexOf('\n') >= 0 ? '([\\s\\S]*?)' : '([^\\n]*?)';
      var src = lits.map(function (p, i) {
        if (i % 2) { order.push(+p); return any; }
        return esc(p);
      }).join('');
      var anchor = lits.filter(function (p, i) { return !(i % 2); }).sort(function (a, b) { return b.length - a.length; })[0];
      TEMPLATES.push({ re: new RegExp('^' + src + '$'), order: order, value: v, anchor: anchor, len: k.replace(/\{\d+\}/g, '').length });
    });
    /* the template with the most fixed text wins, so "{0} Properties" does not take a
       line "Local Disk (C:) Properties" meant for a longer one */
    TEMPLATES.sort(function (a, b) { return b.len - a.len; });
    HELP = {};
    Object.keys(d.help).forEach(function (k) {
      var h = d.help[k];
      HELP[k] = h;
    });
  }

  /* one piece of text, the whitespace around it kept; null when nothing matches */
  function one(s, depth) {
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), core = m[2];
    if (!core) return null;
    if (has(WORDS, core)) return m[1] + WORDS[core] + m[3];
    for (var i = 0; i < TEMPLATES.length; i++) {
      var t = TEMPLATES[i];
      if (t.anchor && core.indexOf(t.anchor) < 0) continue;
      var r = t.re.exec(core);
      if (!r) continue;
      var parts = {};
      t.order.forEach(function (n, j) { parts[n] = r[j + 1]; });
      return m[1] + t.value.replace(/\{(\d+)\}/g, function (a, n) {
        var x = parts[n];
        if (x == null) return a;
        /* a part that is itself the system's text, a drive's name say, is translated */
        var y = depth < 2 ? one(x, depth + 1) : null;
        return y == null ? x : y;
      }) + m[3];
    }
    return null;
  }
  var LETTERS = /[A-Za-z]/;
  function translate(s) {
    var r = one(s, 0);
    if (r != null) return r;
    if (s.indexOf('\n') >= 0) {
      var hit = false;
      var lines = s.split('\n').map(function (l) { var x = one(l, 0); if (x == null) return l; hit = true; return x; });
      if (hit) return lines.join('\n');
    }
    return s;
  }
  /* what the language's script makes of shown text */
  function script(s) { return RUNIC[id] ? runePlain(s) : id === 'ak' ? kana(s) : s; }
  function t(s) {
    if (id === 'kn' || typeof s !== 'string' || !LETTERS.test(s)) return s;
    if (RUNIC[id] && LATIN_WHOLE[s.trim()] && !has(WORDS, s)) return s;
    return script(translate(s));
  }
  /* a menu label: translated, then put in the script with its access key */
  function label(s, ctx) {
    if (id === 'kn' || typeof s !== 'string') return s;
    var r = ctx && has(WORDS, ctx + '|' + s) ? WORDS[ctx + '|' + s] : LETTERS.test(s) ? translate(s) : s;
    return RUNIC[id] ? runeText(r) : id === 'ak' ? kana(r) : r;
  }
  /* A page header or footer, "Page &p", for a text box, whose value does not pass
     through the page's translation: translated whole, its codes (&f for the file's name,
     &p for the page number, && for an &) kept as they are. They are not access keys, and
     in the runes they stay in Latin letters, as Notepad reads them. */
  function coded(s) {
    if (id === 'kn' || typeof s !== 'string') return s;
    return translate(s).split(/(&[A-Za-z&])/).map(function (p, i) { return i % 2 ? p : script(p); }).join('');
  }

  /* ---------- the page ---------- */

  var off = 0;
  function keeps(node) { return !!(node && (node.disk || node.user)); }
  function quiet(fn) { off++; try { return fn(); } finally { off--; } }
  /* writes text untranslated, such as a file's name; in the runes it is still in runes */
  function put(el, s) { quiet(function () { el.textContent = RUNIC[id] && typeof s === 'string' ? runePlain(s) : s; }); }
  var ATTRS = { 'data-tip': 1, title: 1, placeholder: 1, 'aria-label': 1 };
  var SKIP = { STYLE: 1, SCRIPT: 1, TEXTAREA: 1 };
  function skipped(n) {
    for (var e = n; e && e.nodeType === 1; e = e.parentNode) {
      if (SKIP[e.nodeName] || e.isContentEditable || e.getAttribute('contenteditable') === 'true') return true;
    }
    return false;
  }
  /* every text and every described attribute under an element, translated in place */
  function walk(root) {
    if (!root || skipped(root.nodeType === 1 ? root : root.parentNode)) return;
    var doc = root.ownerDocument || document;
    var w = doc.createTreeWalker(root, 5, null, false), n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) {
        if (n.parentNode && SKIP[n.parentNode.nodeName]) continue;
        var v = t(n.data);
        if (v !== n.data) n.data = v;
      } else {
        if (SKIP[n.nodeName]) continue;
        for (var a in ATTRS) {
          if (n.hasAttribute && n.hasAttribute(a)) { var x = n.getAttribute(a), y = t(x); if (y !== x) setAttr.call(n, a, y); }
        }
      }
    }
  }
  var setAttr = Element.prototype.setAttribute;
  function wrap(proto, name, fn) {
    var d = Object.getOwnPropertyDescriptor(proto, name);
    if (!d || !d.set) return;
    Object.defineProperty(proto, name, {
      get: d.get, configurable: true, enumerable: d.enumerable,
      set: function (v) { fn.call(this, d.set, v); }
    });
  }
  function install() {
    wrap(Node.prototype, 'textContent', function (set, v) {
      if (off || typeof v !== 'string' || skipped(this)) set.call(this, v);
      else set.call(this, t(v));
    });
    wrap(Element.prototype, 'innerHTML', function (set, v) {
      if (off || typeof v !== 'string' || skipped(this)) { set.call(this, v); return; }
      var whole = has(WORDS, v) ? WORDS[v] : null;
      set.call(this, whole == null ? v : whole);
      if (whole == null && LETTERS.test(v)) walk(this);
    });
    wrap(HTMLElement.prototype, 'title', function (set, v) { set.call(this, off ? v : t(v)); });
    wrap(HTMLInputElement.prototype, 'placeholder', function (set, v) { set.call(this, off ? v : t(v)); });
    Element.prototype.setAttribute = function (n, v) {
      return setAttr.call(this, n, !off && ATTRS[n] && typeof v === 'string' ? t(v) : v);
    };
    var mk = Document.prototype.createTextNode;
    Document.prototype.createTextNode = function (s) { return mk.call(this, off ? s : t(String(s))); };
  }
  /* What index.html wrote before any script ran is walked once, after the dictionaries
     have all come in (they are loaded straight after this file, before any other script
     writes to the page). Walked any earlier, a line not yet in the dictionary would be put
     into katakana or runes as it stood, and then no longer match its entry. */
  function walkPage() {
    var scr = document.getElementById('screen');
    if (scr && !walkPage.done) { walkPage.done = true; walk(scr); }
  }
  if (id !== 'kn') {
    install();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', walkPage);
    else walkPage();
  }

  /* ---------- for the scripts ---------- */

  return {
    LIST: LIST,
    id: function () { return id; },
    /* the language picked for the next startup */
    chosen: chosen,
    runic: function (lang) { return !!RUNIC[lang || id]; },
    parent: function (lang) { return PARENT[lang] || null; },
    /* writes the Start button's word */
    startWord: function (el) { put(el, START[id] || 'Start'); },
    runes: runes,
    add: add,
    t: t,
    coded: coded,
    /* A menu label with its access key, translated whole before it is cut up. ctx is
       the menu it is in: a key "start|&Help" words the Start menu's Help apart from a
       menu bar's, which German Windows called "?". */
    menu: label,
    /* a menu label that is a file's name: untranslated, but in the runes in runes */
    kept: function (s) { return RUNIC[id] && typeof s === 'string' ? runeText(s) : s; },
    help: function () { return HELP; },
    put: put,
    raw: quiet,
    /* names kept in Latin letters in the runes: latin(names kept anywhere, names kept
       when they are the whole text) */
    latin: latin,
    /* writes the name a file or folder is shown under: what came off the disk (marked
       disk by fs.js) or was named by the user (marked user) keeps its name; what the
       system made, such as the drives, Control Panel's applets and the shortcuts the
       programs put in, is in the system's language */
    name: function (el, s, node) { if (keeps(node)) put(el, s); else el.textContent = s; },
    keeps: keeps,
    /* the dictionary as given, for the coverage page and the checks */
    dictionary: function (lang) { return raw[lang] || { strings: {}, help: {} }; }
  };
})();
