/* Citrouille Tarte 2000 - Disk Cleanup

   Modelled on Windows 2000's Disk Cleanup (cleanmgr.exe): a choice of drive, "Disk Cleanup
   is calculating how much space you will be able to free", then the "Disk Cleanup for (C:)"
   sheet. Its Disk Cleanup tab lists what the machine can clear, each with a check box and a
   size: Downloaded Program Files (C:\Citrouille\Downloaded Program Files), Temporary Internet
   Files (the Web cache, C:\Citrouille\Web\Temporary Internet Files), the Recycle Bin and
   Temporary files (C:\Citrouille\Temp). The items Windows 2000 offered for hardware or
   services this machine does not have are not listed: Compress old files (its C: drive is
   FAT, which cannot compress), Temporary Offline Files and Catalog files for the Content
   Indexer. The More Options tab has Tarte components and Installed programs, whose Clean up
   buttons open the Tarte Components Wizard and Add/Remove Programs.

   OK asks "Are you sure you want to perform these actions?" and then really clears them:
   the Recycle Bin is emptied and the folders are emptied of every file that is not in use
   (the same rule Explorer's Delete follows), so the sizes read zero when it is opened again.
   What is in use is neither counted nor removed. */

var DISKCLEAN = (function () {

  var I = 'assets/icons/';
  var S = SYSTOOLS;

  function el(tag, cls, parent, text) { return S.el(tag, cls, parent, text); }
  function ui() { return SHELL._ui; }

  /* what a handler clears: a folder's files, or the bin */
  var ITEMS = [
    { id: 'dpf', label: 'Downloaded Program Files', icon: I + 'folder16.png', path: 'Citrouille\\Downloaded Program Files', view: true, on: true,
      desc: 'Downloaded Program Files are ActiveX controls and Java applets downloaded automatically from the Internet when you view certain pages. They are temporarily stored in the Downloaded Program Files folder on your hard disk.' },
    { id: 'tif', label: 'Temporary Internet Files', icon: I + 'folder16.png', path: 'Citrouille\\Web\\Temporary Internet Files', view: true, on: true,
      desc: 'The Temporary Internet Files folder contains Web pages stored on your hard disk for quick viewing. Your personalised settings for Web pages will be left intact.' },
    { id: 'bin', label: 'Recycle Bin', icon: I + 'recycle-empty16.png', bin: true, view: true, on: false,
      desc: 'The Recycle Bin contains files you have deleted from your computer. These files are not permanently removed until you empty the Recycle Bin.' },
    { id: 'tmp', label: 'Temporary files', icon: I + 'folder16.png', path: 'Citrouille\\Temp', view: false, on: true,
      desc: 'Programs sometimes store temporary information in a TEMP folder. Before a program exits, it usually deletes this information. You can safely delete temporary files that have not been modified in over a week.' }
  ];

  /* the files of a folder that Disk Cleanup could remove: those not in use */
  function clearable(path) {
    var top = FS.resolve(path), kb = 0;
    if (!top || top.type !== 'folder') return 0;
    S.walk(top, path, function (n, p) {
      if (n.type === 'file' && !FS.busy(p)) kb += n.size || 0;
    });
    return kb * 1024;
  }
  function sizeOf(key, it) {
    if (it.bin) return FS.binUsedKB(key) * 1024;
    return clearable(key + '\\' + it.path);
  }

  /* empties a folder of its files that are not in use, and of the folders that are left empty */
  function clearFolder(path) {
    var dir = FS.resolve(path);
    if (!dir || dir.type !== 'folder') return;
    dir.children.slice().forEach(function (c) {
      var p = path + '\\' + c.name;
      if (c.type === 'folder') {
        clearFolder(p);
        if (!c.children.length && !FS.busy(p)) FS.quietly(function () { FS.removeAt(p); });
      } else if (!FS.busy(p)) {
        FS.quietly(function () { FS.removeAt(p); });
      }
    });
  }
  function clearItem(key, it) {
    if (it.bin) { FS.emptyRecycle(); return; }
    clearFolder(key + '\\' + it.path);
  }
  function refresh() { if (window.EXPLORERS) EXPLORERS.refreshAll(); }

  /* ---------- the drive to clean ---------- */

  function chooseDrive() {
    var disks = S.hardDisks(), pick = disks[0];
    return ui().box('cleanmgr-drive', 'Disk Cleanup Drive Selection', I + 'diskclean16.png', 330, 170, function (d, win) {
      d.appendChild(ui().text('Select the drive you want to clean up.'));
      d.appendChild(ui().text('Drives:'));
      var cb = ui().combo(disks.map(function (k) { return { value: k, label: '(' + k + ')' }; }), pick, function (v) { pick = v; });
      cb.style.width = '120px';
      d.appendChild(cb);
      d.appendChild(el('div', 'sh-grow'));
      var ok = ui().button('OK', function () { WM.close(win); calculate(pick); });
      win.defButton = ok;
      d.appendChild(ui().btnRow(ok, ui().button('Cancel', function () { WM.close(win); })));
    });
  }

  /* "Disk Cleanup is calculating how much space you will be able to free on (C:)", one
     handler at a time, and then the sheet */
  function calculate(key, instant) {
    if (!instant && WM.find('cleanmgr-calc')) return WM.find('cleanmgr-calc');
    if (WM.find('cleanmgr:' + key)) { WM.restore(WM.find('cleanmgr:' + key)); WM.focus(WM.find('cleanmgr:' + key)); return WM.find('cleanmgr:' + key); }
    if (instant) return sheet(key);
    var n = 0, timer, cancelled = false;
    var p = S.progress({
      id: 'cleanmgr-calc', title: 'Disk Cleanup', icon: I + 'diskclean16.png',
      text: 'Disk Cleanup is calculating how much space you will be able to free on (' + key + '). This may take a few minutes to complete.',
      who: 'Scanning: ' + ITEMS[0].label, width: 380, height: 148,
      onCancel: function () { cancelled = true; clearInterval(timer); }
    });
    timer = setInterval(function () {
      n++;
      p.set(n / ITEMS.length);
      if (n >= ITEMS.length) { clearInterval(timer); p.close(); if (!cancelled) sheet(key); }
      else p.who('Scanning: ' + ITEMS[n].label);
    }, 350);
    return p.win;
  }

  /* ---------- the sheet ---------- */

  function sheet(key) {
    var u = ui(), sizes = {}, on = {};
    ITEMS.forEach(function (it) { sizes[it.id] = sizeOf(key, it); on[it.id] = it.on; });
    var sel = 0, rowEls = [], boxes = [], totalEl, headEl, descEl, viewBtn, api;
    function total() { var t = 0; ITEMS.forEach(function (it) { if (on[it.id]) t += sizes[it.id]; }); return t; }
    function all() { var t = 0; ITEMS.forEach(function (it) { t += sizes[it.id]; }); return t; }
    function showSel() {
      rowEls.forEach(function (r, i) { r.classList.toggle('sel', i === sel); });
      descEl.textContent = ITEMS[sel].desc;
      viewBtn.style.visibility = ITEMS[sel].view ? '' : 'hidden';
    }
    function sums() {
      totalEl.textContent = S.bytes(total());
      headEl.textContent = 'You can use Disk Cleanup to free up to ' + S.bytes(all()) + ' of disk space on (' + key + ').';
    }
    var win = u.box('cleanmgr:' + key, 'Disk Cleanup for (' + key + ')', I + 'diskclean16.png', 388, 442, function (d, w) {
      injectCss();
      var tabs = u.tabs(d, [
        { label: 'Disk Cleanup', build: function (p) {
          headEl = u.text(''); p.appendChild(headEl);
          p.appendChild(u.text('Files to delete:'));
          var list = el('div', 'sh-list dc-list', p);
          ITEMS.forEach(function (it, i) {
            var r = el('div', 'dc-row', list);
            var b = el('input', null, r); b.type = 'checkbox'; b.checked = on[it.id];
            b.onmousedown = function (e) { e.stopPropagation(); };
            b.onchange = function () { on[it.id] = b.checked; sums(); };
            boxes.push(b);
            var im = el('img', null, r); im.src = it.icon; im.alt = '';
            el('span', 'dc-name', r, it.label);
            el('span', 'dc-size', r, S.bytes(sizes[it.id]));
            r.onmousedown = function () { sel = i; showSel(); };
            rowEls.push(r);
          });
          var tr = u.row(u.text('Total amount of disk space you gain:'), el('div', 'sh-grow'));
          totalEl = u.text(''); tr.appendChild(totalEl);
          p.appendChild(tr);
          var g = CPANEL.group('Description', p);
          descEl = u.text(''); descEl.style.minHeight = '56px'; g.appendChild(descEl);
          viewBtn = u.button('View Files', function () { viewFiles(key, ITEMS[sel]); });
          g.appendChild(u.row(el('div', 'sh-grow'), viewBtn));
          sums(); showSel();
        } },
        { label: 'More Options', build: function (p) {
          var g1 = CPANEL.group('Tarte components', p);
          g1.appendChild(u.text('You can free more disk space by removing optional Tarte components that you do not use.'));
          g1.appendChild(u.row(el('div', 'sh-grow'), u.button('Clean up...', function () { CPANEL.componentsWizard(); })));
          var g2 = CPANEL.group('Installed programs', p);
          g2.appendChild(u.text('You can free more disk space by removing programs that you no longer use.'));
          g2.appendChild(u.row(el('div', 'sh-grow'), u.button('Clean up...', function () { APPS.run('cpl-programs'); })));
        } }
      ]);
      var ok = u.button('OK', function () { ask(key, on, w); });
      w.defButton = ok;
      w.onEscape = function () { WM.close(w); };
      d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      api = { win: w, tabs: tabs, ok: ok, on: on, sizes: sizes, total: total, items: ITEMS, boxes: boxes,
              select: function (i) { sel = i; showSel(); }, key: key };
      w.dc = api;
    });
    return win;
  }

  /* View Files: Explorer on the folder, or the Recycle Bin */
  function viewFiles(key, it) {
    if (it.bin) { APPS.run('recycle-bin'); return; }
    var path = key + '\\' + it.path;
    if (!FS.resolve(path)) FS.ensureFolder(path);
    APPS.explore(path);
  }

  /* OK: "Are you sure you want to perform these actions?", then the work */
  function ask(key, on, sheetWin) {
    APPS.dialog('Disk Cleanup', 'Are you sure you want to perform these actions?',
                { kind: 'question', buttons: ['Yes', 'No'], onPick: function (a) {
                  if (a !== 'Yes') return;
                  if (sheetWin) WM.close(sheetWin);
                  clean(key, ITEMS.filter(function (it) { return on[it.id]; }));
                } });
  }

  /* the Disk Cleanup progress box, one handler at a time */
  function clean(key, todo, instant) {
    if (instant || !todo.length) { todo.forEach(function (it) { clearItem(key, it); }); refresh(); return null; }
    var n = 0, timer, stopped = false;
    var p = S.progress({
      id: 'cleanmgr-run', title: 'Disk Cleanup', icon: I + 'diskclean16.png',
      text: 'Disk Cleanup is cleaning up unnecessary files on (' + key + '). This may take several minutes to complete.',
      width: 380, height: 140, onCancel: function () { stopped = true; clearInterval(timer); refresh(); }
    });
    timer = setInterval(function () {
      if (stopped) return;
      clearItem(key, todo[n]);
      n++;
      p.set(n / todo.length);
      if (n >= todo.length) { clearInterval(timer); refresh(); setTimeout(function () { p.close(); }, 250); }
    }, 450);
    return p.win;
  }

  function injectCss() {
    if (document.getElementById('dc-css')) return;
    var s = document.createElement('style');
    s.id = 'dc-css';
    s.textContent =
      '.dc-list{flex:0 0 auto;height:112px;padding:0}' +
      '.dc-row{display:flex;align-items:center;gap:4px;height:18px;padding:0 3px;white-space:nowrap;line-height:14px}' +
      '.dc-row input{flex:0 0 auto;margin:0 2px 0 0}' +
      '.dc-row .dc-name{flex:1 1 auto;padding:0 2px}' +
      '.dc-row .dc-size{flex:0 0 auto;padding:0 2px;text-align:right}' +
      '.dc-row.sel .dc-name{background:var(--sel);color:var(--seltext)}';
    document.head.appendChild(s);
  }

  /* ---------- the program ---------- */
  function start() { return chooseDrive(); }
  APPS.registry.cleanmgr = {
    label: 'Disk Cleanup', icon: I + 'diskclean32.png', icon16: I + 'diskclean16.png',
    exe: 'cleanmgr.exe', size: 98, dir: 'C:\\Citrouille\\System', group: 'Accessories\\System Tools',
    comment: 'Frees space on your hard disk by removing files you do not need',
    run: function () { return start(); }
  };
  /* a drive's Properties sheet goes straight to the calculation for its own drive */
  S.register('cleanmgr', function (key) { return calculate(key); });

  return { open: start, calculate: calculate, sheet: sheet, clean: clean, items: ITEMS, sizeOf: sizeOf, clearFolder: clearFolder };
})();
