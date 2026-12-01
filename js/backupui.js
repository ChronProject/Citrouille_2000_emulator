/* Citrouille Tarte 2000 - Backup (the pieces of its screens)

   The tree of check boxes with its list of what is inside, the Backup Progress and Restore
   Progress boxes, the dialogs and the catalogue Restore reads. js/backupwiz.js builds the
   window, the wizards and the schedule from these. The engine is js/backup.js. */

var BACKUPUI = (function () {

  var I = 'assets/icons/';
  var B = BACKUP, S = SYSTOOLS;
  function el(tag, cls, parent, text) { return S.el(tag, cls, parent, text); }
  function ui() { return SHELL._ui; }
  function lower(s) { return String(s).toLowerCase(); }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function clock(secs) { return two(Math.floor(secs / 60)) + ':' + two(secs % 60); }

  function injectCss() {
    if (document.getElementById('bk-css')) return;
    var s = document.createElement('style');
    s.id = 'bk-css';
    s.textContent =
      '.bk-pane{display:flex;flex:1 1 auto;min-height:0;gap:2px}' +
      '.bk-pane > .tr-list{flex:1 1 50%;min-width:0;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.bk-tree{flex:0 0 46% !important}' +
      '.bk-row{display:flex;align-items:center;height:18px;white-space:nowrap;cursor:default}' +
      '.bk-row input{flex:0 0 auto;margin:0 3px 0 0}.bk-row img{flex:0 0 16px;margin-right:3px}' +
      '.bk-row span{padding:0 2px;line-height:14px}' +
      '.bk-row.sel span{background:var(--sel);color:var(--seltext)}' +
      '.bk-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:0;flex:1 1 auto;background:#fff;' +
        'border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.bk-day{border:1px solid var(--shadow);min-height:36px;padding:1px 2px;position:relative}' +
      '.bk-day.h{min-height:0;text-align:center;background:var(--face)}.bk-day.today{background:#FFFFC0}' +
      '.bk-day img{display:block;margin-top:1px}' +
      '.bk-big{font-weight:bold}' +
      '.bk-grid{display:grid;grid-template-columns:auto 1fr auto 1fr;gap:3px 8px;align-items:center}' +
      '.bk-val{white-space:pre}';
    document.head.appendChild(s);
  }

  /* ---------- the tree of check boxes ---------- */

  /* roots are nodes as js/backup.js makes them; marks is the selection they write to. o
     has onChange and, for a pane that shows a list of files too, items (default true). */
  function selPane(host, roots, marks, o) {
    injectCss();
    o = o || {};
    var pane = el('div', 'bk-pane', host);
    var tree = el('div', 'tr-list bk-tree', pane);
    var list = el('div', 'tr-list', pane);
    var cur = roots[0], open = {};
    open[cur.key] = true;
    function box(parent, n) {
      var b = el('input', null, parent);
      b.type = 'checkbox';
      var part = B.partial(marks, n), on = B.eff(marks, n.chain);
      b.checked = on || part;
      if (part) b.className = 'part';
      b.onmousedown = function (e) { e.stopPropagation(); };
      b.onclick = function (e) {
        e.stopPropagation();
        B.toggle(marks, n);
        draw();
        if (o.onChange) o.onChange();
      };
      return b;
    }
    function walk(n, depth) {
      var r = el('div', 'tr-row' + (n === cur || n.key === cur.key ? ' sel' : ''), tree);
      r.style.paddingLeft = depth * 19 + 'px';
      var cell = el('div', 'tr-cell', r);
      var kids = n.kids();
      if (kids.length) {
        var bx = el('div', 'tr-box' + (open[n.key] ? '' : ' plus'), cell);
        bx.onmousedown = function (e) { e.stopPropagation(); open[n.key] = !open[n.key]; draw(); };
      }
      box(r, n);
      var im = el('img', null, r); im.src = n.icon || I + 'folder16.png'; im.alt = '';
      el('span', null, r, n.label);
      r.onmousedown = function () { cur = n; draw(); };
      if (open[n.key]) kids.forEach(function (k) { walk(k, depth + 1); });
    }
    function draw() {
      tree.innerHTML = '';
      roots.forEach(function (n) { walk(n, 0); });
      list.innerHTML = '';
      (cur.items ? cur.items() : []).forEach(function (n) {
        var r = el('div', 'bk-row', list);
        box(r, n);
        var im = el('img', null, r); im.src = n.icon || I + 'folder16.png'; im.alt = '';
        el('span', null, r, n.label);
        if (!n.file) r.ondblclick = function () { cur = n; open[n.key] = true; draw(); };
      });
    }
    draw();
    return { el: pane, draw: draw, select: function (n) { cur = n; draw(); }, marks: marks, current: function () { return cur; } };
  }

  /* ---------- the catalogue Restore reads ---------- */

  function parentOf(p) { return p.indexOf('\\') > 0 ? p.slice(0, p.lastIndexOf('\\')) : null; }
  /* the tree of what the backup files in the catalogue hold: File, each backup file, each
     of its sets, and the folders and files of the set */
  function restoreRoots() {
    function cat() { return B.ST.catalog.filter(function (p) { return B.readBkf(p); }); }
    var root = { key: '#catalog', chain: ['#catalog'], sub: '', label: 'File', icon: I + 'backup16.png', file: false };
    root.kids = function () { return cat().map(fileNode); };
    root.items = root.kids;
    function fileNode(p) {
      var b = B.readBkf(p), key = 'bkf|' + lower(p) + '|';
      var n = { key: key, chain: [key, '#catalog'], sub: key, label: b.label || p, icon: I + 'backup16.png', file: false, path: p };
      n.kids = function () { return b.sets.map(function (s, i) { return setNode(p, i, n); }); };
      n.items = n.kids;
      return n;
    }
    function setNode(p, i, up) {
      var set = B.readBkf(p).sets[i], key = up.key + i + '|';
      var n = { key: key, chain: [key, up.key, '#catalog'], sub: key, label: set.name, icon: I + 'backup16.png', file: false, set: set };
      var folders = {}, tops = [];
      function ensure(path) {
        var k = lower(path);
        if (folders[k]) return folders[k];
        var f = folders[k] = { path: path, subs: [], files: [] }, up2 = parentOf(path);
        if (up2) ensure(up2).subs.push(path); else tops.push(path);
        return f;
      }
      set.dirs.forEach(ensure);
      set.files.forEach(function (f) { ensure(parentOf(f.path) || f.path.split('\\')[0]).files.push(f); });
      function fnode(path) {
        var k = key + lower(path);
        var x = { key: k, chain: B.chainOf(path, key).concat([key, up.key, '#catalog']), sub: k + '\\', label: path.split('\\').pop(),
                  icon: I + 'folder16.png', file: false, path: path };
        x.kids = function () { return folders[lower(path)].subs.map(fnode); };
        x.items = function () {
          var f = folders[lower(path)];
          return f.subs.map(fnode).concat(f.files.map(function (e) {
            var kk = key + lower(e.path);
            return { key: kk, chain: B.chainOf(e.path, key).concat([key, up.key, '#catalog']), sub: kk + '\\', label: e.path.split('\\').pop(),
                     icon: FS.iconFor(e.node), file: true, entry: e, kids: function () { return []; }, items: function () { return []; } };
          }));
        };
        return x;
      }
      n.kids = function () { return tops.map(fnode); };
      n.items = n.kids;
      n.key = key;
      n.keyOf = function (path) { return key + lower(path); };
      return n;
    }
    return [root];
  }

  /* the files a restore selection stands for, from every set in the catalogue */
  function restorePlan(marks) {
    var out = [];
    B.ST.catalog.forEach(function (p) {
      var b = B.readBkf(p);
      if (!b) return;
      var fk = 'bkf|' + lower(p) + '|';
      b.sets.forEach(function (set, i) {
        var key = fk + i + '|';
        set.files.forEach(function (e) {
          var chain = B.chainOf(e.path, key).concat([key, fk, '#catalog']);
          if (B.eff(marks, chain)) out.push({ path: e.path, kb: e.kb, node: e.node, set: set });
        });
      });
    });
    return out;
  }

  /* ---------- the progress boxes ---------- */

  /* Backup Progress and Restore Progress: the status, a bar, the file being processed and
     the counts. run(step) is called every tick and returns false when the work is done. */
  function progressBox(o) {
    var u = ui(), f = {}, timer = null, secs = 0, started = Date.now(), finished = false, win;
    function tick() { return Math.floor((Date.now() - started) / 1000); }
    win = u.box(o.id, o.title, I + 'backup16.png', 420, 300, function (d, w) {
      injectCss();
      var g = el('div', 'bk-grid', d);
      f.drive = [u.text('Drive:'), u.text(o.drive)]; f.label = [u.text('Label:'), u.text(o.label)];
      f.drive.concat(f.label).forEach(function (x) { g.appendChild(x); });
      f.status = u.text(o.status); f.status.classList.add('bk-val');
      var sr = u.row(u.text('Status:'), f.status);
      d.appendChild(sr);
      var bar = el('div', 'cp-progress', d); var fill = el('div', null, bar);
      f.bar = function (x) { fill.style.width = (Math.floor(Math.max(0, Math.min(1, x)) * (bar.clientWidth - 6) / 10) * 10) + 'px'; };
      f.time = u.text('Time elapsed: ' + clock(0));
      d.appendChild(f.time);
      f.proc = u.text('Processing: '); f.proc.style.minHeight = '28px'; d.appendChild(f.proc);
      var counts = el('div', 'bk-grid', d);
      counts.style.gridTemplateColumns = 'auto 1fr 1fr';
      f.cells = {};
      [['', 'Estimated:', 'Processed:'], ['Files:', 'est', 'files'], ['Bytes:', 'estb', 'bytes']].forEach(function (r) {
        r.forEach(function (c, i) {
          var t = u.text(i === 0 || r[0] === '' ? c : '');
          counts.appendChild(t);
          if (i > 0 && r[0] !== '') f.cells[c] = t;
        });
      });
      f.cancel = u.button('Cancel', function () { if (finished) WM.close(w); else abort(); });
      f.report = u.button('Report...', function () { if (o.report && o.reportPath()) APPS.openNode(FS.resolve(o.reportPath()), o.reportPath()); });
      f.report.disabled = true;
      w.defButton = f.cancel;
      d.appendChild(el('div', 'sh-grow'));
      d.appendChild(u.btnRow(f.cancel, f.report));
    }, { onClose: function () { if (!finished) abort(true); } });
    function abort(closing) {
      clearInterval(timer); timer = null;
      if (finished) return;
      finished = true;
      if (!closing) { f.status.textContent = o.cancelled; f.cancel.querySelector('span').textContent = 'Close'; }
      if (o.onAbort) o.onAbort();
    }
    var api = {
      win: win, f: f,
      set: function (p) {
        f.proc.textContent = 'Processing: ' + (p.path || '');
        if (p.est !== undefined) { f.cells.est.textContent = S.group(p.est); f.cells.estb.textContent = S.group(p.estb); }
        f.cells.files.textContent = S.group(p.files); f.cells.bytes.textContent = S.group(p.bytes);
        f.bar(p.frac);
        f.time.textContent = 'Time elapsed: ' + clock(tick());
      },
      end: function (text) {
        finished = true; clearInterval(timer); timer = null;
        f.status.textContent = text; f.bar(1);
        f.cancel.querySelector('span').textContent = 'Close';
        f.report.disabled = !(o.report && o.reportPath && o.reportPath());
        f.time.textContent = 'Time elapsed: ' + clock(tick());
      },
      secs: tick,
      start: function (step, ms) {
        started = Date.now();
        timer = setInterval(function () { if (!step()) { clearInterval(timer); timer = null; } }, ms || 60);
      },
      stopTimer: function () { clearInterval(timer); timer = null; started = started || Date.now(); },
      finished: function () { return finished; }
    };
    return api;
  }

  return { el: el, injectCss: injectCss, selPane: selPane, restoreRoots: restoreRoots, restorePlan: restorePlan,
           progressBox: progressBox, clock: clock };
})();
