/* Citrouille Tarte 2000 - Backup (running a backup or a restore, and the wizards)

   executeBackup and executeRestore do the work at once and say what happened; runBackup and
   runRestore show it in the Backup Progress and Restore Progress boxes, a little at a time,
   and call them at the end. The Backup Wizard and the Restore Wizard are Control Panel's
   wizard frame with the pages Windows 2000's had. The window is js/backupwin.js. */

var BACKUPRUN = (function () {

  var I = 'assets/icons/';
  var B = BACKUP, U = BACKUPUI, S = SYSTOOLS, C = CPANEL;
  function ui() { return SHELL._ui; }
  function text(s) { return ui().text(s); }
  function lower(s) { return String(s).toLowerCase(); }

  var TYPES = [['normal', 'Normal'], ['copy', 'Copy'], ['incremental', 'Incremental'], ['differential', 'Differential'], ['daily', 'Daily']];
  var TYPE_TEXT = {
    normal: 'Backs up all selected files and marks each one as backed up.',
    copy: 'Backs up all selected files without marking them as backed up.',
    incremental: 'Backs up only the selected files that have changed since the last backup, and marks them as backed up.',
    differential: 'Backs up only the selected files that have changed since the last backup, without marking them as backed up.',
    daily: 'Backs up the selected files that have changed since the last backup, without marking them as backed up.'
  };
  function typeName(t) { return TYPES.filter(function (x) { return x[0] === t; })[0][1]; }

  function newJob() {
    var when = B.stamp();
    return { marks: {}, dest: 'C:\\My Documents\\Backup.bkf', mode: 'append', desc: 'Set created ' + when, label: 'Media created ' + when,
             type: B.ST.type, verify: B.ST.verify, name: '' };
  }

  /* ---------- backing up ---------- */

  /* Does a backup now. Gives { err, plan, log } where err is null or the words of the error. */
  function executeBackup(job, secs) {
    var pl = B.plan(job.marks, { type: job.type, skip: job.dest });
    var started = B.stamp();
    var existing = B.readBkf(job.dest);
    var mode = existing ? job.mode : 'replace';
    var set = B.makeSet(pl, job.desc, job.label, job.type);
    var err = B.writeBkf(job.dest, mode, set);
    var res = { err: err, plan: pl, log: null, set: set };
    if (err) return res;
    B.remember(pl);
    var from = B.describe(job.marks).join(', ') || 'System State';
    var n = existing && mode === 'append' ? B.readBkf(job.dest).sets.length : 1;
    var text = B.logText({ media: job.label, from: from, n: n, desc: job.desc, typeName: typeName(job.type), started: started,
                           ended: B.stamp(), secs: secs || 0, pl: pl, verify: job.verify });
    res.log = B.writeLog(text, 'backup');
    return res;
  }

  /* Backup Progress: the files go by a few at a time, and the file is written at the end */
  function runBackup(job, o) {
    o = o || {};
    var pl = B.plan(job.marks, { type: job.type, skip: job.dest }), logPath = null, i = 0, bytes = 0;
    var batch = Math.max(1, Math.ceil(pl.files.length / 40));
    var drive = job.dest.split('\\')[0];
    var box = U.progressBox({
      id: 'bkprogress', title: 'Backup Progress', drive: drive, label: job.label, status: 'Backing up files from your computer...',
      cancelled: 'Backup cancelled.', report: true, reportPath: function () { return logPath; }
    });
    function finish() {
      var r = executeBackup(job, box.secs());
      if (r.err) {
        box.end('Backup failed.');
        APPS.dialog.error('Backup', r.err);
      } else {
        logPath = r.log;
        box.end(job.verify ? 'Backup completed. Verify completed.' : 'Backup completed.');
      }
      if (o.done) o.done(r);
    }
    box.set({ path: '', est: pl.files.length, estb: pl.bytes, files: 0, bytes: 0, frac: 0 });
    box.start(function () {
      for (var k = 0; k < batch && i < pl.files.length; k++, i++) bytes += pl.files[i].kb * 1024;
      box.set({ path: pl.files[Math.max(0, i - 1)] ? pl.files[Math.max(0, i - 1)].path : '', est: pl.files.length, estb: pl.bytes,
                files: i, bytes: bytes, frac: pl.files.length ? i / pl.files.length : 1 });
      if (i >= pl.files.length) { finish(); return false; }
      return true;
    }, 70);
    box.finishNow = function () { if (!box.finished()) { box.stopTimer(); i = pl.files.length; finish(); } };
    API.last = box;
    return box;
  }

  /* ---------- restoring ---------- */

  function executeRestore(list, o, secs) {
    var done = 0, bytes = 0, skipped = [], failed = [], started = B.stamp(), dirs = {};
    list.forEach(function (e) {
      var r = B.restoreOne(e, o);
      if (r.status === 'ok') { done++; bytes += e.kb * 1024; dirs[lower(FS.parentPath(r.to))] = true; }
      else if (r.status === 'error') failed.push(e.path + ' (' + r.why + ')');
      else skipped.push(e.path);
    });
    var L = ['Restore Status', 'Operation: Restore', 'Backup of "' + (list[0] ? list[0].path.split('\\')[0] : '') + '"',
             'Restore started on ' + started + '.'];
    skipped.forEach(function (p) { L.push('Warning: the file ' + p + ' was not restored.'); });
    failed.forEach(function (p) { L.push('Error: the file ' + p + ' could not be restored.'); });
    L.push('Restore completed on ' + B.stamp() + '.', 'Directories: ' + S.group(Object.keys(dirs).length), 'Files: ' + S.group(done),
           'Bytes: ' + S.group(bytes), 'Time: ' + (secs || 0) + ' second' + (secs === 1 ? '' : 's'));
    var log = B.writeLog(L.join('\n'), 'restore');
    if (window.EXPLORERS) EXPLORERS.refreshAll();
    return { done: done, skipped: skipped, failed: failed, bytes: bytes, log: log };
  }

  function runRestore(list, o, after) {
    var i = 0, bytes = 0, total = 0, logPath = null;
    list.forEach(function (e) { total += e.kb * 1024; });
    var batch = Math.max(1, Math.ceil(list.length / 40));
    var box = U.progressBox({
      id: 'rsprogress', title: 'Restore Progress', drive: list[0] ? list[0].path.split('\\')[0] : '', label: list[0] ? list[0].set.label : '',
      status: 'Restoring files to your computer...', cancelled: 'Restore cancelled.', report: true, reportPath: function () { return logPath; }
    });
    function finish() {
      var r = executeRestore(list, o, box.secs());
      logPath = r.log;
      box.end(r.failed.length ? 'Restore failed.' : 'Restore completed.');
      if (r.failed.length) APPS.dialog.error('Restore', r.failed[0].replace(/^.*\((.*)\)$/, '$1'));
      if (after) after(r);
    }
    box.set({ path: '', est: list.length, estb: total, files: 0, bytes: 0, frac: 0 });
    box.start(function () {
      for (var k = 0; k < batch && i < list.length; k++, i++) bytes += list[i].kb * 1024;
      box.set({ path: list[Math.max(0, i - 1)] ? list[Math.max(0, i - 1)].path : '', est: list.length, estb: total, files: i, bytes: bytes,
                frac: list.length ? i / list.length : 1 });
      if (i >= list.length) { finish(); return false; }
      return true;
    }, 70);
    box.finishNow = function () { if (!box.finished()) { box.stopTimer(); i = list.length; finish(); } };
    API.last = box;
    return box;
  }

  /* ---------- the pieces the wizards and the tabs share ---------- */

  /* the Browse button of a file name: Save As for a backup file */
  function browseBackupFile(field, done) {
    var at = field.value || '';
    APPS.fileDialog({ mode: 'save', path: FS.resolve(FS.parentPath(at)) ? FS.parentPath(at) : 'C:\\My Documents',
      name: at.split('\\').pop() || 'Backup.bkf', exts: ['bkf'], kind: 'Backup Files', defExt: 'bkf',
      onPick: function (existing, full) { field.value = full; if (done) done(full); } });
  }
  function importFile(done) {
    APPS.fileDialog({ mode: 'open', path: 'C:\\My Documents', exts: ['bkf'], kind: 'Backup Files',
      onPick: function (n, full) {
        if (!n || !n.bkf) { APPS.dialog.error('Import File', 'The file is not a backup file.'); return; }
        if (B.ST.catalog.map(lower).indexOf(lower(full)) < 0) { B.ST.catalog.push(full); B.save(); }
        if (done) done(full);
      } });
  }
  function destError(path) {
    var dir = FS.parentPath(path), leaf = String(path).split('\\').pop();
    if (!path || !leaf || /[\\\/:*?"<>|]/.test(leaf)) return 'The filename, directory name, or volume label syntax is incorrect.';
    if (!dir || !FS.resolve(dir) || FS.resolve(dir).type !== 'folder') return 'The system cannot find the path specified.';
    var n = FS.resolve(path);
    if (n && n.type === 'folder') return 'Access is denied.';
    return null;
  }

  /* ---------- the Backup Wizard ---------- */

  function summary(st) {
    var items = st.what === 'all' ? ['Everything on this computer'] : st.what === 'state' ? ['System State'] : B.describe(st.marks);
    return 'Backup file: ' + st.dest + '\nBackup type: ' + typeName(st.type) + '\nWhat to back up: ' + (items.join(', ') || 'Nothing selected');
  }
  function jobOf(st) {
    var marks = {};
    if (st.what === 'all') { FS.fixedDrives().forEach(function (k) { marks[k.toLowerCase()] = true; }); marks['#state'] = true; }
    else if (st.what === 'state') marks['#state'] = true;
    else marks = JSON.parse(JSON.stringify(st.marks));
    return { marks: marks, dest: st.dest, mode: st.mode, desc: st.desc, label: st.label, type: st.type, verify: st.verify, name: st.name };
  }

  function backupWizard(pre) {
    var st = newJob();
    st.what = 'selected'; st.later = !!(pre && pre.later); st.name = '';
    var pane = null;
    function complete(id, adv) {
      return { id: id, outer: true, last: !adv, title: 'Completing the Backup Wizard', build: function (h, s, wiz) {
        h.appendChild(text('You have successfully completed the Backup Wizard. You specified the following settings:'));
        h.appendChild(text(summary(st)));
        h.appendChild(text(st.later ? 'To close this wizard and schedule the backup, click Finish.' : 'To close this wizard and start the backup, click Finish.'));
        if (adv) {
          h.appendChild(text('To specify advanced backup settings, click Advanced.'));
          h.appendChild(C.right(h, ui().button('Advanced...', function () { wiz.show('type'); })));
        }
      } };
    }
    var pages = [
      { outer: true, title: 'Welcome to the Backup Wizard', build: function (h) {
        h.appendChild(text('This wizard helps you back up your programs and files. A backup protects your data if the hard disk fails or something is deleted by accident.\n\nTo continue, click Next.'));
      } },
      { id: 'what', title: 'What to Back Up', sub: 'You can specify the items you want to back up.', build: function (h) {
        h.appendChild(text('What do you want to back up?'));
        C.controls(st, function () { }).radios('what', [['all', 'Back up everything on my computer'],
          ['selected', 'Back up selected files, drives, or network data'], ['state', 'Only back up the System State data']]).forEach(function (r) { h.appendChild(r); });
      }, next: function () { return st.what === 'selected' ? 'items' : 'where'; } },
      { id: 'items', title: 'Items to Back Up', sub: 'Select the check box next to any drive, folder, or file that you want to back up.', build: function (h) {
        pane = U.selPane(h, B.backupRoots(), st.marks, {});
        pane.el.style.height = '210px'; pane.el.style.flex = '0 0 auto';
      }, next: function () {
        if (!Object.keys(st.marks).some(function (k) { return st.marks[k]; })) {
          APPS.dialog.warning('Backup', 'You have not selected anything to back up. Select at least one item.'); return false;
        }
      } },
      { id: 'where', title: 'Where to Store the Backup', sub: 'You can store your backup in a file.', build: function (h) {
        h.appendChild(text('Select the backup media type:'));
        var cb = ui().combo([{ value: 'file', label: 'File' }], 'file', function () { }); cb.style.width = '200px'; h.appendChild(cb);
        h.appendChild(text('Choose a place to save your backup:'));
        var f = ui().field(st.dest); f.addEventListener('input', function () { st.dest = f.value; }); f.style.flex = '1 1 auto';
        h.appendChild(ui().row(f, ui().button('Browse...', function () { browseBackupFile(f, function (p) { st.dest = p; }); })));
      }, next: function () {
        var e = destError(st.dest);
        if (e) { APPS.dialog.error('Backup', e); return false; }
        var n = FS.resolve(st.dest);
        st.mode = n && n.bkf ? 'append' : 'replace';
        return 'complete';
      } },
      complete('complete', true),
      { id: 'type', title: 'Type of Backup', sub: 'You can choose the type of backup that is most suitable for your needs.', build: function (h) {
        h.appendChild(text('Select the type of backup:'));
        var d = text(TYPE_TEXT[st.type]);
        var cb = ui().combo(TYPES.map(function (t) { return { value: t[0], label: t[1] }; }), st.type, function (v) { st.type = v; d.textContent = TYPE_TEXT[v]; });
        cb.style.width = '200px'; h.appendChild(cb); h.appendChild(d);
      } },
      { id: 'how', title: 'How to Back Up', sub: 'You can choose how to back up your data.', build: function (h) {
        var c = C.controls(st, function () { });
        h.appendChild(c.check('Verify data after backup', 'verify'));
        h.appendChild(c.check('Use hardware compression, if available', null, { disabled: true }));
      } },
      { id: 'media', title: 'Media Options', sub: 'You can add this backup to the file or replace what it holds.', build: function (h) {
        var n = FS.resolve(st.dest), have = !!(n && n.bkf);
        h.appendChild(text(have ? 'The file you chose already holds a backup. How do you want to store this one?' : 'The file you chose does not hold a backup yet.'));
        C.controls(st, function () { }).radios('mode', [['append', 'Append this backup to the media'], ['replace', 'Replace the data on the media with this backup']],
                                              { disabled: !have }).forEach(function (r) { h.appendChild(r); });
      } },
      { id: 'label', title: 'Backup Label', sub: 'You can give the backup and the media labels of your own.', build: function (h) {
        var c = C.controls(st, function () { });
        h.appendChild(text('Backup label:')); h.appendChild(c.field('desc'));
        h.appendChild(text('Media label:')); h.appendChild(c.field('label'));
      } },
      { id: 'when', title: 'When to Back Up', sub: 'You can run the backup now or schedule it for later.', build: function (h) {
        var c = C.controls(st, function () { });
        var radios = [['now', 'Now'], ['later', 'Later']];
        var tmp = { w: st.later ? 'later' : 'now' };
        var rr = C.controls(tmp, function () { st.later = tmp.w === 'later'; name.disabled = !st.later; }).radios('w', radios);
        rr.forEach(function (r) { h.appendChild(r); });
        h.appendChild(text('Job name:'));
        var name = c.field('name'); name.disabled = !st.later; h.appendChild(name);
      }, next: function () {
        if (st.later && !String(st.name).trim()) { APPS.dialog.error('Backup', 'You must type a name for the job.'); return false; }
      } },
      complete('complete2', false)
    ];
    return C.wizard({ id: 'bkwiz', title: 'Backup Wizard', icon: I + 'backup16.png', big: I + 'backup32.png', art: I + 'backup32.png',
      state: st, pages: pages, finish: function () {
        var job = jobOf(st);
        if (st.later) { scheduleJob(job, pre && pre.done); return; }
        runBackup(job);
      } });
  }

  /* A job that runs later is kept in the settings and handed to the Scheduled Task Wizard,
     which makes the task that opens Backup with the job. */
  function scheduleJob(job, done) {
    B.ST.jobN++;
    var id = 'job' + B.ST.jobN;
    job.id = id; job.name = job.name || ('Backup ' + B.ST.jobN);
    B.ST.jobs[id] = job; B.save();
    C.addTask({ app: 'backup', name: job.name, job: id, done: function (t) { if (done) done(t); } });
    return id;
  }

  /* ---------- the Restore Wizard ---------- */

  function restoreWizard() {
    var st = { marks: {}, where: 'original', alt: '', replace: B.ST.replace };
    var pane = null;
    function complete(id, adv) {
      return { id: id, outer: true, last: !adv, title: 'Completing the Restore Wizard', build: function (h, s, wiz) {
        h.appendChild(text('You have successfully completed the Restore Wizard. You specified the following settings:'));
        var n = U.restorePlan(st.marks).length;
        h.appendChild(text('Files to restore: ' + n + '\nRestore to: ' + (st.where === 'original' ? 'Original location' :
          (st.where === 'alternate' ? 'Alternate location ' : 'Single folder ') + st.alt)));
        h.appendChild(text('To close this wizard and start the restore, click Finish.'));
        if (adv) {
          h.appendChild(text('To specify advanced restore settings, click Advanced.'));
          h.appendChild(C.right(h, ui().button('Advanced...', function () { wiz.show('where'); })));
        }
      } };
    }
    var pages = [
      { outer: true, title: 'Welcome to the Restore Wizard', build: function (h) {
        h.appendChild(text('This wizard helps you restore your programs and files from a backup.\n\nTo continue, click Next.'));
      } },
      { id: 'what', title: 'What to Restore', sub: 'You can restore from a backup file you have catalogued or one you import.', build: function (h) {
        h.appendChild(text('Select the check box next to any drive, folder, or file that you want to restore.'));
        pane = U.selPane(h, U.restoreRoots(), st.marks, {});
        pane.el.style.height = '170px'; pane.el.style.flex = '0 0 auto';
        h.appendChild(C.right(h, ui().button('Import File...', function () { importFile(function () { pane.draw(); }); })));
      }, next: function () {
        if (!U.restorePlan(st.marks).length) { APPS.dialog.warning('Restore', 'You have not selected anything to restore. Select at least one item.'); return false; }
        return 'complete';
      } },
      complete('complete', true),
      { id: 'where', title: 'Where to Restore', sub: 'You can restore the files to where they were or to another place.', build: function (h) {
        var alt;
        function sync() { alt.disabled = st.where === 'original'; }
        h.appendChild(text('Restore files to:'));
        var cb = ui().combo([{ value: 'original', label: 'Original location' }, { value: 'alternate', label: 'Alternate location' },
                             { value: 'single', label: 'Single folder' }], st.where, function (v) { st.where = v; sync(); });
        cb.style.width = '200px'; h.appendChild(cb);
        h.appendChild(text('Alternate location:'));
        alt = ui().field(st.alt); alt.style.flex = '1 1 auto'; alt.addEventListener('input', function () { st.alt = alt.value; });
        h.appendChild(ui().row(alt, ui().button('Browse...', function () { C.browseFolder(function (p) { alt.value = st.alt = p; }); })));
        sync();
      }, next: function () {
        if (st.where !== 'original' && !(FS.resolve(st.alt) && FS.resolve(st.alt).type === 'folder')) {
          APPS.dialog.error('Restore', 'The system cannot find the path specified.'); return false;
        }
      } },
      { id: 'how', title: 'How to Restore', sub: 'You can choose what happens to files that are already on your computer.', build: function (h) {
        h.appendChild(text('When restoring files that already exist:'));
        C.controls(st, function () { }).radios('replace', [['never', 'Do not replace the file on my computer (recommended)'],
          ['older', 'Replace the file on disk only if the file on disk is older'], ['always', 'Always replace the file on my computer']]).forEach(function (r) { h.appendChild(r); });
      } },
      { id: 'adv', title: 'Advanced Restore Options', sub: 'You can choose what else to restore.', build: function (h) {
        var c = C.controls({}, function () { });
        h.appendChild(c.check('Restore security', null, { disabled: true }));
        h.appendChild(c.check('Restore removable storage database', null, { disabled: true }));
        h.appendChild(c.check('Restore junction points, not the folders and file data they reference', null, { disabled: true }));
      } },
      complete('complete2', false)
    ];
    return C.wizard({ id: 'rswiz', title: 'Restore Wizard', icon: I + 'backup16.png', big: I + 'backup32.png', art: I + 'backup32.png',
      state: st, pages: pages, finish: function () {
        runRestore(U.restorePlan(st.marks), { where: st.where, alt: st.alt, replace: st.replace });
      } });
  }

  var API = { last: null, TYPES: TYPES, TYPE_TEXT: TYPE_TEXT, typeName: typeName, newJob: newJob, executeBackup: executeBackup, runBackup: runBackup,
           executeRestore: executeRestore, runRestore: runRestore, browseBackupFile: browseBackupFile, importFile: importFile,
           destError: destError, backupWizard: backupWizard, restoreWizard: restoreWizard, scheduleJob: scheduleJob };
  return API;
})();
