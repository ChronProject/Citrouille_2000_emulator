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

  /* address bar patterns: a trailing separator, the My Computer name, a bare drive */
  var TRAILING   = new RegExp('[\\\\/]+$');
  var MYCOMPUTER = /^my computer$/i;
  var DRIVE      = /^[a-z]:$/i;


  /* ================= Explorer ================= */

  function explorer(path, id, title, icon, appId) {
    var wid = id || ('explorer:' + path);
    var w = WM.find(wid);
    if (w) { WM.restore(w); WM.focus(w); return w; }

    var state = { path: path || '', view: 'small', sel: {}, anchor: -1 };
    var cleanups = [];      /* drop targets for the rows on show, replaced every render */
    var winDrops = [];      /* drop targets that last as long as the window */


    return WM.open({
      id: wid,
      app: appId || 'file-explorer',
      title: title || 'My Computer',
      icon: icon || (ICON + 'my-computer.png'),
      width: 480, height: 340,
      minWidth: 260, minHeight: 180,
      onClose: function () {
        cleanups.concat(winDrops).forEach(function (f) { f(); });
        EXPLORERS.remove(wid);
      },
      /* Each menu is built when it drops, so what is greyed always reflects the
         selection and the clipboard at that moment. */
      menu: [
        { label: 'File', items: function () { return state.fileItems(); } },
        { label: 'Edit', items: function () { return state.editItems(); } },
        { label: 'View', items: function () { return state.viewItems(); } },
        { label: 'Help', items: function () { return state.helpItems(); } }
      ],
      build: function (body, win) {
        injectExplorerCss();
        var el = document.createElement('div');
        el.className = 'ex-wrap';
        el.innerHTML =
          '<div class="ex-bar"><button class="ex-up">Up</button>' +
          '<input class="ex-path" spellcheck="false"></div>' +
          '<div class="ex-list"></div>' +
          '<div class="statusbar"><span class="grow ex-count"></span><span class="ex-free">Citrouille</span></div>';
        body.appendChild(el);

        var list = el.querySelector('.ex-list');
        var pathEl = el.querySelector('.ex-path');
        var countEl = el.querySelector('.ex-count');

        var upBtn = el.querySelector('.ex-up');
        upBtn.onclick = function () {
          if (!state.path) return;
          go(FS.parentPath(state.path));
        };
        /* dropping on Up moves the file up a level, the same as it does in the real shell */
        winDrops.push(DRAG.target(
          upBtn,
          function () { return !!FS.parentPath(state.path); },
          function (item) {
            if (FS.move(item.path, FS.parentPath(state.path))) EXPLORERS.refreshAll();
          }
        ));


        /* The address bar is typed into like the real one: Enter goes there, Escape puts
           the current location back. Anything that does not resolve says so and stays. */
        pathEl.onkeydown = function (ev) {
          ev.stopPropagation();
          if (ev.key === 'Escape') { showPath(); pathEl.blur(); return; }
          if (ev.key !== 'Enter') return;
          var want = pathEl.value.trim().replace(TRAILING, '');
          if (!want || MYCOMPUTER.test(want)) { go(''); return; }
          if (DRIVE.test(want)) want = want.toUpperCase();   /* a bare drive means its root */
          if (FS.resolve(want)) { go(want); return; }
          dialog('Citrouille',
                 'Citrouille cannot find "' + pathEl.value.trim() + '". Check the spelling ' +
                 'and try again.');
          showPath();
        };
        pathEl.onmousedown = function (ev) { ev.stopPropagation(); };
        pathEl.onblur = function () { showPath(); };

        /* The View menu, rebuilt whenever it drops so the mark sits on the view that is
           actually in force. Details is not written yet. */
        function viewItems() {
          return [
            { label: 'Large Icons', checked: state.view === 'large',
              action: function () { setView('large'); } },
            { label: 'Small Icons', checked: state.view === 'small',
              action: function () { setView('small'); } },
            '-',
            { label: 'Details', disabled: true },
            '-',
            { label: 'Arrange Icons', disabled: true },
            { label: 'Line up Icons', disabled: true },
            '-',
            { label: 'Refresh', action: function () { render(); } }
          ];
        }

        function setView(v) {
          if (state.view === v) return;
          state.view = v;
          render();
        }

        function fileItems() {
          var picked = selected();
          var many = picked.length > 1;
          var out = [];
          if (state.path) {
            out.push({ label: 'New', items: [
              { label: 'Folder', icon: ICON + 'folder16.png',
                action: function () { newItem('folder'); } },
              { label: 'Text Document', icon: ICON + 'file-text16.png',
                action: function () { newItem('txt'); } }
            ] });
            out.push('-');
          }
          out.push({ label: 'Open', disabled: picked.length !== 1,
                     action: function () { openItem(picked[0]); } });
          if (state.path) {
            out.push({ label: 'Delete', disabled: !picked.length, action: deleteSelection });
            out.push({ label: 'Rename', disabled: picked.length !== 1, action: renameSelection });
          }
          out.push('-');
          out.push({ label: 'Properties', action: propertiesOf });
          out.push('-');
          out.push({ label: 'Close', action: function () { WM.close(WM.find(wid)); } });
          return out;
        }

        function editItems() {
          var picked = selected().length;
          return [
            { label: 'Undo', disabled: true },
            '-',
            { label: 'Cut', disabled: !picked || !state.path,
              action: function () { FS.setClip(selectedPaths(), 'cut'); } },
            { label: 'Copy', disabled: !picked || !state.path,
              action: function () { FS.setClip(selectedPaths(), 'copy'); } },
            { label: 'Paste', disabled: !FS.canPaste(state.path),
              action: function () { if (FS.paste(state.path)) EXPLORERS.refreshAll(); } },
            '-',
            { label: 'Select All', disabled: !shown.length, action: selectAll },
            { label: 'Invert Selection', disabled: !shown.length, action: invertSelection }
          ];
        }

        function helpItems() {
          return [
            { label: 'Help Topics', icon: ICON + 'sm-help16.png', action: function () {
              dialog('Citrouille Help', 'Help is not installed.'); } },
            '-',
            { label: 'About Citrouille Explorer', action: function () {
              dialog('About Citrouille Explorer',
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

        function openItem(it) {
          if (it.node.type === 'folder') { go(it.path); return; }
          /* a shortcut or an executable starts its program empty, it is not a document */
          if (it.node.app) { run(it.node.app); return; }
          var opener = FS.openerFor(it.node);        /* its association */
          if (opener) { run(opener, it.node, it.path); return; }
          dialog('Citrouille', 'No program is associated with "' + it.node.name + '".');
        }

        /* ---- the things the menus do ---- */

        function deleteSelection() {
          var paths = selectedPaths();
          if (!paths.length) return;
          paths.forEach(function (p) { FS.recycleAt(p); });
          state.sel = {};
          EXPLORERS.refreshAll();
        }

        function renameSelection() {
          var one = selected()[0];
          if (one) beginRename(one.el, one);
        }

        function propertiesOf() {
          var picked = selected();
          if (picked.length > 1) {
            var kb = FS.totalSize(picked.map(function (i) { return i.node; }));
            dialog(picked.length + ' items Properties',
                   'Type: Multiple' +
                   '\nLocation: ' + (state.path || 'My Computer') +
                   '\nSize: ' + kb + ' KB');
            return;
          }
          var it = picked[0];
          if (it) {
            dialog(it.name + ' Properties',
                   'Type: ' + FS.typeOf(it.node) +
                   '\nLocation: ' + (FS.parentPath(it.path) || 'My Computer') +
                   (it.node.type === 'file' ? '\nSize: ' + (it.node.size || 0) + ' KB' : ''),
                   { icon: it.icon });
            return;
          }
          var here = state.path ? FS.resolve(state.path) : null;
          dialog((here ? here.name : 'My Computer') + ' Properties',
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
          var out = [{ label: 'Open', disabled: many, action: function () { openItem(it); } }];
          if (state.path) {
            out.push('-');
            out.push({ label: 'Cut',
              action: function () { FS.setClip(selectedPaths(), 'cut'); } });
            out.push({ label: 'Copy',
              action: function () { FS.setClip(selectedPaths(), 'copy'); } });
            out.push('-');
            out.push({ label: 'Delete', action: deleteSelection });
            out.push({ label: 'Rename', disabled: many, action: renameSelection });
          }
          out.push('-');
          out.push({ label: 'Properties', action: propertiesOf });
          return out;
        }

        function showPath() {

          pathEl.value = state.path || 'My Computer';
        }

        function go(p) {

          state.path = p;
          render();
        }

        function render() {
          cleanups.forEach(function (f) { f(); });
          cleanups = [];
          /* if the folder we were in has been moved or deleted, fall back to the
             nearest one that still exists, the way Explorer does */
          while (state.path && !FS.resolve(state.path)) state.path = FS.parentPath(state.path);
          list.innerHTML = '';
          /* the pane carries the view, so the layout follows the chosen icon size */
          list.className = 'ex-list' + (state.view === 'large' ? ' large' : '');
          var items;
          /* the window icon follows the location, the way Explorer's does, so the same
             folder always shows the same icon however you got there */
          WM.setIcon(win, FS.iconForPath(state.path));
          if (!state.path) {
            showPath();
            WM.setTitle(win, 'My Computer');
            items = FS.drives().map(function (d) {
              return { name: d.name, node: d.node, path: d.key,
                       icon: FS.iconForPath(d.key, state.view === 'large') };
            });
          } else {
            var node = FS.resolve(state.path);
            showPath();
            /* the bin is titled by what it is, not by the folder it happens to live in */
            WM.setTitle(win, state.path === FS.RECYCLED ? 'Recycle Bin'
                                                        : (node ? node.name : state.path));
            if (!node || node.type !== 'folder') { items = []; }
            else items = FS.sortChildren(node.children).map(function (c) {
              return { name: c.name, node: c, path: state.path + '\\' + c.name,
                       icon: state.view === 'large' ? FS.largeIconFor(c) : FS.iconFor(c) };
            });
          }

          /* Selection is a set of names, so it survives a redraw. Plain click picks one,
             ctrl-click adds or removes, shift-click takes the run from the last anchor:
             the same three gestures the real list uses. */
          items.forEach(function (it, index) {
            var d = document.createElement('div');
            d.className = 'ex-item' + (state.sel[it.name] ? ' sel' : '');
            var im = document.createElement('img'); im.src = it.icon; im.alt = '';
            var sp = document.createElement('span'); sp.textContent = it.name;
            if (state.view === 'large') {
              var band = document.createElement('div');
              band.className = 'exicon';
              band.appendChild(im);
              d.appendChild(band);
            } else {
              d.appendChild(im);
            }
            d.appendChild(sp);

            d.ondblclick = function () { openItem(it); };

            d.onmousedown = function (e) {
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
                function (item) { return item.path !== it.path; },
                function (item) {
                  if (FS.move(item.path, it.path)) EXPLORERS.refreshAll();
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

        /* a press on the empty part of the pane drops the selection */
        list.onmousedown = function (e) {
          if (e.target === list) clearSelection();
        };

        /* Right-clicking the empty part of the window. Inside the bin that is where
           Empty Recycle Bin lives; everywhere else it is the ordinary folder menu. */
        list.oncontextmenu = function (e) {
          if (e.target !== list) return;         /* a row handles its own */
          e.preventDefault();
          e.stopPropagation();
          list.querySelectorAll('.ex-item.sel').forEach(function (x) { x.classList.remove('sel'); });
          var p = DRAG.toScreen(e);

          if (state.path === FS.RECYCLED) {
            Menu.show(p.x, p.y, [{
              label: 'Empty Recycle Bin',
              disabled: FS.recycleCount() === 0,
              action: function () { FS.emptyRecycle(); EXPLORERS.refreshAll(); }
            }]);
            return;
          }

          if (!state.path) {                     /* My Computer has no folder to act on */
            Menu.show(p.x, p.y, [
              { label: 'Refresh', action: function () { render(); } },
              '-',
              { label: 'Properties', action: function () {
                dialog('System Properties', 'Citrouille Tarte 2000'); } }
            ]);
            return;
          }

          Menu.show(p.x, p.y, [
            { label: 'View', items: viewItems() },
            { label: 'Arrange Icons', disabled: true },
            { label: 'Refresh', action: function () { render(); } },
            '-',
            { label: 'Paste',
              disabled: !FS.canPaste(state.path),
              action: function () { if (FS.paste(state.path)) EXPLORERS.refreshAll(); } },
            '-',
            { label: 'New', items: [
              { label: 'Folder', icon: ICON + 'folder16.png',
                action: function () { newItem('folder'); } },
              { label: 'Text Document', icon: ICON + 'file-text16.png',
                action: function () { newItem('txt'); } }
            ] },
            '-',
            { label: 'Properties', action: propertiesOf }
          ]);
        };

        /* Inline renaming, the way the shell does it: the label turns into a field,
           Enter commits, Escape or clicking away cancels. */
        function beginRename(row, it) {
          var span = row.querySelector('span');
          if (!span || row.querySelector('input')) return;
          var input = document.createElement('input');
          input.className = 'ex-rename';
          input.value = it.name;
          span.style.display = 'none';
          row.appendChild(input);
          input.focus();
          /* the stem is selected but the extension is not, same as Explorer */
          var dot = it.node.type === 'file' ? it.name.lastIndexOf('.') : -1;
          input.setSelectionRange(0, dot > 0 ? dot : it.name.length);

          var done = false;
          function finish(commit) {
            if (done) return;
            done = true;
            var name = input.value;
            input.remove();
            span.style.display = '';
            if (commit && name !== it.name) {
              if (!FS.rename(it.path, name)) {
                dialog('Rename', 'Cannot rename "' + it.name + '": a file with that name ' +
                       'already exists, or the name contains a character that is not allowed.',
                       { symbol: ICON + 'msg-info32.png' });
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
          input.oncontextmenu = function (ev) { ev.stopPropagation(); };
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
            if (FS.move(item.path, state.path)) EXPLORERS.refreshAll();
          }
        ));

        EXPLORERS.add(wid, render);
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
      '.ex-bar{flex:0 0 22px;display:flex;align-items:center;gap:4px;padding:1px 2px}' +
      '.ex-bar button{height:19px;border:0;background:#D4D0C8;cursor:default;font:inherit;padding:0 8px;' +
        'box-shadow:inset -1px -1px 0 #404040,inset 1px 1px 0 #fff,' +
        'inset -2px -2px 0 #808080,inset 2px 2px 0 #D4D0C8}' +
      /* the address bar is a field, but it keeps the shell's own face and the same
         sunken frame it had as a label */
      '.ex-path{flex:1 1 auto;min-width:0;height:19px;padding:0 4px;background:#fff;' +
        'border:0;outline:0;font:inherit;color:#000;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.ex-path::selection{background:#0A246A;color:#fff}' +
      '.ex-list{flex:1 1 auto;min-height:0;margin:0 2px;background:#fff;overflow:auto;padding:4px;' +
        'display:flex;flex-wrap:wrap;align-content:flex-start;gap:2px;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.ex-item{width:96px;display:flex;align-items:center;gap:4px;padding:2px 3px;cursor:default}' +
      '.ex-item img{width:auto;height:auto;max-width:16px;max-height:16px;flex:0 0 16px}' +
      '.ex-item span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.ex-item.sel{background:#0A246A;color:#fff}' +
      /* large icons: the picture sits above a centred label, the way Explorer draws it */
      '.ex-list.large{gap:0;align-content:flex-start}' +
      '.ex-list.large .ex-item{width:76px;flex-direction:column;align-items:center;gap:2px;' +
        'padding:4px 1px 3px;text-align:center}' +
      '.ex-list.large .ex-item .exicon{height:34px;display:flex;align-items:flex-end;' +
        'justify-content:center}' +
      '.ex-list.large .ex-item img{max-width:32px;max-height:34px;flex:0 0 auto}' +
      '.ex-list.large .ex-item span{white-space:normal;word-wrap:break-word;max-width:72px;' +
        'line-height:12px;text-overflow:clip}' +
      '.ex-list.large .ex-item.sel span{background:#0A246A;color:#fff}' +
      '.ex-list.large .ex-item.sel{background:none;color:inherit}' +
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

  /* the text a file shows when it is opened as text */
  function fileText(node) {
    if (!node) return '';
    if (typeof node.body === 'string' && node.body.length) return node.body;
    if (FS.isBinary(node)) return mojibake(node);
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
        { label: 'File', items: function () { return padFile(id); } },
        { label: 'Edit', items: function () { return padEdit(id); } },
        { label: 'Help', items: [
          { label: 'About Notepad', action: function () {
            dialog('About Notepad', 'Citrouille Notepad' + '\n' + 'Citrouille Tarte 2000'); } }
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
          'outline:0;padding:2px 3px;font-size:12px;line-height:14px;' +
          'font-family:"Citrouille Mono",monospace;white-space:pre;overflow:auto;' +
          'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
          'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8';
        body.appendChild(ta);

        win.pad = ta;
        win.file = node || null;
        win.path = path || null;
        win.dirty = false;
        win.wrap = false;
        ta.value = fileText(node);

        ta.addEventListener('input', function () { padTouch(win); });
        /* the shell listens for keys, so what is typed here stays here */
        ta.addEventListener('keydown', function (e) { e.stopPropagation(); });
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
    if (!win.file || !win.path || !FS.resolve(win.path)) return false;
    win.file.body = win.pad.value;
    win.file.size = Math.max(1, Math.ceil(win.pad.value.length / 1024));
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
      exts: ['txt'],
      onPick: function (existing, full) {
        var name = full.split('\\').pop();
        var dir = FS.parentPath(full);
        var target = existing;
        if (!target) {
          var made = FS.file(name, 'txt', 1, '');
          if (!FS.add(dir, made)) {
            dialog('Save As', 'Cannot write to ' + dir + '.');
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
      exts: ['txt', 'ini', 'bat', 'doc'],
      onPick: function (picked, full) {
        win.file = picked;
        win.path = full;
        win.pad.value = fileText(picked);
        win.dirty = false;
        padTitle(win);
      }
    });
  }

  /* the three way prompt every editor of the period shows */
  function padConfirm(win, proceed) {
    dialog('Notepad',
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

  function padFile(id) {
    var win = WM.find(id);
    return [
      { label: 'New', action: function () {
        padGuard(win, function () {
          win.file = null; win.path = null; win.pad.value = '';
          win.dirty = false; padTitle(win);
        });
      } },
      { label: 'Open...', action: function () {
        padGuard(win, function () { padOpenInto(win); });
      } },
      { label: 'Save', action: function () {
        if (!padSave(win)) padSaveAs(win);
      } },
      { label: 'Save As...', action: function () { padSaveAs(win); } },
      '-',
      { label: 'Exit', action: function () { WM.close(win); } }
    ];
  }

  function padEdit(id) {
    var win = WM.find(id);
    var ta = win.pad;
    var some = ta.selectionEnd > ta.selectionStart;

    function replace(text) {
      var a = ta.selectionStart, b = ta.selectionEnd;
      ta.value = ta.value.slice(0, a) + text + ta.value.slice(b);
      ta.selectionStart = ta.selectionEnd = a + text.length;
      padTouch(win);
      ta.focus();
    }

    return [
      { label: 'Undo', disabled: true },
      '-',
      { label: 'Cut', disabled: !some, action: function () {
        padClip = ta.value.slice(ta.selectionStart, ta.selectionEnd);
        replace('');
      } },
      { label: 'Copy', disabled: !some, action: function () {
        padClip = ta.value.slice(ta.selectionStart, ta.selectionEnd);
        ta.focus();
      } },
      { label: 'Paste', disabled: !padClip, action: function () { replace(padClip); } },
      { label: 'Delete', disabled: !some, action: function () { replace(''); } },
      '-',
      { label: 'Select All', action: function () { ta.select(); ta.focus(); } },
      { label: 'Time/Date', action: function () {
        var now = new Date();
        replace(RUNDEAN.clock(now) + '  ' +
                RUNDEAN.format(RUNDEAN.TODAY.year, RUNDEAN.TODAY.month, RUNDEAN.TODAY.day));
      } },
      '-',
      { label: 'Word Wrap', checked: win.wrap, action: function () {
        win.wrap = !win.wrap;
        ta.wrap = win.wrap ? 'soft' : 'off';
        ta.style.whiteSpace = win.wrap ? 'pre-wrap' : 'pre';
      } }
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

  function soundPlayer(node, path) {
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
        { label: 'File', items: function () { return sndFile(id); } },
        { label: 'Help', items: [{ label: 'About Sound', action: function () {
          dialog('Sound', 'Citrouille Sound'); } }] }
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
          '<button class="w2k snd-play">Play</button>' +
          '<button class="w2k snd-stop">Stop</button></div>';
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
        /* opening a sound plays it; a refusal is silent, the same as anywhere else */
        if (win.audio) win.audio.play().then(function () { sndPaint(win); },
                                             function () { sndPaint(win); });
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
      { label: 'New', action: function () { sndLoad(win, null, null); } },
      { label: 'Open...', action: function () { sndOpenInto(win); } },
      { label: 'Save', action: function () { if (!sndOnDisk(win)) sndSaveAs(win); } },
      { label: 'Save As...', action: function () { sndSaveAs(win); } },
      /* nothing in the window changes the sound, so there is never anything to revert */
      { label: 'Revert...', disabled: true },
      '-',
      { label: 'Properties', action: function () { sndProperties(win); } },
      '-',
      { label: 'Exit', action: function () { WM.close(win); } }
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
          dialog('Sound', 'Cannot open ' + picked.name + '.' + '\n' + 'It is not a sound file.');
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
            dialog('Save As', 'Cannot write to ' + dir + '.');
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
    dialog(sndName(win) + ' Properties',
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
      '.snd-line{position:absolute;left:3px;right:3px;top:50%;height:1px;background:#00FF00}' +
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
     placeholder picture, one with no image behind it, says so instead. */
  var imgCount = 0;
  function imageViewer(node, path) {
    imgCount++;
    var id = 'imageview:' + imgCount;
    var name = node ? node.name : 'Untitled';

    return WM.open({
      id: id,
      app: 'imageview',
      title: name + ' - Image Viewer',
      icon: ICON + 'file-image16.png',
      width: 420, height: 320,
      menu: [
        { label: 'File', items: [{ label: 'Exit', action: function () { WM.close(WM.find(id)); } }] },
        { label: 'Help', items: [{ label: 'About Image Viewer', action: function () {
          dialog('Image Viewer', 'Citrouille Image Viewer'); } }] }
      ],
      build: function (body) {
        injectImageCss();
        var field = document.createElement('div');
        field.className = 'img-field';
        body.appendChild(field);
        if (!node || !node.src) {
          field.innerHTML = '<div class="img-none">No preview available.</div>';
          return;
        }
        var im = document.createElement('img');
        im.alt = '';
        im.onerror = function () {
          field.innerHTML = '<div class="img-none">Drawing failed.</div>';
        };
        im.src = node.src;
        field.appendChild(im);
      }
    });
  }

  function injectImageCss() {
    if (document.getElementById('img-css')) return;
    var s = document.createElement('style');
    s.id = 'img-css';
    s.textContent =
      '.img-field{position:absolute;inset:0;overflow:auto;background:#808080;' +
        'display:flex;align-items:safe center;justify-content:safe center;' +
        'box-shadow:inset 1px 1px 0 #404040,inset -1px -1px 0 #fff}' +
      '.img-field img{display:block;flex:none;image-rendering:pixelated}' +
      '.img-none{color:#fff}';
    document.head.appendChild(s);
  }

  /* ================= dialogs ================= */

  /* A message box, laid out like a real one: the symbol on the left, the text beside it,
     the buttons on their own row. opts.icon sets the title bar icon and opts.symbol the
     large one in the body. opts.buttons is a list of labels; whichever is pressed is
     handed to opts.onPick, and closing by the title bar counts as the last one, which is
     Cancel in a three way prompt. opts.width widens it for longer lines. */
  var dlgCount = 0;
  function dialog(title, text, opts) {
    opts = opts || {};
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
      icon: opts.icon || ICON + 'msg-info16.png',
      width: opts.width || Math.max(340, 90 + labels.length * 84), height: 148,
      resizable: false,
      onClose: function () {
        if (!answered) {
          answered = true;
          if (opts.onPick) opts.onPick(labels[labels.length - 1]);
        }
      },
      build: function (body) {
        var d = document.createElement('div');
        d.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;' +
          'padding:14px 14px 10px;gap:12px';

        var row = document.createElement('div');
        row.style.cssText = 'flex:1 1 auto;display:flex;align-items:flex-start;gap:12px';
        var sym = document.createElement('img');
        sym.src = opts.symbol || (ICON + 'msg-info32.png');
        sym.style.cssText = 'flex:0 0 32px;width:auto;height:auto';
        var p = document.createElement('div');
        p.style.cssText = 'flex:1 1 auto;white-space:pre-wrap;padding-top:2px';
        p.textContent = text;
        row.appendChild(sym); row.appendChild(p);

        var bar = document.createElement('div');
        bar.style.cssText = 'flex:0 0 auto;display:flex;justify-content:center;gap:8px';
        var first = null;
        labels.forEach(function (label) {
          var b = document.createElement('button');
          b.className = 'w2k';
          b.textContent = label;
          b.onclick = function () { answer(label); };
          bar.appendChild(b);
          if (!first) first = b;
        });

        d.appendChild(row); d.appendChild(bar);
        body.appendChild(d);
        setTimeout(function () { if (first) first.focus(); }, 20);
      }
    });
  }

  /* ================= the file dialog ================= */

  /* Open and Save As. A folder to look in, the files that match, and a name to use. It is
     the same window either way; only the wording and what pressing the button means
     differ, which is how the real pair work. opts.kind names the files exts matches, for
     the Files of type line, and opts.defExt is put on a name typed without one. */
  var fileDlgCount = 0;
  function fileDialog(opts) {
    opts = opts || {};
    var save = opts.mode === 'save';
    fileDlgCount++;
    var id = 'filedlg' + fileDlgCount;
    var exts = opts.exts || null;             /* null shows everything */
    var here = opts.path || ('C:' + '\\' + 'My Documents');
    if (!FS.resolve(here)) here = 'C:';

    return WM.open({
      id: id,
      title: save ? 'Save As' : 'Open',
      icon: ICON + 'file-explorer16.png',
      width: 372, height: 268,
      resizable: false,
      build: function (body) {
        injectFileDlgCss();
        var el = document.createElement('div');
        el.className = 'fd-wrap';
        el.innerHTML =
          '<div class="fd-top"><span class="fd-label"></span>' +
          '<input class="fd-where" spellcheck="false" readonly>' +
          '<button class="w2k fd-up">Up</button></div>' +
          '<div class="fd-list"></div>' +
          '<div class="fd-row"><span class="fd-nlabel">File name:</span>' +
          '<input class="fd-name" spellcheck="false">' +
          '<button class="w2k fd-go"></button></div>' +
          '<div class="fd-row"><span class="fd-nlabel">Files of type:</span>' +
          '<input class="fd-kind" spellcheck="false" readonly>' +
          '<button class="w2k fd-cancel">Cancel</button></div>';
        body.appendChild(el);

        var list = el.querySelector('.fd-list');
        var where = el.querySelector('.fd-where');
        var nameEl = el.querySelector('.fd-name');
        el.querySelector('.fd-label').textContent = save ? 'Save in:' : 'Look in:';
        el.querySelector('.fd-go').textContent = save ? 'Save' : 'Open';
        el.querySelector('.fd-kind').value =
          exts ? (opts.kind || 'Text Documents') + ' (*.' + exts.join(', *.') + ')'
               : 'All Files (*.*)';
        nameEl.value = opts.name || '';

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
            d.className = 'fd-item';
            var im = document.createElement('img');
            im.src = FS.iconFor(node); im.alt = '';
            var sp = document.createElement('span');
            sp.textContent = node.name;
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

        el.querySelector('.fd-up').onclick = function () {
          var up = FS.parentPath(here);
          if (up) { here = up; render(); }
        };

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
              dialog('Open', 'Cannot find the file "' + name + '".' + '\n' +
                     'Check the file name and try again.');
              return;
            }
            WM.close(WM.find(id));
            if (opts.onPick) opts.onPick(node, full);
            return;
          }

          if (node) {
            dialog('Save As', name + ' already exists.' + '\n' + 'Do you want to replace it?',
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
        nameEl.onkeydown = function (e) {
          e.stopPropagation();
          if (e.key === 'Enter') commit();
        };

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
      '.fd-label{flex:0 0 auto}' +
      '.fd-where{flex:1 1 auto;min-width:0;height:19px;padding:0 4px;background:#fff;' +
        'border:0;outline:0;font:inherit;color:#000;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.fd-list{flex:1 1 auto;min-height:0;background:#fff;overflow:auto;padding:3px;' +
        'display:flex;flex-direction:column;align-content:flex-start;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.fd-item{display:flex;align-items:center;gap:4px;padding:1px 3px;cursor:default}' +
      '.fd-item img{width:auto;height:auto;max-width:16px;max-height:16px;flex:0 0 16px}' +
      '.fd-item.sel{background:#0A246A;color:#fff}' +
      '.fd-row{display:flex;align-items:center;gap:6px}' +
      '.fd-nlabel{flex:0 0 74px}' +
      '.fd-name,.fd-kind{flex:1 1 auto;min-width:0;height:19px;padding:0 4px;background:#fff;' +
        'border:0;outline:0;font:inherit;color:#000;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.fd-kind{color:#808080}' +
      '.fd-row button{flex:0 0 68px}';
    document.head.appendChild(s);
  }


  /* ================= registry ================= */

  /* The single source of truth for what is installed.
       label    shown on the desktop, in the Start menu and as the Program Files folder
       icon     32px, for the desktop and the Start menu
       icon16   16px, for title bars, taskbar buttons, quick launch and Explorer
       exe      its file on disk; omit it for a namespace like My Computer
       system   part of the shell, so its exe lives in C:\Citrouille
       desktop / start / quick   where it appears
     Add an entry and it shows up in all of those places at once; remove one and it
     disappears from all of them. Nothing else needs editing. */
  var registry = {
    'file-explorer': {
      label: 'File Explorer',
      icon: ICON + 'file-explorer.png', icon16: ICON + 'file-explorer16.png',
      icon24: ICON + 'file-explorer24.png',
      exe: 'explorer.exe', size: 236, system: true,
      desktop: true, start: true, quick: true, group: '',
      run: function () { return explorer('C:', 'explorer:main', 'Local Disk (C:)', ICON + 'file-explorer16.png'); }
    },
    'my-computer': {
      label: 'My Computer',
      icon: ICON + 'my-computer.png', icon16: ICON + 'my-computer16.png',
      icon24: ICON + 'my-computer24.png',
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
      exe: 'sndrec.exe', size: 64, system: true, group: 'Accessories',
      run: function (node, path) { return soundPlayer(node, path); }
    },

    /* the handler for pictures: .bmp, .png, .gif and .jpg */
    'imageview': {
      label: 'Image Viewer',
      icon: ICON + 'file-image32.png', icon16: ICON + 'file-image16.png',
      exe: 'imgview.exe', size: 96, system: true, group: 'Accessories',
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
      exe: 'notepad.exe', size: 52, system: true, group: 'Accessories',
      run: function (node, path) { return notepad(node, path); }
    }
  };

  /* returns the window it opened, so a caller can act on it */
  function run(id, node, path) {
    var a = registry[id];
    return a ? a.run(node, path) : null;
  }

  /* ids in registry order, filtered by one of the flags above */
  function listBy(flag) {
    return Object.keys(registry).filter(function (id) { return registry[id][flag]; });
  }

  return {
    registry: registry, run: run, listBy: listBy,
    dialog: dialog, explorer: explorer
  };
})();

function dialog(t, m, o) { return APPS.dialog(t, m, o); }
