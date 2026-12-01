/* Citrouille Tarte 2000 - Magnifier (magnify.exe)

   Modelled on Windows 2000's Magnifier. It makes a window that shows a magnified part of
   the screen, docked at the top of the screen until it is dragged elsewhere, and a dialog,
   Magnifier Settings, for the magnification level (1 to 9), what the view follows (the
   mouse pointer, the keyboard focus, the text being edited) and how it is presented
   (invert colours, start minimised, show Magnifier). A docked view takes its strip off the
   work area, so maximised windows fit below it, as they did for the real one. It can be
   docked to any side, floated, resized by its free edge and dragged by its inside, where
   the pointer is a hand.

   How the picture is made. The page cannot read its own pixels, so the view is a copy of
   the screen's markup in an iframe of the same page, with the same style sheets, magnified
   by CSS zoom (the pixel fonts and sprites are whole-pixel shapes, so a zoom of 2 to 9 stays
   exactly as sharp as the screen is). The copy is made again, at most a dozen times a
   second, when something on the screen has changed (a MutationObserver, and scrolling,
   typing and form changes), and the iframe only slides when the pointer moves. A copy
   cannot know :hover or :active, which are the browser's, nor a caret, so the pointer is
   drawn into the view from the machine's own pointer pictures, and so is the caret. The view
   is the screen without itself. Colours are inverted with a CSS filter. */

var MAGNIFY = (function () {

  var I = 'assets/icons/';
  var KEY = 'c2k.magnify';
  var BAR = 28;                       /* the taskbar */
  var EDGE = 3;                       /* the frame round the view */

  function defaults() {
    return { level: 2, mouse: true, focus: true, text: true, invert: false, minimized: false, show: true,
             dock: 'top', size: 150, x: 120, y: 120, w: 400, h: 200 };
  }
  var st = defaults();
  function load() {
    st = defaults();
    try {
      var got = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (got) Object.keys(st).forEach(function (k) { if (got[k] !== undefined && got[k] !== null) st[k] = got[k]; });
    } catch (e) { }
    st.level = Math.max(1, Math.min(9, st.level | 0)) || 2;
    if (['top', 'bottom', 'left', 'right', 'float'].indexOf(st.dock) < 0) st.dock = 'top';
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
  function screenEl() { return document.getElementById('screen'); }

  /* ---------- the state of the running program ---------- */

  var on = null;      /* { win, view, clip, frame, ... } while Magnifier runs */

  /* A dialog closed without its own close handler (a script that shuts every window) takes
     the program down with it */
  function alive() {
    if (on && !on.pending && (!on.win || WM.list.indexOf(on.win) < 0)) { teardown(); UTILMAN.changed(); }
  }
  function isRunning() { alive(); return !!on; }

  /* ---------- the work area ---------- */

  /* A docked view reduces the work area: the screen's variables say by how much on each
     side, and the rules below read them for maximised windows and the desktop. */
  function workArea() {
    var s = screenEl().style, d = st.show && on ? st.dock : 'float', n = st.size;
    s.setProperty('--wa-t', d === 'top' ? n + 'px' : '0px');
    s.setProperty('--wa-b', d === 'bottom' ? n + 'px' : '0px');
    s.setProperty('--wa-l', d === 'left' ? n + 'px' : '0px');
    s.setProperty('--wa-r', d === 'right' ? n + 'px' : '0px');
    screenEl().classList.toggle('mg-docked', !!(on && st.show && st.dock !== 'float'));
    /* a maximised window and the windows' own size follow the rules; the desktop's icons
       are laid out again for the smaller area */
    if (window.SHELL && SHELL.deskFit) SHELL.deskFit();
    WM.list.forEach(function (w) { if (w.maximized && w.onResize) w.onResize(w); });
  }

  /* where the view is, in the screen's own pixels */
  function rect() {
    var W = SCREEN.w, H = SCREEN.h - BAR, n = st.size;
    if (st.dock === 'top') return { x: 0, y: 0, w: W, h: n };
    if (st.dock === 'bottom') return { x: 0, y: H - n, w: W, h: n };
    if (st.dock === 'left') return { x: 0, y: 0, w: n, h: H };
    if (st.dock === 'right') return { x: W - n, y: 0, w: n, h: H };
    return { x: st.x, y: st.y, w: st.w, h: st.h };
  }

  function place() {
    if (!on) return;
    var r = rect(), v = on.view;
    v.style.display = st.show ? '' : 'none';
    v.style.left = r.x + 'px'; v.style.top = r.y + 'px';
    v.style.width = r.w + 'px'; v.style.height = r.h + 'px';
    on.clip.style.width = (r.w - EDGE * 2) + 'px'; on.clip.style.height = (r.h - EDGE * 2) + 'px';
    v.className = 'mg-view mg-' + st.dock + (st.invert ? ' mg-inv' : '');
    ['n', 's', 'e', 'w', 'se'].forEach(function (k) {
      on.edges[k].style.display = edgeFor(k) ? '' : 'none';
    });
    on.size = { w: r.w - EDGE * 2, h: r.h - EDGE * 2 };
    workArea();
    slide();
  }
  /* a docked view is resized by the edge on the inside, a floating one by every edge */
  function edgeFor(k) {
    if (st.dock === 'float') return true;
    return { top: 's', bottom: 'n', left: 'e', right: 'w' }[st.dock] === k;
  }

  /* ---------- the copy ---------- */

  var SIGNATURE = '';
  function headSignature() {
    var s = '';
    Array.prototype.forEach.call(document.head.children, function (n) {
      s += n.tagName + (n.href || '') + (n.firstChild && n.firstChild.length || 0) + ';';
    });
    return s;
  }
  function syncHead(doc) {
    var sig = headSignature();
    if (sig === SIGNATURE) return false;
    SIGNATURE = sig;
    var h = doc.head;
    while (h.firstChild) h.removeChild(h.firstChild);
    Array.prototype.forEach.call(document.head.children, function (n) {
      if (n.tagName === 'LINK' && /stylesheet/i.test(n.rel) || n.tagName === 'STYLE') h.appendChild(doc.importNode(n, true));
    });
    var own = doc.createElement('style');
    own.textContent = 'html,body{margin:0;padding:0;overflow:hidden;background:#000}';
    h.appendChild(own);
    return true;
  }
  /* the markup's own state that a copy does not carry: the root's classes and its
     variables, what was typed, which box is ticked, what a canvas shows, how far a pane is
     scrolled (set once the copy is in the page, where scrolling means something) */
  function pairs(a, b, scroll, skip) {
    if (a === skip) return;
    var tag = a.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') { if (b.value !== a.value) b.value = a.value; b.checked = a.checked; }
    else if (tag === 'SELECT') b.selectedIndex = a.selectedIndex;
    else if (tag === 'CANVAS') { try { b.getContext('2d').drawImage(a, 0, 0); } catch (e) { } }
    if (a.scrollTop || a.scrollLeft) scroll.push([b, a.scrollTop, a.scrollLeft]);
    var x = a.firstElementChild, y = b.firstElementChild;
    while (x && y) {
      if (x === skip) { x = x.nextElementSibling; continue; }
      pairs(x, y, scroll, skip);
      x = x.nextElementSibling; y = y.nextElementSibling;
    }
  }

  var lastCopy = 0;
  function copy() {
    if (!on || !on.ready || !st.show) return;
    lastCopy = Date.now();
    var doc = on.frame.contentDocument, scr = screenEl();
    syncHead(doc);
    var root = document.documentElement, dr = doc.documentElement;
    dr.className = root.className; dr.setAttribute('style', root.getAttribute('style') || '');
    Array.prototype.forEach.call(root.attributes, function (a) { if (/^data-/.test(a.name)) dr.setAttribute(a.name, a.value); });
    var c = scr.cloneNode(true), mv = c.querySelector('#magview');
    if (mv) mv.parentNode.removeChild(mv);
    c.style.zoom = ''; c.style.transform = 'none'; c.style.position = 'absolute'; c.style.left = '0'; c.style.top = '0';
    c.removeAttribute('drawable');
    var scroll = [];
    pairs(scr, c, scroll, on.view);
    var old = on.wrap.firstChild;
    var next = on.wrap.cloneNode(false);
    next.appendChild(doc.adoptNode ? doc.adoptNode(c) : c);
    on.body.replaceChild(next, on.wrap);
    on.wrap = next;
    scroll.forEach(function (s) { s[0].scrollTop = s[1]; s[0].scrollLeft = s[2]; });
    slide();
  }

  var timer = 0;
  function dirty() {
    if (!on || timer) return;
    var wait = Math.max(0, 80 - (Date.now() - lastCopy));
    timer = setTimeout(function () { timer = 0; copy(); }, wait);
  }

  /* ---------- what the view follows ---------- */

  var pointer = { cx: 0, cy: 0, over: null, seen: false }, centre = { x: SCREEN.w / 2, y: SCREEN.h / 2 };

  function toScreen(e) {
    var r = screenEl().getBoundingClientRect(), k = WM.screenScale();
    return { x: Math.floor((e.clientX - r.left) / k), y: Math.floor((e.clientY - r.top) / k) };
  }
  function pointerNow() {
    if (document.pointerLockElement && window.CPLFX && CPLFX.pointerAt) return CPLFX.pointerAt();
    return toScreen({ clientX: pointer.cx, clientY: pointer.cy });
  }
  function elementBox(t) {
    var r = t.getBoundingClientRect(), s = screenEl().getBoundingClientRect(), k = WM.screenScale();
    return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k };
  }
  function followMouse() {
    if (!on || !st.mouse || !(pointer.seen || document.pointerLockElement)) return;
    var p = pointerNow();
    centre = { x: p.x, y: p.y };
    slide();
  }
  function followFocus() {
    if (!on || !st.focus) return;
    var a = document.activeElement;
    if (!a || a === document.body || !a.closest || !a.closest('#screen') || a.closest('#magview')) return;
    var b = elementBox(a);
    if (!b.w || !b.h) return;
    centre = { x: Math.round(b.x + b.w / 2), y: Math.round(b.y + b.h / 2) };
    slide();
  }
  function followText() {
    if (!on || !st.text || !window.CPLFX || !CPLFX.caretAt) return;
    var c = CPLFX.caretAt();
    if (!c || !c.shown) return;
    centre = { x: c.x, y: Math.round(c.y + c.h / 2) };
    on.caret = c;
    slide();
  }

  /* Where the copy sits in the view so that the centre of interest is in the middle of it,
     whole source pixels, kept inside the screen */
  function slide() {
    if (!on || !on.wrap) return;
    var N = st.level, vw = on.size.w / N, vh = on.size.h / N;
    var sx = Math.round(centre.x - vw / 2), sy = Math.round(centre.y - vh / 2);
    sx = Math.max(0, Math.min(SCREEN.w - Math.floor(vw), sx));
    sy = Math.max(0, Math.min(SCREEN.h - Math.floor(vh), sy));
    on.src = { x: sx, y: sy };
    var w = on.wrap.style;
    w.zoom = N; w.left = (-sx) + 'px'; w.top = (-sy) + 'px';
    drawCursor();
  }

  /* the pointer and the caret, drawn over the copy at the magnified size */
  function cursorImage() {
    var p = pointerNow(), t = pointer.over;
    var cur = t && t.isConnected ? getComputedStyle(t).cursor : '';
    var m = /url\("?([^")]+)"?\)\s*(\d+)\s+(\d+)/.exec(cur || '');
    if (m) return { src: m[1], hx: +m[2], hy: +m[3], k: +((/@(\d)x/.exec(m[1]) || [0, 1])[1]) };
    return { src: 'assets/cursors/arrow.png', hx: 0, hy: 0, k: 1 };
  }
  function drawCursor() {
    if (!on || !on.src) return;
    var N = st.level, p = pointerNow(), c = cursorImage(), im = on.pointerImg;
    if (im.getAttribute('src') !== c.src) im.setAttribute('src', c.src);
    var w = im.naturalWidth ? im.naturalWidth / c.k : 0;
    im.style.width = w ? w * N + 'px' : '';
    im.style.left = ((p.x - Math.round(c.hx / c.k) - on.src.x) * N) + 'px';
    im.style.top = ((p.y - Math.round(c.hy / c.k) - on.src.y) * N) + 'px';
    var nativeShown = !!screenEl().querySelector('.fx-pointer');
    im.style.display = nativeShown ? 'none' : '';
    var k = on.caret;
    if (k && st.text && document.activeElement && document.activeElement.isConnected) {
      on.caretBar.style.display = '';
      on.caretBar.style.left = ((k.x - on.src.x) * N) + 'px'; on.caretBar.style.top = ((k.y - on.src.y) * N) + 'px';
      on.caretBar.style.width = N + 'px'; on.caretBar.style.height = (k.h * N) + 'px';
    } else on.caretBar.style.display = 'none';
  }

  /* ---------- starting and stopping ---------- */

  function build() {
    var scr = screenEl();
    var view = el('div', 'mg-view', scr);
    view.id = 'magview';
    var clip = el('div', 'mg-clip', view);
    var frame = el('iframe', 'mg-frame', clip);
    frame.setAttribute('tabindex', '-1');
    var pointerImg = el('img', 'mg-pointer', clip); pointerImg.alt = '';
    var caretBar = el('div', 'mg-caret', clip);
    var edges = {};
    ['n', 's', 'e', 'w', 'se'].forEach(function (k) {
      edges[k] = el('div', 'mg-edge r-' + k, view);
      sizing(edges[k], k);
    });
    on = { view: view, clip: clip, frame: frame, pointerImg: pointerImg, caretBar: caretBar, edges: edges,
           ready: false, wrap: null, body: null, size: { w: 1, h: 1 }, src: null, caret: null, observer: null };
    dragging(clip);

    /* the iframe is an empty page of the same origin; its style sheets arrive from the same
       files, so the copy waits for them */
    var doc = frame.contentDocument;
    doc.open(); doc.write('<!DOCTYPE html><html><head></head><body></body></html>'); doc.close();
    on.body = doc.body;
    on.wrap = doc.createElement('div');
    on.wrap.style.cssText = 'position:absolute;width:' + SCREEN.w + 'px;height:' + SCREEN.h + 'px';
    on.body.appendChild(on.wrap);
    SIGNATURE = '';
    syncHead(doc);
    var links = Array.prototype.slice.call(doc.head.querySelectorAll('link'));
    var left = links.length;
    function one() { if (--left <= 0) ready(); }
    if (!left) ready();
    links.forEach(function (l) { l.addEventListener('load', one); l.addEventListener('error', one); });
    function ready() {
      if (!on || on.frame !== frame) return;
      var go = function () { if (on && on.frame === frame) { on.ready = true; copy(); } };
      if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(go); else go();
    }
    if (window.MutationObserver) {
      on.observer = new MutationObserver(function (list) {
        alive();
        if (!on) return;
        for (var i = 0; i < list.length; i++) {
          var r = list[i], t = r.target, n = t.nodeType === 1 ? t : t.parentNode;
          if (n && n.closest && n.closest('#magview')) continue;
          /* the view itself, and the invisible measuring box the caret is placed with */
          var moved = r.addedNodes[0] || r.removedNodes[0];
          if (r.type === 'childList' && moved && (moved.id === 'magview' || (moved.style && moved.style.visibility === 'hidden'))) continue;
          dirty(); return;
        }
      });
      on.observer.observe(scr, { childList: true, subtree: true, attributes: true, characterData: true });
    }
    on.poll = setInterval(function () { dirty(); }, 600);
  }

  function teardown() {
    if (!on) return;
    clearInterval(on.poll); clearTimeout(timer); timer = 0;
    if (on.observer) on.observer.disconnect();
    if (on.view.parentNode) on.view.parentNode.removeChild(on.view);
    var win = on.win;
    on = null;
    SIGNATURE = '';
    workArea();
    return win;
  }

  /* the first start shows the notice the real one did, then the dialog and the view */
  function start(o) {
    alive();
    if (on) { if (on.win) { WM.restore(on.win); WM.focus(on.win); } return on.win; }
    load();
    on = { win: null, pending: true };
    UTILMAN.notice({
      id: 'magnify-note', title: 'Citrouille Magnifier', icon: I + 'magnify16.png', symbol: I + 'magnify32.png',
      key: 'c2k.magnify.note', height: 158,
      text: 'Citrouille Magnifier is intended to provide a minimum level of functionality for users with slight visual impairments. Most users with visual impairments will need a magnification utility with higher functionality for daily use.',
      done: function () { if (on && on.pending) go(o); }
    });
    return on.win;
  }
  function go(o) {
    on = null;
    build();
    on.win = dialog();
    place();
    followMouse();
    if (st.minimized && !(o && o.restore)) WM.minimize(on.win);
    UTILMAN.changed();
  }

  function stop() {
    if (!on) return;
    if (on.pending) { on = null; return; }
    var win = teardown();
    if (win) WM.close(win);
    UTILMAN.changed();
  }

  /* ---------- Magnifier Settings ---------- */

  function dialog() {
    var u = SHELL._ui, win;
    win = u.box('magnify', 'Magnifier Settings', I + 'magnify16.png', 252, 292, function (d, w) {
      var c = CPANEL.controls(st, function () { save(); apply(); });
      var top = u.row(u.text('Magnification level:'), CPANEL.spacer(),
                      c.combo('level', [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return [n, String(n)]; }), 62));
      d.appendChild(top);
      var g1 = CPANEL.group('Tracking', d);
      g1.style.cssText += ';display:flex;flex-direction:column;gap:4px;padding:6px 10px 8px';
      g1.appendChild(c.check('Follow mouse cursor', 'mouse'));
      g1.appendChild(c.check('Follow keyboard focus', 'focus'));
      g1.appendChild(c.check('Follow text editing', 'text'));
      var g2 = CPANEL.group('Presentation', d);
      g2.style.cssText += ';display:flex;flex-direction:column;gap:4px;padding:6px 10px 8px';
      g2.appendChild(c.check('Invert colours', 'invert'));
      g2.appendChild(c.check('Start Minimised', 'minimized'));
      g2.appendChild(c.check('Show Magnifier', 'show'));
      w.mg = { controls: c };
      var spare = el('div', 'sh-grow', d);
      var exit = u.button('Exit', function () { WM.close(w); });
      d.appendChild(u.btnRow(u.button('Help', function () { APPS.helpTopics('magnify'); }), exit));
      w.defButton = exit;
      w.onEscape = function () { WM.minimize(w); };
    }, { onClose: function () { if (on && on.win) { on.win = null; teardown(); UTILMAN.changed(); } } });
    win.app = 'magnify';
    win.accel = function (e) {
      if (e.key === 'F1' && !e.altKey && !e.ctrlKey) { APPS.helpTopics('magnify'); return true; }
      return false;
    };
    return win;
  }

  /* a change in the dialog takes effect at once */
  function apply() {
    if (!on) return;
    place();
    followMouse(); followFocus();
    dirty();
  }

  /* ---------- dragging and sizing the view ---------- */

  function dragging(clip) {
    clip.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      var s0 = toScreen(e), r0 = rect(), moved = false;
      function mv(ev) {
        var p = toScreen(ev);
        if (!moved && Math.abs(p.x - s0.x) + Math.abs(p.y - s0.y) < 4) return;
        moved = true;
        var nx = r0.x + p.x - s0.x, ny = r0.y + p.y - s0.y;
        /* near an edge it docks there, elsewhere it floats where it is dropped */
        var W = SCREEN.w, H = SCREEN.h - BAR, dock = 'float', size = st.size;
        if (p.y < 14) dock = 'top'; else if (p.y > H - 14) dock = 'bottom';
        else if (p.x < 14) dock = 'left'; else if (p.x > W - 14) dock = 'right';
        if (dock === 'float') {
          var w = st.dock === 'float' ? st.w : Math.min(400, W - 20), h = st.dock === 'float' ? st.h : Math.min(200, H - 20);
          if (st.dock !== 'float') { nx = p.x - Math.round(w / 2); ny = p.y - 10; }
          st.w = w; st.h = h; st.x = Math.max(0, Math.min(W - 60, nx)); st.y = Math.max(0, Math.min(H - 40, ny));
        }
        st.dock = dock;
        place();
      }
      function up() {
        document.removeEventListener('mousemove', mv, true);
        document.removeEventListener('mouseup', up, true);
        if (moved) { save(); dirty(); }
      }
      document.addEventListener('mousemove', mv, true);
      document.addEventListener('mouseup', up, true);
    });
  }
  function sizing(edge, k) {
    edge.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault(); e.stopPropagation();
      var s0 = toScreen(e), r0 = rect(), W = SCREEN.w, H = SCREEN.h - BAR;
      function mv(ev) {
        var p = toScreen(ev), dx = p.x - s0.x, dy = p.y - s0.y;
        if (st.dock === 'float') {
          var x = r0.x, y = r0.y, w = r0.w, h = r0.h;
          if (k.indexOf('e') >= 0) w = r0.w + dx;
          if (k.indexOf('s') >= 0) h = r0.h + dy;
          if (k === 'w') { x = r0.x + dx; w = r0.w - dx; }
          if (k === 'n') { y = r0.y + dy; h = r0.h - dy; }
          st.x = x; st.y = y; st.w = Math.max(60, w); st.h = Math.max(40, h);
        } else {
          var n = { top: r0.h + dy, bottom: r0.h - dy, left: r0.w + dx, right: r0.w - dx }[st.dock];
          st.size = Math.max(40, Math.min((st.dock === 'top' || st.dock === 'bottom' ? H : W) - 60, n));
        }
        place();
      }
      function up() {
        document.removeEventListener('mousemove', mv, true);
        document.removeEventListener('mouseup', up, true);
        save(); dirty();
      }
      document.addEventListener('mousemove', mv, true);
      document.addEventListener('mouseup', up, true);
    });
  }

  /* ---------- tracking events ---------- */

  /* only the place is noted while Magnifier is not running; it is turned into the screen's
     own pixels when the view needs it */
  window.addEventListener('mousemove', function (e) {
    if (!(e.isTrusted || e.c2kReal)) return;
    pointer.cx = e.clientX; pointer.cy = e.clientY; pointer.seen = true;
    if (e.target && e.target.nodeType === 1) pointer.over = e.target;
    if (!on || !on.src) return;
    var t = e.target;
    if (t && t.closest && t.closest('#magview')) drawCursor(); else followMouse();
  }, true);
  document.addEventListener('focusin', function () { if (on) setTimeout(followFocus, 0); }, true);
  ['keyup', 'input', 'mouseup', 'selectionchange'].forEach(function (t) {
    document.addEventListener(t, function () { if (on) setTimeout(followText, 0); }, true);
  });
  ['input', 'change', 'scroll', 'keydown', 'keyup', 'mouseup'].forEach(function (t) {
    document.addEventListener(t, function () { dirty(); }, true);
  });

  /* ---------- styles ---------- */

  function injectCss() {
    if (document.getElementById('mg-css')) return;
    var s = document.createElement('style');
    s.id = 'mg-css';
    s.textContent =
      /* the work area: a docked view takes its strip off the top, bottom, left or right */
      '#screen.mg-docked .window.max{left:var(--wa-l,0px)!important;top:var(--wa-t,0px)!important;' +
        'width:calc(var(--scr-w) - var(--wa-l,0px) - var(--wa-r,0px))!important;' +
        'height:calc(var(--scr-h) - 28px - var(--wa-t,0px) - var(--wa-b,0px))!important}' +
      '#screen.mg-docked #desktop{left:var(--wa-l,0px);top:var(--wa-t,0px);' +
        'width:calc(var(--scr-w) - var(--wa-l,0px) - var(--wa-r,0px));' +
        'height:calc(var(--scr-h) - 28px - var(--wa-t,0px) - var(--wa-b,0px));background-position:calc(0px - var(--wa-l,0px)) calc(0px - var(--wa-t,0px))}' +
      '.mg-view{position:absolute;z-index:4500;background:var(--face);padding:3px;' +
        'box-shadow:inset 1px 1px 0 var(--hilite),inset -1px -1px 0 var(--dark),inset -2px -2px 0 var(--shadow)}' +
      '.mg-clip{position:absolute;left:3px;top:3px;overflow:hidden;background:#000}' +
      '.mg-frame{position:absolute;left:0;top:0;width:100%;height:100%;border:0;pointer-events:none;background:#000}' +
      '.mg-pointer{position:absolute;pointer-events:none;image-rendering:pixelated}' +
      '.mg-caret{position:absolute;pointer-events:none;background:#fff;mix-blend-mode:difference;display:none}' +
      '.mg-inv .mg-frame,.mg-inv .mg-pointer{filter:invert(1)}' +
      /* the hand over the view, for dragging it */
      '#screen:not(.busy):not(.tracking-move):not(.tracking-size) .mg-clip{cursor:url(assets/cursors/hand.png) 5 0,pointer}' +
      '.cur2 #screen:not(.busy):not(.tracking-move):not(.tracking-size) .mg-clip{cursor:url(assets/cursors/hand@2x.png) 10 0,pointer}' +
      '.cur3 #screen:not(.busy):not(.tracking-move):not(.tracking-size) .mg-clip{cursor:url(assets/cursors/hand@3x.png) 15 0,pointer}' +
      '.mg-view .mg-edge{position:absolute;z-index:2}' +
      '.mg-view .mg-edge.r-n{left:3px;right:3px;top:0;bottom:auto;width:auto;height:3px}' +
      '.mg-view .mg-edge.r-s{left:3px;right:3px;bottom:0;top:auto;width:auto;height:3px}' +
      '.mg-view .mg-edge.r-w{top:3px;bottom:3px;left:0;right:auto;height:auto;width:3px}' +
      '.mg-view .mg-edge.r-e{top:3px;bottom:3px;right:0;left:auto;height:auto;width:3px}' +
      '.mg-view .mg-edge.r-se{right:0;bottom:0;left:auto;top:auto;width:6px;height:6px}';
    document.head.appendChild(s);
  }
  injectCss();

  /* ---------- the program ---------- */

  APPS.registry.magnify = {
    label: 'Magnifier', icon: I + 'magnify32.png', icon16: I + 'magnify16.png',
    exe: 'magnify.exe', size: 76, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Accessibility',
    comment: 'Enlarges part of the screen for people with low vision',
    run: function () { return start(); }
  };
  UTILMAN.register('magnify', {
    label: 'Magnifier', icon16: I + 'magnify16.png',
    running: isRunning,
    start: function () { return start({ restore: false }); },
    stop: stop
  });

  return {
    start: start, stop: stop, running: isRunning, settings: function () { return st; }, apply: apply,
    state: function () { return on; }, copy: copy, place: place, rect: rect, reset: function () { st = defaults(); save(); },
    set: function (o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; }); save(); apply(); }
  };
})();
