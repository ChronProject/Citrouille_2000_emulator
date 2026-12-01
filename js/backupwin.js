/* Citrouille Tarte 2000 - Backup (the window)

   The Backup window of Windows 2000's ntbackup: the tabs Welcome, Backup, Restore and
   Schedule Jobs, the menus Job, View, Tools and Help, the Backup Job Information box, the
   options and the Emergency Repair Disk. The Backup and Restore tabs share the tree of
   check boxes with the wizards. Add Job on the Schedule Jobs tab goes through the Backup
   Wizard and then the Scheduled Task Wizard of Control Panel, which makes the task that
   opens Backup with the job; the calendar shows the tasks that run a job on the days they
   fall. A tape drive is absent: where the real program offers Tape, the only choice is File. */

var BACKUPWIN = (function () {

  var I = 'assets/icons/';
  var B = BACKUP, U = BACKUPUI, R = BACKUPRUN, S = SYSTOOLS, C = CPANEL;
  function ui() { return SHELL._ui; }
  function el(tag, cls, parent, text) { return S.el(tag, cls, parent, text); }
  function text(s) { return ui().text(s); }

  /* ---------- Backup Job Information, Advanced and the options ---------- */

  function advancedDialog(job) {
    var u = ui();
    return u.box('bkadvanced', 'Advanced Backup Options', I + 'backup16.png', 340, 220, function (d, w) {
      var v = { verify: job.verify, type: job.type };
      var c = C.controls(v, function () { });
      d.appendChild(c.check('Verify data after backup', 'verify'));
      d.appendChild(c.check('Use hardware compression, if available', null, { disabled: true }));
      d.appendChild(text('Backup type:'));
      var note = text(R.TYPE_TEXT[v.type]);
      var cb = u.combo(R.TYPES.map(function (t) { return { value: t[0], label: t[1] }; }), v.type, function (x) { v.type = x; note.textContent = R.TYPE_TEXT[x]; });
      cb.style.width = '160px'; d.appendChild(cb); d.appendChild(note);
      d.appendChild(el('div', 'sh-grow'));
      var ok = u.button('OK', function () { job.verify = v.verify; job.type = v.type; WM.close(w); });
      w.defButton = ok;
      d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
    });
  }

  function jobInfo(job, onStart) {
    var u = ui();
    return u.box('bkjobinfo', 'Backup Job Information', I + 'backup16.png', 400, 320, function (d, w) {
      var have = !!B.readBkf(job.dest);
      d.appendChild(text('Backup description:'));
      var f1 = u.field(job.desc); f1.addEventListener('input', function () { job.desc = f1.value; }); d.appendChild(f1);
      d.appendChild(text('If the media is overwritten, use this label to identify this media:'));
      var f2 = u.field(job.label); f2.addEventListener('input', function () { job.label = f2.value; }); d.appendChild(f2);
      var v = { mode: have ? job.mode : 'replace' };
      C.controls(v, function () { job.mode = v.mode; }).radios('mode', [['append', 'Append this backup to the media'],
        ['replace', 'Replace the data on the media with this backup']], { disabled: !have }).forEach(function (r) { d.appendChild(r); });
      var own = C.controls({ o: false }, function () { }).check('Allow only the owner and the Administrator access to the backup data and to any backups appended to this media', 'o');
      d.appendChild(own);
      d.appendChild(el('div', 'sh-grow'));
      var go = u.button('Start Backup', function () { job.mode = v.mode; WM.close(w); onStart(job); });
      w.defButton = go;
      d.appendChild(u.btnRow(u.button('Schedule...', function () {
        job.mode = v.mode; WM.close(w);
        job.name = job.desc;
        R.scheduleJob(job);
      }), u.button('Advanced...', function () { advancedDialog(job); }), go, u.button('Cancel', function () { WM.close(w); })));
    });
  }

  function optionsDialog() {
    var u = ui(), v = { type: B.ST.type, verify: B.ST.verify, log: B.ST.log, replace: B.ST.replace, compute: B.ST.compute, catalogs: B.ST.catalogs };
    return u.box('bkoptions', 'Options', I + 'backup16.png', 380, 360, function (d, w) {
      var c = C.controls(v, function () { });
      u.tabs(d, [
        { label: 'General', build: function (p) {
          p.appendChild(c.check('Compute selection information before backup and restore operations', 'compute'));
          p.appendChild(c.check('Use the catalogs on the media to speed up building restore catalogs on disk', 'catalogs'));
          p.appendChild(c.check('Verify data after the backup completes', 'verify'));
          p.appendChild(c.check('Back up the contents of mounted drives', null, { disabled: true }));
        } },
        { label: 'Restore', build: function (p) {
          p.appendChild(text('When restoring files that already exist:'));
          c.radios('replace', [['never', 'Do not replace the file on my computer (recommended)'],
            ['older', 'Replace the file on disk only if the file on disk is older'], ['always', 'Always replace the file on my computer']]).forEach(function (r) { p.appendChild(r); });
        } },
        { label: 'Backup Type', build: function (p) {
          p.appendChild(text('Default Backup Type:'));
          var note = text(R.TYPE_TEXT[v.type]);
          var cb = u.combo(R.TYPES.map(function (t) { return { value: t[0], label: t[1] }; }), v.type, function (x) { v.type = x; note.textContent = R.TYPE_TEXT[x]; });
          cb.style.width = '160px'; p.appendChild(cb); p.appendChild(note);
        } },
        { label: 'Backup Log', build: function (p) {
          c.radios('log', [['detailed', 'Detailed'],
                           ['summary', 'Summary'], ['none', 'Do not log']]).forEach(function (r) { p.appendChild(r); });
          p.appendChild(text('Summary: logs only key operations, such as starting the backup and failing to open files.'));
        } }
      ]);
      function apply() { Object.keys(v).forEach(function (k) { B.ST[k] = v[k]; }); B.save(); }
      var ok = u.button('OK', function () { apply(); WM.close(w); });
      w.defButton = ok;
      d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
    });
  }

  /* ---------- the Emergency Repair Disk ---------- */

  function repairDisk() {
    var u = ui(), v = { reg: false };
    return u.box('bkerd', 'Emergency Repair Diskette', I + 'backup16.png', 380, 220, function (d, w) {
      d.appendChild(text('Insert a blank formatted floppy disk into the floppy disk drive. The repair information is saved on it, and can help you repair your computer if its system files are damaged or erased.'));
      d.appendChild(C.controls(v, function () { }).check('Also back up the registry to the repair directory', 'reg'));
      d.appendChild(el('div', 'sh-grow'));
      var ok = u.button('OK', function () {
        WM.close(w);
        var p = S.progress({ id: 'bkerdrun', title: 'Emergency Repair Diskette', icon: I + 'backup16.png', text: 'Creating the Emergency Repair Diskette.', width: 340, height: 120 });
        var n = 0, t = setInterval(function () {
          n++; p.set(n / 4);
          if (n < 4) return;
          clearInterval(t); p.close();
          var err = B.createRepairDisk(v.reg);
          if (window.EXPLORERS) EXPLORERS.refreshAll();
          if (err) APPS.dialog.error('Emergency Repair Diskette', err);
          else APPS.dialog('Emergency Repair Diskette', 'Please label the disk you just created "Emergency Repair Disk" and keep it in a safe place.');
        }, 300);
      });
      w.defButton = ok;
      d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
    });
  }

  /* ---------- the Schedule Jobs calendar ---------- */

  function jobTasks() { return C.S.tasks.list.filter(function (t) { return t.job && B.ST.jobs[t.job]; }); }

  function calendar(host, onAdd) {
    var u = ui(), now = RUNDEAN.now(), y = now.getFullYear(), m = now.getMonth() + 1;
    var top = u.row(), title = text(''), grid = el('div', 'bk-cal', host);
    title.className += ' bk-big'; title.style.flex = '1 1 auto';
    var prev = u.button('<', function () { if (--m < 1) { m = 12; y--; } draw(); });
    var next = u.button('>', function () { if (++m > 12) { m = 1; y++; } draw(); });
    prev.style.minWidth = next.style.minWidth = '24px';
    top.appendChild(title); top.appendChild(prev); top.appendChild(next);
    top.appendChild(u.button('Today', function () { var n = RUNDEAN.now(); y = n.getFullYear(); m = n.getMonth() + 1; draw(); }));
    top.appendChild(u.button('Add Job', function () { onAdd(function () { draw(); }); }));
    host.insertBefore(top, grid);
    function jobsOn(d) {
      var from = Date.UTC(y, m - 1, d, 0, 0), to = from + 86400000;
      return jobTasks().filter(function (t) { var r = C.nextRun(t, from - 1); return r !== null && r !== undefined && r >= from && r < to; });
    }
    function draw() {
      title.textContent = REGIONAL.monthName(m) + ' ' + y;
      grid.innerHTML = '';
      var dmin = REGIONAL.current().daysMin;
      RUNDEAN.WEEKDAYS.forEach(function (wd, i) { el('div', 'bk-day h', grid, dmin[i]); });
      var first = RUNDEAN.weekday(y, m, 1), n = RUNDEAN.now();
      for (var i = 1; i < first; i++) el('div', 'bk-day', grid);
      for (var d = 1; d <= RUNDEAN.monthDays(m, y); d++) (function (d) {
        var c = el('div', 'bk-day' + (y === n.getFullYear() && m === n.getMonth() + 1 && d === n.getDate() ? ' today' : ''), grid);
        el('span', null, c, String(d));
        jobsOn(d).forEach(function (t) {
          var im = el('img', null, c); im.src = I + 'backup16.png'; im.alt = ''; im.title = t.name;
          im.onclick = function () { jobDialog(t, draw); };
        });
      })(d);
    }
    draw();
    return { draw: draw, jobsOn: jobsOn };
  }

  function jobDialog(t, after) {
    var u = ui();
    return u.box('bkjob', 'Scheduled Job Options', I + 'backup16.png', 340, 160, function (d, w) {
      d.appendChild(text('Job name:'));
      var f = u.field(t.name); f.readOnly = true; d.appendChild(f);
      d.appendChild(el('div', 'sh-grow'));
      d.appendChild(u.btnRow(u.button('Properties', function () { C.taskProps(t); }),
        u.button('Delete', function () {
          C.S.tasks.list = C.S.tasks.list.filter(function (x) { return x !== t; }); C.store('tasks'); C.refresh();
          delete B.ST.jobs[t.job]; B.save(); WM.close(w); if (after) after();
        }), u.button('OK', function () { WM.close(w); })));
    });
  }

  /* ---------- the window ---------- */

  function injectCss() { U.injectCss(); }

  function open(o) {
    o = o || {};
    injectCss();
    var api = null;
    var win = WM.open({
      id: 'backup', app: 'backup', title: 'Backup - [Untitled]', icon: I + 'backup16.png', width: 640, height: 470, minWidth: 560, minHeight: 420,
      menu: [
        { label: '&Job', items: function () { return api ? jobMenu(api) : []; } },
        { label: '&View', ctx: 'bk', items: function () { return [{ label: '&Status Bar', checked: api ? api.status() : true, action: function () { if (api) api.toggleStatus(); } }]; } },
        { label: '&Tools', items: function () { return [
          { label: '&Backup Wizard', action: function () { R.backupWizard(); } },
          { label: '&Restore Wizard', action: function () { R.restoreWizard(); } }, '-',
          { label: '&Create an Emergency Repair Disk', action: function () { repairDisk(); } },
          { label: 'Re&port...', action: function () { FS.ensureFolder('C:\\Citrouille\\Backup Logs'); APPS.explore('C:\\Citrouille\\Backup Logs'); } }, '-',
          { label: '&Options...', action: function () { optionsDialog(); } }]; } },
        { label: '&Help', items: function () { return [
          { label: '&Contents', key: 'F1', action: function () { APPS.helpTopics('backup'); } },
          { label: '&Search for Help on...', action: function () { HELP.openTab(1, 'backup'); } },
          { label: '&Using Help', action: function () { APPS.helpTopics('usinghelp'); } }, '-',
          { label: '&About Backup', action: function () {
            APPS.dialog.quiet('About Backup', 'Citrouille Backup\nCitrouille Tarte 2000', { icon: I + 'backup16.png', symbol: I + 'backup32.png' });
          } }]; } }
      ],
      build: function (body, w) { api = build(body, w); w.bk = api; if (o.tab !== undefined) api.tabs.show(o.tab); }
    });
    win.accel = function (e) {
      if (!e.altKey && !e.ctrlKey && e.key === 'F1') { APPS.helpTopics('backup'); return true; }
      return false;
    };
    return win;
  }

  function jobMenu(api) {
    return [
      { label: '&New', action: function () { api.newJob(); } },
      { label: '&Load Selections...', action: function () { api.loadSelections(); } },
      { label: '&Save Selections', action: function () { api.saveSelections(false); } },
      { label: 'Save Selections &As...', action: function () { api.saveSelections(true); } }, '-',
      { label: 'E&xit', action: function () { WM.close(api.win); } }
    ];
  }

  function build(body, win) {
    var u = ui(), d = el('div', 'sh-wrap', body);
    var job = R.newJob(), bks = null, refreshOpts = function () { };
    var sb = el('div', 'statusbar', body); el('span', 'grow', sb);
    d.style.bottom = '20px';
    var tabs = u.tabs(d, [
      { label: 'Welcome', build: function (p) {
        p.appendChild(text('Welcome to the Citrouille Tarte 2000 Backup and Recovery Tools')).className += ' bk-big';
        p.appendChild(text('You can back up your programs and files, restore them from a backup, and make an Emergency Repair Disk.'));
        [['Backup Wizard', 'The Backup Wizard helps you create a backup of your programs and files.', function () { R.backupWizard(); }],
         ['Restore Wizard', 'The Restore Wizard helps you restore your programs and files from a backup.', function () { R.restoreWizard(); }],
         ['Emergency Repair Disk', 'Creates a disk that can help you repair your computer if its system files are damaged or erased.', function () { repairDisk(); }]].forEach(function (r) {
          var b = u.button(r[0], r[2]); b.style.minWidth = '150px'; b.style.flex = '0 0 150px';
          var t = text(r[1]); t.style.flex = '1 1 auto';
          var row = u.row(b, t); row.style.alignItems = 'flex-start'; p.appendChild(row);
        });
      } },
      { label: 'Backup', build: function (p) {
        p.appendChild(text('Click to select the check box for any drive, folder, or file that you want to back up.'));
        var pane = U.selPane(p, B.backupRoots(), job.marks, {});
        api.pane = pane;
        var bottom = el('div', null, p); bottom.style.cssText = 'display:flex;gap:8px;flex:0 0 auto';
        var left = el('div', null, bottom); left.style.cssText = 'display:flex;flex-direction:column;gap:4px;flex:1 1 auto';
        var cb = u.combo([{ value: 'file', label: 'File' }], 'file', function () { }); cb.style.width = '140px';
        left.appendChild(u.row(text('Backup destination:'), cb));
        var f = u.field(job.dest); f.style.flex = '1 1 auto'; f.addEventListener('input', function () { job.dest = f.value; });
        left.appendChild(u.row(text('Backup media or file name:'), f, u.button('Browse...', function () { R.browseBackupFile(f, function (x) { job.dest = x; }); })));
        var right = el('div', null, bottom); right.style.cssText = 'display:flex;flex-direction:column;gap:4px;flex:0 0 150px';
        var opts = text(''); right.appendChild(opts);
        refreshOpts = function () { opts.textContent = 'Backup options:\n' + R.typeName(job.type) + ' backup. ' + (B.ST.log === 'none' ? 'No log.' : B.ST.log === 'detailed' ? 'Detailed log.' : 'Summary log.'); };
        refreshOpts();
        var start = u.button('Start Backup', function () { startBackup(); });
        right.appendChild(start);
        function startBackup() {
          if (!Object.keys(job.marks).some(function (k) { return job.marks[k]; })) {
            APPS.dialog.warning('Backup', 'You have not selected anything to back up. Select at least one item.'); return;
          }
          var e = R.destError(job.dest);
          if (e) { APPS.dialog.error('Backup', e); return; }
          var n = FS.resolve(job.dest);
          job.mode = n && n.bkf ? 'append' : 'replace';
          job.type = B.ST.type; job.verify = B.ST.verify;
          var when = B.stamp(); job.desc = 'Set created ' + when; job.label = 'Media created ' + when;
          jobInfo(job, function (j) { R.runBackup(j); });
        }
        api.startBackup = startBackup;
      } },
      { label: 'Restore', build: function (p) {
        p.appendChild(text('Click to select the check box for any drive, folder, or file that you want to restore.'));
        var rv = { marks: {}, where: 'original', alt: '' };
        var pane = U.selPane(p, U.restoreRoots(), rv.marks, {});
        api.rpane = pane; api.rv = rv;
        var bottom = el('div', null, p); bottom.style.cssText = 'display:flex;gap:8px;flex:0 0 auto';
        var left = el('div', null, bottom); left.style.cssText = 'display:flex;flex-direction:column;gap:4px;flex:1 1 auto';
        var alt = u.field(''); alt.style.flex = '1 1 auto'; alt.addEventListener('input', function () { rv.alt = alt.value; });
        function sync() { alt.disabled = rv.where === 'original'; }
        var cb = u.combo([{ value: 'original', label: 'Original location' }, { value: 'alternate', label: 'Alternate location' },
                          { value: 'single', label: 'Single folder' }], 'original', function (v) { rv.where = v; sync(); });
        cb.style.width = '160px';
        left.appendChild(u.row(text('Restore files to:'), cb));
        left.appendChild(u.row(text('Alternate location:'), alt, u.button('Browse...', function () { C.browseFolder(function (x) { alt.value = rv.alt = x; }); })));
        sync();
        var right = el('div', null, bottom); right.style.cssText = 'display:flex;flex-direction:column;gap:4px;flex:0 0 110px';
        right.appendChild(u.button('Import File...', function () { R.importFile(function () { pane.draw(); }); }));
        right.appendChild(u.button('Start Restore', function () { startRestore(); }));
        function startRestore() {
          var list = U.restorePlan(rv.marks);
          if (!list.length) { APPS.dialog.warning('Restore', 'You have not selected anything to restore. Select at least one item.'); return; }
          if (rv.where !== 'original' && !(FS.resolve(rv.alt) && FS.resolve(rv.alt).type === 'folder')) {
            APPS.dialog.error('Restore', 'The system cannot find the path specified.'); return;
          }
          APPS.dialog('Confirm Restore', 'Click OK to start the restore operation.', { kind: 'question', buttons: ['OK', 'Cancel'], onPick: function (a) {
            if (a === 'OK') R.runRestore(list, { where: rv.where, alt: rv.alt, replace: B.ST.replace });
          } });
        }
        api.startRestore = startRestore;
      } },
      { label: 'Schedule Jobs', build: function (p) {
        api.cal = calendar(p, function (done) { R.backupWizard({ later: true, done: done }); });
      } }
    ]);
    var api = {
      win: win, tabs: tabs, job: job,
      status: function () { return sb.style.display !== 'none'; },
      toggleStatus: function () { var on = sb.style.display === 'none'; sb.style.display = on ? '' : 'none'; d.style.bottom = on ? '20px' : '0'; },
      newJob: function () { var j = R.newJob(); Object.keys(job.marks).forEach(function (k) { delete job.marks[k]; }); job.dest = j.dest; if (api.pane) api.pane.draw(); },
      loadSelections: function () {
        APPS.fileDialog({ mode: 'open', path: 'C:\\My Documents', exts: ['bks'], kind: 'Backup Selection Files', onPick: function (n, full) {
          if (!n || !n.bks) { APPS.dialog.error('Load Selections', 'The file is not a backup selection file.'); return; }
          Object.keys(job.marks).forEach(function (k) { delete job.marks[k]; });
          Object.keys(n.bks.marks).forEach(function (k) { job.marks[k] = n.bks.marks[k]; });
          job.dest = n.bks.dest || job.dest; bks = full;
          if (api.pane) api.pane.draw(); tabs.show(1);
        } });
      },
      saveSelections: function (as) {
        function write(existing, full) {
          var node = existing, leaf = full.split('\\').pop();
          if (!node) { node = FS.file(leaf, 'bks', 1, ''); if (!FS.add(FS.parentPath(full), node)) return; }
          node.bks = { marks: B.clone(job.marks), dest: job.dest }; bks = full;
        }
        if (bks && !as && FS.resolve(bks)) { write(FS.resolve(bks), bks); return; }
        APPS.fileDialog({ mode: 'save', path: 'C:\\My Documents', name: 'Backup.bks', exts: ['bks'], kind: 'Backup Selection Files', defExt: 'bks', onPick: write });
      }
    };
    return api;
  }

  /* ---------- the program ---------- */

  function run(node, path, opts) {
    if (opts && opts.job) {
      var job = B.ST.jobs[opts.job];
      if (job) R.runBackup(job);
      return null;
    }
    var w = open();
    if (node && node.bkf) {
      if (B.ST.catalog.map(function (x) { return x.toLowerCase(); }).indexOf(String(path).toLowerCase()) < 0) { B.ST.catalog.push(path); B.save(); }
      if (w.bk) { w.bk.tabs.show(2); if (w.bk.rpane) w.bk.rpane.draw(); }
    }
    return w;
  }

  APPS.registry.backup = {
    label: 'Backup', icon: I + 'backup32.png', icon16: I + 'backup16.png',
    exe: 'backup.exe', size: 306, dir: 'C:\\Citrouille\\System', group: 'Accessories\\System Tools',
    comment: 'Backs up and restores your programs and files',
    run: function (node, path, opts) { return run(node, path, opts); }
  };
  FS.addType('bkf', { icon: I + 'backup16.png', big: I + 'backup32.png', type: 'Backup File', open: 'backup', binary: true });
  FS.addType('bks', { icon: I + 'file16.png', big: I + 'file32.png', type: 'Backup Selection File', open: 'notepad' });
  S.register('backup', function () { return open(); });

  return { open: open, run: run, repairDisk: repairDisk, optionsDialog: optionsDialog, calendar: calendar, jobInfo: jobInfo };
})();
