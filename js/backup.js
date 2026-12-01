/* Citrouille Tarte 2000 - Backup (the engine)

   Modelled on Windows 2000's Backup (ntbackup.exe). This file holds what the program does:
   which files a selection means, what a backup file holds and how it is written to the
   disk, what a restore puts back, the log, and the Emergency Repair Disk. js/backupui.js
   has the window, the wizards and the dialogs.

   A backup file (.bkf) is an ordinary file of the machine's disk with a bkf field: its sets,
   each with the files that were backed up, their paths, sizes and a copy of what each one
   holds (its text, or the references that open a sound, a picture or a system file), so
   Restore can make the files again. It is as big as what it holds, since Backup does not
   compress. A set can be added to a file already there (Append) or replace what it held.

   A selection is a table of marks, path in lower case to true or false, as the tree of
   check boxes writes it: a mark on a folder covers everything inside it until a deeper
   mark says otherwise. #computer is My Computer and #state the System State. */

var BACKUP = (function () {

  var I = 'assets/icons/';
  var S = SYSTOOLS, C = CPANEL;
  var RECYCLED = 'c:\\recycled';

  C.settings('backup', { jobs: {}, seen: {}, catalog: [], type: 'normal', verify: false, log: 'summary',
                         replace: 'never', compute: true, catalogs: true, jobN: 0, logN: 0 });
  var ST = C.S.backup;
  function save() { C.store('backup'); }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function lower(s) { return String(s).toLowerCase(); }

  /* ---------- selections ---------- */

  /* the keys of a path and of every folder above it, the path first */
  function chainOf(path, prefix) {
    var parts = path.split('\\'), out = [];
    for (var i = parts.length; i >= 1; i--) out.push((prefix || '') + lower(parts.slice(0, i).join('\\')));
    return out;
  }
  function eff(marks, chain) {
    for (var i = 0; i < chain.length; i++) if (marks[chain[i]] !== undefined) return marks[chain[i]];
    return false;
  }
  /* what a click on a check box does: the item and all inside it become selected, or not */
  function toggle(marks, node) {
    var now = eff(marks, node.chain), want = !now;
    Object.keys(marks).forEach(function (k) { if (k.indexOf(node.sub) === 0) delete marks[k]; });
    delete marks[node.key];
    if (want !== eff(marks, node.chain.slice(1))) marks[node.key] = want;
  }
  /* true when something inside the item is not as the item itself is */
  function partial(marks, node) {
    var me = eff(marks, node.chain), part = false;
    Object.keys(marks).forEach(function (k) {
      if (k !== node.key && k.indexOf(node.sub) === 0 && marks[k] !== me) part = true;
    });
    return part;
  }

  function isFolder(n) { return n.type === 'folder'; }
  /* a node of the tree of the machine's files; items() are the folders and files in it */
  function fsNode(path, label, icon, chain) {
    var n = { key: lower(path), chain: chain || chainOf(path).concat(['#computer']), sub: lower(path) + '\\',
              path: path, label: label, icon: icon, file: false };
    n.kids = function () {
      var d = FS.resolve(path);
      if (!d || !isFolder(d)) return [];
      return d.children.filter(isFolder).map(function (c) { return fsNode(path + '\\' + c.name, c.name, FS.iconFor(c)); });
    };
    n.items = function () {
      var d = FS.resolve(path);
      if (!d || !isFolder(d)) return [];
      return d.children.map(function (c) {
        var x = fsNode(path + '\\' + c.name, c.name, FS.iconFor(c));
        x.file = !isFolder(c);
        if (x.file) x.kids = function () { return []; };
        return x;
      });
    };
    return n;
  }
  function stateNode() {
    return { key: '#state', chain: ['#state', '#computer'], sub: '#state', label: 'System State', icon: I + 'tools16.png',
             kids: function () { return []; }, items: function () { return []; }, file: true };
  }
  /* the roots of the tree in the Backup window and the wizard */
  function backupRoots() {
    var drives = Object.keys(FS.root).map(function (k) {
      var n = fsNode(k, k, FS.iconForPath(k)); return n;
    });
    var comp = { key: '#computer', chain: ['#computer'], sub: '', label: 'My Computer', icon: I + 'my-computer16.png', file: false };
    comp.kids = function () { return drives.concat([stateNode()]).map(function (n) { return n; }); };
    comp.items = comp.kids;
    var docs = fsNode('C:\\My Documents', 'My Documents', FS.iconForPath('C:\\My Documents'));
    return [docs, comp];
  }

  /* ---------- what a selection means ---------- */

  function sigOf(n) { return (n.size || 0) + ':' + S.hash(n.body || '') + ':' + S.hash(n.name); }
  function systemStateFiles() {
    var out = [];
    var cfg = FS.resolve('C:\\Citrouille\\Config');
    if (cfg) S.walk(cfg, 'C:\\Citrouille\\Config', function (n, p) { if (n.type === 'file') out.push(p); });
    if (FS.resolve('C:\\boot.ini')) out.push('C:\\boot.ini');
    return out;
  }

  /* The files and folders a selection stands for, in the order of the disk. o.type is the
     type of backup (normal, copy, differential, incremental, daily), o.skip a path left
     out (the backup file itself). */
  function plan(marks, o) {
    o = o || {};
    var type = o.type || 'normal', files = [], dirs = [], bytes = 0, skipped = [], have = {};
    var yes = Object.keys(marks).filter(function (k) { return marks[k] === true; });
    var skip = o.skip ? lower(o.skip) : '';
    function marked(path) { var p = lower(path) + '\\'; return yes.some(function (k) { return k.indexOf(p) === 0; }); }
    function want(path, n) {
      if (type === 'normal' || type === 'copy') return true;
      return ST.seen[lower(path)] !== sigOf(n);
    }
    function addFile(path, n, state) {
      var k = lower(path);
      if (have[k]) return;
      if (FS.busy(path)) { skipped.push(path); return; }
      if (!state && !want(path, n)) return;
      have[k] = true;
      files.push({ path: path, kb: n.size || 0, node: clone(n), sig: sigOf(n) });
      bytes += (n.size || 0) * 1024;
    }
    function visit(path, n, st) {
      var k = lower(path);
      if (k === skip || k === RECYCLED) return;
      if (marks[k] !== undefined) st = marks[k];
      if (isFolder(n)) {
        if (!st && !marked(path)) return;
        if (st && path.indexOf('\\') > 0) dirs.push(path);
        n.children.forEach(function (c) { visit(path + '\\' + c.name, c, st); });
      } else if (st) addFile(path, n, false);
    }
    var all = marks['#computer'] === true;
    Object.keys(FS.root).forEach(function (k) { visit(k, FS.root[k], all); });
    var state = all || marks['#state'] === true;
    if (state) systemStateFiles().forEach(function (p) { var n = FS.resolve(p); if (n) addFile(p, n, true); });
    return { files: files, dirs: dirs, bytes: bytes, skipped: skipped, state: state, type: type };
  }

  /* what the selection says in words, for the summary pages */
  function describe(marks) {
    var out = [];
    Object.keys(marks).forEach(function (k) {
      if (marks[k] !== true) return;
      if (k === '#computer') out.push('My Computer'); else if (k === '#state') out.push('System State');
      else { var n = FS.resolve(FS.canon(k)); out.push(n ? FS.canon(k) : k); }
    });
    return out;
  }

  /* ---------- the backup file ---------- */

  function stamp() {
    var d = RUNDEAN.now();
    return REGIONAL.shortDate() + ' at ' + RUNDEAN.formatTime(d, false);
  }
  function setSize(set) {
    var kb = 0;
    set.files.forEach(function (f) { kb += f.kb; });
    return kb + 1 + Math.ceil(set.files.length / 40);
  }
  function bkfSize(b) { var kb = 1; b.sets.forEach(function (s) { kb += setSize(s); }); return kb; }

  function makeSet(pl, desc, label, type) {
    return { name: desc, label: label, created: stamp(), type: type, state: pl.state, dirs: pl.dirs.slice(),
             files: pl.files.map(function (f) { return { path: f.path, kb: f.kb, node: f.node }; }), source: '' };
  }

  /* Puts a set in a backup file. mode is 'append' or 'replace'. Gives back null, or the
     words Windows would give for what went wrong. */
  function writeBkf(dest, mode, set) {
    var dir = FS.parentPath(dest), leaf = dest.split('\\').pop(), parent = dir ? FS.resolve(dir) : null;
    var drive = String(dest).split('\\')[0].toUpperCase();
    if (!parent || parent.type !== 'folder') return 'The system cannot find the path specified.';
    if (!leaf || /[\\\/:*?"<>|]/.test(leaf)) return 'The filename, directory name, or volume label syntax is incorrect.';
    if (FS.driveKind(drive) === 'cd' || FS.locked(dir)) return 'Access is denied.';
    var node = FS.resolve(dest);
    if (node && node.type === 'folder') return 'Access is denied.';
    var b = node && node.bkf && mode === 'append' ? node.bkf : { v: 1, label: leaf + ' created ' + set.created, sets: [] };
    var kbBefore = node ? (node.size || 0) : 0;
    var nb = clone(b); nb.sets.push(set);
    var kb = bkfSize(nb);
    if (FS.driveKind(drive) === 'floppy' && FS.sizeKB(FS.root[drive]) - kbBefore + kb > FS.FLOPPY_KB) return 'There is not enough space on the disk.';
    if (node) { node.bkf = nb; node.size = kb; node.kind = 'bkf'; return null; }
    var made = FS.file(leaf, 'bkf', kb, '');
    made.bkf = nb;
    var ok = FS.quietly(function () { return FS.add(dir, made, 'create'); });
    return ok ? null : 'There is not enough space on the disk.';
  }
  function readBkf(path) { var n = FS.resolve(path); return n && n.type === 'file' && n.bkf ? n.bkf : null; }

  /* what Normal and Incremental remember: a file is backed up until it changes */
  function remember(pl) {
    if (pl.type !== 'normal' && pl.type !== 'incremental') return;
    pl.files.forEach(function (f) { ST.seen[lower(f.path)] = f.sig; });
    save();
  }

  function two(n) { return (n < 10 ? '0' : '') + n; }
  function logText(o) {
    var L = ['Backup Status', 'Operation: Backup', 'Active backup destination: File',
             'Media name: "' + o.media + '"', '', 'Backup of "' + o.from + '"',
             'Backup set #' + o.n + ' on media #1', 'Backup description: "' + o.desc + '"',
             'Media name: "' + o.media + '"', '', 'Backup Type: ' + o.typeName, '',
             'Backup started on ' + o.started + '.'];
    if (ST.log === 'detailed') o.pl.files.forEach(function (f) { L.push('    ' + f.path); });
    (o.pl.skipped || []).forEach(function (p) { L.push('Warning: the file ' + p + ' is in use and was skipped.'); });
    if (o.verify) L.push('Verify started on ' + o.started + '.');
    L.push('Backup completed on ' + o.ended + '.',
           'Directories: ' + S.group(o.pl.dirs.length), 'Files: ' + S.group(o.pl.files.length),
           'Bytes: ' + S.group(o.pl.bytes), 'Time: ' + o.secs + ' second' + (o.secs === 1 ? '' : 's'));
    if (o.verify) L.push('Verify completed on ' + o.ended + '.', 'Differences: 0');
    return L.join('\n');
  }
  /* the log is a file kept in C:\Citrouille\Backup Logs, and Report opens it */
  function writeLog(text, prefix) {
    if (ST.log === 'none') return null;
    ST.logN++; save();
    var dir = 'C:\\Citrouille\\Backup Logs';
    FS.ensureFolder(dir);
    var name = prefix + two(ST.logN) + '.log';
    var f = FS.file(name, 'log', Math.max(1, Math.ceil(text.length / 1024)), text);
    FS.quietly(function () { return FS.add(dir, f, 'create'); });
    return dir + '\\' + f.name;
  }

  /* ---------- restoring ---------- */

  /* every catalogued set of a backup file as { file, set, index } */
  function setsOf(path) {
    var b = readBkf(path);
    return b ? b.sets.map(function (s, i) { return { file: path, set: s, index: i }; }) : [];
  }

  function targetOf(entryPath, o) {
    if (o.where === 'alternate') return o.alt + '\\' + entryPath.replace(/^([A-Za-z]):/, '$1');
    if (o.where === 'single') return o.alt + '\\' + entryPath.split('\\').pop();
    return entryPath;
  }

  /* Restores one file. Gives 'ok', 'skipped' (left alone by the Replace choice), 'inuse'
     or 'error' with the words in .why. */
  function restoreOne(entry, o) {
    var to = targetOf(entry.path, o), dir = FS.parentPath(to);
    var res = { status: 'ok', to: to, why: '' };
    if (FS.driveKind(String(to).split('\\')[0]) === 'cd') { res.status = 'error'; res.why = 'Access is denied.'; return res; }
    var parent = FS.resolve(dir) || FS.ensureFolder(dir);
    if (!parent || parent.type !== 'folder') { res.status = 'error'; res.why = 'The system cannot find the path specified.'; return res; }
    var have = FS.resolve(to);
    if (have && have.type === 'file') {
      if (FS.busy(to)) { res.status = 'inuse'; return res; }
      if (o.replace === 'never') { res.status = 'skipped'; return res; }
      if (o.replace === 'older') {
        var a = entry.node.mtime || '', b = have.mtime || '';
        if (!(a && b && a > b)) { res.status = 'skipped'; return res; }
      }
    }
    var made = clone(entry.node);
    made.name = to.split('\\').pop();
    var drive = String(to).split('\\')[0].toUpperCase();
    if (FS.driveKind(drive) === 'floppy' && FS.sizeKB(FS.root[drive]) - (have ? have.size || 0 : 0) + (made.size || 0) > FS.FLOPPY_KB) {
      res.status = 'error'; res.why = 'There is not enough space on the disk.'; return res;
    }
    if (have && have.type === 'file') {
      for (var i = 0; i < parent.children.length; i++) if (parent.children[i] === have) parent.children[i] = made;
    } else if (!FS.quietly(function () { return FS.add(dir, made, 'create'); })) {
      res.status = 'error'; res.why = 'Access is denied.';
    }
    return res;
  }

  /* ---------- the Emergency Repair Disk ---------- */

  var ERD_REGISTRY = ['DEFAULT', 'SAM', 'SECURITY', 'SOFTWARE', 'SYSTEM'];
  function repairText(name) {
    if (name === 'setup.log') {
      var src = FS.resolve('C:\\Citrouille\\Repair\\setup.log');
      return (src && (src.body || '')) || ('[Paths]\nTargetDirectory = \\Citrouille\nTargetDevice = \\Device\\Harddisk0\\Partition1\n\n[Signature]\nVersion = "Citrouille Tarte 2000"\n');
    }
    if (name === 'autoexec.nt') return '@echo off\nlh %SystemRoot%\\system32\\mscdexnt.exe\n';
    return 'dos=high, umb\ndevice=%SystemRoot%\\system32\\himem.sys\nfiles=40\n';
  }
  /* Writes setup.log, autoexec.nt and config.nt to A:, and with backupRegistry copies the
     hives to C:\Citrouille\Repair as .bak files. null, or the words of the error. */
  function createRepairDisk(backupRegistry) {
    var a = FS.root['A:'];
    if (!a) return 'The system cannot find the path specified.';
    var files = ['setup.log', 'autoexec.nt', 'config.nt'].map(function (n) {
      var t = repairText(n);
      return FS.file(n, n === 'setup.log' ? 'log' : 'txt', Math.max(1, Math.ceil(t.length / 1024)), t);
    });
    var kb = 0; files.forEach(function (f) { kb += f.size; });
    a.children = a.children.filter(function (c) { return !/^(setup\.log|autoexec\.nt|config\.nt)$/i.test(c.name); });
    if (FS.sizeKB(a) + kb > FS.FLOPPY_KB) return 'There is not enough space on the disk.';
    files.forEach(function (f) { a.children.push(f); });
    if (backupRegistry) {
      var cfg = FS.resolve('C:\\Citrouille\\Config');
      FS.ensureFolder('C:\\Citrouille\\Repair');
      var rep = FS.resolve('C:\\Citrouille\\Repair');
      ERD_REGISTRY.forEach(function (h) {
        var src = cfg && cfg.children.filter(function (c) { return c.name.toUpperCase() === h; })[0];
        var nm = h.toLowerCase() + '.bak';
        rep.children = rep.children.filter(function (c) { return c.name.toLowerCase() !== nm; });
        rep.children.push(FS.file(nm, 'dat', src ? src.size || 1 : 1, ''));
      });
    }
    return null;
  }

  return {
    ST: ST, save: save, chainOf: chainOf, eff: eff, toggle: toggle, partial: partial, backupRoots: backupRoots,
    fsNode: fsNode, plan: plan, describe: describe, makeSet: makeSet, writeBkf: writeBkf, readBkf: readBkf,
    remember: remember, logText: logText, writeLog: writeLog, setsOf: setsOf, restoreOne: restoreOne,
    createRepairDisk: createRepairDisk, stamp: stamp, bkfSize: bkfSize, systemStateFiles: systemStateFiles, clone: clone
  };
})();
