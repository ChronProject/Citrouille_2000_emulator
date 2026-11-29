/* Citrouille Tarte 2000 - boot, desktop, taskbar */

(function () {

  var SCREEN_W = 800, SCREEN_H = 600;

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

  function fit() {
    var el = document.getElementById('screen');
    var raw = Math.min(window.innerWidth / SCREEN_W, window.innerHeight / SCREEN_H);

    if (pref('stretch', '0') === '1') {
      el.style.zoom = '';
      el.style.transform = (raw === 1) ? 'none' : 'scale(' + raw + ')';
      setPointerScale(raw);
      return;
    }

    /* Whole-pixel mode.
       Two things have to be right, and transform gets both wrong.
       1. transform hands the compositor a texture to stretch, and a real GPU filters it
          instead of point-sampling, which softens every sprite edge. zoom re-lays-out at
          the target size so everything rasterizes natively.
       2. what has to land on whole pixels is DEVICE pixels, not CSS pixels. On a display
          running at 125% or 150%, devicePixelRatio is not 1, so an integer CSS scale is
          still a fractional device scale. Pick the integer device scale first, then work
          back to the CSS zoom that produces it. */
    var dpr = window.devicePixelRatio || 1;
    var device = Math.max(1, Math.floor(raw * dpr + 0.001));
    el.style.transform = 'none';
    el.style.zoom = device / dpr;
    setPointerScale(device / dpr);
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
      SND.playOrArm('startup');
      if (opts.open) {
        opts.open.split(',').forEach(function (id, i) {
          id = id.trim();
          setTimeout(function () {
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
    var deskH = document.getElementById('desktop').offsetHeight || 572;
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
    var deskH = document.getElementById('desktop').offsetHeight || 572;
    var col = Math.max(0, Math.round((x - GRID_X) / CELL_W));
    var row = Math.max(0, Math.round((y - GRID_Y) / CELL_H));
    row = Math.min(row, Math.max(0, Math.floor((deskH - GRID_Y) / CELL_H) - 1));
    return { x: GRID_X + col * CELL_W, y: GRID_Y + row * CELL_H };
  }

  /* The desktop is the contents of C:\Citrouille\Desktop, so anything moved in there
     from Explorer shows up here and vice versa. */
  var deskDrops = [];

  function buildIcons() {
    var host = document.getElementById('icons');
    host.innerHTML = '';
    deskDrops.forEach(function (f) { f(); });
    deskDrops = [];
    var deskFolder = FS.resolve(FS.DESKTOP);
    if (!deskFolder) return;

    FS.sortChildren(deskFolder.children).forEach(function (node) {
      var path = FS.DESKTOP + '\\' + node.name;
      if (!deskPos[node.name]) deskPos[node.name] = nextFreeSlot();
      var pos = deskPos[node.name];

      var d = document.createElement('div');
      d.className = 'dicon';
      d.style.left = pos.x + 'px';
      d.style.top = pos.y + 'px';

      var art = document.createElement('div');
      art.className = 'art';
      var im = document.createElement('img');
      im.src = FS.largeIconFor(node);
      im.alt = '';
      art.appendChild(im);

      var cap = document.createElement('span');
      cap.className = 'cap';
      cap.textContent = node.name;

      d.appendChild(art);
      d.appendChild(cap);
      /* the same pop-up description Explorer gives the file */
      d._tip = function () { return APPS.infoTip(node); };

      function open() { APPS.openNode(node, path); }

      /* the drag chip is 16px, so hand it the list-size artwork rather than letting
         the 32px desktop icon be resampled down to half size */
      var small = FS.iconFor(node);

      d.addEventListener('mousedown', function (e) {
        e.stopPropagation();
        select(d);
        DRAG.begin(e, {
          name: node.name, node: node, path: path,
          icon: small, from: FS.DESKTOP
        });
      });
      d.addEventListener('dblclick', open);
      if (node.type === 'folder') {
        deskDrops.push(DRAG.target(
          d,
          function (item) { return item.path !== path; },
          function (item) { if (FS.move(item.path, path)) shellRefresh(); }
        ));
      }
      /* dropping a file on the bin deletes it, which is the whole point of the thing
         sitting on the desktop */
      if (node.app === 'recycle-bin') {
        deskDrops.push(DRAG.target(
          d,
          function (item) { return item.node.app !== 'recycle-bin'; },
          function (item) {
            if (FS.recycleAt(item.path)) { delete deskPos[item.node.name]; shellRefresh(); }
          }
        ));
      }


      d.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        e.stopPropagation();
        select(d);
        var p = toScreen(e);
        var items = [{ label: 'Open', action: open }, '-'];

        var makeShortcut = { label: 'Create Shortcut', action: function () {
          FS.createShortcut(path, FS.DESKTOP);
          shellRefresh();
        } };
        if (node.app === 'recycle-bin') {
          items.push({ label: 'Empty Recycle Bin',
                       disabled: FS.recycleCount() === 0,
                       action: function () { FS.emptyRecycle(); shellRefresh(); } });
          items.push('-');
          items.push(makeShortcut);
        } else {
          items.push({ label: 'Cut',  action: function () { FS.setClip(path, 'cut'); } });
          items.push({ label: 'Copy', action: function () { FS.setClip(path, 'copy'); } });
          items.push('-');
          items.push(makeShortcut);
          items.push({ label: 'Delete', action: function () {
            FS.recycleAt(path); delete deskPos[node.name]; shellRefresh(); } });
          items.push({ label: 'Rename', action: function () { beginDeskRename(d, node, path); } });
        }

        items.push('-');
        items.push({ label: 'Properties', action: function () {
          APPS.dialog(node.name + ' Properties',
            node.app === 'recycle-bin'
              ? 'Location: ' + FS.RECYCLED + '\nContains: ' + FS.recycleCount() + ' item(s)'
              : 'Type: ' + FS.typeOf(node) + '\nLocation: ' + FS.DESKTOP,
            { icon: node.icon }); } });

        Menu.show(p.x, p.y, items);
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
          deskPos[item.node.name] = pos;
          buildIcons();
          return;
        }
        if (FS.move(item.path, FS.DESKTOP)) {
          /* move() renames to keep the name unique in the folder, so take the name
             back off the node rather than trusting the one we picked it up under */
          deskPos[item.node.name] = pos;
          shellRefresh();
        }
      }
    );
  }

  /* Inline renaming on the desktop, the same behaviour as in Explorer: the caption
     becomes a field, Enter commits, Escape or clicking away cancels. */
  function beginDeskRename(iconEl, node, path) {
    var cap = iconEl.querySelector('.cap');
    if (!cap || iconEl.querySelector('input')) return;
    var input = document.createElement('input');
    input.className = 'cap-edit';
    input.value = node.name;
    cap.style.display = 'none';
    iconEl.appendChild(input);
    input.focus();
    var dot = node.type === 'file' ? node.name.lastIndexOf('.') : -1;
    input.setSelectionRange(0, dot > 0 ? dot : node.name.length);

    var done = false;
    function finish(commit) {
      if (done) return;
      done = true;
      var name = input.value;
      input.remove();
      cap.style.display = '';
      if (commit && name !== node.name) {
        if (FS.rename(path, name)) {
          /* the icon keeps its spot under the new name */
          deskPos[name] = deskPos[node.name];
          delete deskPos[node.name];
        } else {
          APPS.dialog('Rename', 'Cannot rename "' + node.name + '": a file with that name ' +
                      'already exists, or the name contains a character that is not allowed.');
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
    input.oncontextmenu = function (ev) { ev.stopPropagation(); };
  }

  /* renames whichever desktop icon is showing a given name, once it has been drawn */
  function renameDeskByName(name) {
    var icons = document.querySelectorAll('#icons .dicon');
    for (var i = 0; i < icons.length; i++) {
      if (icons[i].querySelector('.cap').textContent !== name) continue;
      select(icons[i]);
      var node = FS.resolve(FS.DESKTOP + '\u005C' + name);
      if (node) beginDeskRename(icons[i], node, FS.DESKTOP + '\u005C' + name);
      return;
    }
  }

  function select(d) {
    document.querySelectorAll('.dicon.sel').forEach(function (x) { x.classList.remove('sel'); });
    if (d) d.classList.add('sel');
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
      Menu.show(p.x, p.y, [
        { label: 'Arrange Icons', items: [
          { label: 'by Name', action: function () { arrangeDesktop('name'); } },
          { label: 'by Type', action: function () { arrangeDesktop('type'); } },
          { label: 'by Size', action: function () { arrangeDesktop('size'); } }
        ] },
        { label: 'Line Up Icons', action: lineUpDesktop },
        '-',
        { label: 'Refresh', action: function () { shellRefresh(); } },
        '-',
        { label: 'Paste',
          disabled: !FS.canPaste(FS.DESKTOP),
          action: function () { if (FS.paste(FS.DESKTOP)) shellRefresh(); } },
        { label: 'Paste Shortcut', disabled: !FS.clipboard(), action: function () {
          FS.clipboard().paths.forEach(function (p) { FS.createShortcut(p, FS.DESKTOP); });
          shellRefresh();
        } },
        { label: FS.undoLabel(), disabled: !FS.canUndo(),
          action: function () { if (FS.undo()) shellRefresh(); } },
        '-',
        { label: 'New', items: [
          { label: 'Folder', icon: ICON16 + 'folder16.png', action: function () {
            var name = FS.createIn(FS.DESKTOP, 'folder');
            shellRefresh();
            if (name) renameDeskByName(name);
          } },
          { label: 'Text Document', icon: ICON16 + 'file-text16.png', action: function () {
            var name = FS.createIn(FS.DESKTOP, 'txt');
            shellRefresh();
            if (name) renameDeskByName(name);
          } }
        ] },
        '-',
        { label: (pref('stretch', '0') === '1' ? 'Scale: stretch to fit' : 'Scale: whole pixels'),
          action: function () {
            setPref('stretch', pref('stretch', '0') === '1' ? '0' : '1');
            fit();
          } },
        { label: 'Properties', action: function () {
          APPS.dialog('Display Properties', 'Citrouille Tarte 2000\n800 x 600, True Colour'); } }
      ]);
    });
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
    var s = sr.width / SCREEN_W;
    return { x: Math.round((e.clientX - sr.left) / s), y: Math.round((e.clientY - sr.top) / s) };
  }

  /* ---------- taskbar ---------- */

  /* Quick launch is built from the registry too, and the separator after it only exists
     if there is anything to separate. The window-button strip flexes around whatever
     ends up here. */
  /* ---------- quick launch ---------- */

  /* The strip is the contents of C:\Citrouille\Quick Launch, so pinning and unpinning
     are ordinary file operations, exactly as they are for the desktop and Start menu. */
  function buildQuickLaunch() {
    var host = document.getElementById('tbleft');
    host.querySelectorAll('.qlbtn,.tbsep.ql').forEach(function (e) { e.remove(); });
    var folder = FS.resolve(FS.QUICKLAUNCH);
    var items = folder ? FS.sortChildren(folder.children) : [];
    items.forEach(function (node) {
      var b = document.createElement('button');
      b.className = 'qlbtn';
      b.setAttribute('data-tip', node.name);
      b.dataset.app = node.app || '';
      b.style.backgroundImage = 'url(' + (node.icon || FS.iconFor(node)) + ')';
      b.style.width = '20px';
      host.appendChild(b);
    });
    if (items.length) {
      var sep = document.createElement('span');
      sep.className = 'tbsep ql';
      host.appendChild(sep);
    }
  }

  function pinnedIndex(appId) {
    var folder = FS.resolve(FS.QUICKLAUNCH);
    if (!folder || !appId) return -1;
    for (var i = 0; i < folder.children.length; i++) {
      if (folder.children[i].app === appId) return i;
    }
    return -1;
  }

  function isPinned(appId) { return pinnedIndex(appId) >= 0; }

  function pinToTaskbar(appId) {
    var app = APPS.registry[appId];
    if (!app || isPinned(appId)) return false;
    var label = app.label.replace('\n', ' ');
    FS.add(FS.QUICKLAUNCH,
           FS.shortcut(label, appId, app.icon16 || app.icon, app.icon, app.icon24));
    buildQuickLaunch();
    wireQuickLaunch();
    return true;
  }

  function unpinFromTaskbar(appId) {
    var i = pinnedIndex(appId);
    if (i < 0) return false;
    var folder = FS.resolve(FS.QUICKLAUNCH);
    FS.removeAt(FS.QUICKLAUNCH + '\u005C' + folder.children[i].name);
    buildQuickLaunch();
    wireQuickLaunch();
    return true;
  }

  /* the strip is rebuilt whenever it changes, so its buttons are wired each time */
  function wireQuickLaunch() {
    document.querySelectorAll('.qlbtn').forEach(function (b) {
      var id = b.dataset.app;
      b.onclick = function () { if (id) APPS.run(id); };
      b.oncontextmenu = function (e) {
        e.preventDefault();
        e.stopPropagation();
        var p = toScreen(e);
        Menu.show(p.x, p.y, [
          { label: 'Open', action: function () { if (id) APPS.run(id); } },
          '-',
          { label: 'Unpin from taskbar', action: function () { unpinFromTaskbar(id); } }
        ]);
      };
    });
  }


  function wireTaskbar() {
    wireQuickLaunch();

    document.getElementById('traykn').onclick = function () {
      APPS.dialog('Keyboard', 'Input locale: KN', { icon: 'assets/icons/keyboard16.png' });
    };
    document.getElementById('trayvol').onclick = function (e) {
      e.stopPropagation();
      toggleVolume();
    };
    paintTray();

    document.getElementById('clock').onclick = function (e) {
      e.stopPropagation();
      toggleCalendar();
    };

    /* Right-clicking the bar itself. A click on a task button is handled by the button,
       so this only fires on the empty stretch and the tray. */
    document.getElementById('taskbar').addEventListener('contextmenu', function (e) {
      if (e.target.closest('.taskbtn') || e.target.closest('.qlbtn')) return;
      if (e.target.closest('#startbtn')) return;
      e.preventDefault();
      e.stopPropagation();
      var open = WM.list.filter(function (w) { return !w.minimized; });
      var p = toScreen(e);
      Menu.show(p.x, p.y, [
        { label: 'Cascade Windows', disabled: !open.length, action: cascadeWindows },
        { label: 'Tile Windows Horizontally', disabled: !open.length, action: tileWindows },
        '-',
        { label: 'Minimize All Windows',
          disabled: !open.length,
          action: function () { open.forEach(function (w) { WM.minimize(w); }); } },
        '-',
        { label: 'Properties', action: function () {
          APPS.dialog('Taskbar Properties',
                      'Right-click a task button to pin its program to the taskbar.'); } }
      ]);
    });

    tickClock();
    setInterval(tickClock, 1000);
  }

  /* The window menu on a task button, plus the pin. Pinning acts on the application the
     window belongs to, never on the document it happens to have open, so pinning a
     Notepad window that is showing readme.txt pins Notepad. */
  function taskButtonMenu(win, x, y) {
    var id = win.app;
    var app = id ? APPS.registry[id] : null;
    var items = [
      { label: 'Restore', disabled: !win.minimized && !win.maximized,
        action: function () { WM.restore(win); WM.focus(win); } },
      { label: 'Minimize', disabled: win.minimized,
        action: function () { WM.minimize(win); } },
      { label: 'Maximize', disabled: !win.resizable || win.maximized,
        action: function () { WM.restore(win); WM.focus(win); WM.toggleMax(win); } }
    ];
    if (app) {
      items.push('-');
      items.push({
        label: 'Pin to taskbar',
        disabled: isPinned(id),
        action: function () { pinToTaskbar(id); }
      });
    }
    items.push('-');
    items.push({ label: 'Close', action: function () { WM.close(win); } });
    Menu.show(x, y, items);
  }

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
    var h = Math.floor(572 / open.length);
    open.forEach(function (w, i) {
      WM.restore(w);
      WM.place(w, 0, i * h, 800, h);
    });
  }


  function tickClock() {
    var el = document.getElementById('clock');
    el.textContent = RUNDEAN.clock(new Date());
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
     The machine's date is fixed at RUNDEAN.TODAY; only the time of day runs live. */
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
    var title = document.createElement('span'); title.className = 'cal-title';
    title.textContent = RUNDEAN.monthName(m) + ' ' + y;
    var next = document.createElement('button'); next.className = 'cal-next';
    prev.onclick = function (e) { e.stopPropagation(); calStep(-1); };
    next.onclick = function (e) { e.stopPropagation(); calStep(1); };
    head.appendChild(prev); head.appendChild(title); head.appendChild(next);
    host.appendChild(head);

    var body = document.createElement('div');
    body.className = 'cal-body';

    var names = document.createElement('div');
    names.className = 'cal-row cal-names';
    RUNDEAN.WEEKDAYS.forEach(function (w) {
      var c = document.createElement('div');
      c.className = 'cal-cell';
      c.textContent = w.ab;
      c.setAttribute('data-tip', w.name);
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
        cell.textContent = it.d;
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
    foot.textContent = 'Today: ' + RUNDEAN.format(RUNDEAN.TODAY.year, RUNDEAN.TODAY.month, RUNDEAN.TODAY.day);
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
  function menuFromFolder(path, groupIcon) {
    var f = FS.resolve(path);
    if (!f || f.type !== 'folder') return [{ label: '(Empty)', disabled: true }];
    var kids = FS.sortChildren(f.children);
    if (!kids.length) return [{ label: '(Empty)', disabled: true }];
    return kids.map(function (node) {
      var p = path + '\\' + node.name;
      if (node.type === 'folder') {
        return {
          label: node.name,
          icon: groupIcon || ICON16 + 'sm-programs16.png',
          items: menuFromFolder(p, groupIcon)
        };
      }
      return {
        label: node.name,
        icon: node.icon || FS.iconFor(node),
        tip: APPS.infoTip(node),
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
      label: 'My Documents',
      icon: ICON16 + 'sm-documents16.png',
      action: function () { APPS.explorer(path); }
    }];
    if (!f) return items;
    var files = FS.sortChildren(f.children).filter(function (c) { return c.type === 'file'; });
    if (files.length) {
      items.push('-');
      files.forEach(function (node) {
        items.push({
          label: node.name,
          icon: FS.iconFor(node),
          tip: APPS.infoTip(node),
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
    var pinned = (sm ? FS.sortChildren(sm.children) : [])
      .filter(function (node) { return node.type === 'file'; })
      .map(function (node) {
        var path = FS.STARTMENU + '\\' + node.name;
        return {
          label: node.name,
          icon: FS.menuIconFor(node),
          tip: APPS.infoTip(node),
          action: function () { openNode(node, path); },
          onRemove: function () { FS.removeAt(path); rebuildStartMenu(); }
        };
      });

    var fixed = [
      { label: 'Programs',  icon: I + 'sm-programs.png',
        items: menuFromFolder(FS.STARTMENU + '\\Programs') },
      { label: 'Favorites', icon: I + 'sm-favorites.png',
        items: menuFromFolder(FS.STARTMENU + '\\Favorites') },
      { label: 'Documents', icon: I + 'sm-documents.png', items: documentItems() },
      { label: 'Settings',  icon: I + 'sm-settings.png', items: [
        { label: 'Control Panel', icon: I + 'sm-settings16.png', action: function () {
          APPS.dialog('Control Panel', 'The Control Panel is not installed.',
                      { icon: I + 'sm-settings.png' }); } },
        { label: 'Folder Options...', disabled: true },
        { label: 'Taskbar && Start Menu...', disabled: true }
      ] },
      { label: 'Find', icon: I + 'sm-find.png', items: [
        { label: 'Files or Folders...', icon: I + 'sm-find16.png', action: function () {
          APPS.dialog('Find', 'Search is not installed.', { icon: I + 'sm-find.png' }); } },
        { label: 'Computer...', disabled: true }
      ] },
      { label: 'Help', icon: I + 'sm-help.png', action: function () {
        APPS.dialog('Citrouille Help', 'Help is not installed.', { icon: I + 'sm-help.png' }); } },
      { label: 'Run...', icon: I + 'sm-run.png', action: runDialog },
      '-',
      { label: 'Log Off Citrouille...', icon: I + 'sm-logoff.png', action: function () {
        SND.play('shutdown');
        APPS.dialog('Log Off', 'There is only one user on this machine.',
                    { icon: I + 'sm-logoff.png' }); } },
      { label: 'Shut Down...', icon: I + 'sm-shutdown.png', action: shutdown }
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
      id: id, title: 'Run', icon: 'assets/ui/pumpkin16.png',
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
        ok.textContent = 'OK';
        ok.onclick = function () {
          var v = inp.value.trim().toLowerCase().replace(/\.exe$/, '');
          WM.close(WM.find(id));
          if (APPS.registry[v]) APPS.run(v);
          else if (v === 'explorer') APPS.run('my-computer');
          else APPS.dialog('Run', 'Cannot find "' + v + '".');
        };
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok.click(); });
        row.appendChild(inp); row.appendChild(ok);
        d.appendChild(row);
        body.appendChild(d);
        setTimeout(function () { inp.focus(); }, 30);
      }
    });
  }

  function shutdown() {
    SND.play('shutdown');
    var ov = document.createElement('div');
    ov.style.cssText = 'position:absolute;inset:0;z-index:9500;background:#000;color:#F07000;' +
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
    EXPLORERS.onChange(function () {
      FS.updateRecycleIcons(APPS.registry);
      buildIcons();
      rebuildStartMenu();
    });
    buildIcons();
    wireDesktop();
    wireDesktopDrop();
    FS.onRecycle = function () { SND.play('recycle'); };
    WM.taskMenu = taskButtonMenu;
    buildQuickLaunch();
    wireTaskbar();
    wireStartDrop();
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

    document.addEventListener('contextmenu', function (e) {
      if (!e.target.closest('.br-frame')) e.preventDefault();
    });
  });

})();
