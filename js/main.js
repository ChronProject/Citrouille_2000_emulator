/* Citrouille Tarte 2000 - boot, desktop, taskbar */

(function () {


  /* Desktop icons lay themselves out on a grid, filling down a column and wrapping to
     the next, the way Windows does. Nothing is hardcoded per icon, so adding or removing
     an application just reflows the desktop. */
  var ICON16 = 'assets/icons/';

  var CELL_W = 75, CELL_H = 76, GRID_X = 0, GRID_Y = 2;

  /* ---------- fit the 800x600 screen to the viewport ---------- */

  /* Integer scaling only, by default. A pixel font and nearest-neighbour sprites
     both stay exact at 1x, 2x, 3x and go soft at anything between. */
  function pref(k, d) {
    try { var v = localStorage.getItem('c2k.' + k); return v === null ? d : v; }
    catch (e) { return d; }
  }
  function setPref(k, v) {
    try { localStorage.setItem('c2k.' + k, v); } catch (e) { }
  }

  /* Stretch to fit, the way an emulator does it: the screen is drawn at its own 800x600,
     and that finished picture is enlarged with every pixel copied whole (nearest
     neighbour), so a source pixel comes out 1 or 2 device pixels wide but never blurred.
     Scaling the page itself cannot do that. A transform, or a fractional zoom, makes the
     browser draw every box, line and letter again at the new size, each smoothed on its
     own; and when a layer is kept at its first size and stretched by the compositor, the
     compositor smooths it (it ignores image-rendering on page layers).
     A canvas can do it. With the HTML-in-Canvas API (drawElementImage and the canvas
     paint event, which Edge 158 has), the screen goes inside a canvas as a "drawable"
     child: it is laid out and takes input as usual but is not drawn itself. Whenever its
     rendering changes, the canvas gets a paint event and copies it into its own 800x600
     bitmap, and the canvas is shown at the stretched size with image-rendering:pixelated.
     The browser also maps the screen's hit testing onto where the canvas shows it, so
     clicks land on the right element and getBoundingClientRect reports the stretched
     size, which is what the pointer code divides by.
     A page opened straight from disk cannot use it: the browser counts every file://
     picture as another site's and leaves it out of what the canvas copies, so the
     wallpaper, icons and sprites would vanish. There, and in browsers without the API,
     the page itself is scaled instead (see fit()). */
  var stretchCanvas = null;
  function canDrawElements() {
    if (location.protocol === 'file:') return false;
    var c = document.createElement('canvas');
    var g = c.getContext && c.getContext('2d');
    return !!(g && g.drawElementImage && 'onpaint' in c);
  }
  /* Moves the screen into the canvas, or back out. Moving it resets the scroll positions
     inside it, so this happens once at start and when the setting changes. */
  function stretchInto(el) {
    if (stretchCanvas) return stretchCanvas;
    var c = document.createElement('canvas');
    c.id = 'stretchcanvas';
    c.width = SCREEN.w;
    c.height = SCREEN.h;
    /* the attribute names of the API's first and current drafts */
    c.setAttribute('layoutsubtree', '');
    c.setAttribute('content', 'drawable');
    el.setAttribute('drawable', '');
    var g = c.getContext('2d');
    c.onpaint = function () {
      g.reset();
      g.drawElementImage(el, 0, 0, c.width, c.height);
    };
    el.parentNode.insertBefore(c, el);
    c.appendChild(el);
    stretchCanvas = c;
    return c;
  }
  function stretchOut(el) {
    if (!stretchCanvas) return;
    stretchCanvas.parentNode.insertBefore(el, stretchCanvas);
    stretchCanvas.parentNode.removeChild(stretchCanvas);
    stretchCanvas = null;
    el.removeAttribute('drawable');
  }

  function fit() {
    var el = document.getElementById('screen');
    var raw = Math.min(window.innerWidth / SCREEN.w, window.innerHeight / SCREEN.h);
    var dpr = window.devicePixelRatio || 1;

    if (pref('stretch', '0') === '1') {
      el.style.zoom = '';
      el.style.transform = 'none';
      setPointerScale(raw);
      if (canDrawElements()) {
        /* The screen is drawn one device pixel per pixel of it, so what the canvas copies
           is the exact 800x600 picture; at 125% or 150% that takes a zoom of 1/dpr, or
           the browser would draw it at that scale and the copy would be resampled. The
           canvas is a whole number of device pixels each way, so its edges are sharp. */
        el.style.zoom = 1 / dpr;
        var c = stretchInto(el);
        /* Display Properties' Screen area may have changed the screen's size */
        if (c.width !== SCREEN.w || c.height !== SCREEN.h) { c.width = SCREEN.w; c.height = SCREEN.h; }
        var w = Math.floor(SCREEN.w * raw * dpr), h = Math.floor(SCREEN.h * raw * dpr);
        c.style.width = w / dpr + 'px';
        c.style.height = h / dpr + 'px';
        centreOnWholePixels(w, h, dpr);
        c.requestPaint();
        return;
      }
      /* Without the API the best left is to scale the page, which the browser redraws at
         the new size: sharp in places, smoothed in others. */
      el.style.transform = (raw === 1) ? 'none' : 'scale(' + raw + ')';
      centreOnWholePixels(0, 0, dpr);
      return;
    }
    stretchOut(el);

    /* Whole-pixel mode.
       Two things have to be right, and transform gets both wrong.
       1. transform hands the compositor a texture to stretch, and a real GPU filters it
          instead of point-sampling, which softens every sprite edge. zoom re-lays-out at
          the target size so everything rasterizes natively.
       2. what has to land on whole pixels is DEVICE pixels, not CSS pixels. On a display
          running at 125% or 150%, devicePixelRatio is not 1, so an integer CSS scale is
          still a fractional device scale. Pick the integer device scale first, then work
          back to the CSS zoom that produces it. */
    var device = Math.max(1, Math.floor(raw * dpr + 0.001));
    el.style.transform = 'none';
    el.style.zoom = device / dpr;
    setPointerScale(device / dpr);
    centreOnWholePixels(SCREEN.w * device, SCREEN.h * device, dpr);
  }

  /* The stage centres the screen in the window, putting half the spare room either side.
     When the spare room is an odd number of device pixels, that half is not whole and the
     entire screen lands between pixels, blurring all of it. The stage then gives up the
     odd pixel at its right or bottom edge, so the halves are whole. w and h are the
     screen's size on the display in device pixels, or 0 when it is not known. */
  function centreOnWholePixels(w, h, dpr) {
    var stage = document.getElementById('stage');
    var vr = document.documentElement.getBoundingClientRect();
    var dx = w ? Math.abs(Math.round(vr.width * dpr) - w) % 2 : 0;
    var dy = h ? Math.abs(Math.round(vr.height * dpr) - h) % 2 : 0;
    stage.style.right = dx / dpr + 'px';
    stage.style.bottom = dy / dpr + 'px';
  }

  /* A custom cursor is not scaled by the page, whether the screen is zoomed to whole
     pixels or stretched to fit, so it would be left looking tiny beside everything else.
     Swapping in the doubled or tripled artwork keeps it in proportion; the nearest whole
     multiple is used, which keeps the pointer on whole pixels either way. */
  function setPointerScale(scale) {
    var step = Math.max(1, Math.min(3, Math.round(scale)));
    var root = document.documentElement;
    root.classList.toggle('cur2', step === 2);
    root.classList.toggle('cur3', step === 3);
  }
  window.addEventListener('resize', fit);

  /* ---------- boot ---------- */

  /* dev hook: index.html#dev            skip the boot screen
                index.html#dev:finder,minesweeper   skip boot and open apps
                index.html#dev:path=C:\My Documents   open a folder, or a file in its program */
  function devOpts() {
    var h = decodeURIComponent(location.hash || '').replace(/^#/, '');
    if (h.indexOf('dev') !== 0) return {};
    var rest = h.slice(3).replace(/^:/, '');
    return { skipboot: true, open: rest };
  }

  /* The machine stays off until someone clicks. The click is listened for on the whole
     page, because the screen and the space around it are both black and look the same.
     It also counts as the interaction a browser wants before it will play a sound, so
     the startup sound is allowed when the boot finishes. */
  function boot() {
    var opts = devOpts();
    var power = document.getElementById('power');
    if (opts.skipboot) { power.classList.add('done'); start(opts); return; }
    /* centred by hand, rounded down, so the type stays on the pixel grid */
    var label = power.firstElementChild;
    function place() {
      label.style.left = Math.floor((power.clientWidth - label.offsetWidth) / 2) + 'px';
      label.style.top = Math.floor((power.clientHeight - label.offsetHeight) / 2) + 'px';
    }
    place();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    function on() {
      document.removeEventListener('click', on);
      power.classList.add('done');
      start(opts);
    }
    document.addEventListener('click', on);
  }

  function start(opts) {
    /* The bar crawls: blocks fill left to right until the track is full, then the
       desktop appears. 16px blocks with a 2px gap, matching the loading screen art. */
    var bar = document.getElementById('bootbar');
    var TOTAL = 12, DURATION = 3400;
    var shown = 0;
    var iv = setInterval(function () {
      if (shown >= TOTAL) return;
      var b = document.createElement('i');
      b.style.left = (shown * 18) + 'px';
      bar.appendChild(b);
      shown++;
    }, DURATION / TOTAL);

    function finish() {
      clearInterval(iv);
      document.getElementById('boot').classList.add('done');
      /* the colour scheme, effects, screen area and colours Display Properties set, and
         the other Control Panel settings that act on the machine */
      CPLFX.atBoot();
      /* Users and Passwords may want the user to log on first */
      CPLFX.logon(function () { loggedOn(opts); });
    }
    /* after a log off, the next logon is a session like the first, but the computer has not
       started again */
    relogon = function () { loggedOn({ relogon: true }); };
    function loggedOn(opts) {
      SND.playOrArm('startup');
      /* Task Scheduler starts the tasks set to run when the computer starts, or, logging on
         again, those set to run at logon */
      if (opts.relogon) { if (CPANEL.tasksLogon) CPANEL.tasksLogon(); }
      else if (CPANEL.tasksBoot) CPANEL.tasksBoot();
      /* Getting Started greets the user, unless its box has been cleared */
      WELCOME.atBoot(opts);
      /* what is in Start > Programs > Startup opens at every logon, in the menu's order */
      var STARTUP = FS.STARTMENU + '\\Programs\\Startup', startup = FS.resolve(STARTUP);
      if (startup) FS.menuSort(startup.children).forEach(function (n) {
        if (!FS.isHidden(n)) openNode(n, STARTUP + '\\' + n.name);
      });
      /* the accessibility programs Utility Manager is set to start with the computer */
      if (window.UTILMAN) UTILMAN.atBoot(opts);
      if (opts.open) {
        opts.open.split(',').forEach(function (id, i) {
          id = id.trim();
          setTimeout(function () {
            if (id === 'jsbars') return;      /* a switch for js/scrollbars.js, not a program */
            if (id === 'startmenu') StartMenu.toggle();
            else if (id.indexOf('path=') === 0) {
              /* a folder opens in Explorer, a file in whatever its type opens with */
              var p = id.slice(5), n = FS.resolve(p);
              if (n && n.type === 'file') openNode(n, p);
              else APPS.explorer(p);
            }
            else APPS.run(id);
          }, i * 60);
        });
      }
    }

    setTimeout(finish, opts.skipboot ? 0 : 3400);
  }

  /* ---------- desktop icons ---------- */

  /* Where each desktop item sits. Items keep the spot you drop them on; anything new
     takes the next free slot on the grid, the way Windows fills a fresh desktop. */
  var deskPos = {};

  function nextFreeSlot() {
    var deskH = document.getElementById('desktop').offsetHeight || SCREEN.h - 28;
    var perCol = Math.max(1, Math.floor((deskH - GRID_Y) / CELL_H));
    var taken = {};
    Object.keys(deskPos).forEach(function (k) {
      var p = deskPos[k];
      taken[Math.round((p.x - GRID_X) / CELL_W) + ',' + Math.round((p.y - GRID_Y) / CELL_H)] = 1;
    });
    for (var col = 0; col < 10; col++) {
      for (var row = 0; row < perCol; row++) {
        if (!taken[col + ',' + row]) {
          return { x: GRID_X + col * CELL_W, y: GRID_Y + row * CELL_H };
        }
      }
    }
    return { x: GRID_X, y: GRID_Y };
  }

  function snap(x, y) {
    var deskH = document.getElementById('desktop').offsetHeight || SCREEN.h - 28;
    var col = Math.max(0, Math.round((x - GRID_X) / CELL_W));
    var row = Math.max(0, Math.round((y - GRID_Y) / CELL_H));
    row = Math.min(row, Math.max(0, Math.floor((deskH - GRID_Y) / CELL_H) - 1));
    return { x: GRID_X + col * CELL_W, y: GRID_Y + row * CELL_H };
  }

  /* The desktop is the contents of C:\Citrouille\Desktop, so anything moved in there
     from Explorer shows up here and vice versa. */
  var deskDrops = [];

  /* Display Properties' icon size (Use large icons' 48 pixels, or Appearance's Icon size)
     and icon spacing: each cell is the icon and the spacing wide, and the icon, its label
     and the spacing tall, as the 75 by 76 of the default 32-pixel icons 43 apart; the
     icons that were placed keep their row and column */
  var iconScale = 1;
  function deskCells(size, h, v) {
    var oldW = CELL_W, oldH = CELL_H;
    if (h == null) h = 43;
    if (v == null) v = 43;
    iconScale = size / 32;
    CELL_W = 32 + h; CELL_H = 33 + v + (size - 32);
    Object.keys(deskPos).forEach(function (k) {
      deskPos[k] = { x: GRID_X + Math.round((deskPos[k].x - GRID_X) / oldW) * CELL_W,
                     y: GRID_Y + Math.round((deskPos[k].y - GRID_Y) / oldH) * CELL_H };
    });
    deskFit();
  }
  /* A smaller screen area moves the icons that no longer fit on to free places */
  function deskFit() {
    var deskH = SCREEN.h - 28, keep = {};
    Object.keys(deskPos).forEach(function (k) { if (deskPos[k].y + CELL_H <= deskH && deskPos[k].x + CELL_W <= SCREEN.w) keep[k] = deskPos[k]; });
    var moved = Object.keys(deskPos).filter(function (k) { return !keep[k]; });
    deskPos = keep;
    moved.forEach(function (k) { deskPos[k] = nextFreeSlot(); });
    buildIcons();
  }

  function buildIcons() {
    var host = document.getElementById('icons');
    /* the icons that are picked stay picked when the desktop is drawn again */
    var held = selectedIcons().map(function (d) { return d._item.node; });
    var cursorNode = deskCursor && deskCursor.parentNode && deskCursor._item.node;
    host.innerHTML = '';
    deskDrops.forEach(function (f) { f(); });
    deskDrops = [];
    var deskFolder = FS.resolve(FS.DESKTOP);
    if (!deskFolder) return;
    /* Auto Arrange: every icon is put back in order each time the desktop is drawn */
    if (deskAuto) deskPos = {};

    FS.sortChildren(deskFolder.children).forEach(function (node) {
      var path = FS.DESKTOP + '\\' + node.name;
      if (!deskPos[node.name]) deskPos[node.name] = nextFreeSlot();
      var pos = deskPos[node.name];

      var d = document.createElement('div');
      d.className = 'dicon' + (FS.isHidden(node) ? ' ghost' : '');
      d.style.left = pos.x + 'px';
      d.style.top = pos.y + 'px';

      var art = document.createElement('div');
      art.className = 'art';
      var im = document.createElement('img');
      /* another icon size: the 32px picture drawn larger or smaller, pixel for pixel */
      if (iconScale !== 1) { var k = iconScale; im.onload = function () {
        im.style.width = Math.round(im.naturalWidth * k) + 'px';
        im.style.height = Math.round(im.naturalHeight * k) + 'px';
      }; }
      im.src = CPLFX.deskIcon(node) || FS.largeIconFor(node);
      im.alt = '';
      art.appendChild(im);

      var cap = document.createElement('span');
      cap.className = 'cap';
      LANG.name(cap, SHELL.shownName(node), node);

      d.appendChild(art);
      d.appendChild(cap);
      /* the same pop-up description Explorer gives the file */
      d._tip = function () { return SHELL.folderOpts.tips ? APPS.infoTip(node) : ''; };

      function open() { APPS.openNode(node, path); }
      function props() { SHELL.properties(node, path); }
      d._item = { node: node, path: path, open: open, props: props,
                  rename: function () { beginDeskRename(d, node, path); } };

      if (held.indexOf(node) >= 0) d.classList.add('sel');
      if (node === cursorNode) deskCursor = d;

      d.addEventListener('mousedown', function (e) {
        e.stopPropagation();
        var release = pressIcon(d, e);
        if (release) {
          document.addEventListener('mouseup', function once(up) {
            if (up.button !== 0) return;
            document.removeEventListener('mouseup', once);
            if (release) release();
          });
        }
        function carried(i) {
          return { name: i.node.name, node: i.node, path: i.path,
                   icon: FS.iconFor(i.node), from: FS.DESKTOP };
        }
        var chip = carried(d._item), picked = selectedIcons();
        if (d.classList.contains('sel') && picked.length > 1) {
          chip.items = picked.map(function (x) { return carried(x._item); });
        }
        DRAG.begin(e, chip, { right: true, onStart: function () { release = null; } });
      });
      d.addEventListener('dblclick', function () { if (!SHELL.folderOpts.singleClick) open(); });
      /* with single-click opening set in Folder Options, a plain click opens it */
      d.addEventListener('click', function (e) {
        if (SHELL.folderOpts.singleClick && !e.ctrlKey && !e.shiftKey && !d.querySelector('input')) open();
      });
      /* a shortcut to a folder takes a drop as the folder does */
      var folderAt = node.type === 'folder' ? path : null;
      if (!folderAt && node.target) { var tn = FS.resolve(node.target); if (tn && tn.type === 'folder') folderAt = node.target; }
      /* a program, or a shortcut to one, opens what is dropped on it */
      var reg = node.app && APPS.registry[node.app];
      var prog = reg && !reg.cpl && (node.kind === 'exe' || node.kind === 'lnk') &&
                 ['my-computer', 'recycle-bin'].indexOf(node.app) < 0 ? node.app : null;
      if (folderAt) {
        deskDrops.push(DRAG.target(
          d,
          function (item) { return item.path !== path && item.path !== folderAt; },
          function (item) { if (FS.drop(item.path, folderAt)) shellRefresh(); },
          { into: function () { return folderAt; } }
        ));
      } else if (prog) {
        deskDrops.push(DRAG.target(
          d,
          function (item) { return item.path !== path && (prog === 'file-explorer' || item.node.type !== 'folder'); },
          function (item) {
            /* Explorer opens whatever it is handed, a folder in a window of its own */
            if (prog === 'file-explorer') APPS.openNode(item.node, item.path);
            else if (['notepad', 'taperlettre', 'paint', 'imageview', 'sound'].indexOf(prog) >= 0) APPS.run(prog, item.node, item.path);
            else APPS.run(prog);
          }
        ));
      } else if (node.app !== 'recycle-bin') {
        /* My Computer, a document and anything else that takes nothing refuse the drop,
           so the dragged icon is not moved on top of it */
        deskDrops.push(DRAG.refuse(d, function (item) { return item.path !== path; }));
      }
      /* dropping a file on the bin deletes it, which is the whole point of the thing
         sitting on the desktop */
      if (node.app === 'recycle-bin') {
        deskDrops.push(DRAG.target(
          d,
          function (item) { return !FS.isSystemIcon(item.node, item.path) && !FS.inBin(item.path); },
          function (item) {
            SHELL.deleteItems([item.path], { done: function () { delete deskPos[item.node.name]; } });
          },
          { into: function () { return FS.RECYCLED; },
            all: function (list) { deleteFromDesk(list.map(function (i) { return i.path; })); } }
        ));
      }


      /* the shell's menu for the item, with the desktop's own way of renaming */
      d.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        e.stopPropagation();
        /* on a picked icon the menu is for everything picked */
        if (!d.classList.contains('sel')) select(d);
        else deskCursor = d;
        var picked = selectedIcons().map(function (x) { return x._item; });
        var many = picked.length > 1;
        /* My Computer and the Recycle Bin stay where they are when others go */
        var paths = !many ? [path] : picked.filter(function (i) {
          return !FS.isSystemIcon(i.node, i.path);
        }).map(function (i) { return i.path; });
        var p = toScreen(e);
        Menu.show(p.x, p.y, SHELL.itemMenu({
          node: node, path: path, many: many, paths: paths,
          open: open,
          cut: function () { FS.setClip(paths, 'cut'); },
          copy: function () { FS.setClip(paths, 'copy'); },
          paste: function () { if (FS.paste(path)) shellRefresh(); },
          del: function () { deleteFromDesk(paths); },
          rename: function () { beginDeskRename(d, node, path); },
          shortcut: function () { FS.createShortcut(path, FS.DESKTOP); shellRefresh(); },
          emptyBin: function () { FS.emptyRecycle(); shellRefresh(); },
          props: many ? function () { propertiesOfIcons(picked); } : props
        }));
      });

      host.appendChild(d);
    });
  }

  /* Anything that changes the filesystem calls this, so open Explorer windows, the
     desktop and the Start menu can never disagree about what exists. */
  function shellRefresh() { EXPLORERS.refreshAll(); }

  /* Arrange Icons: every icon goes back on the grid from the top left, down the columns,
     in the order asked for */
  function arrangeDesktop(key) {
    var deskFolder = FS.resolve(FS.DESKTOP);
    if (!deskFolder) return;
    deskPos = {};
    FS.sortBy(deskFolder.children, key, false).forEach(function (node) {
      deskPos[node.name] = nextFreeSlot();
    });
    buildIcons();
  }

  /* Line Up Icons: each icon moves to the nearest free grid cell, keeping roughly where
     it was, which is what the real one does */
  function lineUpDesktop() {
    var names = Object.keys(deskPos), done = {};
    var old = deskPos;
    deskPos = {};
    names.forEach(function (n) {
      var p = snap(old[n].x, old[n].y), key = p.x + ',' + p.y;
      if (done[key]) p = nextFreeSlot();
      deskPos[n] = p;
      done[p.x + ',' + p.y] = 1;
    });
    buildIcons();
  }

  /* Dropping onto open desktop moves the file here; if it was already a desktop item
     this is just a reposition. */
  function wireDesktopDrop() {
    DRAG.target(
      document.getElementById('desktop'),
      function () { return true; },
      function (item, p) {
        var pos = snap(p.x - 30, p.y - 16);
        if (item.from === FS.DESKTOP) {         /* already here, so this is a reposition */
          if (!deskAuto) deskPos[item.node.name] = pos;
          buildIcons();
          return;
        }
        /* across drives this is a copy; either way the name may have changed to stay
           unique, so it is taken from the item as it now sits on the desktop */
        var placed = FS.drop(item.path, FS.DESKTOP);
        if (placed) {
          deskPos[placed.name] = pos;
          shellRefresh();
        }
      },
      { into: function () { return FS.DESKTOP; },
        all: dropSeveral,
        placed: function (name, p, n) { deskPos[name] = n ? nextFreeSlot() : snap(p.x - 30, p.y - 16); } }
    );
  }

  /* Several things let go on the open desktop. Icons already there move together,
     keeping their places relative to the one that was held; anything from elsewhere
     goes where the pointer is and into the free places after it. */
  function dropSeveral(list, p, held) {
    var pos = snap(p.x - 30, p.y - 16);
    if (held.from === FS.DESKTOP) {
      var from = deskPos[held.node.name];
      if (!deskAuto && from) {
        var moving = list.filter(function (i) { return deskPos[i.node.name]; });
        var xs = moving.map(function (i) { return deskPos[i.node.name].x; });
        var ys = moving.map(function (i) { return deskPos[i.node.name].y; });
        /* the group stops at the edge as a whole, so it is never squashed together */
        var last = snap(0, SCREEN.h).y;
        var cols = Math.max(0, Math.floor((SCREEN.w - GRID_X) / CELL_W) - 1);
        var dx = Math.max(GRID_X - Math.min.apply(null, xs),
                          Math.min(pos.x - from.x, GRID_X + cols * CELL_W - Math.max.apply(null, xs)));
        var dy = Math.max(GRID_Y - Math.min.apply(null, ys),
                          Math.min(pos.y - from.y, last - Math.max.apply(null, ys)));
        moving.forEach(function (i, n) { deskPos[i.node.name] = { x: xs[n] + dx, y: ys[n] + dy }; });
      }
      buildIcons();
      return;
    }
    FS.batch('Move', function () {
      var n = 0;
      list.forEach(function (i) {
        var placed = FS.drop(i.path, FS.DESKTOP);
        if (placed) deskPos[placed.name] = n++ ? nextFreeSlot() : pos;
      });
    });
    shellRefresh();
  }

  /* Inline renaming on the desktop, the same behaviour as in Explorer: the caption
     becomes a field, Enter commits, Escape or clicking away cancels. */
  function beginDeskRename(iconEl, node, path) {
    var cap = iconEl.querySelector('.cap');
    if (!cap || iconEl.querySelector('input')) return;
    var input = document.createElement('input');
    input.className = 'cap-edit';
    var keepExt = SHELL.shownName(node) !== node.name ? node.name.slice(SHELL.shownName(node).length) : '';
    input.value = node.name.slice(0, node.name.length - keepExt.length);
    cap.style.display = 'none';
    iconEl.appendChild(input);
    input.focus();
    var dot = node.type === 'file' ? node.name.lastIndexOf('.') : -1;
    input.setSelectionRange(0, dot > 0 ? dot : node.name.length);

    var done = false;
    function finish(commit) {
      if (done) return;
      done = true;
      var name = input.value + keepExt, before = FS.lastError;
      input.remove();
      cap.style.display = '';
      if (commit && name !== node.name) {
        if (FS.rename(path, name)) {
          /* the icon keeps its spot under the new name */
          deskPos[name] = deskPos[node.name];
          delete deskPos[node.name];
        } else if (FS.lastError === before) {
          APPS.dialog.error('Rename', 'Cannot rename ' + node.name + ': Access is denied.');
        }
      }
      shellRefresh();
    }
    input.onkeydown = function (ev) {
      ev.stopPropagation();
      if (ev.key === 'Enter') finish(true);
      else if (ev.key === 'Escape') finish(false);
    };
    input.onblur = function () { finish(true); };
    input.onmousedown = function (ev) { ev.stopPropagation(); };
    input.oncontextmenu = function (ev) {
      ev.stopPropagation();
      ev.preventDefault();
      var p = toScreen(ev);
      Menu.show(p.x, p.y, SHELL.editMenu(input));
    };
  }

  /* renames whichever desktop icon is showing a given name, once it has been drawn */
  function renameDeskByName(name) {
    var icons = document.querySelectorAll('#icons .dicon');
    for (var i = 0; i < icons.length; i++) {
      var shown = icons[i].querySelector('.cap').textContent;
      if (shown !== name && shown !== LANG.t(name)) continue;
      select(icons[i]);
      var node = FS.resolve(FS.DESKTOP + '\u005C' + name);
      if (node) beginDeskRename(icons[i], node, FS.DESKTOP + '\u005C' + name);
      return;
    }
  }

  function select(d) {
    document.querySelectorAll('.dicon.sel').forEach(function (x) { x.classList.remove('sel'); });
    if (d) d.classList.add('sel');
    if (d) deskCursor = deskAnchor = d;
  }

  function selectedIcons() {
    return Array.prototype.filter.call(document.querySelectorAll('#icons .dicon.sel'),
                                       function (d) { return d._item; });
  }

  /* What a press on an icon does to the selection. A press on one already picked holds
     the whole set, so it can be dragged or given a menu; what is given back is what a
     left button released without dragging still has to do. */
  var deskAnchor = null;
  function pressIcon(d, e) {
    var was = d.classList.contains('sel');
    if (e.button !== 0) {
      if (!was) { if (e.ctrlKey) d.classList.add('sel'); else select(d); }
      deskCursor = d;
      return null;
    }
    /* Shift takes the icons in the rectangle between the last one picked and this one */
    if (e.shiftKey && deskAnchor && deskAnchor.parentNode) {
      var a = deskAnchor;
      document.querySelectorAll('#icons .dicon').forEach(function (x) {
        x.classList.toggle('sel',
          x.offsetLeft >= Math.min(a.offsetLeft, d.offsetLeft) && x.offsetLeft <= Math.max(a.offsetLeft, d.offsetLeft) &&
          x.offsetTop >= Math.min(a.offsetTop, d.offsetTop) && x.offsetTop <= Math.max(a.offsetTop, d.offsetTop));
      });
      deskCursor = d;
      return null;
    }
    deskCursor = deskAnchor = d;
    if (e.ctrlKey) {
      if (was) return function () { d.classList.remove('sel'); };
      d.classList.add('sel');
      return null;
    }
    if (!was) { select(d); return null; }
    return function () { select(d); };
  }

  function deleteFromDesk(paths) {
    SHELL.deleteItems(paths, { done: function (gone) {
      gone.forEach(function (it) { delete deskPos[it.path.split('\\').pop()]; });
    } });
  }

  function propertiesOfIcons(items) {
    var kb = FS.totalSize(items.map(function (i) { return i.node; }));
    APPS.dialog.quiet(items.length + ' items Properties',
                      'Type: Multiple' +
                      '\nLocation: ' + FS.DESKTOP +
                      '\nSize: ' + kb + ' KB');
  }

  /* The desktop takes the same keys a folder does, for the icons on it. My Computer and
     the Recycle Bin cannot be deleted from it, the same as on the real desktop. */
  var deskCursor = null;
  function deskKey(e) {
    var icons = Array.prototype.slice.call(document.querySelectorAll('#icons .dicon'));
    var sel = icons.filter(function (d) { return d.classList.contains('sel') && d._item; });
    var items = sel.map(function (d) { return d._item; });
    var paths = items.map(function (it) { return it.path; });
    var k = e.key, lk = k.toLowerCase();
    function fixed(it) { return FS.isSystemIcon(it.node, it.path); }
    if (e.ctrlKey && !e.altKey) {
      if (lk === 'c') { if (paths.length) FS.setClip(paths, 'copy'); return true; }
      if (lk === 'x') { if (paths.length) FS.setClip(paths, 'cut'); return true; }
      if (lk === 'v') { if (FS.canPaste(FS.DESKTOP) && FS.paste(FS.DESKTOP)) shellRefresh(); return true; }
      if (lk === 'z') { if (FS.undo()) shellRefresh(); return true; }
      if (lk === 'a') { icons.forEach(function (d) { d.classList.add('sel'); }); return true; }
      return false;
    }
    /* Alt+Enter: the picked icon's Properties, or the desktop's own, which is Display */
    if (e.altKey && k === 'Enter') {
      if (items.length > 1) propertiesOfIcons(items);
      else if (items.length) items[0].props(); else displayProperties();
      return true;
    }
    if (e.altKey) return false;
    /* Shift+F10, or the menu key: the picked icon's menu, or the desktop's */
    if ((k === 'F10' && e.shiftKey) || k === 'ContextMenu') {
      var at = sel[0] || document.getElementById('desktop');
      var r = at.getBoundingClientRect(), sc = WM.screenScale();
      at.dispatchEvent(WM.mouseEvent('contextmenu', { bubbles: true, cancelable: true,
        clientX: r.left + 8 * sc, clientY: r.top + 8 * sc }));
      return true;
    }
    /* F3: Search, the same as Start, Find, Files or Folders */
    if (k === 'F3') { SHELL.search('C:'); return true; }
    if (k === 'Delete') {
      var gone = items.filter(function (it) { return !fixed(it); });
      if (!gone.length) return true;
      SHELL.deleteItems(gone.map(function (it) { return it.path; }), { permanent: e.shiftKey });
      return true;
    }
    if (k === 'F2') { if (items.length === 1 && !fixed(items[0])) items[0].rename(); return true; }
    if (k === 'F5') { shellRefresh(); return true; }
    if (k === 'Enter') { items.forEach(function (it) { it.open(); }); return true; }
    if (/^Arrow/.test(k) || k === 'Home' || k === 'End') {
      if (!icons.length) return true;
      var from = deskCursor && icons.indexOf(deskCursor) >= 0 ? deskCursor : null;
      var to = null;
      if (!from || k === 'Home') to = icons[0];
      else if (k === 'End') to = icons[icons.length - 1];
      else {
        var a = from.getBoundingClientRect(), bestD = Infinity, vertical = k === 'ArrowUp' || k === 'ArrowDown';
        icons.forEach(function (d) {
          if (d === from) return;
          var b = d.getBoundingClientRect();
          var dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
          var ok = k === 'ArrowDown' ? dy > 2 : k === 'ArrowUp' ? dy < -2 : k === 'ArrowRight' ? dx > 2 : dx < -2;
          if (!ok) return;
          var dist = vertical ? Math.abs(dy) + Math.abs(dx) * 4 : Math.abs(dx) + Math.abs(dy) * 4;
          if (dist < bestD) { bestD = dist; to = d; }
        });
      }
      if (to) select(to);
      return true;
    }
    return false;
  }

  /* ---------- desktop background interaction ---------- */

  function wireDesktop() {
    var desk = document.getElementById('desktop');

    desk.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      select(null);
      WM.blurAll();
      Menu.hide();
      StartMenu.hide();
      marqueeStart(e);
    });

    desk.addEventListener('contextmenu', function (e) {
      e.preventDefault();
      select(null);
      var p = toScreen(e);
      function newOne(kind) {
        return function () {
          var name = FS.createIn(FS.DESKTOP, kind);
          shellRefresh();
          if (name) renameDeskByName(name);
        };
      }
      Menu.show(p.x, p.y, [
        /* Active Desktop: there are no Web items on this desktop, so the switches for them
           change nothing that can be seen, the same as on a real desktop with none */
        { label: 'Active Des&ktop', items: [
          { label: '&Show Web Content', checked: deskWeb, action: function () { deskWeb = !deskWeb; SHELL.keepFolder(); } },
          { label: 'Show Desktop &Icons', checked: deskIconsOn, action: function () {
            deskIconsOn = !deskIconsOn;
            document.getElementById('icons').style.display = deskIconsOn ? '' : 'none';
          } },
          { label: '&Lock Desktop Items', checked: deskLocked, action: function () { deskLocked = !deskLocked; } },
          { label: 'S&ynchronise', action: function () { } },
          '-',
          { label: '&Customise My Desktop...', action: displayProperties },
          { label: '&New Desktop Item...', action: function () {
            NETLINK.error('New Active Desktop Item', 'The Web page could not be added to the desktop.');
          } }
        ] },
        '-',
        { label: 'Arrange &Icons', items: [
          { label: 'by &Name', action: function () { arrangeDesktop('name'); } },
          { label: 'by &Type', action: function () { arrangeDesktop('type'); } },
          { label: 'by Si&ze', action: function () { arrangeDesktop('size'); } },
          '-',
          { label: '&Auto Arrange', checked: deskAuto, action: function () {
            deskAuto = !deskAuto;
            if (deskAuto) arrangeDesktop('name');
          } }
        ] },
        /* with Auto Arrange on, the icons are already in line, so this is greyed */
        { label: 'Line &Up Icons', disabled: deskAuto, action: lineUpDesktop },
        '-',
        { label: 'R&efresh', action: function () { shellRefresh(); } },
        '-',
        { label: '&Paste',
          disabled: !FS.canPaste(FS.DESKTOP),
          action: function () { if (FS.paste(FS.DESKTOP)) shellRefresh(); } },
        { label: 'Paste &Shortcut', disabled: !FS.clipboard(), action: function () {
          FS.clipboard().paths.forEach(function (p) { FS.createShortcut(p, FS.DESKTOP); });
          shellRefresh();
        } },
        { label: FS.undoLabel(), disabled: !FS.canUndo(),
          action: function () { if (FS.undo()) shellRefresh(); } },
        '-',
        { label: 'Ne&w', items: [
          { label: '&Folder', icon: ICON16 + 'folder16.png', action: newOne('folder') },
          { label: '&Shortcut', icon: ICON16 + 'file16.png', action: function () {
            SHELL.newShortcut(FS.DESKTOP); } },
          '-',
          { label: 'Bitmap Image', icon: ICON16 + 'file-image16.png', action: newOne('bmp') },
          { label: 'Taperlettre Document', icon: ICON16 + 'file-doc16.png', action: newOne('doc') },
          { label: 'Text Document', icon: ICON16 + 'file-text16.png', action: newOne('txt') },
          { label: 'Wave Sound', icon: ICON16 + 'file-sound16.png', action: newOne('wav') }
        ] },
        '-',
        { label: 'P&roperties', action: displayProperties }
      ]);
    });
  }

  function displayProperties() { SHELL.displayProperties(); }

  /* The Active Desktop switches and Auto Arrange. Turning Auto Arrange on keeps the icons
     in name order down the left, the way the real one does. */
  var deskWeb = SHELL.keptDeskWeb, deskIconsOn = true, deskLocked = false, deskAuto = false;

  /* The scale the page is drawn at is the emulator's own setting, not the machine's, so
     it lives outside the screen: right-click the space around it. */
  function wireStageMenu() {
    var stage = document.getElementById('stage');
    var box = document.createElement('div');
    box.id = 'emu-menu';
    box.className = 'hidden';
    document.body.appendChild(box);
    function hideIt() { box.classList.add('hidden'); }
    stage.addEventListener('contextmenu', function (e) {
      if (e.target !== stage) return;
      e.preventDefault();
      var stretch = pref('stretch', '0') === '1';
      box.innerHTML = '';
      [['0', 'Whole-pixel scaling'], ['1', 'Stretch to fit']].forEach(function (o) {
        var r = document.createElement('div');
        r.className = 'emu-opt' + ((o[0] === '1') === stretch ? ' on' : '');
        r.textContent = o[1];
        r.onmousedown = function (ev) {
          ev.stopPropagation();
          setPref('stretch', o[0]);
          fit();
          hideIt();
        };
        box.appendChild(r);
      });
      box.style.left = Math.min(e.clientX, window.innerWidth - 170) + 'px';
      box.style.top = Math.min(e.clientY, window.innerHeight - 60) + 'px';
      box.classList.remove('hidden');
    });
    document.addEventListener('mousedown', function (e) { if (!box.contains(e.target)) hideIt(); }, true);
  }

  function marqueeStart(e) {
    var m = document.getElementById('marquee');
    var p0 = toScreen(e);
    m.style.display = 'block';
    m.style.left = p0.x + 'px';
    m.style.top = p0.y + 'px';
    m.style.width = '0px';
    m.style.height = '0px';

    function move(e2) {
      var p = toScreen(e2);
      var x = Math.min(p.x, p0.x), y = Math.min(p.y, p0.y);
      var w = Math.abs(p.x - p0.x), h = Math.abs(p.y - p0.y);
      m.style.left = x + 'px'; m.style.top = y + 'px';
      m.style.width = w + 'px'; m.style.height = h + 'px';
      document.querySelectorAll('.dicon').forEach(function (d) {
        var dx = d.offsetLeft, dy = d.offsetTop;
        var hit = dx < x + w && dx + d.offsetWidth > x && dy < y + h && dy + d.offsetHeight > y;
        d.classList.toggle('sel', hit);
      });
    }
    function up() {
      m.style.display = 'none';
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
    }
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  }

  function toScreen(e) {
    var sr = document.getElementById('screen').getBoundingClientRect();
    var s = sr.width / SCREEN.w;
    return { x: Math.round((e.clientX - sr.left) / s), y: Math.round((e.clientY - sr.top) / s) };
  }

  /* ---------- taskbar ---------- */

  /* Quick launch is built from the registry too, and the separator after it only exists
     if there is anything to separate. The window-button strip flexes around whatever
     ends up here. */
  /* ---------- quick launch ---------- */

  /* The strip is the contents of C:\Citrouille\Quick Launch. Something goes on it by
     dragging it there, which makes a shortcut, and comes off it with its own Delete, the
     way the real one works: it is an ordinary folder of shortcuts. */
  function buildQuickLaunch() {
    var host = document.getElementById('tbleft');
    host.querySelectorAll('.qlbtn,.tbsep.ql').forEach(function (e) { e.remove(); });
    if (!bars.quick) return;
    var folder = FS.resolve(FS.QUICKLAUNCH);
    var items = folder ? FS.menuSort(folder.children) : [];
    items.forEach(function (node) {
      var b = bandButton(node, FS.QUICKLAUNCH + '\\' + node.name, 'qlbtn');
      b._name = node.name;
      /* an icon slides along the strip to a new place */
      b.addEventListener('mousedown', function (e) {
        function strip() { return Array.prototype.slice.call(host.querySelectorAll('.qlbtn')); }
        DRAG.reorder(e, b, strip, true, function (from, to) {
          var names = strip().map(function (x) { return x._name; });
          names.splice(to, 0, names.splice(from, 1)[0]);
          FS.setOrder(FS.QUICKLAUNCH, names);
          buildQuickLaunch();
        });
      });
      host.appendChild(b);
    });
    if (items.length) {
      var sep = document.createElement('span');
      sep.className = 'tbsep ql';
      host.appendChild(sep);
    }
  }

  /* A button on a taskbar toolbar stands for one item in the toolbar's folder: a click
     opens it, and a right-click gives that item's own menu. */
  function bandButton(node, path, cls) {
    var b = document.createElement('button');
    b.className = cls || 'qlbtn';
    b.setAttribute('data-tip', node.name);
    b.style.backgroundImage = 'url(' + FS.iconFor(node) + ')';
    b.style.width = '20px';
    b.onclick = function () { APPS.openNode(node, path); };
    b.oncontextmenu = function (e) {
      e.preventDefault();
      e.stopPropagation();
      var p = toScreen(e);
      Menu.show(p.x, p.y, SHELL.itemMenu({
        node: node, path: path,
        open: function () { APPS.openNode(node, path); },
        cut: function () { FS.setClip(path, 'cut'); },
        copy: function () { FS.setClip(path, 'copy'); },
        del: function () { SHELL.deleteItems([path]); },
        rename: function () { SHELL.renameDialog(path); },
        shortcut: function () { FS.createShortcut(path, FS.parentPath(path)); shellRefresh(); },
        props: function () { SHELL.properties(node, path); }
      }));
    };
    return b;
  }

  /* kept for the places that rebuild the strip; the buttons now wire themselves */
  function wireQuickLaunch() { }

  /* Dropping something on the Quick Launch strip puts a shortcut to it there; a shortcut
     dropped there is copied, keeping its name. The Start button inside the strip takes
     its own drops, so those still go to the Start menu. */
  function wireQuickLaunchDrop() {
    DRAG.target(
      document.getElementById('tbleft'),
      function (item) { return bars.quick && !!item.path && FS.parentPath(item.path) !== FS.QUICKLAUNCH; },
      function (item) {
        if (item.node.kind === 'lnk') FS.copyTo(item.path, FS.QUICKLAUNCH);
        else FS.createShortcut(item.path, FS.QUICKLAUNCH);
        shellRefresh();
      }
    );
  }

  /* ---------- taskbar toolbars ---------- */

  /* Toolbars on the taskbar: Quick Launch, and the ones the taskbar's menu can add,
     Address, Links, Desktop, and any folder made into one with New Toolbar. Each folder
     toolbar shows its title and a button for each thing in its folder. */
  var LINKS = FS.STARTMENU + '\\Favourites\\Links';
  var bars = { quick: true, address: false, links: false, desktop: false, custom: [] };

  function buildBands() {
    var tray = document.getElementById('tray');
    var host = document.getElementById('tbbands');
    if (!host) {
      host = document.createElement('div');
      host.id = 'tbbands';
      tray.parentNode.insertBefore(host, tray);
    }
    host.innerHTML = '';
    function band(title) {
      var b = document.createElement('div');
      b.className = 'tbband';
      var s = document.createElement('span'); s.className = 'tbsep'; b.appendChild(s);
      var t = document.createElement('span'); t.className = 'tbtitle'; t.textContent = title; b.appendChild(t);
      host.appendChild(b);
      return b;
    }
    function folderBand(title, path) {
      var b = band(title);
      var f = FS.resolve(path);
      (f ? FS.sortChildren(f.children) : []).forEach(function (node) {
        b.appendChild(bandButton(node, path + '\\' + node.name));
      });
    }
    if (bars.address) {
      var a = band('Address');
      var inp = document.createElement('input');
      inp.className = 'w2k-field tbaddr';
      inp.spellcheck = false;
      inp.addEventListener('keydown', function (e) {
        e.stopPropagation();
        if (e.key === 'Enter') { openTyped(inp.value); inp.value = ''; }
      });
      a.appendChild(inp);
    }
    if (bars.links) { FS.ensureFolder(LINKS); folderBand('Links', LINKS); }
    if (bars.desktop) folderBand('Desktop', FS.DESKTOP);
    bars.custom.forEach(function (c) { if (FS.resolve(c.path)) folderBand(c.title, c.path); });
  }

  /* what the Address toolbar and Run do with what is typed: a place opens, a program's
     file starts it, and anything else is not found */
  function openTyped(v) {
    v = String(v || '').trim().replace(/^"|"$/g, '');
    if (!v) return;
    var node = FS.resolve(v);
    if (node) { APPS.openNode(node, FS.canon(v)); return; }
    var low = v.toLowerCase().replace(/\.exe$/, '');
    if (Browser.isAddress(v)) { Browser.visit(v); return; }
    if (APPS.registry[low]) { APPS.run(low); return; }
    if (low === 'explorer') { APPS.run('my-computer'); return; }
    var ids = Object.keys(APPS.registry);
    for (var i = 0; i < ids.length; i++) {
      var app = APPS.registry[ids[i]];
      if (app.exe && app.exe.toLowerCase().replace(/\.exe$/, '') === low) { APPS.run(ids[i]); return; }
    }
    APPS.dialog.error(v, 'Cannot find \'' + v + '\'. Make sure the path or Internet address is correct.');
  }

  function toolbarItems() {
    var out = [
      { label: '&Address', checked: bars.address, action: function () { bars.address = !bars.address; buildBands(); } },
      { label: '&Links', checked: bars.links, action: function () { bars.links = !bars.links; buildBands(); } },
      { label: '&Desktop', checked: bars.desktop, action: function () { bars.desktop = !bars.desktop; buildBands(); } },
      { label: '&Quick Launch', checked: bars.quick, action: function () { bars.quick = !bars.quick; buildQuickLaunch(); } }
    ];
    bars.custom.forEach(function (c, i) {
      out.push({ label: String(c.title).replace(/&/g, '&&'), checked: true, action: function () { bars.custom.splice(i, 1); buildBands(); } });
    });
    out.push('-');
    out.push({ label: '&New Toolbar...', action: newToolbar });
    return out;
  }

  /* New Toolbar: any folder on the machine becomes a toolbar of its own */
  function newToolbar() {
    var ui = SHELL._ui;
    ui.box('newbar', 'New Toolbar', ICON16 + 'folder16.png', 320, 130, function (d, win) {
      d.appendChild(ui.text('Choose a folder, or type an Internet address:'));
      var f = ui.field('C:\\My Documents');
      d.appendChild(f);
      function go() {
        var node = FS.resolve(f.value.trim());
        if (!node || node.type !== 'folder') {
          APPS.dialog.error('New Toolbar', 'Cannot find \'' + f.value.trim() + '\'.');
          return;
        }
        bars.custom.push({ title: node.name, path: f.value.trim() });
        WM.close(win);
        buildBands();
      }
      f.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
      d.appendChild(ui.btnRow(ui.button('OK', go), ui.button('Cancel', function () { WM.close(win); })));
    });
  }


  function wireTaskbar() {
    wireQuickLaunch();

    /* the input locale indicator drops the installed locales (see js/regional.js) */
    document.getElementById('traykn').onclick = function (e) {
      e.stopPropagation();
      var p = toScreen(e);
      Menu.show(p.x, p.y, REGIONAL.inputMenu());
    };
    var vol = document.getElementById('trayvol');
    vol.onclick = function (e) {
      e.stopPropagation();
      toggleVolume();
    };
    /* the speaker: a click opens the slider, a double click or the menu opens the full
       Volume Control */
    vol.ondblclick = function (e) { e.stopPropagation(); hideVolume(); SHELL.volumeControl(); };
    vol.oncontextmenu = function (e) {
      e.preventDefault();
      e.stopPropagation();
      var p = toScreen(e);
      Menu.show(p.x, p.y, [
        { label: '&Open Volume Controls', bold: true, action: function () { SHELL.volumeControl(); } },
        { label: '&Adjust Audio Properties', action: function () { SHELL.soundsProperties(); } }
      ]);
    };
    paintTray();

    document.getElementById('clock').onclick = function (e) {
      e.stopPropagation();
      toggleCalendar();
    };
    document.getElementById('clock').ondblclick = function (e) {
      e.stopPropagation(); hideCalendar(); SHELL.dateTime();
    };

    /* Right-clicking the bar itself. A click on a task button or a toolbar button is
       handled by the button, so this only fires on the empty stretch, the toolbars'
       titles and the tray. The clock adds its own Adjust Date/Time at the top. */
    document.getElementById('taskbar').addEventListener('contextmenu', function (e) {
      if (e.target.closest('.taskbtn') || e.target.closest('.qlbtn')) return;
      if (e.target.closest('#startbtn') || e.target.closest('#trayvol')) return;
      e.preventDefault();
      e.stopPropagation();
      var p = toScreen(e);
      var items = taskbarMenu();
      if (e.target.closest('#clock')) {
        items = [{ label: '&Adjust Date/Time', action: function () { SHELL.dateTime(); } }, '-'].concat(items);
      }
      Menu.show(p.x, p.y, items);
    });

    /* the Start button's own menu: it is the Start Menu folder */
    document.getElementById('startbtn').addEventListener('contextmenu', function (e) {
      e.preventDefault();
      e.stopPropagation();
      StartMenu.hide();
      var p = toScreen(e);
      Menu.show(p.x, p.y, [
        { label: '&Open', bold: true, action: function () { APPS.explorer(FS.STARTMENU); } },
        { label: 'E&xplore', action: function () { SHELL.explore(FS.STARTMENU); } },
        { label: 'S&earch...', action: function () { SHELL.search(FS.STARTMENU); } }
      ]);
    });

    document.getElementById('clock').style.display = TASKBAR.clock ? '' : 'none';
    tickClock();
    setInterval(tickClock, 1000);
  }

  function taskbarMenu() {
    var open = WM.list.filter(function (w) { return !w.minimized; });
    return [
      { label: '&Toolbars', items: toolbarItems() },
      '-',
      { label: '&Cascade Windows', disabled: !open.length, action: cascadeWindows },
      { label: 'Tile Windows &Horizontally', disabled: !open.length, action: tileWindows },
      { label: 'Tile Windows &Vertically', disabled: !open.length, action: tileWindowsVertically },
      { label: '&Minimise All Windows',
        disabled: !open.length,
        action: function () { open.forEach(function (w) { WM.minimize(w); }); } },
      '-',
      { label: 'Tas&k Manager...', action: function () { APPS.run('taskmgr'); } },
      '-',
      { label: 'P&roperties', action: taskbarProperties }
    ];
  }

  /* Taskbar and Start Menu Properties, with the clock switch the real one has. The switch
     is remembered with the Control Panel settings (c2k.cpl.taskbar). */
  var TASKBAR = CPANEL.settings('taskbar', { clock: true });
  function taskbarProperties() {
    var ui = SHELL._ui;
    var clock = document.getElementById('clock');
    ui.box('tbprops', 'Taskbar and Start Menu Properties', ICON16 + 'sm-settings16.png', 330, 170,
      function (d, win) {
        var top = document.createElement('input'); top.type = 'checkbox'; top.checked = true; top.disabled = true;
        var show = document.createElement('input'); show.type = 'checkbox';
        show.checked = clock.style.display !== 'none';
        [[top, 'Always on top'], [show, 'Show clock']].forEach(function (r) {
          var l = document.createElement('label'); l.className = 'sh-row';
          l.appendChild(r[0]); l.appendChild(document.createTextNode(r[1]));
          d.appendChild(l);
        });
        var sp = document.createElement('div'); sp.className = 'sh-grow'; d.appendChild(sp);
        function apply() {
          clock.style.display = show.checked ? '' : 'none';
          TASKBAR.clock = show.checked;
          CPANEL.store('taskbar');
        }
        d.appendChild(ui.btnRow(ui.button('OK', function () { apply(); WM.close(win); }),
                                ui.button('Cancel', function () { WM.close(win); }),
                                ui.button('Apply', apply)));
      });
  }

  /* a task button's menu is the window's own menu */
  function taskButtonMenu(win, x, y) { WM.sysMenu(win, x, y); }

  /* the two window arrangements the taskbar menu offers */
  function cascadeWindows() {
    var open = WM.list.filter(function (w) { return !w.minimized; });
    var x = 8, y = 8;
    open.forEach(function (w) {
      WM.restore(w);
      WM.place(w, x, y, 440, 300);
      WM.focus(w);
      x += 22; y += 22;
      if (y > 220) { x = 8; y = 8; }
    });
  }

  function tileWindows() {
    var open = WM.list.filter(function (w) { return !w.minimized; });
    if (!open.length) return;
    var h = Math.floor((SCREEN.h - 28) / open.length);
    open.forEach(function (w, i) {
      WM.restore(w);
      WM.place(w, 0, i * h, SCREEN.w, h);
    });
  }

  function tileWindowsVertically() {
    var open = WM.list.filter(function (w) { return !w.minimized; });
    if (!open.length) return;
    var w0 = Math.floor(SCREEN.w / open.length);
    open.forEach(function (w, i) {
      WM.restore(w);
      WM.place(w, i * w0, 0, w0, SCREEN.h - 28);
    });
  }


  function tickClock() {
    var el = document.getElementById('clock');
    el.textContent = RUNDEAN.clock(RUNDEAN.now());
    /* hovering the clock gives the full date, the same as the real tray does */
    el.setAttribute('data-tip',
                    RUNDEAN.formatLong(RUNDEAN.TODAY.year, RUNDEAN.TODAY.month, RUNDEAN.TODAY.day));
  }

  /* ---------- volume ---------- */

  /* The tray control: a vertical slider and a mute box in a small panel above the tray,
     the way the speaker in the notification area opens one. */
  function buildVolume() {
    var host = document.getElementById('volpanel');
    host.innerHTML = '';

    var title = document.createElement('div');
    title.className = 'vol-title';
    title.textContent = 'Volume';
    host.appendChild(title);

    var track = document.createElement('div');
    track.className = 'vol-track';
    var chan = document.createElement('div');
    chan.className = 'vol-chan';
    var thumb = document.createElement('div');
    thumb.className = 'vol-thumb';
    track.appendChild(chan);
    track.appendChild(thumb);
    host.appendChild(track);

    var TRAVEL = 74;                  /* how far the thumb can move, in screen pixels */
    function place() {
      thumb.style.top = Math.round((1 - SND.volume()) * TRAVEL) + 'px';
    }
    place();

    /* The thumb sits on whole pixels, so the level moves in the same steps the control
       can actually draw and the two ends land exactly on silent and full. */
    function setFromY(clientY) {
      var r = track.getBoundingClientRect();
      var s = DRAG.screenScale();
      var y = Math.round((clientY - r.top) / s - 5);      /* half the thumb */
      SND.setVolume(1 - Math.max(0, Math.min(TRAVEL, y)) / TRAVEL);
      place();
      paintTray();
    }

    function grab(e) {
      e.preventDefault();
      e.stopPropagation();
      setFromY(e.clientY);
      function move(e2) { setFromY(e2.clientY); }
      function up() {
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
      }
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    }
    track.addEventListener('mousedown', grab);

    var row = document.createElement('label');
    row.className = 'vol-mute';
    var box = document.createElement('span');
    box.className = 'w2kcheck' + (SND.isMuted() ? ' on' : '');
    var cap = document.createElement('span');
    cap.textContent = 'Mute';
    row.appendChild(box);
    row.appendChild(cap);
    row.addEventListener('mousedown', function (e) {
      e.preventDefault();
      e.stopPropagation();
      SND.setMuted(!SND.isMuted());
      box.classList.toggle('on', SND.isMuted());
      paintTray();
    });
    host.appendChild(row);
  }

  /* the tray speaker shows whether anything will actually be heard */
  function paintTray() {
    var b = document.getElementById('trayvol');
    if (!b) return;
    b.style.backgroundImage =
      'url(assets/ui/tray-vol' + (SND.silent() ? '-muted' : '') + '.png)';
    b.setAttribute('data-tip', SND.silent() ? 'Volume: muted'
                                           : 'Volume: ' + Math.round(SND.volume() * 100) + '%');
  }

  function volumeVisible() {
    return !document.getElementById('volpanel').classList.contains('hidden');
  }
  function hideVolume() { document.getElementById('volpanel').classList.add('hidden'); }
  function toggleVolume() {
    if (volumeVisible()) { hideVolume(); return; }
    hideCalendar();
    buildVolume();
    document.getElementById('volpanel').classList.remove('hidden');
  }

  /* ---------- clock calendar ---------- */

  /* The tray clock opens a Rundean month, the way the Windows clock opens its own.
     RUNDEAN.TODAY is read live from Chron's clock, so it moves on with the wiki's date. */
  var calShown = { year: RUNDEAN.TODAY.year, month: RUNDEAN.TODAY.month };
  var calSel = { year: RUNDEAN.TODAY.year, month: RUNDEAN.TODAY.month, day: RUNDEAN.TODAY.day };

  function calStep(delta) {
    var m = calShown.month + delta, y = calShown.year;
    while (m < 1) { m += 12; y -= 1; }
    while (m > 12) { m -= 12; y += 1; }
    calShown = { year: y, month: m };
    buildCalendar();
  }

  function buildCalendar() {
    var host = document.getElementById('calendar');
    var y = calShown.year, m = calShown.month;
    host.innerHTML = '';

    var head = document.createElement('div');
    head.className = 'cal-head';
    var prev = document.createElement('button'); prev.className = 'cal-prev';
    /* the month's name, the day names and the day numbers are each in a span centred on
       whole pixels (.pxc in win2k.css) */
    var title = document.createElement('span'); title.className = 'cal-title';
    var tt = document.createElement('span'); tt.className = 'pxc';
    tt.textContent = REGIONAL.monthName(m) + ' ' + y;
    title.appendChild(tt);
    var next = document.createElement('button'); next.className = 'cal-next';
    prev.onclick = function (e) { e.stopPropagation(); calStep(-1); };
    next.onclick = function (e) { e.stopPropagation(); calStep(1); };
    head.appendChild(prev); head.appendChild(title); head.appendChild(next);
    host.appendChild(head);

    var body = document.createElement('div');
    body.className = 'cal-body';

    var names = document.createElement('div');
    names.className = 'cal-row cal-names';
    var loc = REGIONAL.current();
    RUNDEAN.WEEKDAYS.forEach(function (w, i) {
      var c = document.createElement('div');
      c.className = 'cal-cell';
      var ct = document.createElement('span'); ct.className = 'pxc'; ct.textContent = loc.daysMin[i]; c.appendChild(ct);
      c.setAttribute('data-tip', loc.days[i]);
      names.appendChild(c);
    });
    body.appendChild(names);

    /* the month grid, padded at both ends with the neighbouring months so the weeks
       are whole, which is what the real control shows */
    var first = RUNDEAN.weekday(y, m, 1);           /* 1 = Protadag, the first column */
    var len = RUNDEAN.monthDays(m, y);
    var pm = m === 1 ? 12 : m - 1, py = m === 1 ? y - 1 : y;
    var nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y;
    var prevLen = RUNDEAN.monthDays(pm, py);

    var cells = [];
    for (var i = first - 1; i > 0; i--) cells.push({ y: py, m: pm, d: prevLen - i + 1, out: true });
    for (var d = 1; d <= len; d++) cells.push({ y: y, m: m, d: d, out: false });
    var tail = 1;
    while (cells.length % 7 !== 0 || cells.length < 42) {
      cells.push({ y: ny, m: nm, d: tail++, out: true });
      if (cells.length >= 42) break;
    }

    for (var r = 0; r < 6; r++) {
      var row = document.createElement('div');
      row.className = 'cal-row';
      for (var c2 = 0; c2 < 7; c2++) {
        var it = cells[r * 7 + c2];
        var cell = document.createElement('div');
        cell.className = 'cal-cell' + (it.out ? ' out' : '');
        if (RUNDEAN.isToday(it.y, it.m, it.d)) cell.className += ' today';
        if (it.y === calSel.year && it.m === calSel.month && it.d === calSel.day) {
          cell.className += ' sel';
        }
        var dt = document.createElement('span'); dt.className = 'pxc'; dt.textContent = it.d; cell.appendChild(dt);
        cell.setAttribute('data-tip', RUNDEAN.formatLong(it.y, it.m, it.d));
        (function (pick) {
          cell.onclick = function (e) {
            e.stopPropagation();
            calSel = { year: pick.y, month: pick.m, day: pick.d };
            if (pick.out) calShown = { year: pick.y, month: pick.m };
            buildCalendar();
          };
        })(it);
        row.appendChild(cell);
      }
      body.appendChild(row);
    }
    host.appendChild(body);

    var foot = document.createElement('div');
    foot.className = 'cal-foot';
    /* the short date, the way the month calendar writes today */
    foot.textContent = 'Today: ' + REGIONAL.shortDate();
    foot.onclick = function (e) {
      e.stopPropagation();
      calShown = { year: RUNDEAN.TODAY.year, month: RUNDEAN.TODAY.month };
      calSel = { year: RUNDEAN.TODAY.year, month: RUNDEAN.TODAY.month, day: RUNDEAN.TODAY.day };
      buildCalendar();
    };
    host.appendChild(foot);
  }

  function calendarVisible() {
    return !document.getElementById('calendar').classList.contains('hidden');
  }

  function hideCalendar() { document.getElementById('calendar').classList.add('hidden'); }

  function toggleCalendar() {
    if (calendarVisible()) { hideCalendar(); return; }
    hideVolume();
    calShown = { year: RUNDEAN.TODAY.year, month: RUNDEAN.TODAY.month };
    calSel = { year: RUNDEAN.TODAY.year, month: RUNDEAN.TODAY.month, day: RUNDEAN.TODAY.day };
    buildCalendar();
    document.getElementById('calendar').classList.remove('hidden');
  }

  /* ---------- start menu ---------- */

  /* Opens whatever a Start menu or desktop entry points at: a folder in Explorer, an
     application by its registry id, or a document through its association. */
  /* A shortcut or an executable starts its program with nothing loaded. Passing the
     shortcut itself along would have the program treat its own launcher as a document,
     which is how Notepad came up titled after itself. APPS.openNode does it the same way
     for the desktop, the Start menu and Explorer. */
  function openNode(node, path) { APPS.openNode(node, path); }

  /* A folder rendered as a cascading menu. Program groups are folders on disk, so this
     is all the Programs list is: Windows keeps it exactly the same way. */
  /* A Start menu entry is a file or folder in the Start Menu folder, so right-clicking
     one gives that item's own menu. Whatever is picked closes the Start menu first, and
     the menu is read again afterwards, since the item may have moved or gone. */
  function startContext(node, path) {
    function act(fn) {
      return function () { StartMenu.hide(); fn(); rebuildStartMenu(); };
    }
    return function () {
      return SHELL.itemMenu({
        node: node, path: path,
        open: act(function () { openNode(node, path); }),
        cut: act(function () { FS.setClip(path, 'cut'); }),
        copy: act(function () { FS.setClip(path, 'copy'); }),
        paste: act(function () { FS.paste(path); shellRefresh(); }),
        del: act(function () { SHELL.deleteItems([path]); }),
        rename: act(function () { SHELL.renameDialog(path, rebuildStartMenu); }),
        shortcut: act(function () { FS.createShortcut(path, FS.parentPath(path)); shellRefresh(); }),
        /* Sort by Name forgets the order the folder's entries were dragged into */
        sortByName: act(function () { FS.setOrder(FS.parentPath(path), null); }),
        props: act(function () { SHELL.properties(node, path); })
      });
    };
  }

  function menuFromFolder(path, groupIcon) {
    var f = FS.resolve(path);
    if (!f || f.type !== 'folder') return [{ label: '(Empty)', disabled: true }];
    var kids = FS.menuSort(f.children);
    if (!kids.length) return [{ label: '(Empty)', disabled: true }];
    return kids.map(function (node) {
      var p = path + '\\' + node.name;
      if (node.type === 'folder') {
        return {
          label: node.name.replace(/&/g, '&&'), keep: LANG.keeps(node),
          reorder: { folder: path, name: node.name },
          icon: groupIcon || ICON16 + 'sm-programs16.png',
          items: menuFromFolder(p, groupIcon),
          context: startContext(node, p)
        };
      }
      return {
        label: node.name.replace(/&/g, '&&'), keep: LANG.keeps(node),
        reorder: { folder: path, name: node.name },
        icon: node.icon || FS.iconFor(node),
        tip: APPS.infoTip(node),
        context: startContext(node, p),
        action: function () { openNode(node, p); }
      };
    });
  }

  /* The Documents list: the folder itself, then the loose files in it, the way the real
     one shows My Documents above the recently opened ones. */
  function documentItems() {
    var path = 'C:\\My Documents';
    var f = FS.resolve(path);
    var items = [{
      label: '&My Documents',
      icon: ICON16 + 'sm-documents16.png',
      action: function () { APPS.explorer(path); }
    }];
    if (!f) return items;
    var files = FS.sortChildren(f.children).filter(function (c) { return c.type === 'file'; });
    if (files.length) {
      items.push('-');
      files.forEach(function (node) {
        items.push({
          label: node.name.replace(/&/g, '&&'), keep: LANG.keeps(node),
          icon: FS.iconFor(node),
          tip: APPS.infoTip(node),
          context: startContext(node, path + '\\' + node.name),
          action: function () { openNode(node, path + '\\' + node.name); }
        });
      });
    }
    return items;
  }

  /* The Start menu: whatever has been pinned, then the fixed block every Windows shell
     has. Programs and Favorites are read out of the filesystem, so pinning into them
     from Explorer works without touching this code. */
  function startItems() {
    var I = ICON16;
    var sm = FS.resolve(FS.STARTMENU);

    /* pinned entries are the loose files at the top level of the Start Menu folder */
    var pinned = (sm ? FS.menuSort(sm.children) : [])
      .filter(function (node) { return node.type === 'file'; })
      .map(function (node) {
        var path = FS.STARTMENU + '\\' + node.name;
        return {
          label: node.name.replace(/&/g, '&&'), keep: LANG.keeps(node),
          reorder: { folder: FS.STARTMENU, name: node.name },
          icon: FS.menuIconFor(node),
          tip: APPS.infoTip(node),
          context: startContext(node, path),
          action: function () { openNode(node, path); }
        };
      });

    var fixed = [
      { label: '&Programs',  icon: I + 'sm-programs.png',
        items: menuFromFolder(FS.STARTMENU + '\\Programs') },
      { label: 'F&avourites', icon: I + 'sm-favorites.png',
        items: menuFromFolder(FS.STARTMENU + '\\Favourites') },
      { label: '&Documents', icon: I + 'sm-documents.png', items: documentItems() },
      { label: '&Settings',  icon: I + 'sm-settings.png', items: [
        { label: '&Control Panel', icon: I + 'control16.png', action: function () { SHELL.controlPanel(); } },
        { label: '&Network and Dial-up Connections', icon: I + 'netconn16.png', action: function () { APPS.run('cpl-network'); } },
        { label: '&Printers', icon: I + 'printers16.png', action: function () { APPS.run('cpl-printers'); } },
        { label: '&Folder Options...', action: function () { SHELL.folderOptions(); } },
        { label: '&Taskbar && Start Menu...', action: taskbarProperties }
      ] },
      { label: '&Find', icon: I + 'sm-find.png', items: [
        { label: '&Files or Folders...', icon: I + 'sm-find16.png', action: function () {
          SHELL.search('C:'); } },
        { label: '&Computer...', disabled: true }
      ] },
      { label: '&Help', icon: I + 'sm-help.png', action: function () { APPS.run('help'); } },
      { label: '&Run...', icon: I + 'sm-run.png', action: runDialog },
      '-',
      { label: '&Log Off Citrouille...', icon: I + 'sm-logoff.png', action: confirmLogOff },
      { label: 'Sh&ut Down...', icon: I + 'sm-shutdown.png', action: shutdownDialog }
    ];

    return pinned.length ? pinned.concat(['-'], fixed) : fixed;
  }

  function rebuildStartMenu() { StartMenu.init(startItems()); }

  /* drop anything runnable on the Start button to pin it */
  function wireStartDrop() {
    DRAG.target(
      document.getElementById('startbtn'),
      function (item) { return !!(item.node && (item.node.app || item.node.kind === 'exe')); },
      function (item) {
        var sm = FS.resolve(FS.STARTMENU);
        if (!sm) return;
        var label = item.node.app ? (APPS.registry[item.node.app] || {}).label || item.name
                                  : item.name;
        label = String(label).replace('\n', ' ');
        var already = sm.children.some(function (c) { return c.app === item.node.app; });
        if (already) return;
        /* the menu lists at 16px, but the shortcut keeps both sizes so it is still
           right if it is moved to the desktop later */
        var app = APPS.registry[item.node.app] || {};
        FS.add(FS.STARTMENU, FS.shortcut(label, item.node.app,
                                         app.icon16 || item.icon, app.icon || item.icon));
        rebuildStartMenu();
      }
    );
  }

  function runDialog() {
    var id = 'rundlg';
    if (WM.find(id)) { WM.focus(WM.find(id)); return; }
    WM.open({
      id: id, title: 'Run', icon: ICON16 + 'sm-run16.png',
      width: 320, height: 140, resizable: false, dialog: true,
      build: function (body) {
        var d = document.createElement('div');
        d.style.cssText = 'position:absolute;inset:0;padding:10px;display:flex;flex-direction:column;gap:8px';
        d.innerHTML = '<div>Type the name of a program:</div>';
        var row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:6px';
        var inp = document.createElement('input');
        inp.className = 'w2k';
        inp.style.flex = '1 1 auto';
        var ok = document.createElement('button');
        ok.className = 'w2k';
        ok.appendChild(document.createElement('span')).textContent = 'OK';
        ok.onclick = function () {
          /* the name is matched without regard to case, and said back as it was typed */
          var typed = inp.value.trim(), v = typed.toLowerCase().replace(/\.exe$/, '');
          WM.close(WM.find(id));
          /* a program is found by its id or by the name of its file, as sol for sol.exe */
          var byFile = Object.keys(APPS.registry).filter(function (k) {
            var e = APPS.registry[k].exe; return e && e.toLowerCase().replace(/\.exe$/, '') === v; })[0];
          if (APPS.registry[v]) APPS.run(v);
          else if (Browser.isAddress(typed)) Browser.visit(typed);
          else if (v === 'explorer') APPS.run('my-computer');
          else if (byFile) APPS.run(byFile);
          else APPS.dialog.error('Run', 'Cannot find "' + typed + '".');
        };
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok.click(); });
        row.appendChild(inp); row.appendChild(ok);
        d.appendChild(row);
        body.appendChild(d);
        setTimeout(function () { inp.focus(); }, 30);
      }
    });
  }

  /* Shut Down Citrouille: what the computer is to do, each choice described under it as
     Windows 2000 described it. Stand by is there because the machine has APM. */
  var SHUTDOWN = [['logoff', 'Log off ' + CPANEL.OWNER, 'Ends your session, leaving the computer running on full power.'],
                  ['shutdown', 'Shut down', 'Ends your session and shuts down Citrouille so that you can safely turn off power.'],
                  ['restart', 'Restart', 'Ends your session, shuts down Citrouille, and starts Citrouille again.'],
                  ['standby', 'Stand by', 'Maintains your session, keeping the computer running on low power with data still in memory.']];
  var lastShutdown = 'shutdown';
  function shutdownDialog() {
    var pick = lastShutdown;
    SHELL._ui.box('shutdown', 'Shut Down Citrouille', ICON16 + 'sm-shutdown.png', 400, 236, function (d, win) {
      var banner = document.createElement('div'); banner.className = 'lg-banner';
      var logo = document.createElement('img'); logo.className = 'wl-logo'; logo.src = 'assets/ui/welcome-banner.png'; logo.alt = '';
      banner.appendChild(logo); d.appendChild(banner);
      var r = document.createElement('div'); r.className = 'cp-lead';
      var pic = document.createElement('img'); pic.src = ICON16 + 'sm-shutdown.png'; pic.alt = ''; r.appendChild(pic);
      var col = document.createElement('div'); col.className = 'cp-col'; r.appendChild(col);
      col.appendChild(SHELL._ui.text('What do you want the computer to do?'));
      var say = SHELL._ui.text('');
      function show() { say.textContent = SHUTDOWN.filter(function (s) { return s[0] === pick; })[0][2]; }
      var cb = SHELL._ui.combo(SHUTDOWN.map(function (s) { return { value: s[0], label: s[1] }; }), pick, function (v) { pick = v; show(); });
      col.appendChild(cb); col.appendChild(say);
      d.appendChild(r);
      show();
      var ok = SHELL._ui.button('OK', function () {
        WM.close(win);
        lastShutdown = pick;
        if (pick === 'shutdown') shutdown();
        else if (pick === 'restart') { shutdown(); setTimeout(function () { location.reload(); }, 1500); }
        else if (pick === 'standby') CPLFX.standby();
        else logOff();
      });
      win.defButton = ok;
      d.appendChild(SHELL._ui.btnRow(ok, SHELL._ui.button('Cancel', function () { WM.close(win); }),
                                     SHELL._ui.button('Help', function () { HELP.open(); })));
    });
  }

  /* Log Off, as Windows 2000 logged its one user off: Start's Log Off and Citrouille
     Security's ask first, the Shut Down dialog's choice does not. Every program closes,
     the session's sound plays (the scheme has no logoff sound of its own, so it is the
     shutdown one), Saving your settings... shows a moment, and then the logon desktop
     comes up, or, without "Users must enter a user name and password", the machine logs
     straight back on, as Windows' automatic logon did. Logging on starts a fresh session
     the way startup does. */
  function confirmLogOff() {
    APPS.dialog('Log Off Citrouille', 'Are you sure you want to log off?', { kind: 'question', buttons: ['Yes', 'No'],
      symbol: ICON16 + 'sm-logoff.png', icon: ICON16 + 'sm-logoff.png', onPick: function (a) { if (a === 'Yes') logOff(); } });
  }
  var loggingOff = false;
  function logOff() {
    if (loggingOff) return;
    loggingOff = true;
    Menu.hide(); StartMenu.hide(); hideCalendar(); hideVolume();
    WM.list.slice().forEach(function (w) { w.onClose = null; WM.close(w); });
    SND.play('shutdown');
    CPLFX.loggedOff(function () {
      loggingOff = false;
      if (relogon) relogon();
    });
  }
  var relogon = null;

  function shutdown() {
    SND.play('shutdown');
    var ov = document.createElement('div');
    ov.style.cssText = 'position:absolute;inset:0;z-index:9650;background:#000;color:#F07000;' +
      'display:flex;align-items:center;justify-content:center;font-family:Tahoma,sans-serif;' +
      'font-size:16px;opacity:0;transition:opacity .8s';
    ov.textContent = 'It is now safe to turn off your computer.';
    document.getElementById('screen').appendChild(ov);
    requestAnimationFrame(function () { ov.style.opacity = '1'; });
    ov.onclick = function () { location.reload(); };
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ---------- the keys the system answers before any program ---------- */

  /* These are looked at first, on the way down to whatever has the focus, the way
     Windows deals with them before a program's own text box sees them:
     - while a menu is up, every key goes to it;
     - Alt+F4 closes the window in front, the same as its close button, and on the
       desktop it is Shut Down;
     - Alt+Space drops the window menu;
     - Alt on its own, or F10, lights the menu bar, and Alt with a letter drops the
       heading whose access key it is;
     - a program's own shortcut keys (win.accel), which work wherever its focus is;
     - Tab and Shift+Tab move between the controls of the window in front and never
       leave it;
     - in a dialog, Enter presses the default button and Escape is Cancel.
     A control that uses one of these keys for itself lists it in _keys, and is left to
     it; a text area and an editable page keep Enter and Tab without saying so. */
  var altAlone = false;
  function owns(t, k, win) {
    for (var n = t; n && n !== win.el && n.nodeType === 1; n = n.parentNode) {
      if (n._keys && n._keys.indexOf(k) >= 0) return true;
      if ((k === 'Enter' || k === 'Tab') && (n.tagName === 'TEXTAREA' || n.isContentEditable)) return true;
    }
    return false;
  }
  function swallow(e) { e.preventDefault(); e.stopPropagation(); }
  function machineOn() {
    var pw = document.getElementById('power');
    return !(pw && !pw.classList.contains('done'));
  }
  function systemKeys(e) {
    if (!machineOn() || WM.tracking) return;
    var k = e.key, w = WM.focused, t = e.target;
    if (k === 'Alt') {
      /* AltGr arrives as Ctrl and Alt together, and is a typing key, not the menu key */
      altAlone = !e.ctrlKey;
      if (altAlone) e.preventDefault();
      return;
    }
    altAlone = false;
    if (k === 'AltGraph' || k === 'Control' || k === 'Shift') return;
    var closing = e.altKey && !e.ctrlKey && k === 'F4';

    /* a menu on the screen takes every key, except that Alt+F4 still closes the window */
    if (Flyout.kbActive) {
      if (!closing) {
        if (k === 'F10') { Menu.hide(); StartMenu.hide(); } else Flyout.kbKey(e);
        swallow(e);
        return;
      }
      Menu.hide(); StartMenu.hide();
    }
    if (WM.barArmed) {
      if (!closing) { WM.barKey(e); swallow(e); return; }
      WM.disarm();
    }

    /* Windows+Pause is System Properties, if the computer running this lets it through */
    if (k === 'Pause' && e.metaKey) { swallow(e); CPANEL.systemProperties(); return; }
    if (closing) {
      swallow(e);
      if (w) WM.close(w); else shutdownDialog();
      return;
    }
    if (e.altKey && !e.ctrlKey && (k === ' ' || e.code === 'Space')) {
      swallow(e);
      if (w) WM.sysMenuKey(w);
      return;
    }
    if (k === 'F10' && !e.shiftKey && !e.ctrlKey && !e.altKey) {
      swallow(e);
      if (w) WM.toggleBar(w);
      return;
    }
    /* Alt and a letter: the menu heading it belongs to, else the program's own use of it.
       One that means nothing is still kept from the browser, whose own menus would open. */
    if (e.altKey && !e.ctrlKey && (/^[a-z]$/i.test(k) || /^Key[A-Z]$/.test(e.code || ''))) {
      var ch = /^[a-z]$/i.test(k) ? k.toLowerCase() : e.code.charAt(3).toLowerCase();
      if (w && WM.barLetter(w, ch)) { swallow(e); return; }
      if (w && w.accel && w.accel(e)) { swallow(e); return; }
      e.preventDefault();
      /* on the desktop, or in a window whose menu bar has no such letter, Windows answers
         with the default beep. A dialog is left silent: its labels' access keys are not
         wired here, so the letter might be one that would have meant something. */
      if (!w || w.bar) SND.play('beep');
      return;
    }
    if (w && w.accel && w.accel(e)) { swallow(e); return; }

    if (k === 'Tab' && !e.ctrlKey && !e.altKey) {
      if (w && owns(t, 'Tab', w)) return;
      swallow(e);
      if (w) WM.tabNext(w, e.shiftKey ? -1 : 1);
      return;
    }
    /* Escape shuts a drop-down list that is open before it does anything else */
    if (k === 'Escape') {
      var pop = document.querySelector('#screen .sh-pop, #screen .fd-pop');
      if (pop && pop._close) { swallow(e); pop._close(); return; }
    }
    if (w && w.dialog && !e.ctrlKey && !e.altKey) {
      if (k === 'Enter' && !owns(t, 'Enter', w) && !(t.tagName === 'BUTTON' && w.el.contains(t))) {
        var b = WM.defaultButton(w);
        if (b) { swallow(e); b.click(); }
        return;
      }
      if (k === 'Escape' && !owns(t, 'Escape', w)) { swallow(e); WM.escape(w); }
    }
  }
  /* Alt pressed and let go with nothing in between lights the menu bar, or puts it out,
     or closes a menu that is open */
  function systemKeyUp(e) {
    if (e.key !== 'Alt') return;
    var was = altAlone;
    altAlone = false;
    if (!was || !machineOn()) return;
    e.preventDefault();
    if (Flyout.kbActive) { Menu.hide(); StartMenu.hide(); return; }
    if (WM.focused) WM.toggleBar(WM.focused);
  }

  /* ---------- go ---------- */

  window.addEventListener('DOMContentLoaded', function () {
    fit();
    WM.init();
    Menu.init();
    Tip.init();
    /* the filesystem mirrors what is installed, and the Start menu is read out of it,
       so it has to be built first */
    FS.syncApps(APPS.registry);
    FS.updateRecycleIcons(APPS.registry);
    StartMenu.init(startItems());
    LANG.startWord(document.querySelector('#startbtn span'));
    EXPLORERS.onChange(function () {
      FS.updateRecycleIcons(APPS.registry);
      buildIcons();
      rebuildStartMenu();
      buildQuickLaunch();
      buildBands();
    });
    buildIcons();
    wireDesktop();
    wireDesktopDrop();
    wireStageMenu();
    FS.onRecycle = function () { SND.play('recycle'); };
    /* dragging something onto the bin in a window is deleting it */
    FS.onBinDrop = function (path) { SHELL.deleteItems([path]); };
    /* whatever the disk refuses, it says why, in the shell's own words */
    FS.onRefuse = function (e) {
      var m = FS.refusalText(e);
      APPS.dialog.error(m.title, m.text, { width: 420 });
    };
    WM.taskMenu = taskButtonMenu;
    /* the windows in shell.js reach the Run box, the tray and the clock through these */
    SHELL.runDialog = runDialog;
    SHELL.deskWeb = function () { return deskWeb; };
    SHELL.setDeskWeb = function (v) { deskWeb = !!v; };
    SHELL.paintTray = paintTray;
    SHELL.deskCells = deskCells;
    SHELL.deskFit = deskFit;
    SHELL.deskBuild = buildIcons;
    SHELL.shutdown = shutdown;
    SHELL.shutdownDialog = shutdownDialog;
    SHELL.confirmLogOff = confirmLogOff;
    SHELL.logOff = logOff;
    SHELL.tickClock = tickClock;
    SHELL.trayVolumeShown = function () { return document.getElementById('trayvol').style.display !== 'none'; };
    SHELL.setTrayVolume = function (on) { document.getElementById('trayvol').style.display = on ? '' : 'none'; };
    buildQuickLaunch();
    buildBands();
    wireTaskbar();
    wireStartDrop();
    wireQuickLaunchDrop();
    boot();

    document.addEventListener('mousedown', function (e) {
      /* First, so a refused startup sound is released by this press even if anything
         below were to throw. */
      SND.gesture();

      /* Submenu panels are appended to the screen rather than nested inside the menu
         that spawned them, so they have to be named here too. Without this a mousedown
         on a submenu row counted as a click outside, the panel was torn down before the
         click landed, and nothing in any submenu could be picked. */
      var inMenu = e.target.closest && e.target.closest('.flyout');
      if (!inMenu && !e.target.closest('#ctxmenu')) Menu.hide();
      if (!inMenu && !e.target.closest('#startmenu') && !e.target.closest('#startbtn')) StartMenu.hide();
      if (!inMenu && !e.target.closest('#calendar') && !e.target.closest('#clock')) hideCalendar();
      if (!inMenu && !e.target.closest('#volpanel') && !e.target.closest('#trayvol')) hideVolume();
    });

    /* a key counts as a gesture too, for anyone who reaches for the keyboard first */
    document.addEventListener('keydown', function () { SND.gesture(); });
    document.addEventListener('keydown', systemKeys, true);
    document.addEventListener('keyup', systemKeyUp, true);
    document.addEventListener('mousedown', function () { altAlone = false; WM.disarm(); }, true);
    /* The keyboard goes to the window in front, or to the desktop when none is. A program
       with a text box of its own keeps its keys to itself before they reach here, and an
       open menu or Start menu takes them first. A button keeps Enter and Space, which
       press it. */
    document.addEventListener('keydown', function (e) {
      var t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (t && t.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
      if (StartMenu.isOpen || !document.getElementById('ctxmenu').classList.contains('hidden')) return;
      var pw = document.getElementById('power');
      if (pw && !pw.classList.contains('done')) return;     /* the machine is still off */
      var w = WM.focused;
      var done = w ? !!(w.onKey && w.onKey(e)) : deskKey(e);
      if (done) { e.preventDefault(); e.stopPropagation(); }
    });

    /* F1 that no program has taken for its own help opens Citrouille Help */
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'F1') return;
      e.preventDefault();
      if (document.getElementById('desktop')) HELP.open();
    });

    /* Nothing in the machine gives the browser's own menu. A text box gives the edit box
       menu: Undo, Cut, Copy, Paste, Delete and Select All. */
    document.addEventListener('contextmenu', function (e) {
      if (e.target.closest('.br-frame')) return;
      e.preventDefault();
      var t = e.target;
      if (t.closest && t.closest('#screen') &&
          (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && t.type === 'text'))) {
        var p = toScreen(e);
        Menu.show(p.x, p.y, SHELL.editMenu(t));
      }
    });
  });

})();
