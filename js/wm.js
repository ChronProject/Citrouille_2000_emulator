/* Citrouille Tarte 2000 - window manager */

/* The size of the screen in its own pixels: 800x600 unless Display Properties' Screen
   area has set another, which js/cplfx.js puts here. Everything that works out where
   something goes, or how large the screen is drawn, reads it from here. */
var SCREEN = { w: 800, h: 600 };

var WM = (function () {

  var host, taskhost;
  var wins = [];
  var zTop = 100;
  var focused = null;

  function init() {
    host = document.getElementById('windows');
    taskhost = document.getElementById('tasks');
  }

  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }

  function find(id) {
    for (var i = 0; i < wins.length; i++) if (wins[i].id === id) return wins[i];
    return null;
  }

  /* opts: id, title, icon, width, height, x, y, resizable, minWidth, minHeight, dialog,
           menu:[{label,items:[{label,action}]}], build(body, win), onClose(win) */
  function open(opts) {
    var existing = find(opts.id);
    if (existing) { restore(existing); focus(existing); return existing; }

    var w = opts.width || 400, h = opts.height || 300;
    var x = opts.x, y = opts.y;
    if (x === undefined) x = Math.round((SCREEN.w - w) / 2) - 40 + (wins.length % 5) * 26;
    if (y === undefined) y = Math.round(((SCREEN.h - 28) - h) / 2) - 40 + (wins.length % 5) * 26;
    x = Math.max(0, Math.min(x, SCREEN.w - 60));
    y = Math.max(0, Math.min(y, (SCREEN.h - 28) - 40));

    var win = {
      id: opts.id,
      title: opts.title || '',
      icon: opts.icon || 'assets/ui/pumpkin16.png',
      resizable: opts.resizable !== false,
      dialog: !!opts.dialog,
      app: opts.app || null,        /* which registry entry opened it, for pinning */
      minWidth: opts.minWidth || 180,
      minHeight: opts.minHeight || 100,
      maximized: false,
      minimized: false,
      onClose: opts.onClose,
      rect: { x: x, y: y, w: w, h: h }
    };

    var e = el('div', 'window', host);
    e.style.left = x + 'px';
    e.style.top = y + 'px';
    e.style.width = w + 'px';
    e.style.height = h + 'px';
    win.el = e;
    /* A window is not a place to put a file. Registering it as a target that does
       nothing stops a drop on its chrome or menu bar falling through to the desktop
       behind it, which would quietly move the file there. Anything inside it that
       does take drops is deeper, so it still wins. */
    if (window.DRAG) win.dropStop = DRAG.target(e, function () { return true; }, function () {});


    /* title bar */
    var tb = el('div', 'titlebar', e);
    var ic = el('img', 'ticon', tb); ic.src = win.icon; ic.alt = '';
    win.iconEl = ic;
    var tt = el('span', 'ttext', tb); tt.textContent = win.title;
    win.titleEl = tt;
    var btns = el('div', 'tbtns', tb);

    /* A dialog (opts.dialog) has only the close button, the way message boxes, property
       sheets and the Open and Save boxes do. Anything else gets all three. */
    if (!opts.dialog) {
      var bMin = el('button', 'tbtn min', btns);
      var bMax = el('button', 'tbtn max', btns);
      bMin.setAttribute('data-tip', 'Minimise');
      bMax._tip = function () {
        return win.resizable ? (win.maximized ? 'Restore' : 'Maximise') : '';
      };
      win.maxGlyph = bMax;
      /* a fixed-size window still shows the button, greyed out, rather than hiding it */
      if (!win.resizable) bMax.className = 'tbtn max dis';
      bMin.onclick = function (ev) { ev.stopPropagation(); minimize(win); };
      bMax.onclick = function (ev) {
        ev.stopPropagation();
        if (win.resizable) toggleMax(win);
      };
    }
    var bCls = el('button', 'tbtn close', btns);
    bCls.setAttribute('data-tip', 'Close');
    bCls.onclick = function (ev) { ev.stopPropagation(); close(win); };
    tb.ondblclick = function (ev) {
      if (ev.target.closest('.tbtn') || ev.target === ic) return;
      if (win.resizable) toggleMax(win);
    };

    /* The window menu: right-click the title bar, or click the icon at its left, which
       drops it from just under the icon. Double-clicking the icon closes the window. */
    tb.addEventListener('contextmenu', function (ev) {
      if (ev.target.closest('.tbtn')) return;
      ev.preventDefault();
      ev.stopPropagation();
      focus(win);
      var p = toScreenPoint(ev.clientX, ev.clientY);
      sysMenu(win, p.x, p.y);
    });
    ic.addEventListener('mousedown', function (ev) { ev.stopPropagation(); focus(win); });
    ic.onclick = function (ev) {
      ev.stopPropagation();
      var r = ic.getBoundingClientRect();
      var p = toScreenPoint(r.left, r.bottom);
      sysMenu(win, p.x - 2, p.y + 2);
    };
    ic.ondblclick = function (ev) { ev.stopPropagation(); Menu.hide(); close(win); };

    /* Optional menu bar. Each heading's label carries its access key ("&File"), so Alt
       and the letter drops it. A heading never takes the keyboard focus, so whatever was
       being typed into is still being typed into when the menu closes. */
    if (opts.menu && opts.menu.length) {
      var mb = el('div', 'menubar', e);
      win.bar = [];
      opts.menu.forEach(function (m, i) {
        var b = el('button', null, mb);
        win.bar.push({ btn: b, key: Flyout.setLabel(b, m.label, false, m.ctx), menu: m });
        b.onmousedown = function (ev) { ev.preventDefault(); };
        b.onclick = function (ev) {
          ev.stopPropagation();
          openBar(win, i, false);
        };
      });
    }

    /* body */
    var body = el('div', 'wbody', e);
    win.body = body;

    if (win.resizable) addResizeEdges(win, e);

    dragMove(win, tb);

    e.addEventListener('mousedown', function () { focus(win); }, true);

    wins.push(win);
    makeTaskButton(win);
    if (opts.build) opts.build(body, win);
    focus(win);
    return win;
  }

  function setMaxGlyph(win, isMax) {
    win.maxGlyph.classList.toggle('restore', !!isMax);
  }

  function makeTaskButton(win) {
    var b = document.createElement('button');
    b.className = 'taskbtn';
    var im = document.createElement('img'); im.src = win.icon; im.alt = '';
    var sp = document.createElement('span'); sp.textContent = win.title;
    b.appendChild(im); b.appendChild(sp);
    /* a button too narrow for its title shows the whole title when pointed at */
    b._tip = function () { return sp.scrollWidth > sp.clientWidth ? win.title : ''; };
    b.onclick = function () {
      if (win.minimized) { restore(win); focus(win); }
      else if (focused === win) { minimize(win); }
      else { focus(win); }
    };
    b.oncontextmenu = function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (!WM.taskMenu) return;
      var r = document.getElementById('screen').getBoundingClientRect();
      var s = r.width / SCREEN.w;
      WM.taskMenu(win, (ev.clientX - r.left) / s, (ev.clientY - r.top) / s);
    };
    taskhost.appendChild(b);
    win.taskBtn = b;
    win.taskIcon = im;
    win.taskLabel = sp;
  }

  function focus(win) {
    if (focused === win && !win.minimized) return;
    focused = win;
    zTop += 1;
    win.el.style.zIndex = zTop;
    wins.forEach(function (w) {
      var on = (w === win);
      w.el.classList.toggle('blur', !on);
      if (w.taskBtn) w.taskBtn.classList.toggle('active', on && !w.minimized);
    });
    Menu.hide();
    StartMenu.hide();
    disarm();
  }

  function blurAll() {
    focused = null;
    wins.forEach(function (w) {
      w.el.classList.add('blur');
      if (w.taskBtn) w.taskBtn.classList.remove('active');
    });
  }

  function minimize(win) {
    win.minimized = true;
    win.el.classList.add('min');
    win.taskBtn.classList.remove('active');
    if (focused === win) focused = null;
    focusFront();
  }

  /* The visible window nearest the front, which is the one used last: wins is in the order
     the windows were opened, and says nothing about that. */
  function focusFront() {
    var front = null;
    wins.forEach(function (w) {
      if (!w.minimized && (!front || +w.el.style.zIndex > +front.el.style.zIndex)) front = w;
    });
    if (front) focus(front);
  }

  function restore(win) {
    win.minimized = false;
    win.el.classList.remove('min');
  }

  /* put a window somewhere, used by the taskbar's cascade and tile */
  function place(win, x, y, wide, high) {
    if (win.maximized) toggleMax(win);
    win.el.style.left = Math.round(x) + 'px';
    win.el.style.top = Math.round(y) + 'px';
    win.el.style.width = Math.round(wide) + 'px';
    win.el.style.height = Math.round(high) + 'px';
  }

  function toggleMax(win) {
    if (!win.resizable) return;
    if (win.maximized) {
      win.maximized = false;
      win.el.classList.remove('max');
      win.el.style.left = win.rect.x + 'px';
      win.el.style.top = win.rect.y + 'px';
      win.el.style.width = win.rect.w + 'px';
      win.el.style.height = win.rect.h + 'px';
    } else {
      win.rect = {
        x: parseInt(win.el.style.left, 10),
        y: parseInt(win.el.style.top, 10),
        w: win.el.offsetWidth,
        h: win.el.offsetHeight
      };
      win.maximized = true;
      win.el.classList.add('max');
    }
    setMaxGlyph(win, win.maximized);
    if (win.onResize) win.onResize(win);
  }

  function close(win) {
    if (win.onClose && win.onClose(win) === false) return;
    if (armed && armed.win === win) disarm();
    if (win.dropStop) win.dropStop();
    win.el.remove();
    win.taskBtn.remove();
    var i = wins.indexOf(win);
    if (i >= 0) wins.splice(i, 1);
    if (focused === win) {
      focused = null;
      focusFront();
    }
  }

  /* keep writes the title as it is, untranslated, as for a folder named on the disk */
  function setTitle(win, t, keep) {
    win.title = t;
    if (keep) { LANG.put(win.titleEl, t); LANG.put(win.taskLabel, t); return; }
    win.titleEl.textContent = t;
    win.taskLabel.textContent = t;
  }

  /* windows that browse somewhere change their icon as they go, like Explorer does */
  function setIcon(win, src) {
    if (!src || win.icon === src) return;
    win.icon = src;
    win.iconEl.src = src;
    win.taskIcon.src = src;
  }

  /* pointer helpers, all coordinates in screen space (800x600) */
  function screenScale() {
    var sr = document.getElementById('screen').getBoundingClientRect();
    return sr.width / SCREEN.w;
  }

  /* A mouse event the machine makes itself, which keeps the place it is made with. While
     the pointer is locked, Firefox reads every mouse event's position as the place the
     lock began, the events a page makes included, whatever they were made with, so the
     drawn pointer of js/cplfx.js seemed to stand still to everything that asked where it
     was: sliders, tooltips, dragging. A value of the event's own is one Firefox's reading
     cannot overrule; Chromium keeps what an event is made with either way. */
  function mouseEvent(type, init) {
    var ev = new MouseEvent(type, init);
    var x = init.clientX || 0, y = init.clientY || 0;
    var own = { clientX: x, clientY: y, x: x, y: y, pageX: x + window.pageXOffset, pageY: y + window.pageYOffset,
                screenX: init.screenX != null ? init.screenX : x, screenY: init.screenY != null ? init.screenY : y };
    Object.keys(own).forEach(function (k) { Object.defineProperty(ev, k, { value: own[k], configurable: true }); });
    return ev;
  }

  function toScreenPoint(cx, cy) {
    var sr = document.getElementById('screen').getBoundingClientRect();
    var s = sr.width / SCREEN.w;
    return { x: Math.round((cx - sr.left) / s), y: Math.round((cy - sr.top) / s) };
  }

  /* The window menu, the same from the title bar, the icon and the window's taskbar
     button. A dialog's has only Move and Close, as a message box's does. */
  function sysMenu(win, x, y, opts) {
    var items;
    if (win.dialog) {
      items = [
        { label: '&Move', action: function () { track(win, 'move'); } },
        '-',
        { label: '&Close', key: 'Alt+F4', bold: true, action: function () { close(win); } }
      ];
    } else {
      items = [
        { label: '&Restore', disabled: !win.minimized && !win.maximized, action: function () {
          if (win.minimized) { restore(win); focus(win); }
          else if (win.maximized) toggleMax(win);
        } },
        { label: '&Move', disabled: win.maximized || win.minimized,
          action: function () { track(win, 'move'); } },
        { label: '&Size', disabled: win.maximized || win.minimized || !win.resizable,
          action: function () { track(win, 'size'); } },
        { label: 'Mi&nimise', disabled: win.minimized, action: function () { minimize(win); } },
        { label: 'Ma&ximise', disabled: win.maximized || !win.resizable, action: function () {
          if (win.minimized) { restore(win); focus(win); }
          toggleMax(win);
        } },
        '-',
        { label: '&Close', key: 'Alt+F4', bold: true, action: function () { close(win); } }
      ];
    }
    /* a program's own entries, such as About, follow Close after a separator of their own */
    if (win.sysItems && win.sysItems.length) items.push('-'), win.sysItems.forEach(function (it) { items.push(it); });
    Menu.show(x, y, items, opts);
  }

  /* Alt+Space: the window menu drops from the icon, as clicking the icon drops it, with
     its access keys showing */
  function sysMenuKey(win) {
    var r = win.iconEl.getBoundingClientRect();
    var p = toScreenPoint(r.left, r.bottom);
    sysMenu(win, p.x - 2, p.y + 2, { cues: true });
  }

  /* ---- the menu bar from the keyboard ---- */

  /* Drops heading i of a window's menu bar under it. From the keyboard the first command
     is lit and the access keys show; Left and Right move to the neighbouring heading, and
     Escape closes the menu but leaves the heading lit, as the real menu bar does. */
  function openBar(win, i, viaKey) {
    var bar = win.bar, h = bar && bar[i];
    if (!h) return;
    disarm();
    var r = h.btn.getBoundingClientRect();
    var sr = document.getElementById('screen').getBoundingClientRect();
    var scale = sr.width / SCREEN.w;
    var items = typeof h.menu.items === 'function' ? h.menu.items() : h.menu.items;
    Menu.show(Math.round((r.left - sr.left) / scale), Math.round((r.bottom - sr.top) / scale), items, {
      first: viaKey, cues: viaKey,
      side: function (dir) { openBar(win, (i + dir + bar.length) % bar.length, true); },
      escape: function () { Menu.hide(); arm(win, i); },
      onHide: function () { h.btn.classList.remove('hot'); }
    });
    h.btn.classList.add('hot');
  }

  /* Alt pressed and let go on its own, or F10, lights the first heading without dropping
     it. The arrows then move along the bar, Enter or Down drops the lit one, a letter drops
     the heading it belongs to, and Alt, F10 or Escape leave the bar. */
  var armed = null;                    /* { win, i } while a heading is lit */
  function arm(win, i) {
    disarm();
    if (!win.bar || !win.bar.length) return false;
    armed = { win: win, i: i || 0 };
    win.bar[armed.i].btn.classList.add('hot');
    Flyout.cues(true);
    return true;
  }
  function disarm() {
    if (!armed) return;
    var h = armed.win.bar[armed.i];
    if (h) h.btn.classList.remove('hot');
    armed = null;
    if (!Flyout.kbActive) Flyout.cues(false);
  }
  function toggleBar(win) {
    if (armed) { disarm(); return true; }
    return arm(win, 0);
  }
  function barKey(e) {
    if (!armed) return false;
    var win = armed.win, n = win.bar.length, k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowLeft') {
      var i = (armed.i + (k === 'ArrowRight' ? 1 : -1) + n) % n;
      arm(win, i);
    } else if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter') {
      openBar(win, armed.i, true);
    } else if (k === 'Escape' || k === 'F10' || k === 'Tab') {
      disarm();
    } else if (k.length === 1 && !e.ctrlKey) {
      /* a letter that is no heading's access key gets the default beep */
      if (!barLetter(win, k)) SND.play('beep');
    }
    return true;
  }
  /* Alt and a letter, or a letter while the bar is lit: the heading with that access key */
  function barLetter(win, ch) {
    if (!win || !win.bar) return false;
    ch = String(ch).toLowerCase();
    for (var i = 0; i < win.bar.length; i++) {
      if (win.bar[i].key === ch) { openBar(win, i, true); return true; }
    }
    return false;
  }

  /* ---- dialogs from the keyboard ---- */

  /* the controls Tab stops at: buttons, fields, lists and anything given a tab index,
     but not the title bar, the menu bar or a toolbar, none of which are stops in
     Windows. Of a group of option buttons only the one chosen is a stop; the arrows move
     within the group. */
  var NO_STOP = '.titlebar,.menubar,.tb-btn,.tl-btn,.hp-tb,.pt-tool,.tr-close,.sh-drop,.fd-drop,.cal-prev,.cal-next';
  function stops(win) {
    var all = win.el.querySelectorAll('button,input,select,textarea,[tabindex]');
    var seen = {};
    return Array.prototype.filter.call(all, function (c) {
      if (c.disabled || c.tabIndex < 0 || c.closest(NO_STOP)) return false;
      if (c.tagName === 'INPUT' && c.type === 'hidden') return false;
      if (!c.getClientRects().length || getComputedStyle(c).visibility === 'hidden') return false;
      if (c.tagName === 'INPUT' && c.type === 'radio' && c.name) {
        var group = win.el.querySelectorAll('input[type=radio][name="' + c.name + '"]');
        var chosen = Array.prototype.filter.call(group, function (g) { return g.checked; })[0] || group[0];
        if (c !== chosen && c !== document.activeElement) return false;
        if (seen[c.name]) return false;
        seen[c.name] = true;
      }
      return true;
    });
  }
  function tabNext(win, dir) {
    var list = stops(win);
    if (!list.length) return;
    var i = list.indexOf(document.activeElement);
    var next = i < 0 ? (dir > 0 ? list[0] : list[list.length - 1])
                     : list[(i + dir + list.length) % list.length];
    next.focus();
    if (next.tagName === 'INPUT' && (next.type === 'text' || !next.type) && next.select) next.select();
  }

  /* The button Enter presses: the one the window names, or the one that says yes to the
     dialog, OK before Apply and Open or Save before Cancel. The buttons are known by
     their labels, in the language of menus and dialogs. */
  var DEFAULTS = ['OK', 'Yes', 'Open', 'Save', 'Find Next', 'Start', 'Next >', 'Finish',
                  'Display', 'Search Now', 'Retry'];
  function usable(b) { return b && !b.disabled && b.isConnected && b.getClientRects().length > 0; }
  function defaultButton(win) {
    if (usable(win.defButton)) return win.defButton;
    var btns = Array.prototype.filter.call(win.body.querySelectorAll('button.w2k'), usable);
    for (var i = 0; i < DEFAULTS.length; i++) {
      for (var j = 0; j < btns.length; j++) if (btns[j].textContent === LANG.t(DEFAULTS[i])) return btns[j];
    }
    return null;
  }
  /* Escape is Cancel: the window's own answer to it, its Cancel or Close button, or else
     closing it, as long as it has buttons at all */
  function escape(win) {
    if (win.onEscape) { win.onEscape(); return; }
    var btns = Array.prototype.filter.call(win.body.querySelectorAll('button.w2k'), usable);
    var pick = btns.filter(function (b) { return b.textContent === LANG.t('Cancel'); })[0] ||
               btns.filter(function (b) { return b.textContent === LANG.t('Close'); })[0];
    if (pick) pick.click();
    else if (btns.length) close(win);
  }

  /* Move and Size from the window menu: the window follows the pointer without a button
     held, the arrow keys nudge it, and a click or Enter puts it down where it is. Escape
     puts it back. Size moves the bottom right corner. */
  var tracking = false;                /* while Move or Size has the keyboard */
  function track(win, kind) {
    focus(win);
    tracking = true;
    var e = win.el, scr = document.getElementById('screen');
    var x0 = parseInt(e.style.left, 10) || 0, y0 = parseInt(e.style.top, 10) || 0;
    var w0 = e.offsetWidth, h0 = e.offsetHeight;
    var ref = null, dx = 0, dy = 0;
    scr.classList.add(kind === 'move' ? 'tracking-move' : 'tracking-size');

    function apply() {
      if (kind === 'move') {
        var nx = Math.max(-(w0 - 60), Math.min(x0 + dx, SCREEN.w - 60));
        var ny = Math.max(0, Math.min(y0 + dy, (SCREEN.h - 28) - 20));
        e.style.left = nx + 'px';
        e.style.top = ny + 'px';
      } else {
        e.style.width = Math.max(win.minWidth, w0 + dx) + 'px';
        e.style.height = Math.max(win.minHeight, h0 + dy) + 'px';
        if (win.onResize) win.onResize(win);
      }
    }
    function onMove(ev) {
      var s = screenScale(), p = { x: ev.clientX / s, y: ev.clientY / s };
      if (!ref) { ref = { x: p.x - dx, y: p.y - dy }; return; }
      dx = Math.round(p.x - ref.x);
      dy = Math.round(p.y - ref.y);
      apply();
    }
    function done(keep) {
      tracking = false;
      document.removeEventListener('mousemove', onMove, true);
      document.removeEventListener('mousedown', onDown, true);
      document.removeEventListener('keydown', onKey, true);
      scr.classList.remove('tracking-move', 'tracking-size');
      if (!keep) { dx = 0; dy = 0; apply(); }
    }
    function onDown(ev) { ev.preventDefault(); ev.stopPropagation(); done(true); }
    function onKey(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var step = 8;
      if (ev.key === 'Escape') { done(false); return; }
      if (ev.key === 'Enter') { done(true); return; }
      if (ev.key === 'ArrowLeft') dx -= step;
      else if (ev.key === 'ArrowRight') dx += step;
      else if (ev.key === 'ArrowUp') dy -= step;
      else if (ev.key === 'ArrowDown') dy += step;
      else return;
      if (ref) ref = null;              /* the pointer picks up again from here */
      apply();
    }
    document.addEventListener('mousemove', onMove, true);
    document.addEventListener('mousedown', onDown, true);
    document.addEventListener('keydown', onKey, true);
  }

  function dragMove(win, handle) {
    handle.addEventListener('mousedown', function (ev) {
      if (ev.button !== 0) return;
      if (ev.target.closest('.tbtn') || ev.target.classList.contains('ticon')) return;
      if (win.maximized) return;
      ev.preventDefault();
      var s = screenScale();
      var ox = ev.clientX / s - parseInt(win.el.style.left, 10);
      var oy = ev.clientY / s - parseInt(win.el.style.top, 10);
      /* with Show window contents while dragging cleared, a frame moves instead */
      var outline = window.CPLFX && CPLFX.outline(), at = null;

      function move(e2) {
        var nx = Math.round(e2.clientX / s - ox);
        var ny = Math.round(e2.clientY / s - oy);
        nx = Math.max(-(win.el.offsetWidth - 60), Math.min(nx, SCREEN.w - 60));
        ny = Math.max(0, Math.min(ny, (SCREEN.h - 28) - 20));
        if (outline) { at = { x: nx, y: ny }; CPLFX.frame(nx, ny, win.el.offsetWidth, win.el.offsetHeight); return; }
        win.el.style.left = nx + 'px';
        win.el.style.top = ny + 'px';
      }
      function up() {
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
        if (outline) {
          CPLFX.frameOff();
          if (at) { win.el.style.left = at.x + 'px'; win.el.style.top = at.y + 'px'; }
        }
      }
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    });
  }

  /* Windows of this era carry a sizing border the whole way round: any of the four edges
     or four corners can be dragged, with the bottom right corner doubled in size where
     the grip sits. Only the corner was wired up before. */
  var EDGES = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];

  function addResizeEdges(win, host) {
    EDGES.forEach(function (dir) {
      var h = el('div', 'redge r-' + dir, host);
      dragEdge(win, h, dir);
    });
  }

  function dragEdge(win, handle, dir) {
    handle.addEventListener('mousedown', function (ev) {
      if (ev.button !== 0 || win.maximized) return;
      ev.preventDefault();
      ev.stopPropagation();
      focus(win);
      var s = screenScale();
      var sx = ev.clientX / s, sy = ev.clientY / s;
      var x0 = parseInt(win.el.style.left, 10) || 0;
      var y0 = parseInt(win.el.style.top, 10) || 0;
      var w0 = win.el.offsetWidth, h0 = win.el.offsetHeight;
      var west = dir.indexOf('w') >= 0, north = dir.indexOf('n') >= 0;
      var outline = window.CPLFX && CPLFX.outline(), at = null;

      function move(e2) {
        var dx = e2.clientX / s - sx, dy = e2.clientY / s - sy;
        var x = x0, y = y0, w = w0, h = h0;
        if (dir.indexOf('e') >= 0) w = Math.max(win.minWidth, Math.round(w0 + dx));
        if (dir.indexOf('s') >= 0) h = Math.max(win.minHeight, Math.round(h0 + dy));
        if (west)  { w = Math.max(win.minWidth, Math.round(w0 - dx));  x = x0 + (w0 - w); }
        if (north) { h = Math.max(win.minHeight, Math.round(h0 - dy)); y = y0 + (h0 - h); }
        if (outline) { at = { x: x, y: y, w: w, h: h }; CPLFX.frame(x, y, w, h); return; }
        win.el.style.left = x + 'px';
        win.el.style.top = y + 'px';
        win.el.style.width = w + 'px';
        win.el.style.height = h + 'px';
        if (win.onResize) win.onResize(win);
      }
      function up() {
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
        if (outline) {
          CPLFX.frameOff();
          if (at) {
            win.el.style.left = at.x + 'px'; win.el.style.top = at.y + 'px';
            win.el.style.width = at.w + 'px'; win.el.style.height = at.h + 'px';
            if (win.onResize) win.onResize(win);
          }
        }
      }
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    });
  }

  return {
    init: init, open: open, close: close, focus: focus, find: find,
    setTitle: setTitle, setIcon: setIcon, minimize: minimize, restore: restore,
    blurAll: blurAll, screenScale: screenScale, mouseEvent: mouseEvent, sysMenu: sysMenu, sysMenuKey: sysMenuKey,
    get focused() { return focused; },        /* the window in front, null on the desktop */
    /* the keyboard: the menu bar, and Tab, Enter and Escape in a dialog */
    openBar: openBar, toggleBar: toggleBar, barKey: barKey, barLetter: barLetter,
    disarm: disarm, get barArmed() { return !!armed; }, get tracking() { return tracking; },
    tabNext: tabNext, defaultButton: defaultButton, escape: escape,
    toggleMax: toggleMax, place: place,
    taskMenu: null,               /* the shell sets this; see taskButtonMenu */
    get list() { return wins; }
  };
})();


/* ---------- tooltips ---------- */

/* The system's own tooltips, drawn inside the machine rather than by the browser: a pale
   yellow box with a black border that fades in once the pointer has rested on something
   for half a second, sits just under the pointer, and goes after five seconds, on a click
   or a key, or when the pointer moves off. Moving straight on to the next thing that has a
   tip shows its tip almost at once, as the real ones do.
   An element gets its tip from data-tip, or from a _tip function for text that changes or
   is only wanted some of the time; an empty string means no tip. */
var Tip = (function () {
  var INITIAL = 500, RESHOW = 100, AUTOPOP = 5000;
  var box = null, owner = null, wait = null, pop = null, shown = false, lastShown = 0;
  var px = 0, py = 0;

  function source(t) {
    while (t && t.nodeType === 1) {
      if (t._tip || t.hasAttribute('data-tip')) return t;
      t = t.parentNode;
    }
    return null;
  }

  function textOf(el) {
    var t = typeof el._tip === 'function' ? el._tip() : el.getAttribute('data-tip');
    return t || '';
  }

  function hide() {
    clearTimeout(wait);
    clearTimeout(pop);
    wait = pop = null;
    if (shown) lastShown = Date.now();
    shown = false;
    if (box) box.classList.remove('on');
  }

  function show() {
    if (!owner || !owner.isConnected) return;
    var text = textOf(owner);
    if (!text) return;
    box.textContent = text;
    box.classList.add('on');
    /* under the pointer and clear of its arrow, kept on the screen */
    var w = box.offsetWidth, h = box.offsetHeight;
    var x = px, y = py + 20;
    if (x + w > SCREEN.w - 2) x = SCREEN.w - 2 - w;
    if (y + h > SCREEN.h - 2) y = py - h - 4;
    box.style.left = Math.max(0, Math.round(x)) + 'px';
    box.style.top = Math.max(0, Math.round(y)) + 'px';
    shown = true;
    pop = setTimeout(hide, AUTOPOP);
  }

  function init() {
    var scr = document.getElementById('screen');
    box = document.createElement('div');
    box.id = 'tip';
    scr.appendChild(box);
    scr.addEventListener('mousemove', function (e) {
      var r = scr.getBoundingClientRect(), k = r.width / SCREEN.w;
      px = (e.clientX - r.left) / k;
      py = (e.clientY - r.top) / k;
      var el = source(e.target);
      if (el === owner) return;
      var quick = shown || Date.now() - lastShown < 300;
      hide();
      owner = el;
      if (el) wait = setTimeout(show, quick ? RESHOW : INITIAL);
    });
    scr.addEventListener('mouseleave', function () { hide(); owner = null; });
    /* a press or a key puts the tip away until the pointer moves on to something else */
    document.addEventListener('mousedown', hide, true);
    document.addEventListener('keydown', hide, true);
    document.addEventListener('wheel', hide, true);
  }

  return { init: init, hide: hide };
})();


/* ---------- popup menus ---------- */

var Menu = (function () {
  var box;
  /* A menu never takes the keyboard focus, so choosing from one leaves the text box or
     rename field that was being edited still being edited, as real menus do. */
  function init() {
    box = document.getElementById('ctxmenu');
    box.addEventListener('mousedown', function (e) { e.preventDefault(); });
  }

  /* Rows are built by Flyout, so a context menu entry can carry an `items` array and
     cascade exactly like a Start menu one. Every menu takes the keyboard while it is up;
     opts are Flyout.kbBegin's, plus onHide, run when this menu goes. */
  var after = null;
  function show(x, y, items, opts) {
    opts = opts || {};
    if (after) { var a = after; after = null; a(); }
    Flyout.closeAll();
    Flyout.fill(box, items, 0, hide);
    box.classList.remove('hidden');
    Flyout.alignKeys(box);
    var w = box.offsetWidth, h = box.offsetHeight;
    box.style.left = Math.min(x, SCREEN.w - w - 2) + 'px';
    box.style.top = Math.min(y, SCREEN.h - 28 - h - 2) + 'px';
    after = opts.onHide || null;
    Flyout.kbBegin(box, { first: opts.first, cues: opts.cues, side: opts.side,
                          escape: opts.escape || hide });
  }
  function hide() {
    if (!box) return;
    Flyout.closeAll();
    box.classList.add('hidden');
    Flyout.kbEnd(box);
    if (after) { var a = after; after = null; a(); }
  }
  return { init: init, show: show, hide: hide };
})();


/* ---------- start menu ---------- */

var StartMenu = (function () {
  var box, btn, open = false;

  function init(items) {
    box = document.getElementById('startmenu');
    btn = document.getElementById('startbtn');
    var host = document.getElementById('startitems');
    Flyout.fill(host, items, 0, hide, 'start');

    /* an entry that can be taken off the menu gets a right-click for it */
    var rows = host.querySelectorAll('.mitem');
    var i = 0;
    items.forEach(function (it) {
      if (it === '-' || it.sep) return;
      var d = rows[i++];
      if (!d || !it.onRemove) return;
      d.oncontextmenu = function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        var r = document.getElementById('screen').getBoundingClientRect();
        var s = r.width / SCREEN.w;
        hide();
        Menu.show((ev.clientX - r.left) / s, (ev.clientY - r.top) / s,
                  [{ label: '&Remove', action: it.onRemove }]);
      };
    });

    btn.onclick = function (ev) { ev.stopPropagation(); toggle(); };
  }

  function toggle() { open ? hide() : showMenu(); }

  /* The arrows, Enter and Escape work the Start menu as they do any menu, and since its
     entries are files, typing the first letter of a name picks it as well. */
  function showMenu() {
    Menu.hide();
    box.classList.remove('hidden');
    btn.classList.add('down');
    open = true;
    Flyout.kbBegin(document.getElementById('startitems'), { letters: true, escape: hide });
  }

  function hide() {
    if (!box) return;
    Flyout.closeAll();
    box.classList.add('hidden');
    btn.classList.remove('down');
    open = false;
    Flyout.kbEnd(document.getElementById('startitems'));
  }

  return { init: init, hide: hide, toggle: toggle, get isOpen() { return open; } };
})();
