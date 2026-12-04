/* Citrouille Tarte 2000 - the rest of Control Panel
   The applets Windows 2000 Professional had that shell.js does not build, laid out as
   Windows 2000 laid them out. This file holds what they share (remembered settings, the
   controls, property sheets, wizards, folders inside Control Panel), the machine's own
   facts (its owner, its name, its hardware), the mouse settings that really change how
   the pointer works, and the property sheets: Accessibility Options, Game Controllers,
   Internet Options, Keyboard, Mouse, Phone and Modem Options, Power Options, Scanners
   and Cameras, System and Users and Passwords, plus the tabs Display, Sounds and
   Multimedia, Date/Time and Folder Options lacked. js/cpanel2.js has the folders and
   wizards, js/regional.js Regional Options. */

var CPANEL = (function () {

  var ui = SHELL._ui, dialog = APPS.dialog;
  var ICON = 'assets/icons/', CUR = 'assets/cursors/';
  var box = ui.box, button = ui.button, row = ui.row, text = ui.text, btnRow = ui.btnRow;
  var uid = 0;

  /* ---------- the machine ---------- */

  /* The product's name and maker are the strings VER and the About boxes print. */
  var OS = { name: 'Citrouille Tarte 2000', maker: 'Citrouille Corporation',
             copyright: '(C) Copyright 1979-2000 Citrouille Corporation.' };
  /* The one user, a student in Kanland, and the computer Setup named after him. */
  var OWNER = 'Tarlen Ashbrow';
  var PRODUCT_ID = '52417-270-4318066-09231';
  /* the memory Task Manager reports, and the paging file that makes up its commit limit */
  var RAM_K = 130544, PAGING_MB = 181;

  /* ---------- remembered settings ---------- */

  /* Each applet's settings are an object of defaults, overlaid with whatever was saved in
     localStorage (c2k.cpl.<name>). A browser that refuses storage keeps them for the
     session. */
  var S = {};
  function settings(key, defs) {
    var o = {};
    Object.keys(defs).forEach(function (k) { o[k] = defs[k]; });
    try {
      var s = JSON.parse(localStorage.getItem('c2k.cpl.' + key) || 'null');
      if (s) Object.keys(s).forEach(function (k) { if (k in defs) o[k] = s[k]; });
    } catch (e) { }
    S[key] = o;
    return o;
  }
  function store(key) { try { localStorage.setItem('c2k.cpl.' + key, JSON.stringify(S[key])); } catch (e) { } }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }

  /* ---------- controls ---------- */

  function el(tag, cls, host) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (host) host.appendChild(e);
    return e;
  }
  function group(title, host) {
    var g = el('fieldset', 'sh-group', host);
    el('legend', null, g).textContent = title;
    return g;
  }
  function img(src, cls) { var i = el('img', cls); i.src = src; i.alt = ''; return i; }
  /* a picture beside a paragraph, the way the sheets introduce a group */
  function lead(src, words, host) {
    var r = el('div', 'cp-lead', host);
    r.appendChild(img(src));
    r.appendChild(text(words));
    return r;
  }
  function spacer(host) { return el('div', 'sh-grow', host); }
  function right(host) { var r = row.apply(null, Array.prototype.slice.call(arguments, 1)); r.style.justifyContent = 'flex-end'; host.appendChild(r); return r; }

  /* The controls of a sheet, each bound to a key of the working copy v. changed() lights
     Apply. */
  function controls(v, changed) {
    var c = {};
    c.check = function (label, key, opt) {
      opt = opt || {};
      var l = el('label', 'sh-row');
      if (opt.indent) l.style.paddingLeft = opt.indent + 'px';
      var b = el('input', null, l); b.type = 'checkbox';
      b.checked = key ? !!v[key] : !!opt.value;
      b.disabled = !!opt.disabled;
      b.onchange = function () { if (key) v[key] = b.checked; changed(); if (opt.on) opt.on(b.checked); };
      l.appendChild(document.createTextNode(label));
      l.box = b;
      return l;
    };
    c.radios = function (key, list, opt) {
      opt = opt || {};
      var name = 'cpr' + (++uid);
      return list.map(function (it) {
        var l = el('label', 'sh-row');
        var r = el('input', null, l); r.type = 'radio'; r.name = name;
        r.checked = v[key] === it[0];
        r.disabled = !!opt.disabled;
        r.onchange = function () { if (r.checked) { v[key] = it[0]; changed(); if (opt.on) opt.on(it[0]); } };
        l.appendChild(document.createTextNode(it[1]));
        l.box = r;
        return l;
      });
    };
    c.combo = function (key, list, w, on) {
      var opts = list.map(function (x) { return typeof x === 'string' ? { value: x, label: x } : { value: x[0], label: x[1] }; });
      var cb = ui.combo(opts, v[key], function (x) { v[key] = x; changed(); if (on) on(x); });
      if (w) cb.style.width = w + 'px';
      return cb;
    };
    c.field = function (key, w, on) {
      var f = ui.field(v[key] == null ? '' : String(v[key]));
      if (w) f.style.width = w + 'px';
      f.addEventListener('input', function () { v[key] = f.value; changed(); if (on) on(f.value); });
      return f;
    };
    /* a slider over the whole numbers min to max, its thumb snapping to them */
    c.slider = function (key, len, min, max, on) {
      var s = ui.slider('h', len, (v[key] - min) / (max - min), function (f) {
        var n = Math.round(min + f * (max - min));
        s.set((n - min) / (max - min));
        if (n !== v[key]) { v[key] = n; changed(); if (on) on(n); }
      });
      return s;
    };
    /* a number box with its up and down arrows */
    c.spin = function (key, min, max, w) {
      var s = el('div', 'cp-spin');
      var f = ui.field(String(v[key]));
      f.style.width = (w || 40) + 'px';
      s.appendChild(f);
      var a = el('div', 'cp-arrows', s);
      function step(d) {
        var n = Math.max(min, Math.min(max, (parseInt(f.value, 10) || 0) + d));
        f.value = n; v[key] = n; changed();
      }
      var up = el('button', 'cp-up', a), dn = el('button', 'cp-dn', a);
      up.onmousedown = function (e) { e.preventDefault(); step(1); };
      dn.onmousedown = function (e) { e.preventDefault(); step(-1); };
      f.addEventListener('change', function () {
        var n = parseInt(f.value, 10);
        if (isNaN(n)) n = v[key];
        n = Math.max(min, Math.min(max, n));
        f.value = n; v[key] = n; changed();
      });
      s.field = f;
      return s;
    };
    return c;
  }

  /* a list of rows with columns and a heading row, inside its sunken edge */
  function table(heads, widths, rows, opts) {
    var w = el('div', 'cp-table');
    widths = widths.slice();
    var h = ui.colHead(heads, widths);
    w.appendChild(h);
    opts = opts || {};
    opts.widths = widths;
    var l = ui.listBox(rows, opts);
    l.classList.add('cp-tlist');
    w.appendChild(l);
    w.list = l;
    /* A column whose translated heading is wider than it grows by as much, rows and
       all; the shell runs this on a sheet's page in any language but Kanish (Kanland) */
    w.fit = function () {
      Array.prototype.forEach.call(h.children, function (d, i) {
        var need = d.scrollWidth - d.clientWidth;
        if (need <= 0) return;
        widths[i] += need;
        d.style.width = widths[i] + 'px';
        Array.prototype.forEach.call(l.children, function (r) {
          var c = r.querySelectorAll('.c')[i];
          if (c) c.style.width = parseInt(c.style.width, 10) + need + 'px';
        });
      });
    };
    return w;
  }

  /* ---------- property sheets ---------- */

  /* A property sheet: tabs over OK, Cancel and Apply. Each page works on a copy of the
     applet's settings; Apply, greyed until something changes, keeps the copy and runs the
     applet's own apply, and OK does that and closes. Cancel throws the copy away. */
  function sheet(o) {
    var v = copy(S[o.key] || {});
    return box(o.id, o.title, o.icon, o.w, o.h, function (d, win) {
      var applyB;
      function changed() { if (applyB) applyB.disabled = false; }
      var c = controls(v, changed);
      win.cp = { v: v, c: c, changed: changed, win: win };
      var pages = ui.tabs(d, o.pages.map(function (p) {
        return { label: p[0], build: function (host) { p[1](host, c, v, win); } };
      }));
      function apply() {
        if (o.check && o.check(v) === false) return false;
        if (o.key) { S[o.key] = copy(v); store(o.key); }
        (win.cpExtra || []).forEach(function (f) { f(); });
        if (o.apply) o.apply(v);
        applyB.disabled = true;
        return true;
      }
      var ok = button('OK', function () { if (apply() !== false) WM.close(win); });
      applyB = button('Apply', apply);
      applyB.disabled = true;
      d.appendChild(btnRow(ok, button('Cancel', function () { WM.close(win); }), applyB));
      win.defButton = ok;
      win.pages = pages;
      if (o.start) pages.show(o.start);
    }, { app: o.app });
  }

  /* A small dialog with OK and Cancel, for the boxes the sheets' buttons open. ok() may
     return false to keep it open. */
  function small(id, title, icon, w, h, build, ok, extra) {
    return box(id, title, icon || ICON + 'msg-info16.png', w, h, function (d, win) {
      build(d, win);
      var b = button('OK', function () { if (!ok || ok(win) !== false) WM.close(win); });
      var r = btnRow(b, button('Cancel', function () { WM.close(win); }));
      if (extra) extra.forEach(function (x) { r.appendChild(x); });
      d.appendChild(r);
      win.defButton = b;
    });
  }

  /* Save Scheme, as Display, Mouse and Power Options each had it: what the scheme is to be
     called; done(name) keeps it */
  function saveScheme(label, initial, done) {
    var o = { n: initial || '' };
    small('savescheme', 'Save Scheme', ICON + 'msg-info16.png', 300, 132, function (d) {
      d.appendChild(text(label));
      var f = controls(o, function () { }).field('n'); f.classList.add('sh-grow'); d.appendChild(f);
      setTimeout(function () { f.focus(); f.select(); }, 0);
    }, function () {
      var n = String(o.n).replace(/^\s+|\s+$/g, '');
      if (!n) return false;
      done(n);
    });
  }

  /* Have Disk...: Install From Disk asks for the manufacturer's disk, and the floppy in A:
     holds no driver information, so it ends where Windows ended without one */
  function haveDisk(printer) {
    var o = { from: 'A:\\' };
    small('havedisk', 'Install From Disk', ICON + 'cdinstall32.png', 360, 170, function (d) {
      lead(ICON + 'cdinstall32.png', 'Insert the manufacturer\'s installation disk into the drive selected, and then click OK.', d);
      d.appendChild(text('Copy manufacturer\'s files from:'));
      var f = controls(o, function () { }).field('from'); f.classList.add('sh-grow');
      d.appendChild(row(f, button('Browse...', function () { browseFolder(function (p) { f.value = p; o.from = p; }); })));
    }, function () {
      dialog.error('Install From Disk', printer ? 'The specified location does not contain information about your printer.'
                                                 : 'The specified location does not contain information about your hardware.');
      return false;
    });
  }

  /* ---------- wizards ---------- */

  /* The Windows 2000 wizard: a welcome page and a finishing page with the picture down
     their left, the pages between them under a white band with the page's title and
     subtitle, and Back, Next (Finish on the last page) and Cancel along the bottom.
     pages are { id, outer, title, sub, build(host, st, wiz), next(st) } where next gives
     the id of the page to go to, or nothing for the next one along, and may return false
     to stay. finish(st) runs on Finish. */
  function wizard(o) {
    var st = o.state || {};
    return box(o.id, o.title, o.icon, 503, 385, function (d, win) {
      d.className = 'cp-wiz';
      var body = el('div', 'cp-wbody', d);
      el('div', 'cp-wline', d);
      var bar = el('div', 'cp-wbtns', d);
      var back = button('< Back', function () { if (hist.length) show(hist.pop(), true); });
      var next = button('Next >', go);
      var cancel = button('Cancel', function () { WM.close(win); });
      bar.appendChild(back); bar.appendChild(next); bar.appendChild(cancel);
      var hist = [], at = 0;
      function find(id) { for (var i = 0; i < o.pages.length; i++) if (o.pages[i].id === id) return i; return -1; }
      function isLast(i) { return i === o.pages.length - 1 || o.pages[i].last; }
      function show(i, goingBack) {
        at = i;
        var p = o.pages[i];
        body.innerHTML = '';
        body.className = 'cp-wbody' + (p.outer ? ' outer' : '');
        var host;
        if (p.outer) {
          var side = el('div', 'cp-wside', body);
          side.appendChild(img(o.art || o.big || ICON + 'control32.png'));
          host = el('div', 'cp-wouter', body);
          el('div', 'cp-wtitle', host).textContent = p.title;
        } else {
          var head = el('div', 'cp-whead', body);
          var ht = el('div', 'cp-wht', head);
          el('div', 'sh-bold', ht).textContent = p.title;
          el('div', 'cp-wsub', ht).textContent = p.sub || '';
          head.appendChild(img(o.big || ICON + 'control32.png'));
          el('div', 'cp-wsep', body);
          host = el('div', 'cp-winner', body);
        }
        p.build(host, st, wiz);
        back.disabled = !hist.length || !!p.noBack;
        next.querySelector('span').textContent = isLast(i) ? 'Finish' : 'Next >';
        next.disabled = false;
        win.defButton = next;
      }
      function go() {
        var p = o.pages[at];
        if (isLast(at)) { if (!o.finish || o.finish(st, wiz) !== false) WM.close(win); return; }
        var to = p.next ? p.next(st, wiz) : undefined;
        if (to === false) return;
        var j = to == null ? at + 1 : find(to);
        hist.push(at);
        show(j);
      }
      var wiz = { win: win, next: next, back: back, show: function (id) { show(find(id)); }, go: go, state: st };
      show(0);
    });
  }

  /* ---------- folders inside Control Panel ---------- */

  /* Printers, Network and Dial-up Connections, Scheduled Tasks and Administrative Tools
     are folders that Control Panel lists among its applets. Their items are made fresh
     each time the folder is read: name, icons, what opening does, a menu of their own and
     the pop-up description. */
  function item(name, icon16, icon32, open, extra) {
    var n = { type: 'file', name: name, applet: true, size: 0, icon: icon16, icon32: icon32 || icon16,
              onOpen: function () { return open(n); } };
    if (extra) Object.keys(extra).forEach(function (k) { n[k] = extra[k]; });
    return n;
  }
  function openFolder(id) {
    var a = APPS.registry[id];
    return APPS.explorer(FS.CONTROL + '\\' + a.label, 'explorer:' + id, a.label, a.icon16, null, { view: 'large' });
  }
  function refresh() { EXPLORERS.refreshAll(); }

  /* ---------- the mouse ---------- */

  /* Double-click speed and swapped buttons are the machine's own: the browser's
     double-click is set aside and a double click is two clicks within the time set here,
     no more than 4 pixels apart, as Windows counts one. With the buttons swapped, the
     left button does what the right one does and the other way round. A test can mark an
     event as a real press with c2kReal. */
  var M = settings('mouse', { swap: false, dbl: 500, scheme: 'standard', shadow: false, speed: 10, accel: 'medium', userSchemes: {},
                             snap: false });
  /* while js/cplfx.js draws the pointer itself (Pointer Lock), the browser's own events are
     not the real ones: it hands the screen events of its own, marked c2kReal */
  function real(e) { return (e.isTrusted && !document.pointerLockElement) || e.c2kReal; }
  var lastClick = null;
  function scale() { return WM.screenScale ? WM.screenScale() : 1; }
  window.addEventListener('dblclick', function (e) {
    if (real(e) && !e.c2kMade) { e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);
  window.addEventListener('click', function (e) {
    if (!real(e) || e.button !== 0) return;
    var t = e.timeStamp, k = 4 * scale();
    var near = lastClick && Math.abs(e.clientX - lastClick.x) <= k && Math.abs(e.clientY - lastClick.y) <= k;
    if (lastClick && near && t - lastClick.t <= M.dbl) {
      lastClick = null;
      var at = e.target, x = e.clientX, y = e.clientY, mods = { ctrlKey: e.ctrlKey, shiftKey: e.shiftKey, altKey: e.altKey };
      setTimeout(function () {
        var to = at.isConnected ? at : document.elementFromPoint(x, y);
        if (!to) return;
        var d = WM.mouseEvent('dblclick', { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y,
                                             button: 0, buttons: 0, detail: 2, ctrlKey: mods.ctrlKey,
                                             shiftKey: mods.shiftKey, altKey: mods.altKey });
        d.c2kMade = true;
        to.dispatchEvent(d);
      }, 0);
    } else lastClick = { t: t, x: e.clientX, y: e.clientY };
  }, true);

  function remade(type, e, button) {
    var ev = WM.mouseEvent(type, { bubbles: true, cancelable: true, view: window, clientX: e.clientX, clientY: e.clientY,
                                    screenX: e.screenX, screenY: e.screenY, ctrlKey: e.ctrlKey, shiftKey: e.shiftKey,
                                    altKey: e.altKey, metaKey: e.metaKey, button: button, detail: e.detail,
                                    buttons: type === 'mousedown' ? (button === 0 ? 1 : 2) : 0 });
    ev.c2kReal = true;
    ev.c2kSwapped = true;
    return ev;
  }
  /* A browser focuses a text box and places the caret only for its own left button, so
     with the buttons swapped a press of the right one, now the primary, does both here,
     and dragging with it selects. Contenteditable text takes the caret from
     caretPositionFromPoint; an input or a textarea is measured on a hidden copy of it
     with the same font, padding and wrapping, laid over it, one character at a time. */
  function editable(t) {
    if (!t || t.nodeType !== 1) return null;
    if ((t.tagName === 'INPUT' && /^(text|password|search|url|email|tel|number|)$/i.test(t.type)) || t.tagName === 'TEXTAREA')
      return t.disabled ? null : t;
    var c = t.closest && t.closest('[contenteditable]');
    return c && c.isContentEditable ? c : null;
  }
  function plain(box) { return box.tagName === 'INPUT' || box.tagName === 'TEXTAREA'; }
  function pointInEditable(box, x, y) {
    if (!plain(box)) {
      var p = document.caretPositionFromPoint ? document.caretPositionFromPoint(x, y) : null;
      if (p && p.offsetNode) return { node: p.offsetNode, offset: p.offset };
      var r = document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : null;
      return r ? { node: r.startContainer, offset: r.startOffset } : null;
    }
    var cs = getComputedStyle(box), m = document.createElement('div'), area = box.tagName === 'TEXTAREA';
    ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'wordSpacing', 'lineHeight', 'textIndent',
     'textTransform', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth',
     'borderBottomWidth', 'borderLeftWidth', 'boxSizing', 'textAlign', 'tabSize'].forEach(function (k) { m.style[k] = cs[k]; });
    m.style.borderStyle = 'solid'; m.style.borderColor = 'transparent';
    m.style.position = 'absolute'; m.style.visibility = 'hidden'; m.style.overflow = 'hidden';
    m.style.left = '0'; m.style.top = '0';
    m.style.width = box.offsetWidth + 'px'; m.style.height = box.offsetHeight + 'px';
    m.style.whiteSpace = area ? 'pre-wrap' : 'pre';
    m.style.overflowWrap = area ? 'break-word' : 'normal';
    var value = box.type === 'password' ? new Array(box.value.length + 1).join('●') : box.value;
    var tn = document.createTextNode(value);
    m.appendChild(tn);
    (box.offsetParent || box.parentNode).appendChild(m);
    /* lay the copy exactly over the box, whatever zoom the screen is drawn at */
    var ir = box.getBoundingClientRect(), mr = m.getBoundingClientRect();
    var k = (mr.width / (m.offsetWidth || 1)) || 1;
    m.style.left = ((ir.left - mr.left) / k) + 'px';
    m.style.top = ((ir.top - mr.top) / k) + 'px';
    var px = x + box.scrollLeft * k, py = y + box.scrollTop * k;
    var rg = document.createRange(), best = value.length, line = null, past = false;
    for (var i = 0; i < value.length; i++) {
      rg.setStart(tn, i); rg.setEnd(tn, i + 1);
      var rs = rg.getClientRects();
      if (!rs.length) continue;
      var b = rs[rs.length - 1];
      /* in a textarea, skip the lines above the point; the first line at or below it is the one */
      if (area && py > b.bottom) continue;
      if (area && line === null) line = b.top;
      if (area && b.top > line + 1) { best = i; past = true; break; }
      if (px < (b.left + b.right) / 2) { best = i; break; }
      best = i + 1;
    }
    m.parentNode.removeChild(m);
    /* past the end of a line ended by a newline, the caret goes before the newline */
    if (past && value.charAt(best - 1) === '\n') best--;
    return { node: box, offset: Math.min(best, box.value.length) };
  }
  var selDrag = null;
  function startSelect(box, e) {
    var p = pointInEditable(box, e.clientX, e.clientY);
    box.focus();
    if (!p) return;
    if (plain(box)) {
      try { box.setSelectionRange(p.offset, p.offset); } catch (x) { }
    } else {
      var s = window.getSelection(), r = document.createRange();
      r.setStart(p.node, p.offset); r.collapse(true);
      s.removeAllRanges(); s.addRange(r);
    }
    selDrag = { box: box, at: p };
  }
  window.addEventListener('mousemove', function (e) {
    if (!selDrag || !M.swap) return;
    if (!(e.buttons & 2)) { selDrag = null; return; }
    var box = selDrag.box, p = pointInEditable(box, e.clientX, e.clientY);
    if (!p) return;
    e.preventDefault();
    if (plain(box)) {
      var a = selDrag.at.offset, b = p.offset;
      try { box.setSelectionRange(Math.min(a, b), Math.max(a, b), b < a ? 'backward' : 'forward'); } catch (x) { }
    } else window.getSelection().setBaseAndExtent(selDrag.at.node, selDrag.at.offset, p.node, p.offset);
  }, true);

  var downAt = null;
  ['mousedown', 'mouseup', 'click', 'auxclick', 'contextmenu'].forEach(function (type) {
    window.addEventListener(type, function (e) {
      if (!M.swap || e.c2kSwapped || !real(e)) return;
      if (e.button !== 0 && e.button !== 2) return;
      e.stopImmediatePropagation();
      var logical = e.button === 0 ? 2 : 0, t = e.target;
      if (type === 'mousedown') {
        /* the left button, now the right one, neither focuses nor starts a selection */
        if (e.button === 0) e.preventDefault();
        downAt = t;
        var ed = e.button === 2 ? editable(t) : null;
        if (ed) e.preventDefault();
        t.dispatchEvent(remade('mousedown', e, logical));
        if (ed) startSelect(ed, e);
      } else if (type === 'mouseup') {
        if (e.button === 2) selDrag = null;
        t.dispatchEvent(remade('mouseup', e, logical));
        if (logical === 2) t.dispatchEvent(remade('contextmenu', e, 2));
        else {
          var c = t;
          while (c && downAt && !c.contains(downAt)) c = c.parentNode;
          if (c && c.dispatchEvent) c.dispatchEvent(remade('click', e, 0));
        }
        downAt = null;
      } else e.preventDefault();
    }, true);
  });

  /* ---------- Accessibility Options ---------- */

  var ACC = settings('access', { sticky: false, filter: false, toggle: false, kbhelp: false, sentry: false, showsnd: false,
                                hc: false, blink: 5, width: 1, mkeys: false, reset: false, idle: '5', warn: true,
                                beep: true, serial: false, logon: false, newusers: false, sentryKind: 'window',
                                /* the Settings dialogs' options, at Windows 2000's defaults (js/cplfx.js) */
                                skShort: true, skLock: true, skTwo: true, skSound: true, skStatus: false,
                                fkShort: true, fkMode: 'slow', fkBounce: '0.50', fkRepeat: 'slow', fkDelay: '1.00', fkRate: '0.50',
                                fkWait: '1.00', fkBeep: true, fkStatus: false, tkShort: true, hcShort: true,
                                hcScheme: 'High Contrast Black (large)', mkShort: true, mkSpeed: 5, mkAccel: 5, mkCtrl: true, mkNum: 'on',
                                mkStatus: false, serPort: 'COM1', serBaud: '300' });
  function accessibility() {
    var A = ICON + 'access16.png';
    function feature(host, c, title, words, key, label) {
      var g = group(title, host);
      g.appendChild(text(words));
      var set = button('Settings', function () {
        CPLFX.accSettings(key);
      });
      var r = row(c.check(label, key), spacer(), set);
      g.appendChild(r);
      return g;
    }
    return sheet({ id: 'cpl-access', title: 'Accessibility Options', icon: A, w: 367, h: 443, key: 'access', pages: [
      ['Keyboard', function (p, c) {
        feature(p, c, 'StickyKeys', 'Use StickyKeys if you want to use Shift, Ctrl, or Alt key by pressing one key at a time.',
                'sticky', 'Use StickyKeys');
        feature(p, c, 'FilterKeys', 'Use FilterKeys if you want Citrouille to ignore brief or repeated keystrokes, or slow the repeat rate.',
                'filter', 'Use FilterKeys');
        feature(p, c, 'ToggleKeys', 'Use ToggleKeys if you want to hear tones when pressing Caps Lock, Num Lock, and Scroll Lock.',
                'toggle', 'Use ToggleKeys');
        spacer(p);
        p.appendChild(c.check('Show extra keyboard help in programs', 'kbhelp'));
      }],
      ['Sound', function (p, c) {
        feature(p, c, 'SoundSentry', 'Use SoundSentry if you want Citrouille to generate visual warnings when your system makes a sound.',
                'sentry', 'Use SoundSentry');
        var g = group('ShowSounds', p);
        g.appendChild(text('Use ShowSounds to tell your programs to display captions for the speech and sounds they make.'));
        g.appendChild(c.check('Use ShowSounds', 'showsnd'));
      }],
      ['Display', function (p, c) {
        feature(p, c, 'High Contrast', 'Use this option if you want Citrouille to use colours and fonts designed for easy reading.',
                'hc', 'Use High Contrast');
        var g = group('Cursor Options', p);
        g.appendChild(text('Move the sliders to change the speed that the cursor blinks (blink rate) and the width of the cursor.'));
        g.appendChild(text('Blink Rate:'));
        g.appendChild(row(text('None'), c.slider('blink', 180, 0, 10), text('Fast')));
        g.appendChild(text('Width:'));
        g.appendChild(row(text('Narrow'), c.slider('width', 180, 1, 5), text('Wide')));
      }],
      ['Mouse', function (p, c) {
        feature(p, c, 'MouseKeys', 'Use MouseKeys if you want to control the pointer with the numeric keypad on your keyboard.',
                'mkeys', 'Use MouseKeys');
      }],
      ['General', function (p, c) {
        var g1 = group('Automatic reset', p);
        g1.appendChild(row(c.check('Turn off accessibility features after idle for:', 'reset'),
                           c.combo('idle', [['5', '5 minutes'], ['10', '10 minutes'], ['15', '15 minutes'], ['20', '20 minutes'],
                                            ['25', '25 minutes'], ['30', '30 minutes']], 90)));
        var g2 = group('Notification', p);
        g2.appendChild(c.check('Give warning message when turning a feature on', 'warn'));
        g2.appendChild(c.check('Make a sound when turning a feature on or off', 'beep'));
        var g3 = group('SerialKey devices', p);
        g3.appendChild(text('SerialKey devices allow alternative access to keyboard and mouse features.'));
        g3.appendChild(row(c.check('Support SerialKey devices', 'serial'), spacer(), button('Settings', function () {
          CPLFX.accSettings('serial');
        })));
        var g4 = group('Administrative options', p);
        g4.appendChild(c.check('Apply all settings to logon desktop', 'logon'));
        g4.appendChild(c.check('Apply all settings to defaults for new users', 'newusers'));
      }]
    ], apply: function () { CPLFX.applyAccess(); } });
  }

  /* ---------- Game Controllers ---------- */

  var GAME = settings('game', { pads: [], poll: false });
  var PADS = ['2-axis, 2-button joystick', '2-axis, 4-button joystick', '2-button flight yoke', '2-button flight yoke w/throttle',
              '2-button gamepad', '3-axis, 2-button joystick', '3-axis, 4-button joystick', '4-button flight yoke',
              '4-button flight yoke w/throttle'];
  function gameControllers() {
    var G = ICON + 'joystick16.png';
    return sheet({ id: 'cpl-game', title: 'Game Controllers', icon: G, w: 366, h: 380, key: 'game', pages: [
      ['General', function (p, c, v, win) {
        p.appendChild(text('These settings help you configure the game controllers installed on your computer.'));
        var g = group('Game Controllers', p);
        g.style.flex = '1 1 auto';
        var t = table(['Controller', 'Status'], [200, 104], [], { onPick: pickRow });
        t.style.flex = '1 1 auto';
        g.appendChild(t);
        function draw() {
          t.list.redraw(v.pads.map(function (n) { return { cols: [n, 'Not connected'] }; }));
          rem.disabled = props.disabled = true;
        }
        function pickRow() { rem.disabled = props.disabled = false; }
        var add = button('Add...', function () { addPad(function (n) { v.pads.push(n); win.cp.changed(); draw(); }); });
        var rem = button('Remove', function () {
          var i = t.list.picked(); if (i < 0) return;
          dialog('Game Controllers', 'Are you sure you want to delete ' + v.pads[i] + '?', { kind: 'question', buttons: ['Yes', 'No'],
            onPick: function (a) { if (a === 'Yes') { v.pads.splice(i, 1); win.cp.changed(); draw(); } } });
        });
        var props = button('Properties', function () {
          dialog.error('Game Controllers', 'The game controller is not connected. Make sure it is plugged in to the game port, and then try again.');
        });
        p.appendChild(right(p, add, rem, props));
        draw();
        p.appendChild(right(p, button('Troubleshoot...', function () { HELP.open(); })));
      }],
      ['Advanced', function (p, c, v) {
        var g = group('Controller IDs', p);
        g.style.flex = '1 1 auto';
        var ids = [];
        for (var i = 1; i <= 16; i++) ids.push({ cols: [String(i), i === 1 && v.pads.length ? v.pads[0] : ''] });
        var t = table(['Controller ID', 'Game Controller'], [80, 230], ids);
        t.style.flex = '1 1 auto';
        g.appendChild(t);
        var ch = button('Change...', null); ch.disabled = true;
        g.appendChild(row(spacer(), ch));
        var pg = group('Port Driver', p);
        pg.appendChild(row(text('Port Driver:'), (function () { var f = ui.field('(none)'); f.readOnly = true; f.style.width = '160px'; return f; })()));
        pg.appendChild(c.check('Poll with interrupts enabled', 'poll'));
      }]
    ] });
  }
  function addPad(done) {
    var at = 0;
    small('gameadd', 'Add Game Controller', ICON + 'joystick16.png', 340, 300, function (d) {
      d.appendChild(text('Select a game controller from the list below, and then click OK. If your controller does not appear in the list, click Add Other.'));
      d.appendChild(text('Game controllers:'));
      var l = ui.listBox(PADS.map(function (n) { return { label: n }; }), { picked: 0, onPick: function (i) { at = i; } });
      l.style.flex = '1 1 auto';
      d.appendChild(l);
      var rud = el('label', 'sh-row'); var rb = el('input', null, rud); rb.type = 'checkbox';
      rud.appendChild(document.createTextNode('Rudder/Pedals'));
      d.appendChild(row(rud, spacer(), text('Port:'), (function () { var cb = ui.combo([{ value: 'g', label: 'Gameport' }], 'g'); cb.style.width = '90px'; return cb; })()));
    }, function () { done(PADS[at]); });
  }

  /* ---------- Internet Options ---------- */

  /* Citrouille Search takes its home page, history, temporary files, colours, fonts,
     accessibility, Content Advisor and several of the Advanced boxes from here. The rest,
     such as security zones and certificates, is only remembered. */
  var INET = settings('inet', { home: 'http://recherche.citrouille.com/', days: 20, level: 2, zone: 0, dial: 'never', advisor: false,
                               html: '', mail: '', news: '', call: '', cal: '', contacts: '', check: true,
                               adv: {}, cache: 'C:\\Citrouille\\Web\\Temporary Internet Files',
                               colours: null, font: '', mono: '', access: {}, blocked: [], adPass: '' });
  var ADV = [
    ['Accessibility', ['Always expand ALT text for images', 'Move system caret with focus/selection changes']],
    ['Browsing', ['Disable script debugging', 'Display a notification about every script error', 'Enable folder view for FTP sites',
                  'Enable page transitions', 'Notify when downloads complete', 'Reuse windows for launching shortcuts',
                  'Show friendly HTTP error messages', 'Show friendly URLs', 'Underline links', 'Use inline AutoComplete',
                  'Use smooth scrolling']],
    ['HTTP 1.1 settings', ['Use HTTP 1.1', 'Use HTTP 1.1 through proxy connections']],
    ['Multimedia', ['Play animations', 'Play sounds in web pages', 'Play videos in web pages', 'Show pictures', 'Smart image dithering']],
    ['Printing', ['Print background colours and images']],
    ['Search from the Address bar', ['Display results, and go to the most likely site', 'Do not search from the Address bar',
                                    'Just display the results in the main window', 'Just go to the most likely site']],
    ['Security', ['Check for publisher\'s certificate revocation', 'Do not save encrypted pages to disk',
                  'Empty Temporary Internet Files folder when browser is closed', 'Use SSL 2.0', 'Use SSL 3.0',
                  'Warn about invalid site certificates', 'Warn if changing between secure and not secure mode']]
  ];
  var ADV_ON = { 'Display a notification about every script error': false, 'Enable folder view for FTP sites': true,
                 'Disable script debugging': true, 'Use HTTP 1.1 through proxy connections': false,
                 'Print background colours and images': false, 'Do not save encrypted pages to disk': false,
                 'Empty Temporary Internet Files folder when browser is closed': false, 'Use smooth scrolling': true,
                 'Always expand ALT text for images': false, 'Move system caret with focus/selection changes': false };
  var SEARCH = ['Display results, and go to the most likely site', 'Do not search from the Address bar',
                'Just display the results in the main window', 'Just go to the most likely site'];
  function advOn(v, label) {
    if (label in v.adv) return v.adv[label];
    if (SEARCH.indexOf(label) >= 0) return label === 'Just display the results in the main window';
    return label in ADV_ON ? ADV_ON[label] : true;
  }
  var ZONES = [['Internet', 'This zone contains all Web sites you haven\'t placed in other zones'],
               ['Local intranet', 'This zone contains all Web sites that are on your organisation\'s intranet.'],
               ['Trusted sites', 'This zone contains Web sites that you trust not to damage your computer or data.'],
               ['Restricted sites', 'This zone contains Web sites that could potentially damage your computer or data.']];
  var LEVELS = [['Low', '- Minimal safeguards and warning prompts are provided\n- Most content is downloaded and run without prompts\n- All active content can run'],
                ['Medium-low', '- Same as Medium without prompts\n- Most content will be run without prompts\n- Unsigned Tarte controls will not be downloaded'],
                ['Medium', '- Safe browsing and still functional\n- Prompts before downloading potentially unsafe content\n- Unsigned Tarte controls will not be downloaded'],
                ['High', '- The safest way to browse but also the least functional\n- Less secure features are disabled']];
  function internetOptions() {
    var N = ICON + 'inetopt16.png';
    return sheet({ id: 'cpl-inet', title: 'Internet Properties', icon: N, w: 406, h: 452, key: 'inet',
      apply: function () { if (window.Browser) Browser.redraw(); }, pages: [
      ['General', function (p, c, v, sheetWin) {
        function changed() { sheetWin.cp.changed(); }
        var g = group('Home page', p);
        var home = c.field('home');
        home.classList.add('sh-grow');
        var lr = el('div', 'cp-lead', g); lr.appendChild(img(ICON + 'inetopt32.png'));
        var col = el('div', 'cp-col', lr);
        col.appendChild(text('You can change which page to use for your home page.'));
        col.appendChild(row(text('Address:'), home));
        function set(s) { home.value = s; v.home = s; p.ownerDocument && home.dispatchEvent(new Event('input')); }
        /* the page in the Citrouille Search window in front, when one is open */
        var open = WM.list.filter(function (w) { return w.browser && w.browser.info().url; });
        var front = open.sort(function (a, b) { return b.el.style.zIndex - a.el.style.zIndex; })[0];
        var cur = button('Use Current', function () {
          var u = front.browser.info().url;
          set(u === 'about:blank' ? u : 'http://' + u);
        });
        cur.disabled = !front;
        g.appendChild(right(g, cur, button('Use Default', function () { set('http://recherche.citrouille.com/'); }),
                            button('Use Blank', function () { set('about:blank'); })));
        var t = group('Temporary Internet files', p);
        t.appendChild(text('Pages you view on the Internet are stored in a special folder for quick viewing later.'));
        t.appendChild(right(t, button('Delete Files...', function () {
          dialog('Delete Files', 'Delete all files in the Temporary Internet Files folder?',
                 { kind: 'question', buttons: ['OK', 'Cancel'], onPick: function (a) { if (a === 'OK') Browser.clearCache(); } });
        }), button('Settings...', tempSettings)));
        var h = group('History', p);
        h.appendChild(text('The History folder contains links to pages you\'ve visited, for quick access to recently viewed pages.'));
        h.appendChild(row(text('Days to keep pages in history:'), c.spin('days', 0, 999, 36), spacer(),
                          button('Clear History', function () {
                            dialog('Internet Options', 'Are you sure you want to delete all items in your History folder?',
                                   { kind: 'question', buttons: ['Yes', 'No'], onPick: function (a) { if (a === 'Yes') Browser.clearHistory(); } });
                          })));
        var r = right(p, button('Colours...', function () { webColours(v, changed); }), button('Fonts...', function () { webFonts(v, changed); }),
                      button('Languages...', note('Language Preference')), button('Accessibility...', function () { webAccess(v, changed); }));
        r.querySelectorAll('button').forEach(function (b) { b.style.minWidth = '0'; });
      }],
      ['Security', function (p, c, v) {
        p.appendChild(text('Select a Web content zone to specify its security settings.'));
        var z = el('div', 'cp-zones sh-list', p);
        var desc = text(''), name = el('div', 'sh-bold');
        ZONES.forEach(function (zn, i) {
          var b = el('div', 'cp-zone', z);
          b.appendChild(img(ICON + (i === 3 ? 'msg-error32.png' : i === 2 ? 'msg-info32.png' : 'inetopt32.png'), 'pxm'));
          var s = el('span', 'pxc', b); s.textContent = zn[0];
          b.onmousedown = function () { v.zone = i; show(); };
        });
        var info = el('div', 'cp-lead', p);
        info.appendChild(img(ICON + 'inetopt32.png'));
        var col = el('div', 'cp-col', info); col.appendChild(name); col.appendChild(desc);
        var g = group('Security level for this zone', p);
        g.style.flex = '1 1 auto';
        var lv = el('div', 'cp-level', g);
        var s = ui.slider('v', 90, v.level / 3, function (f) { v.level = Math.round(f * 3); s.set(v.level / 3); lvl(); win().cp.changed(); });
        lv.appendChild(s);
        var lt = el('div', 'cp-col', lv);
        var ln = el('div', 'sh-bold', lt), ld = text('');
        lt.appendChild(ld);
        function win() { return WM.find('cpl-inet'); }
        function lvl() { ln.textContent = LEVELS[v.level][0]; ld.textContent = LEVELS[v.level][1]; }
        g.appendChild(right(g, button('Custom Level...', note('Security Settings')),
                            button('Default Level', function () { v.level = 2; s.set(2 / 3); lvl(); win().cp.changed(); })));
        function show() {
          Array.prototype.forEach.call(z.children, function (b, i) { b.classList.toggle('sel', i === v.zone); });
          name.textContent = ZONES[v.zone][0];
          desc.textContent = ZONES[v.zone][1];
        }
        show(); lvl();
      }],
      ['Content', function (p, c, v, sheetWin) {
        function changed() { sheetWin.cp.changed(); }
        var g = group('Content Advisor', p);
        lead(ICON + 'msg-info32.png', 'Ratings help you control the Internet content that can be viewed on this computer.', g);
        var enable = button(v.advisor ? 'Disable...' : 'Enable...', function () {
          askPassword(v, function () {
            v.advisor = !v.advisor;
            enable.firstChild.textContent = v.advisor ? 'Disable...' : 'Enable...';
            settingsB.disabled = !v.advisor;
            changed();
            if (v.advisor) advisorSites(v, changed);
          });
        });
        var settingsB = button('Settings...', function () { askPassword(v, function () { advisorSites(v, changed); }); });
        settingsB.disabled = !v.advisor;
        g.appendChild(right(g, enable, settingsB));
        var g2 = group('Certificates', p);
        lead(ICON + 'key16.png', 'Use certificates to positively identify yourself, certification authorities, and publishers.', g2);
        g2.appendChild(right(g2, button('Certificates...', note('Certificate Manager')), button('Publishers...', note('Authenticode(tm) Security Technology'))));
        var g3 = group('Personal information', p);
        lead(ICON + 'users16.png', 'AutoComplete stores previous entries and suggests matches for you.', g3);
        g3.appendChild(right(g3, button('AutoComplete...', function () { autoComplete(v, changed); })));
        lead(ICON + 'users16.png', 'CT Profile Assistant stores your personal information.', g3);
        g3.appendChild(right(g3, button('My Profile...', note('Properties'))));
      }],
      ['Connections', function (p, c) {
        lead(ICON + 'inetconn32.png', 'Use the Internet Connection Wizard to connect your computer to the Internet.', p)
          .appendChild(button('Setup...', function () { APPS.run('cpl-network'); }));
        var g = group('Dial-up settings', p);
        var l = ui.listBox([]); l.style.height = '64px'; l.style.flex = '1 1 auto';
        var dr = el('div', 'sh-row', g); dr.style.alignItems = 'flex-start'; dr.appendChild(l);
        var bs = el('div', 'cp-col', dr);
        bs.appendChild(button('Add...', function () { APPS.run('cpl-network'); }));
        var rm = button('Remove', null); rm.disabled = true; bs.appendChild(rm);
        var se = button('Settings', null); se.disabled = true; bs.appendChild(se);
        c.radios('dial', [['never', 'Never dial a connection'], ['nonet', 'Dial whenever a network connection is not present'],
                          ['always', 'Always dial my default connection']], { disabled: true }).forEach(function (r) { g.appendChild(r); });
        var sd = button('Set Default', null); sd.disabled = true;
        g.appendChild(row(text('Current:  None'), spacer(), sd));
        var g2 = group('Local Area Network (LAN) settings', p);
        g2.appendChild(row(spacer(), button('LAN Settings...', lanSettings)));
      }],
      ['Programs', function (p, c, v, sheetWin) {
        var g = group('Internet programs', p);
        lead(ICON + 'inetopt32.png', 'You can specify which program Citrouille automatically uses for each Internet service.', g);
        [['HTML editor:', 'html'], ['E-mail:', 'mail'], ['Newsgroups:', 'news'], ['Internet call:', 'call'],
         ['Calendar:', 'cal'], ['Contact list:', 'contacts']].forEach(function (x) {
          var r = row(text(x[0]), c.combo(x[1], [['', '']], 200)); r.firstChild.style.width = '80px';
          r.style.paddingLeft = '40px';
          g.appendChild(r);
        });
        p.appendChild(row(text('You can reset Citrouille Search defaults for home and search pages.')));
        right(p, button('Reset Web Settings...', function () {
          dialog('Reset Web Settings', 'You can reset your home and search pages to their defaults.',
                 { kind: 'question', buttons: ['Yes', 'No'], onPick: function (a) {
                   if (a === 'Yes') { v.home = 'http://recherche.citrouille.com/'; sheetWin.cp.changed(); }
                 } });
        }));
        p.appendChild(c.check('Citrouille Search should check to see whether it is the default browser', 'check'));
      }],
      ['Advanced', function (p, c, v, w) {
        p.appendChild(text('Settings:'));
        var l = el('div', 'sh-list cp-adv', p);
        function draw() {
          l.innerHTML = '';
          ADV.forEach(function (sec) {
            var h = el('div', 'cp-advh', l);
            h.appendChild(img(ICON + 'settings16.png')); h.appendChild(document.createTextNode(sec[0]));
            var radio = sec[0] === 'Search from the Address bar';
            sec[1].forEach(function (label) {
              var r = el('label', 'sh-row cp-advi', l);
              var b = el('input', null, r); b.type = radio ? 'radio' : 'checkbox';
              if (radio) b.name = 'cpsearch';
              b.checked = advOn(v, label);
              b.onchange = function () {
                if (radio) SEARCH.forEach(function (s) { v.adv[s] = s === label; });
                else v.adv[label] = b.checked;
                w.cp.changed();
              };
              r.appendChild(document.createTextNode(label));
            });
          });
        }
        draw();
        right(p, button('Restore Defaults', function () { v.adv = {}; draw(); w.cp.changed(); }));
      }]
    ] });
  }
  /* ----- Colours, Fonts, Accessibility, AutoComplete and Content Advisor ----- */
  var PLAIN = { text: '#000000', back: '#ffffff', link: '#0000ee', visited: '#800080' };
  function webColours(v, changed) {
    var o = { system: !v.colours, c: copy(v.colours || PLAIN) };
    small('inetcol', 'Colours', ICON + 'inetopt16.png', 300, 250, function (d) {
      var c = controls(o, function () { });
      d.appendChild(c.check('Use Citrouille colours', 'system'));
      [['Text:', 'text'], ['Background:', 'back'], ['Unvisited:', 'link'], ['Visited:', 'visited']].forEach(function (x) {
        var b = CPLFX.colourButton(function () { return o.c[x[1]]; }, function (col) { o.c[x[1]] = col; o.system = false; d.querySelector('input').checked = false; });
        var l = text(x[0]); l.style.width = '90px';
        d.appendChild(row(l, b));
      });
    }, function () { v.colours = o.system ? null : o.c; changed(); });
  }
  function webFonts(v, changed) {
    var names = ACCESSORIES.fonts.names(), o = { font: v.font || 'Times New Curan', mono: v.mono || 'Courier New' };
    small('inetfont', 'Fonts', ICON + 'inetopt16.png', 330, 190, function (d) {
      var c = controls(o, function () { });
      var opts = names.map(function (n) { return [n, n]; });
      [['Web page font:', 'font'], ['Plain text font:', 'mono']].forEach(function (x) {
        var l = text(x[0]); l.style.width = '100px';
        d.appendChild(row(l, c.combo(x[1], opts, 170)));
      });
    }, function () { v.font = o.font; v.mono = o.mono; changed(); });
  }
  function webAccess(v, changed) {
    var o = copy(v.access || {});
    small('inetacc', 'Accessibility', ICON + 'inetopt16.png', 344, 170, function (d) {
      var c = controls(o, function () { });
      d.appendChild(c.check('Ignore colours specified on Web pages', 'colours'));
      d.appendChild(c.check('Ignore font styles specified on Web pages', 'faces'));
      d.appendChild(c.check('Ignore font sizes specified on Web pages', 'sizes'));
    }, function () { v.access = o; changed(); });
  }
  function autoComplete(v, changed) {
    var o = { on: advOn(v, 'Use inline AutoComplete') };
    small('inetauto', 'AutoComplete Settings', ICON + 'inetopt16.png', 330, 150, function (d) {
      var c = controls(o, function () { });
      d.appendChild(c.check('Use AutoComplete for Web addresses', 'on'));
      d.appendChild(row(spacer(), button('Clear History', function () { Browser.clearHistory(); })));
    }, function () { v.adv['Use inline AutoComplete'] = o.on; changed(); });
  }
  /* the supervisor password: made the first time, asked for after that */
  function askPassword(v, then) {
    var make = !v.adPass, o = { a: '', b: '' };
    small('inetpass', 'Content Advisor', ICON + 'inetopt16.png', 340, make ? 190 : 140, function (d) {
      var c = controls(o, function () { });
      (make ? [['Create a supervisor password:', 'a'], ['Confirm password:', 'b']] : [['Supervisor password:', 'a']]).forEach(function (x) {
        d.appendChild(text(x[0]));
        var f = c.field(x[1]); f.type = 'password'; f.classList.add('sh-grow');
        d.appendChild(f);
      });
    }, function () {
      if (make && (!o.a || o.a !== o.b)) { dialog.error('Content Advisor', 'The passwords you typed do not match.'); return false; }
      if (!make && o.a !== v.adPass) { dialog.error('Content Advisor', 'The password you typed is incorrect.'); return false; }
      if (make) v.adPass = o.a;
      setTimeout(then, 0);
    });
  }
  /* the sites that are never shown */
  function advisorSites(v, changed) {
    var sites = (v.blocked || []).slice();
    small('inetsites', 'Content Advisor', ICON + 'inetopt16.png', 360, 320, function (d) {
      d.appendChild(text('Never allow people to see these Web sites:'));
      var l = ui.listBox([]);
      l.style.flex = '1 1 auto';
      function draw() { l.redraw(sites.map(function (s) { return { label: s }; })); }
      var f = ui.field(''); f.classList.add('sh-grow');
      d.appendChild(row(f, button('Never', function () {
        var host = f.value.trim().replace(/^https?:[/][/]/i, '').replace(/^www[.]/i, '').split('/')[0].toLowerCase();
        if (host && sites.indexOf(host) < 0) sites.push(host);
        f.value = ''; draw();
      })));
      d.appendChild(l);
      d.appendChild(row(spacer(), button('Remove', function () { var i = l.picked ? l.picked() : -1; if (i >= 0) sites.splice(i, 1); draw(); })));
      draw();
    }, function () { v.blocked = sites; changed(); });
  }
  function note(title) { return function () { small('note:' + title, title, ICON + 'inetopt16.png', 300, 120, function (d) {
    d.appendChild(text('These settings take effect the next time the browser starts.'));
    spacer(d);
  }); }; }
  function tempSettings() {
    small('tifset', 'Settings', ICON + 'inetopt16.png', 354, 330, function (d) {
      d.appendChild(text('Check for newer versions of stored pages:'));
      var c = controls({ when: 'auto' }, function () { });
      c.radios('when', [['visit', 'Every visit to the page'], ['start', 'Every time you start the browser'],
                        ['auto', 'Automatically'], ['never', 'Never']]).forEach(function (r) { r.style.paddingLeft = '16px'; d.appendChild(r); });
      var g = group('Temporary Internet files folder', d);
      g.appendChild(text('Current location:\n    ' + S.inet.cache + '\\'));
      g.appendChild(text('Amount of disk space to use:'));
      g.appendChild(row(ui.slider('h', 200, 0.03, function () { }), text('16 MB')));
      /* Move Folder... picks another folder for the cache, which, as in Windows, takes a log off
         to finish; View Objects... opens Downloaded Program Files */
      g.appendChild(right(g, button('Move Folder...', function () {
        browseFolder(function (p) {
          dialog('Internet Options', 'Citrouille will log you off to finish moving the Temporary Internet Files folder. Do you want to continue?',
                 { kind: 'question', buttons: ['Yes', 'No'], onPick: function (a) {
                   if (a !== 'Yes') return;
                   S.inet.cache = p + (/\\$/.test(p) ? '' : '\\') + 'Temporary Internet Files'; FS.ensureFolder(S.inet.cache); store('inet');
                   if (SHELL.logOff) SHELL.logOff();
                 } });
        });
      }), button('View Files...', function () { FS.ensureFolder(S.inet.cache); APPS.explorer(S.inet.cache); }),
                          button('View Objects...', function () {
                            FS.ensureFolder('C:\\Citrouille\\Downloaded Program Files');
                            APPS.explorer('C:\\Citrouille\\Downloaded Program Files');
                          })));
    });
  }
  function lanSettings() {
    var o = { auto: true, script: false, proxy: false };
    small('lanset', 'Local Area Network (LAN) Settings', ICON + 'inetopt16.png', 384, 329, function (d) {
      var c = controls(o, function () { });
      var g = group('Automatic configuration', d);
      g.appendChild(text('Automatic configuration may override manual settings. To ensure the use of manual settings, disable automatic configuration.'));
      g.appendChild(c.check('Automatically detect settings', 'auto'));
      g.appendChild(c.check('Use automatic configuration script', 'script'));
      var af = ui.field(''); af.disabled = true; af.classList.add('sh-grow');
      g.appendChild(row(text('Address'), af));
      var g2 = group('Proxy server', d);
      g2.appendChild(c.check('Use a proxy server', 'proxy'));
      var pa = ui.field(''), pp = ui.field(''); pa.disabled = pp.disabled = true; pp.style.width = '40px';
      var adv = button('Advanced...', null); adv.disabled = true;
      g2.appendChild(row(text('Address:'), pa, text('Port:'), pp, adv));
    });
  }

  /* ---------- Keyboard ---------- */

  var KEYS = settings('keyboard', { delay: 2, rate: 31, blink: 6 });
  function keyboard() {
    var K = ICON + 'keyboard16.png';
    return sheet({ id: 'cpl-keyboard', title: 'Keyboard Properties', icon: K, w: 404, h: 448, key: 'keyboard', pages: [
      ['Speed', function (p, c, v) {
        var g = group('Character repeat', p);
        var d = el('div', 'cp-lead', g); d.appendChild(img(ICON + 'kbdelay32.png'));
        var dc = el('div', 'cp-col', d); dc.appendChild(text('Repeat delay:'));
        dc.appendChild(row(text('Long'), c.slider('delay', 200, 0, 3), text('Short')));
        var r = el('div', 'cp-lead', g); r.appendChild(img(ICON + 'kbrate32.png'));
        var rc = el('div', 'cp-col', r); rc.appendChild(text('Repeat rate:'));
        rc.appendChild(row(text('Slow'), c.slider('rate', 200, 0, 31), text('Fast')));
        g.appendChild(text('Click here and hold down a key to test repeat rate:'));
        /* the test box repeats at the sliders' delay and rate before they are applied */
        var t = ui.field(''); t.c2kRepeat = v; g.appendChild(t);
        var b = group('Cursor blink rate', p);
        var caret = el('div', 'cp-caret');
        var cr = row(caret, text('None'), c.slider('blink', 200, 0, 10, blink), text('Fast'));
        b.appendChild(cr);
        var timer = null;
        function blink() {
          clearInterval(timer);
          caret.style.visibility = '';
          if (!v.blink) return;
          timer = setInterval(function () {
            if (!caret.isConnected) { clearInterval(timer); return; }
            caret.style.visibility = caret.style.visibility ? '' : 'hidden';
          }, 1200 - v.blink * 100);
        }
        blink();
      }],
      ['Input Locales', function (p, c, v, win) { REGIONAL.inputLocalesPage(p, win); }],
      ['Hardware', function (p) {
        hardwareTab(p, [['Standard 101/102-Key PS/2 Keyboard', 'Keyboards', 'plugged into keyboard port']]);
      }]
    ], apply: function () { CPLFX.applyCaret(); } });
  }

  /* the Hardware tab several sheets share: the devices of one kind and how each is */
  /* devices uninstalled this session, which Plug and Play finds again at the next startup */
  var gone = {};
  function hardwareTab(p, devs) {
    devs = devs.filter(function (d) { return !gone[d[0]]; });
    p.appendChild(text('Devices:'));
    var t = table(['Name', 'Type'], [230, 120], devs.map(function (d) { return { cols: [d[0], d[1]] }; }),
                  { picked: 0, onPick: function (i) { info(i); } });
    t.style.flex = '0 0 90px';
    p.appendChild(t);
    var g = group('Device Properties', p);
    var a = text(''), b = text(''), s = text('');
    g.appendChild(a); g.appendChild(b); g.appendChild(text('Device status: This device is working properly.')); g.appendChild(s);
    function info(i) {
      var d = devs[i];
      if (!d) { a.textContent = b.textContent = ''; return; }
      a.textContent = 'Manufacturer: (Standard ' + d[1].toLowerCase().replace(/s$/, '') + ' types)';
      b.textContent = 'Location: ' + d[2];
    }
    info(0);
    spacer(p);
    right(p, button('Troubleshoot...', function () { HELP.open(); }), button('Properties', function () { deviceProps(devs[Math.max(0, t.list.picked())]); }));
  }
  function deviceProps(d) {
    box('devprops:' + d[0], d[0] + ' Properties', ICON + 'hardware16.png', 404, 448, function (w, win) {
      ui.tabs(w, [{ label: 'General', build: function (p) {
        lead(ICON + 'hardware32.png', d[0], p);
        p.appendChild(text('Device type:\t' + d[1] + '\nManufacturer:\t(Standard ' + d[1].toLowerCase().replace(/s$/, '') + ' types)\nLocation:\t' + d[2]));
        var g = group('Device status', p);
        var f = el('div', 'sh-list cp-status', g);
        f.textContent = 'This device is working properly.\n\nIf you are having problems with this device, click Troubleshooter to start the troubleshooter.';
        g.appendChild(right(g, button('Troubleshooter...', function () { HELP.open(); })));
        p.appendChild(text('Device usage:'));
        var cb = ui.combo([{ value: 'u', label: 'Use this device (enable)' }], 'u'); p.appendChild(cb);
      } }, { label: 'Driver', build: function (p) {
        lead(ICON + 'hardware32.png', d[0], p);
        p.appendChild(text('Driver Provider:\t' + OS.maker + '\nDriver Date:\tNot available\nDriver Version:\t5.0\nDigital Signer:\t' + OS.maker));
        spacer(p);
        right(p, button('Driver Details...', function () { driverDetails(d); }), button('Uninstall', function () {
          small('devremove', 'Confirm Device Removal', ICON + 'hardware16.png', 340, 150, function (dd) {
            lead(ICON + 'hardware32.png', d[0], dd);
            dd.appendChild(text('Warning: You are about to uninstall this device from your system.'));
          }, function () { gone[d[0]] = true; WM.close(win); refreshDevices(); });
        }), button('Update Driver...', function () { updateDriver(d); }));
      } }]);
      var ok = button('OK', function () { WM.close(win); });
      w.appendChild(btnRow(ok, button('Cancel', function () { WM.close(win); })));
    });
  }

  /* the device lists open now, drawn again after an uninstall */
  function refreshDevices() {
    WM.list.slice().forEach(function (w) {
      if (w.pages && w.el.querySelector('.cp-table') && w.cp) { var i = w.pages.current ? w.pages.current() : -1; if (w.pages.show && i >= 0) w.pages.show(i); }
    });
  }
  /* Driver File Details: the driver files each kind of device uses */
  var DRIVER_FILES = { 'Keyboards': ['kbdclass.sys', 'i8042prt.sys'], 'Mice and other pointing devices': ['mouclass.sys', 'i8042prt.sys'],
                       'Display adapters': ['citvid.drv'], 'Sound, video and game controllers': ['citsnd.drv'] };
  function driverDetails(d) {
    var files = (DRIVER_FILES[d[1]] || []).map(function (f) { return 'C:\\Citrouille\\System\\' + f; }), at = 0;
    box('drvdetails', 'Driver File Details', ICON + 'hardware16.png', 360, 330, function (w, win) {
      lead(ICON + 'hardware32.png', d[0], w);
      w.appendChild(text('Driver files:'));
      if (!files.length) { var n = el('div', 'sh-list cp-status', w); n.textContent = 'No driver files are required or have been loaded for this device.'; }
      else { var l = ui.listBox(files.map(function (f) { return { label: f }; }), { picked: 0 }); l.style.flex = '1 1 auto'; w.appendChild(l); }
      w.appendChild(text('Provider:\t' + (files.length ? OS.maker : 'Not available') + '\nFile version:\t' + (files.length ? '5.00.2195.1' : 'Not available') +
                         '\nCopyright:\t' + (files.length ? OS.copyright : 'Not available') + '\nDigital Signer:\t' + (files.length ? OS.maker : 'Not digitally signed')));
      var ok = button('OK', function () { WM.close(win); });
      w.appendChild(btnRow(ok));
      win.defButton = ok;
    });
  }
  /* the Upgrade Device Driver Wizard, which searches where it is asked and finds no driver
     better than the one the device has */
  function updateDriver(d) {
    wizard({ id: 'upddrv', title: 'Upgrade Device Driver Wizard', icon: ICON + 'hardware16.png', big: ICON + 'hardware32.png',
      state: { how: 'search', floppy: true, cd: true, where: false, update: false }, pages: [
      { outer: true, title: 'Welcome to the Upgrade Device Driver Wizard', build: function (h) {
        h.appendChild(text('This wizard helps you upgrade a device driver for a hardware device.\n\nTo continue, click Next.'));
      } },
      { title: 'Install Hardware Device Drivers', sub: 'A device driver is a software program that enables a hardware device to work with an operating system.', build: function (h, st) {
        h.appendChild(text('This wizard upgrades drivers for the following hardware device:'));
        h.appendChild(text(d[0]));
        h.appendChild(text('Upgrading to a newer version of a device driver may add functionality to or improve the performance of this device.'));
        h.appendChild(text('What do you want the wizard to do?'));
        controls(st, function () { }).radios('how', [['search', 'Search for a suitable driver for my device (recommended)'],
          ['list', 'Display a list of the known drivers for this device so that I can choose a specific driver']]).forEach(function (r) { h.appendChild(r); });
      } },
      { title: 'Locate Driver Files', sub: 'Where do you want Citrouille to search for driver files?', build: function (h, st) {
        h.appendChild(text('Search for driver files for the following hardware device:'));
        h.appendChild(text(d[0]));
        h.appendChild(text('The wizard searches for suitable drivers in its driver database on your computer and in any of the following optional search locations that you specify.'));
        h.appendChild(text('Optional search locations:'));
        var c = controls(st, function () { });
        [['floppy', 'Floppy disk drives'], ['cd', 'CD-ROM drives'], ['where', 'Specify a location'], ['update', 'Tarte Actualisation']].forEach(function (x) {
          h.appendChild(c.check(x[1], x[0]));
        });
      } },
      { outer: true, last: true, title: 'Completing the Upgrade Device Driver Wizard', build: function (h) {
        h.appendChild(text(d[0]));
        h.appendChild(text('The wizard could not find a better match for your hardware than the driver you currently have installed.\n\nTo close this wizard, click Finish.'));
      } }
    ] });
  }

  /* ---------- Mouse ---------- */

  /* the machine's own pointers, each where Windows lists its kind */
  var POINTERS = [['Normal Select', 'arrow'], ['Help Select', 'help'], ['Working In Background', 'working'], ['Busy', 'wait'],
                  ['Precision Select', 'cross'], ['Text Select', 'text'], ['Handwriting', 'pen'], ['Unavailable', 'no'],
                  ['Vertical Resize', 'size-ns'], ['Horizontal Resize', 'size-ew'], ['Diagonal Resize 1', 'size-nwse'],
                  ['Diagonal Resize 2', 'size-nesw'], ['Move', 'move'], ['Alternate Select', 'up'], ['Link Select', 'hand']];
  function mouse() {
    var I = ICON + 'mouse16.png';
    var fo = SHELL.folderOpts;
    var v0 = S.mouse;
    v0.single = !!fo.singleClick;
    return sheet({ id: 'cpl-mouse', title: 'Mouse Properties', icon: I, w: 404, h: 448, key: 'mouse', pages: [
      ['Buttons', function (p, c, v) {
        var g = group('Button configuration', p);
        var rs = c.radios('swap', [[false, 'Right-handed'], [true, 'Left-handed']], { on: draw });
        g.appendChild(row(rs[0], rs[1]));
        var fig = el('div', 'cp-mousefig', g);
        var l = text(''), r = text('');
        fig.appendChild(l); fig.appendChild(img(ICON + 'mouse32.png', 'pxm')); fig.appendChild(r);
        r.style.textAlign = 'left';
        function draw() {
          var a = 'Left Button:\n - Normal Select\n - Normal Drag', b = 'Right Button:\n - Context Menu\n - Special Drag';
          l.textContent = v.swap ? a.replace('Left', 'Right').replace('Normal Select\n - Normal Drag', 'Context Menu\n - Special Drag') : a;
          r.textContent = v.swap ? b.replace('Right', 'Left').replace('Context Menu\n - Special Drag', 'Normal Select\n - Normal Drag') : b;
        }
        draw();
        var f = group('Files and Folders', p);
        var fl = el('div', 'cp-lead', f); fl.appendChild(img(ICON + 'folderopt32.png'));
        var fc = el('div', 'cp-col', fl);
        c.radios('single', [[true, 'Single-click to open an item (point to select)'],
                            [false, 'Double-click to open an item (single-click to select)']]).forEach(function (x) { fc.appendChild(x); });
        var d = group('Double-click speed', p);
        var dr = el('div', 'sh-row', d);
        var dl = el('div', 'cp-col', dr); dl.style.flex = '1 1 auto';
        dl.appendChild(row(text('Slow'), c.slider('dbl', 150, 900, 200), text('Fast')));
        var ta = el('div', 'cp-test', dr);
        el('div', 'cp-testcap', ta).textContent = 'Test area:';
        var toy = el('div', 'cp-toy', ta);
        var pic = img(ICON + 'folder32.png', 'pxm'); toy.appendChild(pic);
        var last = 0, open = false;
        toy.onclick = function (e) {
          var t = e.timeStamp;
          if (t - last <= v.dbl) { open = !open; pic.src = ICON + (open ? 'folder-open32.png' : 'folder32.png'); last = 0; }
          else last = t;
        };
      }],
      ['Pointers', function (p, c, v, win) {
        var g = group('Scheme', p);
        var sr = el('div', 'sh-row', g);
        var SYSTEM = [['none', '(None)'], ['black', 'Tarte Black (system scheme)'], ['inverted', 'Tarte Inverted (system scheme)'],
                      ['xlarge', 'Tarte Standard (extra large) (system scheme)'], ['large', 'Tarte Standard (large) (system scheme)'],
                      ['standard', 'Tarte Standard (system scheme)']];
        /* the system's schemes and those the owner saved, which Delete can remove */
        function schemeCombo() {
          var own = Object.keys(v.userSchemes || {}).sort().map(function (n) { return ['u:' + n, n]; });
          return c.combo('scheme', [SYSTEM[0]].concat(own, SYSTEM.slice(1)), 200, function () { list(); pi.src = dir() + 'arrow.png'; del.disabled = !/^u:/.test(v.scheme); });
        }
        var sc = schemeCombo();
        /* the pointers of the scheme being chosen, with their shadow if it is ticked */
        function dir() { return CPLFX.cursorDir(v.scheme, v.shadow); }
        sr.appendChild(sc);
        var prev = el('div', 'cp-curprev', sr); var pi = img(dir() + 'arrow.png'); prev.appendChild(pi);
        function redo() { var n = schemeCombo(); sr.replaceChild(n, sc); sc = n; del.disabled = !/^u:/.test(v.scheme); list(); pi.src = dir() + 'arrow.png'; }
        var del = button('Delete', function () {
          if (!/^u:/.test(v.scheme)) return;
          var n = v.scheme.slice(2);
          dialog('Confirm Cursor Scheme Removal', 'Are you sure you want to remove the cursor scheme \'' + n + '\'?', { kind: 'question', buttons: ['Yes', 'No'],
            onPick: function (a) { if (a !== 'Yes') return; delete v.userSchemes[n]; v.scheme = 'standard'; redo(); win.cp.changed(); } });
        });
        del.disabled = !/^u:/.test(v.scheme);
        g.appendChild(row(button('Save As...', function () {
          saveScheme('Save this cursor scheme as:', /^u:/.test(v.scheme) ? v.scheme.slice(2) : '', function (n) {
            v.userSchemes = v.userSchemes || {};
            v.userSchemes[n] = CPLFX.cursorBase(v.scheme);
            v.scheme = 'u:' + n; redo(); win.cp.changed();
          });
        }), del));
        p.appendChild(text('Customise:'));
        var l = el('div', 'sh-list cp-curs', p);
        function list() {
          l.innerHTML = '';
          POINTERS.forEach(function (pt, i) {
            var r = el('div', 'sh-opt' + (i === 0 ? ' sel' : ''), l);
            el('span', 'sh-grow', r).textContent = pt[0];
            var cell = el('div', 'cp-curcell', r);
            if (pt[1] && v.scheme !== 'none') cell.appendChild(img(dir() + pt[1] + '.png'));
            r.onmousedown = function () {
              l.querySelectorAll('.sh-opt').forEach(function (x) { x.classList.remove('sel'); });
              r.classList.add('sel');
              pi.src = pt[1] ? dir() + pt[1] + '.png' : '';
              pi.style.visibility = pt[1] && v.scheme !== 'none' ? '' : 'hidden';
            };
          });
        }
        list();
        /* Use Default puts back the scheme's own picture for a pointer that has another;
           the machine has no other pointer files, so it stays greyed, as Windows had it */
        var useDef = button('Use Default', null); useDef.disabled = true;
        p.appendChild(row(c.check('Enable pointer shadow', 'shadow', { on: function () { list(); pi.src = dir() + 'arrow.png'; } }), spacer(), useDef, button('Browse...', function () {
          APPS.fileDialog({ mode: 'open', path: 'C:\\Citrouille', exts: ['cur', 'ani'], kind: 'Cursors' });
        })));
      }],
      ['Motion', function (p, c) {
        var g = group('Speed', p);
        var a = el('div', 'cp-lead', g); a.appendChild(img(ICON + 'mousespeed32.png'));
        var ac = el('div', 'cp-col', a); ac.appendChild(text('Adjust how fast your pointer moves'));
        ac.appendChild(row(text('Slow'), c.slider('speed', 200, 1, 20), text('Fast')));
        var g2 = group('Acceleration', p);
        var b = el('div', 'cp-lead', g2); b.appendChild(img(ICON + 'mousespeed32.png'));
        var bc = el('div', 'cp-col', b); bc.appendChild(text('Adjust how much your pointer accelerates as you move it faster'));
        var rs = c.radios('accel', [['none', 'None'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]);
        bc.appendChild(row(rs[0], rs[1], rs[2], rs[3]));
        var g3 = group('Snap to default', p);
        var s = el('div', 'cp-lead', g3); s.appendChild(img(ICON + 'mousesnap32.png'));
        s.appendChild(c.check('Move pointer to the default button in dialog boxes', 'snap'));
      }],
      ['Hardware', function (p) {
        hardwareTab(p, [['PS/2 Compatible Mouse', 'Mice and other pointing devices', 'plugged into PS/2 mouse port']]);
      }]
    ], apply: function (v) {
      M.swap = v.swap; M.dbl = v.dbl;
      CPLFX.applyPointer();
      if (!!fo.singleClick !== !!v.single) { fo.singleClick = !!v.single; SHELL.applyFolderLook(); }
    } });
  }

  /* ---------- Phone and Modem Options ---------- */

  /* every country and dependency, with its calling code where the wiki gives one (js/countries.js) */
  var COUNTRIES = window.CPANEL_COUNTRIES || [['Kanland', '19']];
  var PHONE = settings('phone', { asked: false, country: 'Kanland', area: '', carrier: '', outside: '', tone: true, locs: [], cur: 0,
                                 providers: ['CT H.323 Telephony Service Provider', 'NDIS Proxy TAPI Service Provider', 'NDISWAN TAPI Service Provider',
                                             'TAPI Kernel-Mode Service Provider', 'Unimodem 5 Service Provider'] });
  /* the providers Add... can put back, those Windows 2000 came with */
  var PROVIDERS = ['CT H.323 Telephony Service Provider', 'NDIS Proxy TAPI Service Provider', 'NDISWAN TAPI Service Provider',
                   'TAPI Kernel-Mode Service Provider', 'Unimodem 5 Service Provider'];
  /* the locations dialed from, each with its own country, codes and dialing */
  function newLoc(name, from) {
    return { name: name, country: from.country || 'Kanland', area: from.area || '', carrier: from.carrier || '', outside: from.outside || '',
             tone: from.tone !== false };
  }
  if (PHONE.asked && !PHONE.locs.length) PHONE.locs = [newLoc('My Location', PHONE)];
  function phoneModem() {
    if (!S.phone.asked) { locationInfo(); return null; }
    var P = ICON + 'telephony16.png';
    return sheet({ id: 'cpl-phone', title: 'Phone And Modem Options', icon: P, w: 404, h: 448, key: 'phone', pages: [
      ['Dialling Rules', function (p, c, v, win) {
        p.appendChild(text('The list below shows the locations you have specified. Select the location from which you are dialling.'));
        p.appendChild(text('Locations:'));
        var t = table(['Location', 'Area Code'], [240, 110], [], { onPick: function (i) { v.cur = i; win.cp.changed(); here(); } });
        t.style.flex = '1 1 auto';
        p.appendChild(t);
        /* the list and the line under it are drawn again after every New, Edit and Delete */
        function draw() {
          v.cur = Math.max(0, Math.min(v.cur, v.locs.length - 1));
          t.list.redraw(v.locs.map(function (l) { return { cols: [l.name, l.area] }; }), true);
          t.list.pick(v.cur);
          del.disabled = v.locs.length < 2;
          here();
        }
        function here() { info.textContent = 'Location from which you are dialling: ' + (v.locs[v.cur] ? v.locs[v.cur].name : ''); }
        var del = button('Delete', function () {
          var l = v.locs[v.cur]; if (!l || v.locs.length < 2) return;
          dialog('Phone and Modem Options', 'Are you sure you want to delete the location "' + l.name + '"?', { kind: 'question', buttons: ['Yes', 'No'],
            onPick: function (a) { if (a !== 'Yes') return; v.locs.splice(v.cur, 1); v.cur = 0; win.cp.changed(); draw(); } });
        });
        right(p, button('New...', function () {
          editLocation(null, v, function (l) { v.locs.push(l); v.cur = v.locs.length - 1; win.cp.changed(); draw(); });
        }), button('Edit...', function () {
          editLocation(v.locs[v.cur], v, function (l) { v.locs[v.cur] = l; win.cp.changed(); draw(); });
        }), del);
        var info = text(''); p.appendChild(info);
        win.cp.drawLocations = draw;
        draw();
      }],
      ['Modems', function (p) {
        p.appendChild(text('The following modems are installed:'));
        var t = table(['Modem', 'Attached To'], [240, 110], []);
        t.style.flex = '1 1 auto';
        p.appendChild(t);
        var rm = button('Remove', null), pr = button('Properties', null); rm.disabled = pr.disabled = true;
        right(p, button('Add...', function () {
          dialog('Install New Modem', 'Citrouille did not find a modem attached to this computer.', { icon: P });
        }), rm, pr);
      }],
      ['Advanced', function (p, c, v, win) {
        p.appendChild(text('The following telephony providers are installed on this computer:'));
        p.appendChild(text('Providers:'));
        var l = ui.listBox([], { picked: 0 });
        l.style.flex = '1 1 auto';
        p.appendChild(l);
        function draw() { l.redraw(v.providers.map(function (s) { return { label: s }; })); if (v.providers.length) l.pick(0); }
        draw();
        right(p, button('Add...', function () {
          var can = PROVIDERS.filter(function (x) { return v.providers.indexOf(x) < 0; }), at = 0;
          if (!can.length) { dialog.quiet('Add Provider', 'All the telephony providers are already installed.'); return; }
          small('addprov', 'Add Provider', ICON + 'telephony16.png', 340, 240, function (d) {
            d.appendChild(text('Select the telephony provider you want to install from the list below, and then click Add.'));
            var ll = ui.listBox(can.map(function (x) { return { label: x }; }), { picked: 0, onPick: function (i) { at = i; } }); ll.style.flex = '1 1 auto'; d.appendChild(ll);
          }, function () { v.providers.push(can[at]); draw(); win.cp.changed(); });
        }), button('Remove', function () {
          var i = l.picked(); if (i < 0) return;
          dialog('Phone and Modem Options', 'Are you sure you want to remove this telephony provider?', { kind: 'question', buttons: ['Yes', 'No'],
            onPick: function (a) { if (a === 'Yes') { v.providers.splice(i, 1); draw(); win.cp.changed(); } } });
        }), button('Configure...', function () {
          if (l.picked() < 0) return;
          dialog.error('Phone and Modem Options', 'The selected telephony provider has no settings that can be configured.');
        }));
      }]
    ] });
  }
  function locationFields(d, v, c) {
    d.appendChild(text('What country/region are you in now?'));
    d.appendChild(c.combo('country', COUNTRIES.map(function (x) { return [x[0], x[0] + (x[1] ? ' (' + x[1] + ')' : '')]; })));
    d.appendChild(text('What area code (or city code) are you in now?'));
    var a = c.field('area', 80); d.appendChild(a);
    d.appendChild(text('If you need to specify a carrier code, what is it?'));
    d.appendChild(c.field('carrier', 80));
    d.appendChild(text('If you dial a number to access an outside line, what is it?'));
    d.appendChild(c.field('outside', 80));
    d.appendChild(text('The phone system at this location uses:'));
    var rs = c.radios('tone', [[true, 'Tone dialling'], [false, 'Pulse dialling']]);
    d.appendChild(row(rs[0], rs[1]));
  }
  function locationInfo() {
    var v = copy(S.phone);
    small('locinfo', 'Location Information', ICON + 'telephony16.png', 404, 360, function (d) {
      lead(ICON + 'telephony32.png', 'Before you can make any phone or modem connections, Citrouille needs the following information about your current location.', d);
      locationFields(d, v, controls(v, function () { }));
    }, function () {
      v.asked = true;
      v.locs = [newLoc('My Location', v)]; v.cur = 0;
      S.phone = v; store('phone');
      setTimeout(phoneModem, 0);
    });
  }
  /* New Area Code Rule and Edit Area Code Rule, the rule kept with the location */
  function areaRule(r, done) {
    var o = r ? copy(r) : { area: '', all: true, prefixes: '', dial: false, dialNum: '', include: false };
    small('arearule', r ? 'Edit Area Code Rule' : 'New Area Code Rule', ICON + 'telephony16.png', 380, 360, function (d) {
      var c = controls(o, function () { });
      d.appendChild(text('This area code rule will only apply to calls made to the area code and prefix combination you specify below.'));
      d.appendChild(row(text('Area code:'), c.field('area', 60)));
      var g = group('Prefixes', d);
      g.appendChild(text('Specify the prefixes to be used for this area code rule.'));
      c.radios('all', [[true, 'Include all the prefixes within this area code'], [false, 'Include only the prefixes in the list below:']]).forEach(function (x) { g.appendChild(x); });
      var pf = c.field('prefixes'); pf.classList.add('sh-grow'); g.appendChild(row(text('Prefixes:'), pf));
      var g2 = group('Rules', d);
      g2.appendChild(text('When dialling phone numbers that contain the prefixes above:'));
      g2.appendChild(row(c.check('Dial:', 'dial'), c.field('dialNum', 80)));
      g2.appendChild(c.check('Include the area code', 'include'));
    }, function () {
      if (!/^\d+$/.test(String(o.area))) { dialog.error('Phone and Modem Options', 'Type an area code.'); return false; }
      done(o);
    });
  }
  function editLocation(loc, v, done) {
    var o = loc ? copy(loc) : newLoc('New Location', v.locs[v.cur] || S.phone);
    small('editloc', loc ? 'Edit Location' : 'New Location', ICON + 'telephony16.png', 404, 400, function (d) {
      var c = controls(o, function () { });
      ui.tabs(d, [{ label: 'General', build: function (p) {
        var nf = c.field('name'); nf.classList.add('sh-grow');
        p.appendChild(row(text('Location name:'), nf));
        locationFields(p, o, c);
      } }, { label: 'Area Code Rules', build: function (p) {
        p.appendChild(text('This location has the area code rules shown below.'));
        o.rules = o.rules || [];
        var t = table(['Area Code', 'Prefixes'], [120, 200], [], { onPick: function () { ed.disabled = dl.disabled = false; } }); t.style.flex = '1 1 auto'; p.appendChild(t);
        function draw() {
          t.list.redraw(o.rules.map(function (r) { return { cols: [r.area, r.all ? 'All' : r.prefixes] }; }));
          ed.disabled = dl.disabled = true;
        }
        var ed = button('Edit...', function () { var i = t.list.picked(); if (i >= 0) areaRule(o.rules[i], function (r) { o.rules[i] = r; draw(); }); });
        var dl = button('Delete', function () { var i = t.list.picked(); if (i >= 0) { o.rules.splice(i, 1); draw(); } });
        right(p, button('New...', function () { areaRule(null, function (r) { o.rules.push(r); draw(); }); }), ed, dl);
        draw();
      } }, { label: 'Calling Card', build: function (p) {
        p.appendChild(text('Select the calling card you will use, or click New to add a different card.'));
        var l = ui.listBox([{ label: 'None (Direct Dial)' }], { picked: 0 }); l.style.flex = '1 1 auto'; p.appendChild(l);
      } }]);
    }, function () {
      o.name = String(o.name || '').trim();
      if (!o.name) { dialog.error('Phone and Modem Options', 'You must type a name for this location.'); return false; }
      done(o);
    });
  }

  /* ---------- Power Options ---------- */

  /* each scheme's monitor, hard disk and system standby times on mains power, in minutes */
  var SCHEMES = [['home', 'Home/Office Desk', 20, 0, 0], ['portable', 'Portable/Laptop', 15, 30, 20], ['present', 'Presentation', 0, 0, 0],
                 ['always', 'Always On', 20, 0, 0], ['minimal', 'Minimal Power Management', 15, 0, 0], ['max', 'Max Battery', 15, 30, 20]];
  var AFTER = [[1, 'After 1 min'], [2, 'After 2 mins'], [3, 'After 3 mins'], [5, 'After 5 mins'], [10, 'After 10 mins'],
               [15, 'After 15 mins'], [20, 'After 20 mins'], [25, 'After 25 mins'], [30, 'After 30 mins'], [45, 'After 45 mins'],
               [60, 'After 1 hour'], [120, 'After 2 hours'], [180, 'After 3 hours'], [240, 'After 4 hours'], [300, 'After 5 hours'],
               [0, 'Never']];
  var POWER = settings('power', { scheme: 'home', monitor: 20, disks: 0, standby: 0, icon: false, password: false, hibernate: false, apm: false,
                                 userSchemes: [] });
  /* the system's schemes and those the owner saved */
  function powerSchemes() { return SCHEMES.concat((S.power.userSchemes || []).map(function (u) { return u.slice(); })); }
  function powerOptions() {
    var P = ICON + 'power16.png';
    return sheet({ id: 'cpl-power', title: 'Power Options Properties', icon: P, w: 404, h: 448, key: 'power', pages: [
      ['Power Schemes', function (p, c, v, win) {
        function changed() { win.cp.changed(); }
        lead(ICON + 'power32.png', 'Select the power scheme with the most appropriate settings for this computer. Note that changing the settings below will modify the selected scheme.', p);
        var g = group('Power schemes', p);
        var mon, dsk, sby, leg;
        function all() { return SCHEMES.concat(v.userSchemes || []); }
        function schemeCombo() {
          return c.combo('scheme', all().map(function (s) { return [s[0], s[1]]; }), 0, function (x) {
            var s = all().filter(function (y) { return y[0] === x; })[0];
            v.monitor = s[2]; v.disks = s[3]; v.standby = s[4]; mon.set(v.monitor); dsk.set(v.disks); sby.set(v.standby); name();
            del.disabled = !/^u/.test(v.scheme);
          });
        }
        var sc = schemeCombo();
        g.appendChild(sc);
        function redo() { var n = schemeCombo(); g.replaceChild(n, sc); sc = n; name(); del.disabled = !/^u/.test(v.scheme); }
        var del = button('Delete', function () {
          var s = all().filter(function (y) { return y[0] === v.scheme; })[0];
          if (!s || !/^u/.test(s[0])) return;
          dialog('Delete Scheme', 'Are you sure you want to delete the power scheme: "' + s[1] + '"?', { kind: 'question', buttons: ['Yes', 'No'],
            onPick: function (a) {
              if (a !== 'Yes') return;
              v.userSchemes = v.userSchemes.filter(function (y) { return y[0] !== s[0]; });
              v.scheme = 'home'; v.monitor = 20; v.disks = 0; v.standby = 0; mon.set(20); dsk.set(0); sby.set(0);
              redo(); changed();
            } });
        });
        del.disabled = !/^u/.test(v.scheme);
        g.appendChild(right(g, button('Save As...', function () {
          var s = all().filter(function (y) { return y[0] === v.scheme; })[0];
          saveScheme('Save this power scheme as:', s ? s[1] : '', function (n) {
            v.userSchemes = (v.userSchemes || []).filter(function (y) { return y[1] !== n; });
            var id = 'u' + Date.now();
            v.userSchemes.push([id, n, v.monitor, v.disks, v.standby]);
            v.scheme = id; redo(); changed();
          });
        }), del));
        var g2 = group('', p);
        leg = g2.querySelector('legend');
        function name() { var s = all().filter(function (y) { return y[0] === v.scheme; })[0] || SCHEMES[0]; leg.textContent = 'Settings for ' + s[1] + ' power scheme'; }
        name();
        mon = c.combo('monitor', AFTER, 140); dsk = c.combo('disks', AFTER, 140); sby = c.combo('standby', AFTER, 140);
        var r1 = row(text('Turn off monitor:'), spacer(), mon), r2 = row(text('Turn off hard disks:'), spacer(), dsk);
        g2.appendChild(r1); g2.appendChild(r2); g2.appendChild(row(text('System standby:'), spacer(), sby));
      }],
      ['Advanced', function (p, c) {
        lead(ICON + 'power32.png', 'Select the power-saving settings you want to use.', p);
        var g = group('Options', p);
        g.appendChild(c.check('Always show icon on the taskbar', 'icon'));
        g.appendChild(c.check('Prompt for password when computer goes off standby', 'password'));
      }],
      ['Hibernate', function (p, c) {
        lead(ICON + 'power32.png', 'When your computer hibernates, it stores whatever it has in memory on your hard disk and then shuts down. When your computer comes out of hibernation, it returns to its previous state.', p);
        var g = group('Hibernate', p);
        g.appendChild(c.check('Enable hibernate support', 'hibernate'));
        var g2 = group('Disk space for hibernation', p);
        g2.appendChild(text('Free disk space:\t\t' + CPANEL.freeMB() + ' MB\nDisk space required to hibernate:\t' + Math.ceil(RAM_K / 1024) + ' MB'));
      }],
      ['APM', function (p, c) {
        lead(ICON + 'power32.png', 'Advanced Power Management (APM) support is available on your computer. APM reduces the power consumption of your computer.', p);
        var g = group('Advanced Power Management', p);
        g.appendChild(c.check('Enable Advanced Power Management support', 'apm'));
      }],
      ['UPS', function (p) {
        var g = group('Status', p);
        var r = el('div', 'cp-lead', g); r.appendChild(img(ICON + 'power32.png'));
        r.appendChild(text('Current power source:\nEstimated UPS runtime:\nEstimated UPS capacity:\nBattery condition:'));
        var g2 = group('Details', p);
        g2.appendChild(text('Manufacturer:\t(None)\nModel:\t\t(None)'));
        var cfg = button('Configure...', null); cfg.disabled = true;
        g2.appendChild(row(button('About...', function () { dialog.quiet('About UPS', 'Uninterruptible Power Supply\n' + OS.name + '\n' + OS.copyright); }),
                           spacer(), cfg, button('Select...', function () {
                             dialog('UPS Selection', 'There is no uninterruptible power supply connected to a serial port of this computer.', { icon: ICON + 'power16.png' });
                           })));
        var g3 = group('Service status', p);
        g3.appendChild(text('The UPS service is not running.'));
      }]
    ], apply: function () { CPLFX.applyPower(); } });
  }

  /* ---------- Scanners and Cameras ---------- */

  var SCAN = settings('scan', { devs: [] });
  function scanners() {
    var I = ICON + 'scanner16.png';
    return sheet({ id: 'cpl-scan', title: 'Scanners and Cameras Properties', icon: I, w: 365, h: 422, key: 'scan', pages: [
      ['Devices', function (p, c, v, win) {
        p.appendChild(text('The following scanners or cameras are installed:'));
        var l = el('div', 'sh-list cp-icons', p);
        function draw() {
          l.innerHTML = '';
          v.devs.forEach(function (n, i) {
            var b = el('div', 'cp-icon', l);
            b.appendChild(img(ICON + 'scanner32.png', 'pxm'));
            el('span', 'pxc', b).textContent = n;
            b.onmousedown = function () { l.querySelectorAll('.cp-icon').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); pick = i; rm.disabled = pr.disabled = false; };
          });
          pick = -1; rm.disabled = pr.disabled = true;
        }
        var pick = -1;
        var add = button('Add', function () {
          scannerWizard(function (n) { v.devs.push(n); win.cp.changed(); draw(); });
        });
        var rm = button('Remove', function () { if (pick >= 0) { v.devs.splice(pick, 1); win.cp.changed(); draw(); } });
        var tr = button('Troubleshoot...', function () { HELP.open(); });
        var pr = button('Properties', function () {
          dialog.error('Scanners and Cameras', 'The device is not connected. Make sure it is plugged in and turned on, and then try again.');
        });
        right(p, add, rm, tr, pr);
        draw();
      }]
    ] });
  }
  function scannerWizard(done) {
    wizard({ id: 'scanwiz', title: 'Scanner and Camera Installation Wizard', icon: ICON + 'scanner16.png', big: ICON + 'scanner32.png',
      state: { model: 0, port: 'auto' }, pages: [
      { outer: true, title: 'Welcome to the Scanner and Camera Installation Wizard', build: function (h) {
        h.appendChild(text('This wizard helps you install a scanner, digital camera, or other image device.\n\nTo continue, click Next.'));
      } },
      { title: 'Scanner and Camera Installation Wizard', sub: 'Select the manufacturer and model of your device.', build: function (h, st) {
        var r = el('div', 'cp-two', h);
        var a = el('div', 'cp-col', r), b = el('div', 'cp-col', r);
        a.appendChild(text('Manufacturer:')); var m = ui.listBox([{ label: 'Generic' }], { picked: 0 }); a.appendChild(m);
        b.appendChild(text('Model:'));
        var md = ui.listBox([{ label: 'Generic Scanner' }, { label: 'Generic Digital Camera' }], { picked: st.model, onPick: function (i) { st.model = i; } });
        b.appendChild(md);
        right(h, button('Have Disk...', function () { haveDisk(false); }));
      } },
      { title: 'Scanner and Camera Installation Wizard', sub: 'Select the port your device is attached to.', build: function (h, st) {
        h.appendChild(text('Available ports:'));
        var l = ui.listBox([{ label: 'Automatic port select' }, { label: 'Communications Port (COM1)' },
                            { label: 'Communications Port (COM2)' }, { label: 'Printer Port (LPT1)' }], { picked: 0 });
        l.style.flex = '1 1 auto'; h.appendChild(l);
      } },
      { title: 'Scanner and Camera Installation Wizard', sub: 'Type a name for this device.', build: function (h, st) {
        st.name = st.name || (st.model ? 'Generic Digital Camera' : 'Generic Scanner');
        var f = ui.field(st.name); f.addEventListener('input', function () { st.name = f.value; });
        h.appendChild(text('Name:')); h.appendChild(f);
      } },
      { outer: true, title: 'Completing the Scanner and Camera Installation Wizard', build: function (h) {
        h.appendChild(text('You have successfully completed the Scanner and Camera Installation Wizard.\n\nTo close this wizard, click Finish.'));
      } }
    ], finish: function (st) { done(st.name || 'Generic Scanner'); } });
  }

  /* ---------- System ---------- */

  var SYS = settings('system', { name: 'ASHBROW-7Q4K2M', workgroup: 'WORKGROUP', perf: 'apps', listOs: true, osWait: 30,
                                logEvent: true, alert: true, reboot: true, dump: 'small', sign: 'warn',
                                /* Environment Variables' user and system variables, the hardware profiles
                                   and the primary DNS suffix (More...) */
                                env: { user: [['TEMP', 'C:\\Citrouille\\Temp']],
                                       sys: [['COMSPEC', 'C:\\Citrouille\\System\\cmd.exe'], ['PATH', 'C:\\Citrouille;C:\\Citrouille\\System'],
                                             ['PROMPT', '$P$G'], ['TARTE', 'C:\\Citrouille']] },
                                hwp: { list: [{ name: 'Profile 1', portable: false, dock: 'unknown', include: true }], wait: 'wait', secs: 30 },
                                dnsSuffix: '', dnsChange: true });
  /* the variables a new Command Prompt starts with: the system's, then the user's over them,
     a user PATH added to the system one, as Windows put them together */
  function envVarsNow() {
    var e = {}, env = S.system.env;
    env.sys.forEach(function (x) { e[x[0].toUpperCase()] = x[1]; });
    env.user.forEach(function (x) {
      var k = x[0].toUpperCase();
      e[k] = k === 'PATH' && e.PATH ? e.PATH + ';' + x[1] : x[1];
    });
    return e;
  }
  function systemProperties(start) {
    return sheet({ id: 'sysdm', title: 'System Properties', icon: ICON + 'system16.png', w: 410, h: 461, key: 'system',
      start: start, app: 'cpl-system', pages: [
      ['General', function (p) {
        var r = el('div', 'cp-sys', p);
        var mon = el('div', 'dp-monitor cp-sysmon', r);
        var scr = el('div', 'dp-screen', mon); scr.appendChild(img(ICON + 'tarte32.png', 'pxm'));
        r.appendChild(text('System:\n        ' + OS.name + '\n\nRegistered to:\n        ' + OWNER + '\n\n        ' + PRODUCT_ID +
                           '\n\nComputer:\n        x86 Family 6 Model 8 Stepping 3\n        AT/AT COMPATIBLE\n        ' +
                           String(RAM_K).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' KB RAM'));
      }],
      ['Network Identification', function (p, c, v) {
        lead(ICON + 'system32.png', 'Citrouille uses the following information to identify your computer on the network.', p);
        var t = text('');
        p.appendChild(t);
        function show() { t.textContent = 'Full computer name:\t' + v.name.toLowerCase() + '.\n\nWorkgroup:\t\t' + v.workgroup; }
        show();
        spacer(p);
        p.appendChild(row(text('To use the Network Identification Wizard to join a domain and create a local user, click Network ID.'), button('Network ID', netIdWizard)));
        p.appendChild(row(text('To rename this computer or join a domain, click Properties.'), button('Properties', function () { identChanges(v, show); })));
      }],
      ['Hardware', function (p) {
        var g = group('Hardware Wizard', p);
        lead(ICON + 'hardware32.png', 'The Hardware wizard helps you install hardware.', g);
        g.appendChild(right(g, button('Hardware Wizard...', function () { APPS.run('cpl-hardware'); })));
        var g2 = group('Device Manager', p);
        lead(ICON + 'system32.png', 'The Device Manager lists all the hardware devices installed on your computer. Use the Device Manager to change the properties of any device.', g2);
        g2.appendChild(right(g2, button('Driver Signing...', driverSigning), button('Device Manager...', function () { CPANEL.deviceManager(); })));
        var g3 = group('Hardware Profiles', p);
        lead(ICON + 'hardware32.png', 'Hardware profiles provide a way for you to set up and store different hardware configurations.', g3);
        g3.appendChild(right(g3, button('Hardware Profiles...', hwProfiles)));
      }],
      ['User Profiles', function (p) {
        lead(ICON + 'users32.png', 'User profiles contain desktop settings and other information related to your logon. A different profile can be created on each computer you use, or you can select a roaming profile that is the same on every computer you use.', p);
        p.appendChild(text('Profiles stored on this computer:'));
        var docs = FS.resolve('C:\\My Documents');
        var kb = 0; (function walk(n) { if (!n) return; if (n.type === 'file') kb += n.size || 0; else (n.children || []).forEach(walk); })(docs);
        var t = table(['Name', 'Size', 'Type', 'Modified'], [160, 60, 50, 70],
                      [{ cols: [S.system.name + '\\' + OWNER, (kb / 1024).toFixed(2) + ' MB', 'Local', REGIONAL.shortDate()] }], { picked: 0 });
        t.style.flex = '1 1 auto';
        p.appendChild(t);
        /* The one profile is the logged-on owner's, so it cannot be deleted; Copy To...
           opens its dialog, where the copy fails on the files in use, and Change Type...
           shows that the profile is local, there being no roaming profile path */
        var dl = button('Delete', null); dl.disabled = true;
        right(p, dl, button('Change Type...', profileType), button('Copy To...', profileCopy));
      }],
      ['Advanced', function (p) {
        var g = group('Performance', p);
        g.appendChild(text('Performance options control how applications use memory, which affects the speed of your computer.'));
        g.appendChild(right(g, button('Performance Options...', perfOptions)));
        var g2 = group('Environment Variables', p);
        g2.appendChild(text('Environment variables tell your computer where to find certain types of information.'));
        g2.appendChild(right(g2, button('Environment Variables...', envVars)));
        var g3 = group('Startup and Recovery', p);
        g3.appendChild(text('Startup and recovery options tell your computer how to start and what to do if an error causes your computer to stop.'));
        g3.appendChild(right(g3, button('Startup and Recovery...', startup)));
      }]
    ] });
  }
  /* Change Profile Type, as Windows 2000 laid it out: the roaming choice greyed, the
     profile having no roaming path, and OK greyed until the choice changes, which here it
     cannot */
  function profileType() {
    var o = { kind: 'local' };
    small('proftype', 'Change Profile Type', ICON + 'system16.png', 340, 170, function (d, win) {
      d.appendChild(text('When ' + OWNER + ' logs onto this computer, should the operating system use the roaming profile or just the locally cached copy of the roaming profile.'));
      var c = controls(o, function () { });
      var rs = c.radios('kind', [['roaming', 'Roaming profile'], ['local', 'Local profile']]);
      rs[0].box.disabled = true;
      rs.forEach(function (r) { r.style.paddingLeft = '86px'; d.appendChild(r); });
      spacer(d);
      setTimeout(function () { var ok = win.defButton; if (ok) ok.disabled = true; }, 0);
    });
  }
  /* Copy To, as Windows 2000 laid it out: where to copy the profile, Browse... for a
     folder, and who is permitted to use the copy, with Change... for that. The owner's
     profile is loaded while he is logged on, so the copy stops at its first file in use,
     with the shell's copy error. */
  function profileCopy() {
    var who = S.system.name + '\\' + OWNER;
    small('profcopy', 'Copy To', ICON + 'system16.png', 360, 220, function (d) {
      var g = group('Copy profile to', d);
      var f = ui.field(''); f.classList.add('sh-grow'); g.appendChild(row(f));
      g.appendChild(row(button('Browse...', function () { browseFolder(function (path) { f.value = path; }); })));
      var g2 = group('Permitted to use', d);
      var u = text(who); g2.appendChild(u);
      g2.appendChild(row(button('Change...', function () { pickUser(function (n) { who = n; u.textContent = n; }); })));
      d.querySelector('.sh-row input').id = 'profcopy-path';
    }, function (win) {
      var path = win.el.querySelector('#profcopy-path').value.replace(/^\s+|\s+$/g, '');
      if (!path) { dialog.error('Copy To', 'The specified path is invalid.'); return false; }
      dialog.error('Error Copying File or Folder', 'Cannot copy NTUSER: The process cannot access the file because it is being used by another process.');
      return false;
    });
  }
  /* Browse for Folder: the machine's folders, a level of indent for each level down */
  function browseFolder(done) {
    var rows = [];
    ['A:', 'C:', 'D:'].forEach(function (drive) {
      (function walk(n, path, depth) {
        if (!n) return;
        rows.push({ label: depth ? n.name : path, path: path, depth: depth });
        (n.children || []).filter(function (c) { return c.type === 'folder'; }).sort(function (a, b) {
          return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; }).forEach(function (c) { walk(c, path + '\\' + c.name, depth + 1); });
      })(FS.resolve(drive), drive, 0);
    });
    var at = rows.length > 1 ? 1 : 0;
    small('browsefolder', 'Browse for Folder', ICON + 'folder16.png', 300, 330, function (d) {
      d.appendChild(text('Choose a folder:'));
      var l = ui.listBox(rows.map(function (r) { return { label: r.label, icon: ICON + (r.depth ? 'folder16.png' : 'drive-hdd16.png') }; }),
                         { picked: at, onPick: function (i) { at = i; } });
      l.style.flex = '1 1 auto';
      Array.prototype.forEach.call(l.children, function (e, i) { if (rows[i]) e.style.paddingLeft = (rows[i].depth * 16) + 'px'; });
      d.appendChild(l);
    }, function () { if (rows[at]) done(rows[at].path); });
  }
  /* Select User or Group: the machine's own users and groups (Local Users and Groups) */
  function pickUser(done) {
    var names = [OWNER, 'Administrators', 'Backup Operators', 'Guests', 'Power Users', 'Replicator', 'Users'], at = 0;
    small('pickuser', 'Select User or Group', ICON + 'users16.png', 360, 300, function (d) {
      d.appendChild(row(text('Look in:'), (function () { var cb = ui.combo([{ value: 'm', label: S.system.name }], 'm'); cb.style.width = '200px'; return cb; })()));
      var t = table(['Name', 'In Folder'], [160, 150], names.map(function (n) { return { cols: [n, S.system.name], icon: ICON + 'users16.png' }; }),
                    { picked: 0, onPick: function (i) { at = i; } });
      t.style.flex = '1 1 auto';
      d.appendChild(t);
    }, function () { done(S.system.name + '\\' + names[at]); });
  }
  function identChanges(v, show) {
    var o = { name: v.name, workgroup: v.workgroup, member: 'wg', domain: '' };
    small('identchg', 'Identification Changes', ICON + 'system16.png', 327, 384, function (d) {
      var c = controls(o, function () { });
      d.appendChild(text('You can change the name and the membership of this computer. Changes may affect access to network resources.'));
      d.appendChild(text('Computer name:'));
      o.dnsSuffix = S.system.dnsSuffix; o.dnsChange = S.system.dnsChange;
      function fullName() { return o.name.toLowerCase() + '.' + (o.dnsSuffix ? o.dnsSuffix.toLowerCase() : ''); }
      var nf = c.field('name', 0, function () { full.textContent = fullName(); });
      d.appendChild(nf);
      d.appendChild(text('Full computer name:'));
      var full = text(fullName()); d.appendChild(full);
      d.appendChild(right(d, button('More...', function () { dnsSuffix(o, function () { full.textContent = fullName(); }); })));
      var g = group('Member of', d);
      var rs = c.radios('member', [['dom', 'Domain:'], ['wg', 'Workgroup:']]);
      g.appendChild(rs[0]); var df = c.field('domain'); g.appendChild(df);
      g.appendChild(rs[1]); g.appendChild(c.field('workgroup'));
    }, function () {
      if (!/^[A-Za-z0-9-]{1,15}$/.test(o.name)) {
        dialog.error('Identification Changes', 'The new computer name "' + o.name + '" contains characters that are not allowed, or is longer than 15 characters.');
        return false;
      }
      S.system.dnsSuffix = o.dnsSuffix; S.system.dnsChange = o.dnsChange; store('system');
      var was = v.name !== o.name.toUpperCase() || v.workgroup !== o.workgroup.toUpperCase();
      v.name = o.name.toUpperCase(); v.workgroup = o.workgroup.toUpperCase();
      show();
      var w = WM.find('sysdm'); if (w) w.cp.changed();
      if (was) dialog('Network Identification', 'Welcome to the ' + v.workgroup + ' workgroup.', { onPick: function () {
        dialog('Network Identification', 'You must restart this computer for the changes to take effect.');
      } });
    });
  }
  /* More...: DNS Suffix and NetBIOS Computer Name */
  function dnsSuffix(o, done) {
    var p = { dnsSuffix: o.dnsSuffix, dnsChange: o.dnsChange };
    small('dnssuffix', 'DNS Suffix and NetBIOS Computer Name', ICON + 'system16.png', 360, 220, function (d) {
      var c = controls(p, function () { });
      d.appendChild(text('Primary DNS suffix of this computer:'));
      var f = c.field('dnsSuffix'); d.appendChild(f);
      d.appendChild(c.check('Change primary DNS suffix when domain membership changes', 'dnsChange'));
      d.appendChild(text('NetBIOS computer name:'));
      d.appendChild(text(o.name.toUpperCase().slice(0, 15)));
      d.appendChild(text('This name is used for interoperability with older computers and services.'));
    }, function () { o.dnsSuffix = String(p.dnsSuffix).replace(/^\s+|\s+$/g, ''); o.dnsChange = p.dnsChange; done(); });
  }
  function netIdWizard() {
    wizard({ id: 'netidwiz', title: 'Network Identification Wizard', icon: ICON + 'system16.png', big: ICON + 'system32.png',
      state: { biz: false }, pages: [
      { outer: true, title: 'Welcome to the Network Identification Wizard', build: function (h) {
        h.appendChild(text('This wizard helps you connect your computer to a network.\n\nTo continue, click Next.'));
      } },
      { title: 'Connecting to the Network', sub: 'How do you use this computer?', build: function (h, st) {
        h.appendChild(text('Select the option that best describes your network:'));
        var c = controls(st, function () { });
        c.radios('biz', [[true, 'This computer is part of a business network, and I use it to connect to other computers at work'],
                         [false, 'This computer is for home use and is not part of a business network']]).forEach(function (r) { h.appendChild(r); });
      }, next: function (st) { if (st.biz) { NETLINK.error('Network Identification Wizard', 'A domain controller for the domain could not be contacted.'); return false; } } },
      { outer: true, title: 'Completing the Network Identification Wizard', build: function (h) {
        h.appendChild(text('You have successfully completed the Network Identification Wizard.\n\nTo close this wizard, click Finish.'));
      } }
    ] });
  }
  function driverSigning() {
    var o = { sign: S.system.sign, admin: true };
    small('drvsign', 'Driver Signing Options', ICON + 'system16.png', 370, 300, function (d) {
      var c = controls(o, function () { });
      d.appendChild(text('During hardware installation, Citrouille might detect software that has not passed testing to verify its compatibility with Citrouille Tarte 2000.'));
      var g = group('File signature verification', d);
      c.radios('sign', [['ignore', 'Ignore - Install all files, regardless of file signature'],
                        ['warn', 'Warn - Display a message before installing an unsigned file'],
                        ['block', 'Block - Prevent installation of unsigned files']]).forEach(function (r) { g.appendChild(r); });
      var g2 = group('Administrator option', d);
      g2.appendChild(c.check('Apply setting as system default', 'admin'));
    }, function () { S.system.sign = o.sign; store('system'); });
  }
  /* Hardware Profiles: the first is the one in use; Properties, Copy and Rename work on the
     chosen one, Delete on any but the one in use, and OK keeps them */
  function hwProfiles() {
    var h = copy(S.system.hwp), at = 0;
    small('hwprof', 'Hardware Profiles', ICON + 'hardware16.png', 360, 400, function (d) {
      lead(ICON + 'hardware32.png', 'You can set up hardware profiles for different hardware configurations. At startup, you can choose the profile you want to use.', d);
      d.appendChild(text('Available hardware profiles:'));
      var l = ui.listBox([], { picked: 0, onPick: pickAt }); l.style.flex = '1 1 auto'; d.appendChild(l);
      function draw() { l.redraw(h.list.map(function (x, i) { return { label: x.name + (i === 0 ? ' (Current)' : '') }; })); l.pick && l.pick(at); pickAt(at); }
      function pickAt(i) { at = i; dl.disabled = i === 0; }
      function name(title, from, to, done) {
        var o = { to: to };
        small('hwpname', title, ICON + 'hardware16.png', 330, 130, function (dd) {
          var c = controls(o, function () { });
          var r = row(text('From:'), text(from)); r.firstChild.style.width = '40px'; dd.appendChild(r);
          var f = c.field('to'); f.classList.add('sh-grow'); var r2 = row(text('To:'), f); r2.firstChild.style.width = '40px'; dd.appendChild(r2);
        }, function () {
          var n = String(o.to).replace(/^\s+|\s+$/g, '');
          if (!n) return false;
          if (h.list.some(function (x) { return x.name.toLowerCase() === n.toLowerCase() && x.name !== from; })) {
            dialog.warning('Warning', 'The profile name is already in use.'); return false;
          }
          done(n);
        });
      }
      var props = button('Properties', function () { profileProps(h.list[at]); });
      var cp = button('Copy', function () { var x = h.list[at]; name('Copy Profile', x.name, 'Copy of ' + x.name, function (n) {
        var y = copy(x); y.name = n; h.list.push(y); at = h.list.length - 1; draw(); }); });
      var rn = button('Rename', function () { var x = h.list[at]; name('Rename Profile', x.name, x.name, function (n) { x.name = n; draw(); }); });
      var dl = button('Delete', function () {
        var x = h.list[at]; if (!x || at === 0) return;
        dialog('Confirm Profile Delete', 'Are you sure you want to delete the hardware profile "' + x.name + '"?', { kind: 'question', buttons: ['Yes', 'No'],
          onPick: function (a) { if (a === 'Yes') { h.list.splice(at, 1); at = 0; draw(); } } });
      });
      d.appendChild(right(d, props, cp, rn, dl));
      var g = group('Hardware profiles selection', d);
      g.appendChild(text('When Citrouille starts:'));
      var c = controls(h, function () { });
      var rs = c.radios('wait', [['wait', 'Wait until I select a hardware profile'], ['first', 'Select the first profile listed if I don\'t select a profile in']]);
      g.appendChild(rs[0]); g.appendChild(row(rs[1], c.spin('secs', 0, 999, 36), text('seconds')));
      draw();
    }, function () { S.system.hwp = h; store('system'); });
  }
  /* a hardware profile's General tab, as Windows 2000's */
  function profileProps(x) {
    var o = { portable: x.portable, dock: x.dock, include: x.include };
    small('hwpprops', x.name, ICON + 'hardware16.png', 340, 330, function (d) {
      var c = controls(o, function () { });
      lead(ICON + 'hardware32.png', x.name, d);
      d.appendChild(row(text('Dock ID:'), text('Unavailable')));
      d.appendChild(row(text('Serial Number:'), text('Unavailable')));
      var rs;
      d.appendChild(c.check('This is a portable computer', 'portable', { on: function (v) { rs.forEach(function (r) { r.box.disabled = !v; }); } }));
      rs = c.radios('dock', [['unknown', 'The docking state is unknown'], ['docked', 'The computer is docked'], ['undocked', 'The computer is undocked']],
                    { disabled: !o.portable });
      rs.forEach(function (r) { r.style.paddingLeft = '18px'; d.appendChild(r); });
      var g = group('Hardware profiles selection', d);
      g.appendChild(c.check('Always include this profile as an option when Citrouille starts', 'include'));
    }, function () { x.portable = o.portable; x.dock = o.dock; x.include = o.include; });
  }
  function perfOptions() {
    var o = { perf: S.system.perf };
    small('perfopt', 'Performance Options', ICON + 'system16.png', 347, 251, function (d) {
      var g = group('Application response', d);
      g.appendChild(text('Optimise performance for:'));
      var rs = controls(o, function () { }).radios('perf', [['apps', 'Applications'], ['bg', 'Background services']]);
      g.appendChild(row(rs[0], rs[1]));
      var g2 = group('Virtual memory', d);
      g2.appendChild(row(text('Total paging file size for all drive volumes:'), text(PAGING_MB + ' MB'), spacer(), button('Change...', function () {
        dialog.quiet('Virtual Memory', 'Drive [Volume Label]\tPaging File Size (MB)\nC:\t\t\t' + PAGING_MB + ' - ' + PAGING_MB * 2);
      })));
    }, function () { S.system.perf = o.perf; store('system'); });
  }
  /* Environment Variables: New..., Edit... and Delete work on each list, OK keeps them, and
     each Command Prompt opened after that starts with them */
  function envVars() {
    var env = copy(S.system.env);
    small('envvars', 'Environment Variables', ICON + 'system16.png', 384, 423, function (d) {
      [['user', 'User variables for ' + OWNER, 'New User Variable', 'Edit User Variable'],
       ['sys', 'System variables', 'New System Variable', 'Edit System Variable']].forEach(function (k) {
        var g = group(k[1], d); g.style.flex = '1 1 0';
        var t = table(['Variable', 'Value'], [100, 220], [], { onPick: function () { ed.disabled = dl.disabled = false; } });
        t.style.flex = '1 1 auto'; g.appendChild(t);
        function draw() {
          env[k[0]].sort(function (a, b) { return a[0].toUpperCase() < b[0].toUpperCase() ? -1 : 1; });
          t.list.redraw(env[k[0]].map(function (x) { return { cols: [x[0], x[1]] }; }));
          ed.disabled = dl.disabled = true;
        }
        function put(was, name, value) {
          var list = env[k[0]], i;
          if (was) list.splice(list.indexOf(was), 1);
          for (i = 0; i < list.length; i++) if (list[i][0].toUpperCase() === name.toUpperCase()) { list.splice(i, 1); break; }
          list.push([name, value]);
          draw();
        }
        var nw = button('New...', function () { variable(k[2], '', '', function (n, v) { put(null, n, v); }); });
        var ed = button('Edit...', function () {
          var x = env[k[0]][t.list.picked()]; if (!x) return;
          variable(k[3], x[0], x[1], function (n, v) { put(x, n, v); });
        });
        var dl = button('Delete', function () { var i = t.list.picked(); if (i < 0) return; env[k[0]].splice(i, 1); draw(); });
        g.appendChild(right(g, nw, ed, dl));
        draw();
      });
    }, function () { S.system.env = env; store('system'); });
  }
  function variable(title, name, value, done) {
    var o = { n: name, v: value };
    small('envvar', title, ICON + 'system16.png', 372, 138, function (d) {
      var c = controls(o, function () { });
      var f1 = c.field('n'), f2 = c.field('v'); f1.classList.add('sh-grow'); f2.classList.add('sh-grow');
      var r1 = row(text('Variable Name:'), f1), r2 = row(text('Variable Value:'), f2);
      r1.firstChild.style.width = r2.firstChild.style.width = '90px';
      d.appendChild(r1); d.appendChild(r2);
    }, function () {
      var n = String(o.n).replace(/^\s+|\s+$/g, '');
      if (!n) return false;
      done(n, o.v);
    });
  }
  function startup() {
    var o = copy(S.system);
    small('startrec', 'Startup and Recovery', ICON + 'system16.png', 384, 400, function (d) {
      var c = controls(o, function () { });
      var g = group('System startup', d);
      g.appendChild(text('Default operating system:'));
      g.appendChild(ui.combo([{ value: 'ct', label: '"' + OS.name + '" /fastdetect' }], 'ct'));
      g.appendChild(row(c.check('Display list of operating systems for', 'listOs'), c.spin('osWait', 0, 999, 36), text('seconds')));
      var g2 = group('System Failure', d);
      g2.appendChild(c.check('Write an event to the system log', 'logEvent'));
      g2.appendChild(c.check('Send an administrative alert', 'alert'));
      g2.appendChild(c.check('Automatically reboot', 'reboot'));
      var g3 = group('Write Debugging Information', d);
      g3.appendChild(c.combo('dump', [['none', '(none)'], ['small', 'Small Memory Dump (64 KB)'], ['kernel', 'Kernel Memory Dump'],
                                      ['full', 'Complete Memory Dump']]));
      g3.appendChild(text('Small Dump Directory:'));
      var f = ui.field('%TARTE%\\Minidump'); g3.appendChild(f);
      var ow = c.check('Overwrite any existing file', null, { disabled: true }); g3.appendChild(ow);
    }, function () { S.system = o; store('system'); });
  }

  /* ---------- Users and Passwords ---------- */

  /* pw is the owner's password as js/cplfx.js keeps it, set in Change Password; none by default */
  var USERS = settings('users', { must: false, ctrlAltDel: false, pw: '' });
  function usersPasswords() {
    var U = ICON + 'users16.png';
    return sheet({ id: 'cpl-users', title: 'Users and Passwords', icon: U, w: 404, h: 448, key: 'users', pages: [
      ['Users', function (p, c) {
        var l = el('div', 'cp-lead', p); l.appendChild(img(ICON + 'users32.png'));
        l.appendChild(text('Use the list below to grant or deny users access to your computer, and to change passwords and other settings.'));
        p.appendChild(c.check('Users must enter a user name and password to use this computer.', 'must'));
        p.appendChild(text('Users for this computer:'));
        var t = table(['User Name', 'Group'], [190, 150], [{ cols: [OWNER, 'Administrators'], icon: U }], { picked: 0 });
        t.style.flex = '1 1 auto';
        p.appendChild(t);
        right(p, button('Add...', function () {
          dialog.warning('Users and Passwords', 'This computer is set up for one user only.');
        }), button('Remove', function () {
          dialog.error('Users and Passwords', 'You cannot remove the user account you are currently logged on with.');
        }), button('Properties', userProps));
        var g = group('Password for ' + OWNER, p);
        var gl = el('div', 'cp-lead', g); gl.appendChild(img(ICON + 'key16.png'));
        gl.appendChild(text('To change your password, press Ctrl-Alt-Del and select Change Password.'));
      }],
      ['Advanced', function (p, c) {
        var g = group('Certificate Management', p);
        lead(ICON + 'key16.png', 'Manage your passwords, certificates, and other identifiers.', g);
        g.appendChild(right(g, button('Certificates', function () { dialog.quiet('Certificates', 'There are no certificates on this computer.'); })));
        var g2 = group('Advanced user management', p);
        lead(ICON + 'users32.png', 'Local Users and Groups can be used to perform advanced user management tasks.', g2);
        g2.appendChild(right(g2, button('Advanced', function () { CPANEL.localUsers(); })));
        var g3 = group('Secure Boot Settings', p);
        g3.appendChild(text('Secure boot ensures that the Citrouille logon prompt appears only when you press Ctrl-Alt-Delete.'));
        g3.appendChild(c.check('Require users to press Ctrl-Alt-Delete before logging on', 'ctrlAltDel'));
      }]
    ] });
  }
  function userProps() {
    box('userprops', OWNER + ' Properties', ICON + 'users16.png', 360, 300, function (d, win) {
      ui.tabs(d, [{ label: 'General', build: function (p) {
        [['User name:', OWNER], ['Full name:', OWNER], ['Description:', '']].forEach(function (x) {
          var f = ui.field(x[1]); f.classList.add('sh-grow');
          var r = row(text(x[0]), f); r.firstChild.style.width = '70px'; p.appendChild(r);
        });
      } }, { label: 'Group Membership', build: function (p) {
        p.appendChild(text('What level of access do you want to grant this user?'));
        var c = controls({ g: 'admin' }, function () { });
        c.radios('g', [['std', 'Standard user (Power Users Group)'], ['res', 'Restricted user (Users Group)'], ['admin', 'Other: Administrators']])
          .forEach(function (r) { p.appendChild(r); });
      } }]);
      d.appendChild(btnRow(button('OK', function () { WM.close(win); }), button('Cancel', function () { WM.close(win); }),
                           (function () { var b = button('Apply', null); b.disabled = true; return b; })()));
    });
  }

  /* ---------- the tabs the older sheets lacked ---------- */

  /* Each sheet in shell.js asks for its missing tabs with more(name); the pages edit a
     copy of their own settings, which the sheet's own apply keeps. */
  /* custom holds the colours set item by item over the scheme, icons the desktop icons
     changed on Effects, area the screen area (640, 800 or 1024 pixels across) and bits
     the colours (8, 16 or 24 bits); js/cplfx.js makes them take effect */
  var DISP = settings('display', { scheme: 'Tarte Standard', item: 'Desktop', web: false, trans: true, transKind: 'fade',
                                  smooth: false, large: false, colours: true, drag: true, hideKeys: true, custom: {},
                                  icons: {}, area: '800', bits: '24', metrics: {}, userSchemes: {} });
  var SOUNDX = settings('sounds', { play: 'dev', rec: 'dev', midi: 'synth', only: false });
  var TIMEZ = settings('timezone', { zone: 'tst', dst: false });
  var OFFLINE = settings('offline', { on: true, sync: false, remind: true, every: 60, shortcut: false, space: 10, lost: 'notify' });
  /* Every time zone in Chron, from the Weltenzyklopaedie's "List of time zones": the id,
     the name and places as Windows wrote them, the offset from CUT in minutes, and
     whether the zone keeps a summer time. Places are the countries and dependencies the
     list puts in the zone. Kanland, Kewelat and South Kupenya are added from their own
     articles' infoboxes, which the list leaves out. */
  var ZONES_T = [
                 ['at', '(CUT-13:00) Ainahanau Time : Ainahanau', -780, false],
                 ['aot', '(CUT-12:00) Ainahanau Outpost Time : Ainahanau', -720, false],
                 ['ast', '(CUT-11:00) Abaland Standard Time : Abaland', -660, false],
                 ['wdt', '(CUT-10:00) West Ditokian Time : Hokan Islands, Powles\' Island, Tefania, Tetaari, Vosennac', -600, false],
                 ['ait', '(CUT-09:00) Arany Islands Time : Nuteamryn', -540, false],
                 ['wcdt', '(CUT-09:00) West Central Ditokian Time : Isesifoa, Marzon Islands, Nodavanua', -540, false],
                 ['ecdt', '(CUT-08:00) East Central Ditokian Time : Fellnoro-Avantan Chiliadnesia, Karatan', -480, false],
                 ['fwst', '(CUT-08:00) Far Western Sakanese Time : Hunmea, Nuteamryn, Sirsenritkuni', -480, true],
                 ['cat', '(CUT-07:00) Central Amryn Time : Nuteamryn', -420, false],
                 ['edt', '(CUT-07:00) East Ditokian Time : Karatan, Tanahosi', -420, false],
                 ['wmit', '(CUT-07:00) West Mosiran Time : Mosira', -420, false],
                 ['dgmt', '(CUT-06:00) Dagisland Mean Time : Dagisland', -360, false],
                 ['emit', '(CUT-06:00) East Mosiran Time : Mosira', -360, false],
                 ['edst', '(CUT-06:00) Endrovic Standard Time : Amargigurun, Nuteamryn', -360, false],
                 ['slst', '(CUT-06:00) Soalangi Standard Time : Soalang', -360, false],
                 ['amt', '(CUT-05:30) Akasoran Mean Time : Akasora, Nanpowan', -330, false],
                 ['anmt', '(CUT-05:00) Andakland Mean Time : Andakland, Continental Confederation', -300, false],
                 ['act', '(CUT-05:00) Angese Civil Time : Great Quan, Weilian', -300, false],
                 ['chet', '(CUT-05:00) Chaidenlek Economic Time : Prathesmiksu', -300, false],
                 ['eest', '(CUT-05:00) East Endrovic Standard Time : Amargigurun, Nuteamryn', -300, false],
                 ['nmt', '(CUT-05:00) Newkingsland Mean Time : Newkingsland', -300, false],
                 ['mst', '(CUT-04:00) Manganian Standard Time : Mangania', -240, false],
                 ['swst', '(CUT-04:00) Southwestern Sakanese Time : Fuinam, Henuland, Kaltaina, Prathesmiksu, Ukhiava', -240, false],
                 ['vost', '(CUT-04:00) Vortopagan Standard Time : Asaria, Brunland, Cooldanning, Lanyde, Latoma, Looluen, Nova Lopan, Odelago, Steensen, Terrimine, Trallwng', -240, false],
                 ['ttt', '(CUT-03:45) Trans-Tsenkher Time : Fuinam, Zuungazar', -225, false],
                 ['atst', '(CUT-03:00) Attraverso Standard Time : Attraverso Islands', -180, false],
                 ['csst', '(CUT-03:00) Central Sakanese Standard Time : Bakatt, Marimaa, Salwav, Sava, Tangmon, Tanmoia, Thidanook, Ukhiava, Zuungazar', -180, false],
                 ['eatt', '(CUT-03:00) East Atinpan Time : Atinpania, Bachdan Islands, Quoccao, Trenia', -180, false],
                 ['wkt', '(CUT-03:00) West Kenyon Time : Kenyon Islands, South Kenyon Islands', -180, false],
                 ['afmt', '(CUT-02:30) Afanese Mean Time : Afanagi', -150, false],
                 ['esst', '(CUT-02:00) Eastern Sakanese Standard Time : Apastara, Buravetia, Gotzmenistan, Gozetkara, Kansilnatu, Karanfold, Karudesa, Lanizemin, Majamina, Marimaa, Mattidesh, Nadhina, Nekotistan, Qorgastan, Saamarria, Vokanda, Zania', -120, false],
                 ['wrmt', '(CUT-02:00) Wrightsland Mean Time : Wrightsland', -120, false],
                 ['alct', '(CUT-01:00) Alittar Central Time : Gozetkara, Ilitaria, Jashastan, Mijinzeh, Six Sisters, Timakana', -60, false],
                 ['wkmt', '(CUT-01:00) West Keronsari Mean Time : Cribuchel, Gioimoi, Owerchisia, Six Sisters, Visiwa', -60, false],
                 ['wkst', '(CUT-01:00) West Kontarian Standard Time : Fellnor-Avanta, Urumangan Kontaria', -60, false],
                 ['wtst', '(CUT-01:00) West Therundian Standard Time : Azaluria, Curonia, Jenensavez, Krenland, Krevocoll, Omarbat, Rystokia', -60, true],
                 ['cwmt', '(CUT) Central West Mean Time : Bumen, Emasen, Jashastan, Kewelat, Six Sisters, Timakana', 0, false],
                 ['ekmt', '(CUT) East Keronsari Mean Time : Cribuchel, Holmlund, Nottelapo, Owerchisia, Ropagungwa', 0, false],
                 ['ekst', '(CUT) East Kontarian Standard Time : Urumangan Kontaria', 0, false],
                 ['tst', '(CUT) Therundian Standard Time : Ajaxgul, Avanta, Cunaria, El Puerto, Espatana, Fellnor, Kaganland, Kanland, Loxunterra, Pelerclore, Sanata, Santa Rossa, Subeny, Swanders, Vosennac', 0, true],
                 ['etst', '(CUT+01:00) East Therundian Standard Time : Gwerinlur, Penia', 60, true],
                 ['wpst', '(CUT+01:00) West Panathran Standard Time : Anjab, Bwanai, Inunya, Jenisia, Kumabvazuva, Kwanza, Moradzar, Muburnyika, New Lendisi, Noyinha, Ragcul, Rio de Zafiro, Saga, Shinnan, Six Sisters, South Kupenya, Spinekia, Thaphakwe, Uratia, Xanda', 60, false],
                 ['kct', '(CUT+01:30) Kupenyan Central Time : Kupenya', 90, false],
                 ['cpst', '(CUT+02:00) Central Panathran Standard Time : Abahodia, Abantokuomu, Agalur, Akhan, Azansiland, Blaland, Bonderland, Cidiama, Costa Acero, East Mubbanga, Ekuti Union, Eniya, Hather, Kantu, Lacaludo, Lavosuma, Moradzar, Mubbanga, Nahabatho, New Duncreig, Nuova Campania, Senga Island, Thaphakwe, Werikia', 120, true],
                 ['wlt', '(CUT+02:00) West Lusatean Time : Gwerinlur', 120, true],
                 ['elt', '(CUT+03:00) East Lusatean Time : Gwerinlur', 180, false],
                 ['epst', '(CUT+03:00) East Panathran Standard Time : Aldiocha, Gwerinlur, Hangoia, Voseni Hangoa', 180, false],
                 ['srit', '(CUT+03:00) Saint Richard Island Time : Nunattiavak', 180, false],
                 ['tct', '(CUT+03:00) Torre de Coina Time : Torre de Coina', 180, false],
                 ['cant', '(CUT+04:00) Central Anatanic Time : Nunattiavak, Vaughan Islands', 240, true],
                 ['nt', '(CUT+05:00) Narhammer Time : Nunattiavak', 300, true],
                 ['vst', '(CUT+05:00) Vasetan Standard Time : Casalina, Dobranada, Hullet, Mellumren, New Levamart, Palatia', 300, false],
                 ['gvmt', '(CUT+06:00) God Vind Mean Time : God Vind', 360, false],
                 ['nnft', '(CUT+06:00) Nye-Nord Fellnor Time : Nye Nord-Fellnor', 360, false],
                 ['ct', '(CUT+07:00) Chevaho Time : Chevaho', 420, true],
                 ['smt', '(CUT+07:00) Skogen Mean Time : Skogen Island', 420, false],
                 ['st', '(CUT+07:00) Skramstad Time : Nunattiavak', 420, true],
                 ['hit', '(CUT+08:00) Hetland Island Time : Hetland Island', 480, false],
                 ['lpt', '(CUT+08:00) Los Pican Time : Los Picos', 480, false],
                 ['wnt', '(CUT+08:00) West Nunattiavaki Time : Nunattiavak', 480, true],
                 ['ast510', '(CUT+08:30) Arveland Standard Time : Arveland', 510, false],
                 ['cnt', '(CUT+09:00) Central Nunattiavaki Time : Nunattiavak', 540, true],
                 ['mct', '(CUT+09:00) Mytosi Central Time : Mantrear, Rosombe, Saint Anne, Vackero', 540, false],
                 ['ent', '(CUT+10:00) East Nunattiavaki Time : Nunattiavak', 600, true],
                 ['wmt', '(CUT+10:00) West Meridon Time : Agnarland, Dimuro, Nova Aheria, Tavociel, Yunkallpa', 600, false],
                 ['cmt', '(CUT+11:00) Central Meridon Time : Aoiwa, Athanasia, New Cona, Sukuishima', 660, false],
                 ['wmt660', '(CUT+11:00) West Meridon Time : Giorgia, Shinchi', 660, false],
                 ['emt', '(CUT+12:00) East Meridon Time : Tirgoyan', 720, false],
                 ['rst', '(CUT+13:00) Ringanese Standard Time : Ringa', 780, false]];
  function zoneOf(id) {
    for (var i = 0; i < ZONES_T.length; i++) if (ZONES_T[i][0] === id) return ZONES_T[i];
    return ZONES_T.filter(function (z) { return z[0] === 'tst'; })[0];
  }
  /* the clock follows the chosen zone, with summer time only where the zone keeps one */
  function applyZone() {
    var z = zoneOf(S.timezone.zone);
    RUNDEAN.setZone(z[2], z[3] && S.timezone.dst);
  }
  applyZone();
  /* where a zone's middle falls on the map: the source map's hour bands run evenly from
     CUT-09:30 at its left edge round the whole world */
  var MAP_W = 356;
  function mapX(off) { var f = ((off / 60 + 9.5) / 24) % 1; if (f < 0) f += 1; return Math.round(f * MAP_W); }
  var ITEMS_D = ['3D Objects', 'Active Title Bar', 'Active Window Border', 'Application Background', 'Caption Buttons', 'Desktop',
                 'Icon', 'Icon Spacing (Horizontal)', 'Icon Spacing (Vertical)', 'Inactive Title Bar', 'Inactive Window Border',
                 'Menu', 'Message Box', 'Palette Title', 'Scrollbar', 'Selected Items', 'ToolTip', 'Window'];
  function more(name) {
    var key = { display: 'display', sounds: 'sounds', datetime: 'timezone', folders: 'offline' }[name];
    var v = copy(S[key]), before = copy(S[key]);
    var pages = [];
    function changed() { }
    var c = controls(v, changed);
    if (name === 'display') pages = [
      { label: 'Appearance', build: function (p) {
        var pv = el('div', 'cp-appear', p);
        pv.innerHTML = '<div class="cp-aw in"><div class="titlebar"><span class="ttext">Inactive Window</span></div></div>' +
          '<div class="cp-aw on"><div class="titlebar"><span class="ttext">Active Window</span></div>' +
          '<div class="cp-amenu"><span>Normal</span><span class="dis">Disabled</span><span class="sel">Selected</span></div>' +
          '<div class="cp-atext">Window Text</div></div>' +
          '<div class="cp-aw box"><div class="titlebar"><span class="ttext">Message Box</span></div>' +
          '<div class="cp-amsg">Message Text</div><button class="w2k"><span>OK</span></button></div>';
        /* a scheme sets every colour, size and font at once and clears the ones set item by
           item */
        /* Save As... keeps the colours and sizes on the screen as a scheme of the owner's
           own, and Delete removes one of those; the system's schemes cannot be deleted */
        function schemeCombo() {
          return c.combo('scheme', CPLFX.schemeNames(), 160, function () { v.custom = {}; v.metrics = {}; look(); rows.redraw(); del.disabled = !CPLFX.userScheme(v.scheme); });
        }
        var sc = schemeCombo();
        var del = button('Delete', function () {
          if (!CPLFX.userScheme(v.scheme)) return;
          delete S.display.userSchemes[v.scheme]; v.userSchemes = copy(S.display.userSchemes); store('display');
          v.scheme = 'Tarte Standard'; v.custom = {}; v.metrics = {}; changed();
          var n = schemeCombo(); r.replaceChild(n, sc); sc = n; look(); rows.redraw(); del.disabled = true;
        });
        del.disabled = !CPLFX.userScheme(v.scheme);
        var r = row(text('Scheme:'), sc, button('Save As...', function () {
          saveScheme('Save this colour scheme as:', CPLFX.userScheme(v.scheme) ? v.scheme : '', function (name) {
            var cc = CPLFX.effective(v), mm = CPLFX.metrics(v);
            S.display.userSchemes = S.display.userSchemes || {};
            S.display.userSchemes[name] = { c: cc, m: mm }; store('display');
            v.userSchemes = copy(S.display.userSchemes);
            v.scheme = name; v.custom = {}; v.metrics = {}; changed();
            var n = schemeCombo(); r.replaceChild(n, sc); sc = n; look(); rows.redraw(); del.disabled = false;
          });
        }), del);
        p.appendChild(r);
        /* Item, Size, Colour 1 and 2, Font, its Size, Colour, B and I (js/cplfx.js) */
        var rows = CPLFX.appearanceRows(p, v, changed, function () { look(); });
        function look() { CPLFX.preview(pv, v); }
        look();
      } },
      { label: 'Web', build: function (p) {
        p.appendChild(c.check('Show Web content on my Active Desktop', 'web'));
        var l = ui.listBox([{ label: 'My Current Home Page' }], { picked: 0 }); l.style.flex = '1 1 auto';
        var r = el('div', 'sh-row', p); r.style.alignItems = 'flex-start'; r.style.flex = '1 1 auto';
        r.appendChild(l); var bs = el('div', 'cp-col', r);
        ['New...', 'Delete', 'Properties', 'Synchronise'].forEach(function (b) { var x = button(b, null); x.disabled = b !== 'New...'; bs.appendChild(x); });
        bs.firstChild.onclick = function () { NETLINK.error('New Active Desktop Item', 'The Web page could not be added to the desktop.'); };
        p.appendChild(text('To make changes to desktop items, click Show Web content on my Active Desktop.'));
      } },
      { label: 'Effects', build: function (p) {
        var g = group('Desktop icons', p);
        var icons = CPLFX.iconList(g, v, changed);
        g.appendChild(right(g, icons[1], icons[2]));
        var g2 = group('Visual effects', p);
        g2.appendChild(row(c.check('Use transition effects for menus and tooltips', 'trans'),
                           c.combo('transKind', [['fade', 'Fade effect'], ['scroll', 'Scroll effect']], 100)));
        g2.appendChild(c.check('Smooth edges of screen fonts', 'smooth'));
        g2.appendChild(c.check('Use large icons', 'large'));
        g2.appendChild(c.check('Show icons using all possible colours', 'colours'));
        g2.appendChild(c.check('Show window contents while dragging', 'drag'));
        g2.appendChild(c.check('Hide keyboard navigation indicators until I use the Alt key', 'hideKeys'));
      } },
      { label: 'Settings', build: function (p) {
        var scr = el('div', 'dp-monitor', p); var s2 = el('div', 'dp-screen', scr);
        var w = SHELL.wallpaper(); if (w && w.src) { s2.style.backgroundImage = 'url("' + w.src + '")'; s2.style.backgroundSize = '100% 100%'; }
        p.appendChild(text('Display:\nDefault Monitor on Citrouille Video Adapter'));
        var r = el('div', 'cp-two', p);
        var g = group('Colours', r);
        g.appendChild(c.combo('bits', [['8', '256 Colours'], ['16', 'High Colour (16 bit)'], ['24', 'True Colour (24 bit)']]));
        el('div', 'cp-colorbar', g);
        var g2 = group('Screen area', r);
        var A = CPLFX.AREAS, at = A.indexOf(CPLFX.area(v.area));
        var sl = ui.slider('h', 130, at / (A.length - 1), function (f) {
          at = Math.round(f * (A.length - 1)); sl.set(at / (A.length - 1));
          if (v.area !== A[at][0]) { v.area = A[at][0]; changed(); size(); }
        });
        g2.appendChild(row(text('Less'), sl, text('More')));
        var t = text(''); t.classList.add('pxc'); g2.appendChild(t);
        function size() { t.textContent = A[at][1] + ' by ' + A[at][2] + ' pixels'; }
        size();
        p.appendChild(right(p, button('Troubleshoot...', function () { HELP.open(); }), button('Advanced...', function () {
          deviceProps(['Citrouille Video Adapter', 'Display adapters', 'PCI bus 1, device 0, function 0']);
        })));
      } }
    ];
    if (name === 'sounds') pages = [
      { label: 'Audio', build: function (p) {
        [['Sound Playback', 'play', ICON + 'mmsys32.png'], ['Sound Recording', 'rec', ICON + 'mmsys32.png'], ['MIDI Music Playback', 'midi', ICON + 'mmsys32.png']]
          .forEach(function (x) {
            var g = group(x[0], p);
            var r = el('div', 'cp-lead', g); r.appendChild(img(x[2]));
            var col = el('div', 'cp-col', r); col.style.flex = '1 1 auto';
            col.appendChild(text('Preferred device:'));
            col.appendChild(c.combo(x[1], x[1] === 'midi' ? [['synth', 'CT GS Wavetable SW Synth']] : [['dev', 'Citrouille Sound Device']]));
            col.appendChild(right(col, button('Volume...', function () { SHELL.volumeControl(); }),
                                  (function () { var b = button(x[1] === 'midi' ? 'About...' : 'Advanced...', null); b.disabled = x[1] !== 'midi'; b.onclick = function () { dialog.quiet('About', 'CT GS Wavetable SW Synth\n' + OS.copyright); }; return b; })()));
          });
        p.appendChild(c.check('Use only preferred devices', 'only'));
      } },
      { label: 'Hardware', build: function (p) {
        hardwareTab(p, [['Audio Codecs', 'Sound, video and game controllers', 'on Media Control Devices'],
                        ['Citrouille Sound Device', 'Sound, video and game controllers', 'PCI bus 0, device 11, function 0'],
                        ['Legacy Audio Drivers', 'Sound, video and game controllers', 'on Media Control Devices'],
                        ['Legacy Video Capture Devices', 'Sound, video and game controllers', 'on Media Control Devices'],
                        ['Media Control Devices', 'Sound, video and game controllers', 'on Media Control Devices'],
                        ['Video Codecs', 'Sound, video and game controllers', 'on Media Control Devices']]);
      } }
    ];
    if (name === 'datetime') pages = [
      { label: 'Time Zone', build: function (p) {
        /* Windows 2000 slid its map so the chosen zone sat in the middle, a few pixels at
           a time the shorter way round, and highlighted nothing on it */
        var map, dst, at = null, slide = null;
        function show() {
          var z = zoneOf(v.zone), want = mapX(z[2]);
          dst.box.disabled = !z[3];
          if (at === null) at = want;
          clearInterval(slide);
          slide = setInterval(function () {
            var d = ((want - at) % MAP_W + MAP_W * 1.5) % MAP_W - MAP_W / 2;
            if (!map.isConnected || Math.abs(d) < 1) { at = want; clearInterval(slide); }
            else at += d > 0 ? Math.min(d, 24) : Math.max(d, -24);
            map.style.backgroundPosition = (Math.round(MAP_W / 2 - at)) + 'px 0';
          }, 15);
          map.style.backgroundPosition = (Math.round(MAP_W / 2 - at)) + 'px 0';
        }
        p.appendChild(c.combo('zone', ZONES_T.map(function (z) { return [z[0], z[1]]; }), null, show));
        map = el('div', 'cp-map', p);
        dst = c.check('Automatically adjust clock for daylight saving changes', 'dst');
        p.appendChild(dst);
        setTimeout(show, 0);
      } }
    ];
    if (name === 'folders') pages = [
      { label: 'Offline Files', build: function (p) {
        lead(ICON + 'folderopt32.png', 'Offline files let you work with network files when you are not connected to the network.', p);
        var en = c.check('Enable Offline Files', 'on');
        p.appendChild(en);
        p.appendChild(c.check('Synchronise all offline files before logging off', 'sync', { indent: 18 }));
        p.appendChild(c.check('Enable reminders', 'remind', { indent: 18 }));
        p.appendChild(row(text('Display reminder balloons every'), c.spin('every', 1, 999, 36), text('minutes.')));
        p.appendChild(c.check('Place shortcut to Offline Files folder on the desktop', 'shortcut', { indent: 18 }));
        p.appendChild(text('Amount of disk space to use for temporary offline files:'));
        p.appendChild(row(c.slider('space', 200, 1, 100), text(v.space + '% of drive')));
        spacer(p);
        right(p, button('Delete Files...', function () {
          var o = { which: 'temp' };
          small('offdel', 'Confirm File Delete', ICON + 'folderopt16.png', 340, 170, function (d) {
            d.appendChild(text('Delete these offline files?'));
            controls(o, function () { }).radios('which', [['temp', 'Delete only the temporary offline files'], ['all', 'Delete all the offline files']])
              .forEach(function (r) { d.appendChild(r); });
          }, function () { dialog.quiet('Offline Files', 'There are no offline files.'); });
        }), button('View Files...', function () { dialog.quiet('Offline Files', 'There are no offline files.'); }),
              button('Advanced...', function () {
                var o = { lost: v.lost };
                small('offadv', 'Offline Files - Advanced Settings', ICON + 'folderopt16.png', 360, 260, function (d) {
                  var g = group('When a network connection is lost', d);
                  controls(o, function () { }).radios('lost', [['notify', 'Notify me and begin working offline'], ['never', 'Never allow my computer to go offline']])
                    .forEach(function (r) { g.appendChild(r); });
                  var g2 = group('Exception list', d);
                  g2.appendChild(text('There are no exceptions.'));
                }, function () { v.lost = o.lost; });
              }));
      } }
    ];
    return { pages: pages, apply: function () {
      S[key] = copy(v); store(key);
      if (key === 'timezone') applyZone();
      if (key === 'display') { CPLFX.applyDisplay(before); before = copy(v); }
    } };
  }

  /* ---------- the applets ---------- */

  function cpl(id, label, icon, comment, run, extra) {
    var a = { label: label, icon: ICON + icon + '32.png', icon16: ICON + icon + '16.png', cpl: true, comment: comment, run: run };
    if (extra) Object.keys(extra).forEach(function (k) { a[k] = extra[k]; });
    APPS.registry[id] = a;
  }
  cpl('cpl-access', 'Accessibility Options', 'access', 'Customises accessibility features for your computer.', accessibility);
  cpl('cpl-game', 'Game Controllers', 'joystick', 'Adds, removes, and configures game controllers, such as joysticks and gamepads.', gameControllers);
  cpl('cpl-inet', 'Internet Options', 'inetopt', 'Configures your Internet display and connection settings.', internetOptions);
  cpl('cpl-keyboard', 'Keyboard', 'keyboard', 'Customises your keyboard settings, such as the cursor blink rate and the character repeat rate.', keyboard,
      { icon16: ICON + 'keyboard16.png' });
  cpl('cpl-mouse', 'Mouse', 'mouse', 'Customises your mouse settings, such as the button configuration, double-click speed, mouse pointers, and motion speed.', mouse);
  cpl('cpl-phone', 'Phone and Modem Options', 'telephony', 'Configures your telephone dialling rules and modems.', phoneModem);
  cpl('cpl-power', 'Power Options', 'power', 'Configures energy-saving settings for your computer.', powerOptions);
  cpl('cpl-scan', 'Scanners and Cameras', 'scanner', 'Configures installed scanners and cameras.', scanners);
  cpl('cpl-system', 'System', 'system', 'Provides system information and changes environment settings.', function () { return systemProperties(); });
  cpl('cpl-users', 'Users and Passwords', 'users', 'Manages users and passwords on this computer.', usersPasswords);

  return {
    OS: OS, OWNER: OWNER, RAM_K: RAM_K, S: S, settings: settings, store: store, copy: copy,
    inetAdv: function (label) { return advOn(S.inet, label); },
    el: el, group: group, img: img, lead: lead, spacer: spacer, right: right, controls: controls, table: table,
    sheet: sheet, small: small, wizard: wizard, item: item, openFolder: openFolder, refresh: refresh,
    hardwareTab: hardwareTab, deviceProps: deviceProps, more: more, haveDisk: haveDisk, browseFolder: browseFolder, powerSchemes: powerSchemes, ITEMS_D: ITEMS_D, envVarsNow: envVarsNow,
    systemProperties: systemProperties, mouse: M,
    computerName: function () { return S.system.name; },
    /* set by js/cpanel2.js */
    deviceManager: null, localUsers: null
  };
})();
