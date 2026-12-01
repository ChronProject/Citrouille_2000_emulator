/* Citrouille Tarte 2000 - applications
   Only File Explorer and My Computer remain. */

/* Every open Explorer window, so a file move can be reflected everywhere at once.
   The shell (desktop icons, Start menu) hangs off the same notification. */
var EXPLORERS = (function () {
  var wins = {}, hooks = [];
  return {
    add: function (id, refresh) { wins[id] = refresh; },
    remove: function (id) { delete wins[id]; },
    onChange: function (fn) { hooks.push(fn); },
    refreshAll: function () {
      Object.keys(wins).forEach(function (k) { wins[k](); });
      hooks.forEach(function (f) { f(); });
    }
  };
})();

var APPS = (function () {

  var ICON = 'assets/icons/';

  /* the down arrow on a drop-down list's button, 7 by 4 pixels, drawn as rectangles so it
     stays hard-edged at every whole-pixel scale */
  var DROP_ARROW = 'url("data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="7" height="4" shape-rendering="crispEdges">' +
    '<path d="M0 0h7v1H0zM1 1h5v1H1zM2 2h3v1H2zM3 3h1v1H3z"/></svg>') + '")';

  /* Help Topics opens Citrouille Help at the program's own page, or at the start when
     it is called with no page (a menu passes nothing, or an event, which is ignored) */
  function helpTopics(topic) {
    HELP.open(typeof topic === 'string' ? topic : null);
  }

  /* There is no printer on the machine, so Page Setup and Print say what the real system
     says when none is installed. */
  function noPrinter(app, what) {
    if (window.CPANEL && CPANEL.printTo && CPANEL.printTo(app, what)) return;
    dialog.warning(app, 'Before you can set up a page or print a document, you need to install ' +
                'a printer.');
  }

  /* address bar patterns: a trailing separator, the My Computer name, a bare drive */
  var TRAILING   = new RegExp('[\\\\/]+$');
  var MYCOMPUTER = /^my computer$/i;
  var DRIVE      = /^[a-z]:$/i;


  /* ================= opening things ================= */

  /* Opens what a double click opens. A shortcut opens what it points at, or says it is
     broken when that has been moved or deleted. A program's shortcut or executable starts
     the program empty, and a document opens in the program its type belongs to. A folder
     opens in a new Explorer window unless inFolder is given, which is how an Explorer
     window browses into it in place. */
  function openNode(node, path, inFolder) {
    /* the items of Control Panel's own folders, such as a printer, open themselves */
    if (node.onOpen) return node.onOpen(node, path);
    if (node.inner && inFolder) { inFolder(path); return null; }
    if (node.target) {
      var t = FS.resolve(node.target);
      if (!t) {
        dialog.error('Problem with Shortcut',
               'The item "' + node.target.split('\\').pop() + '" that this shortcut refers ' +
               'to has been changed or moved, so this shortcut will no longer work properly.');
        return null;
      }
      return openNode(t, node.target, inFolder);
    }
    if (node.type === 'folder') {
      var empty = FS.notReady(path);
      if (empty) {
        SHELL.notReady(empty, function () { openNode(node, path, inFolder); });
        return null;
      }
      if (inFolder) { inFolder(path); return null; }
      return explorer(path);
    }
    /* a .cpl file opens the Control Panel applet it stands for, the way the applet's own icon in
       the Control Panel folder does */
    if (node.opens && registry[node.opens]) return run(node.opens, null, null, { direct: true });
    /* a program's file renamed to, say, notes.txt is opened as what its name says */
    var program = node.app && !(node.kind === 'exe' && FS.extOf(node.name) !== 'exe');
    if (program) {
      /* A program's own file runs wherever it is. A shortcut to a program needs the
         file where the program was installed, the same as a shortcut to anything else. */
      if (node.kind === 'lnk' && !installed(node.app)) {
        dialog.error('Problem with Shortcut',
               'The item "' + registry[node.app].exe + '" that this shortcut refers ' +
               'to has been changed or moved, so this shortcut will no longer work properly.');
        return null;
      }
      return run(node.app, null, null, { direct: node.kind !== 'lnk' });
    }
    var opener = FS.openerFor(node);
    if (opener) return run(opener, node, path);
    dialog.error('Citrouille', 'No program is associated with "' + node.name + '".');
    return null;
  }

  /* The pop-up description a file gives when the pointer rests on it, worded the way the
     shell words them: a program's shortcut gives the program's description, or the folder
     the program is in when it has none; a shortcut to anything else gives where that is,
     a program file its description and maker, and any other file its type and size.
     A folder has only the comment Customize This Folder gave it, if any. */
  function infoTip(node) {
    if (!node) return '';
    if (node.tip) return node.tip;
    if (node.type === 'folder') return node.comment || '';
    var app = node.app && registry[node.app];
    if (app && node.kind === 'exe') {
      return 'Description: ' + app.label + '\nCompany: Citrouille Corporation' +
             '\nSize: ' + (node.size || 0) + ' KB';
    }
    /* a shortcut with no description of its own gives the folder its program is in */
    if (app) {
      if (app.comment) return app.comment;
      return app.exe ? 'Location: ' + (app.system ? 'Citrouille' : app.label.replace('\n', ' ')) : '';
    }
    if (node.target) {
      var dir = FS.parentPath(node.target), at = dir && FS.resolve(dir);
      return 'Location: ' + (!dir ? 'My Computer' : at ? at.name : dir.split('\\').pop());
    }
    return 'Type: ' + FS.typeOf(node) + '\nSize: ' + (node.size || 0) + ' KB';
  }

  /* what My Computer's Details and a drive's Properties call each drive */
  function driveType(key) {
    if (key === 'A:') return '3½-Inch Floppy Disk';
    if (key === 'D:') return 'Compact Disc';
    return 'Local Disk';
  }

  /* ================= Explorer ================= */

  /* Explore: the same window with the Folders bar open, always a new one */
  var exploreCount = 0;
  function explore(path) {
    exploreCount++;
    return explorer(path || '', 'explore:' + exploreCount, null, null, null, { tree: true });
  }

  function explorer(path, id, title, icon, appId, opts) {
    var wid = id || ('explorer:' + path);
    var w = WM.find(wid);
    if (w) { WM.restore(w); WM.focus(w); return w; }

    /* view is large, small, list or details; sort and desc are Arrange Icons and the
       Details headings; back and fwd are the places Back and Forward go to; tree is the
       Folders bar and open the branches of it that are expanded */
    var fo = window.SHELL ? SHELL.folderOpts : {};
    var state = { path: FS.canon(path || ''), view: (opts && opts.view) || fo.view || 'small', sel: {}, anchor: -1,
                  sort: 'name', desc: false, back: [], fwd: [],
                  tree: !!(opts && opts.tree), open: {} };
    var cleanups = [];      /* drop targets for the rows on show, replaced every render */
    var winDrops = [];      /* drop targets that last as long as the window */


    return WM.open({
      id: wid,
      app: appId || 'file-explorer',
      title: title || 'My Computer',
      icon: icon || (ICON + 'my-computer.png'),
      width: state.tree ? 600 : 480, height: state.tree ? 380 : 340,
      minWidth: 260, minHeight: 180,
      onClose: function () {
        cleanups.concat(winDrops).forEach(function (f) { f(); });
        EXPLORERS.remove(wid);
      },
      /* Each menu is built when it drops, so what is greyed always reflects the
         selection and the clipboard at that moment. */
      menu: [
        { label: '&File', items: function () { return state.fileItems(); } },
        { label: '&Edit', items: function () { return state.editItems(); } },
        { label: '&View', items: function () { return state.viewItems(); } },
        { label: '&Tools', items: function () { return [
          { label: '&Map Network Drive...', disabled: true },
          { label: '&Disconnect Network Drive...', disabled: true },
          { label: '&Synchronise...', disabled: true },
          '-',
          { label: 'Folder &Options...', action: function () { SHELL.folderOptions({ view: function () { return state.view; } }); } }
        ]; } },
        { label: '&Help', items: function () { return state.helpItems(); } }
      ],
      build: function (body, win) {
        injectExplorerCss();
        var el = document.createElement('div');
        el.className = 'ex-wrap';
        /* The Standard Buttons of the period: flat until pointed at, a small greyscale
           icon each, a text label on Back only, and a drop-down list of places on Back and
           Forward. */
        el.innerHTML =
          '<div class="ex-bar">' +
          '<div class="tb-split ex-back" data-tip="Back"><button class="tb-btn tb-main">' +
          '<img alt=""><span>Back</span></button><button class="tb-btn tb-drop"><img alt=""></button></div>' +
          '<div class="tb-split ex-fwd" data-tip="Forward"><button class="tb-btn tb-main"><img alt="">' +
          '</button><button class="tb-btn tb-drop"><img alt=""></button></div>' +
          '<button class="tb-btn tb-solo ex-up" data-tip="Up"><img alt=""></button>' +
          '<span class="tb-sep"></span>' +
          '<input class="ex-path" spellcheck="false"></div>' +
          '<div class="ex-main"><div class="tr-pane"><div class="tr-head"><span>Folders</span>' +
          '<button class="tr-close" data-tip="Close"></button></div><div class="tr-list"></div></div>' +
          '<div class="tr-split"></div><div class="ex-list"></div></div>' +
          '<div class="statusbar"><span class="grow ex-count"></span><span class="ex-free">Citrouille</span></div>';
        body.appendChild(el);
        var treePane = el.querySelector('.tr-pane'), treeList = el.querySelector('.tr-list');
        var treeSplit = el.querySelector('.tr-split');
        el.querySelector('.tr-close').onclick = function () { state.tree = false; render(); };

        /* Find Target and Open Containing Folder pick the item they were after */
        win.selectName = function (name) {
          state.sel = {};
          state.sel[name] = true;
          render();
        };

        var list = el.querySelector('.ex-list');
        var pathEl = el.querySelector('.ex-path');
        var countEl = el.querySelector('.ex-count');

        var upBtn = el.querySelector('.ex-up');
        var backBtn = el.querySelector('.ex-back');
        var fwdBtn = el.querySelector('.ex-fwd');
        upBtn.onclick = function () {
          if (!state.path) return;
          go(FS.parentPath(state.path));
        };

        /* Back or Forward by any number of places, which is what the drop-down lists do */
        function jump(back, steps) {
          var from = back ? state.back : state.fwd, to = back ? state.fwd : state.back;
          var p = state.path;
          for (var k = 0; k < steps && from.length; k++) { to.push(p); p = from.pop(); }
          go(p, true);
        }

        function placeName(p) {
          if (!p) return 'My Computer';
          if (p === FS.RECYCLED) return 'Recycle Bin';
          var n = FS.resolve(p);
          return n ? n.name : p.split('\\').pop();
        }

        /* the places a drop-down offers, nearest first, nine at most */
        function historyMenu(back) {
          var list = back ? state.back : state.fwd, items = [];
          for (var i = list.length - 1, n = 1; i >= 0 && n <= 9; i--, n++) {
            (function (steps, p) {
              items.push({ label: placeName(p).replace(/&/g, '&&'), action: function () { jump(back, steps); } });
            })(n, list[i]);
          }
          return items;
        }

        function wireSplit(host, back) {
          host.querySelector('.tb-main').onclick = function () { jump(back, 1); };
          host.querySelector('.tb-drop').onclick = function (ev) {
            ev.stopPropagation();
            var r = host.getBoundingClientRect();
            var sr = document.getElementById('screen').getBoundingClientRect();
            var k = sr.width / SCREEN.w;
            Menu.show(Math.round((r.left - sr.left) / k), Math.round((r.bottom - sr.top) / k),
                      historyMenu(back));
          };
        }
        wireSplit(backBtn, true);
        wireSplit(fwdBtn, false);

        /* each button swaps to its greyed face when there is nowhere for it to go */
        function setNav(host, on, face) {
          var btns = host.classList.contains('tb-btn') ? [host] : host.querySelectorAll('.tb-btn');
          Array.prototype.forEach.call(btns, function (b) {
            b.disabled = !on;
            var im = b.querySelector('img');
            im.src = 'assets/ui/' + (b.classList.contains('tb-drop') ? 'tb-drop' : face) +
                     (on ? '' : '-dis') + '.png';
          });
        }
        /* dropping on Up moves the file up a level, the same as it does in the real shell */
        winDrops.push(DRAG.target(
          upBtn,
          function () { return !!FS.parentPath(state.path); },
          function (item) {
            if (FS.drop(item.path, FS.parentPath(state.path))) EXPLORERS.refreshAll();
          }
        ));


        /* The address bar is typed into like the real one: Enter goes there, Escape puts
           the current location back. Anything that does not resolve says so and stays. */
        pathEl.onkeydown = function (ev) {
          ev.stopPropagation();
          if (ev.key === 'Escape') { showPath(); pathEl.blur(); return; }
          /* F6 moves on from the address bar to the folder's contents */
          if (ev.key === 'F6') { ev.preventDefault(); pathEl.blur(); return; }
          if (ev.key !== 'Enter') return;
          var want = pathEl.value.trim().replace(TRAILING, '');
          if (!want || MYCOMPUTER.test(want)) { go(''); return; }
          if (FS.locked(want) && want.indexOf('\\') < 0) { go(FS.CONTROL); return; }
          if (DRIVE.test(want)) want = want.toUpperCase();   /* a bare drive means its root */
          if (FS.resolve(want)) { go(want); return; }
          dialog.error('Citrouille',
                 'Citrouille cannot find "' + pathEl.value.trim() + '". Check the spelling ' +
                 'and try again.');
          showPath();
        };
        pathEl.onmousedown = function (ev) { ev.stopPropagation(); };
        pathEl.onblur = function () { showPath(); };

        /* The View menu, rebuilt whenever it drops so the mark sits on the view that is
           actually in force. */
        function viewItems() {
          var icons = state.view === 'large' || state.view === 'small';
          return [
            { label: '&Explorer Bar', items: [
              { label: '&Search', action: function () { SHELL.search(state.path); } },
              { label: '&Folders', checked: state.tree, action: function () {
                state.tree = !state.tree; render(); } }
            ] },
            '-',
            { label: 'Lar&ge Icons', checked: state.view === 'large',
              action: function () { setView('large'); } },
            { label: 'S&mall Icons', checked: state.view === 'small',
              action: function () { setView('small'); } },
            { label: '&List', checked: state.view === 'list',
              action: function () { setView('list'); } },
            { label: '&Details', checked: state.view === 'details',
              action: function () { setView('details'); } },
            '-',
            { label: 'Arrange &Icons', items: arrangeItems() },
            /* The icons flow on a grid, so they are always lined up and this only lays
               them out again. It is greyed in the two list views, as the real one is. */
            { label: 'Line &Up Icons', disabled: !icons, action: function () { render(); } },
            '-',
            { label: '&Refresh', action: function () { render(); } }
          ];
        }

        /* The icons in a folder window flow on the grid, so they are always arranged:
           Auto Arrange is on and stays on, greyed so it reads as a setting in force. */
        function arrangeItems() {
          return [
            { label: 'by &Name', action: function () { setSort('name', false); } },
            { label: 'by &Type', action: function () { setSort('type', false); } },
            { label: 'by Si&ze', action: function () { setSort('size', false); } },
            '-',
            { label: '&Auto Arrange', checked: true, disabled: true }
          ];
        }

        function setView(v) {
          if (state.view === v) return;
          state.view = v;
          render();
        }

        function setSort(key, desc) {
          state.sort = key;
          state.desc = !!desc;
          render();
        }

        function inBin() { return state.path === FS.RECYCLED; }
        function editable() { return !!state.path && !FS.locked(state.path); }

        function newMenu() {
          return { label: 'Ne&w', items: [
            { label: '&Folder', icon: ICON + 'folder16.png',
              action: function () { newItem('folder'); } },
            { label: '&Shortcut', icon: ICON + 'file16.png',
              action: function () { SHELL.newShortcut(state.path); } },
            '-',
            { label: 'Bitmap Image', icon: ICON + 'file-image16.png',
              action: function () { newItem('bmp'); } },
            { label: 'Taperlettre Document', icon: ICON + 'file-doc16.png',
              action: function () { newItem('doc'); } },
            { label: 'Text Document', icon: ICON + 'file-text16.png',
              action: function () { newItem('txt'); } },
            { label: 'Wave Sound', icon: ICON + 'file-sound16.png',
              action: function () { newItem('wav'); } }
          ] };
        }

        function undoItem() {
          return { label: FS.undoLabel(), key: 'Ctrl+Z', disabled: !FS.canUndo(),
                   action: function () { if (FS.undo()) EXPLORERS.refreshAll(); } };
        }

        function fileItems() {
          var picked = selected();
          var one = picked.length === 1;
          var out = [];
          if (inBin()) {
            /* a deleted file cannot be opened or renamed, only put back or got rid of */
            out.push({ label: 'R&estore', disabled: !picked.length, action: restoreSelection });
            out.push('-');
            out.push({ label: 'Empty Recycle &Bin', disabled: FS.recycleCount() === 0,
                       action: emptyBin });
            out.push('-');
            out.push({ label: '&Delete', disabled: !picked.length, action: deleteSelection });
          } else {
            if (editable()) { out.push(newMenu()); out.push('-'); }
            out.push({ label: '&Open', disabled: !one,
                       action: function () { openItem(picked[0]); } });
            out.push('-');
            out.push({ label: 'Create &Shortcut', disabled: !one,
                       action: function () { shortcutOf(picked[0]); } });
            if (editable()) {
              out.push({ label: '&Delete', disabled: !picked.length, action: deleteSelection });
              out.push({ label: 'Rena&me', disabled: !one, action: renameSelection });
            }
          }
          out.push('-');
          out.push({ label: 'P&roperties', action: propertiesOf });
          out.push('-');
          out.push({ label: '&Close', action: function () { WM.close(WM.find(wid)); } });
          return out;
        }

        function editItems() {
          var picked = selected().length;
          return [
            undoItem(),
            '-',
            { label: 'Cu&t', key: 'Ctrl+X', disabled: !picked || !editable(),
              action: function () { FS.setClip(selectedPaths(), 'cut'); } },
            { label: '&Copy', key: 'Ctrl+C', disabled: !picked || !editable(),
              action: function () { FS.setClip(selectedPaths(), 'copy'); } },
            { label: '&Paste', key: 'Ctrl+V', disabled: !FS.canPaste(state.path),
              action: function () { if (FS.paste(state.path)) EXPLORERS.refreshAll(); } },
            '-',
            { label: 'Select &All', key: 'Ctrl+A', disabled: !shown.length, action: selectAll },
            { label: '&Invert Selection', disabled: !shown.length, action: invertSelection }
          ];
        }

        function helpItems() {
          return [
            { label: '&Help Topics', icon: ICON + 'sm-help16.png', action: function () { helpTopics('browse'); } },
            '-',
            { label: '&About Citrouille Explorer', action: function () {
              dialog.quiet('About Citrouille Explorer',
                     'Citrouille Explorer\nCitrouille Tarte 2000\n\n' +
                     'This product is licensed to:\n    Citrouille'); } }
          ];
        }

        /* the menu bar builds these when a menu drops, so the marks and the greying are
           always current */
        state.viewItems = viewItems;
        state.fileItems = fileItems;
        state.editItems = editItems;
        state.helpItems = helpItems;


        /* ---- selection ---- */

        var shown = [];               /* the items as currently listed, in order */

        function paintSelection() {
          shown.forEach(function (it) {
            if (it.el) it.el.classList.toggle('sel', !!state.sel[it.name]);
          });
        }

        function selected() {
          return shown.filter(function (it) { return state.sel[it.name]; });
        }

        function selectedPaths() {
          return selected().map(function (it) { return it.path; });
        }

        function clearSelection() { state.sel = {}; state.anchor = -1; paintSelection(); }

        function selectAll() {
          state.sel = {};
          shown.forEach(function (it) { state.sel[it.name] = true; });
          paintSelection();
        }

        function invertSelection() {
          var next = {};
          shown.forEach(function (it) { if (!state.sel[it.name]) next[it.name] = true; });
          state.sel = next;
          paintSelection();
        }

        /* A folder, or a shortcut to one, opens in this window. In the bin a file cannot
           be opened, so double clicking it shows its Properties, as in the real bin. */
        /* A folder opens in this window or a new one as Folder Options says; Ctrl swaps
           the two, the way it does in the real Explorer. */
        function openItem(it, ctrl) {
          if (inBin()) { propertiesOf(); return; }
          var t = it.node.target ? FS.resolve(it.node.target) : it.node;
          var newWin = !!SHELL.folderOpts.ownWindow !== !!ctrl;
          if (newWin && t && t.type === 'folder') { openNode(t, it.node.target || it.path); return; }
          openNode(it.node, it.path, go);
        }

        /* ---- the things the menus do ---- */

        function deleteSelection() {
          var paths = selectedPaths();
          if (!paths.length) return;
          function go() {
            FS.batch('Delete', function () {
              paths.forEach(function (p) { FS.recycleAt(p); });
            });
            state.sel = {};
            EXPLORERS.refreshAll();
          }
          /* the bin and a floppy keep nothing back, so deleting there asks first */
          if (FS.inBin(paths[0]) || /^A:/i.test(paths[0])) {
            dialog.quiet('Confirm File Delete', paths.length === 1
              ? 'Are you sure you want to delete \'' + paths[0].split('\\').pop() + '\'?'
              : 'Are you sure you want to delete these ' + paths.length + ' items?',
              { buttons: ['Yes', 'No'], onPick: function (a) { if (a === 'Yes') go(); } });
            return;
          }
          go();
        }

        function restoreSelection() {
          var paths = selectedPaths();
          if (!paths.length) return;
          FS.restore(paths);
          state.sel = {};
          EXPLORERS.refreshAll();
        }

        function emptyBin() {
          FS.emptyRecycle();
          state.sel = {};
          EXPLORERS.refreshAll();
        }

        /* My Computer is not a folder, so a shortcut to a drive has to go somewhere else;
           the real shell offers the desktop, and so does this. */
        function shortcutOf(it) {
          if (!it) return;
          if (!editable()) {
            dialog.warning('Shortcut', 'Citrouille cannot create a shortcut here.' + '\n' +
                   'Do you want the shortcut to be placed on the desktop instead?',
                   { buttons: ['Yes', 'No'], onPick: function (a) {
                     if (a === 'Yes' && FS.createShortcut(it.path, FS.DESKTOP)) EXPLORERS.refreshAll();
                   } });
            return;
          }
          var name = FS.createShortcut(it.path, state.path);
          if (!name) return;
          state.sel = {};
          state.sel[name] = true;
          EXPLORERS.refreshAll();
        }

        /* Paste Shortcut: a shortcut to each thing on the clipboard, here */
        function pasteShortcut() {
          var clip = FS.clipboard();
          if (!clip || !state.path) return;
          clip.paths.forEach(function (p) { FS.createShortcut(p, state.path); });
          EXPLORERS.refreshAll();
        }

        function renameSelection() {
          var one = selected()[0];
          if (one) beginRename(one.el, one);
        }

        /* Shift+Delete: gone for good, after asking, without passing through the bin */
        function deleteForGood() {
          var paths = selectedPaths();
          if (!paths.length) return;
          dialog.quiet('Confirm File Delete', paths.length === 1
            ? 'Are you sure you want to delete \'' + paths[0].split('\\').pop() + '\'?'
            : 'Are you sure you want to delete these ' + paths.length + ' items?',
            { buttons: ['Yes', 'No'], onPick: function (a) {
              if (a !== 'Yes') return;
              paths.forEach(function (p) { FS.removeAt(p); });
              state.sel = {};
              EXPLORERS.refreshAll();
            } });
        }

        /* ---- the keyboard: the keys the real Explorer takes ---- */

        function pickOnly(i, extend) {
          var it = shown[i];
          if (!it) return;
          if (extend && state.anchor >= 0) {
            var a = Math.min(state.anchor, i), b = Math.max(state.anchor, i);
            state.sel = {};
            for (var k = a; k <= b; k++) state.sel[shown[k].name] = true;
          } else { state.sel = {}; state.sel[it.name] = true; state.anchor = i; }
          state.cursor = i;
          paintSelection();
          if (it.el && it.el.scrollIntoView) it.el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
        /* the next item in a direction, found by where the items sit, so the arrows move
           the way they look in every view */
        function neighbour(i, key) {
          if (key === 'Home') return 0;
          if (key === 'End') return shown.length - 1;
          if (i < 0 || !shown[i] || !shown[i].el) return shown.length ? 0 : -1;
          var a = shown[i].el.getBoundingClientRect(), best = i, bestD = Infinity;
          var vertical = key === 'ArrowUp' || key === 'ArrowDown';
          shown.forEach(function (it, j) {
            if (j === i || !it.el) return;
            var b = it.el.getBoundingClientRect();
            var dx = (b.left + b.width / 2) - (a.left + a.width / 2);
            var dy = (b.top + b.height / 2) - (a.top + a.height / 2);
            var ok = key === 'ArrowDown' ? dy > 2 : key === 'ArrowUp' ? dy < -2 : key === 'ArrowRight' ? dx > 2 : dx < -2;
            if (!ok) return;
            var d = vertical ? Math.abs(dy) + Math.abs(dx) * 4 : Math.abs(dx) + Math.abs(dy) * 4;
            if (d < bestD) { bestD = d; best = j; }
          });
          return best;
        }
        function cursor() {
          if (state.cursor != null && shown[state.cursor] && state.sel[shown[state.cursor].name]) return state.cursor;
          var s = selected();
          return s.length ? shown.indexOf(s[s.length - 1]) : -1;
        }
        var typed = '', typedAt = 0;
        win.onKey = function (e) {
          var k = e.key, lk = k.toLowerCase(), picked = selected();
          if (e.ctrlKey && !e.altKey) {
            if (lk === 'c') { if (editable() && picked.length) FS.setClip(selectedPaths(), 'copy'); return true; }
            if (lk === 'x') { if (editable() && picked.length) FS.setClip(selectedPaths(), 'cut'); return true; }
            if (lk === 'v') { if (FS.canPaste(state.path) && FS.paste(state.path)) EXPLORERS.refreshAll(); return true; }
            if (lk === 'z') { if (FS.undo()) EXPLORERS.refreshAll(); return true; }
            if (lk === 'a') { selectAll(); return true; }
            return false;
          }
          if (e.altKey) {
            if (k === 'ArrowLeft') { if (state.back.length) jump(true, 1); return true; }
            if (k === 'ArrowRight') { if (state.fwd.length) jump(false, 1); return true; }
            if (k === 'Enter') { propertiesOf(); return true; }
            return false;
          }
          if (k === 'Delete') {
            if (picked.length && editable()) { if (e.shiftKey && !inBin()) deleteForGood(); else deleteSelection(); }
            return true;
          }
          if (k === 'F2') { if (editable() && !inBin() && picked.length === 1) renameSelection(); return true; }
          if (k === 'F5') { render(); return true; }
          if (k === 'F4' || k === 'F6') { pathEl.focus(); pathEl.select(); return true; }
          /* F3 is Search, looking in the folder on show */
          if (k === 'F3') { SHELL.search(state.path || 'C:'); return true; }
          if (k === 'Backspace') { if (state.path) go(FS.parentPath(state.path)); return true; }
          if (k === 'Enter') { if (picked.length) openItem(picked[0]); return true; }
          if ((k === 'F10' && e.shiftKey) || k === 'ContextMenu') {
            var at = picked[0], sr = document.getElementById('screen').getBoundingClientRect(), sc = sr.width / SCREEN.w;
            var r = (at && at.el ? at.el : list).getBoundingClientRect();
            var x = Math.round((r.left - sr.left) / sc) + 8, y = Math.round((r.top - sr.top) / sc) + 8;
            if (at) Menu.show(x, y, itemMenu(at));
            else list.dispatchEvent(WM.mouseEvent('contextmenu', { bubbles: true, cancelable: true,
                                                                   clientX: r.left + 8 * sc, clientY: r.top + 8 * sc }));
            return true;
          }
          if (/^Arrow/.test(k) || k === 'Home' || k === 'End') {
            var to = neighbour(cursor(), k);
            if (to >= 0) pickOnly(to, e.shiftKey);
            return true;
          }
          /* typing the start of a name picks the first item it fits, as in a real folder */
          if (k.length === 1 && k !== ' ' && !e.metaKey) {
            var now = Date.now();
            typed = now - typedAt < 1000 ? typed + lk : lk;
            typedAt = now;
            var from = typed.length === 1 ? cursor() + 1 : Math.max(0, cursor());
            for (var n = 0; n < shown.length; n++) {
              var j = (from + n) % shown.length;
              if (shown[j].name.toLowerCase().indexOf(typed) === 0) { pickOnly(j); break; }
            }
            return true;
          }
          return false;
        };

        function propertiesOf() {
          var picked = selected();
          if (picked.length > 1) {
            var kb = FS.totalSize(picked.map(function (i) { return i.node; }));
            dialog.quiet(picked.length + ' items Properties',
                   'Type: Multiple' +
                   '\nLocation: ' + (state.path || 'My Computer') +
                   '\nSize: ' + kb + ' KB');
            return;
          }
          var it = picked[0];
          if (it) {
            /* a deleted file gives the folder it was deleted from, a shortcut its target */
            var where = inBin() && it.node.from
              ? '\nOrigin: ' + it.node.from
              : '\nLocation: ' + (FS.parentPath(it.path) || 'My Computer');
            dialog.quiet(it.name + ' Properties',
                   'Type: ' + (state.path ? FS.typeOf(it.node) : driveType(it.path)) + where +
                   (it.node.type === 'file' ? '\nSize: ' + (it.node.size || 0) + ' KB' : '') +
                   (it.node.target ? '\nTarget: ' + it.node.target : ''),
                   { icon: state.path ? FS.iconFor(it.node) : FS.iconForPath(it.path) });
            return;
          }
          if (!state.path) { CPANEL.systemProperties(); return; }
          var here = state.path ? FS.resolve(state.path) : null;
          dialog.quiet((here ? here.name : 'My Computer') + ' Properties',
                 state.path
                   ? 'Type: File Folder' +
                     '\nLocation: ' + (FS.parentPath(state.path) || 'My Computer') +
                     '\nContains: ' + (here && here.children ? here.children.length : 0) + ' item(s)'
                   : 'Citrouille Tarte 2000',
                 { icon: FS.iconForPath(state.path) });
        }

        function newItem(kind) {
          if (!state.path) return;
          var name = FS.createIn(state.path, kind);
          EXPLORERS.refreshAll();
          if (name) renameByName(name);
        }

        function itemMenu(it) {
          var many = selected().length > 1;
          var cut = { label: 'Cu&t', action: function () { FS.setClip(selectedPaths(), 'cut'); } };
          if (inBin()) {
            return [
              { label: 'R&estore', action: restoreSelection }, '-',
              cut, '-',
              { label: '&Delete', action: deleteSelection }, '-',
              { label: 'P&roperties', action: propertiesOf }
            ];
          }
          /* the shell's menu for the item; drives in My Computer cannot be cut, copied,
             deleted or renamed, so those are left off */
          var inFolder = editable();
          return SHELL.itemMenu({
            node: it.node, path: it.path, many: many, paths: selectedPaths(),
            open: function () { openItem(it); },
            cut: inFolder ? function () { FS.setClip(selectedPaths(), 'cut'); } : null,
            copy: inFolder ? function () { FS.setClip(selectedPaths(), 'copy'); } : null,
            paste: inFolder ? function () { if (FS.paste(it.path)) EXPLORERS.refreshAll(); } : null,
            del: inFolder ? deleteSelection : null,
            rename: inFolder ? renameSelection : null,
            shortcut: function () { shortcutOf(it); },
            props: propertiesOf,
            sendTo: inFolder
          });
        }

        function showPath() {
          var n = state.path && FS.resolve(state.path);
          pathEl.value = !state.path ? 'My Computer'
                       : SHELL.folderOpts.fullAddress || !n || /^[A-Za-z]:$/.test(state.path) ? state.path : n.name;
        }

        /* ---- the Folders bar ---- */

        /* The tree runs from the Desktop: My Documents, My Computer with the drives under
           it, and the Recycle Bin, then every folder under each. Only folders are listed.
           The branch leading to the folder on show is opened whenever the window goes
           somewhere new; other branches open and close with their boxes. */
        var DOCS = 'C:\\My Documents';
        function treeKids(n) {
          if (n.key === 'desk') return [
            { key: 'desk|docs', label: 'My Documents', path: DOCS, icon: ICON + 'sm-documents16.png' },
            { key: 'desk|mc', label: 'My Computer', path: '', icon: ICON + 'my-computer16.png' },
            { key: 'desk|bin', label: 'Recycle Bin', path: FS.RECYCLED, leaf: true,
              icon: FS.iconForPath(FS.RECYCLED) }
          ];
          if (n.key === 'desk|mc') return FS.drives().map(function (dv) {
            return { key: 'desk|mc|' + dv.key, label: dv.name, path: dv.key, icon: FS.iconForPath(dv.key) };
          }).concat([{ key: 'desk|mc|cp', label: 'Control Panel', path: FS.CONTROL, leaf: true,
                       icon: FS.iconForPath(FS.CONTROL) }]);
          if (n.leaf || FS.notReady(n.path)) return [];
          var f = FS.resolve(n.path);
          if (!f || f.type !== 'folder') return [];
          return FS.sortChildren(f.children)
            .filter(function (c) { return c.type === 'folder'; })
            .map(function (c) {
              return { key: n.key + '\\' + c.name, label: c.name, path: n.path + '\\' + c.name,
                       folder: true, node: c };
            });
        }

        function chainKeys(p) {
          var keys = ['desk'], k;
          if (!p) return keys.concat(['desk|mc']);
          if (p === FS.RECYCLED) return keys.concat(['desk|bin']);
          if (FS.locked(p)) return keys.concat(['desk|mc', 'desk|mc|cp']);
          if (p === DOCS || p.indexOf(DOCS + '\\') === 0) {
            k = 'desk|docs';
            keys.push(k);
            p.slice(DOCS.length).split('\\').filter(Boolean).forEach(function (s) { k += '\\' + s; keys.push(k); });
            return keys;
          }
          var parts = p.split('\\');
          keys.push('desk|mc');
          k = 'desk|mc|' + parts[0];
          keys.push(k);
          parts.slice(1).forEach(function (s) { k += '\\' + s; keys.push(k); });
          return keys;
        }

        var treeFor = null;
        function renderTree() {
          if (treeFor !== state.path) {
            var ch = chainKeys(state.path);
            ch.slice(0, -1).forEach(function (k) { state.open[k] = true; });
            treeFor = state.path;
          }
          var keep = treeList.scrollTop;
          treeList.innerHTML = '';
          var rows = [];
          (function walk(n, depth, lasts) {
            rows.push({ n: n, depth: depth, lasts: lasts });
            if (!state.open[n.key]) return;
            var kids = treeKids(n);
            kids.forEach(function (c, i) { walk(c, depth + 1, lasts.concat([i === kids.length - 1])); });
          })({ key: 'desk', label: 'Desktop', path: FS.DESKTOP, icon: ICON + 'desktop16.png' }, 0, []);

          var picked = false;
          rows.forEach(function (r) {
            var d = document.createElement('div');
            d.className = 'tr-row';
            var kids = treeKids(r.n).length > 0;
            for (var lv = 1; lv < r.depth; lv++) {
              var c = document.createElement('div');
              c.className = 'tr-cell' + (r.lasts[lv - 1] ? '' : ' v');
              d.appendChild(c);
            }
            if (r.depth > 0) {
              var con = document.createElement('div');
              con.className = 'tr-cell ' + (r.lasts[r.depth - 1] ? 'l' : 't');
              if (kids) {
                var bx = document.createElement('div');
                bx.className = 'tr-box' + (state.open[r.n.key] ? '' : ' plus');
                bx.onmousedown = function (e) {
                  e.stopPropagation();
                  state.open[r.n.key] = !state.open[r.n.key];
                  renderTree();
                };
                con.appendChild(bx);
              }
              d.appendChild(con);
            }
            var here = !picked && r.n.path === state.path && r.n.key !== 'desk';
            if (here) picked = true;
            var im = document.createElement('img');
            im.alt = '';
            im.src = r.n.folder ? ICON + (here ? 'folder-open16.png' : 'folder16.png') : r.n.icon;
            var lab = document.createElement('span');
            LANG.name(lab, r.n.label, r.n.node);
            d.appendChild(im); d.appendChild(lab);
            if (here) d.classList.add('sel');
            d.onmousedown = function () { if (r.n.path !== state.path) go(r.n.path); };
            d.ondblclick = function () {
              if (!kids) return;
              state.open[r.n.key] = !state.open[r.n.key];
              renderTree();
            };
            treeList.appendChild(d);
          });
          treeList.scrollTop = keep;
        }

        /* Going somewhere is remembered for Back, unless it is Back or Forward doing it */
        function go(p, fromHistory) {
          p = FS.canon(p);
          /* a drive with no disc in it says so and stays where it was */
          var empty = FS.notReady(p);
          if (empty) { SHELL.notReady(empty, function () { go(p, fromHistory); }); return; }
          SND.play('navigate');                 /* Start Navigation, the click */
          if (p !== state.path && !fromHistory) {
            state.back.push(state.path);
            state.fwd = [];
          }
          state.path = p;
          state.sel = {};
          state.anchor = -1;
          render();
        }

        function render() {
          cleanups.forEach(function (f) { f(); });
          cleanups = [];
          /* if the folder we were in has been moved or deleted, fall back to the
             nearest one that still exists, the way Explorer does */
          while (state.path && !FS.resolve(state.path)) state.path = FS.parentPath(state.path);
          if (FS.notReady(state.path)) state.path = '';
          list.innerHTML = '';
          /* the pane carries the view, so the layout follows it */
          list.className = 'ex-list ' + state.view;
          /* a folder given a background picture by Customize This Folder shows it */
          var here0 = state.path && FS.resolve(state.path);
          list.style.backgroundImage = here0 && here0.bg ? 'url("' + here0.bg + '")' : '';
          treePane.style.display = treeSplit.style.display = state.tree ? '' : 'none';
          if (state.tree) renderTree();
          setNav(backBtn, state.back.length > 0, 'tb-back');
          setNav(fwdBtn, state.fwd.length > 0, 'tb-fwd');
          setNav(upBtn, !!state.path, 'tb-up');
          var items;
          var big = state.view === 'large';
          /* the window icon follows the location, the way Explorer's does, so the same
             folder always shows the same icon however you got there */
          WM.setIcon(win, FS.iconForPath(state.path));
          if (!state.path) {
            showPath();
            WM.setTitle(win, 'My Computer');
            /* drives stay in drive letter order, as they do in the real My Computer */
            items = FS.drives().map(function (d) {
              return { name: d.name, node: d.node, path: d.key, type: driveType(d.key),
                       icon: FS.iconForPath(d.key, big) };
            });
            items.push({ name: 'Control Panel', node: FS.resolve(FS.CONTROL), path: FS.CONTROL,
                         type: 'System Folder', icon: FS.iconForPath(FS.CONTROL, big) });
          } else {
            var node = FS.resolve(state.path);
            showPath();
            /* the bin is titled by what it is, not by the folder it happens to live in */
            WM.setTitle(win, state.path === FS.RECYCLED ? 'Recycle Bin'
                                                        : SHELL.folderOpts.fullTitle ? state.path
                                                        : (node ? node.name : state.path),
                        state.path !== FS.RECYCLED && LANG.keeps(node));
            if (!node || node.type !== 'folder') { items = []; }
            else items = FS.sortBy(node.children, state.sort, state.desc).map(function (c) {
              return { name: c.name, node: c, path: state.path + '\\' + c.name,
                       type: FS.typeOf(c),
                       icon: big ? FS.largeIconFor(c) : FS.iconFor(c) };
            });
          }

          if (state.view === 'details') list.appendChild(detailsHead());

          /* Selection is a set of names, so it survives a redraw. Plain click picks one,
             ctrl-click adds or removes, shift-click takes the run from the last anchor:
             the same three gestures the real list uses. */
          items.forEach(function (it, index) {
            var d = document.createElement('div');
            d.className = 'ex-item' + (state.sel[it.name] ? ' sel' : '') + (FS.isHidden(it.node) ? ' ghost' : '');
            var im = document.createElement('img'); im.src = it.icon; im.alt = '';
            var sp = document.createElement('span');
            if (state.path) LANG.name(sp, SHELL.shownName(it.node), it.node); else sp.textContent = it.name;
            if (big) {
              var band = document.createElement('div');
              band.className = 'exicon';
              band.appendChild(im);
              d.appendChild(band);
              d.appendChild(sp);
            } else if (state.view === 'details') {
              /* the name column holds the icon and the name, then size and type */
              var nm = document.createElement('div');
              nm.className = 'c-name';
              nm.appendChild(im); nm.appendChild(sp);
              var sz = document.createElement('div');
              sz.className = 'c-size';
              sz.textContent = it.node.type === 'file' && state.path ? (it.node.size || 0) + ' KB' : '';
              var ty = document.createElement('div');
              ty.className = 'c-type';
              ty.textContent = it.type;
              d.appendChild(nm); d.appendChild(sz); d.appendChild(ty);
            } else {
              d.appendChild(im);
              d.appendChild(sp);
            }

            /* The pop-up description, and the whole name first when the list has had to
               cut it short. Drives in My Computer have no description. */
            d._tip = function () {
              var info = state.path && SHELL.folderOpts.tips ? infoTip(it.node) : '';
              var cut = sp.scrollWidth > sp.clientWidth || sp.scrollHeight > sp.clientHeight;
              return cut ? it.name + (info ? '\n' + info : '') : info;
            };

            d.ondblclick = function (e) { if (!SHELL.folderOpts.singleClick) openItem(it, e.ctrlKey); };
            d.addEventListener('click', function (e) {
              if (SHELL.folderOpts.singleClick && !e.shiftKey && !e.ctrlKey && !d.querySelector('input')) openItem(it);
            });

            d.onmousedown = function (e) {
              state.cursor = index;
              var collapse = false;
              if (e.shiftKey && state.anchor >= 0) {
                var a = Math.min(state.anchor, index), b = Math.max(state.anchor, index);
                state.sel = {};
                for (var k = a; k <= b; k++) state.sel[items[k].name] = true;
              } else if (e.ctrlKey) {
                if (state.sel[it.name]) delete state.sel[it.name];
                else state.sel[it.name] = true;
                state.anchor = index;
              } else if (!state.sel[it.name]) {
                state.sel = {};
                state.sel[it.name] = true;
                state.anchor = index;
              } else {
                /* Pressing on something already picked holds the whole set, so a group
                   can be dragged. If nothing is dragged, releasing collapses to this one,
                   which is how the real list behaves. */
                state.anchor = index;
                collapse = true;
              }
              paintSelection();

              if (collapse) {
                document.addEventListener('mouseup', function once() {
                  document.removeEventListener('mouseup', once);
                  if (!collapse) return;
                  state.sel = {};
                  state.sel[it.name] = true;
                  paintSelection();
                });
              }

              /* drives are locations, not files, so they cannot be picked up */
              if (!state.path) return;
              DRAG.begin(e, {
                name: it.name, node: it.node, path: it.path,
                icon: it.icon, from: state.path
              }, { onStart: function () { collapse = false; } });
            };

            d.oncontextmenu = function (e) {
              e.preventDefault();
              e.stopPropagation();
              if (!state.sel[it.name]) {
                state.sel = {};
                state.sel[it.name] = true;
                state.anchor = index;
                paintSelection();
              }
              var p = DRAG.toScreen(e);
              Menu.show(p.x, p.y, itemMenu(it));
            };

            /* a folder in the list takes a drop, moving the file into it */
            if (it.node.type === 'folder') {
              var un = DRAG.target(d,
                function (item) { return !FS.same(item.path, it.path); },
                function (item) {
                  if (FS.drop(item.path, it.path)) EXPLORERS.refreshAll();
                });
              cleanups.push(un);
            }
            list.appendChild(d);
            it.el = d;
          });
          shown = items;

          /* Explorer shows the count and, inside a folder, the bytes those files take */
          var kb = FS.totalSize(items.map(function (i) { return i.node; }));
          countEl.textContent = items.length + ' object(s)' + (kb ? '   ' + kb + ' KB' : '');
        }

        /* The Details headings. Pressing one sorts by that column and pressing the same
           one again turns the order round, as the real headings do. My Computer keeps its
           drives in letter order, so there the headings do nothing. */
        function detailsHead() {
          var h = document.createElement('div');
          h.className = 'ex-head';
          [['name', 'Name', 'h-name'], ['size', 'Size', 'h-size'], ['type', 'Type', 'h-type']]
            .forEach(function (c) {
              var b = document.createElement('div');
              b.className = c[2];
              b.textContent = c[1];
              b.onclick = function () {
                if (!state.path) return;
                setSort(c[0], state.sort === c[0] ? !state.desc : false);
              };
              h.appendChild(b);
            });
          return h;
        }

        /* A press on the empty part of the pane drops the selection, and dragging from
           there draws the dotted selection rectangle: whatever icon or name it touches is
           picked as it goes. With Ctrl held, the rectangle turns what it touches on or off
           and keeps the rest. */
        list.onmousedown = function (e) {
          if (e.target !== list) return;
          var base = {};
          if (e.ctrlKey) Object.keys(state.sel).forEach(function (n) { base[n] = true; });
          else clearSelection();
          if (e.button === 0) selectionBand(e, base);
        };

        /* The rectangle is kept in the list's own coordinates, so its corner stays on the
           spot it started from when the list scrolls, and the list scrolls while it is held
           past an edge. It is drawn over the window, cut off where the list's visible part
           ends, as an inverted dotted line like the one Windows draws. */
        function selectionBand(e, base) {
          var k = WM.screenScale();
          var box = document.createElement('div');
          box.className = 'ex-band';
          win.el.appendChild(box);
          function inList(cx, cy) {
            var r = list.getBoundingClientRect();
            return { x: (cx - r.left) / k - list.clientLeft + list.scrollLeft,
                     y: (cy - r.top) / k - list.clientTop + list.scrollTop };
          }
          /* an item is touched through its icon or its name, not the space round them */
          function touched(it, x0, y0, x1, y1) {
            return Array.prototype.some.call(it.el.querySelectorAll('img, span'), function (part) {
              var r = part.getBoundingClientRect();
              var a = inList(r.left, r.top), b = inList(r.right, r.bottom);
              return a.x < x1 && b.x > x0 && a.y < y1 && b.y > y0;
            });
          }
          var start = inList(e.clientX, e.clientY), last = e;
          function draw() {
            var p = inList(last.clientX, last.clientY);
            /* the rectangle cannot reach past the list's contents */
            p.x = Math.max(0, Math.min(p.x, list.scrollWidth));
            p.y = Math.max(0, Math.min(p.y, list.scrollHeight));
            var x0 = Math.round(Math.min(start.x, p.x)), x1 = Math.round(Math.max(start.x, p.x));
            var y0 = Math.round(Math.min(start.y, p.y)), y1 = Math.round(Math.max(start.y, p.y));
            var sel = {};
            Object.keys(base).forEach(function (n) { sel[n] = true; });
            shown.forEach(function (it) {
              if (!it.el || !touched(it, x0, y0, x1, y1)) return;
              if (base[it.name]) delete sel[it.name];
              else sel[it.name] = true;
            });
            state.sel = sel;
            paintSelection();
            /* the visible part, in the window's coordinates */
            var lr = list.getBoundingClientRect(), wr = win.el.getBoundingClientRect();
            var ox = (lr.left - wr.left) / k - win.el.clientLeft + list.clientLeft - list.scrollLeft;
            var oy = (lr.top - wr.top) / k - win.el.clientTop + list.clientTop - list.scrollTop;
            var vx0 = list.scrollLeft, vy0 = list.scrollTop;
            var vx1 = vx0 + list.clientWidth, vy1 = vy0 + list.clientHeight;
            var cx0 = Math.max(x0, vx0), cy0 = Math.max(y0, vy0), cx1 = Math.min(x1, vx1), cy1 = Math.min(y1, vy1);
            if (cx1 <= cx0 || cy1 <= cy0) { box.style.display = 'none'; return; }
            box.style.display = 'block';
            box.style.left = Math.round(ox + cx0) + 'px';
            box.style.top = Math.round(oy + cy0) + 'px';
            box.style.width = (cx1 - cx0) + 'px';
            box.style.height = (cy1 - cy0) + 'px';
            /* an edge that runs out of sight is not drawn */
            box.style.borderLeftStyle = cx0 > x0 ? 'none' : 'dotted';
            box.style.borderTopStyle = cy0 > y0 ? 'none' : 'dotted';
            box.style.borderRightStyle = cx1 < x1 ? 'none' : 'dotted';
            box.style.borderBottomStyle = cy1 < y1 ? 'none' : 'dotted';
          }
          /* held past an edge, the list scrolls a step at a time toward the pointer */
          var timer = setInterval(function () {
            var r = list.getBoundingClientRect(), dx = 0, dy = 0;
            if (last.clientX < r.left) dx = -1; else if (last.clientX > r.right) dx = 1;
            if (last.clientY < r.top) dy = -1; else if (last.clientY > r.bottom) dy = 1;
            if (!dx && !dy) return;
            list.scrollLeft += dx * 16;
            list.scrollTop += dy * 16;
            draw();
          }, 60);
          function move(ev) { last = ev; draw(); }
          function up() {
            clearInterval(timer);
            box.remove();
            document.removeEventListener('mousemove', move);
            document.removeEventListener('mouseup', up);
            var first = -1;
            shown.forEach(function (it, i) { if (first < 0 && state.sel[it.name]) first = i; });
            state.anchor = first;
            if (first >= 0) state.cursor = first;
          }
          document.addEventListener('mousemove', move);
          document.addEventListener('mouseup', up);
        }

        /* Right-clicking the empty part of the window. Inside the bin that is where
           Empty Recycle Bin lives; everywhere else it is the ordinary folder menu. */
        list.oncontextmenu = function (e) {
          if (e.target !== list) return;         /* a row handles its own */
          e.preventDefault();
          e.stopPropagation();
          list.querySelectorAll('.ex-item.sel').forEach(function (x) { x.classList.remove('sel'); });
          var p = DRAG.toScreen(e);

          var arrange = [
            { label: '&View', items: viewItems() },
            '-',
            { label: 'Arrange &Icons', items: arrangeItems() },
            { label: 'Line &Up Icons', disabled: state.view === 'list' || state.view === 'details',
              action: function () { render(); } },
            '-',
            { label: 'R&efresh', action: function () { render(); } }
          ];

          if (state.path === FS.RECYCLED) {
            Menu.show(p.x, p.y, [{
              label: 'Empty Recycle &Bin',
              disabled: FS.recycleCount() === 0,
              action: emptyBin
            }, '-'].concat(arrange, ['-', undoItem(), '-',
              { label: 'P&roperties', action: propertiesOf }]));
            return;
          }

          if (FS.locked(state.path)) {           /* Control Panel takes nothing in */
            Menu.show(p.x, p.y, arrange.concat(['-',
              { label: '&Paste', disabled: true },
              { label: 'Paste &Shortcut', disabled: true }]));
            return;
          }

          if (!state.path) {                     /* My Computer has no folder to act on */
            Menu.show(p.x, p.y, [
              { label: '&View', items: viewItems() },
              { label: 'R&efresh', action: function () { render(); } },
              '-',
              { label: 'P&roperties', action: function () {
                CPANEL.systemProperties(); } }
            ]);
            return;
          }

          Menu.show(p.x, p.y, arrange.concat([
            '-',
            { label: '&Customise This Folder...', action: function () {
              SHELL.customizeFolder(state.path, render); } },
            '-',
            { label: '&Paste',
              disabled: !FS.canPaste(state.path),
              action: function () { if (FS.paste(state.path)) EXPLORERS.refreshAll(); } },
            { label: 'Paste &Shortcut', disabled: !FS.clipboard(), action: pasteShortcut },
            undoItem(),
            '-',
            newMenu(),
            '-',
            { label: 'P&roperties', action: propertiesOf }
          ]));
        };

        /* Inline renaming, the way the shell does it: the label turns into a field,
           Enter commits, Escape or clicking away cancels. */
        function beginRename(row, it) {
          var span = row.querySelector('span');
          if (!span || row.querySelector('input')) return;
          var input = document.createElement('input');
          input.className = 'ex-rename';
          var keepExt = SHELL.shownName(it.node) !== it.name ? it.name.slice(SHELL.shownName(it.node).length) : '';
          input.value = it.name.slice(0, it.name.length - keepExt.length);
          span.style.display = 'none';
          /* the field takes the name's place, which in Details is inside the first column */
          span.parentNode.insertBefore(input, span.nextSibling);
          input.focus();
          /* the stem is selected but the extension is not, same as Explorer */
          var dot = it.node.type === 'file' ? it.name.lastIndexOf('.') : -1;
          input.setSelectionRange(0, dot > 0 ? dot : it.name.length);

          var done = false;
          function finish(commit) {
            if (done) return;
            done = true;
            var name = input.value + keepExt, before = FS.lastError;
            input.remove();
            span.style.display = '';
            if (commit && name !== it.name) {
              /* the disk has already said why when it refused for a reason of its own */
              if (!FS.rename(it.path, name) && FS.lastError === before) {
                dialog.error('Rename', 'Cannot rename ' + it.name + ': Access is denied.');
              }
            }
            EXPLORERS.refreshAll();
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
            var p = DRAG.toScreen(ev);
            Menu.show(p.x, p.y, SHELL.editMenu(input));
          };
        }

        /* renames the row that is currently showing a given name, once the list has
           been rebuilt around it */
        function renameByName(name) {
          var rows = list.querySelectorAll('.ex-item');
          for (var i = 0; i < rows.length; i++) {
            if (rows[i].querySelector('span').textContent !== name) continue;
            rows[i].classList.add('sel');
            var node = FS.resolve(state.path + '\u005C' + name);
            if (node) beginRename(rows[i], { name: name, node: node, path: state.path + '\u005C' + name });
            return;
          }
        }


        /* the white space of the list drops into the folder on show */
        winDrops.push(DRAG.target(
          list,
          function () { return !!state.path; },
          function (item) {
            if (FS.drop(item.path, state.path)) EXPLORERS.refreshAll();
          }
        ));

        EXPLORERS.add(wid, render);
        SND.play('navigate');                   /* a new window starts by showing its folder */
        render();
      }
    });
  }


  function injectExplorerCss() {
    if (document.getElementById('ex-css')) return;
    var s = document.createElement('style');
    s.id = 'ex-css';
    s.textContent =
      '.ex-wrap{position:absolute;inset:0;display:flex;flex-direction:column;background:#D4D0C8}' +
      '.ex-bar{flex:0 0 26px;display:flex;align-items:center;gap:0;padding:1px 2px}' +
      /* Standard Buttons: flat at rest, a one pixel raised edge when pointed at, sunken
         with the face nudged down and right while pressed. A split button raises both
         its halves together, as the real ones do. */
      '.tb-split{display:flex;height:22px}' +
      '.tb-btn{height:22px;border:0;background:transparent;display:flex;align-items:center;' +
        'padding:0 3px;cursor:default;font:inherit;color:#000}' +
      '.tb-btn img{display:block;flex:0 0 auto}' +
      '.tb-btn span{margin-left:3px;line-height:12px}' +
      '.tb-drop{padding:0 3px}' +
      '.tb-split:hover .tb-btn:not(:disabled),.tb-solo:hover:not(:disabled){' +
        'box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #808080}' +
      '.tb-split .tb-btn:active:not(:disabled),.tb-solo:active:not(:disabled){' +
        'box-shadow:inset 1px 1px 0 #808080,inset -1px -1px 0 #fff}' +
      '.tb-btn:active:not(:disabled) > *{position:relative;left:1px;top:1px}' +
      '.tb-btn:disabled span{color:#808080;text-shadow:1px 1px 0 #fff}' +
      '.tb-sep{flex:0 0 2px;height:20px;margin:0 4px;' +
        'box-shadow:inset 1px 0 0 #808080,inset -1px 0 0 #fff}' +
      /* the address bar is a field, but it keeps the shell's own face and the same
         sunken frame it had as a label */
      /* It is 19px in a 24px bar, so the odd pixel of room goes under it (as Windows'
         whole-number centring puts it) rather than half a pixel either side. Its text
         sits 2px down, like a .w2k-field's. */
      '.ex-path{flex:1 1 auto;min-width:0;height:19px;margin-bottom:1px;padding:2px 4px 3px;' +
        'line-height:14px;background:#fff;' +
        'border:0;outline:0;font:inherit;color:#000;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.ex-path::selection{background:#0A246A;color:#fff}' +
      '.ex-main{flex:1 1 auto;min-height:0;display:flex}' +
      '.ex-main .tr-pane{margin-left:2px}' +
      /* The lists that scroll here (this one, and the Open and Save list, the Find and Font
         lists, Notepad's page and the picture) draw their sunken edge as a border, from
         win2k.css's --sunken-edge, so what scrolls is clipped inside it rather than
         painting over it. */
      '.ex-list{background-repeat:repeat;' +
      'flex:1 1 auto;min-height:0;min-width:0;margin:0 2px;background-color:#fff;overflow:auto;padding:2px;' +
        'display:flex;flex-wrap:wrap;align-content:flex-start;gap:2px;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.ex-item{width:96px;display:flex;align-items:center;gap:4px;padding:2px 3px;cursor:default}' +
      '.ex-item img{width:auto;height:auto;max-width:16px;max-height:16px;flex:0 0 16px}' +
      '.ex-item span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.ex-item.ghost img,.fd-item.ghost img{opacity:.5}' +
      '.ex-item.ghost:not(.sel) span,.fd-item.ghost:not(.sel) span{color:#808080}' +
      '.ex-item.sel{background:#0A246A;color:#fff}' +
      /* the selection rectangle: a dotted line that inverts what it crosses */
      '.ex-band{position:absolute;display:none;box-sizing:border-box;border:1px dotted #fff;' +
        'mix-blend-mode:difference;pointer-events:none;z-index:5}' +
      /* large icons: the picture sits above a centred label, the way Explorer draws it */
      '.ex-list.large{gap:0;align-content:flex-start}' +
      /* the picture and the label are centred on whole pixels by win2k.css (under
         "whole-pixel centring"), so the item only stretches them across its width */
      '.ex-list.large .ex-item{width:76px;flex-direction:column;align-items:stretch;gap:2px;' +
        'padding:4px 1px 3px;text-align:center}' +
      '.ex-list.large .ex-item .exicon{height:34px;display:flex;align-items:flex-end}' +
      '.ex-list.large .ex-item img{max-width:32px;max-height:34px;flex:0 0 auto}' +
      '.ex-list.large .ex-item span{white-space:normal;word-wrap:break-word;max-width:72px;' +
        'line-height:12px;text-overflow:clip}' +
      '.ex-list.large .ex-item.sel span{background:#0A246A;color:#fff}' +
      '.ex-list.large .ex-item.sel{background:none;color:inherit}' +
      /* List: the same small icons, filling columns top to bottom and scrolling sideways */
      '.ex-list.list{flex-direction:column;flex-wrap:wrap;overflow-x:auto;overflow-y:hidden;' +
        'align-content:flex-start}' +
      '.ex-list.list .ex-item{width:150px}' +
      /* Details: a heading row that stays put, then one row per item in three columns */
      '.ex-list.details{display:block;padding:0}' +
      '.ex-head{position:sticky;top:0;z-index:1;display:flex;background:#D4D0C8}' +
      '.ex-head div{flex:0 0 auto;height:18px;line-height:16px;padding:0 6px;white-space:nowrap;' +
        'overflow:hidden;cursor:default;box-shadow:inset -1px -1px 0 #404040,' +
        'inset 1px 1px 0 #fff,inset -2px -2px 0 #808080}' +
      '.ex-head div:active{box-shadow:inset 1px 1px 0 #808080,inset -1px -1px 0 #808080}' +
      '.ex-head .h-name,.ex-list.details .c-name{width:190px}' +
      '.ex-head .h-size,.ex-list.details .c-size{width:64px}' +
      '.ex-head .h-type,.ex-list.details .c-type{width:150px}' +
      '.ex-head .h-size{text-align:right}' +
      '.ex-list.details .ex-item{width:auto;display:flex;gap:0;padding:0;margin:1px 0}' +
      '.ex-list.details .c-name{display:flex;align-items:center;gap:4px;padding:1px 6px 1px 4px;' +
        'overflow:hidden}' +
      '.ex-list.details .c-size{text-align:right;padding:1px 6px;white-space:nowrap}' +
      '.ex-list.details .c-type{padding:1px 6px;white-space:nowrap;overflow:hidden}' +
      '.ex-list.details .ex-item.sel{background:none;color:inherit}' +
      '.ex-list.details .ex-item.sel .c-name span{background:#0A246A;color:#fff}' +
      '.ex-wrap .statusbar{padding:2px}';
    document.head.appendChild(s);
  }

  /* ================= Notepad ================= */

  /* Windows-1252, which is what Notepad shows when it is handed bytes that are not text.
     Every one of these is in the pixel fonts, so the garbage stays crisp. */
  var MOJI = '\u00C0\u00C1\u00C2\u00C4\u00C7\u00C9\u00CA\u00CB\u00CE\u00D1\u00D3\u00D6' +
             '\u00D8\u00DB\u00DC\u00DD\u00DE\u00DF\u00E0\u00E2\u00E5\u00E6\u00E8\u00EA' +
             '\u00EC\u00EF\u00F0\u00F1\u00F5\u00F6\u00F8\u00FB\u00FD\u00FE\u00FF' +
             '\u00A1\u00A2\u00A3\u00A5\u00A6\u00A7\u00A9\u00AB\u00AC\u00AE\u00B0\u00B1' +
             '\u00B5\u00B6\u00B7\u00BB\u00BF\u00D7\u00F7' +
             '\u0152\u0153\u0160\u0161\u0178\u017D\u017E\u0192\u02C6\u02DC' +
             '\u2020\u2021\u2022\u2026\u2030\u2039\u203A\u20AC\u2122' +
             '@#$%&*+=~^|<>[]{}';

  function mojibake(node) {
    /* a small deterministic generator, so nothing changes between openings */
    var seed = (node.size || 1) * 2654435761;
    for (var i = 0; i < node.name.length; i++) seed = (seed ^ node.name.charCodeAt(i)) * 16777619;
    function next() {
      seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
      return Math.abs(seed) / 2147483648;
    }
    /* the readable fragments a document really would carry */
    var strings = [
      'Document Citrouille', node.name.replace(/\.[^.]+$/, ''),
      'Times New Curan', 'Citrouille Tarte 2000', 'Root Entry', 'Document',
      'SummaryInformation', 'Normal.dot', '1Table', 'CompObj'
    ];
    var out = [], line = '';
    var target = Math.max(6, Math.min(40, Math.round((node.size || 8) / 2)));
    while (out.length < target) {
      if (next() < 0.06) {
        var w = strings[Math.floor(next() * strings.length)];
        line += w;
      } else {
        line += MOJI.charAt(Math.floor(next() * MOJI.length));
      }
      if (line.length >= 60 + Math.floor(next() * 16)) { out.push(line); line = ''; }
    }
    return out.join('\r\n');
  }

  /* The text a file shows when it is opened as text. A document saved by a word
     processor is still bytes rather than text, even with words in it, so Notepad shows
     it as gibberish either way. */
  function fileText(node) {
    if (!node) return '';
    /* a system file or program file shows its header, tables and version resource */
    if (window.SYSFILE && SYSFILE.can(node)) return SYSFILE.text(node, MOJI);
    if (FS.isBinary(node) || node.kind === 'exe') return mojibake(node);
    if (typeof node.body === 'string' && node.body.length) return node.body;
    return '';
  }



  /* A window keeps the file it is showing and whether it has been changed, so the title
     bar, Save, and the prompt on closing all agree. Saving writes into the machine's own
     filesystem, which lives for as long as the machine is running. */
  var padCount = 0;
  function notepad(node, path) {
    padCount++;
    var id = 'notepad:' + padCount;

    return WM.open({
      id: id,
      app: 'notepad',
      title: (node ? node.name : 'Untitled') + ' - Notepad',
      icon: 'assets/ui/ql-notes.png',
      width: 440, height: 320,
      minWidth: 220, minHeight: 140,
      menu: [
        { label: '&File', items: function () { return padFile(id); } },
        { label: '&Edit', items: function () { return padEdit(id); } },
        { label: '&Search', items: function () { return padSearch(id); } },
        { label: '&Help', items: [
          { label: '&Help Topics', action: function () { helpTopics('notepad'); } },
          '-',
          { label: '&About Notepad', action: function () {
            dialog.quiet('About Notepad', 'Citrouille Notepad' + '\n' + 'Citrouille Tarte 2000'); } }
        ] }
      ],
      onClose: function (win) {
        /* A window that has unsaved work asks before it goes, and can be told not to.
           Returning false from here keeps it open. */
        if (!win.dirty || win.closing) return;
        win.closing = true;
        /* the answer has already been given by the time this runs again, so the buffer
           is marked clean first or the prompt would come straight back */
        padConfirm(win, function () { win.dirty = false; WM.close(win); });
        return false;
      },
      build: function (body, win) {
        var ta = document.createElement('textarea');
        ta.spellcheck = false;
        ta.wrap = 'off';
        ta.style.cssText = 'position:absolute;inset:0;background:#fff;border:0;resize:none;' +
          'outline:0;padding:0 1px;font-size:12px;line-height:14px;' +
          'font-family:"Citrouille Mono",monospace;white-space:pre;overflow:auto;' +
          'border:2px solid transparent;border-image:var(--sunken-edge)';
        body.appendChild(ta);

        win.pad = ta;
        win.file = node || null;
        win.path = path || null;
        win.dirty = false;
        win.wrap = false;
        win.undo = null;          /* the text as it was before the last change */
        win.typing = false;       /* whether keys typed now still belong to that change */
        win.find = { text: '', matchCase: false, down: true };
        ta.value = fileText(node);
        ta.setSelectionRange(0, 0);       /* a file opens with the caret at the top */
        /* right-clicking the text gives the edit box menu, run through Notepad's own Undo
           and clipboard: the Edit menu down to Select All, without the shortcut keys,
           which an edit box's own menu does not list */
        ta._editMenu = function () {
          return padEdit(id).slice(0, 8).map(function (it) {
            if (typeof it === 'string') return it;
            var c = {};
            Object.keys(it).forEach(function (k) { if (k !== 'key') c[k] = it[k]; });
            return c;
          });
        };

        /* Notepad has one level of undo, and undoing again puts the change back. A run of
           typing is one change; moving the caret or using a menu command ends it. */
        ta.addEventListener('beforeinput', function () {
          if (win.typing) return;
          win.undo = padSnap(win);
          win.typing = true;
        });
        ta.addEventListener('mousedown', function () { win.typing = false; });
        ta.addEventListener('input', function () { padTouch(win); });
        /* the shell listens for keys, so what is typed here stays here. Tab types a tab,
           as it does in an edit box, rather than moving on. */
        ta.addEventListener('keydown', function (e) {
          e.stopPropagation();
          var k = e.key;
          if (k === 'Tab' && !e.ctrlKey && !e.altKey) {
            e.preventDefault();
            document.execCommand('insertText', false, '\t');
            return;
          }
          if (/^(Arrow|Page|Home|End)/.test(k)) win.typing = false;
        });
        /* The shortcut keys on Notepad's menus, which work wherever its focus is. Cut,
           Copy and Paste go through the machine's clipboard, the same one the Edit menu
           uses. Ctrl+Y does nothing, there being no Redo, and is kept from the browser,
           whose own redo would fight Notepad's Undo. */
        win.accel = function (e) {
          var k = e.key, lk = k.toLowerCase();
          if (e.altKey || e.metaKey) return false;
          if (e.ctrlKey && !e.shiftKey) {
            var fn = {
              n: function () { padNew(win); }, o: function () { padOpen(win); },
              s: function () { padSaveNow(win); }, p: function () { noPrinter('Notepad'); },
              f: function () { padFindDialog(win); }, z: function () { padUndo(win); },
              x: function () { padCut(win); }, c: function () { padCopy(win); },
              v: function () { padPaste(win); }, a: function () { ta.select(); ta.focus(); },
              y: function () { }
            }[lk];
            if (!fn) return false;
            fn();
            return true;
          }
          if (e.ctrlKey || e.shiftKey) return false;
          if (k === 'F3') { padFindNext(win); return true; }
          if (k === 'F5') { padReplace(win, padStamp()); return true; }
          return false;
        };
        setTimeout(function () { ta.focus(); }, 20);
      }
    });
  }

  function padName(win) { return win.file ? win.file.name : 'Untitled'; }

  function padTitle(win) {
    WM.setTitle(win, padName(win) + ' - Notepad');
  }

  function padTouch(win) {
    if (win.dirty) return;
    win.dirty = true;
    padTitle(win);
  }

  /* Writes the buffer into the file the window is showing. Returns false when there is
     nowhere to write it yet, which is when Save has to become Save As. */
  function padSave(win) {
    var t = FS.saveTarget(win.path);
    if (!t) return false;
    win.file = t;
    win.file.body = win.pad.value;
    win.file.size = Math.ceil(win.pad.value.length / 1024);
    win.dirty = false;
    padTitle(win);
    EXPLORERS.refreshAll();
    return true;
  }

  function padSaveAs(win, after) {
    fileDialog({
      mode: 'save',
      path: win.path ? FS.parentPath(win.path) : null,
      name: padName(win) === 'Untitled' ? 'Untitled.txt' : padName(win),
      exts: ['txt'], defExt: 'txt',
      onPick: function (existing, full) {
        var name = full.split('\\').pop();
        var dir = FS.parentPath(full);
        var target = existing;
        if (!target) {
          var made = FS.file(name, 'txt', 1, '');
          if (!FS.add(dir, made)) {
            dialog.error('Save As', 'Cannot write to ' + dir + '.');
            return;
          }
          target = made;
        }
        win.file = target;
        win.path = dir + '\\' + target.name;
        padSave(win);
        if (after) after();
      }
    });
  }

  function padOpenInto(win) {
    fileDialog({
      mode: 'open',
      path: win.path ? FS.parentPath(win.path) : null,
      /* only .txt is listed until Files of type is switched to All Files, as in the real one */
      exts: ['txt'],
      onPick: function (picked, full) {
        win.file = picked;
        win.path = full;
        win.pad.value = fileText(picked);
        win.pad.setSelectionRange(0, 0);
        win.pad.scrollTop = 0;
        win.dirty = false;
        win.undo = null;
        win.typing = false;
        padTitle(win);
      }
    });
  }

  /* the three way prompt every editor of the period shows */
  function padConfirm(win, proceed) {
    dialog.warning('Notepad',
           'The text in the ' + padName(win) + ' file has changed.' + '\n' +
           '\n' + 'Do you want to save the changes?',
           { buttons: ['Yes', 'No', 'Cancel'],
             onPick: function (answer) {
               win.closing = false;
               if (answer === 'Cancel') return;
               if (answer === 'No') { proceed(); return; }
               if (padSave(win)) proceed();
               else padSaveAs(win, proceed);
             } });
  }

  /* runs something only once any unsaved work has been dealt with */
  function padGuard(win, go) {
    if (!win.dirty) { go(); return; }
    padConfirm(win, go);
  }

  /* the File menu's commands, which its shortcut keys carry out too */
  function padNew(win) {
    padGuard(win, function () {
      win.file = null; win.path = null; win.pad.value = '';
      win.dirty = false; win.undo = null; win.typing = false; padTitle(win);
    });
  }
  function padOpen(win) { padGuard(win, function () { padOpenInto(win); }); }
  function padSaveNow(win) { if (!padSave(win)) padSaveAs(win); }

  function padFile(id) {
    var win = WM.find(id);
    return [
      { label: '&New', key: 'Ctrl+N', action: function () { padNew(win); } },
      { label: '&Open...', key: 'Ctrl+O', action: function () { padOpen(win); } },
      { label: '&Save', key: 'Ctrl+S', action: function () { padSaveNow(win); } },
      { label: 'Save &As...', action: function () { padSaveAs(win); } },
      '-',
      { label: 'Page Se&tup...', action: function () { noPrinter('Notepad', 'setup'); } },
      { label: '&Print', key: 'Ctrl+P', action: function () { noPrinter('Notepad'); } },
      '-',
      { label: 'E&xit', action: function () { WM.close(win); } }
    ];
  }

  function padSnap(win) {
    var ta = win.pad;
    return { value: ta.value, a: ta.selectionStart, b: ta.selectionEnd };
  }

  /* swaps the text with the copy kept before the last change, so a second Undo redoes */
  function padUndo(win) {
    if (!win.undo) return;
    var now = padSnap(win), was = win.undo, ta = win.pad;
    ta.value = was.value;
    ta.setSelectionRange(was.a, was.b);
    win.undo = now;
    win.typing = false;
    padTouch(win);
    ta.focus();
  }

  function padSearch(id) {
    var win = WM.find(id);
    return [
      { label: '&Find...', key: 'Ctrl+F', action: function () { padFindDialog(win); } },
      { label: 'Find &Next', key: 'F3', action: function () { padFindNext(win); } }
    ];
  }

  /* Looks for the search text from the caret, down or up, and selects what it finds. With
     nothing searched for yet, Find Next opens Find, as the real one does. */
  function padFindNext(win) {
    var f = win.find, ta = win.pad;
    if (!f.text) { padFindDialog(win); return; }
    var hay = f.matchCase ? ta.value : ta.value.toLowerCase();
    var needle = f.matchCase ? f.text : f.text.toLowerCase();
    var at = f.down ? hay.indexOf(needle, ta.selectionEnd)
                    : (ta.selectionStart > 0 ? hay.lastIndexOf(needle, ta.selectionStart - 1) : -1);
    if (at < 0) {
      dialog('Notepad', 'Cannot find "' + f.text + '"');
      return;
    }
    win.typing = false;
    ta.focus();
    ta.setSelectionRange(at, at + needle.length);
    /* keep the find in view: the line it is on, roughly in the middle of the window */
    var line = ta.value.slice(0, at).split('\n').length - 1;
    var y = line * 14;
    if (y < ta.scrollTop || y > ta.scrollTop + ta.clientHeight - 14) {
      ta.scrollTop = Math.max(0, y - Math.floor(ta.clientHeight / 2));
    }
  }

  /* The Find box: what to look for, whether case counts, and which way to go. It stays
     open while Find Next is pressed again and again. */
  function padFindDialog(win) {
    var did = 'find:' + win.id;
    if (WM.find(did)) { WM.focus(WM.find(did)); return; }
    WM.open({
      id: did, title: 'Find', icon: 'assets/ui/ql-notes.png',
      width: 352, height: 116, resizable: false, dialog: true,
      build: function (body) {
        injectDlgFormCss();
        var d = document.createElement('div');
        d.className = 'df-wrap';
        d.innerHTML =
          '<div class="df-row"><span>Find what:</span>' +
          '<input class="df-text w2k-field" spellcheck="false">' +
          '<button class="w2k df-next"><span>Find Next</span></button></div>' +
          '<div class="df-row"><label class="df-check"><input type="checkbox" class="df-case">' +
          ' Match case</label>' +
          '<fieldset class="df-dir"><legend>Direction</legend>' +
          '<label><input type="radio" name="dir' + did + '" class="df-up"> Up</label>' +
          '<label><input type="radio" name="dir' + did + '" class="df-down"> Down</label></fieldset>' +
          '<button class="w2k df-cancel"><span>Cancel</span></button></div>';
        body.appendChild(d);
        var text = d.querySelector('.df-text'), mc = d.querySelector('.df-case');
        var up = d.querySelector('.df-up'), down = d.querySelector('.df-down');
        var next = d.querySelector('.df-next');
        var ta = win.pad;
        /* starts from what is selected, the way the real box does */
        text.value = ta.value.slice(ta.selectionStart, ta.selectionEnd) || win.find.text;
        mc.checked = win.find.matchCase;
        (win.find.down ? down : up).checked = true;
        function sync() {
          win.find.text = text.value;
          win.find.matchCase = mc.checked;
          win.find.down = down.checked;
          next.disabled = !text.value;
        }
        text.oninput = sync;
        mc.onchange = sync;
        up.onchange = down.onchange = sync;
        sync();
        next.onclick = function () { sync(); padFindNext(win); };
        d.querySelector('.df-cancel').onclick = function () { WM.close(WM.find(did)); };
        /* Enter presses Find Next, the default button, and Escape is Cancel, as in any
           dialog; the keys typed here go no further */
        text.onkeydown = function (e) { e.stopPropagation(); };
        setTimeout(function () { text.focus(); text.select(); }, 20);
      }
    });
  }

  /* The fonts Notepad can use: the machine's fonts that are in C:\Citrouille\Fonts, the
     same ones Taperlettre has (js/accessories.js), listed alphabetically. Each comes in the
     sizes WordPad offers a TrueType font, and the family it is drawn in at a size is
     Taperlettre's: the pixel font made for that size. Notepad sets one font for the whole
     document. A font deleted from the folder drops out of the list. Citrouille Mono has no bold of
     its own at its own size, so it offers Regular only. */
  var PAD_ONE_WEIGHT = ['Citrouille Mono'];
  var PAD_PT = { 'Loxbury': 8, 'Citrouille Mono': 9 };
  function padFonts() {
    var fx = ACCESSORIES.fonts, dir = FS.resolve('C:\\Citrouille\\Fonts');
    var have = dir && dir.children ? dir.children.map(function (c) { return c.name.toLowerCase(); }) : [];
    return fx.list.filter(function (f) { return have.indexOf(f.file) >= 0; }).map(function (f) {
      return { file: f.file, name: f.name, font: f, pt: PAD_PT[f.name] || 8,
               styles: PAD_ONE_WEIGHT.indexOf(f.name) >= 0 ? ['Regular'] : ['Regular', 'Bold'] };
    }).sort(function (a, b) {
      var x = a.name.toLowerCase(), y = b.name.toLowerCase();
      return x < y ? -1 : x > y ? 1 : 0;
    });
  }
  /* an even line height, so the type stays on the pixel grid; 14 up to 12 pixels, as the
     Notepad page always had */
  function padLine(px) { var l = px + 3; return px <= 12 ? 14 : l + (l % 2); }

  function padSetFont(win, font, style, pt) {
    var ta = win.pad, fx = ACCESSORIES.fonts, px = fx.ptToPx(pt);
    win.font = { name: font.name, style: style, pt: pt };
    ta.style.fontFamily = fx.familiesAt(font.font, pt);
    ta.style.fontSize = px + 'px';
    ta.style.fontWeight = style === 'Bold' ? '700' : '400';
    ta.style.lineHeight = padLine(px) + 'px';
  }

  /* Font: three lists, a sample, OK and Cancel. Nothing changes until OK. */
  function padFontDialog(win) {
    var did = 'font:' + win.id;
    if (WM.find(did)) { WM.focus(WM.find(did)); return; }
    var fonts = padFonts();
    var cur = win.font || { name: 'Citrouille Mono', style: 'Regular', pt: 9 };
    var pick = fonts.filter(function (f) { return f.name === cur.name; })[0] || fonts[0];
    var style = pick && pick.styles.indexOf(cur.style) >= 0 ? cur.style : 'Regular';
    var pt = cur.pt || (pick ? pick.pt : 9);

    WM.open({
      id: did, title: 'Font', icon: 'assets/ui/ql-notes.png',
      width: 392, height: 236, resizable: false, dialog: true,
      build: function (body) {
        injectDlgFormCss();
        var d = document.createElement('div');
        d.className = 'df-wrap df-font';
        d.innerHTML =
          '<div class="df-cols">' +
          '<div class="df-col df-wide"><span>Font:</span><div class="df-box w2k-field df-fname"></div>' +
          '<div class="df-list df-fonts"></div></div>' +
          '<div class="df-col df-mid"><span>Font style:</span><div class="df-box w2k-field df-sname"></div>' +
          '<div class="df-list df-styles"></div></div>' +
          '<div class="df-col df-narrow"><span>Size:</span><div class="df-box w2k-field df-zname"></div>' +
          '<div class="df-list df-sizes"></div></div>' +
          '<div class="df-btns"><button class="w2k df-ok"><span>OK</span></button>' +
          '<button class="w2k df-cancel"><span>Cancel</span></button></div></div>' +
          '<fieldset class="df-sample"><legend>Sample</legend>' +
          '<div class="df-show"><span>AaBbYyZz</span></div></fieldset>';
        body.appendChild(d);

        function fill(host, items, current, onPick) {
          host.innerHTML = '';
          items.forEach(function (label) {
            var r = document.createElement('div');
            r.className = 'df-opt' + (label === current ? ' sel' : '');
            r.textContent = label;
            r.onmousedown = function () { onPick(label); };
            host.appendChild(r);
          });
        }
        function paint() {
          if (!pick) {
            d.querySelector('.df-show').textContent = '';
            return;
          }
          d.querySelector('.df-fname').textContent = pick.name;
          d.querySelector('.df-sname').textContent = style;
          d.querySelector('.df-zname').textContent = String(pt);
          fill(d.querySelector('.df-fonts'), fonts.map(function (f) { return f.name; }), pick.name,
               function (n) {
                 pick = fonts.filter(function (f) { return f.name === n; })[0];
                 if (pick.styles.indexOf(style) < 0) style = 'Regular';
                 paint();
               });
          fill(d.querySelector('.df-styles'), pick.styles, style,
               function (s) { style = s; paint(); });
          fill(d.querySelector('.df-sizes'), ACCESSORIES.fonts.sizes.map(String), String(pt),
               function (z) { pt = +z; paint(); });
          var show = d.querySelector('.df-show'), sp = show.firstChild, px = ACCESSORIES.fonts.ptToPx(pt);
          show.style.fontFamily = ACCESSORIES.fonts.familiesAt(pick.font, pt);
          show.style.fontSize = px + 'px';
          show.style.lineHeight = padLine(px) + 'px';
          show.style.fontWeight = style === 'Bold' ? '700' : '400';
          /* centred by hand and rounded down, so the sample stays on the pixel grid */
          sp.style.marginLeft = Math.max(0, Math.floor((show.clientWidth - sp.offsetWidth) / 2)) + 'px';
        }
        paint();
        d.querySelector('.df-ok').onclick = function () {
          if (pick) padSetFont(win, pick, style, pt);
          WM.close(WM.find(did));
        };
        d.querySelector('.df-cancel').onclick = function () { WM.close(WM.find(did)); };
      }
    });
  }

  /* the shared look of the small forms: Find and Font */
  function injectDlgFormCss() {
    if (document.getElementById('df-css')) return;
    var s = document.createElement('style');
    s.id = 'df-css';
    s.textContent =
      '.df-wrap{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;' +
        'padding:10px;background:#D4D0C8}' +
      '.df-row{display:flex;align-items:center;gap:8px}' +
      '.df-row button{flex:0 0 76px}' +
      /* the fields themselves are .w2k-field, from win2k.css */
      '.df-text{flex:1 1 auto;min-width:0}' +
      /* A row is centred on its tallest part, the 21px button or the 33px Direction box,
         both odd. The label and the check box line are 14px, so each takes a 15px box
         with the text at the top and centres on a whole pixel. */
      '.df-row > span{line-height:14px;padding-bottom:1px}' +
      '.df-check{flex:1 1 auto;display:flex;align-items:center;gap:4px;padding-bottom:1px}' +
      '.df-dir{border:1px solid #808080;box-shadow:1px 1px 0 #fff,inset 1px 1px 0 #fff;' +
        'padding:0 8px 4px;display:flex;gap:10px}' +
      '.df-dir legend,.df-sample legend{padding:0 2px}' +
      '.df-dir label{display:flex;align-items:center;gap:3px}' +
      '.df-cols{display:flex;gap:8px;align-items:flex-start}' +
      '.df-col{display:flex;flex-direction:column;gap:2px;width:118px}' +
      '.df-col.df-wide{width:126px}.df-col.df-mid{width:92px}' +
      '.df-col.df-narrow{width:52px}' +
      '.df-box{display:flex;align-items:center;overflow:hidden;white-space:nowrap}' +
      '.df-list{height:84px;overflow:auto;background:#fff;padding:0;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.df-opt{padding:1px 2px;white-space:nowrap;line-height:14px;cursor:default}' +
      '.df-opt.sel{background:#0A246A;color:#fff}' +
      '.df-btns{display:flex;flex-direction:column;gap:6px;padding-top:14px;margin-left:auto}' +
      '.df-btns button{width:68px}' +
      '.df-sample{border:1px solid #808080;box-shadow:1px 1px 0 #fff,inset 1px 1px 0 #fff;' +
        'padding:4px 8px 6px;width:248px;margin-left:126px}' +
      '.df-show{height:34px;overflow:hidden;display:flex;align-items:center;line-height:14px;white-space:nowrap}';
    document.head.appendChild(s);
  }

  /* Puts text in place of the selection. Each menu edit is a change of its own for Undo. */
  function padReplace(win, text) {
    var ta = win.pad;
    var a = ta.selectionStart, b = ta.selectionEnd;
    win.undo = padSnap(win);
    win.typing = false;
    ta.value = ta.value.slice(0, a) + text + ta.value.slice(b);
    ta.selectionStart = ta.selectionEnd = a + text.length;
    padTouch(win);
    ta.focus();
  }
  function padSelected(win) { var ta = win.pad; return ta.value.slice(ta.selectionStart, ta.selectionEnd); }
  /* Cut and Copy do nothing with nothing selected, as the greyed menu commands do */
  function padCut(win) { var s = padSelected(win); if (!s) return; padClip = s; padReplace(win, ''); }
  function padCopy(win) { var s = padSelected(win); if (s) padClip = s; win.pad.focus(); }
  function padPaste(win) { if (padClip) padReplace(win, padClip); }
  /* what Time/Date types: the time, two spaces, the short date of the current locale */
  function padStamp() {
    return RUNDEAN.clock(RUNDEAN.now()) + '  ' + REGIONAL.shortDate();
  }

  function padEdit(id) {
    var win = WM.find(id);
    var ta = win.pad;
    var some = ta.selectionEnd > ta.selectionStart;

    return [
      { label: '&Undo', key: 'Ctrl+Z', disabled: !win.undo, action: function () { padUndo(win); } },
      '-',
      { label: 'Cu&t', key: 'Ctrl+X', disabled: !some, action: function () { padCut(win); } },
      { label: '&Copy', key: 'Ctrl+C', disabled: !some, action: function () { padCopy(win); } },
      { label: '&Paste', key: 'Ctrl+V', disabled: !padClip, action: function () { padPaste(win); } },
      { label: 'De&lete', key: 'Del', disabled: !some, action: function () { padReplace(win, ''); } },
      '-',
      { label: 'Select &All', key: 'Ctrl+A', action: function () { ta.select(); ta.focus(); } },
      { label: 'Time/&Date', key: 'F5', action: function () { padReplace(win, padStamp()); } },
      '-',
      { label: '&Word Wrap', checked: win.wrap, action: function () {
        win.wrap = !win.wrap;
        ta.wrap = win.wrap ? 'soft' : 'off';
        ta.style.whiteSpace = win.wrap ? 'pre-wrap' : 'pre';
      } },
      { label: 'Set &Font...', action: function () { padFontDialog(win); } }
    ];
  }

  /* Notepad's own clipboard. The real one cannot be reached from a page without asking,
     so this keeps cut and paste working inside the machine. */
  var padClip = '';


  /* ================= Sound ================= */

  /* The player a wave file opens into, laid out like the recorder of the period: a
     position readout over a flat wave window, a slider, and transport buttons. It plays
     as soon as it opens, which is what double clicking a sound is for. File Open loads
     another sound into the same window without playing it, as the real one does.
     The window keeps the file it is showing, so the title, Save and Properties agree. */
  var sndCount = 0;
  var SND_EXTS = ['wav', 'mp3'];

  function soundPlayer(node, path, opts) {
    sndCount++;
    var id = 'sound:' + sndCount;

    return WM.open({
      id: id,
      app: 'sound',
      title: (node ? node.name : 'Untitled') + ' - Sound',
      icon: ICON + 'file-sound16.png',
      width: 268, height: 148,
      resizable: false,
      menu: [
        { label: '&File', items: function () { return sndFile(id); } },
        { label: '&Help', items: [
          { label: '&Help Topics', action: function () { helpTopics('sound'); } },
          '-',
          { label: '&About Sound', action: function () { dialog.quiet('Sound', 'Citrouille Sound'); } }
        ] }
      ],
      onClose: function (win) { sndDrop(win); },
      build: function (body, win) {
        injectSoundCss();
        var el = document.createElement('div');
        el.className = 'snd-wrap';
        el.innerHTML =
          '<div class="snd-row"><span class="snd-pos">Position:</span>' +
          '<span class="snd-len">Length:</span></div>' +
          '<div class="snd-scope"><div class="snd-line"></div></div>' +
          '<div class="snd-bar"><div class="snd-fill"></div></div>' +
          '<div class="snd-btns">' +
          '<button class="w2k snd-play"><span>Play</span></button>' +
          '<button class="w2k snd-stop"><span>Stop</span></button></div>';
        body.appendChild(el);

        win.snd = {
          pos:  el.querySelector('.snd-pos'),
          len:  el.querySelector('.snd-len'),
          fill: el.querySelector('.snd-fill'),
          line: el.querySelector('.snd-line'),
          play: el.querySelector('.snd-play'),
          stop: el.querySelector('.snd-stop')
        };
        win.snd.play.onclick = function () {
          if (win.audio) win.audio.play().then(function () { sndPaint(win); }, function () { });
        };
        win.snd.stop.onclick = function () {
          if (!win.audio) return;
          win.audio.pause();
          win.audio.currentTime = 0;
          sndPaint(win);
        };

        sndLoad(win, node || null, path || null);
        /* Play, the default, plays it as it opens; Open from the menu only loads it. A
           refusal to play is silent, the same as anywhere else. */
        if (win.audio && !(opts && opts.noPlay)) {
          win.audio.play().then(function () { sndPaint(win); }, function () { sndPaint(win); });
        }
      }
    });
  }

  function sndName(win) { return win.file ? win.file.name : 'Untitled'; }

  /* Puts a sound in the window, or empties it when node is null, which is File New. */
  function sndLoad(win, node, path) {
    sndDrop(win);
    win.file = node;
    win.path = path;
    /* a file off the disk plays itself; the older keyed entries ask the sound module */
    var key = node && node.sound;
    var audio = node && node.src ? SND.openSrc(node.src) : (key ? SND.open(key) : null);
    win.audio = audio;
    if (audio) {
      audio.addEventListener('loadedmetadata', function () { sndPaint(win); });
      audio.addEventListener('timeupdate', function () { sndPaint(win); });
      audio.addEventListener('ended', function () { audio.currentTime = 0; sndPaint(win); });
    }
    win.snd.play.disabled = win.snd.stop.disabled = !audio;
    WM.setTitle(win, sndName(win) + ' - Sound');
    sndPaint(win);
  }

  /* lets go of the sound the window is holding */
  function sndDrop(win) {
    if (!win.audio) return;
    win.audio.pause();
    SND.release(win.audio);
    win.audio = null;
  }

  function sndSecs(v) { return (isFinite(v) ? v : 0).toFixed(2) + ' sec.'; }

  /* The length, from the sound once it has loaded and from the file's header before. */
  function sndLength(win) {
    var a = win.audio, w = win.file && win.file.wave;
    if (a && isFinite(a.duration) && a.duration > 0) return a.duration;
    if (!w) return 0;
    if (w.tag === 85) return w.kbps ? w.bytes * 8 / (w.kbps * 1000) : 0;
    var perSec = w.rate * w.channels * (w.bits / 8);
    return perSec ? w.bytes / perSec : 0;
  }

  function sndPaint(win) {
    var a = win.audio, s = win.snd;
    var dur = sndLength(win), at = a ? a.currentTime : 0;
    s.pos.textContent = 'Position:  ' + sndSecs(at);
    s.len.textContent = 'Length:  ' + sndSecs(dur);
    s.fill.style.width = (dur ? Math.min(100, Math.round((at / dur) * 100)) : 0) + '%';
    s.line.classList.toggle('live', !!a && !a.paused);
  }

  function sndFile(id) {
    var win = WM.find(id);
    return [
      { label: '&New', action: function () { sndLoad(win, null, null); } },
      { label: '&Open...', action: function () { sndOpenInto(win); } },
      { label: '&Save', action: function () { if (!sndOnDisk(win)) sndSaveAs(win); } },
      { label: 'Save &As...', action: function () { sndSaveAs(win); } },
      /* nothing in the window changes the sound, so there is never anything to revert */
      { label: '&Revert...', disabled: true },
      '-',
      { label: 'P&roperties', action: function () { sndProperties(win); } },
      '-',
      { label: 'E&xit', action: function () { WM.close(win); } }
    ];
  }

  /* An unchanged sound that is already a file has nothing to write, so Save only does
     anything for a new one, where it becomes Save As. */
  function sndOnDisk(win) {
    return !!(win.file && win.path && FS.resolve(win.path));
  }

  function sndExt(name) {
    var dot = name.lastIndexOf('.');
    return dot > 0 ? name.slice(dot + 1).toLowerCase() : '';
  }

  function sndOpenInto(win) {
    fileDialog({
      mode: 'open',
      path: win.path ? FS.parentPath(win.path) : null,
      exts: SND_EXTS, kind: 'Sounds',
      onPick: function (picked, full) {
        if (SND_EXTS.indexOf(sndExt(picked.name)) < 0) {
          dialog.error('Sound', 'Cannot open ' + picked.name + '.' + '\n' + 'It is not a sound file.');
          return;
        }
        sndLoad(win, picked, full);
      }
    });
  }

  /* Saving a copy makes a file that is the same recording: it points at the same data and
     keeps the same format. A new, empty sound saves as an empty file. */
  function sndSaveAs(win) {
    var ext = win.file ? sndExt(win.file.name) : '';
    if (SND_EXTS.indexOf(ext) < 0) ext = 'wav';
    fileDialog({
      mode: 'save',
      path: win.path ? FS.parentPath(win.path) : null,
      name: win.file ? win.file.name : 'Untitled.' + ext,
      exts: [ext], kind: 'Sounds', defExt: ext,
      onPick: function (existing, full) {
        var name = full.split('\\').pop();
        var dir = FS.parentPath(full);
        var target = existing;
        if (target === win.file) return;
        if (!target) {
          target = FS.file(name, sndExt(name) || ext, 1);
          if (!FS.add(dir, target)) {
            dialog.error('Save As', 'Cannot write to ' + dir + '.');
            return;
          }
        }
        var from = win.file || { empty: true };
        ['src', 'sound', 'wave', 'empty'].forEach(function (k) {
          if (from[k]) target[k] = from[k]; else delete target[k];
        });
        target.size = from.size || 1;
        win.file = target;
        win.path = dir + '\\' + target.name;
        WM.setTitle(win, sndName(win) + ' - Sound');
        EXPLORERS.refreshAll();
      }
    });
  }

  function sndGroup(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* the format line, worded the way the period's recorder words it */
  function sndFormat(w) {
    var NAMES = { 1: 'PCM', 2: 'ADPCM', 3: 'IEEE Float', 6: 'A-Law', 7: 'u-Law',
                  17: 'IMA ADPCM', 85: 'MPEG Layer-3' };
    var parts = [];
    if (w.tag === 85 && w.kbps) parts.push(w.kbps + ' kBit/s');
    if (w.rate) parts.push(sndGroup(w.rate) + ' Hz');
    if (w.bits && w.tag !== 85) parts.push(w.bits + ' Bit');
    parts.push(w.channels === 1 ? 'Mono' : w.channels === 2 ? 'Stereo' : w.channels + ' Channels');
    return (NAMES[w.tag] || 'Unknown') + ' ' + parts.join(', ');
  }

  function sndProperties(win) {
    var f = win.file, w = f && f.wave;
    /* without a header to read, a file is taken to be as big as it says it is; a new
       sound, saved or not, holds nothing */
    var bytes = w ? w.bytes : (f && !f.empty ? (f.size || 0) * 1024 : 0);
    dialog.quiet(sndName(win) + ' Properties',
           'Copyright: No copyright information' +
           '\nLength: ' + sndSecs(sndLength(win)) +
           '\nData size: ' + sndGroup(bytes) + ' bytes' +
           (w ? '\nAudio format: ' + sndFormat(w) : ''),
           { icon: ICON + 'file-sound16.png', symbol: ICON + 'file-sound32.png', width: 400 });
  }

  function injectSoundCss() {
    if (document.getElementById('snd-css')) return;
    var s = document.createElement('style');
    s.id = 'snd-css';
    s.textContent =
      '.snd-wrap{position:absolute;inset:0;display:flex;flex-direction:column;' +
        'padding:6px 8px;gap:4px;background:#D4D0C8}' +
      '.snd-row{display:flex;justify-content:space-between}' +
      /* the wave window: a sunken black panel with a flat trace across it */
      '.snd-scope{flex:1 1 auto;min-height:0;position:relative;background:#000;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      /* the trace is 1px, so its halfway point is rounded down to a whole pixel */
      '.snd-line{position:absolute;left:3px;right:3px;top:50%;top:round(down,50%,1px);height:1px;background:#00FF00}' +
      '.snd-line.live{box-shadow:0 -2px 0 #006000,0 2px 0 #006000}' +
      /* the position bar */
      '.snd-bar{flex:0 0 10px;background:#fff;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.snd-fill{height:100%;background:#0A246A;width:0}' +
      '.snd-btns{flex:0 0 auto;display:flex;gap:6px;justify-content:center}' +
      '.snd-btns button{min-width:56px}';
    document.head.appendChild(s);
  }

  /* ================= Image Viewer ================= */

  /* Shows a picture off the disk at its own size, on a sunken grey field with scroll bars
     when it is bigger than the window, the way the bundled viewer of the period did. A
     placeholder picture, one with no image behind it, says so instead. The window keeps
     the file it is showing and the zoom, so File Open can load another into it. */
  var imgCount = 0;
  var IMG_EXTS = ['bmp', 'png', 'gif', 'jpg', 'jpeg'];
  var IMG_ZOOMS = [0.125, 0.25, 0.5, 1, 2, 4, 8];

  function imageViewer(node, path) {
    imgCount++;
    var id = 'imageview:' + imgCount;

    return WM.open({
      id: id,
      app: 'imageview',
      title: (node ? node.name : 'Untitled') + ' - Image Viewer',
      icon: ICON + 'imgview16.png',
      width: 420, height: 320,
      menu: [
        { label: '&File', items: function () { return imgFile(id); } },
        { label: '&View', items: function () { return imgView(id); } },
        { label: '&Help', items: [
          { label: '&Help Topics', action: function () { helpTopics('imageview'); } },
          '-',
          { label: '&About Image Viewer', action: function () {
            dialog.quiet('Image Viewer', 'Citrouille Image Viewer'); } }
        ] }
      ],
      build: function (body, win) {
        injectImageCss();
        var field = document.createElement('div');
        field.className = 'img-field';
        body.appendChild(field);
        win.field = field;
        win.zoom = 1;
        win.onResize = function () { if (win.zoom === 'fit') imgPaint(win); };
        /* Zoom from the keyboard: + and - step the size, Ctrl+B fits the picture to the
           window and Ctrl+A shows it at its own size, the keys Microsoft's own picture
           viewer used. Either + key, on the keypad or beside Backspace, works. */
        win.accel = function (e) {
          if (!win.img || !win.img.naturalWidth || e.altKey) return false;
          var k = e.key;
          if (!e.ctrlKey && (k === '+' || k === '=' || k === 'Add')) { imgStep(win, 1); return true; }
          if (!e.ctrlKey && (k === '-' || k === 'Subtract')) { imgStep(win, -1); return true; }
          if (e.ctrlKey && !e.shiftKey && (k === 'b' || k === 'B')) { win.zoom = 'fit'; imgPaint(win); return true; }
          if (e.ctrlKey && !e.shiftKey && (k === 'a' || k === 'A')) { win.zoom = 1; imgPaint(win); return true; }
          return false;
        };
        imgLoad(win, node || null, path || null);
      }
    });
  }

  function imgName(win) { return win.file ? win.file.name : 'Untitled'; }

  function imgLoad(win, node, path) {
    win.file = node;
    win.path = path;
    win.img = null;
    var field = win.field;
    field.innerHTML = '';
    WM.setTitle(win, imgName(win) + ' - Image Viewer');
    if (!node) return;
    /* a cursor is drawn from the file js/sysfile.js makes of it */
    var shown = node.src || (window.SYSFILE ? SYSFILE.imageSrc(node) : null);
    if (!shown) {
      field.innerHTML = '<div class="img-none">No preview available.</div>';
      return;
    }
    var im = document.createElement('img');
    im.alt = '';
    im.onerror = function () {
      win.img = null;
      field.innerHTML = '<div class="img-none">Drawing failed.</div>';
    };
    im.onload = function () { imgPaint(win); };
    im.src = shown;
    field.appendChild(im);
    win.img = im;
  }

  /* the scale in force: a step from IMG_ZOOMS, or for Best Fit whatever fits the window */
  function imgScale(win) {
    var im = win.img;
    if (win.zoom !== 'fit') return win.zoom;
    if (!im || !im.naturalWidth) return 1;
    return Math.min((win.field.clientWidth - 2) / im.naturalWidth,
                    (win.field.clientHeight - 2) / im.naturalHeight);
  }

  function imgPaint(win) {
    var im = win.img;
    if (!im || !im.naturalWidth) return;
    var s = imgScale(win);
    im.style.width = Math.max(1, Math.round(im.naturalWidth * s)) + 'px';
    im.style.height = Math.max(1, Math.round(im.naturalHeight * s)) + 'px';
  }

  /* Zoom In and Out step through the fixed levels from wherever the picture is now,
     including from Best Fit */
  function imgStep(win, dir) {
    var s = imgScale(win), next = null;
    IMG_ZOOMS.forEach(function (z) {
      if (dir > 0 && z > s + 1e-6 && next === null) next = z;
      if (dir < 0 && z < s - 1e-6) next = z;
    });
    if (next === null) return;
    win.zoom = next;
    imgPaint(win);
  }

  function imgFile(id) {
    var win = WM.find(id);
    return [
      { label: '&Open...', action: function () { imgOpenInto(win); } },
      { label: 'Save &As...', disabled: !win.file, action: function () { imgSaveAs(win); } },
      '-',
      { label: '&Print...', disabled: !win.file, action: function () { noPrinter('Image Viewer'); } },
      '-',
      { label: 'P&roperties', disabled: !win.file, action: function () { imgProperties(win); } },
      '-',
      { label: 'E&xit', action: function () { WM.close(win); } }
    ];
  }

  function imgView(id) {
    var win = WM.find(id);
    var some = !!(win.img && win.img.naturalWidth);
    var s = imgScale(win);
    return [
      { label: 'Zoom &In', key: '+', disabled: !some || s >= IMG_ZOOMS[IMG_ZOOMS.length - 1] - 1e-6,
        action: function () { imgStep(win, 1); } },
      { label: 'Zoom &Out', key: '-', disabled: !some || s <= IMG_ZOOMS[0] + 1e-6,
        action: function () { imgStep(win, -1); } },
      '-',
      { label: '&Best Fit', key: 'Ctrl+B', checked: win.zoom === 'fit', disabled: !some,
        action: function () { win.zoom = 'fit'; imgPaint(win); } },
      { label: '&Actual Size', key: 'Ctrl+A', checked: win.zoom === 1, disabled: !some,
        action: function () { win.zoom = 1; imgPaint(win); } }
    ];
  }

  function imgOpenInto(win) {
    fileDialog({
      mode: 'open',
      path: win.path ? FS.parentPath(win.path) : ('C:\\My Documents\\My Pictures'),
      exts: IMG_EXTS, kind: 'Pictures',
      onPick: function (picked, full) {
        if (IMG_EXTS.indexOf(FS.extOf(picked.name)) < 0) {
          dialog.error('Image Viewer', 'Cannot open ' + picked.name + '.' + '\n' + 'It is not a picture.');
          return;
        }
        win.zoom = 1;
        imgLoad(win, picked, full);
      }
    });
  }

  /* a saved copy is the same picture under another name, the way Sound's copies are */
  function imgSaveAs(win) {
    var ext = FS.extOf(win.file.name);
    fileDialog({
      mode: 'save',
      path: win.path ? FS.parentPath(win.path) : null,
      name: win.file.name,
      exts: [ext], kind: 'Pictures', defExt: ext,
      onPick: function (existing, full) {
        var name = full.split('\\').pop();
        var dir = FS.parentPath(full);
        var target = existing;
        if (target === win.file) return;
        if (!target) {
          target = FS.file(name, FS.extOf(name) || ext, 1);
          if (!FS.add(dir, target)) {
            dialog.error('Save As', 'Cannot write to ' + dir + '.');
            return;
          }
        }
        if (win.file.src) target.src = win.file.src; else delete target.src;
        target.size = win.file.size || 0;
        win.file = target;
        win.path = dir + '\\' + target.name;
        WM.setTitle(win, imgName(win) + ' - Image Viewer');
        EXPLORERS.refreshAll();
      }
    });
  }

  function imgProperties(win) {
    var f = win.file, im = win.img;
    dialog.quiet(imgName(win) + ' Properties',
           'Type: ' + FS.typeOf(f) +
           (win.path ? '\nLocation: ' + FS.parentPath(win.path) : '') +
           '\nSize: ' + (f.size || 0) + ' KB' +
           (im && im.naturalWidth ? '\nDimensions: ' + im.naturalWidth + ' x ' + im.naturalHeight +
                                    ' pixels' : ''),
           { icon: ICON + 'file-image16.png', symbol: ICON + 'file-image32.png' });
  }

  function injectImageCss() {
    if (document.getElementById('img-css')) return;
    var s = document.createElement('style');
    s.id = 'img-css';
    s.textContent =
      '.img-field{position:absolute;inset:0;overflow:auto;background:#808080;' +
        'display:flex;align-items:safe center;justify-content:safe center;' +
        'border:1px solid transparent;border-image:var(--thin-sunken-edge)}' +
      '.img-field img{display:block;flex:none;image-rendering:pixelated}' +
      '.img-none{color:#fff}';
    document.head.appendChild(s);
  }

  /* ================= dialogs ================= */

  /* A message box, laid out like a real one: the symbol on the left, the text beside it,
     the buttons on their own row. opts.icon sets the title bar icon and opts.symbol the
     large one in the body. opts.buttons is a list of labels; whichever is pressed is
     handed to opts.onPick, and closing by the title bar counts as the last one, which is
     Cancel in a three way prompt. opts.width widens it for longer lines.
     opts.kind is the kind of box, which decides its symbol and the sound it opens with,
     as it does in Windows: 'info' (the default) shows the i and plays Asterisk,
     'warning' the ! and Exclamation, 'error' the X and Critical Stop, and 'question'
     the ? and no sound. 'quiet' is for the windows drawn here as boxes that were not
     message boxes in Windows, such as About boxes, Properties and Confirm File Delete:
     the i and no sound. opts.symbol and opts.icon still set the symbols outright.
     dialog.warning, dialog.error and dialog.quiet are the same call with the kind filled
     in. */
  var dlgCount = 0;
  var DLG_SOUND = { info: 'asterisk', warning: 'exclamation', error: 'critical' };
  var DLG_SYMBOL = { info: 'msg-info', warning: 'msg-warning', error: 'msg-error', question: 'msg-question',
                     quiet: 'msg-info' };
  function dialog(title, text, opts) {
    opts = opts || {};
    var kind = DLG_SYMBOL[opts.kind] ? opts.kind : 'info';
    var sound = DLG_SOUND[kind];
    if (sound) SND.play(sound);
    dlgCount++;
    var id = 'dlg' + dlgCount;
    var labels = opts.buttons || ['OK'];
    var answered = false;

    function answer(which) {
      if (answered) return;
      answered = true;
      var w = WM.find(id);
      if (w) WM.close(w);
      if (opts.onPick) opts.onPick(which);
    }

    return WM.open({
      id: id,
      title: title,
      icon: opts.icon || ICON + DLG_SYMBOL[kind] + '16.png',
      width: opts.width || Math.max(340, 90 + labels.length * 84), height: 148,
      resizable: false, dialog: true,
      onClose: function () {
        if (!answered) {
          answered = true;
          if (opts.onPick) opts.onPick(labels[labels.length - 1]);
        }
      },
      build: function (body, win) {
        var d = document.createElement('div');
        d.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;' +
          'padding:14px 14px 10px;gap:12px';

        var row = document.createElement('div');
        row.style.cssText = 'flex:1 1 auto;display:flex;align-items:flex-start;gap:12px';
        var sym = document.createElement('img');
        sym.src = opts.symbol || (ICON + DLG_SYMBOL[kind] + '32.png');
        sym.style.cssText = 'flex:0 0 32px;width:auto;height:auto';
        var p = document.createElement('div');
        p.style.cssText = 'flex:1 1 auto;white-space:pre-wrap;padding-top:2px';
        p.className = 'dlg-msg';                /* Display Properties' Message Box font */
        p.textContent = text;
        row.appendChild(sym); row.appendChild(p);

        var bar = document.createElement('div');
        bar.style.cssText = 'flex:0 0 auto;display:flex;justify-content:center;gap:8px';
        var first = null;
        labels.forEach(function (label) {
          var b = document.createElement('button');
          b.className = 'w2k';
          b.appendChild(document.createElement('span')).textContent = label;
          b.onclick = function () { answer(label); };
          bar.appendChild(b);
          if (!first) first = b;
        });

        d.appendChild(row); d.appendChild(bar);
        body.appendChild(d);
        /* Enter is the first button. Escape is Cancel when there is one, and OK in a box
           that has only OK; a Yes or No question gives Escape no answer and ignores it,
           which is what the real message box does. */
        win.defButton = first;
        win.onEscape = function () {
          if (labels.indexOf('Cancel') >= 0) answer('Cancel');
          else if (labels.length === 1 && labels[0] === 'OK') answer('OK');
        };
        setTimeout(function () { if (first) first.focus(); }, 20);
      }
    });
  }
  function kindOfBox(kind) {
    return function (title, text, opts) {
      opts = opts || {};
      opts.kind = kind;
      return dialog(title, text, opts);
    };
  }
  dialog.warning = kindOfBox('warning');
  dialog.error = kindOfBox('error');
  dialog.quiet = kindOfBox('quiet');

  /* ================= the file dialog ================= */

  /* Open and Save As. A folder to look in, the files that match, and a name to use. It is
     the same window either way; only the wording and what pressing the button means
     differ, which is how the real pair work. opts.exts and opts.kind give the first entry
     under Files of type, "Text Documents (*.txt)" say; All Files always follows it, and
     picking it lists everything. opts.defExt is put on a name typed without one. */
  var fileDlgCount = 0;
  function fileDialog(opts) {
    opts = opts || {};
    var save = opts.mode === 'save';
    fileDlgCount++;
    var id = 'filedlg' + fileDlgCount;
    var filters = [];
    if (opts.exts) filters.push({ label: opts.kind || 'Text Documents', exts: opts.exts });
    filters.push({ label: 'All Files', exts: null });
    var filter = filters[0];
    var exts = filter.exts;                   /* null shows everything */
    var here = opts.path || ('C:' + '\\' + 'My Documents');
    if (!FS.resolve(here)) here = 'C:';

    function filterText(f) {
      return f.label + ' (' + (f.exts ? '*.' + f.exts.join(';*.') : '*.*') + ')';
    }

    return WM.open({
      id: id,
      title: save ? 'Save As' : 'Open',
      icon: ICON + 'file-explorer16.png',
      width: 372, height: 268,
      resizable: false, dialog: true,
      build: function (body) {
        injectFileDlgCss();
        var el = document.createElement('div');
        el.className = 'fd-wrap';
        el.innerHTML =
          '<div class="fd-top"><span class="fd-label"></span>' +
          '<input class="fd-where" spellcheck="false" readonly>' +
          '<button class="w2k fd-up"><span>Up</span></button></div>' +
          '<div class="fd-list"></div>' +
          '<div class="fd-row"><span class="fd-nlabel">File name:</span>' +
          '<input class="fd-name" spellcheck="false">' +
          '<button class="w2k fd-go"><span></span></button></div>' +
          '<div class="fd-row"><span class="fd-nlabel">Files of type:</span>' +
          '<div class="fd-combo"><span class="fd-kind"></span><button class="fd-drop"></button></div>' +
          '<button class="w2k fd-cancel"><span>Cancel</span></button></div>';
        body.appendChild(el);

        var list = el.querySelector('.fd-list');
        var where = el.querySelector('.fd-where');
        var nameEl = el.querySelector('.fd-name');
        el.querySelector('.fd-label').textContent = save ? 'Save in:' : 'Look in:';
        el.querySelector('.fd-go span').textContent = save ? 'Save' : 'Open';
        nameEl.value = opts.name || '';

        /* Files of type is a drop-down list: pressing it opens the list under it, and
           picking an entry lists the folder again through that filter. */
        var combo = el.querySelector('.fd-combo');
        var kindEl = el.querySelector('.fd-kind');
        var pop = null;
        function showKind() { kindEl.textContent = filterText(filter); }
        /* the list's own scroll bar counts as the list (see js/scrollbars.js) */
        function outside(e) {
          var t = SCROLLBARS.owner(e.target);
          if (pop && !pop.contains(t) && !combo.contains(t)) closePop();
        }
        function closePop() {
          if (!pop) return;
          pop.remove();
          pop = null;
          document.removeEventListener('mousedown', outside, true);
        }
        combo.onmousedown = function (e) {
          e.preventDefault();
          if (pop) { closePop(); return; }
          /* the list hangs below the field and may run past the bottom of the dialog, so
             it lives on the screen, the way menus do, rather than inside the window */
          var scr = document.getElementById('screen');
          var sr = scr.getBoundingClientRect(), cr = combo.getBoundingClientRect();
          var k = sr.width / SCREEN.w;
          pop = document.createElement('div');
          pop.className = 'fd-pop';
          pop.style.left = Math.round((cr.left - sr.left) / k) + 'px';
          pop.style.top = Math.round((cr.bottom - sr.top) / k) + 'px';
          pop.style.width = Math.round(cr.width / k) + 'px';
          filters.forEach(function (f) {
            var r = document.createElement('div');
            r.className = 'fd-opt' + (f === filter ? ' sel' : '');
            r.textContent = filterText(f);
            r.onmouseenter = function () {
              pop.querySelectorAll('.fd-opt').forEach(function (x) { x.classList.remove('sel'); });
              r.classList.add('sel');
            };
            r.onmousedown = function (ev) {
              ev.preventDefault();
              filter = f;
              exts = f.exts;
              showKind();
              closePop();
              render();
            };
            pop.appendChild(r);
          });
          pop._close = closePop;            /* Escape shuts it, as it does a real list */
          scr.appendChild(pop);
          /* a long list opens scrolled so the current choice is its top row */
          var cur = pop.querySelector('.sel');
          if (cur && cur.offsetTop + cur.offsetHeight > pop.clientHeight) pop.scrollTop = cur.offsetTop;
          document.addEventListener('mousedown', outside, true);
        };
        showKind();

        function matches(node) {
          if (node.type === 'folder') return true;
          if (!exts) return true;
          var dot = node.name.lastIndexOf('.');
          return dot > 0 && exts.indexOf(node.name.slice(dot + 1).toLowerCase()) >= 0;
        }

        function render() {
          where.value = here;
          list.innerHTML = '';
          var folder = FS.resolve(here);
          if (!folder || folder.type !== 'folder') return;
          FS.sortChildren(folder.children).filter(matches).forEach(function (node) {
            var d = document.createElement('div');
            d.className = 'fd-item' + (FS.isHidden(node) ? ' ghost' : '');
            var im = document.createElement('img');
            im.src = FS.iconFor(node); im.alt = '';
            var sp = document.createElement('span');
            LANG.name(sp, node.name, node);
            d.appendChild(im); d.appendChild(sp);
            d.onmousedown = function () {
              list.querySelectorAll('.fd-item.sel').forEach(function (x) { x.classList.remove('sel'); });
              d.classList.add('sel');
              if (node.type === 'file') nameEl.value = node.name;
            };
            d.ondblclick = function () {
              if (node.type === 'folder') { here = here + '\\' + node.name; render(); return; }
              nameEl.value = node.name;
              commit();
            };
            list.appendChild(d);
          });
        }

        function upOne() {
          var up = FS.parentPath(here);
          if (up) { here = up; render(); }
        }
        el.querySelector('.fd-up').onclick = upOne;

        /* The list takes the keyboard once it is clicked or tabbed to: the arrows, Home and
           End move the selection, Enter opens the folder or the file that is picked, and
           Backspace goes up a folder. In the File name box Backspace is only a key. */
        list.tabIndex = 0;
        list._keys = ['Enter', 'Backspace', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
        list.addEventListener('keydown', function (e) {
          var k = e.key;
          if (list._keys.indexOf(k) < 0 || e.altKey || e.ctrlKey) return;
          e.preventDefault();
          e.stopPropagation();
          var rows = Array.prototype.slice.call(list.querySelectorAll('.fd-item'));
          var cur = list.querySelector('.fd-item.sel'), i = rows.indexOf(cur);
          if (k === 'Backspace') { upOne(); return; }
          if (k === 'Enter') { if (cur) cur.ondblclick(); else commit(); return; }
          if (!rows.length) return;
          var j = k === 'Home' ? 0 : k === 'End' ? rows.length - 1
                : i < 0 ? 0 : Math.max(0, Math.min(rows.length - 1, i + (k === 'ArrowDown' ? 1 : -1)));
          rows[j].onmousedown();
          rows[j].scrollIntoView({ block: 'nearest' });
        });

        function commit() {
          var name = nameEl.value.trim();
          if (!name) return;
          var full = here + '\\' + name;
          var node = FS.resolve(full);
          if (node && node.type === 'folder') { here = full; render(); return; }
          if (save && opts.defExt && name.indexOf('.') < 0) {
            name += '.' + opts.defExt;
            full = here + '\\' + name;
            node = FS.resolve(full);
          }

          if (!save) {
            if (!node) {
              dialog.warning('Open', 'Cannot find the file "' + name + '".' + '\n' +
                     'Check the file name and try again.');
              return;
            }
            WM.close(WM.find(id));
            if (opts.onPick) opts.onPick(node, full);
            return;
          }

          if (node) {
            dialog.warning('Save As', name + ' already exists.' + '\n' + 'Do you want to replace it?',
                   { buttons: ['Yes', 'No'], onPick: function (a) {
                     if (a !== 'Yes') return;
                     WM.close(WM.find(id));
                     if (opts.onPick) opts.onPick(node, full);
                   } });
            return;
          }
          WM.close(WM.find(id));
          if (opts.onPick) opts.onPick(null, full);
        }

        el.querySelector('.fd-go').onclick = commit;
        el.querySelector('.fd-cancel').onclick = function () { WM.close(WM.find(id)); };
        /* Enter presses Open or Save, the default button, as in any dialog */
        nameEl.onkeydown = function (e) { e.stopPropagation(); };

        render();
        setTimeout(function () { nameEl.focus(); nameEl.select(); }, 20);
      }
    });
  }

  function injectFileDlgCss() {
    if (document.getElementById('fd-css')) return;
    var s = document.createElement('style');
    s.id = 'fd-css';
    s.textContent =
      '.fd-wrap{position:absolute;inset:0;display:flex;flex-direction:column;' +
        'padding:8px;gap:6px;background:#D4D0C8}' +
      '.fd-top{display:flex;align-items:center;gap:6px}' +
      /* The labels share rows with 21px buttons and 19px fields, so each is a 15px box
         with its text at the top: odd like them, it centres on a whole pixel, and its
         text lands level with the text in the field. The fields hold their text 2px
         down, like a .w2k-field. */
      '.fd-label{flex:0 0 auto;line-height:14px;padding-bottom:1px}' +
      '.fd-where{flex:1 1 auto;min-width:0;height:19px;padding:2px 4px 3px;line-height:14px;background:#fff;' +
        'border:0;outline:0;font:inherit;color:#000;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.fd-list{flex:1 1 auto;min-height:0;background:#fff;overflow:auto;padding:1px;outline:0;' +
        'display:flex;flex-direction:column;align-content:flex-start;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.fd-item{display:flex;align-items:center;gap:4px;padding:1px 3px;cursor:default}' +
      '.fd-item img{width:auto;height:auto;max-width:16px;max-height:16px;flex:0 0 16px}' +
      '.fd-item.sel{background:#0A246A;color:#fff}' +
      '.fd-row{display:flex;align-items:center;gap:6px}' +
      '.fd-nlabel{flex:0 0 74px;line-height:14px;padding-bottom:1px}' +
      '.fd-name{flex:1 1 auto;min-width:0;height:19px;padding:2px 4px 3px;line-height:14px;background:#fff;' +
        'border:0;outline:0;font:inherit;color:#000;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.fd-row button{flex:0 0 68px}' +
      /* the drop-down list: a sunken field with its arrow button inside the frame */
      '.fd-combo{flex:1 1 auto;min-width:0;height:19px;display:flex;align-items:center;' +
        'padding:0 2px 0 4px;background:#fff;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.fd-kind{flex:1 1 auto;min-width:0;overflow:hidden;white-space:nowrap;line-height:14px;padding-bottom:1px}' +
      '.fd-row .fd-drop{flex:0 0 16px;height:15px;border:0;padding:0;cursor:default;' +
        'background:#D4D0C8 ' + DROP_ARROW + ' no-repeat 4px 5px;' +
        'box-shadow:inset -1px -1px 0 #404040,inset 1px 1px 0 #D4D0C8,' +
        'inset -2px -2px 0 #808080,inset 2px 2px 0 #fff}' +
      /* at most eight whole 16px rows, the rest scrolled, like .sh-pop in win2k.css */
      '.fd-pop{position:absolute;z-index:7000;background:#fff;border:1px solid #000;padding:0;' +
        'max-height:calc(8 * 16px + 2px);overflow-y:auto;overflow-x:hidden}' +
      '.fd-opt{padding:1px 3px;white-space:nowrap;overflow:hidden;line-height:14px}' +
      '.fd-opt.sel{background:#0A246A;color:#fff}';
    document.head.appendChild(s);
  }


  /* ================= registry ================= */

  /* The single source of truth for what is installed.
       label    shown on the desktop, in the Start menu and as the Program Files folder
       icon     32px, for the desktop and the Start menu
       icon16   16px, for title bars, taskbar buttons, quick launch and Explorer
       exe      its file on disk; omit it for a namespace like My Computer
       system   part of the shell, so its exe lives in C:\Citrouille
       comment  the description a shortcut to it shows when pointed at
       desktop / start / quick   where it appears
     Add an entry and it shows up in all of those places at once; remove one and it
     disappears from all of them. Nothing else needs editing. */
  var registry = {
    'file-explorer': {
      label: 'File Explorer',
      icon: ICON + 'file-explorer.png', icon16: ICON + 'file-explorer16.png',
      icon24: ICON + 'file-explorer24.png',
      exe: 'explorer.exe', size: 236, system: true,
      desktop: true, start: true, quick: true, group: 'Accessories',
      run: function () { return explorer('C:', 'explorer:main', 'Local Disk (C:)', ICON + 'file-explorer16.png'); }
    },
    'my-computer': {
      label: 'My Computer',
      icon: ICON + 'my-computer.png', icon16: ICON + 'my-computer16.png',
      icon24: ICON + 'my-computer24.png',
      comment: 'Displays the files and folders on your computer',
      desktop: true, start: true,
      run: function () {
        return explorer('', 'explorer:mycomputer', 'My Computer', ICON + 'my-computer16.png', 'my-computer');
      }
    },
    /* A namespace like My Computer, but one that maps onto a real folder: C:\Recycled.
       icon/icon16 are the empty bin and iconFull/iconFull16 the full one; FS swaps
       between them on every change, so the picture always matches the contents. */
    'recycle-bin': {
      label: 'Recycle Bin',
      icon:     ICON + 'recycle-empty.png', icon16:     ICON + 'recycle-empty16.png',
      iconFull: ICON + 'recycle-full.png',  iconFull16: ICON + 'recycle-full16.png',
      icon24:   ICON + 'recycle-empty24.png', iconFull24: ICON + 'recycle-full24.png',
      comment: 'Contains the files and folders that you have deleted',
      desktop: true,
      run: function () {
        return explorer(FS.RECYCLED, 'explorer:recycled', 'Recycle Bin',
                        FS.iconForPath(FS.RECYCLED), 'recycle-bin');
      }
    },
    /* the handler for wave files, opened the same way a document opens Notepad */
    'sound': {
      label: 'Sound',
      icon: ICON + 'file-sound32.png', icon16: ICON + 'file-sound16.png',
      exe: 'sndrec.exe', size: 64, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Entertainment',
      comment: 'Plays sound files',
      run: function (node, path, opts) { return soundPlayer(node, path, opts); }
    },

    /* the handler for pictures: .bmp, .png, .gif and .jpg */
    'imageview': {
      label: 'Image Viewer',
      icon: ICON + 'imgview32.png', icon16: ICON + 'imgview16.png',
      exe: 'imgview.exe', size: 96, group: 'Accessories',
      comment: 'Displays pictures',
      run: function (node, path) { return imageViewer(node, path); }
    },

    /* the handler for text files. No desktop, Start or quick launch entry, the same as an
       accessory you reach by opening a document rather than by launching it. */
    'notepad': {
      label: 'Notepad',
      /* the Citrouille version of the icon, off the quick launch strip in the artwork,
         rather than the Windows 98 one. The 32px is the same picture in the same
         palette, so a shortcut to it on the desktop is drawn at full size. */
      icon: 'assets/ui/ql-notes32.png', icon16: 'assets/ui/ql-notes.png',
      icon24: 'assets/ui/ql-notes24.png',
      exe: 'notepad.exe', size: 52, dir: 'C:\\Citrouille\\System', copies: ['C:\\Citrouille'], group: 'Accessories',
      comment: 'Creates and edits text files using basic text formatting',
      run: function (node, path) { return notepad(node, path); }
    },

    /* opened from the taskbar's menu; like the real one it has no Start menu entry */
    'taskmgr': {
      label: 'Task Manager',
      icon: ICON + 'taskmgr32.png', icon16: ICON + 'taskmgr16.png',
      exe: 'taskmgr.exe', size: 108, dir: 'C:\\Citrouille\\System',
      run: function () { return SHELL.taskManager(); }
    }
  };

  /* returns the window it opened, so a caller can act on it. opts carries a verb's own
     wishes, such as Open on a sound, which loads it without playing it. */
  function run(id, node, path, opts) {
    var a = registry[id];
    if (!a) return null;
    /* Opening a document, a shortcut or a name in the Run box finds the program by where
       it was installed. If its file has been deleted, renamed or moved, it cannot start. */
    if (!(opts && opts.direct) && !installed(id)) {
      dialog.error(node ? node.name : a.exe,
             'Cannot find the file \'' + exePath(id) + '\' (or one of its components). Make sure ' +
             'the path and file name are correct and that all required libraries are available.',
             { width: 420 });
      return null;
    }
    return a.run(node, path, opts);
  }

  FS.addBusy(function () {
    var out = [];
    WM.list.forEach(function (w) { var p = w.app && exePath(w.app); if (p) out.push(p); });
    return out;
  });

  /* Where a program's file belongs: C:\Citrouille for the system's own programs and a
     folder under Program Files for the rest, which is where syncApps puts them. A program
     with no file, such as My Computer, is always there. */
  function exePath(id) {
    var a = registry[id];
    if (!a || !a.exe) return null;
    if (a.dir) return a.dir + '\\' + a.exe;
    return a.system ? 'C:\\Citrouille\\' + a.exe
                    : 'C:\\Program Files\\' + a.label.replace('\n', ' ') + '\\' + a.exe;
  }
  function installed(id) {
    if (!registry[id]) return false;
    var p = exePath(id);
    if (!p) return true;
    var n = FS.resolve(p);
    return !!(n && n.app === id);
  }

  /* ids in registry order, filtered by one of the flags above */
  function listBy(flag) {
    return Object.keys(registry).filter(function (id) { return registry[id][flag]; });
  }

  return {
    registry: registry, run: run, listBy: listBy, installed: installed, exePath: exePath,
    dialog: dialog, explorer: explorer, explore: explore, openNode: openNode, infoTip: infoTip,
    fileDialog: fileDialog, noPrinter: noPrinter, helpTopics: helpTopics, fileText: fileText,
    /* the machine's own clipboard for text, shared by Notepad and every text box */
    getClip: function () { return padClip; },
    setClip: function (s) { padClip = String(s || ''); }
  };
})();

function dialog(t, m, o) { return APPS.dialog(t, m, o); }
