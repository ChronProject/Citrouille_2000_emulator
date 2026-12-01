/* Citrouille Tarte 2000 - Disk Defragmenter

   Modelled on Windows 2000's Disk Defragmenter (dfrg.msc), a snap-in of the Management
   Console run on its own: no console tree, the menus Action, View and Help, the list of the
   machine's hard disks over two bands, "Estimated disk usage before defragmentation" and
   "after", the buttons Analyse, Defragment, Pause, Stop and View Report, and the legend.

   The disk is the machine's own: every file and folder under C: takes whole clusters of the
   volume (a FAT volume of 4,095 MB has 64 KB clusters), and how they are scattered is made
   from the names and sizes of those files, so it is the same every time for the same disk.
   Defragmenting packs every file into one run from the start of the volume and keeps that:
   the drive node remembers the files it packed (the node's frag field, which the kept disk
   saves with the rest), so the next analysis finds the disk tidy, and a file made since
   then is scattered in the free space as a new file would be.

   Defragmenter.layout(key) gives the cluster map and the figures the report prints. */

var DEFRAG = (function () {

  var I = 'assets/icons/';
  var S = SYSTOOLS;
  var STRIPES = 306;            /* the bands are 612 pixels wide, two to a stripe */
  var CLUSTER_KB = 64;          /* a FAT volume of up to 4,095 MB */
  var FREE = 0, GOOD = 1, FRAG = 2;

  function el(tag, cls, parent, text) { return S.el(tag, cls, parent, text); }
  function ui() { return SHELL._ui; }

  /* ---------- the disk ---------- */

  function clustersOf(key) { return Math.floor(S.capacityBytes(key) / (CLUSTER_KB * 1024)); }

  /* every file and folder of the volume that holds a cluster, in the order of its path */
  function collect(key) {
    var root = FS.resolve(key), out = [];
    if (!root) return out;
    S.walk(root, key, function (n, path) {
      if (n === root) return;
      var dir = n.type === 'folder', kb = dir ? 0 : (n.size || 0);
      var cl = dir ? 1 : (kb > 0 ? Math.ceil(kb / CLUSTER_KB) : 0);
      if (cl) out.push({ path: path, dir: dir, kb: kb, cl: cl, h: S.hash(path.toLowerCase()) });
    });
    out.sort(function (a, b) { var x = a.path.toLowerCase(), y = b.path.toLowerCase(); return x < y ? -1 : x > y ? 1 : 0; });
    return out;
  }

  /* how many pieces a file is in on a disk nobody has tidied: a fifth of the files, and
     more than half of the big ones, are in two or more */
  function pieces(f) {
    if (f.dir || f.cl < 2 || /pagefile\.sys$/i.test(f.path)) return 1;
    var big = f.cl >= 48;
    if (f.h % 100 >= (big ? 60 : 20)) return 1;
    var max = Math.min(f.cl, big ? 9 : 4);
    return 2 + ((f.h >>> 9) % Math.max(1, max - 1));
  }

  /* the sizes of a file's pieces, each at least one cluster */
  function split(f, k) {
    var rnd = S.prng(f.h), sizes = [], i, left = f.cl - k;
    for (i = 0; i < k; i++) sizes.push(1);
    while (left > 0) {
      var at = Math.floor(rnd() * k), add = Math.max(1, Math.floor(rnd() * left * 0.6));
      add = Math.min(add, left);
      sizes[at] += add; left -= add;
    }
    return sizes;
  }

  /* The cluster map of a volume: map[c] is FREE, GOOD (part of a file in one piece) or
     FRAG (part of a file in several). packed asks for the disk as defragmenting leaves it. */
  function layout(key, packed) {
    var root = FS.resolve(key), N = clustersOf(key), files = collect(key);
    var map = new Uint8Array(N), known = null, st = root && root.frag;
    if (st && st.done) { known = {}; st.done.forEach(function (h) { known[h] = true; }); }
    var p = 0, chunks = [], tidy = [], loose = [];
    files.forEach(function (f, i) {
      f.k = 1; f.at = i;
      if (packed || (known && known[f.h])) tidy.push(f); else loose.push(f);
    });
    function put(len, kind) {
      len = Math.min(len, N - p);
      if (len <= 0) return;
      for (var c = 0; c < len; c++) map[p + c] = kind;
      p += len;
    }
    tidy.forEach(function (f) { put(f.cl, GOOD); });
    var usedLoose = 0;
    loose.forEach(function (f, i) {
      f.k = pieces(f);
      var sizes = split(f, f.k);
      sizes.forEach(function (len, j) {
        var t = i + (j > 0 ? 1 + (S.hash(f.path + '#' + j) % 60) : 0);
        chunks.push({ f: f, len: len, t: t, j: j, i: i });
        usedLoose += len;
      });
    });
    chunks.sort(function (a, b) { return a.t - b.t || a.i - b.i || a.j - b.j; });
    var mean = chunks.length ? (2 * usedLoose) / chunks.length : 0;
    chunks.forEach(function (c) {
      var g = S.hash(c.f.path + '#' + c.j + 'g');
      var gap = (g % 1000) < 500 ? Math.floor((((g >>> 10) % 1000) / 1000) * 4 * mean) : 0;
      p = Math.min(N, p + gap);
      put(c.len, c.f.k > 1 ? FRAG : GOOD);
    });
    return { key: key, N: N, map: map, files: files, root: root };
  }

  /* the figures the report prints, from a layout */
  function figures(L) {
    var files = L.files, used = 0, fragCl = 0, fragFiles = 0, excess = 0, n = 0, kbSum = 0, pieceSum = 0;
    var dirs = 0, page = null, base = 0, i;
    files.forEach(function (f) {
      used += f.cl;
      /* the paging file has a section of its own in the report, so it is left out of the share of files in pieces */
      if (!/pagefile\.sys$/i.test(f.path)) base += f.cl;
      if (f.dir) { dirs++; return; }
      n++; kbSum += f.kb; pieceSum += f.k;
      if (f.k > 1) { fragFiles++; excess += f.k - 1; fragCl += f.cl; }
      if (/pagefile\.sys$/i.test(f.path)) page = f;
    });
    /* the largest free run, to say how broken up the free space is */
    var free = L.N - Math.min(L.N, used), best = 0, run = 0;
    for (i = 0; i < L.N; i++) {
      if (L.map[i] === FREE) { run++; if (run > best) best = run; } else run = 0;
    }
    var fileFrag = base ? Math.round(100 * fragCl / base) : 0;
    var freeFrag = free ? Math.round(100 * (1 - best / free)) : 0;
    var cap = S.capacityBytes(L.key), usedB = S.usedBytes(L.key);
    var list = files.filter(function (f) { return !f.dir && f.k > 1; }).sort(function (a, b) {
      return b.k - a.k || b.kb - a.kb || (a.path < b.path ? -1 : 1);
    });
    return {
      cap: cap, used: usedB, free: cap - usedB, clusterKB: CLUSTER_KB,
      total: Math.round((fileFrag + freeFrag) / 2), file: fileFrag, freeSpace: freeFrag,
      files: n, avgKB: n ? Math.round(kbSum / n) : 0, fragFiles: fragFiles, excess: excess,
      avgPieces: n ? (pieceSum / n) : 1, dirs: dirs, pageKB: page ? page.kb : 0, pagePieces: page ? page.k : 0,
      fragmented: list
    };
  }

  /* one stripe of a band for each STRIPES-th of the volume: red if any of it is a file in
     pieces, blue if any of it is a file, white if it is free */
  function stripes(L) {
    var out = [], N = L.N;
    for (var s = 0; s < STRIPES; s++) {
      var a = Math.floor(s * N / STRIPES), b = Math.floor((s + 1) * N / STRIPES), v = FREE;
      for (var c = a; c < b; c++) { if (L.map[c] === FRAG) { v = FRAG; break; } if (L.map[c]) v = GOOD; }
      out.push(v);
    }
    return out;
  }

  /* ---------- the report ---------- */

  function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
  function reportText(key, F) {
    function line(label, v) { return '    ' + pad(LANG.t(label), 29) + '= ' + v; }
    function head(s) { return LANG.t(s); }
    var G = S.group, MB = 1048576;
    return [
      LANG.t('Volume (' + key + ')'),
      line('Volume size', G(Math.round(F.cap / MB)) + ' MB'),
      line('Cluster size', F.clusterKB + ' KB'),
      line('Used space', G(Math.round(F.used / MB)) + ' MB'),
      line('Free space', G(Math.round(F.free / MB)) + ' MB'),
      line('Percent free space', Math.round(100 * F.free / F.cap) + ' %'),
      '',
      head('Volume fragmentation'),
      line('Total fragmentation', F.total + ' %'),
      line('File fragmentation', F.file + ' %'),
      line('Free space fragmentation', F.freeSpace + ' %'),
      '',
      head('File fragmentation'),
      line('Total files', G(F.files)),
      line('Average file size', G(F.avgKB) + ' KB'),
      line('Total fragmented files', G(F.fragFiles)),
      line('Total excess fragments', G(F.excess)),
      line('Average fragments per file', F.avgPieces.toFixed(2)),
      '',
      head('Pagefile fragmentation'),
      line('Pagefile size', G(Math.round(F.pageKB / 1024)) + ' MB'),
      line('Total fragments', G(F.pagePieces)),
      '',
      head('Directory fragmentation'),
      line('Total directories', G(F.dirs)),
      line('Fragmented directories', '0'),
      line('Excess directory fragments', '0')
    ].join('\n');
  }

  /* ---------- the window ---------- */

  function injectCss() {
    if (document.getElementById('dfrg-css')) return;
    var s = document.createElement('style');
    s.id = 'dfrg-css';
    s.textContent =
      '.dfrg{position:absolute;inset:0 0 20px 0;display:flex;flex-direction:column;gap:6px;padding:6px 8px;background:var(--face)}' +
      '.dfrg > .cp-table{flex:0 0 118px}' +
      '.dfrg-band{display:flex;height:28px;width:612px;flex:0 0 auto;background:#fff;border:2px solid transparent;border-image:var(--sunken-edge);overflow:hidden}' +
      '.dfrg-band i{flex:0 0 2px;height:100%;background:#fff}' +
      '.dfrg-band i.s1{background:#0000FF}.dfrg-band i.s2{background:#FF0000}' +
      '.dfrg-btns{display:flex;gap:6px;margin-top:4px}.dfrg-btns button{min-width:75px}' +
      '.dfrg-legend{display:flex;gap:14px;align-items:center;margin-top:6px}' +
      '.dfrg-legend span{display:flex;align-items:center;gap:4px}' +
      '.dfrg-legend b{display:block;width:12px;height:12px;border:1px solid #000;box-sizing:border-box}' +
      '.dfrg-report{flex:0 0 auto;height:140px;background:var(--window);border:2px solid transparent;border-image:var(--sunken-edge);' +
        'overflow:auto;font:12px "Citrouille Mono",monospace;line-height:14px;padding:2px 4px;white-space:pre}';
    document.head.appendChild(s);
  }

  function open(key) {
    key = key || 'C:';
    var df = null;
    var win = WM.open({
      id: 'defrag', app: 'defrag', title: 'Disk Defragmenter', icon: I + 'defrag16.png',
      width: 636, height: 476, minWidth: 636, minHeight: 440,
      menu: [
        { label: '&Action', ctx: 'dfrg', items: function () { return df ? actionMenu(df) : []; } },
        { label: '&View', items: function () { return [{ label: '&Choose Columns...', disabled: true }, '-', { label: 'C&ustomise...', disabled: true }]; } },
        { label: '&Help', items: function () { return [
          { label: '&Help Topics', key: 'F1', action: function () { APPS.helpTopics('defrag'); } },
          { label: '&About Disk Defragmenter', action: function () {
            APPS.dialog.quiet('About Disk Defragmenter', 'Citrouille Disk Defragmenter\nCitrouille Tarte 2000',
                              { icon: I + 'defrag16.png', symbol: I + 'defrag32.png' });
          } }]; } }
      ],
      onClose: function () { if (df) df.stop(true); },
      build: function (body, w) { df = build(body, w, key); w.df = df; }
    });
    win.accel = function (e) {
      if (!e.altKey && !e.ctrlKey && e.key === 'F1') { APPS.helpTopics('defrag'); return true; }
      return false;
    };
    return win;
  }

  function actionMenu(df) {
    return [
      { label: '&Analyse', disabled: df.busy(), action: function () { df.analyse(); } },
      { label: '&Defragment', disabled: df.busy(), action: function () { df.defragment(); } },
      { label: df.paused() ? '&Resume' : '&Pause', disabled: !df.busy(), action: function () { df.pause(); } },
      { label: '&Stop', ctx: 'dfrg', disabled: !df.busy(), action: function () { df.stop(); } },
      { label: '&View Report', disabled: df.busy() || !df.analysed(), action: function () { df.report(); } },
      '-',
      { label: '&Help', action: function () { APPS.helpTopics('defrag'); } }
    ];
  }

  function build(body, win, startKey) {
    injectCss();
    var u = ui();
    var disks = S.hardDisks(), cur = disks.indexOf(startKey) >= 0 ? startKey : disks[0];
    /* what each volume shows: its status, the two bands and the figures last found */
    var V = {};
    disks.forEach(function (k) { V[k] = { status: '', before: null, after: null, fig: null, did: false }; });
    var timer = null, paused = false, running = '';
    var root = el('div', 'dfrg', body);
    var table = null, listRows = null;

    function rowsFor() {
      return disks.map(function (k) {
        var cap = S.capacityBytes(k), free = S.freeBytes(k), g = S.group, MB = 1048576;
        return { icon: I + 'drive-hdd16.png', cols: ['(' + k + ')', V[k].status, 'FAT', g(Math.round(cap / MB)) + ' MB',
                                                   g(Math.round(free / MB)) + ' MB', Math.round(100 * free / cap) + ' %'] };
      });
    }
    function drawList() {
      if (table) { table.list.redraw(rowsFor(), true); }
    }
    table = CPANEL.table(['Volume', 'Session Status', 'File System', 'Capacity', 'Free Space', '% Free Space'],
                         [112, 110, 92, 100, 100, 88], rowsFor(),
                         { picked: disks.indexOf(cur), onPick: function (i) { if (!running) { cur = disks[i]; drawBands(); setButtons(); } },
                           align: ['l', 'l', 'l', 'r', 'r', 'r'] });
    root.appendChild(table);

    var before = el('div', null, root, 'Estimated disk usage before defragmentation:');
    var bandB = el('div', 'dfrg-band', root);
    var after = el('div', null, root, 'Estimated disk usage after defragmentation:');
    var bandA = el('div', 'dfrg-band', root);
    var cellsB = [], cellsA = [], i;
    for (i = 0; i < STRIPES; i++) { cellsB.push(el('i', null, bandB)); cellsA.push(el('i', null, bandA)); }
    function paint(cells, list) {
      for (var j = 0; j < STRIPES; j++) cells[j].className = list && list[j] ? 's' + list[j] : '';
    }
    function drawBands() { paint(cellsB, V[cur].before); paint(cellsA, V[cur].after); }

    var btns = el('div', 'dfrg-btns', root);
    var bAnalyse = u.button('Analyse', function () { analyse(); }, null);
    var bDefrag = u.button('Defragment', function () { defragment(); });
    var bPause = u.button('Pause', function () { pause(); });
    var bStop = u.button('Stop', function () { stop(); });
    var bReport = u.button('View Report', function () { report(); });
    [bAnalyse, bDefrag, bPause, bStop, bReport].forEach(function (b) { btns.appendChild(b); });
    var legend = el('div', 'dfrg-legend', root);
    [['Fragmented files', '#FF0000'], ['Contiguous files', '#0000FF'], ['System files', '#008000'], ['Free space', '#FFFFFF']].forEach(function (l) {
      var s = el('span', null, legend);
      el('b', null, s).style.background = l[1];
      s.appendChild(document.createTextNode(l[0]));
    });
    var sb = el('div', 'statusbar', body); el('span', 'grow', sb);

    function setButtons() {
      var busy = !!running;
      bAnalyse.disabled = busy; bDefrag.disabled = busy;
      bPause.disabled = !busy; bStop.disabled = !busy;
      bPause.querySelector('span').textContent = paused ? 'Resume' : 'Pause';
      bReport.disabled = busy || !V[cur].fig;
    }
    function setStatus(s) { V[cur].status = s; drawList(); }

    /* ----- analysing ----- */
    var frame = null;
    function frames(n, step, done) {
      var t = 0;
      clearInterval(timer);
      frame = { step: step, done: done };
      timer = setInterval(function () {
        if (paused) return;
        t++;
        step(t / n);
        if (t >= n) { clearInterval(timer); timer = null; frame = null; done(); }
      }, 40);
    }

    function analyse(then) {
      if (running) return;
      var k = cur, v = V[k], L = layout(k), now = stripes(L), tidy = stripes(layout(k, true));
      running = 'analyse'; paused = false;
      v.before = null; v.after = null; drawBands(); setStatus('Analysing'); setButtons();
      frames(30, function (f) {
        var n = Math.floor(f * STRIPES), part = [];
        for (var j = 0; j < STRIPES; j++) part.push(j < n ? now[j] : 0);
        v.before = part;
        if (k === cur) paint(cellsB, part);
      }, function () {
        v.before = now; v.after = tidy; v.fig = figures(L); v.fig.before = true;
        running = ''; v.status = 'Analysed'; drawList(); drawBands(); setButtons();
        if (then) { then(); return; }
        var need = v.fig.total >= 10;
        APPS.dialog('Disk Defragmenter',
                    'Analysis is complete for: (' + k + ')\n\n' + (need ? 'You should defragment this volume.' : 'You do not need to defragment this volume.'),
                    { buttons: ['View Report', 'Defragment', 'Close'], width: 380, onPick: function (a) {
                      if (a === 'View Report') report(); else if (a === 'Defragment') defragment();
                    } });
      });
    }

    /* ----- defragmenting ----- */
    function defragment() {
      if (running) return;
      var k = cur, v = V[k], L = layout(k), now = stripes(L), tidy = stripes(layout(k, true));
      running = 'defrag'; paused = false;
      v.before = now; v.after = now.slice(); v.fig = figures(L); v.fig.before = true;
      drawBands(); setStatus('Defragmenting'); setButtons();
      frames(70, function (f) {
        var front = Math.floor(f * STRIPES), part = [];
        for (var j = 0; j < STRIPES; j++) part.push(j < front ? tidy[j] : now[j]);
        v.after = part;
        if (k === cur) paint(cellsA, part);
      }, function () { finish(k, v); });
    }
    function finish(k, v) {
      var node = FS.resolve(k);
      node.frag = { done: collect(k).map(function (f) { return f.h; }) };
      var L = layout(k);
      v.after = stripes(L); v.fig = figures(L); v.fig.before = false; v.did = true;
      running = ''; paused = false; v.status = 'Defragmented'; drawList(); drawBands(); setButtons();
      APPS.dialog('Disk Defragmenter', 'Defragmentation is complete for: (' + k + ').',
                  { buttons: ['View Report', 'Close'], width: 380, onPick: function (a) { if (a === 'View Report') report(); } });
    }

    function pause() { if (!running) return; paused = !paused; setStatus(paused ? 'Paused' : (running === 'analyse' ? 'Analysing' : 'Defragmenting')); setButtons(); }
    /* Stop leaves the bands as they are. Closing the window stops too, without a word. */
    function stop(closing) {
      clearInterval(timer); timer = null; frame = null;
      if (!running) return;
      running = ''; paused = false;
      V[cur].status = '';
      if (!closing) { drawList(); setButtons(); }
    }

    /* ----- the report ----- */
    function report() {
      var v = V[cur], F = v.fig, k = cur;
      if (!F) return;
      var title = F.before ? 'Analysis Report' : 'Defragmentation Report';
      u.box('dfrgreport', title, I + 'defrag16.png', 424, 400, function (d, w) {
        d.appendChild(u.text('Volume information:'));
        var pane = el('div', 'dfrg-report', d);
        pane.textContent = reportText(k, F);
        d.appendChild(u.text('Most fragmented files:'));
        var rows = F.fragmented.slice(0, 200).map(function (f) {
          return { cols: [String(f.k), S.group(f.kb) + ' KB', f.path] };
        });
        var t = CPANEL.table(['Fragments', 'File Size', 'File name'], [64, 72, 242], rows, { widths: [64, 72, 242], align: ['r', 'r', 'l'] });
        t.style.flex = '1 1 auto'; t.style.minHeight = '60px';
        d.appendChild(t);
        var bd = u.button('Defragment', function () { WM.close(w); defragment(); });
        bd.disabled = !F.before || !!running;
        var bp = u.button('Print', function () { APPS.noPrinter('Disk Defragmenter'); });
        var bs = u.button('Save As', function () { S.saveText('Disk Defragmenter', 'Report.txt', reportText(k, F)); });
        var bc = u.button('Close', function () { WM.close(w); });
        w.defButton = bc;
        d.appendChild(u.btnRow(bd, bp, bs, bc));
      });
    }

    drawBands(); setButtons();
    if (disks.length) table.list.pick(disks.indexOf(cur));
    return {
      win: win, analyse: analyse, defragment: defragment, pause: pause, stop: stop, report: report,
      busy: function () { return !!running; }, paused: function () { return paused; },
      analysed: function () { return !!V[cur].fig; }, volumes: V, current: function () { return cur; },
      bands: function () { return { before: V[cur].before, after: V[cur].after }; },
      select: function (k) { cur = k; table.list.pick(disks.indexOf(k)); drawBands(); setButtons(); },
      /* the checks run the animation to its end at once */
      finishNow: function () {
        var f = frame;
        if (!f) return;
        clearInterval(timer); timer = null; frame = null; paused = false;
        f.step(1); f.done();
      }
    };
  }

  /* ---------- the program ---------- */
  APPS.registry.defrag = {
    label: 'Disk Defragmenter', icon: I + 'defrag32.png', icon16: I + 'defrag16.png',
    exe: 'dfrg.exe', size: 258, dir: 'C:\\Citrouille\\System', group: 'Accessories\\System Tools',
    comment: 'Rearranges the files on a disk so that programs start faster',
    run: function () { return open(); }
  };
  S.register('defrag', function (key) { return open(key); });

  return { open: open, layout: layout, figures: figures, stripes: stripes, reportText: reportText, STRIPES: STRIPES, CLUSTER_KB: CLUSTER_KB };
})();
