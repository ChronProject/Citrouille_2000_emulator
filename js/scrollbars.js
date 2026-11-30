/* Citrouille Tarte 2000 - scroll bars drawn by hand
   win2k.css draws the classic scroll bar with ::-webkit-scrollbar rules. Chrome and Edge
   follow them; Firefox ignores them and shows its own thin bar instead. In a browser that
   cannot do it, this file draws the same bar itself, out of ordinary boxes that carry the
   same declarations as the CSS one (see "scroll bars drawn by js/scrollbars.js" in
   win2k.css), so the two come out alike to the pixel.

   How a pane gets its bars:
   - Every element on the screen whose overflow is auto or scroll is watched, including
     ones made later: a MutationObserver looks at whatever is added or changed.
   - Its own scroll bar is hidden (scrollbar-width:none). It still scrolls with the wheel
     and the keyboard.
   - A real scroll bar takes its room out of the pane, between the border and the content.
     Here the right border (or the bottom one) is made 16px wider instead. The content and
     clientWidth narrow exactly as they would for a real bar, and the pane's sunken edge,
     which is a border-image, is told to keep its own width, so it is still drawn round
     the outside with the bar inside it, the way Windows draws a client edge.
   - The bar is laid over that extra border. It is a sibling placed just after the pane,
     absolutely positioned in the same containing block, so it moves, stacks and clips
     with the pane. It cannot go inside the pane: the pane clips its children to the
     padding box, and the bar lies outside that.
   - The bars appear the way Edge decides: always for overflow:scroll, and for
     overflow:auto only when the content does not fit, taking into account that one bar
     can make the other necessary.

   The thumb is sized and placed by the formula Edge uses for the CSS bar (measured: the
   thumb is the track times the visible part, rounded, but never under 17px; it moves on
   whole pixels, rounded down), so the two bars agree at 1x. Edge works its geometry out
   in device pixels, so at 2x and above its thumb can land on half a pixel of the screen;
   this one stays on whole pixels of the 800x600 screen, like everything else on it.

   Pressing behaves as in Windows 2000: an arrow scrolls a line and repeats while held,
   popping back up while the pointer is off it; the track pages towards the pointer and
   repeats until the thumb reaches it; the thumb can be dragged, and springs back if the
   pointer strays too far from the bar. The wheel over the bar scrolls the pane.

   Forcing it on in Chrome or Edge, for testing: add jsbars to the dev options
   (index.html#dev:jsbars or #dev:jsbars,notepad), or set localStorage c2k.jsbars to 1. */

var SCROLLBARS = (function () {

  var SIZE = 16;              /* the bar's thickness, and the length of each arrow button */
  var MIN_THUMB = 17;         /* the shortest thumb, as Edge draws the CSS one */
  var FIRST_DELAY = 250;      /* a held arrow or track waits this long before it repeats */
  var REPEAT_DELAY = 50;      /* and then repeats this often */
  var SCREEN_W = 800;

  /* A part of a bar answers for the pane it belongs to, so code that asks whether a press
     landed inside a pane (a drop-down list deciding whether to close) counts its bars as
     part of it. Anything else is returned as it is. */
  function owner(node) {
    for (var n = node; n; n = n.parentNode) {
      if (n.__jsbFor) return n.__jsbFor;
    }
    return node;
  }

  function wanted() {
    var forced = /(^|[#:,])jsbars($|[,&])/.test(decodeURIComponent(location.hash || ''));
    try { if (localStorage.getItem('c2k.jsbars') === '1') forced = true; } catch (e) { }
    if (forced) return true;
    try { return !CSS.supports('selector(::-webkit-scrollbar)'); } catch (e2) { return true; }
  }

  var screenEl = document.getElementById('screen');
  if (!screenEl || typeof MutationObserver === 'undefined' || !wanted()) {
    return { active: false, owner: owner, refresh: function () { }, bars: function () { return null; } };
  }

  var recs = [];              /* one record per watched pane */

  function px(v) { return parseFloat(v) || 0; }
  function setStyle(el, prop, value) { if (el.style[prop] !== value) el.style[prop] = value; }
  function show(el, on) { setStyle(el, 'display', on ? '' : 'none'); }
  function scale() { return screenEl.getBoundingClientRect().width / SCREEN_W || 1; }

  /* ---------- which elements scroll ---------- */

  var SKIP = { INPUT: 1, BUTTON: 1, SELECT: 1, IFRAME: 1, CANVAS: 1, IMG: 1, svg: 1 };

  function scrolls(cs) {
    return /^(auto|scroll)$/.test(cs.overflowX) || /^(auto|scroll)$/.test(cs.overflowY);
  }

  function consider(el) {
    if (el.__jsb || el.__jsbPart || SKIP[el.tagName]) return;
    if (scrolls(getComputedStyle(el))) watch(el);
  }

  /* el and everything inside it */
  function scan(el) {
    if (el.nodeType !== 1 || el.__jsbPart) return;
    consider(el);
    var all = el.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) {
      if (!all[i].__jsbPart) consider(all[i]);
    }
  }

  function watch(el) {
    var rec = { el: el, v: false, h: false, bars: null, saved: null, edge: null, drag: null };
    el.__jsb = rec;
    recs.push(rec);
    if (ro) ro.observe(el);
    sync(rec);
  }

  function forget(rec) {
    var i = recs.indexOf(rec);
    if (i >= 0) recs.splice(i, 1);
    if (ro) ro.unobserve(rec.el);
    if (rec.bars) {
      ['v', 'h', 'corner'].forEach(function (k) {
        var n = rec.bars[k].el;
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    }
    delete rec.el.__jsb;
  }

  /* ---------- making room ---------- */

  /* Every inline edge property the room is made with, so the pane's own can be put back
     when it no longer needs a bar. */
  var EDGE = ['borderRightWidth', 'borderBottomWidth', 'borderRightStyle', 'borderBottomStyle',
              'borderRightColor', 'borderBottomColor', 'borderImageSource', 'borderImageSlice',
              'borderImageWidth', 'borderImageOutset', 'borderImageRepeat'];

  /* The pane's own edge, read while no room is made, with what it takes to keep it drawn
     at its own width once one side has grown: a border-image is told its width in pixels
     (its default of 1 means "as wide as the border", which would stretch it under the
     bar), and a plain coloured border becomes a border-image of the same colours, since
     a plain border would paint all of the wider side in its colour. */
  function readEdge(el) {
    var cs = getComputedStyle(el);
    var w = [px(cs.borderTopWidth), px(cs.borderRightWidth), px(cs.borderBottomWidth), px(cs.borderLeftWidth)];
    var e = { w: w, image: null };
    if (cs.borderImageSource !== 'none') {
      /* one to four values, top, right, bottom, left, the missing ones copied as usual */
      var iw = cs.borderImageWidth.split(/\s+/);
      while (iw.length < 4) iw.push(iw[iw.length === 3 ? 1 : 0]);
      e.image = { width: iw.map(function (v, i) {
        if (/^[\d.]+$/.test(v)) return (px(v) * w[i]) + 'px';
        return v === 'auto' ? w[i] + 'px' : v;
      }).join(' ') };
    } else if (w[0] + w[1] + w[2] + w[3] > 0) {
      var c = [cs.borderTopColor, cs.borderRightColor, cs.borderBottomColor, cs.borderLeftColor];
      var src;
      if (c[0] === c[1] && c[1] === c[2] && c[2] === c[3]) {
        src = 'linear-gradient(' + c[0] + ',' + c[0] + ')';
      } else {
        /* a 3x3 picture: the top and bottom rows take the corners */
        var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='3' height='3' shape-rendering='crispEdges'>" +
          "<rect width='3' height='1' fill='" + c[0] + "'/><rect y='2' width='3' height='1' fill='" + c[2] + "'/>" +
          "<rect y='1' width='1' height='1' fill='" + c[3] + "'/><rect x='2' y='1' width='1' height='1' fill='" + c[1] + "'/></svg>";
        src = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
      }
      e.plain = src + ' 1 / ' + w.map(function (v) { return v + 'px'; }).join(' ');
    }
    return e;
  }

  function setRoom(rec, v, h) {
    if (rec.v === v && rec.h === h) return;
    var st = rec.el.style;
    if (!rec.v && !rec.h) {
      rec.saved = EDGE.map(function (p) { return st[p]; });
      rec.edge = readEdge(rec.el);
    }
    rec.v = v;
    rec.h = h;
    if (!v && !h) {
      EDGE.forEach(function (p, i) { st[p] = rec.saved[i]; });
      return;
    }
    var e = rec.edge;
    if (e.image) st.borderImageWidth = e.image.width;
    else if (e.plain) st.borderImage = e.plain;
    side(rec, v, 'Right', e.w[1], 0);
    side(rec, h, 'Bottom', e.w[2], 1);
  }

  /* one side's border: 16px wider while it holds a bar, its own otherwise */
  function side(rec, on, name, own, k) {
    var st = rec.el.style;
    if (on) {
      st['border' + name + 'Width'] = (own + SIZE) + 'px';
      if (!own) {
        st['border' + name + 'Style'] = 'solid';
        st['border' + name + 'Color'] = 'transparent';
      }
    } else {
      st['border' + name + 'Width'] = rec.saved[k];
      st['border' + name + 'Style'] = rec.saved[2 + k];
      st['border' + name + 'Color'] = rec.saved[4 + k];
    }
  }

  /* ---------- the bars themselves ---------- */

  function makeBars(rec) {
    function part(cls, parent) {
      var d = document.createElement('div');
      d.className = cls;
      d.__jsbPart = true;
      if (parent) parent.appendChild(d);
      return d;
    }
    function bar(axis) {
      var el = part('jsb jsb-' + axis);
      el.__jsbFor = rec.el;
      var b = {
        el: el,
        back: part('jsb-btn ' + (axis === 'v' ? 'jsb-up' : 'jsb-left'), el),
        thumb: part('jsb-thumb', el),
        fwd: part('jsb-btn ' + (axis === 'v' ? 'jsb-down' : 'jsb-right'), el)
      };
      el.addEventListener('mousedown', function (e) { press(rec, axis, e); });
      el.addEventListener('wheel', function (e) { wheel(rec, axis, e); }, { passive: false });
      inert(el);
      return b;
    }
    var corner = part('jsb-corner');
    corner.__jsbFor = rec.el;
    corner.addEventListener('mousedown', function (e) { e.preventDefault(); });
    corner.addEventListener('wheel', function (e) { wheel(rec, 'v', e); }, { passive: false });
    inert(corner);
    rec.bars = { v: bar('v'), h: bar('h'), corner: { el: corner } };
  }

  /* A scroll bar is not a place to click or call up a menu, so nothing past it hears
     those; the browser's own menu is kept away as it is everywhere on the screen. */
  function inert(el) {
    el.addEventListener('click', function (e) { e.stopPropagation(); });
    el.addEventListener('dblclick', function (e) { e.stopPropagation(); });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); e.stopPropagation(); });
  }

  /* The bars sit straight after the pane, vertical, horizontal, corner. */
  function place(rec) {
    var el = rec.el, after = el;
    ['v', 'h', 'corner'].forEach(function (k) {
      var n = rec.bars[k].el;
      if (n.parentNode !== el.parentNode || n.previousSibling !== after) {
        el.parentNode.insertBefore(n, after.nextSibling);
      }
      after = n;
    });
  }

  /* Where the pane's border box is, in the bars' containing block: the offsetLeft chain
     from the pane up to the bars' offsetParent. */
  function origin(el, bar) {
    var cb = bar.offsetParent, x = 0, y = 0, n = el;
    while (n && n !== cb) {
      x += n.offsetLeft;
      y += n.offsetTop;
      n = n.offsetParent;
      if (n && n !== cb) { x += n.clientLeft; y += n.clientTop; }
    }
    if (n === cb) return { x: x, y: y };
    /* not on the chain (a table cell, say): measure it instead */
    var k = scale(), a = el.getBoundingClientRect(), b = cb ? cb.getBoundingClientRect() : { left: 0, top: 0 };
    return { x: (a.left - b.left) / k - (cb ? cb.clientLeft : 0), y: (a.top - b.top) / k - (cb ? cb.clientTop : 0) };
  }

  /* The geometry of one bar as Edge works it out: the arrows at each end (none when the
     bar is too short for both), the track between them, and the thumb, which is the
     track times the visible part, never under MIN_THUMB nor over the track. It moves on
     whole pixels, rounded down, except that it leaves the top as soon as there is any
     scrolling at all. There is no thumb when there is nothing to scroll. The arithmetic
     is done in single precision, as Edge does it, so a .5 rounds the same way. */
  function geom(rec, axis) {
    var el = rec.el, vert = axis === 'v', f = Math.fround;
    var len = vert ? el.clientHeight : el.clientWidth;
    var total = vert ? el.scrollHeight : el.scrollWidth;
    var at = vert ? el.scrollTop : el.scrollLeft;
    var btn = len >= 2 * SIZE ? SIZE : 0, track = len - 2 * btn;
    var g = { len: len, btn: btn, track: track, max: total - len, thumb: null };
    if (total > len && track > 0) {
      var tl = Math.round(f(f(len / total) * track));
      tl = Math.min(Math.max(tl, MIN_THUMB), track);
      var room = track - tl, pos = 0;
      if (room > 0) {
        pos = f(f(Math.max(0, at) * room) / (total - len));
        pos = (pos > 0 && pos < 1) ? 1 : Math.floor(pos);
      }
      g.thumb = { pos: Math.min(pos, room), len: tl };
    }
    return g;
  }

  function drawBar(rec, axis) {
    var b = rec.bars[axis], vert = axis === 'v';
    var g = geom(rec, axis);
    show(b.back, g.btn > 0);
    show(b.fwd, g.btn > 0);
    setStyle(b.fwd, vert ? 'top' : 'left', (g.len - SIZE) + 'px');
    show(b.thumb, !!g.thumb);
    if (g.thumb) {
      var pos = rec.drag && rec.drag.axis === axis ? rec.drag.pos : g.thumb.pos;
      setStyle(b.thumb, vert ? 'top' : 'left', (g.btn + pos) + 'px');
      setStyle(b.thumb, vert ? 'height' : 'width', g.thumb.len + 'px');
    }
    return g;
  }

  /* ---------- keeping a pane's bars right ---------- */

  function sync(rec) {
    var el = rec.el;
    if (!el.isConnected) { forget(rec); return; }
    var cs = getComputedStyle(el);
    var ox = cs.overflowX, oy = cs.overflowY;
    /* the page set its own border over the room made here: start again from it (widths
       are compared loosely, since a browser rounds a border to whole device pixels) */
    if ((rec.v && Math.abs(px(cs.borderRightWidth) - rec.edge.w[1] - SIZE) > 0.5) ||
        (rec.h && Math.abs(px(cs.borderBottomWidth) - rec.edge.w[2] - SIZE) > 0.5)) {
      rec.v = rec.h = false;
    }
    if (el.style.getPropertyValue('scrollbar-width') !== 'none') el.style.setProperty('scrollbar-width', 'none');

    var rendered = el.offsetParent !== null || cs.position === 'fixed';
    if (!rendered) { hide(rec); return; }      /* keep the room, for when it shows again */
    var canX = /^(auto|scroll)$/.test(ox), canY = /^(auto|scroll)$/.test(oy);
    if (!canX && !canY) { setRoom(rec, false, false); hide(rec); return; }

    /* Decide the bars the way a browser does: a bar for overflow:scroll, and one for
       overflow:auto when the content overflows with the bars there are now. Adding one
       can make the other necessary, so look again after each change; and when both are
       there only because of each other, the content fits without either. */
    for (var i = 0; i < 4; i++) {
      var cw = el.clientWidth, ch = el.clientHeight, sw = el.scrollWidth, sh = el.scrollHeight;
      var v = oy === 'scroll' || (oy === 'auto' && sh > ch);
      var h = ox === 'scroll' || (ox === 'auto' && sw > cw);
      if (v && h && ox === 'auto' && oy === 'auto' &&
          sw <= cw + (rec.v ? SIZE : 0) && sh <= ch + (rec.h ? SIZE : 0)) v = h = false;
      if (v === rec.v && h === rec.h) break;
      setRoom(rec, v, h);
    }

    if (!rec.v && !rec.h) { hide(rec); return; }
    if (!rec.bars) makeBars(rec);
    place(rec);
    var bars = rec.bars;
    show(bars.v.el, rec.v);
    show(bars.h.el, rec.h);
    show(bars.corner.el, rec.v && rec.h);

    var o = origin(el, rec.v ? bars.v.el : bars.h.el);
    var x = o.x + el.clientLeft, y = o.y + el.clientTop;
    var w = el.clientWidth, hgt = el.clientHeight;
    /* a pane that stacks above its neighbours takes its bars up with it (z-index counts
       for a positioned pane, and for any pane laid out by flex or grid) */
    var lay = getComputedStyle(el.parentNode).display;
    var z = cs.zIndex !== 'auto' && (cs.position !== 'static' || /flex|grid/.test(lay)) ? cs.zIndex : '';
    if (rec.v) {
      setStyle(bars.v.el, 'left', (x + w) + 'px');
      setStyle(bars.v.el, 'top', y + 'px');
      setStyle(bars.v.el, 'height', hgt + 'px');
      setStyle(bars.v.el, 'zIndex', z);
      drawBar(rec, 'v');
    }
    if (rec.h) {
      setStyle(bars.h.el, 'left', x + 'px');
      setStyle(bars.h.el, 'top', (y + hgt) + 'px');
      setStyle(bars.h.el, 'width', w + 'px');
      setStyle(bars.h.el, 'zIndex', z);
      drawBar(rec, 'h');
    }
    if (rec.v && rec.h) {
      setStyle(bars.corner.el, 'left', (x + w) + 'px');
      setStyle(bars.corner.el, 'top', (y + hgt) + 'px');
      setStyle(bars.corner.el, 'zIndex', z);
    }
  }

  function hide(rec) {
    if (!rec.bars) return;
    show(rec.bars.v.el, false);
    show(rec.bars.h.el, false);
    show(rec.bars.corner.el, false);
  }

  function syncAll() {
    recs.slice().forEach(sync);
    mo.takeRecords();         /* what sync itself changed needs no second look */
  }

  /* once per frame at most, for changes noticed where acting at once could loop */
  var queued = false;
  function later() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; syncAll(); });
  }

  /* ---------- noticing changes ---------- */

  /* Anything added is looked through for new panes. A pane is looked at again when
     something inside it changes (its content, a picture's size), and so is every pane
     inside something that changes (a window being resized or shown). */
  function ours(n) { return !!(n && (n.__jsbPart || (n.parentNode && n.parentNode.__jsbPart))); }

  function onMutations(list) {
    var touched = [], dirty = [];
    list.forEach(function (m) {
      var t = m.target;
      if (ours(t)) return;
      if (m.type === 'childList') {
        Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && !n.__jsbPart) scan(n); });
      } else if (m.type === 'attributes' && t.nodeType === 1 && !t.__jsb) {
        if (m.attributeName === 'class') scan(t);
        else consider(t);
      }
      if (t.nodeType !== 1) t = t.parentNode;
      if (t && touched.indexOf(t) < 0) touched.push(t);
    });
    recs.forEach(function (r) {
      if (!r.el.isConnected) { dirty.push(r); return; }
      for (var i = 0; i < touched.length; i++) {
        if (touched[i] === r.el || r.el.contains(touched[i]) || touched[i].contains(r.el)) { dirty.push(r); return; }
      }
    });
    dirty.forEach(function (r) { if (recs.indexOf(r) >= 0) sync(r); });
    mo.takeRecords();
  }

  var mo = new MutationObserver(onMutations);

  /* A pane can change size with nothing changing inside it or above it, when a
     neighbour grows. That is put right in the next frame, since doing it here, while
     the size is being reported, could start the report over. */
  var ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(later) : null;

  /* A text box's text can be set from a program without any change to the page, so
     setting it is watched too. */
  (function () {
    var d = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
    if (!d || !d.set) return;
    Object.defineProperty(HTMLTextAreaElement.prototype, 'value', {
      configurable: true, enumerable: d.enumerable, get: d.get,
      set: function (v) { d.set.call(this, v); if (this.__jsb) sync(this.__jsb); }
    });
  })();

  /* A scroll moves the thumb, whatever moved the pane: the wheel, the keyboard, a
     program, or this bar. */
  document.addEventListener('scroll', function (e) {
    var r = e.target && e.target.__jsb;
    if (!r || !r.bars) return;
    if (r.v) drawBar(r, 'v');
    if (r.h) drawBar(r, 'h');
  }, true);
  document.addEventListener('input', function (e) { if (e.target && e.target.__jsb) sync(e.target.__jsb); }, true);
  /* a picture arriving changes the size of what it is in */
  document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IMG') later(); }, true);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', later);
  window.addEventListener('resize', later);
  /* and a slow look round for anything the above cannot see */
  setInterval(syncAll, 300);

  /* ---------- pressing ---------- */

  var held = null;            /* the press in progress */

  /* the pointer in the bar's own pixels */
  function local(e, bar) {
    var r = bar.getBoundingClientRect(), k = scale();
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
  }

  function lineStep(el) {
    var lh = px(getComputedStyle(el).lineHeight);
    return lh >= 8 ? lh : 16;
  }

  function scrollBy(rec, axis, d) {
    if (axis === 'v') rec.el.scrollTop += d; else rec.el.scrollLeft += d;
    drawBar(rec, axis);
  }

  function partAt(g, at) {
    if (g.btn && at < g.btn) return 'back';
    if (g.btn && at >= g.len - g.btn) return 'fwd';
    if (!g.thumb || at < g.btn || at >= g.len - g.btn) return null;
    var a = g.btn + g.thumb.pos;
    if (at < a) return 'pageBack';
    if (at >= a + g.thumb.len) return 'pageFwd';
    return 'thumb';
  }

  function press(rec, axis, e) {
    /* the focus stays where it was, in the text box or the list, as it does in Windows */
    e.preventDefault();
    if (held) release();                    /* the last press ended where no mouseup came */
    if (e.button !== 0) return;
    var b = rec.bars[axis], vert = axis === 'v';
    var p = local(e, b.el), at = vert ? p.y : p.x;
    var g = geom(rec, axis);
    if (g.max <= 0) return;                 /* nothing to scroll: the bar does nothing */
    var part = partAt(g, at);
    if (!part) return;
    held = { rec: rec, axis: axis, part: part, last: e, timer: null };
    if (part === 'back' || part === 'fwd') {
      held.button = part === 'back' ? b.back : b.fwd;
      held.button.classList.add('on');
      scrollBy(rec, axis, (part === 'back' ? -1 : 1) * lineStep(rec.el));
      held.timer = setTimeout(repeat, FIRST_DELAY);
    } else if (part === 'pageBack' || part === 'pageFwd') {
      scrollBy(rec, axis, (part === 'pageBack' ? -1 : 1) * g.len);
      held.timer = setTimeout(repeat, FIRST_DELAY);
    } else {
      held.g = g;
      held.grab = at - (g.btn + g.thumb.pos);
      held.from = vert ? rec.el.scrollTop : rec.el.scrollLeft;
      rec.drag = { axis: axis, pos: g.thumb.pos, from: g.thumb.pos };
    }
    document.addEventListener('mousemove', move, true);
    document.addEventListener('mouseup', release, true);
    window.addEventListener('blur', release);
  }

  function overButton(h) {
    var p = local(h.last, h.rec.bars[h.axis].el), vert = h.axis === 'v';
    var g = geom(h.rec, h.axis), at = vert ? p.y : p.x, across = vert ? p.x : p.y;
    if (across < 0 || across >= SIZE) return false;
    return h.part === 'back' ? at >= 0 && at < g.btn : at >= g.len - g.btn && at < g.len;
  }

  /* While an arrow is held it repeats, but only while the pointer is on it; the track
     repeats while the pointer is on it beyond the thumb, so paging stops when the thumb
     reaches the pointer. */
  function repeat() {
    var h = held;
    if (!h) return;
    var rec = h.rec, vert = h.axis === 'v';
    if (h.part === 'back' || h.part === 'fwd') {
      var on = overButton(h);
      h.button.classList.toggle('on', on);
      if (on) scrollBy(rec, h.axis, (h.part === 'back' ? -1 : 1) * lineStep(rec.el));
    } else {
      var p = local(h.last, rec.bars[h.axis].el), at = vert ? p.y : p.x, across = vert ? p.x : p.y;
      var g = geom(rec, h.axis);
      if (across >= 0 && across < SIZE && partAt(g, at) === h.part) {
        scrollBy(rec, h.axis, (h.part === 'pageBack' ? -1 : 1) * g.len);
      }
    }
    h.timer = setTimeout(repeat, REPEAT_DELAY);
  }

  /* The thumb follows the pointer along the track. If the pointer goes too far from the
     bar the thumb springs back to where it started, as Windows does: more than eight bar
     widths to the side, or two past either end. */
  function move(e) {
    var h = held;
    if (!h) return;
    h.last = e;
    if (h.part === 'back' || h.part === 'fwd') { h.button.classList.toggle('on', overButton(h)); return; }
    if (h.part !== 'thumb') return;
    var rec = h.rec, vert = h.axis === 'v', b = rec.bars[h.axis], g = h.g;
    var p = local(e, b.el), at = vert ? p.y : p.x, across = vert ? p.x : p.y;
    var near = across >= -8 * SIZE && across < 9 * SIZE && at >= -2 * SIZE && at < g.len + 2 * SIZE;
    var room = g.track - g.thumb.len;
    var pos = near ? Math.max(0, Math.min(room, Math.round(at - h.grab - g.btn))) : rec.drag.from;
    rec.drag.pos = pos;
    /* the pane moves on whole pixels, or Firefox would leave its content between them */
    var to = near ? (room > 0 ? Math.round(pos * g.max / room) : 0) : h.from;
    if (vert) rec.el.scrollTop = to; else rec.el.scrollLeft = to;
    drawBar(rec, h.axis);
  }

  function release() {
    var h = held;
    if (!h) return;
    held = null;
    clearTimeout(h.timer);
    if (h.button) h.button.classList.remove('on');
    h.rec.drag = null;
    if (h.rec.bars && h.rec.el.isConnected) drawBar(h.rec, h.axis);
    document.removeEventListener('mousemove', move, true);
    document.removeEventListener('mouseup', release, true);
    window.removeEventListener('blur', release);
  }

  /* The wheel over a bar scrolls the pane, as it would over the content. A pane that only
     scrolls sideways takes the wheel sideways. */
  function wheel(rec, axis, e) {
    if (e.ctrlKey) return;                  /* the browser's own zoom */
    e.preventDefault();
    var el = rec.el;
    var unit = e.deltaMode === 1 ? lineStep(el) : e.deltaMode === 2 ? (axis === 'v' ? el.clientHeight : el.clientWidth) : 1;
    var dx = Math.round(e.deltaX * unit), dy = Math.round(e.deltaY * unit);
    if (!rec.v && rec.h && !dx) { dx = dy; dy = 0; }
    if (dx) el.scrollLeft += dx;
    if (dy) el.scrollTop += dy;
  }

  /* ---------- start ---------- */

  scan(screenEl);
  mo.observe(screenEl, { childList: true, subtree: true, attributes: true, characterData: true });

  return {
    active: true,
    owner: owner,
    /* puts every bar right now, for a test that cannot wait for the next frame */
    refresh: syncAll,
    /* the bars of a pane, for tests: { v, h, corner } elements, or null */
    bars: function (el) {
      var r = el && el.__jsb;
      if (!r) return null;
      if (r.bars) return { v: r.v ? r.bars.v.el : null, h: r.h ? r.bars.h.el : null, corner: r.v && r.h ? r.bars.corner.el : null };
      return { v: null, h: null, corner: null };
    }
  };
})();
