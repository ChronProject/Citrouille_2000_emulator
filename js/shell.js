/* Citrouille Tarte 2000 - the shell's right-click menus and the windows they open
   One builder makes the menu for anything the shell lists (a file, a folder, a drive, a
   shortcut), so the desktop, Explorer, the Start menu, Quick Launch and Search all give
   the same menu for the same thing. The windows here are the ones those menus and the
   taskbar open: Search, Task Manager, the volume and sound settings, Date/Time, the
   shortcut and folder wizards, and the small dialogs behind Format, Copy Disk, Open With
   and Rename. */

var SHELL = (function () {

  var ICON = 'assets/icons/';
  var count = 0;

  function refresh() { EXPLORERS.refreshAll(); }
  function dialog(t, m, o) { return APPS.dialog(t, m, o); }
  dialog.warning = function (t, m, o) { return APPS.dialog.warning(t, m, o); };
  dialog.error = function (t, m, o) { return APPS.dialog.error(t, m, o); };
  dialog.quiet = function (t, m, o) { return APPS.dialog.quiet(t, m, o); };
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function nameOf(path) { return path.split('\\').pop(); }
  function driveOf(path) { return String(path || '').split('\\')[0].toUpperCase(); }

  /* what kind of thing an entry is, which decides the commands it gets */
  function kindOf(node, path) {
    if (!node) return 'none';
    if (/^[A-Za-z]:$/.test(path)) return 'drive';
    if (FS.isSystemIcon(node, path)) return node.app === 'my-computer' ? 'mycomputer' : 'bin';
    if (node.virtual) return 'control';
    if (node.applet) return 'applet';
    if (node.type === 'folder') return 'folder';
    if (node.kind === 'lnk' || node.target) return 'lnk';
    if (node.app) return 'exe';
    return 'file';
  }

  var TEXT = ['txt', 'ini', 'bat', 'log', 'inf', 'doc'];
  var PICTURES = ['bmp', 'png', 'gif', 'jpg', 'jpeg'];
  var SOUNDS = ['wav', 'mp3'];

  /* the programs a type can be opened with, for Open With */
  function programsFor(node) {
    var ext = FS.extOf(node.name), out = [];
    var own = FS.openerFor(node);
    if (own && own !== 'cmd') out.push(own);
    function offer(id) { if (APPS.registry[id] && out.indexOf(id) < 0) out.push(id); }
    if (TEXT.indexOf(ext) >= 0) { offer('notepad'); offer('taperlettre'); }
    if (PICTURES.indexOf(ext) >= 0) { offer('imageview'); offer('paint'); }
    if (SOUNDS.indexOf(ext) >= 0) { offer('sound'); offer('mplayer'); }
    /* a CD track holds no sound of its own, so Sound Recorder cannot open it */
    if (ext === 'cda') { offer('cdplayer'); offer('mplayer'); }
    return out;
  }

  function appLabel(id) {
    var a = APPS.registry[id];
    return a ? a.label.replace('\n', ' ') : id;
  }
  function appIcon(id) {
    var a = APPS.registry[id];
    return a ? (a.icon16 || a.icon) : ICON + 'file-exe16.png';
  }

  /* ---------- the item menu ---------- */

  /* ctx describes the item and what the place it is listed in can do with it:
       node, path, many    the item, and whether more than one is picked
       open()              what double clicking it does in that place
       cut, copy, paste, del, rename, props, shortcut, emptyBin, restore
                           the place's own commands; any left out are left off the menu
       sortByName          the Start menu's own command
     Entries are in the order the real menus list them, with the default in bold. */
  function itemMenu(ctx) {
    var node = ctx.node, path = ctx.path, k = kindOf(node, path);
    /* an item of Control Panel's own folders, such as a printer, has its own menu */
    if (node && node.menu) return clean(node.menu(ctx));
    var out = [];
    function add(it) { out.push(it); }
    function sep() { if (out.length && out[out.length - 1] !== '-') out.push('-'); }
    function cmd(label, fn, extra) {
      if (!fn) return;
      var it = { label: label, action: fn };
      if (extra) Object.keys(extra).forEach(function (x) { it[x] = extra[x]; });
      add(it);
    }
    var one = !ctx.many;

    if (k === 'drive') {
      var dk = FS.driveKind(path);
      if (dk === 'cd') {
        cmd('Auto&Play', function () { autoPlay(path, ctx); }, { bold: FS.hasDisc(path) });
        cmd('&Open', ctx.open, { bold: !FS.hasDisc(path) });
      } else cmd('&Open', ctx.open, { bold: true });
      cmd('E&xplore', function () { explore(path); });
      cmd('S&earch...', function () { search(path); });
      sep();
      if (dk === 'floppy') cmd('Cop&y Disk...', function () { copyDisk(path); });
      if (dk === 'cd') cmd('E&ject', function () { FS.eject(path); refresh(); });
      else cmd('Form&at...', function () { format(path); });
      sep();
      cmd('Create &Shortcut', ctx.shortcut);
      sep();
      cmd('P&roperties', ctx.props);
      return clean(out);
    }

    if (k === 'mycomputer') {
      cmd('&Open', ctx.open, { bold: true });
      cmd('E&xplore', function () { explore(''); });
      cmd('S&earch...', function () { search('C:'); });
      cmd('Mana&ge', function () {
        CPANEL.computerManagement();
      });
      sep();
      cmd('Create &Shortcut', ctx.shortcut);
      cmd('Rena&me', ctx.rename);
      sep();
      cmd('P&roperties', ctx.props);
      return clean(out);
    }

    /* Control Panel and its applets can be opened and have shortcuts made, nothing more */
    if (k === 'control') {
      cmd('&Open', ctx.open, { bold: true });
      cmd('E&xplore', function () { explore(FS.CONTROL); });
      sep();
      cmd('Create &Shortcut', ctx.shortcut);
      return clean(out);
    }
    if (k === 'applet') {
      add({ label: '&Open', bold: true, disabled: !one, action: ctx.open });
      sep();
      cmd('Create &Shortcut', ctx.shortcut);
      return clean(out);
    }

    if (k === 'bin') {
      cmd('&Open', ctx.open, { bold: true });
      cmd('E&xplore', function () { explore(FS.RECYCLED); });
      add({ label: 'Empty Recycle &Bin', disabled: FS.recycleCount() === 0,
            action: ctx.emptyBin || function () { FS.emptyRecycle(); refresh(); } });
      sep();
      cmd('Create &Shortcut', ctx.shortcut);
      sep();
      cmd('P&roperties', ctx.props);
      return clean(out);
    }

    /* the verbs at the top, which depend on what the item is */
    if (k === 'folder') {
      add({ label: '&Open', bold: true, disabled: !one, action: ctx.open });
      add({ label: 'E&xplore', disabled: !one, action: function () { explore(path); } });
      add({ label: 'S&earch...', disabled: !one, action: function () { search(path); } });
    } else if (k === 'lnk') {
      add({ label: '&Open', bold: true, disabled: !one, action: ctx.open });
      add({ label: '&Find Target...', disabled: !one, action: function () { findTarget(node); } });
    } else if (k === 'exe') {
      add({ label: '&Open', bold: true, disabled: !one, action: ctx.open });
    } else {
      var ext = FS.extOf(node.name);
      var progs = programsFor(node);
      if (ext === 'cda') {
        add({ label: '&Play', bold: true, disabled: !one, action: ctx.open });
      } else if (SOUNDS.indexOf(ext) >= 0) {
        add({ label: '&Play', bold: true, disabled: !one, action: ctx.open });
        add({ label: '&Open', disabled: !one, action: function () {
          APPS.run(FS.openerFor(node) || 'sound', node, path, { noPlay: true }); } });
      } else if (FS.openerFor(node)) {
        add({ label: '&Open', bold: true, disabled: !one, action: ctx.open });
        /* Edit opens a picture in Paint and a batch file in Notepad, where Open shows the
           picture or runs the batch file */
        if (PICTURES.indexOf(ext) >= 0 && APPS.registry.paint) {
          add({ label: '&Edit', disabled: !one, action: function () { APPS.run('paint', node, path); } });
        }
        if (ext === 'bat') {
          add({ label: '&Edit', disabled: !one, action: function () { APPS.run('notepad', node, path); } });
        }
      } else {
        /* a type nothing is set to open: the default is to ask */
        add({ label: 'Open Wit&h...', bold: true, disabled: !one,
              action: function () { chooseProgram(node, path); } });
      }
      if (TEXT.indexOf(ext) >= 0 || PICTURES.indexOf(ext) >= 0) {
        add({ label: '&Print', disabled: !one, action: function () {
          APPS.noPrinter(appLabel(FS.openerFor(node) || 'notepad')); } });
      }
      if (progs.length && one) {
        add({ label: 'Open Wit&h', items: progs.map(function (id) {
          return { label: appLabel(id).replace(/&/g, '&&'), icon: appIcon(id),
                   action: function () { APPS.run(id, node, path); } };
        }).concat(['-', { label: '&Choose Program...',
                          action: function () { chooseProgram(node, path); } }]) });
      }
    }

    if (ctx.restore) { sep(); cmd('R&estore', ctx.restore); }
    sep();
    if (ctx.sendTo !== false) add({ label: 'Se&nd To', items: sendToItems(ctx) });
    sep();
    cmd('Cu&t', ctx.cut);
    cmd('&Copy', ctx.copy);
    if (k === 'folder' && ctx.paste) {
      add({ label: '&Paste', disabled: !one || !FS.canPaste(path), action: ctx.paste });
    }
    sep();
    if (ctx.shortcut) add({ label: 'Create &Shortcut', disabled: !one, action: ctx.shortcut });
    cmd('&Delete', ctx.del);
    if (ctx.rename) add({ label: 'Rena&me', disabled: !one, action: ctx.rename });
    if (ctx.sortByName) { sep(); cmd('Sort &by Name', ctx.sortByName); }
    sep();
    cmd('P&roperties', ctx.props);
    return clean(out);
  }

  /* no separator at either end or two in a row */
  function clean(list) {
    var out = [];
    list.forEach(function (it) {
      if (it === '-' && (!out.length || out[out.length - 1] === '-')) return;
      out.push(it);
    });
    while (out.length && out[out.length - 1] === '-') out.pop();
    return out;
  }

  /* ---------- Send To ---------- */

  /* The floppy gets a copy. The desktop gets a shortcut. My Documents gets the file
     itself when it is on the same drive and a copy when it is not, which is what
     dropping it there would do. */
  function sendToItems(ctx) {
    var paths = ctx.paths || [ctx.path];
    return [
      { label: '3\u00BD Floppy (A:)', icon: ICON + 'drive-floppy16.png', action: function () {
        FS.batch('Copy', function () { paths.forEach(function (p) { FS.copyTo(p, 'A:'); }); });
        refresh();
      } },
      { label: 'Desktop (create shortcut)', icon: ICON + 'desktop16.png', action: function () {
        paths.forEach(function (p) { FS.createShortcut(p, FS.DESKTOP); });
        refresh();
      } },
      { label: 'My Documents', icon: ICON + 'sm-documents16.png', action: function () {
        var docs = 'C:\\My Documents';
        FS.batch('Move', function () {
          paths.forEach(function (p) {
            if (FS.same(FS.parentPath(p), docs)) return;
            FS.drop(p, docs);
          });
        });
        refresh();
      } }
    ];
  }

  /* ---------- small windows ---------- */

  /* a dialog window laid out with the shell's panels; build fills the panel */
  function box(id, title, icon, w, h, build, extra) {
    var o = { id: id, title: title, icon: icon || ICON + 'msg-info16.png', width: w, height: h,
              resizable: false, dialog: true,
              build: function (body, win) {
                var d = document.createElement('div');
                d.className = 'sh-wrap';
                body.appendChild(d);
                build(d, win);
              } };
    if (extra) Object.keys(extra).forEach(function (k) { o[k] = extra[k]; });
    return WM.open(o);
  }

  /* The label is in a span so it can be centred on whole pixels (see win2k.css). */
  function button(label, fn, cls) {
    var b = document.createElement('button');
    b.className = 'w2k' + (cls ? ' ' + cls : '');
    b.appendChild(document.createElement('span')).textContent = label;
    b.onclick = fn;
    return b;
  }

  function field(value, cls) {
    var i = document.createElement('input');
    i.className = 'w2k-field' + (cls ? ' ' + cls : '');
    i.spellcheck = false;
    i.value = value || '';
    i.addEventListener('keydown', function (e) { e.stopPropagation(); });
    return i;
  }

  function row() {
    var r = document.createElement('div');
    r.className = 'sh-row';
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) r.appendChild(arguments[i]);
    return r;
  }

  function text(s, cls) {
    var t = document.createElement('div');
    t.className = 'sh-text' + (cls ? ' ' + cls : '');
    t.textContent = s;
    return t;
  }

  function btnRow() {
    var r = document.createElement('div');
    r.className = 'sh-btns';
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) r.appendChild(arguments[i]);
    return r;
  }

  /* A list box: rows of { label, icon, cols } with one picked. onPick fires on a click
     and onOpen on a double click. */
  function listBox(rows, opts) {
    opts = opts || {};
    var l = document.createElement('div');
    l.className = 'sh-list';
    var picked = opts.picked == null ? -1 : opts.picked;
    function draw() {
      l.innerHTML = '';
      rows.forEach(function (r, i) {
        var d = document.createElement('div');
        d.className = 'sh-opt' + (i === picked ? ' sel' : '') + (r.head ? ' head' : '');
        if (r.indent) d.style.paddingLeft = (3 + r.indent) + 'px';
        if (r.icon) { var im = document.createElement('img'); im.src = r.icon; im.alt = ''; d.appendChild(im); }
        if (r.cols) {
          d.style.gap = '0';
          if (im) im.style.marginRight = '4px';
          r.cols.forEach(function (c, j) {
            var s = document.createElement('div');
            s.className = 'c' + (opts.align && opts.align[j] === 'r' ? ' sh-num' : '');
            /* the first column shares its width with the icon, so the columns stay
               under their headings */
            s.style.width = (opts.widths[j] - (j === 0 && r.icon ? 20 : 0) - (j === 0 ? 3 : 0)) + 'px';
            s.textContent = c;
            d.appendChild(s);
          });
        } else {
          var s2 = document.createElement('span');
          s2.textContent = r.label;
          d.appendChild(s2);
        }
        if (!r.head) {
          d.onmousedown = function () { picked = i; draw(); if (opts.onPick) opts.onPick(i, r); };
          d.ondblclick = function () { if (opts.onOpen) opts.onOpen(i, r); };
          if (opts.onContext) {
            d.oncontextmenu = function (ev) {
              ev.preventDefault(); ev.stopPropagation();
              picked = i; draw();
              opts.onContext(i, r, ev);
            };
          }
        }
        l.appendChild(d);
      });
    }
    draw();
    l.redraw = function (newRows, keep) { rows = newRows; if (!keep) picked = -1; draw(); };
    l.picked = function () { return picked; };
    /* picks a row from outside, without onPick, and scrolls it into view; -1 picks none */
    l.pick = function (i) {
      picked = i;
      draw();
      var r = l.children[i];
      if (!r) return;
      var top = r.offsetTop - l.firstChild.offsetTop;
      if (top < l.scrollTop) l.scrollTop = top;
      else if (top + r.offsetHeight > l.scrollTop + l.clientHeight) l.scrollTop = top + r.offsetHeight - l.clientHeight;
    };
    return l;
  }

  /* a heading row for a list with columns */
  function colHead(names, widths) {
    var h = document.createElement('div');
    h.className = 'sh-cols';
    names.forEach(function (n, i) {
      var d = document.createElement('div');
      d.style.width = widths[i] + 'px';
      d.textContent = n;
      h.appendChild(d);
    });
    return h;
  }

  /* A drop-down list: the field shows the choice and pressing it opens the list under it,
     on the screen so it can hang past the bottom of the window. */
  function combo(options, value, onChange) {
    var c = document.createElement('div');
    c.className = 'sh-combo';
    var t = document.createElement('span');
    var b = document.createElement('button');
    b.className = 'sh-drop';
    c.appendChild(t); c.appendChild(b);
    var current = value;
    function show() {
      var o = options.filter(function (x) { return x.value === current; })[0];
      t.textContent = o ? o.label : '';
    }
    show();
    var pop = null;
    function close() {
      if (!pop) return;
      pop.remove(); pop = null;
      document.removeEventListener('mousedown', outside, true);
    }
    /* the list's own scroll bar counts as the list (see js/scrollbars.js) */
    function outside(e) {
      var t = SCROLLBARS.owner(e.target);
      if (pop && !pop.contains(t) && !c.contains(t)) close();
    }
    c.onmousedown = function (e) {
      e.preventDefault();
      if (pop) { close(); return; }
      var scr = document.getElementById('screen');
      var sr = scr.getBoundingClientRect(), cr = c.getBoundingClientRect(), k = sr.width / SCREEN.w;
      pop = document.createElement('div');
      pop.className = 'sh-pop';
      pop.style.left = Math.round((cr.left - sr.left) / k) + 'px';
      pop.style.top = Math.round((cr.bottom - sr.top) / k) + 'px';
      pop.style.width = Math.round(cr.width / k) + 'px';
      options.forEach(function (o) {
        var r = document.createElement('div');
        r.className = 'sh-popopt' + (o.value === current ? ' sel' : '');
        r.textContent = o.label;
        r.onmouseenter = function () {
          pop.querySelectorAll('.sh-popopt').forEach(function (x) { x.classList.remove('sel'); });
          r.classList.add('sel');
        };
        r.onmousedown = function (ev) {
          ev.preventDefault();
          current = o.value; show(); close();
          if (onChange) onChange(current);
        };
        pop.appendChild(r);
      });
      pop._close = close;                   /* Escape shuts it, as it does a real list */
      scr.appendChild(pop);
      /* a long list opens scrolled so the current choice is its top row */
      var cur = pop.querySelector('.sel');
      if (cur && cur.offsetTop + cur.offsetHeight > pop.clientHeight) pop.scrollTop = cur.offsetTop;
      document.addEventListener('mousedown', outside, true);
    };
    c.value = function () { return current; };
    c.set = function (v) { current = v; show(); };
    c.setOptions = function (o, v) { options = o; current = v; show(); };
    c.close = close;
    /* For a translation too long for the width chosen for Kanish (see fitPage()): a list
       given a width whose choices do not all fit in it as laid out stops giving up any
       of that width to its row, and grows by as much as its longest choice needs. */
    c.fit = function () {
      if (!c.style.width || t.parentNode !== c) return;
      function need() {
        var n = 0;
        options.forEach(function (o) { t.textContent = o.label; n = Math.max(n, t.scrollWidth - t.clientWidth); });
        show();
        return n;
      }
      if (need() <= 0) return;
      c.style.minWidth = c.style.width;
      c.style.width = c.style.minWidth = parseInt(c.style.width, 10) + Math.max(0, need()) + 'px';
    };
    return c;
  }

  /* A drop-down whose field can be typed into, like the font and size boxes on a format
     bar. It is combo() with its field swapped for a text box, so the list behaves exactly
     as combo()'s does. A choice from the list goes to onCommit(value, true) at once. What
     is typed goes to onCommit(text, false) when Enter is pressed or the box loses focus,
     and only if it was changed. Escape drops what was typed. Up or Down opens the list.
     set() shows any value, one in the list or not. opts.max limits how many characters
     fit, opts.onDone runs after Enter and opts.onCancel after Escape, which is where the
     program hands the keyboard back to its document. */
  function editCombo(options, value, onCommit, opts) {
    opts = opts || {};
    var edited = false;
    var field = document.createElement('input');
    var c = combo(options, value, function (v) {
      field.value = labelOf(v);
      edited = false;
      onCommit(v, true);
    });
    var open = c.onmousedown;
    function labelOf(v) {
      var o = options.filter(function (x) { return x.value === v; })[0];
      return o ? o.label : v == null ? '' : String(v);
    }
    function commit() {
      if (!edited) return;
      edited = false;
      onCommit(field.value, false);
    }
    field.className = 'sh-edit';
    field.spellcheck = false;
    if (opts.max) field.maxLength = opts.max;
    field.value = labelOf(value);
    c.replaceChild(field, c.firstChild);
    /* a press in the text box puts the caret there and shuts the list if it is open, as a
       press anywhere outside an open list does; a press on the arrow opens or shuts it */
    c.onmousedown = function (e) {
      if (e.target === field) c.close();
      else open.call(c, e);
    };
    field.addEventListener('input', function () { edited = true; });
    field.addEventListener('blur', commit);
    field.addEventListener('keydown', function (e) {
      e.stopPropagation();
      if (e.key === 'Enter') {
        e.preventDefault();
        commit();
        if (opts.onDone) opts.onDone();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        edited = false;
        if (opts.onCancel) opts.onCancel();
      } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !e.altKey && !e.ctrlKey) {
        e.preventDefault();
        open.call(c, { preventDefault: function () {} });
      }
    });
    var setBase = c.set, setOptionsBase = c.setOptions;
    c.set = function (v) { setBase(v); field.value = labelOf(v); edited = false; };
    c.setOptions = function (o, v) { options = o; setOptionsBase(o, v); field.value = labelOf(v); edited = false; };
    c.value = function () { return field.value; };
    c.field = field;
    return c;
  }

  /* A slider: horizontal or vertical, from 0 to 1, with the thumb on whole pixels. */
  function slider(dir, length, value, onChange) {
    var s = document.createElement('div');
    s.className = 'sh-slider ' + dir;
    if (dir === 'h') { s.style.width = length + 'px'; s.style.height = '22px'; }
    else { s.style.height = length + 'px'; s.style.width = '22px'; }
    var ch = document.createElement('div'); ch.className = 'chan';
    var th = document.createElement('div'); th.className = 'thumb';
    s.appendChild(ch); s.appendChild(th);
    var v = value;
    /* The row a slider sits in can squeeze it narrower than the length it was built with,
       so the thumb's travel follows the track as it is laid out. */
    function travel() {
      var w = (dir === 'h' ? s.offsetWidth : s.offsetHeight) || length;
      return w - 11;
    }
    function place() {
      var t = travel();
      if (dir === 'h') th.style.left = Math.round(v * t) + 'px';
      else th.style.top = Math.round((1 - v) * t) + 'px';
    }
    place();
    if (window.ResizeObserver) new ResizeObserver(place).observe(s);
    function fromEvent(e) {
      var r = s.getBoundingClientRect(), k = WM.screenScale(), travelPx = travel();
      var pos = dir === 'h' ? (e.clientX - r.left) / k - 5 : (e.clientY - r.top) / k - 5;
      var f = Math.max(0, Math.min(travelPx, Math.round(pos))) / travelPx;
      v = dir === 'h' ? f : 1 - f;
      place();
      if (onChange) onChange(v);
    }
    s.onmousedown = function (e) {
      e.preventDefault(); e.stopPropagation();
      fromEvent(e);
      function mv(e2) { fromEvent(e2); }
      function up() { document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up); }
      document.addEventListener('mousemove', mv);
      document.addEventListener('mouseup', up);
    };
    s.value = function () { return v; };
    s.set = function (x) { v = x; place(); };
    return s;
  }

  /* A translation can make a sheet's tabs wider than the sheet. The localised Windows
     2000 widened such a dialog, so the window grows until its tabs fit, with the 2px the
     tab in front stands out by, and moves left by half as much to stay centred where it
     was. The pages are built after this, at the new width. Kanish (Kanland) never needs
     it and is left alone. */
  function fitTabs(strip) {
    if (!window.LANG || LANG.id() === 'kn') return;
    var over = strip.scrollWidth + 2 - strip.clientWidth;
    var w = strip.closest('.window');
    if (over <= 0 || !w) return;
    var wide = parseInt(w.style.width, 10) + over;
    var x = parseInt(w.style.left, 10) - Math.floor(over / 2);
    w.style.width = wide + 'px';
    w.style.left = Math.max(0, Math.min(x, SCREEN.w - wide)) + 'px';
  }

  /* The drop-down lists and the lists with columns on a sheet's page, made wide enough
     for their translated choices and headings once the page is built (see combo() and
     the Control Panel's table()). A button squeezed narrower than its translated label
     by the text beside it keeps its width, and the text wraps instead. Kanish (Kanland)
     is left alone. */
  function fitPage(p) {
    if (!window.LANG || LANG.id() === 'kn') return;
    p.querySelectorAll('.sh-combo, .cp-table').forEach(function (c) { if (c.fit) c.fit(); });
    p.querySelectorAll('button.w2k').forEach(function (b) {
      var s = b.firstChild;
      if (s && s.nodeName === 'SPAN' && s.offsetWidth > b.clientWidth - 20) b.style.flexShrink = '0';
    });
  }

  /* Property sheet tabs; each page is built the first time it is shown. The returned
     page has show(i) and current(), for a window that switches tabs from the keyboard. */
  function tabs(host, pages) {
    var strip = document.createElement('div');
    strip.className = 'sh-tabs';
    var page = document.createElement('div');
    page.className = 'sh-page';
    host.appendChild(strip);
    host.appendChild(page);
    var built = {}, cur = 0;
    function show(i) {
      cur = i;
      strip.querySelectorAll('.sh-tab').forEach(function (t, j) { t.classList.toggle('on', i === j); });
      Array.prototype.forEach.call(page.children, function (c) { c.style.display = 'none'; });
      if (!built[i]) {
        var p = document.createElement('div');
        p.style.cssText = 'display:flex;flex-direction:column;gap:8px;flex:1 1 auto;min-height:0';
        page.appendChild(p);
        pages[i].build(p);
        fitPage(p);
        built[i] = p;
      }
      built[i].style.display = 'flex';
    }
    pages.forEach(function (p, i) {
      var t = document.createElement('div');
      t.className = 'sh-tab';
      t.textContent = p.label;
      t.onmousedown = function () { show(i); };
      strip.appendChild(t);
    });
    fitTabs(strip);
    show(0);
    page.show = show;
    page.current = function () { return cur; };
    return page;
  }

  /* ---------- Properties, for places that have no Properties of their own ---------- */

  function properties(node, path) {
    if (window.CPANEL && FS.isSystemIcon(node, path)) {
      if (node.app === 'my-computer') { CPANEL.systemProperties(); return; }
      CPANEL.recycleProperties(); return;
    }
    var where = FS.parentPath(path);
    dialog.quiet(node.name + ' Properties',
           'Type: ' + FS.typeOf(node) +
           '\nLocation: ' + (where || 'My Computer') +
           (node.type === 'file' ? '\nSize: ' + (node.size || 0) + ' KB' : '') +
           (node.target ? '\nTarget: ' + node.target : ''),
           { icon: FS.iconFor(node) });
  }

  /* ---------- deleting ---------- */

  /* What Delete does, the way Windows 2000 does it. Items the bin takes are sent there,
     after asking when Recycle Bin Properties says to display the confirmation. Items that
     cannot go to the bin (those in the bin, on a floppy, on a drive set to keep nothing,
     or when Shift is held: opts.permanent) are deleted for good, which is always asked
     first. An item larger than the whole bin may be is offered for permanent deletion on
     its own. opts.done runs once the items are gone, and every window is refreshed. */
  function confirmDelete(list, forGood) {
    var one = list.length === 1, folder = one && list[0].node.type === 'folder', n = one ? list[0].node.name : '';
    if (!one) {
      return { title: 'Confirm Multiple File Delete', text: forGood
        ? 'Are you sure you want to delete these ' + list.length + ' items?'
        : 'Are you sure you want to send these ' + list.length + ' items to the Recycle Bin?' };
    }
    if (folder) {
      return { title: 'Confirm Folder Delete', text: forGood
        ? 'Are you sure you want to delete the folder \'' + n + '\' and all its contents?'
        : 'Are you sure you want to remove the folder \'' + n + '\' and move all its contents to the Recycle Bin?' };
    }
    return { title: 'Confirm File Delete', text: forGood
      ? 'Are you sure you want to delete \'' + n + '\'?'
      : 'Are you sure you want to send \'' + n + '\' to the Recycle Bin?' };
  }
  function deleteItems(paths, opts) {
    opts = opts || {};
    var items = [];
    paths.forEach(function (p) {
      var node = FS.resolve(p);
      if (node && !FS.locked(p) && !FS.isSystemIcon(node, p)) items.push({ path: p, node: node, how: opts.permanent ? 'perm' : FS.binHow(p) });
    });
    function finish(chosen) {
      if (chosen.length) {
        FS.batch('Delete', function () {
          chosen.forEach(function (it) { if (it.how === 'bin') FS.recycleAt(it.path); else FS.removeAt(it.path); });
        });
      }
      if (opts.done) opts.done(chosen);
      refresh();
    }
    if (!items.length) { finish([]); return; }
    var steps = [], chosen = [];
    var good = items.filter(function (it) { return it.how === 'perm'; });
    var bin = items.filter(function (it) { return it.how === 'bin'; });
    if (good.length) steps.push({ list: good, ask: confirmDelete(good, true), all: true });
    if (bin.length) steps.push({ list: bin, ask: FS.binConfig().confirm ? confirmDelete(bin, false) : null, all: true });
    items.filter(function (it) { return it.how === 'big'; }).forEach(function (it) {
      steps.push({ list: [it], ask: { title: 'Confirm File Delete',
        text: '\'' + it.node.name + '\' is too large for the Recycle Bin. Do you want to permanently delete it?' } });
    });
    (function next(i) {
      if (i >= steps.length) { finish(chosen); return; }
      var st = steps[i];
      if (!st.ask) { chosen = chosen.concat(st.list); next(i + 1); return; }
      dialog.quiet(st.ask.title, st.ask.text, { buttons: ['Yes', 'No'], onPick: function (a) {
        if (a === 'Yes') { chosen = chosen.concat(st.list); next(i + 1); }
        else if (st.all) finish([]);          /* No to the confirmation stops the whole command */
        else next(i + 1);
      } });
    })(0);
  }

  /* ---------- the drive commands ---------- */

  /* a CD drive with nothing in it, which is what the real shell says when asked to open
     one */
  function notReady(key, retry) {
    dialog.error(key + '\\', key + '\\ is not accessible.' + '\n\n' + 'The device is not ready.',
           { buttons: ['Retry', 'Cancel'], onPick: function (a) {
             if (a === 'Retry' && retry) retry();
           } });
  }

  /* AutoPlay on a disc opens it; with nothing in the drive there is nothing to play */
  function autoPlay(key, ctx) {
    if (!FS.hasDisc(key)) { notReady(key, function () { autoPlay(key, ctx); }); return; }
    /* an audio CD plays in CD Player, as it does in Windows 2000 */
    if (FS.driveKind(key) === 'cd' && FS.resolve(key).name.indexOf('Audio CD') === 0 && APPS.registry.cdplayer) {
      APPS.run('cdplayer', null, null, { autoplay: true });
      return;
    }
    if (ctx && ctx.open) ctx.open(); else APPS.explorer(key);
  }

  function explore(path) {
    if (path && FS.notReady(path)) { notReady(FS.notReady(path), function () { explore(path); }); return; }
    APPS.explore(path);
  }

  /* The Format box. The disk the machine is running from cannot be formatted. Formatting
     the floppy really does empty it, after the warning the real one gives. */
  function format(key) {
    var drive = FS.resolve(key);
    if (FS.driveKind(key) === 'fixed') {
      dialog.error('Format ' + drive.name, 'Citrouille cannot format this drive. Quit any disk utilities ' +
             'or other programs that are using this drive, and make sure that no window is ' +
             'displaying the contents of the drive. Then try formatting again.', { width: 400 });
      return;
    }
    box('format:' + key, 'Format ' + drive.name, ICON + 'drive-floppy16.png', 252, 330, function (d, win) {
      var cap = combo([{ value: '1.44', label: '3.5", 1.44MB, 512 bytes/sector' }], '1.44');
      var fs = combo([{ value: 'fat', label: 'FAT' }], 'fat');
      var unit = combo([{ value: 'def', label: 'Default allocation size' }], 'def');
      var label = field('');
      var quick = document.createElement('input'); quick.type = 'checkbox';
      d.appendChild(text('Capacity:')); d.appendChild(cap);
      d.appendChild(text('File system')); d.appendChild(fs);
      d.appendChild(text('Allocation unit size')); d.appendChild(unit);
      d.appendChild(text('Volume label')); d.appendChild(label);
      var g = document.createElement('fieldset'); g.className = 'sh-group';
      g.innerHTML = '<legend>Format options</legend>';
      var ql = document.createElement('label'); ql.className = 'sh-row';
      ql.appendChild(quick); ql.appendChild(document.createTextNode('Quick Format'));
      g.appendChild(ql);
      d.appendChild(g);
      var spacer = document.createElement('div'); spacer.className = 'sh-grow'; d.appendChild(spacer);
      var start = button('Start', function () {
        dialog.warning('Format ' + drive.name, 'WARNING: Formatting will erase ALL data on this disk.' +
               '\n' + 'To format the disk, click OK. To quit, click CANCEL.',
               { buttons: ['OK', 'Cancel'], onPick: function (a) {
                 if (a !== 'OK') return;
                 FS.formatDrive(key);
                 refresh();
                 dialog('Formatting ' + drive.name, 'Format Complete.');
               } });
      });
      d.appendChild(btnRow(start, button('Close', function () { WM.close(win); })));
    });
  }

  /* Copy Disk with one floppy drive: from A: to A:, swapping disks, which here leaves the
     disk as it was. */
  function copyDisk(key) {
    box('copydisk', 'Copy Disk', ICON + 'drive-floppy16.png', 320, 210, function (d, win) {
      var from = listBox([{ label: '3\u00BD Floppy (A:)', icon: ICON + 'drive-floppy16.png' }], { picked: 0 });
      var to = listBox([{ label: '3\u00BD Floppy (A:)', icon: ICON + 'drive-floppy16.png' }], { picked: 0 });
      from.style.height = to.style.height = '60px';
      var cols = document.createElement('div'); cols.className = 'sh-row'; cols.style.alignItems = 'flex-start';
      var c1 = document.createElement('div'); c1.className = 'sh-grow'; c1.style.cssText += ';display:flex;flex-direction:column;gap:4px';
      var c2 = c1.cloneNode();
      c1.appendChild(text('Copy from:')); c1.appendChild(from);
      c2.appendChild(text('Copy to:')); c2.appendChild(to);
      cols.appendChild(c1); cols.appendChild(c2);
      d.appendChild(cols);
      var status = text(' ');
      d.appendChild(status);
      d.appendChild(btnRow(button('Start', function () {
        status.textContent = 'Reading source disk...';
        setTimeout(function () {
          status.textContent = 'Writing to destination disk...';
          setTimeout(function () { status.textContent = 'Copy completed successfully.'; }, 900);
        }, 900);
      }), button('Close', function () { WM.close(win); })));
    });
  }

  /* ---------- Open With ---------- */

  /* The Open With box: every program that opens documents, the ones that suit the type
     first, and whether to make the choice stick. */
  function chooseProgram(node, path) {
    var ext = FS.extOf(node.name);
    var ids = (ext === 'cda' ? ['cdplayer', 'mplayer']
                             : ['notepad', 'taperlettre', 'imageview', 'paint', 'sound', 'mplayer']).filter(function (id) {
      return APPS.registry[id]; });
    var pick = Math.max(0, ids.indexOf(programsFor(node)[0]));
    box('openwith', 'Open With', ICON + 'file16.png', 300, 300, function (d, win) {
      d.appendChild(text('Click the program you want to use to open the file \'' + node.name + '\'.'));
      var list = listBox(ids.map(function (id) { return { label: appLabel(id), icon: appIcon(id) }; }),
                         { picked: pick, onPick: function (i) { pick = i; }, onOpen: function () { go(); } });
      list.style.flex = '1 1 auto';
      d.appendChild(text('Choose the program you want to use:'));
      d.appendChild(list);
      var always = document.createElement('input'); always.type = 'checkbox';
      always.checked = !FS.openerFor(node);
      var al = document.createElement('label'); al.className = 'sh-row';
      al.appendChild(always); al.appendChild(document.createTextNode('Always use this program to open these files'));
      d.appendChild(al);
      function go() {
        var id = ids[pick];
        if (!id) return;
        if (always.checked && ext) FS.setOpener(ext, id);
        WM.close(win);
        refresh();
        APPS.run(id, node, path);
      }
      d.appendChild(btnRow(button('OK', go), button('Cancel', function () { WM.close(win); })));
    });
  }

  /* ---------- Find Target ---------- */

  /* opens the folder the shortcut's target is in, with the target picked */
  function findTarget(node) {
    var target = node.target;
    if (!target && node.app) {
      var app = APPS.registry[node.app];
      if (!app || !app.exe) {
        dialog('Find Target', 'This shortcut does not point to a file.');
        return;
      }
      target = (app.system ? 'C:\\Citrouille' : 'C:\\Program Files\\' + app.label.replace('\n', ' ')) +
               '\\' + app.exe;
    }
    if (!FS.resolve(target)) {
      dialog.error('Problem with Shortcut', 'The item "' + nameOf(target) + '" that this shortcut refers ' +
             'to has been changed or moved, so this shortcut will no longer work properly.');
      return;
    }
    var w = APPS.explorer(FS.parentPath(target));
    if (w && w.selectName) w.selectName(nameOf(target));
  }

  /* ---------- Rename, for the places that have no in-place rename ---------- */

  function renameDialog(path, after) {
    var node = FS.resolve(path);
    if (!node) return;
    box('rename', 'Rename', ICON + 'file16.png', 300, 120, function (d, win) {
      var f = field(node.name);
      d.appendChild(row(text('New name:'), f));
      f.classList.add('sh-grow');
      function go() {
        var before = FS.lastError;
        if (f.value !== node.name && !FS.rename(path, f.value)) {
          /* the disk has already said why when it refused for a reason of its own */
          if (FS.lastError === before) dialog.error('Rename', 'Cannot rename ' + node.name + ': Access is denied.');
          return;
        }
        WM.close(win);
        refresh();
        if (after) after();
      }
      f.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
      d.appendChild(btnRow(button('OK', go), button('Cancel', function () { WM.close(win); })));
      setTimeout(function () { f.focus(); f.select(); }, 20);
    });
  }

  /* ---------- the menu a text box gives ---------- */

  /* Undo, Cut, Copy, Paste, Delete and Select All, the standard edit box menu. Cut and
     paste go through the machine's own clipboard, the one Notepad uses. */
  function editMenu(el) {
    if (el._editMenu) return el._editMenu();
    var ro = el.readOnly || el.disabled;
    var a = el.selectionStart, b = el.selectionEnd, some = b > a;
    function put(s) {
      el.focus();
      el.setSelectionRange(a, b);
      document.execCommand('insertText', false, s);
    }
    return [
      { label: '&Undo', disabled: ro, action: function () { el.focus(); document.execCommand('undo'); } },
      '-',
      { label: 'Cu&t', disabled: ro || !some, action: function () {
        APPS.setClip(el.value.slice(a, b)); put(''); } },
      { label: '&Copy', disabled: !some, action: function () { APPS.setClip(el.value.slice(a, b)); } },
      { label: '&Paste', disabled: ro || !APPS.getClip(), action: function () { put(APPS.getClip()); } },
      { label: '&Delete', disabled: ro || !some, action: function () { put(''); } },
      '-',
      { label: 'Select &All', action: function () { el.focus(); el.select(); } }
    ];
  }

  /* ---------- the Create Shortcut wizard ---------- */

  /* Two steps: where the shortcut points, then what it is called. The location can be a
     path on the machine or the name of a program's file. */
  function newShortcut(where) {
    var step = 1, target = '', title = '';
    box('newlnk:' + where, 'Create Shortcut', ICON + 'file16.png', 380, 200, function (d, win) {
      function resolveTarget(s) {
        s = s.trim().replace(/^"|"$/g, '');
        if (FS.resolve(s)) return { path: s };
        var low = s.toLowerCase().replace(/\.exe$/, '');
        var ids = Object.keys(APPS.registry);
        for (var i = 0; i < ids.length; i++) {
          var a = APPS.registry[ids[i]];
          if (a.exe && a.exe.toLowerCase().replace(/\.exe$/, '') === low) return { app: ids[i] };
        }
        return null;
      }
      function draw() {
        d.innerHTML = '';
        if (step === 1) {
          d.appendChild(text('This wizard helps you to create shortcuts to local or network programs, ' +
                             'files, folders, computers, or Internet addresses.'));
          d.appendChild(text('Type the location of the item:'));
          var f = field(target);
          f.classList.add('sh-grow');
          var browse = button('Browse...', function () {
            APPS.fileDialog({ mode: 'open', path: where, onPick: function (n, full) { f.value = full; } });
          });
          d.appendChild(row(f, browse));
          var sp = document.createElement('div'); sp.className = 'sh-grow'; d.appendChild(sp);
          var back = button('< Back', null); back.disabled = true;      /* the first page, as Windows greyed it */
          d.appendChild(btnRow(back, button('Next >', function () {
            var t = resolveTarget(f.value);
            if (!t) {
              dialog.error('Create Shortcut', 'The file ' + f.value + ' cannot be found.' + '\n' +
                     'Check the spelling and try again.');
              return;
            }
            target = f.value;
            var n = t.app ? APPS.registry[t.app].label.replace('\n', ' ') : nameOf(t.path);
            title = title || n;
            step = 2; draw();
          }), button('Cancel', function () { WM.close(win); })));
          d.querySelector('.sh-btns button').disabled = true;
          setTimeout(function () { f.focus(); }, 20);
        } else {
          d.appendChild(text('Type a name for this shortcut:'));
          var nf = field(title);
          d.appendChild(nf);
          var sp2 = document.createElement('div'); sp2.className = 'sh-grow'; d.appendChild(sp2);
          d.appendChild(btnRow(button('< Back', function () { title = nf.value; step = 1; draw(); }),
            button('Finish', function () {
              var t = resolveTarget(target);
              if (!t || !nf.value.trim()) return;
              if (t.app) {
                var a = APPS.registry[t.app];
                FS.add(where, FS.shortcut(nf.value.trim(), t.app, a.icon16 || a.icon, a.icon, a.icon24));
              } else {
                var made = FS.createShortcut(t.path, where);
                if (made) FS.rename(where + '\\' + made, nf.value.trim());
              }
              WM.close(win);
              refresh();
            }), button('Cancel', function () { WM.close(win); })));
          setTimeout(function () { nf.focus(); nf.select(); }, 20);
        }
      }
      draw();
    });
  }

  /* ---------- the Customize This Folder wizard ---------- */

  /* What a folder can be given: a picture behind its icons and a comment, which is what
     pointing at the folder then shows. */
  function customizeFolder(path, after) {
    var node = FS.resolve(path);
    if (!node) return;
    var step = 0, wantBg = true, wantComment = false;
    var bg = node.bg || '', comment = node.comment || '';
    var pictures = FS.search('C:', '', '').filter(function (r) {
      return r.node.type === 'file' && r.node.src && PICTURES.indexOf(FS.extOf(r.node.name)) >= 0;
    });
    box('custfolder:' + path, 'Customise This Folder', ICON + 'folder16.png', 380, 300, function (d, win) {
      function nav(back, nextLabel, next) {
        var sp = document.createElement('div'); sp.className = 'sh-grow'; d.appendChild(sp);
        d.appendChild(btnRow(button('< Back', back), button(nextLabel, next),
                             button('Cancel', function () { WM.close(win); })));
        if (!back) d.querySelector('.sh-btns button').disabled = true;
      }
      function draw() {
        d.innerHTML = '';
        if (step === 0) {
          d.appendChild(text('Welcome to the Customise This Folder Wizard', 'sh-title'));
          d.appendChild(text('This wizard helps you change how the folder "' + node.name + '" looks ' +
                             'when you open it.'));
          d.appendChild(text('To continue, click Next.'));
          nav(null, 'Next >', function () { step = 1; draw(); });
        } else if (step === 1) {
          d.appendChild(text('Choose what you want to change:'));
          var a = document.createElement('input'); a.type = 'checkbox'; a.checked = wantBg;
          var b = document.createElement('input'); b.type = 'checkbox'; b.checked = wantComment;
          var la = document.createElement('label'); la.className = 'sh-row';
          la.appendChild(a); la.appendChild(document.createTextNode('Modify background picture'));
          var lb = document.createElement('label'); lb.className = 'sh-row';
          lb.appendChild(b); lb.appendChild(document.createTextNode('Add folder comment'));
          d.appendChild(la); d.appendChild(lb);
          nav(function () { step = 0; draw(); }, 'Next >', function () {
            wantBg = a.checked; wantComment = b.checked;
            step = wantBg ? 2 : wantComment ? 3 : 4; draw();
          });
        } else if (step === 2) {
          d.appendChild(text('Select a background picture for this folder:'));
          var rows = [{ label: '(None)' }].concat(pictures.map(function (p) {
            return { label: p.node.name, icon: FS.iconFor(p.node), src: p.node.src };
          }));
          var cur = 0;
          rows.forEach(function (r, i) { if (r.src && r.src === bg) cur = i; });
          var l = listBox(rows, { picked: cur, onPick: function (i, r) { bg = r.src || ''; } });
          l.style.flex = '1 1 auto';
          d.appendChild(l);
          nav(function () { step = 1; draw(); }, 'Next >', function () { step = wantComment ? 3 : 4; draw(); });
        } else if (step === 3) {
          d.appendChild(text('Type the comment you want to appear when the pointer rests on this folder:'));
          var ta = document.createElement('textarea');
          ta.className = 'w2k-field';
          ta.style.cssText = 'flex:1 1 auto;height:auto;resize:none;padding:0 2px;line-height:14px';
          ta.value = comment;
          ta.addEventListener('input', function () { comment = ta.value; });
          ta.addEventListener('keydown', function (e) { e.stopPropagation(); });
          d.appendChild(ta);
          nav(function () { step = wantBg ? 2 : 1; draw(); }, 'Next >', function () { step = 4; draw(); });
        } else {
          d.appendChild(text('You have successfully completed the Customise This Folder Wizard.'));
          d.appendChild(text('To close this wizard, click Finish.'));
          nav(function () { step = wantComment ? 3 : wantBg ? 2 : 1; draw(); }, 'Finish', function () {
            if (wantBg) { if (bg) node.bg = bg; else delete node.bg; }
            if (wantComment) { if (comment.trim()) node.comment = comment.trim(); else delete node.comment; }
            WM.close(win);
            refresh();
            if (after) after();
          });
        }
      }
      draw();
    });
  }

  function toScreen(ev) {
    var sr = document.getElementById('screen').getBoundingClientRect(), k = sr.width / SCREEN.w;
    return { x: Math.round((ev.clientX - sr.left) / k), y: Math.round((ev.clientY - sr.top) / k) };
  }

  function group(title) {
    var g = document.createElement('fieldset');
    g.className = 'sh-group';
    var l = document.createElement('legend');
    l.textContent = title;
    g.appendChild(l);
    return g;
  }

  function statusBar(parts) {
    var s = document.createElement('div');
    s.className = 'statusbar';
    parts.forEach(function (p) {
      var sp = document.createElement('span');
      if (p.grow) sp.className = 'grow';
      if (p.width) sp.style.width = p.width + 'px';
      s.appendChild(sp);
    });
    return s;
  }

  /* ---------- Search ---------- */

  /* Search for Files and Folders: a name, words the file contains, and where to look, on
     the left; what was found, and the folder each one is in, on the right. */
  function search(lookIn) {
    count++;
    var id = 'search:' + count;
    var found = [];
    var W = [130, 150, 50, 110];
    var places = [{ value: '', label: 'Local Hard Drives (C:)' }];
    if (lookIn && !/^[A-Za-z]:$/.test(lookIn) && lookIn !== 'C:\\My Documents') {
      places.push({ value: lookIn, label: nameOf(lookIn) });
    }
    places.push({ value: 'C:\\My Documents', label: 'My Documents' });
    places.push({ value: FS.DESKTOP, label: 'Desktop' });
    FS.drives().forEach(function (dv) { places.push({ value: dv.key, label: dv.name }); });
    var start = lookIn == null ? '' : (lookIn === 'C:' ? '' : lookIn);

    return WM.open({
      id: id, title: 'Search Results', icon: ICON + 'search16.png',
      width: 650, height: 360, minWidth: 420, minHeight: 240,
      menu: [
        { label: '&File', items: [{ label: '&Close', action: function () { WM.close(WM.find(id)); } }] },
        { label: '&Help', items: [{ label: '&Help Topics', action: function () { APPS.helpTopics('find'); } }] }
      ],
      build: function (body, win) {
        var wrap = document.createElement('div');
        wrap.className = 'se-wrap';
        body.appendChild(wrap);

        var pane = document.createElement('div');
        pane.className = 'se-pane';
        var head = document.createElement('div');
        head.className = 'se-head';
        head.textContent = 'Search for Files and Folders';
        pane.appendChild(head);
        var named = field(''), has = field('');
        var look = combo(places, places.some(function (p) { return p.value === start; }) ? start : '');
        pane.appendChild(text('Search for files or folders named:'));
        pane.appendChild(named);
        pane.appendChild(text('Containing text:'));
        pane.appendChild(has);
        pane.appendChild(text('Look in:'));
        pane.appendChild(look);
        var go = button('Search Now', run);
        pane.appendChild(btnRow(go));
        wrap.appendChild(pane);

        var res = document.createElement('div');
        res.className = 'se-res';
        res.appendChild(colHead(['Name', 'In Folder', 'Size', 'Type'], W));
        var list = listBox([], {
          widths: W, align: [0, 0, 'r', 0],
          onOpen: function (i) {
            var r = found[i];
            if (r && FS.resolve(r.path) === r.node) APPS.openNode(r.node, r.path);
          },
          onContext: function (i, r, ev) {
            var f = found[i];
            if (!f) return;
            var p = toScreen(ev);
            Menu.show(p.x, p.y, [
              { label: 'Open Containing &Folder', action: function () {
                var w = APPS.explorer(FS.parentPath(f.path));
                if (w && w.selectName) w.selectName(f.node.name);
              } }, '-'
            ].concat(itemMenu({
              node: f.node, path: f.path,
              open: function () { APPS.openNode(f.node, f.path); },
              cut: function () { FS.setClip([f.path], 'cut'); },
              copy: function () { FS.setClip([f.path], 'copy'); },
              shortcut: function () { FS.createShortcut(f.path, FS.DESKTOP); refresh(); },
              del: function () { deleteItems([f.path], { done: run }); },
              props: function () { properties(f.node, f.path); }
            })));
          }
        });
        list.classList.add('se-list');
        res.appendChild(list);
        wrap.appendChild(res);

        var sb = statusBar([{ grow: true }]);
        body.appendChild(sb);
        var stat = sb.firstChild;
        stat.textContent = 'Enter your search criteria to begin.';

        function run() {
          var where = look.value();
          var roots = where ? [where] : FS.drives().filter(function (dv) {
            return FS.driveKind(dv.key) === 'fixed';
          }).map(function (dv) { return dv.key; });
          found = [];
          roots.forEach(function (r) {
            if (FS.notReady(r)) return;
            found = found.concat(FS.search(r, named.value, has.value));
          });
          draw();
          WM.setTitle(win, 'Search Results' + (named.value ? ' - ' + named.value : ''));
        }
        function draw() {
          list.redraw(found.map(function (f) {
            return { icon: FS.iconFor(f.node), cols: [
              f.node.name, FS.parentPath(f.path),
              f.node.type === 'file' ? (f.node.size || 0) + ' KB' : '', FS.typeOf(f.node)
            ] };
          }));
          stat.textContent = found.length + ' file(s) found';
        }
        /* a result that has since been deleted, moved or renamed drops off the list, the
           way the real one keeps up with the disk */
        EXPLORERS.add(id, function () {
          var kept = found.filter(function (f) { return FS.resolve(f.path) === f.node; });
          if (kept.length !== found.length) { found = kept; draw(); }
        });
        win.onClose = function () { EXPLORERS.remove(id); };
        [named, has].forEach(function (f) {
          f.addEventListener('keydown', function (e) { if (e.key === 'Enter') run(); });
        });
        setTimeout(function () { named.focus(); }, 20);
      }
    });
  }

  /* ---------- Task Manager ---------- */

  /* Applications lists the open windows; Processes the programs behind them, each
     Notepad window its own process and every Explorer window one shared explorer.exe;
     Performance the processor and memory. The figures are the machine's own: 128 MB of
     memory, and a processor that has very little to do. */
  var TOTAL_K = 130544, BASE_K = 41896, LIMIT_K = 316040;
  var pidMap = {}, nextPid = 1124;
  function pidOf(key) {
    if (!pidMap[key]) { pidMap[key] = nextPid; nextPid += 4 * (1 + (nextPid % 5)); }
    return pidMap[key];
  }
  var EXPLORER_APPS = ['file-explorer', 'my-computer', 'recycle-bin'];

  function processes() {
    var list = [
      { name: 'System Idle Process', pid: 0, mem: 16, system: true },
      { name: 'System', pid: 8, mem: 212, system: true },
      { name: 'explorer.exe', pid: pidOf('explorer'), mem: 9440, wins: [] }
    ];
    WM.list.forEach(function (w) {
      if (w.id === 'taskmgr') return;
      var app = w.app && APPS.registry[w.app];
      if (!app || EXPLORER_APPS.indexOf(w.app) >= 0 || !app.exe) {
        list[2].wins.push(w);
        list[2].mem += 640;
        return;
      }
      list.push({ name: app.exe, pid: pidOf(w.id), mem: (app.size || 64) * 44, wins: [w] });
    });
    list.push({ name: 'taskmgr.exe', pid: pidOf('taskmgr'), mem: 1920, self: true });
    return list;
  }

  function taskManager() {
    var have = WM.find('taskmgr');
    if (have) { WM.restore(have); WM.focus(have); return have; }
    var timer = null, cpu = [], mem = [];
    return WM.open({
      id: 'taskmgr', title: 'Task Manager', icon: ICON + 'taskmgr16.png',
      width: 400, height: 430, minWidth: 320, minHeight: 320,
      menu: [
        { label: '&File', items: [
          { label: '&New Task (Run...)', action: function () { if (SHELL.runDialog) SHELL.runDialog(); } },
          '-',
          { label: 'E&xit Task Manager', action: function () { WM.close(WM.find('taskmgr')); } }
        ] },
        { label: '&View', items: [{ label: '&Refresh Now', key: 'F5', action: function () {
          if (SHELL._tmTick) SHELL._tmTick(); } }] },
        { label: '&Help', items: [
          { label: 'Task Manager &Help Topics', action: function () { APPS.helpTopics('taskmgr'); } },
          '-',
          { label: '&About Task Manager', action: function () {
            dialog.quiet('About Task Manager', 'Citrouille Task Manager' + '\n' + 'Citrouille Tarte 2000'); } }
        ] }
      ],
      onClose: function () { clearInterval(timer); SHELL._tmTick = null; },
      build: function (body, win) {
        var wrap = document.createElement('div');
        wrap.className = 'sh-wrap';
        wrap.style.bottom = '20px';
        body.appendChild(wrap);
        var sb = statusBar([{ width: 90 }, { width: 100 }, { grow: true }]);
        sb.style.cssText = 'position:absolute;left:0;right:0;bottom:0';
        body.appendChild(sb);

        var apps, procs, lcd = {};
        var AW = [250, 80], PW = [140, 50, 40, 90];

        tabs(wrap, [
          { label: 'Applications', build: function (p) {
            p.appendChild(colHead(['Task', 'Status'], AW));
            apps = listBox([], { widths: AW, onOpen: switchTo });
            apps.style.flex = '1 1 auto';
            p.appendChild(apps);
            p.appendChild(btnRow(button('End Task', endTask), button('Switch To', switchTo),
                                 button('New Task...', function () { if (SHELL.runDialog) SHELL.runDialog(); })));
            drawApps();
          } },
          { label: 'Processes', build: function (p) {
            p.appendChild(colHead(['Image Name', 'PID', 'CPU', 'Mem Usage'], PW));
            procs = listBox([], { widths: PW, align: [0, 'r', 'r', 'r'] });
            procs.style.flex = '1 1 auto';
            p.appendChild(procs);
            p.appendChild(btnRow(button('End Process', endProcess)));
            drawProcs();
          } },
          { label: 'Performance', build: function (p) {
            function meter(title, key) {
              var g = group(title);
              var m = document.createElement('div');
              m.className = 'sh-lcd tm-meter';
              var c = document.createElement('canvas');
              c.width = 56; c.height = 60;
              m.appendChild(c);
              g.appendChild(m);
              lcd[key] = c;
              return g;
            }
            function graph(title, key) {
              var g = group(title);
              g.style.flex = '1 1 auto';
              var m = document.createElement('div');
              m.className = 'sh-lcd';
              var c = document.createElement('canvas');
              c.width = 200; c.height = 60;
              m.appendChild(c);
              g.appendChild(m);
              lcd[key] = c;
              return g;
            }
            p.appendChild(row(meter('CPU Usage', 'cpu'), graph('CPU Usage History', 'cpuh')));
            p.appendChild(row(meter('MEM Usage', 'mem'), graph('Memory Usage History', 'memh')));
            var nums = document.createElement('div');
            nums.className = 'sh-row tm-nums';
            nums.style.alignItems = 'flex-start';
            var tot = group('Totals'), phys = group('Physical Memory (K)'), com = group('Commit Charge (K)');
            /* the three boxes share the row in whole pixels: see .tm-nums in win2k.css */
            [tot, phys, com].forEach(function (g) { nums.appendChild(g); });
            p.appendChild(nums);
            lcd.tot = tot; lcd.phys = phys; lcd.com = com;
            drawPerf();
          } }
        ]);

        function picked(list) { return list ? list.picked() : -1; }
        function appWins() { return WM.list.filter(function (w) { return w.id !== 'taskmgr'; }); }
        function drawApps() {
          if (!apps) return;
          apps.redraw(appWins().map(function (w) {
            return { icon: w.icon, cols: [w.title, 'Running'] };
          }), true);
        }
        function drawProcs() {
          if (!procs) return;
          var list = processes();
          var busy = Math.round(cpu.length ? cpu[cpu.length - 1] : 1);
          procs.redraw(list.map(function (pr) {
            var c = pr.pid === 0 ? 100 - busy : pr.self ? busy : 0;
            return { cols: [pr.name, String(pr.pid), ('0' + c).slice(-2),
                            group3(pr.mem) + ' K'] };
          }), true);
        }
        function group3(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
        function used() {
          return BASE_K + processes().reduce(function (s, pr) { return s + pr.mem; }, 0);
        }
        function drawLine(c, data, max, color) {
          /* the graph fills its box, whatever width the window gives it */
          var room = c.parentNode.clientWidth - 2;
          if (room > 20 && c.width !== room) c.width = room;
          var g = c.getContext('2d');
          g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
          g.fillStyle = '#008040';
          for (var x = 0; x < c.width; x += 12) g.fillRect(x, 0, 1, c.height);
          for (var y = 0; y < c.height; y += 12) g.fillRect(0, y, c.width, 1);
          g.fillStyle = color;
          var step = 3, n = data.length;
          for (var i = 0; i < n; i++) {
            var x2 = c.width - (n - i) * step;
            var y2 = c.height - 1 - Math.round(data[i] / max * (c.height - 2));
            if (i > 0) {
              var y1 = c.height - 1 - Math.round(data[i - 1] / max * (c.height - 2));
              var lo = Math.min(y1, y2), hi = Math.max(y1, y2);
              g.fillRect(x2, lo, 1, hi - lo + 1);
              g.fillRect(x2 - step, y1, step, 1);
            }
          }
        }
        function drawMeter(c, frac, label) {
          var g = c.getContext('2d');
          g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
          var bars = 10, lit = Math.round(frac * bars);
          for (var i = 0; i < bars; i++) {
            g.fillStyle = (bars - i) <= lit ? '#00FF00' : '#008040';
            g.fillRect(14, 4 + i * 4, 12, 3);
            g.fillRect(30, 4 + i * 4, 12, 3);
          }
          g.fillStyle = '#00FF00';
          g.font = '11px "Citrouille UI"';
          g.textBaseline = 'top';
          var w = Math.round(g.measureText(label).width);
          g.fillText(label, Math.floor((c.width - w) / 2), 46);
        }
        function setNums(gEl, rows) {
          Array.prototype.slice.call(gEl.children, 1).forEach(function (c) { c.remove(); });
          rows.forEach(function (r) {
            var d = document.createElement('div');
            d.className = 'sh-row';
            d.innerHTML = '<span class="sh-grow">' + esc(r[0]) + '</span><span>' + esc(r[1]) + '</span>';
            gEl.appendChild(d);
          });
        }
        function drawPerf() {
          if (!lcd.cpu) return;
          var busy = cpu.length ? cpu[cpu.length - 1] : 1;
          var u = used();
          drawMeter(lcd.cpu, busy / 100, Math.round(busy) + ' %');
          drawMeter(lcd.mem, u / LIMIT_K, group3(u) + 'K');
          drawLine(lcd.cpuh, cpu, 100, '#00FF00');
          drawLine(lcd.memh, mem, LIMIT_K, '#FFFF00');
          var pl = processes();
          setNums(lcd.tot, [['Handles', group3(1800 + pl.length * 47)], ['Threads', String(150 + pl.length * 9)],
                            ['Processes', String(pl.length)]]);
          setNums(lcd.phys, [['Total', group3(TOTAL_K)], ['Available', group3(TOTAL_K - Math.min(TOTAL_K - 4096, u))],
                             ['System Cache', group3(38220)]]);
          setNums(lcd.com, [['Total', group3(u)], ['Limit', group3(LIMIT_K)], ['Peak', group3(Math.max.apply(null, mem.concat([u])))]]);
        }
        function tick() {
          /* a little work now and then, never much */
          var c = Math.random() < 0.8 ? Math.random() * 3 : 3 + Math.random() * 9;
          cpu.push(c); if (cpu.length > 70) cpu.shift();
          var u = used();
          mem.push(u); if (mem.length > 70) mem.shift();
          drawApps(); drawProcs(); drawPerf();
          var s = sb.children;
          s[0].textContent = 'Processes: ' + processes().length;
          s[1].textContent = 'CPU Usage: ' + Math.round(c) + '%';
          s[2].textContent = 'Mem Usage: ' + group3(u) + 'K / ' + group3(LIMIT_K) + 'K';
        }
        SHELL._tmTick = tick;
        /* F5 is Refresh Now, as the View menu says */
        win.accel = function (e) {
          if (e.key !== 'F5' || e.ctrlKey || e.altKey || e.shiftKey) return false;
          tick();
          return true;
        };
        function endTask() {
          var w = appWins()[picked(apps)];
          if (w) { WM.close(w); tick(); }
        }
        function switchTo() {
          var w = appWins()[picked(apps)];
          if (!w) return;
          WM.restore(w); WM.focus(w);
          WM.minimize(win);
        }
        function endProcess() {
          var pr = processes()[picked(procs)];
          if (!pr) return;
          if (pr.system) {
            dialog.error('Unable to Terminate Process', 'This is a critical system process. Task Manager ' +
                   'cannot end this process.');
            return;
          }
          dialog.warning('Task Manager Warning', 'WARNING: Terminating a process can cause undesired results ' +
                 'including loss of data and system instability. The process will not be given the ' +
                 'chance to save its state or data before it is terminated. Are you sure you want to ' +
                 'terminate the process?', { buttons: ['Yes', 'No'], width: 400, onPick: function (a) {
                   if (a !== 'Yes') return;
                   if (pr.self) { WM.close(win); return; }
                   (pr.wins || []).forEach(function (w) { w.onClose = null; WM.close(w); });
                   tick();
                 } });
        }
        tick();
        timer = setInterval(tick, 1000);
      }
    });
  }

  /* ---------- Volume Control ---------- */

  function volumeControl() {
    var have = WM.find('sndvol');
    if (have) { WM.restore(have); WM.focus(have); return have; }
    return WM.open({
      id: 'sndvol', title: 'Volume Control', icon: ICON + 'volctl16.png',
      width: 190, height: 250, resizable: false,
      menu: [
        { label: '&Options', items: [
          { label: '&Advanced Controls', disabled: true },
          '-',
          { label: 'E&xit', action: function () { WM.close(WM.find('sndvol')); } }
        ] },
        { label: '&Help', items: [
          { label: '&Help Topics', action: function () { APPS.helpTopics('sounds'); } },
          '-',
          { label: '&About Volume Control', action: function () {
            dialog.quiet('About Volume Control', 'Citrouille Volume Control' + '\n' + 'Citrouille Tarte 2000'); } }
        ] }
      ],
      build: function (body, win) {
        var d = document.createElement('div');
        d.className = 'sh-wrap';
        d.style.alignItems = 'center';
        body.appendChild(d);
        d.appendChild(text('Volume Control', 'sh-bold'));
        d.appendChild(text('Volume:'));
        var s = slider('v', 110, SND.volume(), function (v) {
          SND.setVolume(v);
          if (SHELL.paintTray) SHELL.paintTray();
        });
        d.appendChild(s);
        var m = document.createElement('input'); m.type = 'checkbox'; m.checked = SND.isMuted();
        m.onchange = function () { SND.setMuted(m.checked); if (SHELL.paintTray) SHELL.paintTray(); };
        var l = document.createElement('label'); l.className = 'sh-row';
        l.appendChild(m); l.appendChild(document.createTextNode('Mute all'));
        d.appendChild(l);
        win.refreshVolume = function () { s.set(SND.volume()); m.checked = SND.isMuted(); };
      }
    });
  }

  /* ---------- Sounds and Multimedia Properties ---------- */

  /* the events that have a sound, in alphabetical order within each program, as Windows
     lists them; the keys are the ones SND plays */
  var EVENTS = [
    { head: 'Citrouille' },
    { label: 'Asterisk', key: 'asterisk', file: 'chord.wav' },
    { label: 'Critical Stop', key: 'critical', file: 'chord.wav' },
    { label: 'Default sound', key: 'beep', file: 'ding.wav' },
    { label: 'Exclamation', key: 'exclamation', file: 'chord.wav' },
    { label: 'Exit Citrouille', key: 'shutdown', file: 'citrouille shutdown.wav' },
    { label: 'New Mail Notification', key: 'mail', file: 'notify.wav' },
    { label: 'Start Citrouille', key: 'startup', file: 'citrouille start.wav' },
    { head: 'Citrouille Explorer' },
    { label: 'Empty Recycle Bin', key: 'recycle', file: 'recycle.wav' },
    { label: 'Start Navigation', key: 'navigate', file: 'start.wav' }
  ];

  function soundsProperties() {
    var level = SND.volume(), showIcon = SHELL.trayVolumeShown ? SHELL.trayVolumeShown() : true;
    return box('mmsys', 'Sounds and Multimedia Properties', ICON + 'multimedia16.png', 360, 380, function (d, win) {
      var more = CPANEL.more('sounds');
      var page = tabs(d, [{ label: 'Sounds', build: function (p) {
        /* the events list takes the room the rest of the page leaves and scrolls; without
           min-height 0 a flex item will not shrink below its rows, and pushed the Name row
           and Sound Volume under the buttons */
        var g = group('Sound Events');
        g.style.flex = '1 1 auto';
        g.style.minHeight = '0';
        var name = field('', ''); name.readOnly = true; name.classList.add('sh-grow');
        var playKey = null;
        var l = listBox(EVENTS.map(function (e) {
          return e.head ? { label: e.head, head: true, icon: ICON + 'desktop16.png' }
                        : { label: e.label, icon: ICON + 'file-sound16.png', indent: 20 };
        }), { onPick: function (i) { var e = EVENTS[i]; name.value = e.file || ''; playKey = e.key || null; } });
        l.style.flex = '1 1 auto';
        l.style.minHeight = '0';
        g.appendChild(l);
        p.appendChild(g);
        var play = button('\u25B6', function () { if (playKey) SND.play(playKey); });
        play.style.minWidth = '24px';
        p.appendChild(row(text('Name:'), name, play));
        var vg = group('Sound Volume');
        var vs = slider('h', 180, level, function (v) { level = v; });
        vg.appendChild(row(text('Low'), vs, text('High')));
        var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = showIcon;
        cb.onchange = function () { showIcon = cb.checked; };
        var cl = document.createElement('label'); cl.className = 'sh-row';
        cl.appendChild(cb); cl.appendChild(document.createTextNode('Show volume control on the taskbar'));
        vg.appendChild(cl);
        p.appendChild(vg);
      } }].concat(more.pages));
      function apply() {
        more.apply();
        SND.setVolume(level);
        if (SHELL.setTrayVolume) SHELL.setTrayVolume(showIcon);
        if (SHELL.paintTray) SHELL.paintTray();
      }
      d.appendChild(btnRow(button('OK', function () { apply(); WM.close(win); }),
                           button('Cancel', function () { WM.close(win); }),
                           button('Apply', apply)));
    });
  }

  /* ---------- Date/Time Properties ---------- */

  /* The month and year, a month on the Rundean calendar to pick the day from, and the
     time. OK or Apply sets the machine's date and clock. */
  function dateTime() {
    var t = RUNDEAN.now();
    var y = RUNDEAN.TODAY.year, m = RUNDEAN.TODAY.month, day = RUNDEAN.TODAY.day;
    return box('timedate', 'Date/Time Properties', ICON + 'clock16.png', 440, 341, function (d, win) {
      var cols, timeF;
      var more = CPANEL.more('datetime');
      tabs(d, [{ label: 'Date & Time', build: function (p) {
        cols = document.createElement('div');
        cols.className = 'sh-row';
        cols.style.alignItems = 'stretch';
        p.appendChild(cols);
        var dg = group('Date');
        var months = RUNDEAN.MONTHS.map(function (mo, i) { return { value: i + 1, label: REGIONAL.monthName(i + 1) }; });
        var mc = combo(months, m, function (v) { m = v; clampDay(); grid(); });
        mc.style.width = '100px';
        var yf = field(String(y));
        yf.style.width = '48px';
        yf.addEventListener('change', function () { var n = parseInt(yf.value, 10); if (n > 0) { y = n; clampDay(); grid(); } });
        var up = button('+', function () { y++; yf.value = y; clampDay(); grid(); });
        var dn = button('-', function () { y = Math.max(1, y - 1); yf.value = y; clampDay(); grid(); });
        up.style.minWidth = dn.style.minWidth = '20px';
        dg.appendChild(row(mc, yf, up, dn));
        var cal = document.createElement('div');
        cal.className = 'dt-cal';
        dg.appendChild(cal);
        cols.appendChild(dg);
        var tg = group('Time');
        tg.style.cssText += ';flex:1 1 auto;min-width:0';
        timeF = field(clockText(t));
        timeF.style.width = '100%';
        tg.appendChild(timeF);
        cols.appendChild(tg);
        function clampDay() { day = Math.min(day, RUNDEAN.monthDays(m, y)); }
        function grid() {
          cal.innerHTML = '';
          /* the day names and numbers are in spans centred on whole pixels (.pxc) */
          var dmin = REGIONAL.current().daysMin;
          RUNDEAN.WEEKDAYS.forEach(function (w, i) {
            var c = document.createElement('div'); c.className = 'dt-c dt-h'; cal.appendChild(c);
            var t = document.createElement('span'); t.className = 'pxc'; t.textContent = dmin[i]; c.appendChild(t);
          });
          var first = RUNDEAN.weekday(y, m, 1);
          for (var i = 1; i < first; i++) { var e = document.createElement('div'); e.className = 'dt-c'; cal.appendChild(e); }
          for (var dd = 1; dd <= RUNDEAN.monthDays(m, y); dd++) {
            (function (n) {
              var c = document.createElement('div');
              c.className = 'dt-c dt-d' + (n === day ? ' sel' : '');
              var t = document.createElement('span'); t.className = 'pxc'; t.textContent = n; c.appendChild(t);
              c.onmousedown = function () { day = n; grid(); };
              cal.appendChild(c);
            })(dd);
          }
        }
        grid();
      } }].concat(more.pages));
      var shown = { y: y, m: m, day: day, time: clockText(t) };
      function apply() {
        /* the date and the time move the machine's clock together, if either was changed;
           a time that cannot be read leaves the time of day as it is. They are set before
           the time zone, which then moves the clock by the difference between the zones. */
        if (y !== shown.y || m !== shown.m || day !== shown.day || timeF.value !== shown.time) {
          var p = parseClock(timeF.value);
          RUNDEAN.setDateTime(y, m, day, p ? p.h : null, p ? p.m : null, p ? p.s : null);
        }
        more.apply();
        var n = RUNDEAN.now();
        y = n.getFullYear(); m = n.getMonth() + 1; day = n.getDate();
        shown = { y: y, m: m, day: day, time: clockText(n) };
        if (timeF) timeF.value = shown.time;
        if (SHELL.tickClock) SHELL.tickClock();
      }
      d.appendChild(btnRow(button('OK', function () { apply(); WM.close(win); }),
                           button('Cancel', function () { WM.close(win); }),
                           button('Apply', apply)));
    });
  }

  function two(n) { return ('0' + n).slice(-2); }
  /* the time in Regional Options' style, which rundean.js keeps */
  function clockText(date) { return RUNDEAN.formatTime(date, true); }
  function parseClock(s) { return RUNDEAN.parseTime(s); }

  /* ---------- the desktop background and the screen saver ---------- */

  /* Display Properties and Folder Options are remembered the way the other Control Panel
     settings are, as JSON in localStorage under c2k.cpl.<name>, and put back when the
     machine starts. A browser that refuses storage keeps them for the session. */
  function kept(key) {
    try { return JSON.parse(localStorage.getItem('c2k.cpl.' + key) || 'null'); } catch (e) { return null; }
  }
  function keepSetting(key, v) {
    try { localStorage.setItem('c2k.cpl.' + key, JSON.stringify(v)); } catch (e) { }
  }

  /* The wallpaper is a picture file and how it is laid out: centred, tiled or stretched.
     The machine starts with the owner's beach photo centred, which is the picture the
     desktop artwork shows. None leaves the plain desktop colour. */
  var wall = { path: 'C:\\My Documents\\My Pictures\\beach.bmp', src: 'assets/wallpaper.png', mode: 'center' };
  function setWallpaper(w) {
    wall = w;
    var d = document.getElementById('desktop');
    if (!w || !w.src) { d.style.background = '#3A6EA5'; return; }
    d.style.background = '#3A6EA5 url("' + w.src + '")';
    d.style.backgroundRepeat = w.mode === 'tile' ? 'repeat' : 'no-repeat';
    d.style.backgroundPosition = w.mode === 'tile' ? '0 0' : 'center';
    d.style.backgroundSize = w.mode === 'stretch' ? '100% 100%' : 'auto';
  }
  /* The picture is kept as its file's path. A picture Paint drew lives in its file, so
     it is read from there again rather than stored twice. */
  var keptWall = kept('wallpaper');
  if (keptWall && keptWall.none) setWallpaper(null);
  else if (keptWall && (keptWall.src || keptWall.path)) {
    var wallNode = keptWall.path ? FS.resolve(keptWall.path) : null;
    var wallSrc = keptWall.src || (wallNode && !wallNode.empty ? wallNode.src : null);
    setWallpaper(wallSrc ? { path: keptWall.path || null, src: wallSrc, mode: keptWall.mode || 'center' } : null);
  }
  function keepWall() {
    if (!wall || !wall.src) { keepSetting('wallpaper', { none: true }); return; }
    keepSetting('wallpaper', { path: wall.path || null, mode: wall.mode,
                               src: wall.src.indexOf('data:') === 0 ? null : wall.src });
  }

  /* The screen saver comes on after the wait with no key pressed or mouse moved, and any
     key or movement takes it off again. Blank, Starfield and Marquee are installed (the
     last two are in js/savers.js); the kind to show is the one the screen is set to, or
     the one picked in Display Properties for a preview. */
  var saver = { kind: 'none', wait: 15 }, idleTimer = null, saverEl = null;
  var keptSaver = kept('saver');
  if (keptSaver && typeof keptSaver.kind === 'string') saver.kind = keptSaver.kind;
  if (keptSaver && keptSaver.wait > 0) saver.wait = keptSaver.wait;
  function saverOn(kind) {
    if (saverEl) return;
    saverEl = document.createElement('div');
    saverEl.id = 'saver';
    document.getElementById('screen').appendChild(saverEl);
    var stop = window.SAVERFX ? SAVERFX.run(typeof kind === 'string' ? kind : saver.kind, saverEl) : null;
    var born = Date.now();
    function off(e) {
      /* the movement of the click that started a preview does not count */
      if (Date.now() - born < 600) return;
      if (e) { e.preventDefault(); e.stopPropagation(); }
      ['mousemove', 'mousedown', 'keydown', 'wheel'].forEach(function (t) { document.removeEventListener(t, off, true); });
      if (stop) stop();
      if (saverEl) { saverEl.remove(); saverEl = null; }
      idle();
    }
    ['mousemove', 'mousedown', 'keydown', 'wheel'].forEach(function (t) { document.addEventListener(t, off, true); });
  }
  function idle() {
    clearTimeout(idleTimer);
    if (saver.kind === 'none' || saverEl) return;
    idleTimer = setTimeout(function () { saverOn(saver.kind); }, saver.wait * 60000);
  }
  ['mousemove', 'mousedown', 'keydown', 'wheel'].forEach(function (t) { document.addEventListener(t, idle, true); });

  var SAVERS = [{ value: 'none', label: '(None)' }, { value: 'blank', label: 'Blank' }]
    .concat(window.SAVERFX ? SAVERFX.KINDS : []);
  var PICS = ['bmp', 'jpg', 'jpeg', 'gif', 'png'];

  /* a small monitor to preview the desktop in, the way the real tabs show one */
  function monitor(host) {
    var m = document.createElement('div');
    m.className = 'dp-monitor';
    var scr = document.createElement('div');
    scr.className = 'dp-screen';
    m.appendChild(scr);
    host.appendChild(m);
    return scr;
  }
  function previewWall(scr, w) {
    var k = 152 / 800;
    scr.style.background = '#3A6EA5';
    if (!w || !w.src) return;
    scr.style.backgroundImage = 'url("' + w.src + '")';
    scr.style.backgroundRepeat = w.mode === 'tile' ? 'repeat' : 'no-repeat';
    scr.style.backgroundPosition = w.mode === 'tile' ? '0 0' : 'center';
    if (w.mode === 'stretch') { scr.style.backgroundSize = '100% 100%'; return; }
    var img = new Image();
    img.onload = function () {
      scr.style.backgroundSize = Math.max(1, Math.round(img.naturalWidth * k)) + 'px ' +
                                 Math.max(1, Math.round(img.naturalHeight * k)) + 'px';
    };
    img.src = w.src;
  }

  /* Display Properties: the Background and Screen Saver tabs */
  function displayProperties() {
    var pick = wall ? { path: wall.path, src: wall.src, mode: wall.mode } : null;
    var sv = { kind: saver.kind, wait: saver.wait };
    return box('desk', 'Display Properties', ICON + 'display16.png', 404, 448, function (d, win) {
      var more = CPANEL.more('display');
      tabs(d, [{ label: 'Background', build: function (p) {
        var scr = monitor(p);
        p.appendChild(text('Select a background picture as Wallpaper:'));
        /* the pictures in the system folder, then whatever is on the desktop now */
        var list = [{ label: '(None)', path: null }];
        function addPics(dir) {
          var f = FS.resolve(dir);
          (f && f.children ? FS.sortChildren(f.children) : []).forEach(function (c) {
            if (c.type === 'file' && PICS.indexOf(FS.extOf(c.name)) >= 0 && c.src && !c.empty)
              list.push({ label: c.name.replace(/\.[^.]*$/, ''), path: dir + '\\' + c.name, src: c.src });
          });
        }
        addPics('C:\\Citrouille');
        function have(path) { for (var i = 0; i < list.length; i++) if (list[i].path === path) return i; return -1; }
        function ensure(w) {
          if (!w || !w.path) return 0;
          var i = have(w.path);
          if (i < 0) { list.push({ label: w.path.split('\\').pop().replace(/\.[^.]*$/, ''), path: w.path, src: w.src }); i = list.length - 1; }
          return i;
        }
        var lb;
        function draw() {
          var at = ensure(pick);
          if (lb) lb.remove();
          lb = listBox(list.map(function (it) {
            return { label: it.label, icon: it.path ? ICON + 'file-image16.png' : ICON + 'file16.png' };
          }), { picked: at, onPick: function (i) {
            var it = list[i];
            pick = it.path ? { path: it.path, src: it.src, mode: pick ? pick.mode : 'center' } : null;
            mode.style.visibility = pick ? '' : 'hidden';
            previewWall(scr, pick);
          } });
          lb.classList.add('dp-list');
          p.insertBefore(lb, bottom);
        }
        var browse = button('Browse...', function () {
          APPS.fileDialog({ mode: 'open', path: 'C:\\My Documents\\My Pictures', exts: PICS, kind: 'Pictures',
            onPick: function (n, full) {
              if (!n || !n.src || n.empty) { dialog.error('Display Properties', 'This picture cannot be used as wallpaper.'); return; }
              pick = { path: full, src: n.src, mode: pick ? pick.mode : 'center' };
              draw(); previewWall(scr, pick);
              mode.style.visibility = '';
            } });
        });
        var mode = combo([{ value: 'center', label: 'Centre' }, { value: 'tile', label: 'Tile' }, { value: 'stretch', label: 'Stretch' }],
                         pick ? pick.mode : 'center', function (v) { if (pick) { pick.mode = v; previewWall(scr, pick); } });
        mode.style.width = '90px';
        if (!pick) mode.style.visibility = 'hidden';
        var bottom = row(browse, text('Picture Display:'), mode);
        bottom.style.justifyContent = 'flex-end';
        p.appendChild(bottom);
        draw();
        previewWall(scr, pick);
      } }, { label: 'Screen Saver', build: function (p) {
        var scr = monitor(p);
        function look() { if (sv.kind !== 'none') scr.style.background = '#000'; else previewWall(scr, pick); }
        var g = group('Screen Saver');
        var c = combo(SAVERS, sv.kind, function (v) {
          sv.kind = v; look(); prev.disabled = v === 'none'; wait.disabled = v === 'none';
          settings.disabled = !(window.SAVERFX && SAVERFX.has(v));
        });
        c.style.width = '150px';
        var prev = button('Preview', function () { if (sv.kind !== 'none') saverOn(sv.kind); });
        prev.disabled = sv.kind === 'none';
        var settings = button('Settings', function () { SAVERFX.settings(sv.kind); });
        settings.disabled = !(window.SAVERFX && SAVERFX.has(sv.kind));
        g.appendChild(row(c, settings, prev));
        var wait = field(String(sv.wait));
        wait.style.width = '36px';
        wait.disabled = sv.kind === 'none';
        wait.addEventListener('change', function () {
          var n = parseInt(wait.value, 10);
          if (n >= 1 && n <= 60) sv.wait = n; else wait.value = sv.wait;
        });
        g.appendChild(row(text('Wait:'), wait, text('minutes')));
        p.appendChild(g);
        var eg = group('Energy saving features of monitor');
        var power = button('Power...', null); power.disabled = true;
        var et = text('To adjust the power settings for your monitor, click Power.');
        et.style.flex = '1 1 auto';
        eg.appendChild(row(et, power));
        p.appendChild(eg);
        look();
      } }].concat(more.pages));
      function apply() {
        more.apply();
        setWallpaper(pick ? { path: pick.path, src: pick.src, mode: pick.mode } : null);
        keepWall();
        saver.kind = sv.kind; saver.wait = sv.wait;
        keepSetting('saver', { kind: saver.kind, wait: saver.wait });
        idle();
      }
      d.appendChild(btnRow(button('OK', function () { apply(); WM.close(win); }),
                           button('Cancel', function () { WM.close(win); }),
                           button('Apply', apply)));
    });
  }

  /* ---------- Folder Options ---------- */

  /* How folders open and what they show, for every Explorer window and the desktop.
     The machine's owner shows file extensions, which is why they are not hidden here
     the way a fresh installation hides them. */
  var FOLDER_DEFAULTS = { ownWindow: false, singleClick: false, underline: 'point', fullAddress: true,
                          fullTitle: false, hidden: false, hideExt: false, hideProtected: true, tips: true, view: null };
  var fopts = {};
  Object.keys(FOLDER_DEFAULTS).forEach(function (k) { fopts[k] = FOLDER_DEFAULTS[k]; });
  /* kept as c2k.cpl.folder, with the General tab's Active Desktop choice beside them */
  var keptFolder = kept('folder');
  if (keptFolder) Object.keys(FOLDER_DEFAULTS).forEach(function (k) { if (k in keptFolder) fopts[k] = keptFolder[k]; });
  function keepFolder() {
    var o = {};
    Object.keys(fopts).forEach(function (k) { o[k] = fopts[k]; });
    o.deskWeb = SHELL.deskWeb ? !!SHELL.deskWeb() : !!(keptFolder && keptFolder.deskWeb);
    keepSetting('folder', o);
  }

  /* the name a file is shown under: without its extension when known ones are hidden */
  function shownName(node) {
    if (!fopts.hideExt || !node || node.type !== 'file' || node.kind === 'lnk') return node ? node.name : '';
    var dot = node.name.lastIndexOf('.');
    return dot > 0 && FS.knownType(node.name) ? node.name.slice(0, dot) : node.name;
  }

  /* single-click opening shows on the screen as underlined names, always or on pointing */
  function folderLook() {
    var scr = document.getElementById('screen');
    scr.classList.toggle('fo-single', fopts.singleClick);
    scr.classList.toggle('fo-ul-always', fopts.singleClick && fopts.underline === 'always');
  }
  folderLook();
  /* every change to the options comes through here, so this is where they are kept */
  function applyFolderLook() {
    folderLook();
    keepFolder();
    EXPLORERS.refreshAll();
  }

  /* fromWin is the Explorer window it was opened from, if any; only then does Like
     Current Folder have a folder to copy */
  function folderOptions(fromWin) {
    var o = {};
    Object.keys(fopts).forEach(function (k) { o[k] = fopts[k]; });
    return box('folderopts', 'Folder Options', ICON + 'folderopt16.png', 400, 440, function (d, win) {
      function radios(g, name, opts, value, onPick, disabled) {
        opts.forEach(function (op) {
          var l = document.createElement('label'); l.className = 'sh-row';
          var r = document.createElement('input'); r.type = 'radio'; r.name = name + win.id;
          r.checked = op[0] === value; r.disabled = !!disabled || !!op[2];
          r.onchange = function () { onPick(op[0]); };
          l.appendChild(r); l.appendChild(document.createTextNode(op[1]));
          g.appendChild(l);
        });
      }
      function check(host, label, key, indent) {
        var l = document.createElement('label'); l.className = 'sh-row';
        if (indent) l.style.paddingLeft = indent + 'px';
        var c = document.createElement('input'); c.type = 'checkbox'; c.checked = !!o[key];
        c.onchange = function () {
          /* showing the protected operating system files asks first, as Windows 2000 does */
          if (key === 'hideProtected' && !c.checked) {
            c.checked = true;
            dialog.warning('Warning', 'These files are required for Citrouille to start and run properly.\nAre you sure you want to display them?',
              { buttons: ['Yes', 'No'], onPick: function (a) { if (a === 'Yes') { c.checked = false; o[key] = false; } } });
            return;
          }
          o[key] = c.checked;
        };
        l.appendChild(c); l.appendChild(document.createTextNode(label));
        host.appendChild(l);
        return c;
      }
      var types = null;
      var more = CPANEL.more('folders');
      tabs(d, [{ label: 'General', build: function general(p) {
        var g1 = group('Active Desktop');
        if (!('deskWeb' in o)) o.deskWeb = !!(SHELL.deskWeb && SHELL.deskWeb());
        radios(g1, 'ad', [[true, 'Enable Web content on my desktop'], [false, 'Use Tarte classic desktop']],
               o.deskWeb, function (v) { o.deskWeb = v; });
        p.appendChild(g1);
        /* this machine has no Web view for folders, so only the classic one can be had */
        var g2 = group('Web View');
        radios(g2, 'wv', [[true, 'Enable Web content in folders', true], [false, 'Use Tarte classic folders']],
               false, function () { });
        p.appendChild(g2);
        var g3 = group('Browse Folders');
        radios(g3, 'bf', [[false, 'Open each folder in the same window'], [true, 'Open each folder in its own window']],
               o.ownWindow, function (v) { o.ownWindow = v; });
        p.appendChild(g3);
        var g4 = group('Click items as follows');
        var sub = document.createElement('div'); sub.style.paddingLeft = '18px';
        radios(g4, 'ck', [[true, 'Single-click to open an item (point to select)']], o.singleClick,
               function () { o.singleClick = true; ul(); });
        radios(sub, 'ul', [['always', 'Underline icon titles consistent with my browser'],
                           ['point', 'Underline icon titles only when I point at them']],
               o.underline, function (v) { o.underline = v; }, !o.singleClick);
        g4.appendChild(sub);
        radios(g4, 'ck', [[false, 'Double-click to open an item (single-click to select)']], o.singleClick,
               function () { o.singleClick = false; ul(); });
        function ul() { Array.prototype.forEach.call(sub.querySelectorAll('input'), function (r) { r.disabled = !o.singleClick; }); }
        p.appendChild(g4);
        /* puts this tab's choices back as a new installation has them; OK or Apply
           still has to be pressed for them to take effect */
        var rd = button('Restore Defaults', function () {
          ['ownWindow', 'singleClick', 'underline'].forEach(function (k) { o[k] = FOLDER_DEFAULTS[k]; });
          o.deskWeb = false;
          p.innerHTML = '';
          general(p);
        });
        var rr = btnRow(rd); p.appendChild(rr);
      } }, { label: 'View', build: function (p) {
        var g = group('Folder views');
        var t = text('You can set all of your folders to the same view.');
        g.appendChild(t);
        var like = button('Like Current Folder', function () { o.view = fromWin.view(); });
        like.disabled = !fromWin;
        g.appendChild(row(like, button('Reset All Folders', function () { o.view = null; })));
        p.appendChild(g);
        p.appendChild(text('Advanced settings:'));
        var adv = document.createElement('div');
        adv.className = 'sh-list fo-adv';
        p.appendChild(adv);
        check(adv, 'Display the full path in the address bar', 'fullAddress');
        check(adv, 'Display the full path in title bar', 'fullTitle');
        var hl = document.createElement('div'); hl.className = 'sh-row'; hl.textContent = 'Hidden files and folders';
        adv.appendChild(hl);
        var hs = document.createElement('div'); hs.style.paddingLeft = '18px'; adv.appendChild(hs);
        radios(hs, 'hf', [[false, 'Do not show hidden files and folders'], [true, 'Show hidden files and folders']],
               o.hidden, function (v) { o.hidden = v; });
        check(adv, 'Hide file extensions for known file types', 'hideExt');
        check(adv, 'Hide protected operating system files (Recommended)', 'hideProtected');
        check(adv, 'Show pop-up description for folder and desktop items', 'tips');
      } }, { label: 'File Types', build: function (p) {
        p.appendChild(text('Registered file types:'));
        var W2 = [80, 220];
        p.appendChild(colHead(['Extensions', 'File Types'], W2));
        var list = FS.fileTypes(), pick = 0;
        var lb = listBox(list.map(function (t) { return { cols: [t.ext.toUpperCase(), t.type] }; }),
                         { widths: W2, picked: 0, onPick: function (i) { pick = i; info(); } });
        lb.style.flex = '1 1 auto';
        p.appendChild(lb);
        var dg = group('Details for \'' + (list[0] ? list[0].ext.toUpperCase() : '') + '\' extension');
        var leg = dg.querySelector('legend');
        var opens = text('');
        var change = button('Change...', function () {
          var t = list[pick];
          if (t) pickOpener(t.ext, function () { list = FS.fileTypes(); info(); });
        });
        dg.appendChild(row(opens, change));
        p.appendChild(dg);
        function info() {
          var t = list[pick];
          if (!t) return;
          leg.textContent = 'Details for \'' + t.ext.toUpperCase() + '\' extension';
          opens.textContent = 'Opens with:  ' + (t.open && APPS.registry[t.open] ? appLabel(t.open) : '(none)');
        }
        info();
      } }].concat(more.pages));
      function apply() {
        more.apply();
        Object.keys(fopts).forEach(function (k) { if (k in o) fopts[k] = o[k]; });
        if ('deskWeb' in o && SHELL.setDeskWeb) SHELL.setDeskWeb(o.deskWeb);
        applyFolderLook();
      }
      d.appendChild(btnRow(button('OK', function () { apply(); WM.close(win); }),
                           button('Cancel', function () { WM.close(win); }),
                           button('Apply', apply)));
    });
  }

  /* Change... on the File Types tab: the programs that can open a document */
  function pickOpener(ext, done) {
    var ids = ['notepad', 'taperlettre', 'imageview', 'paint', 'sound', 'mplayer', 'cdplayer'].filter(function (id) { return APPS.registry[id]; });
    var at = 0;
    box('fopick', 'Open With', ICON + 'folderopt16.png', 300, 260, function (d, win) {
      d.appendChild(text('Choose the program you want to use to open this file type:'));
      var lb = listBox(ids.map(function (id) { return { label: appLabel(id), icon: appIcon(id) }; }),
                       { picked: 0, onPick: function (i) { at = i; }, onOpen: ok });
      lb.style.flex = '1 1 auto';
      d.appendChild(lb);
      function ok() { FS.setOpener(ext, ids[at]); WM.close(win); EXPLORERS.refreshAll(); done(); }
      d.appendChild(btnRow(button('OK', ok), button('Cancel', function () { WM.close(win); })));
    });
  }

  /* ---------- Control Panel ---------- */

  function controlPanel() {
    return APPS.explorer(FS.CONTROL, 'explorer:control', 'Control Panel', ICON + 'control16.png', null, { view: 'large' });
  }

  /* the applets: registered programs marked cpl, which FS lists in Control Panel */
  var R = APPS.registry;
  R['cpl-datetime'] = { label: 'Date/Time', icon: ICON + 'timedate32.png', icon16: ICON + 'timedate16.png', cpl: true,
                        comment: 'Sets the date and time on your computer.', run: function () { return dateTime(); } };
  R['cpl-display'] = { label: 'Display', icon: ICON + 'display32.png', icon16: ICON + 'display16.png', cpl: true,
                       comment: 'Changes the desktop background and the screen saver.', run: function () { return displayProperties(); } };
  R['cpl-folders'] = { label: 'Folder Options', icon: ICON + 'folderopt32.png', icon16: ICON + 'folderopt16.png', cpl: true,
                       comment: 'Changes how folders open and what they show, and which program opens each type of file.',
                       run: function () { return folderOptions(); } };
  R['cpl-fonts'] = { label: 'Fonts', icon: ICON + 'fonts32.png', icon16: ICON + 'fonts16.png', cpl: true,
                     comment: 'Displays and manages the fonts on your computer.',
                     run: function () { return APPS.explorer('C:\\Citrouille\\Fonts'); } };
  R['cpl-sounds'] = { label: 'Sounds and Multimedia', icon: ICON + 'mmsys32.png', icon16: ICON + 'mmsys16.png', cpl: true,
                      comment: 'Assigns sounds to events and sets the sound volume.', run: function () { return soundsProperties(); } };

  return {
    displayProperties: displayProperties, controlPanel: controlPanel,
    folderOptions: folderOptions, folderOpts: fopts, shownName: shownName, applyFolderLook: applyFolderLook,
    deskWeb: null, setDeskWeb: null, keptDeskWeb: !!(keptFolder && keptFolder.deskWeb), keepFolder: keepFolder,
    setWallpaper: setWallpaper, wallpaper: function () { return wall; }, saver: saver, saverOn: saverOn,
    itemMenu: itemMenu, sendToItems: sendToItems, properties: properties, deleteItems: deleteItems,
    notReady: notReady, explore: explore, search: function (p) { return search(p); },
    format: format, copyDisk: copyDisk, chooseProgram: chooseProgram, findTarget: findTarget,
    renameDialog: renameDialog, editMenu: editMenu, newShortcut: newShortcut,
    customizeFolder: customizeFolder, taskManager: taskManager, volumeControl: volumeControl,
    soundsProperties: soundsProperties, dateTime: dateTime,
    /* set by the shell in main.js, which owns the Run box, the tray and the clock */
    runDialog: null, paintTray: null, setTrayVolume: null, trayVolumeShown: null, tickClock: null,
    /* the pieces the other windows below are built from */
    _ui: { box: box, button: button, field: field, row: row, text: text, btnRow: btnRow,
           listBox: listBox, colHead: colHead, combo: combo, editCombo: editCombo, slider: slider,
           tabs: tabs, esc: esc }
  };
})();
