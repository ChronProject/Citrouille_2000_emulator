/* Citrouille Tarte 2000 - On-Screen Keyboard (osk.exe)

   Modelled on Windows 2000's On-Screen Keyboard: a window with a picture of a keyboard
   (Enhanced, with the numeric keypad, or Standard, without it; 101 keys or 102), a File,
   Keyboard, Settings and Help menu, lights for Num, Caps and Scroll lock, and three ways
   to type: click a key, hover over it for a set time, or scan (rows, then groups of keys,
   then a key, picked with a key of the keyboard or a game port button). Settings has
   Always on Top, Use Click Sound, Typing Mode and Font.

   A key goes to the window that had the keyboard, not to this one: pressing a key of the
   picture does not take the focus (the mouse press is kept from the page's focus, and the
   machine's active window is put back to what it was), so the text box that was being
   typed into still is. The key is handed over as the keyboard would, through the same
   path StickyKeys, FilterKeys and a slower repeat rate use (CPLFX.deliver): a key event
   goes to the page's handlers, and the text box types the character or does what the key
   does. Shift, Ctrl, Alt and Windows work as StickyKeys does: pressed once they stay down
   for the next key, pressed twice they stay down until pressed a third time. */

var OSK = (function () {

  var I = 'assets/icons/';
  var KEY = 'c2k.osk';
  var U = 26;                         /* a key's unit, in pixels */

  function defaults() {
    return { enhanced: true, keys: 101, top: true, click: false, mode: 'click', hover: 1.0, scan: 1.0,
             scanBy: 'key', scanKey: 'Space', font: 'Citrouille UI', fstyle: 'Regular', fsize: 8 };
  }
  var st = defaults();
  function load() {
    st = defaults();
    try {
      var got = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (got) Object.keys(st).forEach(function (k) { if (got[k] !== undefined && got[k] !== null) st[k] = got[k]; });
    } catch (e) { }
    if ([101, 102].indexOf(st.keys) < 0) st.keys = 101;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } }
  load();

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }

  /* ---------- the keyboard ---------- */

  /* A key: code (as a KeyboardEvent names it), what it says, the key it types, the key it
     types with Shift, x and y in units, width and height in units. A letter types its
     lower case, Shift or Caps Lock its capital. */
  var SYM = [
    ['Backquote', '`', '~'], ['Digit1', '1', '!'], ['Digit2', '2', '@'], ['Digit3', '3', '#'], ['Digit4', '4', '$'],
    ['Digit5', '5', '%'], ['Digit6', '6', '^'], ['Digit7', '7', '&'], ['Digit8', '8', '*'], ['Digit9', '9', '('],
    ['Digit0', '0', ')'], ['Minus', '-', '_'], ['Equal', '=', '+']
  ];
  var TOP = 'QWERTYUIOP', MID = 'ASDFGHJKL', LOW = 'ZXCVBNM';

  function layout(enhanced, keys) {
    var out = [];
    function key(code, label, x, y, w, o) {
      var k = { code: code, label: label, x: x, y: y, w: w, h: 1, row: Math.round(y) };
      if (o) Object.keys(o).forEach(function (p) { k[p] = o[p]; });
      out.push(k);
      return k;
    }
    function ch(code, lo, up, x, y, w, label) {
      return key(code, label || lo, x, y, w || 1, { k: lo, s: up });
    }
    function named(code, label, x, y, w, name, o) { var k = key(code, label, x, y, w, { n: name }); if (o) Object.keys(o).forEach(function (p) { k[p] = o[p]; }); return k; }

    /* the function keys */
    named('Escape', 'esc', 0, 0, 1, 'Escape');
    for (var f = 0; f < 12; f++) named('F' + (f + 1), 'F' + (f + 1), 2 + f + Math.floor(f / 4) * 0.5, 0, 1, 'F' + (f + 1));
    /* the number row, and the three above the letters */
    SYM.forEach(function (s, i) { ch(s[0], s[1], s[2], i, 1.5, 1, s[1]); });
    named('Backspace', 'bksp', 13, 1.5, 2, 'Backspace');
    named('Tab', 'tab', 0, 2.5, 1.5, 'Tab');
    for (var i = 0; i < 10; i++) ch('Key' + TOP[i], TOP[i].toLowerCase(), TOP[i], 1.5 + i, 2.5, 1, TOP[i]);
    ch('BracketLeft', '[', '{', 11.5, 2.5, 1); ch('BracketRight', ']', '}', 12.5, 2.5, 1);
    ch('Backslash', '\\', '|', 13.5, 2.5, 1.5);
    named('CapsLock', 'caps', 0, 3.5, 1.75, 'CapsLock', { lock: 'caps' });
    for (var j = 0; j < 9; j++) ch('Key' + MID[j], MID[j].toLowerCase(), MID[j], 1.75 + j, 3.5, 1, MID[j]);
    ch('Semicolon', ';', ':', 10.75, 3.5, 1); ch('Quote', '\'', '"', 11.75, 3.5, 1);
    named('Enter', 'enter', 12.75, 3.5, 2.25, 'Enter');
    /* the bottom rows: a 102 key keyboard has one more key beside the left Shift */
    var lx = keys === 102 ? 1.25 : 2.25;
    named('ShiftLeft', 'shft', 0, 4.5, lx, 'Shift', { mod: 'shift' });
    if (keys === 102) ch('IntlBackslash', '\\', '|', 1.25, 4.5, 1);
    for (var m = 0; m < 7; m++) ch('Key' + LOW[m], LOW[m].toLowerCase(), LOW[m], lx + (keys === 102 ? 1 : 0) + m, 4.5, 1, LOW[m]);
    var rx = lx + (keys === 102 ? 1 : 0) + 7;
    ch('Comma', ',', '<', rx, 4.5, 1); ch('Period', '.', '>', rx + 1, 4.5, 1); ch('Slash', '/', '?', rx + 2, 4.5, 1);
    named('ShiftRight', 'shft', rx + 3, 4.5, 15 - rx - 3, 'Shift', { mod: 'shift' });
    named('ControlLeft', 'ctrl', 0, 5.5, 1.25, 'Control', { mod: 'ctrl' });
    named('MetaLeft', '', 1.25, 5.5, 1.25, 'Meta', { mod: 'meta', win: true });
    named('AltLeft', 'alt', 2.5, 5.5, 1.25, 'Alt', { mod: 'alt' });
    ch('Space', ' ', ' ', 3.75, 5.5, 6.25, '');
    named('AltRight', 'alt', 10, 5.5, 1.25, 'Alt', { mod: 'alt' });
    named('MetaRight', '', 11.25, 5.5, 1.25, 'Meta', { mod: 'meta', win: true });
    named('ContextMenu', 'app', 12.5, 5.5, 1.25, 'ContextMenu', { app: true });
    named('ControlRight', 'ctrl', 13.75, 5.5, 1.25, 'Control', { mod: 'ctrl' });
    /* the keys between the letters and the keypad */
    named('PrintScreen', 'psc', 15.5, 0, 1, 'PrintScreen'); named('ScrollLock', 'slk', 16.5, 0, 1, 'ScrollLock', { lock: 'scroll' });
    named('Pause', 'brk', 17.5, 0, 1, 'Pause');
    named('Insert', 'ins', 15.5, 1.5, 1, 'Insert'); named('Home', 'hm', 16.5, 1.5, 1, 'Home'); named('PageUp', 'pup', 17.5, 1.5, 1, 'PageUp');
    named('Delete', 'del', 15.5, 2.5, 1, 'Delete'); named('End', 'end', 16.5, 2.5, 1, 'End'); named('PageDown', 'pdn', 17.5, 2.5, 1, 'PageDown');
    named('ArrowUp', '', 16.5, 4.5, 1, 'ArrowUp', { arrow: 'up' });
    named('ArrowLeft', '', 15.5, 5.5, 1, 'ArrowLeft', { arrow: 'left' });
    named('ArrowDown', '', 16.5, 5.5, 1, 'ArrowDown', { arrow: 'down' });
    named('ArrowRight', '', 17.5, 5.5, 1, 'ArrowRight', { arrow: 'right' });
    if (enhanced) {
      /* the keypad: with Num Lock off its keys are the cursor keys */
      named('NumLock', 'nlk', 19, 1.5, 1, 'NumLock', { lock: 'num' });
      ch('NumpadDivide', '/', '/', 20, 1.5, 1); ch('NumpadMultiply', '*', '*', 21, 1.5, 1); ch('NumpadSubtract', '-', '-', 22, 1.5, 1);
      var pad = [['7', 'Home', 19, 2.5], ['8', 'ArrowUp', 20, 2.5], ['9', 'PageUp', 21, 2.5], ['4', 'ArrowLeft', 19, 3.5], ['5', 'Clear', 20, 3.5],
                 ['6', 'ArrowRight', 21, 3.5], ['1', 'End', 19, 4.5], ['2', 'ArrowDown', 20, 4.5], ['3', 'PageDown', 21, 4.5]];
      pad.forEach(function (p) { key('Numpad' + p[0], p[0], p[2], p[3], 1, { k: p[0], s: p[0], pad: p[1] }); });
      key('NumpadAdd', '+', 22, 2.5, 1, { k: '+', s: '+' }).h = 2;
      var en = named('NumpadEnter', 'ent', 22, 4.5, 1, 'Enter'); en.h = 2;
      key('Numpad0', '0', 19, 5.5, 2, { k: '0', s: '0', pad: 'Insert' });
      key('NumpadDecimal', '.', 21, 5.5, 1, { k: '.', s: '.', pad: 'Delete' });
    }
    return out;
  }

  /* ---------- the window ---------- */

  var on = null;

  /* A window closed without its own close handler takes the program with it */
  function alive() {
    if (on && !on.pending && (!on.win || WM.list.indexOf(on.win) < 0)) teardown();
  }
  function isRunning() { alive(); return !!on; }

  /* what each modifier is: 0 up, 1 down for the next key, 2 locked until pressed again */
  function newLatch() { return { shift: 0, ctrl: 0, alt: 0, meta: 0 }; }

  function applyFont(host) {
    var fx = window.ACCESSORIES && ACCESSORIES.fonts, f = null, px = fx ? fx.ptToPx(st.fsize) : 11;
    if (fx) fx.list.forEach(function (x) { if (x.name === st.font) f = x; });
    host.style.fontFamily = f ? fx.familiesAtPx(f, px) : '';
    host.style.fontSize = px + 'px';
    host.style.fontWeight = /Bold/.test(st.fstyle) ? '700' : '400';
    host.style.lineHeight = (px <= 12 ? 14 : px + 3 + ((px + 3) % 2)) + 'px';
  }

  function start() {
    alive();
    if (on) { if (on.win) { WM.restore(on.win); WM.focus(on.win); } return on.win; }
    load();
    on = { win: null, pending: true };
    UTILMAN.notice({
      id: 'osk-note', title: 'On-Screen Keyboard', icon: I + 'osk16.png', symbol: I + 'osk32.png',
      key: 'c2k.osk.note', height: 150,
      text: 'On-Screen Keyboard is intended to provide a minimum level of functionality for users with mobility impairments. Most users with mobility impairments will need a utility program with higher functionality for daily use.',
      done: function () { if (on && on.pending) go(); }
    });
    return on.win;
  }

  function go() {
    on = null;
    var s = { win: null, keys: [], latch: newLatch(), caps: false, num: true, scroll: false, target: null, prev: null,
              hoverT: 0, hoverKey: null, scanT: 0, scan: null, leds: {} };
    on = s;
    var win = WM.open({
      id: 'osk', app: 'osk', title: 'On-Screen Keyboard', icon: I + 'osk16.png', width: 620, height: 240, resizable: false,
      menu: [
        { label: '&File', items: function () { return [{ label: 'E&xit', action: function () { WM.close(win); } }]; } },
        { label: '&Keyboard', items: keyboardMenu },
        { label: '&Settings', items: settingsMenu },
        { label: '&Help', items: helpMenu }
      ],
      onClose: function () { teardown(); },
      build: function (body) { s.body = body; }
    });
    s.win = win;
    s.zNormal = win.el.style.zIndex;
    win.accel = function (e) {
      if (e.key === 'F1' && !e.altKey && !e.ctrlKey) { APPS.helpTopics('osk'); return true; }
      return false;
    };
    draw();
    top();
    document.addEventListener('mousedown', keepFocus, true);
    document.addEventListener('focusin', remember, true);
    document.addEventListener('keydown', scanKeyDown, true);
    document.addEventListener('keydown', lockKeys, true);
    document.addEventListener('keyup', lockKeys, true);
    startScan();
    WM.focus(win);
    UTILMAN.changed();
    return win;
  }

  function teardown() {
    if (!on) return;
    var s = on;
    on = null;
    document.removeEventListener('mousedown', keepFocus, true);
    document.removeEventListener('focusin', remember, true);
    document.removeEventListener('keydown', scanKeyDown, true);
    document.removeEventListener('keydown', lockKeys, true);
    document.removeEventListener('keyup', lockKeys, true);
    clearInterval(s.timerPad); clearTimeout(s.hoverT); clearInterval(s.scanT); clearInterval(s.padT);
    UTILMAN.changed();
  }

  function stop() {
    if (!on) return;
    if (on.pending) { on = null; return; }
    var w = on.win;
    if (w) WM.close(w); else teardown();
  }

  /* Always on Top keeps it above the windows, which have z-indexes of their own */
  function top() {
    if (!on || !on.win) return;
    on.win.el.style.zIndex = st.top ? '4400' : on.zNormal;
  }

  /* ---------- drawing the keys ---------- */

  function draw() {
    var s = on, body = s.body;
    body.innerHTML = '';
    s.keys = [];
    var keys = layout(st.enhanced, st.keys);
    var W = (st.enhanced ? 23 : 18.5) * U, H = 6.5 * U;
    var wrap = el('div', 'osk-wrap', body);
    wrap.style.width = W + 'px'; wrap.style.height = H + 'px';
    applyFont(wrap);
    s.wrap = wrap;
    keys.forEach(function (k) {
      var b = el('div', 'osk-key', wrap);
      b.style.left = Math.round(k.x * U) + 'px'; b.style.top = Math.round(k.y * U) + 'px';
      b.style.width = Math.round(k.w * U) - 2 + 'px'; b.style.height = Math.round(k.h * U) - 2 + 'px';
      var sp = el('span', 'osk-cap', b);
      if (k.win) { var im = el('img', null, sp); im.src = 'assets/ui/pumpkin16.png'; im.alt = ''; }
      else if (k.arrow) sp.className = 'osk-cap osk-arrow-' + k.arrow;
      else if (k.s && k.k !== k.s && !/^[a-z]$/.test(k.k)) {
        /* a key with two faces says both, the shifted one above */
        b.classList.add('two');
        el('span', 'osk-up', sp, k.s); el('span', 'osk-lo', sp, k.k);
      } else sp.textContent = k.label;
      k.el = b; k.cap = sp;
      b.onmousedown = function (e) { e.preventDefault(); e.stopPropagation(); };
      b.onclick = function (e) { if (st.mode !== 'scan') press(k); };
      b.onmouseenter = function () { b.classList.add('hot'); if (st.mode === 'hover') dwell(k); };
      b.onmouseleave = function () { b.classList.remove('hot'); if (s.hoverKey === k) { clearTimeout(s.hoverT); s.hoverKey = null; b.classList.remove('dwell'); } };
      s.keys.push(k);
    });
    /* the lights */
    s.leds = {};
    if (st.enhanced) {
      [['num', 'Num', 0, 0], ['caps', 'Caps', 0, 1], ['scroll', 'Scroll', 0, 2]].forEach(function (l) {
        var d = el('div', 'osk-led', wrap);
        d.style.left = Math.round(19 * U + l[3] * 35) + 'px'; d.style.top = '0px';
        el('i', null, d); el('span', null, d, l[1]);
        s.leds[l[0]] = d;
      });
    }
    paintState();
    fit(W, H);
  }

  function fit(W, H) {
    var s = on, w = s.win, body = s.body;
    var dx = W + 8 - body.clientWidth, dy = H + 8 - body.clientHeight;
    w.el.style.width = (w.el.offsetWidth + dx) + 'px';
    w.el.style.height = (w.el.offsetHeight + dy) + 'px';
    var x = Math.max(0, Math.round((SCREEN.w - w.el.offsetWidth) / 2)), y = SCREEN.h - 28 - w.el.offsetHeight - 6;
    if (!s.placed) { w.el.style.left = x + 'px'; w.el.style.top = Math.max(0, y) + 'px'; s.placed = true; }
    else if (parseInt(w.el.style.left, 10) + w.el.offsetWidth > SCREEN.w) w.el.style.left = Math.max(0, SCREEN.w - w.el.offsetWidth) + 'px';
    w.rect = { x: parseInt(w.el.style.left, 10), y: parseInt(w.el.style.top, 10), w: w.el.offsetWidth, h: w.el.offsetHeight };
  }

  function paintState() {
    var s = on;
    if (!s) return;
    s.keys.forEach(function (k) {
      var down = k.mod ? s.latch[k.mod] : k.lock === 'caps' ? s.caps : k.lock === 'num' ? s.num : k.lock === 'scroll' ? s.scroll : 0;
      k.el.classList.toggle('down', !!down);
      k.el.classList.toggle('locked', down === 2);
      if (k.k && /^[a-z]$/.test(k.k)) k.cap.textContent = k.label;
      if (k.pad) k.cap.textContent = s.num ? k.label : { Clear: '', Home: 'hm', ArrowUp: '', ArrowDown: '', ArrowLeft: '', ArrowRight: '', PageUp: 'pup', PageDown: 'pdn', End: 'end', Insert: 'ins', Delete: 'del' }[k.pad] || k.label;
    });
    ['num', 'caps', 'scroll'].forEach(function (n) { if (s.leds[n]) s.leds[n].classList.toggle('lit', !!s[n]); });
  }

  /* a lock key pressed on the real keyboard moves the lights with it */
  function lockKeys(e) {
    if (!on || !e.getModifierState || e.c2kSynth) return;
    if (e.key === 'CapsLock') on.caps = e.getModifierState('CapsLock');
    else if (e.key === 'NumLock') on.num = e.getModifierState('NumLock');
    else if (e.key === 'ScrollLock') on.scroll = e.getModifierState('ScrollLock');
    else return;
    paintState();
  }

  /* ---------- typing ---------- */

  /* where a key goes: the text box or control that had the keyboard before this window was
     pressed, else the body */
  function remember(e) {
    if (!on || !on.win) return;
    var t = e.target;
    if (t && t.nodeType === 1 && !on.win.el.contains(t)) on.target = t;
  }
  function targetNow() {
    var a = document.activeElement;
    if (a && a !== document.body && on.win && !on.win.el.contains(a)) return a;
    if (on.target && on.target.isConnected && !on.win.el.contains(on.target)) return on.target;
    return document.body;
  }

  /* A press on this window does not take the machine's keyboard window from the one that
     had it, and leaves it where it was in the stacking order. */
  function keepFocus(e) {
    if (!on || !on.win || !on.win.el.contains(e.target)) return;
    if (WM.focused !== on.win) on.prev = WM.focused;
    if (!st.top) on.zNormal = on.win.el.style.zIndex;
    setTimeout(function () {
      if (!on || !on.win) return;
      var p = on.prev;
      if (p && WM.list.indexOf(p) >= 0 && !p.minimized) WM.focus(p); else WM.blurAll();
      top();
    }, 0);
  }

  /* the key a picture stands for, with Shift, Caps Lock and Num Lock taken into account */
  function valueOf(k, shift) {
    var s = on;
    if (k.pad && !s.num) return k.pad;
    if (k.n) return k.n;
    if (k.k && /^[a-z]$/.test(k.k)) return (shift !== s.caps) ? k.s : k.k;
    return shift && k.s ? k.s : k.k;
  }

  function press(k) {
    var s = on;
    if (!s) return;
    if (st.click && window.SND) SND.tone([1000], 12);
    if (k.mod) { var m = k.mod; s.latch[m] = (s.latch[m] + 1) % 3; paintState(); return; }
    if (k.lock) { s[k.lock] = !s[k.lock]; paintState(); return; }
    var L = s.latch, o = { code: k.code, location: 0, shift: !!L.shift, ctrl: !!L.ctrl, alt: !!L.alt, meta: !!L.meta, repeat: false };
    o.key = valueOf(k, !!L.shift);
    if (k.code.indexOf('Numpad') === 0) o.location = 3;
    var t = targetNow();
    release();
    if (k.win || k.code.indexOf('Meta') === 0) { windows(o); return; }
    if (o.meta) { windows(o); return; }
    if (k.app) { var r = t.getBoundingClientRect(); var ev = WM.mouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: r.left + 4, clientY: r.top + 4, button: 2 }); t.dispatchEvent(ev); return; }
    send(t, o);
  }
  function send(t, o) {
    if (window.CPLFX && CPLFX.deliver) {
      CPLFX.deliver(t, o, 'keydown');
      CPLFX.deliver(t, o, 'keyup');
    }
    if (on) { on.last = { key: o.key, code: o.code }; }
  }
  /* the modifiers that were down for one key are let go; the locked ones stay */
  function release() {
    var L = on.latch, any = false;
    Object.keys(L).forEach(function (m) { if (L[m] === 1) { L[m] = 0; any = true; } });
    if (any) paintState();
  }
  /* the Windows key: Start by itself, and a few of its shortcuts with a letter */
  function windows(o) {
    if (/^(Meta)$/.test(o.key)) { if (window.StartMenu) StartMenu.toggle(); return; }
    var c = String(o.key).toLowerCase();
    if (c === 'u') UTILMAN.open();
    else if (c === 'r' && SHELL.runDialog) SHELL.runDialog();
    else if (c === 'e') APPS.run('file-explorer');
  }

  /* ---------- hovering ---------- */

  function dwell(k) {
    var s = on;
    clearTimeout(s.hoverT);
    s.hoverKey = k;
    k.el.classList.add('dwell');
    s.hoverT = setTimeout(function () {
      if (!on || on.hoverKey !== k) return;
      k.el.classList.remove('dwell');
      press(k);
      on.hoverKey = null;
      /* the key is typed once for each time the pointer comes to it */
    }, Math.round(st.hover * 1000));
  }

  /* ---------- scanning ---------- */

  /* Rows of the keyboard from the top; then the groups of four keys across the row; then
     the keys of the group. A key of the keyboard, or a game port button, picks the one lit. */
  function startScan() {
    var s = on;
    clearInterval(s.scanT);
    clearScan();
    watchPad();
    if (st.mode !== 'scan') { s.scan = null; return; }
    s.scan = { level: 0, i: 0, row: null, group: null };
    stepScan(true);
    s.scanT = setInterval(function () { stepScan(false); }, Math.round(st.scan * 1000));
  }
  function clearScan() {
    if (!on) return;
    on.keys.forEach(function (k) { k.el.classList.remove('scan'); });
    if (on.wrap) Array.prototype.forEach.call(on.wrap.querySelectorAll('.scan'), function (n) { n.classList.remove('scan'); });
  }
  function rowsOf() {
    var rows = {};
    on.keys.forEach(function (k) { (rows[k.row] = rows[k.row] || []).push(k); });
    return Object.keys(rows).map(Number).sort(function (a, b) { return a - b; }).map(function (r) {
      return rows[r].sort(function (a, b) { return a.x - b.x; });
    });
  }
  function groupsOf(row) {
    var out = [];
    for (var i = 0; i < row.length; i += 4) out.push(row.slice(i, i + 4));
    return out;
  }
  function litSet() {
    var sc = on.scan;
    if (sc.level === 0) return rowsOf()[sc.i % rowsOf().length];
    if (sc.level === 1) return groupsOf(sc.row)[sc.i % groupsOf(sc.row).length];
    return [sc.group[sc.i % sc.group.length]];
  }
  function stepScan(first) {
    var sc = on && on.scan;
    if (!sc) return;
    if (!first) sc.i++;
    clearScan();
    litSet().forEach(function (k) { k.el.classList.add('scan'); });
  }
  /* the pick: one level down, and at the key itself, press it and begin again */
  function pick() {
    var sc = on && on.scan;
    if (!sc) return false;
    var lit = litSet();
    if (sc.level === 0) { sc.row = lit; sc.level = 1; sc.i = 0; }
    else if (sc.level === 1) { sc.group = lit; sc.level = 2; sc.i = 0; }
    else { var k = lit[0]; sc.level = 0; sc.i = 0; sc.row = sc.group = null; press(k); }
    clearInterval(on.scanT);
    stepScan(true);
    on.scanT = setInterval(function () { stepScan(false); }, Math.round(st.scan * 1000));
    return true;
  }
  var KEYNAMES = { Spacebar: ' ', Enter: 'Enter', Insert: 'Insert', Home: 'Home', End: 'End', Delete: 'Delete' };
  function scanKeyDown(e) {
    if (!on || st.mode !== 'scan' || st.scanBy !== 'key' || e.c2kSynth || !(e.isTrusted || e.c2kReal)) return;
    if (e.key !== (KEYNAMES[st.scanKey] || st.scanKey) || e.repeat) return;
    e.preventDefault(); e.stopImmediatePropagation();
    pick();
  }
  /* a game port button, watched only while scanning is set to be picked with one */
  var padWas = false;
  function watchPad() {
    if (!on) return;
    clearInterval(on.padT);
    if (st.mode !== 'scan' || st.scanBy !== 'port' || !navigator.getGamepads) return;
    on.padT = setInterval(function () {
      var g = navigator.getGamepads(), down = false;
      for (var i = 0; i < g.length; i++) if (g[i]) g[i].buttons.forEach(function (b) { if (b.pressed) down = true; });
      if (down && !padWas) pick();
      padWas = down;
    }, 60);
  }

  /* ---------- the menus ---------- */

  function rebuild() { if (!on) return; save(); draw(); startScan(); top(); }

  function keyboardMenu() {
    return [
      { label: 'Enhanced Keyboard', checked: st.enhanced, action: function () { st.enhanced = true; rebuild(); } },
      { label: 'Standard Keyboard', checked: !st.enhanced, action: function () { st.enhanced = false; rebuild(); } },
      '-',
      { label: 'Regular Layout', checked: true, action: function () { } },
      { label: 'Block Layout', disabled: true },
      '-',
      { label: '101 keys', checked: st.keys === 101, action: function () { st.keys = 101; rebuild(); } },
      { label: '102 keys', checked: st.keys === 102, action: function () { st.keys = 102; rebuild(); } },
      { label: '106 keys', disabled: true }
    ];
  }
  function settingsMenu() {
    return [
      { label: 'Always on Top', checked: st.top, action: function () { st.top = !st.top; save(); top(); } },
      '-',
      { label: '&Use Click Sound', checked: st.click, action: function () { st.click = !st.click; save(); } },
      '-',
      { label: '&Typing Mode...', action: modeDialog },
      '-',
      { label: '&Font...', action: fontDialog }
    ];
  }
  function helpMenu() {
    return [
      { label: '&Help Topics', action: function () { APPS.helpTopics('osk'); } },
      '-',
      { label: '&About On-Screen Keyboard...', action: function () {
        APPS.dialog.quiet('About On-Screen Keyboard', 'Citrouille On-Screen Keyboard\nCitrouille Tarte 2000',
                          { icon: I + 'osk16.png', symbol: I + 'osk32.png' });
      } }
    ];
  }

  /* ---------- Typing Mode and Font ---------- */

  var SECS = ['0.2', '0.3', '0.4', '0.5', '0.6', '0.7', '0.8', '0.9', '1.0', '1.2', '1.5', '2.0', '2.5', '3.0', '4.0', '5.0'];
  function modeDialog() {
    var u = SHELL._ui, v = { mode: st.mode, hover: st.hover.toFixed(1), scan: st.scan.toFixed(1), scanBy: st.scanBy, scanKey: st.scanKey };
    return u.box('osk-mode', 'Typing Mode', I + 'osk16.png', 312, 290, function (d, w) {
      var c = CPANEL.controls(v, function () { });
      var rs = c.radios('mode', [['click', 'Click to select'], ['hover', 'Hover to select'], ['scan', 'Joystick or key to select']]);
      d.appendChild(rs[0]);
      d.appendChild(rs[1]);
      var r1 = u.row(u.text('Minimum time to hover:'), CPANEL.spacer(), c.combo('hover', SECS, 56), u.text('seconds'));
      r1.style.paddingLeft = '19px'; d.appendChild(r1);
      d.appendChild(rs[2]);
      var r2 = u.row(u.text('Scanning interval:'), CPANEL.spacer(), c.combo('scan', SECS, 56), u.text('seconds'));
      r2.style.paddingLeft = '19px'; d.appendChild(r2);
      var adv = u.button('Advanced...', function () { advancedDialog(v); });
      var r3 = u.row(CPANEL.spacer(), adv); r3.style.paddingLeft = '19px'; d.appendChild(r3);
      d.appendChild(el('div', 'sh-grow'));
      var ok = u.button('OK', function () {
        st.mode = v.mode; st.hover = parseFloat(v.hover); st.scan = parseFloat(v.scan); st.scanBy = v.scanBy; st.scanKey = v.scanKey;
        WM.close(w); save();
        if (on) { startScan(); }
      });
      d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      w.defButton = ok;
    });
  }
  function advancedDialog(v) {
    var u = SHELL._ui, o = { scanBy: v.scanBy, scanKey: v.scanKey };
    return u.box('osk-adv', 'Advanced Settings', I + 'osk16.png', 300, 190, function (d, w) {
      var c = CPANEL.controls(o, function () { });
      var g = CPANEL.group('Select with', d);
      g.style.cssText += ';display:flex;flex-direction:column;gap:6px;padding:8px 10px';
      var rs = c.radios('scanBy', [['port', 'Serial, parallel, or game port'], ['key', 'Keyboard key:']]);
      g.appendChild(rs[0]);
      g.appendChild(rs[1]);
      var r = u.row(c.combo('scanKey', ['Spacebar', 'Enter', 'Insert', 'Home', 'End', 'Delete'], 120));
      r.style.paddingLeft = '19px'; g.appendChild(r);
      d.appendChild(el('div', 'sh-grow'));
      var ok = u.button('OK', function () { v.scanBy = o.scanBy; v.scanKey = o.scanKey; WM.close(w); });
      d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      w.defButton = ok;
    });
  }
  function fontDialog() {
    var u = SHELL._ui, fx = ACCESSORIES.fonts;
    var v = { font: st.font, fstyle: st.fstyle, fsize: st.fsize };
    return u.box('osk-font', 'Font', I + 'osk16.png', 320, 232, function (d, w) {
      var c = CPANEL.controls(v, function () { paint(); });
      d.appendChild(u.text('Font:'));
      d.appendChild(c.combo('font', fx.list.map(function (f) { return [f.name, f.name]; }), 200));
      d.appendChild(u.text('Font style:'));
      d.appendChild(c.combo('fstyle', ['Regular', 'Bold'], 120));
      d.appendChild(u.text('Size:'));
      d.appendChild(c.combo('fsize', [8, 9, 10, 11, 12].map(function (n) { return [n, String(n)]; }), 80));
      var sample = el('div', 'osk-sample', d, 'AaBbYyZz');
      function paint() {
        var f = null; fx.list.forEach(function (x) { if (x.name === v.font) f = x; });
        var px = fx.ptToPx(v.fsize);
        sample.style.fontFamily = f ? fx.familiesAtPx(f, px) : '';
        sample.style.fontSize = px + 'px'; sample.style.fontWeight = v.fstyle === 'Bold' ? '700' : '400';
      }
      paint();
      d.appendChild(el('div', 'sh-grow'));
      var ok = u.button('OK', function () { st.font = v.font; st.fstyle = v.fstyle; st.fsize = v.fsize; WM.close(w); if (on) { rebuild(); } else save(); });
      d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      w.defButton = ok;
    });
  }

  /* ---------- styles ---------- */

  function injectCss() {
    if (document.getElementById('osk-css')) return;
    var s = document.createElement('style');
    s.id = 'osk-css';
    var RAISED = 'inset -1px -1px 0 #404040,inset 1px 1px 0 #fff,inset -2px -2px 0 #808080,inset 2px 2px 0 #D4D0C8';
    var SUNK = 'inset 1px 1px 0 #404040,inset -1px -1px 0 #fff,inset 2px 2px 0 #808080,inset -2px -2px 0 #D4D0C8';
    s.textContent =
      '.osk-wrap{position:absolute;left:4px;top:4px;background:#D4D0C8}' +
      '.osk-key{position:absolute;background:#D4D0C8;box-shadow:' + RAISED + ';display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap}' +
      '.osk-key.down{box-shadow:' + SUNK + ';background:#C0C0C0}' +
      '.osk-key.locked .osk-cap{text-decoration:underline}' +
      '.osk-key.hot{background:#fff}' +
      '.osk-key.dwell{background:#ffff80}' +
      '.osk-key.scan{background:#0A246A;color:#fff}' +
      '.osk-cap{display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:14px}' +
      '.osk-key.two .osk-cap{line-height:12px}' +
      '.osk-up,.osk-lo{display:block;height:12px}' +
      '.osk-cap img{display:block}' +
      '.osk-cap[class*="osk-arrow-"]{width:0;height:0;border:4px solid transparent}' +
      '.osk-arrow-up{border-bottom:5px solid currentColor!important;border-top-width:0!important}' +
      '.osk-arrow-down{border-top:5px solid currentColor!important;border-bottom-width:0!important}' +
      '.osk-arrow-left{border-right:5px solid currentColor!important;border-left-width:0!important}' +
      '.osk-arrow-right{border-left:5px solid currentColor!important;border-right-width:0!important}' +
      '.osk-led{position:absolute;width:35px;height:24px;display:flex;flex-direction:column;align-items:center;gap:1px;line-height:14px}' +
      '.osk-led i{display:block;width:7px;height:7px;background:#404040;box-shadow:inset 1px 1px 0 #808080}' +
      '.osk-led.lit i{background:#00FF00;box-shadow:inset 1px 1px 0 #008000}' +
      '.osk-sample{height:44px;background:#fff;border:2px solid transparent;border-image:var(--sunken-edge);padding:6px;display:flex;align-items:center;justify-content:center}';
    document.head.appendChild(s);
  }
  injectCss();

  /* ---------- the program ---------- */

  APPS.registry.osk = {
    label: 'On-Screen Keyboard', icon: I + 'osk32.png', icon16: I + 'osk16.png',
    exe: 'osk.exe', size: 104, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Accessibility',
    comment: 'Types with a keyboard shown on the screen',
    run: function () { return start(); }
  };
  UTILMAN.register('osk', {
    label: 'On-Screen Keyboard', icon16: I + 'osk16.png',
    running: isRunning, start: function () { start(); }, stop: stop
  });

  return {
    start: start, stop: stop, running: isRunning, settings: function () { return st; },
    state: function () { return on; }, press: press, key: function (code) {
      var f = null; if (on) on.keys.forEach(function (k) { if (k.code === code) f = k; }); return f;
    },
    set: function (o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; }); save(); if (on) rebuild(); },
    pick: pick, modeDialog: modeDialog, fontDialog: fontDialog, reset: function () { st = defaults(); save(); }
  };
})();
