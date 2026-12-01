/* Citrouille Tarte 2000 - Character Map

   Modelled on Windows 2000's charmap.exe: a Font list, a grid of the characters the font
   holds sixteen across, the one under the pointer shown enlarged while the button is held,
   the Characters to copy box with Select and Copy, and the Advanced view check box that
   adds Character set, Group by, Go to Unicode and Search for. The status bar shows the
   Unicode value and name of the character under the pointer or selected, and the key that
   types it.

   What a face holds is what the machine's own pixel fonts hold (tools/PixelFont.cs): the
   Latin letters, Windows-1252's signs and a few arrows and shapes, and for the symbol faces
   (Symbol, Webdings, Marlett, Citdings) the bytes 0x20 to 0xFF. The names are in
   js/charnames.js (tools/build-charnames.py). Copy puts the Characters to copy text on the
   machine's own clipboard (APPS.setClip), the one Notepad and Taperlettre paste from.

   The grid is drawn in the face at 16 px, from the machine's families for that size
   (ACCESSORIES.fonts.familiesAtPx), and the enlarged character at 32 px. */

var CHARMAP = (function () {

  var I = 'assets/icons/';
  var COLS = 16, CELL = 24, ROWS = 8, ZOOM = 48;
  var SYMBOL = { 'Symbol': 1, 'Webdings': 1, 'Marlett': 1, 'Citdings': 1 };

  /* Windows-1252 bytes 0x80 to 0x9F as characters; 0 where the code page has none */
  var HIGH = [0x20AC, 0, 0x201A, 0x0192, 0x201E, 0x2026, 0x2020, 0x2021, 0x02C6, 0x2030, 0x0160, 0x2039, 0x0152, 0, 0x017D, 0,
              0, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2013, 0x2014, 0x02DC, 0x2122, 0x0161, 0x203A, 0x0153, 0, 0x017E, 0x0178];
  /* what the pixel fonts hold besides Windows-1252 */
  var EXTRA = [0x2190, 0x2192, 0x25B2, 0x25BA, 0x25BC, 0x25C4];

  /* ---------- the names ---------- */
  var named = null;
  function names() {
    if (named) return named;
    named = {};
    CHARNAMES.split('\n').forEach(function (l) {
      var p = l.split(',');
      named[parseInt(p[0], 16)] = { cat: p[1], name: p.slice(2).join(',') };
    });
    return named;
  }
  /* The euro, pound and yen do not exist in Chron: their places in the grid hold the
     currencies the locales write, the pysau (a psi), the krone (the crossed K) and the ken
     (a rune), and the name and code shown are theirs. */
  var CHRON = { 0x20AC: [0x3A8, 'Pysau Sign'], 0xA3: [0x20AD, 'Krone Sign'], 0xA5: [0x16E8, 'Ken Sign'] };
  function shown(code) { return CHRON[code] ? CHRON[code][0] : code; }
  function nameOf(code) { if (CHRON[code]) return CHRON[code][1]; var n = names()[code]; return n ? n.name : ''; }

  /* ---------- what a face holds ---------- */
  function winSet() {
    var out = [], c;
    for (c = 0x20; c <= 0x7E; c++) out.push(c);
    for (c = 0; c < HIGH.length; c++) if (HIGH[c]) out.push(HIGH[c]);
    for (c = 0xA0; c <= 0xFF; c++) out.push(c);
    return out;
  }
  function symbolSet() {
    var out = [];
    for (var c = 0x20; c <= 0xFF; c++) out.push(c);
    return out;
  }
  function unicodeSet() {
    var out = winSet().concat(EXTRA);
    out.sort(function (a, b) { return a - b; });
    return out;
  }
  function isSymbol(face) { return !!SYMBOL[face.name]; }
  /* the character sets a face offers, the first being the one it opens in */
  function setsOf(face) {
    return isSymbol(face) ? [{ id: 'symbol', label: 'Windows: Symbol' }]
                          : [{ id: 'unicode', label: 'Unicode' }, { id: 'win', label: 'Windows: Western' }];
  }
  function codesOf(face, set) {
    if (set === 'symbol') return symbolSet();
    if (set === 'win') return winSet();
    return unicodeSet();
  }

  /* the key that types a character on a US keyboard, or Alt and its four digits */
  var SHIFTED = { '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6', '&': '7', '*': '8', '(': '9', ')': '0',
                  '~': '`', '_': '-', '+': '=', '{': '[', '}': ']', '|': '\\', ':': ';', '"': '\'', '<': ',', '>': '.', '?': '/' };
  function pad4(n) { return ('0000' + n).slice(-4); }
  function hex(n, w) { var s = n.toString(16).toUpperCase(); while (s.length < w) s = '0' + s; return s; }
  function keystroke(code) {
    var ch = String.fromCharCode(code);
    if (code === 0x20) return 'Space';
    if (code > 0x20 && code < 0x7F) {
      if (/[A-Z]/.test(ch)) return 'Shift+' + ch;
      if (SHIFTED[ch]) return 'Shift+' + SHIFTED[ch];
      return ch.toUpperCase();
    }
    if (code >= 0xA0 && code <= 0xFF) return 'Alt+' + pad4(code);
    var at = HIGH.indexOf(code);
    if (at >= 0) return 'Alt+' + pad4(0x80 + at);
    return '';
  }

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function ui() { return SHELL._ui; }
  function fx() { return ACCESSORIES.fonts; }

  /* ================= the window ================= */

  function open() {
    var cm = null;
    var win = WM.open({
      id: 'charmap', app: 'charmap', title: 'Character Map', icon: I + 'charmap16.png',
      width: 446, height: 360, resizable: false,
      build: function (body, w) { cm = build(body, w); w.cm = cm; }
    });
    win.sysItems = [{ label: 'A&bout Character Map...', action: function () { about(); } }];
    win.accel = function (e) {
      if (!cm || e.ctrlKey || e.altKey) return false;
      if (e.key === 'F1') { APPS.helpTopics('charmap'); return true; }
      if (document.activeElement === cm.grid) return cm.key(e);
      return false;
    };
    return win;
  }
  function about() {
    APPS.dialog.quiet('About Character Map', 'Citrouille Character Map\nCitrouille Tarte 2000',
                      { icon: I + 'charmap16.png', symbol: I + 'charmap32.png' });
  }

  function build(body, win) {
    injectCss();
    var u = ui(), f = fx();
    var faces = f.list.slice();
    var face = faces.filter(function (x) { return x.name === 'Arial'; })[0] || faces[0];
    var set = setsOf(face)[0].id;
    var advanced = false;
    var group = 'all', subset = null;           /* subset: { lo, hi } or { cat } */
    var base = codesOf(face, set), list = base;
    var sel = -1;                               /* the code picked */
    var searched = false, zoomOn = false, down = false;
    var cells = {};                             /* code -> cell */

    var root = el('div', 'cm-wrap', body);

    /* the Font row */
    var row1 = el('div', 'cm-row1', root);
    var fontLab = u.text('Font:'); fontLab.classList.add('cm-lab'); row1.appendChild(fontLab);
    var fontBox = u.combo(f.names().map(function (n) { return { value: n, label: n }; }), face.name, function (n) {
      face = faces.filter(function (x) { return x.name === n; })[0];
      var sets = setsOf(face);
      if (!sets.some(function (s) { return s.id === set; })) set = sets[0].id;
      fillSets(); retarget(); remake();
    });
    fontBox.classList.add('cm-grow'); row1.appendChild(fontBox);
    var help = u.button('Help', function () { APPS.helpTopics('charmap'); });
    help.classList.add('cm-btn'); row1.appendChild(help);

    /* the grid */
    var scroll = el('div', 'cm-scroll', root);
    var grid = el('div', 'cm-grid', scroll);
    grid.tabIndex = 0;
    var zoomEl = el('div', 'cm-zoom', grid);
    zoomEl.style.display = 'none';
    var zoomCh = el('span', 'pxc', zoomEl);

    /* Characters to copy */
    var row2 = el('div', 'cm-row2', root);
    var copyLab = u.text('Characters to copy:'); copyLab.classList.add('cm-lab'); row2.appendChild(copyLab);
    var box = u.field(''); box.classList.add('cm-box'); box.classList.add('cm-grow'); row2.appendChild(box);
    var selBtn = u.button('Select', function () { pickIt(); }); selBtn.classList.add('cm-btn'); row2.appendChild(selBtn);
    var copyBtn = u.button('Copy', function () { APPS.setClip(box.value); }); copyBtn.classList.add('cm-btn'); row2.appendChild(copyBtn);
    copyBtn.disabled = true;
    win.defButton = selBtn;
    box.addEventListener('input', function () { copyBtn.disabled = !box.value; });

    /* Advanced view */
    var advLab = el('label', 'cm-adv', root), advCheck = el('input', null, advLab);
    advCheck.type = 'checkbox';
    advLab.appendChild(document.createTextNode('Advanced view'));
    advCheck.onchange = function () { setAdvanced(advCheck.checked); };

    var panel = el('div', 'cm-panel', root);
    panel.style.display = 'none';
    var setLab = u.text('Character set:'); setLab.className += ' cm-lab cm-g1'; panel.appendChild(setLab);
    var setBox = u.combo([], '', function (v) { set = v; retarget(); remake(); });
    setBox.classList.add('cm-g2'); panel.appendChild(setBox);
    var goLab = u.text('Go to Unicode:'); goLab.className += ' cm-lab cm-g3'; panel.appendChild(goLab);
    var goBox = u.field(''); goBox.classList.add('cm-g4'); goBox.maxLength = 4; panel.appendChild(goBox);
    var grpLab = u.text('Group by:'); grpLab.className += ' cm-lab cm-g5'; panel.appendChild(grpLab);
    var grpBox = u.combo([{ value: 'all', label: 'All' }, { value: 'range', label: 'Unicode Subrange' },
                          { value: 'cat', label: 'Unicode Category' }], 'all', function (v) { setGroup(v); });
    grpBox.classList.add('cm-g6'); panel.appendChild(grpBox);
    var seaLab = u.text('Search for:'); seaLab.className += ' cm-lab cm-g7'; panel.appendChild(seaLab);
    var seaBox = u.field(''); seaBox.classList.add('cm-g8'); panel.appendChild(seaBox);
    var seaBtn = u.button('Search', function () { search(); }); seaBtn.classList.add('cm-g9'); panel.appendChild(seaBtn);
    seaBox.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); search(); } });

    /* the status bar: the character, and the key that types it */
    var bar = el('div', 'statusbar cm-status', root);
    var s1 = el('span', 'grow', bar), s2 = el('span', null, bar);
    s2.style.width = '112px';

    /* ----- what is shown ----- */
    function faceFamily(px) { return f.familiesAtPx(face, px); }
    function fillSets() {
      var sets = setsOf(face);
      setBox.setOptions(sets.map(function (s) { return { value: s.id, label: s.label }; }), set);
    }
    function retarget() { base = codesOf(face, set); subset = null; group = 'all'; grpBox.set('all'); searched = false; setSea(); }
    function setSea() { seaBtn.querySelector('span').textContent = LANG.t(searched ? 'Reset' : 'Search'); }
    function visible() {
      var out = base;
      if (subset && subset.lo !== undefined) out = out.filter(function (c) { return c >= subset.lo && c <= subset.hi; });
      if (subset && subset.cat) out = out.filter(function (c) { var n = names()[c]; return n && n.cat === subset.cat; });
      if (searched && query) out = out.filter(function (c) {
        var n = ' ' + nameOf(c).toLowerCase().replace(/-/g, ' ');
        return n.length > 1 && query.every(function (w) { return n.indexOf(' ' + w) >= 0; });
      });
      return out;
    }
    var query = null;

    function remake() {
      list = visible();
      grid.textContent = '';
      grid.appendChild(zoomEl);
      zoomEl.style.display = 'none'; zoomOn = false;
      cells = {};
      var fam = faceFamily(16);
      f.aliasIfScalable(grid, fam);
      var rows = Math.max(ROWS, Math.ceil(list.length / COLS));
      grid.style.height = (rows * CELL) + 'px';
      list.forEach(function (code, i) {
        var c = el('div', 'cm-cell', grid);
        c.style.left = ((i % COLS) * CELL) + 'px';
        c.style.top = (Math.floor(i / COLS) * CELL) + 'px';
        c.style.fontFamily = fam;
        var s = el('span', 'pxc', c, String.fromCharCode(shown(code)));
        c._code = code;
        cells[code] = c;
      });
      /* a grid that has fewer characters than it has room for still shows its lines */
      box.style.fontFamily = fam;
      if (!(sel in cells)) sel = -1;
      if (sel >= 0) cells[sel].classList.add('sel');
      scroll.scrollTop = 0;
      info(sel);
      if (searched && !list.length) s1.textContent = LANG.t('No matching characters.');
    }

    function info(code) {
      if (code < 0 || code === undefined) { s1.textContent = ''; s2.textContent = ''; return; }
      var text;
      if (set === 'symbol') text = 'Character Code: 0x' + hex(code, 2);
      else {
        var n = nameOf(code);
        text = 'U+' + hex(shown(code), 4) + (n ? ': ' + n : '');
      }
      s1.textContent = text;
      var k = keystroke(code);
      s2.textContent = k ? 'Keystroke: ' + k : '';
    }

    function show(code) {
      if (sel in cells) cells[sel].classList.remove('sel');
      sel = code;
      if (code in cells) {
        cells[code].classList.add('sel');
        var top = parseInt(cells[code].style.top, 10);
        if (top < scroll.scrollTop) scroll.scrollTop = top;
        else if (top + CELL > scroll.scrollTop + ROWS * CELL) scroll.scrollTop = top + CELL - ROWS * CELL;
      }
      info(code);
      if (zoomOn) zoom(true);
    }

    function zoom(on) {
      zoomOn = on && sel in cells;
      if (!zoomOn) { zoomEl.style.display = 'none'; return; }
      var c = cells[sel];
      var left = parseInt(c.style.left, 10) + (CELL - ZOOM) / 2, top = parseInt(c.style.top, 10) + (CELL - ZOOM) / 2;
      left = Math.max(0, Math.min(left, COLS * CELL - ZOOM));
      top = Math.max(0, top);
      zoomEl.style.left = left + 'px'; zoomEl.style.top = top + 'px';
      zoomEl.style.fontFamily = faceFamily(32);
      zoomCh.textContent = String.fromCharCode(shown(sel));
      zoomEl.style.display = 'block';
    }

    function pickIt() {
      if (sel < 0) return;
      box.value += String.fromCharCode(shown(sel));
      copyBtn.disabled = false;
      box.focus();
    }

    /* ----- the pointer ----- */
    function cellAt(t) { while (t && t !== grid) { if (t._code !== undefined) return t; t = t.parentNode; } return null; }
    grid.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      var c = cellAt(e.target);
      grid.focus();
      e.preventDefault();
      if (!c) return;
      down = true;
      show(c._code); zoom(true);
    });
    grid.addEventListener('mouseover', function (e) {
      var c = cellAt(e.target);
      if (!c) return;
      if (down) { show(c._code); zoom(true); }
      else info(c._code);
    });
    grid.addEventListener('mouseleave', function () { if (!down) info(sel); });
    grid.addEventListener('dblclick', function (e) { if (cellAt(e.target)) pickIt(); });
    function release() { if (down) { down = false; zoom(false); } }
    document.addEventListener('mouseup', release);

    /* ----- the keyboard ----- */
    function step(by) {
      if (!list.length) return;
      var at = list.indexOf(sel);
      at = at < 0 ? 0 : Math.max(0, Math.min(list.length - 1, at + by));
      show(list[at]);
    }
    function key(e) {
      var at = list.indexOf(sel), k = e.key, row = at < 0 ? 0 : at - at % COLS;
      if (k === 'ArrowRight') step(at < 0 ? 0 : 1);
      else if (k === 'ArrowLeft') step(at < 0 ? 0 : -1);
      else if (k === 'ArrowDown') step(at < 0 ? 0 : COLS);
      else if (k === 'ArrowUp') step(at < 0 ? 0 : -COLS);
      else if (k === 'PageDown') step(ROWS * COLS);
      else if (k === 'PageUp') step(-ROWS * COLS);
      else if (k === 'Home' && e.ctrlKey) show(list[0]);
      else if (k === 'End' && e.ctrlKey) show(list[list.length - 1]);
      else if (k === 'Home') { if (list.length) show(list[row]); }
      else if (k === 'End') { if (list.length) show(list[Math.min(list.length - 1, row + COLS - 1)]); }
      else if (k === ' ') { if (sel >= 0) zoom(!zoomOn); }
      else if (k === 'Enter') pickIt();
      else return false;
      if (k !== ' ' && !down) zoomOn = zoomOn && sel in cells;
      return true;
    }
    /* Home and End with Ctrl need the Ctrl key, which accel() passes over; so the grid
       takes its own keys as well */
    grid.addEventListener('keydown', function (e) {
      if (e.ctrlKey && (e.key === 'Home' || e.key === 'End') && key(e)) { e.preventDefault(); e.stopPropagation(); }
    });

    /* ----- Advanced view ----- */
    var CLIENT_BASE = 306, CLIENT_ADV = 392;
    function resize(client) {
      var chrome = win.el.offsetHeight - win.body.offsetHeight;
      win.el.style.height = (client + chrome) + 'px';
      win.rect.h = client + chrome;
    }
    function setAdvanced(on) {
      advanced = on; advCheck.checked = on;
      panel.style.display = on ? 'grid' : 'none';
      resize(on ? CLIENT_ADV : CLIENT_BASE);
      root.classList.toggle('cm-open', on);
      if (!on) { searched = false; subset = null; group = 'all'; grpBox.set('all'); setSea(); closeGroup(); remake(); }
      else fillSets();
    }
    function setGroup(v) {
      group = v; subset = null; closeGroup(); remake();
      if (v !== 'all') groupWindow();
    }
    function closeGroup() { var g = WM.find('cm-group'); if (g) WM.close(g); }
    function groupWindow() {
      var kind = group, rows = [], picks = [];
      if (kind === 'range') {
        CHARBLOCKS.forEach(function (b) {
          if (base.some(function (c) { return c >= b[1] && c <= b[2]; })) { rows.push({ label: b[0] }); picks.push({ lo: b[1], hi: b[2] }); }
        });
      } else {
        CHARCATS.forEach(function (c) {
          if (base.some(function (code) { var n = names()[code]; return n && n.cat === c[0]; })) { rows.push({ label: c[1] }); picks.push({ cat: c[0] }); }
        });
      }
      var title = kind === 'range' ? 'Unicode Subrange' : 'Unicode Category';
      u.box('cm-group', title, I + 'charmap16.png', 230, 270, function (d, w) {
        d.appendChild(u.text('Select a group to show only its characters.'));
        var lb = u.listBox(rows, { picked: -1, onPick: function (i) { subset = picks[i]; remake(); } });
        lb.style.flex = '1 1 auto';
        d.appendChild(lb);
        d.appendChild(u.btnRow(u.button('Close', function () { WM.close(w); })));
      }, { x: win.rect.x + win.rect.w + 4 > 560 ? 560 : win.rect.x + win.rect.w + 4, y: win.rect.y });
    }

    function search() {
      if (searched) { searched = false; query = null; seaBox.value = ''; setSea(); remake(); return; }
      var q = seaBox.value.replace(/^\s+|\s+$/g, '').toLowerCase();
      if (!q) return;
      query = q.split(/\s+/); searched = true; setSea(); remake();
    }
    goBox.addEventListener('input', function () {
      var v = goBox.value;
      if (!/^[0-9a-fA-F]{1,4}$/.test(v)) return;
      var code = parseInt(v, 16), at = -1;
      for (var i = 0; i < list.length; i++) if (list[i] >= code) { at = i; break; }
      if (v.length === 4 && at >= 0) show(list[at]);
    });

    /* ----- start ----- */
    fillSets();
    remake();
    resize(CLIENT_BASE);
    setTimeout(function () { grid.focus(); }, 20);

    return {
      win: win, grid: grid, key: key, box: box,
      get face() { return face; }, get sel() { return sel; }, get list() { return list; },
      setFace: function (name) {
        face = faces.filter(function (x) { return x.name === name; })[0];
        var sets = setsOf(face);
        if (!sets.some(function (s) { return s.id === set; })) set = sets[0].id;
        fontBox.set(face.name); fillSets(); retarget(); remake();
      },
      setSet: function (id) { set = id; setBox.set(id); retarget(); remake(); },
      pick: function (code) { show(code); },
      select: pickIt, copy: function () { APPS.setClip(box.value); },
      setAdvanced: setAdvanced, setGroup: function (v) { grpBox.set(v); setGroup(v); },
      groupPick: function (s) { subset = s; remake(); },
      search: function (q) { if (q === '') { if (searched) search(); return; } seaBox.value = q; searched = false; search(); },
      cellCount: function () { return list.length; },
      status: function () { return [s1.textContent, s2.textContent]; },
      zoomShown: function () { return zoomEl.style.display !== 'none'; }
    };
  }

  function injectCss() {
    if (document.getElementById('cm-css')) return;
    var s = document.createElement('style');
    s.id = 'cm-css';
    var W = COLS * CELL;
    s.textContent =
      '.cm-wrap{position:absolute;inset:0;background:var(--face)}' +
      '.cm-wrap > *{position:absolute}' +
      '.cm-row1,.cm-row2{left:10px;right:10px;display:flex;gap:6px;align-items:flex-start}' +
      '.cm-row1{top:8px}.cm-row2{top:' + (38 + ROWS * CELL + 4 + 10) + 'px}' +
      '.cm-lab{margin-top:3px;white-space:nowrap}' +
      '.cm-grow{flex:1 1 auto;min-width:0}' +
      '.cm-btn{flex:0 0 75px;width:75px;min-width:0}' +
      '.cm-scroll{left:10px;top:38px;width:' + (W + 2 + 16) + 'px;height:' + (ROWS * CELL + 4) + 'px;overflow-y:scroll;overflow-x:hidden;' +
        'background:#fff;border:2px solid transparent;border-image:var(--sunken-edge);box-sizing:content-box}' +
      '.cm-grid{position:relative;width:' + W + 'px;outline:0;' +
        'background:linear-gradient(to right,#808080 1px,transparent 1px) 0 0/' + CELL + 'px ' + CELL + 'px,' +
        'linear-gradient(to bottom,#808080 1px,transparent 1px) 0 0/' + CELL + 'px ' + CELL + 'px}' +
      '.cm-cell{position:absolute;width:' + (CELL - 1) + 'px;height:' + (CELL - 1) + 'px;margin:1px 0 0 1px;' +
        'line-height:' + (CELL - 2) + 'px;font-size:16px;overflow:hidden;cursor:default;' +
        'background:#fff;color:#000;box-sizing:border-box;padding:0}' +
      '.cm-cell.sel{background:var(--sel);color:var(--seltext)}' +
      '.cm-grid:focus .cm-cell.sel{outline:1px dotted #fff;outline-offset:-2px}' +
      '.cm-zoom{position:absolute;width:' + ZOOM + 'px;height:' + ZOOM + 'px;background:#fff;color:#000;z-index:2;' +
        'border:1px solid #000;box-shadow:1px 1px 0 #404040;box-sizing:border-box;font-size:32px;line-height:46px;overflow:hidden}' +
      '.cm-box{font-size:16px;line-height:16px;height:21px;padding:2px 4px 3px}' +
      '.cm-adv{left:10px;top:' + (38 + ROWS * CELL + 4 + 36) + 'px;display:flex;align-items:center;gap:4px;line-height:14px}' +
      '.cm-panel{left:10px;right:10px;top:' + (38 + ROWS * CELL + 4 + 62) + 'px;display:grid;' +
        'grid-template-columns:max-content minmax(0,1fr) max-content 62px;column-gap:6px;row-gap:7px;align-items:start}' +
      '.cm-panel > *{position:static}' +
      '.cm-g1{grid-area:1/1}.cm-g2{grid-area:1/2}.cm-g3{grid-area:1/3}.cm-g4{grid-area:1/4;margin-top:1px}' +
      '.cm-g5{grid-area:2/1}.cm-g6{grid-area:2/2}' +
      '.cm-g7{grid-area:3/1}.cm-g8{grid-area:3/2;margin-top:1px}.cm-g9{grid-area:3/3/4/5;width:75px;min-width:0}' +
      '.cm-status{left:0;right:0;bottom:0;padding:2px 0 0 0;height:20px}';
    document.head.appendChild(s);
  }

  /* ---------- the program ---------- */
  APPS.registry.charmap = {
    label: 'Character Map', icon: I + 'charmap32.png', icon16: I + 'charmap16.png',
    exe: 'charmap.exe', size: 88, dir: 'C:\\Citrouille\\System', group: 'Accessories\\System Tools',
    comment: 'Selects special characters and copies them to your documents',
    run: function () { return open(); }
  };

  return { open: open, keystroke: keystroke, nameOf: nameOf };
})();
