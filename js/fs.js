/* Citrouille Tarte 2000 - filesystem
   The contents come from the drive folder, by way of js/disk.js. To add or change a file,
   change it in drive\ and run build-disk.bat; nothing here needs touching. */

var FS = (function () {

  function folder(name, children) { return { type: 'folder', name: name, children: children || [] }; }
  function file(name, kind, size, body) {
    return { type: 'file', name: name, kind: kind || 'txt', size: size == null ? 1 : size, body: body || '' };
  }

  /* A wave file that really is one. The key names an entry in the sound module, which
     is what the player asks for when the file is opened. */
  function sound(name, size, key) {
    var f = file(name, 'snd', size);
    f.sound = key;
    return f;
  }

  /* ---------- the disk ---------- */

  /* What is on the machine is whatever is in the drive folder: drive\C is C:, drive\A is
     A:, and so on. tools\build-disk.ps1 turns that folder into js/disk.js, because a page
     opened from a file is not allowed to read a folder for itself. */
  var LABELS = { 'A:': '3\u00BD Floppy (A:)', 'C:': 'Local Disk (C:)', 'D:': 'Compact Disc (D:)' };

  /* a path under drive\, made safe to hand to an <img> or an <audio> */
  function urlOf(path) {
    return path.split('/').map(encodeURIComponent).join('/');
  }

  /* The system files the disk says are in use, as paths. A file listed here cannot be
     deleted, renamed or moved, and nor can the folder it is in (see busy). */
  var diskInUse = [];

  function fromDisk(list, at) {
    return (list || []).map(function (n) {
      var here = at + '\\' + n.name;
      /* marked as the disk's, so its name is shown as it is in every language */
      if (n.children) { var d = folder(n.name, fromDisk(n.children, here)); d.disk = true; if (n.attr) d.attr = n.attr; return d; }
      var f = file(n.name, extOf(n.name), n.size, n.text);
      f.disk = true;
      if (n.src) f.src = urlOf(n.src);
      if (n.wave) f.wave = n.wave;          /* a sound's format, for Sound's Properties */
      if (n.rich) f.rich = true;            /* a document whose text is marked up, for Taperlettre */
      /* A system file kept only as a size: gen says what js/sysfile.js makes of it when
         it is opened, desc and imp go into its version resource and import table. */
      if (n.gen) f.gen = n.gen;
      if (n.desc) f.desc = n.desc;
      if (n.imp) f.imp = n.imp;
      if (n.date) f.mtime = n.date;         /* when it was made, as 1999-12-07T05:00 */
      if (n.use) diskInUse.push(here);
      if (n.opens) f.opens = n.opens;       /* a .cpl file: the Control Panel applet it opens */
      if (n.attr) f.attr = n.attr;          /* h hidden, s system, r read-only */
      return f;
    });
  }

  var root = {};
  var disk = typeof DISK !== 'undefined' ? DISK : null;
  if (!disk) {
    /* js/disk.js is missing, so the machine boots with an empty C: rather than not at all */
    if (window.console) console.warn('js/disk.js not found: run build-disk.bat');
    disk = { 'C:': [] };
  }
  Object.keys(disk).sort().forEach(function (key) {
    root[key] = folder(LABELS[key] || 'Local Disk (' + key + ')', fromDisk(disk[key], key));
  });
  if (!root['C:']) root['C:'] = folder(LABELS['C:']);
  /* a disc of nothing but sounds is an audio CD, which is what Explorer names it; labelDisc
     is run again whenever the tray opens or closes */
  function isAudioDisc(key) {
    var d = root[key];
    return !!d && d.children.length > 0 && d.children.every(function (n) {
      return n.type === 'file' && /\.(cda|wav|mp3)$/i.test(n.name);
    });
  }
  function labelDisc(key) {
    var d = root[key];
    if (d) d.name = isAudioDisc(key) ? 'Audio CD (' + key + ')' : LABELS[key];
  }
  if (root['D:']) labelDisc('D:');

  /* The shell keeps its desktop, Start menu and the rest as ordinary folders, so it needs
     them to exist. Any the drive folder leaves out are made empty, rather than the shell
     breaking because one was deleted. */
  var SHELL_FOLDERS = [
    'C:\\Citrouille', 'C:\\Citrouille\\Desktop', 'C:\\Citrouille\\Start Menu',
    'C:\\Citrouille\\Start Menu\\Programs', 'C:\\Citrouille\\Start Menu\\Programs\\Startup',
    'C:\\Citrouille\\Start Menu\\Favourites',
    'C:\\Citrouille\\Quick Launch', 'C:\\Program Files', 'C:\\Recycled'
  ];

  /* Makes the folders on a path that are missing. A file already using one of the names
     stops it, since a folder cannot share a name with a file; that gives null. */
  function ensureFolder(path) {
    var parts = path.split('\\');
    var node = root[parts[0].toUpperCase()];
    if (!node) return null;
    for (var i = 1; i < parts.length; i++) {
      var next = null;
      for (var j = 0; j < node.children.length; j++) {
        var c = node.children[j];
        if (c.name.toLowerCase() !== parts[i].toLowerCase()) continue;
        if (c.type !== 'folder') return null;
        next = c; break;
      }
      if (!next) { next = folder(parts[i]); node.children.push(next); }
      node = next;
    }
    return node;
  }
  SHELL_FOLDERS.forEach(ensureFolder);

  var DESKTOP = 'C:\\Citrouille\\Desktop';
  var STARTMENU = 'C:\\Citrouille\\Start Menu';
  var RECYCLED  = 'C:\\Recycled';
  var QUICKLAUNCH = 'C:\\Citrouille\\Quick Launch';

  /* Control Panel is a place, like My Computer, rather than a folder on a disk. It lists
     the registered programs marked cpl, which are its applets. They can be opened and
     have shortcuts made to them, but nothing can be put in, taken out or renamed. */
  var CONTROL = 'Control Panel';
  var controlFolder = null, applets = {};
  function controlPanel() {
    if (!controlFolder) { controlFolder = folder(CONTROL); controlFolder.virtual = true; }
    var reg = window.APPS ? APPS.registry : {};
    controlFolder.children = Object.keys(reg).filter(function (id) { return reg[id].cpl; }).map(function (id) {
      var a = reg[id];
      if (!applets[id]) applets[id] = { type: 'file', name: a.label, app: id, applet: true, size: 0,
                                        icon: a.icon16 || a.icon, icon32: a.icon };
      /* an applet that is a folder of its own, such as Printers, holds what its
         program lists, made fresh each time the folder is read */
      if (a.folder && !applets[id].inner) applets[id].inner = (function (a) {
        var f = null;
        return function () {
          if (!f) { f = folder(a.label); f.virtual = true; f.icon = a.icon16; f.icon32 = a.icon; }
          f.children = a.folder();
          return f;
        };
      })(a);
      return applets[id];
    });
    return controlFolder;
  }
  function locked(path) {
    var p = String(path || '').toLowerCase(), c = CONTROL.toLowerCase();
    return p === c || p.indexOf(c + '\\') === 0;
  }

  /* ---------- what the disk refuses ---------- */

  /* Paths are compared without regard to case, the way the real file system compares
     them, so C:\My Documents and c:\my documents are one place. */
  function same(a, b) { return String(a || '').toLowerCase() === String(b || '').toLowerCase(); }
  function within(path, top) {
    var p = String(path || '').toLowerCase(), t = String(top || '').toLowerCase();
    return !!t && (p === t || p.indexOf(t + '\\') === 0);
  }
  function driveOf(path) { return String(path || '').split('\\')[0].toUpperCase(); }
  /* a path spelled the way the disk spells it, however it was typed */
  function canon(path) {
    var parts = String(path || '').split('\\').filter(function (x) { return x.length; });
    if (!parts.length) return '';
    parts[0] = parts[0].toLowerCase() === CONTROL.toLowerCase() ? CONTROL : parts[0].toUpperCase();
    var at = parts[0], node = resolve(at);
    for (var i = 1; i < parts.length; i++) {
      var j = node && node.type === 'folder' ? indexIn(node, parts[i]) : -1;
      if (j < 0) return at + '\\' + parts.slice(i).join('\\');
      node = node.children[j];
      at += '\\' + node.name;
    }
    return at;
  }

  /* The folders the system lives in cannot be deleted, renamed or moved, and nor can the
     files it has open: its own program and libraries, the fonts on the screen, and
     whatever the shell says is in use (a running program, a console's folder). */
  var PROTECTED = SHELL_FOLDERS.concat(['C:\\My Documents', 'C:\\Citrouille\\Fonts', 'C:\\Citrouille\\Help',
    'C:\\Citrouille\\Media', 'C:\\Citrouille\\System', 'C:\\Citrouille\\Temp', 'C:\\Citrouille\\Web',
    'C:\\Citrouille\\System\\drivers', 'C:\\Citrouille\\Config', 'C:\\Citrouille\\Cursors',
    'C:\\Citrouille\\Inf', 'C:\\Citrouille\\Repair', 'C:\\Program Files\\Common Files',
    'C:\\Program Files\\Uninstall Information']);
  var IN_USE = ['C:\\Citrouille\\explorer.exe', 'C:\\Citrouille\\tarte.dll',
                'C:\\Citrouille\\System\\gdi.dll', 'C:\\Citrouille\\System\\shell.dll',
                'C:\\Citrouille\\System\\citvid.drv', 'C:\\Citrouille\\System\\citsnd.drv',
                'C:\\Citrouille\\Fonts\\loxbury.ttf', 'C:\\Citrouille\\Fonts\\citmono.ttf'];
  var busyFns = [];
  function addBusy(fn) { busyFns.push(fn); }
  function busy(path) {
    var all = IN_USE.concat(diskInUse);
    busyFns.forEach(function (fn) { all = all.concat(fn() || []); });
    /* a folder is in use when anything inside it is */
    return all.some(function (b) { return within(b, path); });
  }

  /* A floppy holds 1.44 MB, which is 1,423 KB once the disk's own tables are taken off. */
  var FLOPPY_KB = 1423;
  function sizeKB(node) {
    if (!node) return 0;
    if (node.type !== 'folder') return node.size || 0;
    return node.children.reduce(function (n, c) { return n + sizeKB(c); }, 0);
  }

  /* why something cannot be taken from where it is, or null */
  function takeBlock(path) {
    if (driveKind(driveOf(path)) === 'cd') return notReady(path) ? 'notready' : 'denied';
    if (PROTECTED.some(function (x) { return same(x, path); })) return 'denied';
    if (busy(path)) return 'inuse';
    return null;
  }
  /* why kb more cannot go into a folder, or null. Only deleting puts things in the bin. */
  function putBlock(destPath, kb, fromPath, deleting) {
    var d = driveOf(destPath);
    if (driveKind(d) === 'cd') return notReady(destPath) ? 'notready' : 'denied';
    if (!deleting && within(destPath, RECYCLED)) return 'denied';
    if (driveKind(d) === 'floppy' && !(fromPath && same(driveOf(fromPath), d)) &&
        root[d] && sizeKB(root[d]) + kb > FLOPPY_KB) return 'space';
    return null;
  }

  /* Every refusal is noted, so Command Prompt can word it its own way, and handed to the
     shell to put up the dialog, unless it happened quietly. */
  var lastError = null, onRefuse = null, quiet = 0;
  function refuse(kind, name, verb) {
    lastError = { kind: kind, name: name, verb: verb };
    if (!quiet && onRefuse) onRefuse(lastError);
    return false;
  }
  var VERB_TITLES = { 'delete': 'Error Deleting File or Folder', rename: 'Error Renaming File or Folder',
                      move: 'Error Moving File or Folder', copy: 'Error Copying File or Folder',
                      create: 'Error Creating File or Folder', restore: 'Error Restoring File or Folder' };
  /* the two refusals of a name that Windows 2000 put in a box of the Rename command's own */
  var NAME_SAYS = {
    noname: 'You must type a filename.',
    badname: 'A filename cannot contain any of the following characters:\n\\ / : * ? " < > |'
  };
  function refusalText(e) {
    if (NAME_SAYS[e.kind]) return { title: 'Rename', text: NAME_SAYS[e.kind] };
    /* each verb's message whole, so that a dictionary can translate it (js/lang.js) */
    var HEADS = { 'delete': 'Cannot delete {0}: {1}', rename: 'Cannot rename {0}: {1}', move: 'Cannot move {0}: {1}',
                  copy: 'Cannot copy {0}: {1}', create: 'Cannot create {0}: {1}', restore: 'Cannot restore {0}: {1}' };
    var head = HEADS[e.verb] ? HEADS[e.verb].split('{1}')[0].replace('{0}', function () { return e.name; })
                             : 'Cannot ' + e.verb + ' ' + e.name + ': ';
    var body = {
      denied: 'Access is denied.\n\nMake sure the disk is not full or write-protected and that the file is not currently in use.',
      inuse: 'It is being used by another person or program.\n\nClose any programs that might be using the file and try again.',
      notready: 'The device is not ready.',
      space: 'There is not enough free disk space.\n\nDelete one or more files to free disk space, and then try again.',
      sub: 'The destination folder is a subfolder of the source folder.',
      exists: 'A file with the name you specified already exists. Specify a different file name.'
    }[e.kind] || 'Access is denied.';
    return { title: VERB_TITLES[e.verb] || 'Citrouille', text: head + body };
  }
  /* Runs fn with no dialogs and nothing on Explorer's Undo, which is how Command Prompt
     works on the disk: its commands are not the shell's to take back. */
  function quietly(fn) {
    quiet++;
    var was = undoing;
    undoing = true;
    try { return fn(); }
    finally { quiet--; undoing = was; }
  }

  /* ---------- moving things about ---------- */

  function indexIn(parent, name) {
    for (var i = 0; i < parent.children.length; i++) {
      if (parent.children[i].name.toLowerCase() === name.toLowerCase()) return i;
    }
    return -1;
  }

  function uniqueName(parent, name) {
    if (indexIn(parent, name) < 0) return name;
    var dot = name.lastIndexOf('.');
    var stem = dot > 0 ? name.slice(0, dot) : name;
    var ext = dot > 0 ? name.slice(dot) : '';
    for (var n = 2; n < 999; n++) {
      var t = stem + ' (' + n + ')' + ext;
      if (indexIn(parent, t) < 0) return t;
    }
    return name;
  }

  function add(destPath, node, verb) {
    if (locked(destPath)) return false;
    var dest = resolve(destPath);
    if (!dest || dest.type !== 'folder') return false;
    var why = putBlock(destPath, sizeKB(node));
    if (why) return refuse(why, node.name, verb || 'create');
    node.name = uniqueName(dest, node.name);
    dest.children.push(node);
    return true;
  }

  /* takes an item off the disk for good, unless it is one the disk will not give up */
  function removeAt(path) {
    if (locked(path)) return null;
    var why = takeBlock(path);
    if (why) { refuse(why, String(path).split('\\').pop(), 'delete'); return null; }
    var gone = detach(path);
    if (gone && within(path, RECYCLED)) dropGone();
    return gone;
  }
  function detach(path) {
    var parent = resolve(parentPath(path));
    if (!parent || parent.type !== 'folder') return null;
    var name = path.split('\\').pop();
    var i = indexIn(parent, name);
    if (i < 0) return null;
    return parent.children.splice(i, 1)[0];
  }

  /* ---------- undo ---------- */

  /* What the shell can take back, newest last: renames, moves, deletes into the bin and
     copies. One command is one entry however many files it touched, so deleting five
     files comes back in one go, the way it does in the real shell. Ten are kept. */
  var undoStack = [], batching = null, undoing = false;

  function pushUndo(entry) {
    undoStack.push(entry);
    if (undoStack.length > 10) undoStack.shift();
  }

  function record(step) {
    if (undoing) return;
    if (batching) { batching.steps.push(step); return; }
    pushUndo({ label: step.label, steps: [step] });
  }

  /* runs fn as one undoable command, named label in the Edit menu */
  function batch(label, fn) {
    if (batching || undoing) return fn();
    batching = { label: label, steps: [] };
    try { return fn(); }
    finally {
      var b = batching;
      batching = null;
      if (b.steps.length) pushUndo(b);
    }
  }

  function canUndo() { return undoStack.length > 0; }
  function undoLabel() {
    var e = undoStack[undoStack.length - 1];
    return e ? '&Undo ' + e.label : '&Undo';
  }

  function undo() {
    var e = undoStack.pop();
    if (!e) return false;
    var was = undoing;
    undoing = true;
    try { e.steps.slice().reverse().forEach(function (s) { s.revert(); }); }
    finally { undoing = was; }
    return true;
  }

  /* Moves a node into a folder. Refuses the moves a real shell refuses: onto itself,
     onto its own parent, and into any folder beneath it. label is what Undo calls it. */
  function move(fromPath, destPath, label) {
    if (!fromPath || !destPath) return false;
    if (locked(fromPath) || locked(destPath)) return false;
    if (same(fromPath, destPath) || same(parentPath(fromPath), destPath)) return false;
    /* the system's own icons stay on the desktop */
    if (isSystemIcon(resolve(fromPath), fromPath) && !same(destPath, DESKTOP)) return false;
    /* putting something in the bin by dragging or pasting is deleting it */
    var deleting = label === 'Delete';
    if (!deleting && same(destPath, RECYCLED)) return recycleAt(fromPath);
    var verb = deleting ? 'delete' : 'move', leaf = String(fromPath).split('\\').pop();
    if (within(destPath, fromPath)) return refuse('sub', leaf, verb);
    var dest = resolve(destPath), src = resolve(fromPath);
    if (!dest || dest.type !== 'folder' || !src) return false;
    var why = takeBlock(fromPath) || putBlock(destPath, sizeKB(src), fromPath, deleting);
    if (why) return refuse(why, leaf, verb);
    var node = detach(fromPath);
    if (!node) return false;
    var origin = parentPath(fromPath), was = node.name;
    node.name = uniqueName(dest, node.name);
    dest.children.push(node);
    record({ label: label || 'Move', node: node, deleting: deleting, revert: function () {
      /* an item the bin has since made room of, or one under the name now, is not this one */
      if (resolve(destPath + '\\' + node.name) !== node) return;
      if (!move(destPath + '\\' + node.name, origin)) return;
      delete node.from;
      delete node.fromName;
      if (node.name !== was) rename(origin + '\\' + node.name, was);
    } });
    return true;
  }

  /* whether a node is still anywhere on the disks */
  function onDisk(node) {
    var found = false;
    Object.keys(root).forEach(function (k) { if (!found) walk(root[k], function (n) { if (n === node) found = true; }); });
    return found;
  }
  /* Once something in the bin is deleted for good, Undo Delete has nothing to bring back,
     so the deletes of items no longer on the disk come off the list, and a command left
     with nothing to undo goes with them. */
  function dropGone() {
    undoStack = undoStack.filter(function (e) {
      e.steps = e.steps.filter(function (st) { return !st.deleting || onDisk(st.node); });
      return e.steps.length > 0;
    });
  }

  /* ---------- clipboard ---------- */

  /* One clipboard for the whole shell, holding however many files were picked. A cut is
     only carried out on paste, so cutting and then changing your mind leaves everything
     where it was, the same as the real one. */
  var clip = null;                 /* { paths: [], mode: 'cut' | 'copy' } */

  function setClip(paths, mode) {
    /* a string has slice too, so test for an array rather than for the method */
    var list = Array.isArray(paths) ? paths.slice() : (paths ? [paths] : []);
    list = list.filter(function (p) { return p && resolve(p); });
    clip = list.length ? { paths: list, mode: mode } : null;
  }
  function clipboard() { return clip; }

  function cloneNode(node) {
    var copy = {};
    Object.keys(node).forEach(function (k) { copy[k] = node[k]; });
    if (node.type === 'folder') copy.children = node.children.map(cloneNode);
    return copy;
  }

  /* a single entry is pasteable if it still exists and the target is not itself or
     anything beneath it */
  function canPasteOne(from, destPath, mode) {
    if (!resolve(from)) return false;
    if (within(destPath, from)) return false;
    if (mode === 'cut' && same(parentPath(from), destPath)) return false;
    return true;
  }

  /* nothing is pasted into the bin; things go in by being deleted */
  function canPaste(destPath) {
    if (!clip || !destPath || within(destPath, RECYCLED)) return false;
    var dest = resolve(destPath);
    if (!dest || dest.type !== 'folder') return false;
    return clip.paths.some(function (p) { return canPasteOne(p, destPath, clip.mode); });
  }

  function paste(destPath) {
    if (!canPaste(destPath)) return 0;
    var mode = clip.mode, done = 0;
    batch(mode === 'cut' ? 'Move' : 'Copy', function () {
      clip.paths.forEach(function (from) {
        if (!canPasteOne(from, destPath, mode)) return;
        if (mode === 'cut') { if (move(from, destPath)) done++; return; }
        var made = cloneNode(resolve(from));
        delete made.from;
        if (!add(destPath, made, 'copy')) return;
        done++;
        /* undoing a copy takes the copy away again, wherever it is still sitting */
        record({ label: 'Copy', revert: function () {
          var dest = resolve(destPath);
          var i = dest ? dest.children.indexOf(made) : -1;
          if (i >= 0) dest.children.splice(i, 1);
        } });
      });
    });
    if (mode === 'cut') clip = null;
    return done;
  }

  /* ---------- renaming ---------- */

  /* A name that is empty, has a character a name cannot have, or is taken by something
     else in the folder is refused, each for its own reason. */
  function rename(path, name) {
    name = String(name || '').trim();
    if (locked(path)) return false;
    var node = resolve(path);
    var parent = resolve(parentPath(path));
    if (!node || !parent) return false;
    if (!name) return refuse('noname', node.name, 'rename');
    if (/[\\/:*?"<>|]/.test(name)) return refuse('badname', node.name, 'rename');
    if (name.toLowerCase() !== node.name.toLowerCase() && indexIn(parent, name) >= 0) return refuse('exists', node.name, 'rename');
    var why = takeBlock(path);
    if (why) return refuse(why, node.name, 'rename');
    var was = node.name, dir = parentPath(path);
    if (was === name) return true;
    node.name = name;
    node.user = true;
    record({ label: 'Rename', revert: function () { rename(dir + '\\' + node.name, was); } });
    return true;
  }

  /* A new empty item in a folder, named the way the shell names them, in the language of
     menus and dialogs (js/lang.js). A new picture or sound is an empty file of that
     type: it opens, but there is nothing in it. */
  var NEW_KINDS = {
    folder: function () { return folder(LANG.t('New Folder')); },
    txt: function () { return file(LANG.t('New Text Document.txt'), 'txt', 0, ''); },
    doc: function () { var f = file(LANG.t('New Taperlettre Document.doc'), 'doc', 1, ''); f.rich = true; return f; },
    bmp: function () { var f = file(LANG.t('New Bitmap Image.bmp'), 'bmp', 0); f.empty = true; return f; },
    wav: function () { var f = file(LANG.t('New Wave Sound.wav'), 'wav', 1); f.empty = true; return f; }
  };

  function createIn(destPath, kind) {
    if (locked(destPath)) return null;
    var dest = resolve(destPath);
    if (!dest || dest.type !== 'folder' || !NEW_KINDS[kind]) return null;
    var node = NEW_KINDS[kind]();
    node.user = true;                     /* the user's own, named from now on by the user */
    var why = putBlock(destPath, 0);
    if (why) { refuse(why, node.name, 'create'); return null; }
    node.name = uniqueName(dest, node.name);
    dest.children.push(node);
    return node.name;
  }

  /* Copies one item into a folder, which is what Send To does across drives. Undo takes
     the copy away again. */
  function copyTo(fromPath, destPath) {
    if (locked(fromPath) || locked(destPath)) return false;
    var src = resolve(fromPath), dest = resolve(destPath);
    if (!src || !dest || dest.type !== 'folder') return false;
    var leaf = String(fromPath).split('\\').pop();
    if (within(destPath, fromPath)) return refuse('sub', leaf, 'copy');
    if (notReady(fromPath)) return refuse('notready', leaf, 'copy');
    var made = cloneNode(src);
    delete made.from;
    delete made.auto;                /* a copy is one somebody made, not one the system installed */
    delete made.order;               /* and it takes no place in a menu's order from where it was */
    if (!add(destPath, made, 'copy')) return false;
    record({ label: 'Copy', revert: function () {
      var d = resolve(destPath);
      var i = d ? d.children.indexOf(made) : -1;
      if (i >= 0) d.children.splice(i, 1);
    } });
    return true;
  }

  /* A drag within a drive moves and a drag across drives copies, as the real shell does.
     Gives back the item as it now sits in the folder, or null. */
  var onBinDrop = null;
  function drop(fromPath, destPath) {
    var src = resolve(fromPath);
    if (!src) return null;
    /* dragging onto the bin is deleting, which the shell may need to ask about first */
    if (same(destPath, RECYCLED) && onBinDrop && !quiet && !locked(fromPath)) { onBinDrop(fromPath); return null; }
    if (same(driveOf(fromPath), driveOf(destPath)) || same(destPath, RECYCLED)) {
      return move(fromPath, destPath) ? src : null;
    }
    if (!copyTo(fromPath, destPath)) return null;
    var d = resolve(destPath);
    return d.children[d.children.length - 1];
  }

  /* Save writes to the path a window was opened from, the way a real program saves:
     into whatever file has that name now, or into a new one when the name is free and
     its folder is still there. null means Save has to become Save As. */
  function saveTarget(path, kind) {
    if (!path) return null;
    var n = resolve(path);
    if (n && n.type !== 'file') return null;
    if (n) {
      var why = driveKind(driveOf(path)) === 'cd' ? (notReady(path) ? 'notready' : 'denied') : null;
      if (why) { refuse(why, n.name, 'create'); return null; }
      return n;
    }
    var made = file(String(path).split('\\').pop(), kind || extOf(path), 1, '');
    return add(parentPath(path), made, 'create') ? made : null;
  }

  /* everything under a folder whose name has the words in it, and whose text has the
     other words in it when they are given, for Search; both ignore case */
  function search(lookIn, named, containing) {
    var start = resolve(lookIn);
    var out = [];
    var want = String(named || '').toLowerCase().trim();
    var has = String(containing || '').toLowerCase();
    /* * and ? are wildcards, the way the real box takes them */
    var re = null;
    if (/[*?]/.test(want)) {
      re = new RegExp('^' + want.replace(/[.+^${}()|[\]\\]/g, '\\$&')
                                .replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
    }
    function nameOk(n) {
      if (!want) return true;
      var s = n.toLowerCase();
      return re ? re.test(s) : s.indexOf(want) >= 0;
    }
    function textOk(n) {
      if (!has) return true;
      return n.type === 'file' && typeof n.body === 'string' && n.body.toLowerCase().indexOf(has) >= 0;
    }
    function walkIn(node, path) {
      (node.children || []).forEach(function (c) {
        if (!listable(c)) return;
        var p = path + '\\' + c.name;
        if (nameOk(c.name) && textOk(c)) out.push({ node: c, path: p });
        if (c.type === 'folder') walkIn(c, p);
      });
    }
    if (start && start.type === 'folder') walkIn(start, lookIn.replace(/\\$/, ''));
    return out;
  }

  /* ---------- drives ---------- */

  /* A: takes floppies and D: takes compact discs; the rest are fixed disks. A compact
     disc with nothing on it is no disc at all, so an empty D: is a drive with nothing in
     it, and the shell says it is not ready. Eject takes the disc out, and pressing it
     again closes the tray with the disc back in. */
  function driveKind(key) {
    key = String(key || '').toUpperCase();
    return key === 'A:' ? 'floppy' : key === 'D:' ? 'cd' : 'fixed';
  }

  var trays = {};
  function hasDisc(key) {
    if (driveKind(key) !== 'cd') return true;
    var d = root[key.toUpperCase()];
    return !trays[key.toUpperCase()] && !!d && d.children.length > 0;
  }

  function eject(key) {
    key = key.toUpperCase();
    var d = root[key];
    if (!d) return;
    if (trays[key]) { d.children = trays[key]; delete trays[key]; }
    else { trays[key] = d.children; d.children = []; }
    labelDisc(key);
  }

  /* the drive a path is on, when that drive has nothing in it to read */
  function notReady(path) {
    var key = String(path || '').split('\\')[0].toUpperCase();
    return !!key && driveKind(key) === 'cd' && !hasDisc(key) ? key : null;
  }

  /* Format wipes a floppy; there is nothing to undo it with, the same as the real one */
  function formatDrive(key) {
    var d = root[key.toUpperCase()];
    if (!d) return false;
    d.children = [];
    return true;
  }

  /* ---------- the Recycle Bin ---------- */

  /* Deleting puts the file in the bin rather than destroying it, the way a real shell
     does. Deleting something already in the bin is the second, permanent step, which is
     also how the real one behaves. */
  /* onRecycle fires when something goes into the bin and again when the bin is
     emptied, so the shell can make the noise without the filesystem needing to know
     anything about sound. The second, permanent delete of a single file is silent. */
  var onRecycle = null;

  /* The bin's settings, which Recycle Bin Properties changes and Control Panel keeps with
     its others (c2k.cpl.recycle). same is "Use one setting for all drives"; nuke is "Do not
     move files to the Recycle Bin"; pct is the largest share of the drive the bin may take;
     confirm is "Display delete confirmation dialog". Each hard disk has nuke_C and pct_C
     of its own, used when the drives are configured independently. */
  var CAPACITY = { 'A:': 1457664, 'C:': 4293918720 };      /* bytes */
  var BIN_NOW = { same: true, confirm: true, nuke: false, pct: 10 };
  function fixedDrives() {
    return Object.keys(root).filter(function (k) { return driveKind(k) === 'fixed'; });
  }
  function binDefaults() {
    var d = { same: true, confirm: true, nuke: false, pct: 10 };
    fixedDrives().forEach(function (k) { d['nuke_' + k.charAt(0)] = false; d['pct_' + k.charAt(0)] = 10; });
    return d;
  }
  (function () {
    var d = binDefaults(), s = null;
    try { s = JSON.parse(localStorage.getItem('c2k.cpl.recycle') || 'null'); } catch (e) { }
    Object.keys(d).forEach(function (k) { BIN_NOW[k] = s && k in s ? s[k] : d[k]; });
  })();
  function setBin(v) { Object.keys(v).forEach(function (k) { BIN_NOW[k] = v[k]; }); }
  /* the disk's size in whole megabytes, and the largest the bin may be on it */
  function capacityMB(key) { return Math.floor((CAPACITY[String(key).toUpperCase()] || 0) / 1048576); }
  function binRule(key) {
    var l = String(key).charAt(0).toUpperCase();
    if (BIN_NOW.same || !('pct_' + l in BIN_NOW)) return { nuke: !!BIN_NOW.nuke, pct: BIN_NOW.pct };
    return { nuke: !!BIN_NOW['nuke_' + l], pct: BIN_NOW['pct_' + l] };
  }
  function binMaxMB(key) { return Math.floor(capacityMB(key) * binRule(key).pct / 100); }
  /* what the bin holds that came off a drive, in KB */
  function binUsedKB(key) {
    var bin = resolve(RECYCLED), kb = 0;
    if (!bin) return 0;
    bin.children.forEach(function (c) { if (same(driveOf(c.from || 'C:'), key)) kb += sizeKB(c); });
    return kb;
  }
  /* What deleting an item does: 'bin' puts it in the bin, 'perm' deletes it for good (the
     bin, a floppy, or the drive is set not to keep deleted files), 'big' deletes it for
     good because it is larger than the whole bin may be. */
  function binHow(path) {
    if (within(path, RECYCLED) && !same(path, RECYCLED)) return 'perm';
    var d = driveOf(path);
    if (driveKind(d) !== 'fixed') return 'perm';
    if (binRule(d).nuke) return 'perm';
    return sizeKB(resolve(path)) > binMaxMB(d) * 1024 ? 'big' : 'bin';
  }
  /* Windows 2000 empties the bin from the oldest item on to make room for what is coming */
  function makeRoom(key, kb) {
    var bin = resolve(RECYCLED), limit = binMaxMB(key) * 1024, used = binUsedKB(key), gone = false, i = 0;
    while (bin && used + kb > limit && i < bin.children.length) {
      var c = bin.children[i];
      if (!same(driveOf(c.from || 'C:'), key)) { i++; continue; }
      used -= sizeKB(c);
      bin.children.splice(i, 1);
      gone = true;
    }
    if (gone) dropGone();
  }

  /* A deleted item remembers the folder it came from, which is what Restore puts it back
     into and what its Properties give as the origin. */
  function recycleAt(path) {
    if (!path || locked(path)) return false;
    /* deleting from the bin, from a floppy, which has no bin, from a drive that keeps
       nothing, or something too big for the bin, is for good */
    if (binHow(path) !== 'bin') return !!removeAt(path);
    var node = resolve(path);
    if (!node) return false;
    if (!resolve(RECYCLED)) ensureFolder(RECYCLED);
    if (!takeBlock(path)) makeRoom(driveOf(path), sizeKB(node));
    var name = node.name;
    var moved = move(path, RECYCLED, 'Delete');
    if (moved) { node.from = parentPath(path); node.fromName = name; }
    if (moved && onRecycle) onRecycle(path, 'delete');
    return moved;
  }

  /* Puts things in the bin back where they were deleted from, under the name each had
     there, making the folder again if it has gone since, the way the real bin does. A
     name taken since by something else keeps the one the bin gave it. */
  function restore(paths) {
    var done = 0, was = undoing;
    undoing = true;                  /* putting something back is not itself undoable */
    try {
      paths.forEach(function (p) {
        var node = resolve(p);
        if (!node || !same(parentPath(p), RECYCLED)) return;
        var to = node.from || 'C:';
        if (!root[driveOf(to)]) to = 'C:';
        /* a file now using the name of a folder on the way back blocks it */
        if (!resolve(to) && !ensureFolder(to)) { refuse('exists', node.name, 'restore'); return; }
        if (resolve(to).type !== 'folder') { refuse('exists', node.name, 'restore'); return; }
        if (move(p, to)) {
          var back = node.fromName, dest = resolve(to);
          if (back && back !== node.name && indexIn(dest, back) < 0) node.name = back;
          delete node.from; delete node.fromName; done++;
        }
      });
    } finally { undoing = was; }
    return done;
  }

  function emptyRecycle() {
    var bin = resolve(RECYCLED);
    if (!bin) return 0;
    var n = bin.children.length;
    bin.children = [];
    dropGone();
    if (n && onRecycle) onRecycle(RECYCLED, 'empty');
    return n;
  }

  function recycleCount() {
    var bin = resolve(RECYCLED);
    return bin ? bin.children.length : 0;
  }

  function walk(node, fn) {
    fn(node);
    if (node.type === 'folder') node.children.forEach(function (c) { walk(c, fn); });
  }

  /* The bin is drawn full or empty depending on what is in it. Every shortcut to it is
     updated wherever it happens to be, so moving it into a folder or onto the Start menu
     cannot leave a stale picture behind. */
  function updateRecycleIcons(registry) {
    var app = registry && registry['recycle-bin'];
    if (!app) return;
    var full = recycleCount() > 0;
    var big = full ? app.iconFull : app.icon;
    var small = full ? app.iconFull16 : app.icon16;
    var mid = full ? app.iconFull24 : app.icon24;
    Object.keys(root).forEach(function (k) {
      walk(root[k], function (node) {
        if (node.app === 'recycle-bin') {
          node.icon = small; node.icon32 = big; node.icon24 = mid;
        }
      });
    });
  }

  /* The two icons the system itself puts on the desktop, My Computer and the Recycle Bin,
     are the only ones that cannot be deleted, renamed or moved off it. They are the ones
     syncApps made (auto) and that sit on the desktop; a shortcut to either, such as the
     pin Start takes when one is dragged to it, is an ordinary shortcut. */
  function isSystemIcon(node, path) {
    return !!node && node.auto === true && (node.app === 'my-computer' || node.app === 'recycle-bin') &&
           same(parentPath(String(path || '')), DESKTOP);
  }

  /* A shortcut: a file that points at an application. It keeps both icon sizes, so the
     same shortcut is right whether it is listed in Explorer or drawn on the desktop. */
  function shortcut(label, appId, icon, icon32, icon24) {
    return {
      type: 'file', name: label, kind: 'lnk', size: 1, app: appId,
      icon: icon, icon32: icon32 || icon, icon24: icon24 || null
    };
  }

  /* Create Shortcut: a shortcut to a file, folder or drive, named the way the shell names
     one, put in the folder given. One made from a program's shortcut or executable points
     at the program, the way the real one does. Moving or renaming the item it points at
     breaks it, which is also how the real ones behave. */
  function createShortcut(path, where) {
    var node = resolve(path);
    if (!node) return null;
    var s;
    if (node.app) s = shortcut(node.name, node.app, node.icon, node.icon32, node.icon24);
    else if (node.type === 'folder') {
      s = { type: 'file', kind: 'lnk', size: 1, target: path,
            icon: iconForPath(path), icon32: iconForPath(path, true) };
    } else {
      s = { type: 'file', kind: 'lnk', size: 1, target: path,
            icon: iconFor(node), icon32: largeIconFor(node) };
    }
    s.name = LANG.t('Shortcut to ' + node.name);
    return add(where, s) ? s.name : null;
  }

  function resolve(path) {
    /* path like "C:\\My Documents\\Homework" */
    var parts = path.split('\\').filter(function (p) { return p.length; });
    if (!parts.length) return null;
    /* the drive letter is matched without regard to case, the same as every other
       part of the path, so typing c: in the address bar reaches C: */
    var node = parts[0].toLowerCase() === CONTROL.toLowerCase() ? controlPanel() : root[parts[0]];
    if (!node) {
      var want = parts[0].toLowerCase();
      var keys = Object.keys(root);
      for (var d = 0; d < keys.length; d++) {
        if (keys[d].toLowerCase() === want) { node = root[keys[d]]; break; }
      }
    }
    if (!node) return null;
    for (var i = 1; i < parts.length; i++) {
      if (node.type !== 'folder') return null;
      var next = null;
      for (var j = 0; j < node.children.length; j++) {
        if (node.children[j].name.toLowerCase() === parts[i].toLowerCase()) { next = node.children[j]; break; }
      }
      if (!next) return null;
      if (next.inner) next = next.inner();
      node = next;
    }
    return node;
  }

  function drives() {
    return Object.keys(root).map(function (k) {
      return { key: k, name: root[k].name, node: root[k] };
    });
  }

  function parentPath(path) {
    var parts = path.split('\\').filter(function (p) { return p.length; });
    parts.pop();
    return parts.join('\\');
  }

  /* File associations, keyed on the extension the way an OS actually does it. The old
     code keyed on a hand-written "kind" field, which let the label and the icon drift
     apart: .dll, .drv, .sys and .dat were all tagged "sys" and shared one icon, while
     .ttf, .wav and .bmp had kinds of their own that no icon rule ever looked at, so they
     silently fell through to the generic file icon. */
  var I = 'assets/icons/';
  /* Two sizes per type. Explorer lists at 16, the desktop draws at 32, and neither is
     ever a resampled copy of the other: both are the real artwork at that size. */
  var ASSOC = {
    txt:  { icon: I + 'file-text16.png',  big: I + 'file-text32.png',  type: 'Text Document',          open: 'notepad' },
    doc:  { icon: I + 'file-doc16.png',   big: I + 'file-doc32.png',   type: 'Taperlettre Document',   open: 'taperlettre', binary: true },
    chm:  { icon: I + 'file-chm16.png',   big: I + 'file-chm32.png',   type: 'Compiled HTML Help file', open: 'help', binary: true },
    /* a batch file runs when opened, in Command Prompt; Edit opens it in Notepad */
    bat:  { icon: I + 'file-text16.png',  big: I + 'file-text32.png',  type: 'CT-DOS Batch File',      open: 'cmd' },
    ini:  { icon: I + 'file-ini16.png',   big: I + 'file-ini32.png',   type: 'Configuration Settings', open: 'notepad' },
    log:  { icon: I + 'file-text16.png',  big: I + 'file-text32.png',  type: 'Text Document',          open: 'notepad' },
    inf:  { icon: I + 'file-ini16.png',   big: I + 'file-ini32.png',   type: 'Setup Information',      open: 'notepad' },
    exe:  { icon: I + 'file-exe16.png',   big: I + 'file-exe32.png',   type: 'Application' },
    dll:  { icon: I + 'file-sys16.png',   big: I + 'file-sys32.png',   type: 'Application Extension' },
    drv:  { icon: I + 'file-sys16.png',   big: I + 'file-sys32.png',   type: 'Device Driver' },
    sys:  { icon: I + 'file-sys16.png',   big: I + 'file-sys32.png',   type: 'System File' },
    dat:  { icon: I + 'file16.png',       big: I + 'file32.png',       type: 'DAT File' },
    cpl:  { icon: I + 'file-sys16.png',   big: I + 'file-sys32.png',   type: 'Control Panel extension' },
    ocx:  { icon: I + 'file-sys16.png',   big: I + 'file-sys32.png',   type: 'Tarte Control' },
    nls:  { icon: I + 'file16.png',       big: I + 'file32.png',       type: 'NLS File' },
    evt:  { icon: I + 'file16.png',       big: I + 'file32.png',       type: 'EVT File' },
    /* a cursor opens in Image Viewer, which draws the one js/sysfile.js makes of it */
    com:  { icon: I + 'file-exe16.png',   big: I + 'file-exe32.png',   type: 'CT-DOS Application' },
    cur:  { icon: I + 'file-image16.png', big: I + 'file-image32.png', type: 'Cursor', open: 'imageview' },
    /* a font opens in the font viewer */
    ttf:  { icon: I + 'file-font16.png',  big: I + 'file-font32.png',  type: 'TrueType Font File', open: 'fontview' },
    otf:  { icon: I + 'file-font16.png',  big: I + 'file-font32.png',  type: 'OpenType Font File', open: 'fontview' },
    fon:  { icon: I + 'file-font16.png',  big: I + 'file-font32.png',  type: 'Font file', open: 'fontview' },
    wav:  { icon: I + 'file-sound16.png', big: I + 'file-sound32.png', type: 'Wave Sound', open: 'sound' },
    cda:  { icon: I + 'file-sound16.png', big: I + 'file-sound32.png', type: 'CD Audio Track', open: 'cdplayer' },
    mp3:  { icon: I + 'file-sound16.png', big: I + 'file-sound32.png', type: 'MP3 Audio', open: 'mplayer' },
    /* what Citrouille Media Player plays: only what a browser can play */
    avi:  { icon: I + 'mplayer16.png', big: I + 'mplayer32.png', type: 'Video Clip', open: 'mplayer' },
    mpg:  { icon: I + 'mplayer16.png', big: I + 'mplayer32.png', type: 'Movie Clip', open: 'mplayer' },
    mpeg: { icon: I + 'mplayer16.png', big: I + 'mplayer32.png', type: 'Movie Clip', open: 'mplayer' },
    mp4:  { icon: I + 'mplayer16.png', big: I + 'mplayer32.png', type: 'MP4 Video', open: 'mplayer' },
    webm: { icon: I + 'mplayer16.png', big: I + 'mplayer32.png', type: 'WebM Video', open: 'mplayer' },
    ogg:  { icon: I + 'file-sound16.png', big: I + 'file-sound32.png', type: 'Ogg Vorbis Audio', open: 'mplayer' },
    bmp:  { icon: I + 'file-image16.png', big: I + 'file-image32.png', type: 'Bitmap Image', open: 'imageview' },
    png:  { icon: I + 'file-image16.png', big: I + 'file-image32.png', type: 'PNG Image',    open: 'imageview' },
    gif:  { icon: I + 'file-image16.png', big: I + 'file-image32.png', type: 'GIF Image',    open: 'imageview' },
    jpg:  { icon: I + 'file-image16.png', big: I + 'file-image32.png', type: 'JPEG Image',   open: 'imageview' },
    jpeg: { icon: I + 'file-image16.png', big: I + 'file-image32.png', type: 'JPEG Image',   open: 'imageview' },
    /* the Communications programs' files: a HyperTerminal session and the Address Book's */
    ht:   { icon: I + 'hypertrm16.png',    big: I + 'hypertrm32.png',    type: 'HyperTerminal Session',  open: 'hypertrm' },
    wab:  { icon: I + 'wab16.png',         big: I + 'wab32.png',         type: 'Address Book File',      open: 'wab' },
    vcf:  { icon: I + 'wab16.png',         big: I + 'wab32.png',         type: 'vCard File',             open: 'wab' }
  };

  function extOf(name) {
    var i = name.lastIndexOf('.');
    return i < 0 ? '' : name.slice(i + 1).toLowerCase();
  }

  /* a shortcut is one whatever its name, since a shortcut's name has no extension */
  var LNK = { icon: I + 'file16.png', big: I + 'file32.png', type: 'Shortcut' };

  function assoc(node) {
    if (node.kind === 'lnk') return LNK;
    return ASSOC[extOf(node.name)] || { icon: I + 'file16.png', type: 'File' };
  }

  /* 16px icons, used at 16px. Nothing here is scaled. */
  /* a program's file shows the program's icon, unless it has been renamed away from .exe */
  function ownArt(node) { return node.kind !== 'exe' || extOf(node.name) === 'exe'; }
  /* a .cpl file wears the face of the applet it opens, the way Windows 2000 shows it */
  function appletOf(node) {
    var a = node.opens && window.APPS && APPS.registry[node.opens];
    return a || null;
  }
  function iconFor(node) {
    var ap = appletOf(node);
    if (ap) return ap.icon16 || ap.icon;
    if (node.icon && ownArt(node)) return node.icon;   /* an app's executable uses the app's icon */
    if (node.type === 'folder') return I + 'folder16.png';
    return assoc(node).icon;
  }

  /* 32px icons, for the desktop. A node that carries its own art gives both sizes:
     icon is the 16px used in lists, icon32 the large one used here. */
  function largeIconFor(node) {
    var ap = appletOf(node);
    if (ap) return ap.icon;
    if (node.icon32 && ownArt(node)) return node.icon32;
    if (node.type === 'folder') return I + 'folder32.png';
    return assoc(node).big || assoc(node).icon;
  }

  /* The top level of the Start menu draws at 24px: an icon's own 24px picture if it has
     one, else the copy of its 32px picture that tools/build-icons24.py shrank by nearest
     neighbour (never a picture scaled by the browser, which comes out soft), else the 16px. */
  function menuIconFor(node) {
    return node.icon24 || ICONS24[largeIconFor(node)] || node.icon || iconFor(node);
  }

  function typeOf(node) {
    if (node.virtual) return 'System Folder';
    if (node.typeText) return node.typeText;
    if (node.applet) return '';
    return node.type === 'folder' ? 'File Folder' : assoc(node).type;
  }

  /* which application opens this file, if any */
  /* true for formats that are not text, so a text editor shows their bytes as gibberish */
  function isBinary(node) {
    return node.type === 'file' && !!assoc(node).binary;
  }

  function openerFor(node) {
    return node.type === 'folder' ? null : (assoc(node).open || null);
  }

  /* Open With's "Always use this program": the type now opens in that program. A type
     the machine did not know becomes one, named the way the shell names unknown types. */
  /* every registered type of file, for Folder Options' File Types tab */
  function fileTypes() {
    return Object.keys(ASSOC).sort().map(function (k) { return { ext: k, type: ASSOC[k].type, open: ASSOC[k].open || null }; });
  }
  /* a type the machine knows, whose extension Folder Options can hide */
  function knownType(name) { return !!ASSOC[extOf(name)]; }

  /* The choices are remembered with the Control Panel settings (c2k.cpl.filetypes), and
     put back when the machine starts. */
  /* a type of file a program of its own brings, as Backup does with .bkf */
  function addType(ext, t) { ASSOC[String(ext).toLowerCase()] = t; }

  var openers = {};
  function setOpener(ext, appId, starting) {
    ext = String(ext || '').toLowerCase();
    if (!ext) return;
    if (!ASSOC[ext]) ASSOC[ext] = { icon: I + 'file16.png', big: I + 'file32.png',
                                    type: ext.toUpperCase() + ' File' };
    ASSOC[ext].open = appId;
    if (starting) return;
    openers[ext] = appId;
    try { localStorage.setItem('c2k.cpl.filetypes', JSON.stringify(openers)); } catch (e) { }
  }
  try {
    var keptOpeners = JSON.parse(localStorage.getItem('c2k.cpl.filetypes') || 'null');
    if (keptOpeners && typeof keptOpeners === 'object') Object.keys(keptOpeners).forEach(function (ext) {
      if (typeof keptOpeners[ext] !== 'string') return;
      openers[ext] = keptOpeners[ext];
      setOpener(ext, keptOpeners[ext], true);
    });
  } catch (e) { }

  /* The icon for a location: My Computer, a drive, or a folder. Pass big for the 32px
     face, which is what Explorer's large icons view and the desktop draw. */
  function iconForPath(path, big) {
    var z = big ? '32' : '16';
    if (!path) return I + (big ? 'my-computer.png' : 'my-computer16.png');
    if (locked(path) && path.indexOf('\\') < 0) return I + (big ? 'control32.png' : 'control16.png');
    if (locked(path)) { var pn = resolve(path); if (pn && pn.icon) return big ? pn.icon32 || pn.icon : pn.icon; }
    if (path === RECYCLED) {
      var bin = recycleCount() ? 'recycle-full' : 'recycle-empty';
      return I + bin + (big ? '.png' : '16.png');
    }
    var parts = path.split('\\').filter(function (p) { return p.length; });
    if (parts.length === 1) {
      if (parts[0] === 'A:') return I + 'drive-floppy' + z + '.png';
      if (parts[0] === 'D:') return I + (isAudioDisc('D:') ? 'cdplayer' : 'drive-cd') + z + '.png';
      return I + 'drive-hdd' + z + '.png';
    }
    return I + 'folder' + z + '.png';
  }

  /* ---------- hidden and system files ---------- */

  /* A node's attributes are the letters in attr: h hidden, s system, r read-only. Whether a
     hidden one is listed is Folder Options' say (SHELL.folderOpts): not at all by default;
     with "Show hidden files and folders" the hidden ones are, but one that is hidden and
     system stays out while "Hide protected operating system files" is ticked. */
  function isHidden(node) { return !!node && String(node.attr || '').indexOf('h') >= 0; }
  function isSystem(node) { return !!node && String(node.attr || '').indexOf('s') >= 0; }
  function listable(node) {
    if (!isHidden(node)) return true;
    var o = window.SHELL && SHELL.folderOpts;
    if (!o || !o.hidden) return false;
    return !(isSystem(node) && o.hideProtected);
  }

  /* folders first, then files, each alphabetically, the way Explorer lists them; hidden
     ones are left out as the options say, unless all is given (Command Prompt asks) */
  function sortChildren(list, all) {
    if (!all) list = list.filter(listable);
    return list.slice().sort(function (a, b) {
      if ((a.type === 'folder') !== (b.type === 'folder')) return a.type === 'folder' ? -1 : 1;
      return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1;
    });
  }

  /* The Start menu and Quick Launch keep the order their entries were dragged into (a
     node's order); what has none yet comes after, in the usual order. */
  function menuSort(list) {
    var named = sortChildren(list);
    if (!named.some(function (n) { return typeof n.order === 'number'; })) return named;
    function at(n) { return typeof n.order === 'number' ? n.order : 1e9 + named.indexOf(n); }
    return named.slice().sort(function (a, b) { return at(a) - at(b); });
  }
  /* sets the order of a folder's entries to that of names; with no names, back by name */
  function setOrder(path, names) {
    var f = resolve(path);
    if (!f || !f.children) return;
    f.children.forEach(function (c) {
      var i = names ? names.indexOf(c.name) : -1;
      if (i >= 0) c.order = i; else delete c.order;
    });
  }

  /* Arrange Icons and the Details column headings: folders still come first, then by the
     key, then by name; desc turns the key round but leaves the folders first. */
  function sortBy(list, key, desc, all) {
    if (!all) list = list.filter(listable);
    function size(n) { return n.type === 'file' ? (n.size || 0) : 0; }
    function byName(a, b) {
      var x = a.name.toLowerCase(), y = b.name.toLowerCase();
      return x < y ? -1 : x > y ? 1 : 0;
    }
    return list.slice().sort(function (a, b) {
      if ((a.type === 'folder') !== (b.type === 'folder')) return a.type === 'folder' ? -1 : 1;
      var c = 0;
      if (key === 'size') c = size(a) - size(b);
      else if (key === 'type') c = typeOf(a).toLowerCase() < typeOf(b).toLowerCase() ? -1
                                 : typeOf(a).toLowerCase() > typeOf(b).toLowerCase() ? 1 : 0;
      if (c === 0) c = byName(a, b);
      return desc ? -c : c;
    });
  }

  function totalSize(list) {
    return list.reduce(function (n, c) { return n + (c.type === 'file' ? (c.size || 0) : 0); }, 0);
  }

  /* Puts each registered application where an OS would actually keep it:
       dir           a folder of its own choosing: the accessories that come with the
                     system live in C:\Citrouille\System, the way Windows 2000 kept
                     calc.exe and the rest in System32; copies lists more folders that
                     hold a second copy, as notepad.exe also sat in the Windows folder
       system:true   part of the shell, so its exe sits in C:\Citrouille, the way
                     Windows keeps explorer.exe in C:\Windows rather than System
       exe omitted   not a file at all, like My Computer, which is a namespace
       otherwise     an installed program, one folder per app under Program Files
     Explorer reads these like any other folder, so what is installed and what it lists
     cannot disagree. Call again after installing or removing an app. */
  /* The Start menu's Programs list is a real folder tree, the way Windows keeps it, so
     a program group is an ordinary folder and the menu is just a rendering of it.
       group omitted  the app is not listed under Programs at all (a namespace such as
                      My Computer, which has no executable)
       group ''       straight into Programs
       group 'X'      into Programs\X, created on demand
       group 'X\Y'    into a folder inside that one, such as Accessories\Entertainment */
  function programsFolder(sm, group) {
    var at = sm;
    ['Programs'].concat(group ? group.split('\\') : []).forEach(function (name) {
      var next = null;
      for (var i = 0; i < at.children.length; i++) {
        if (at.children[i].type === 'folder' && at.children[i].name === name) { next = at.children[i]; break; }
      }
      if (!next) { next = folder(name); next.auto = true; at.children.push(next); }
      at = next;
    });
    return at;
  }

  /* Everything syncApps puts in is marked auto, so a second run can take out exactly that
     and leave alone whatever came off the disk. */
  function prune(f) {
    f.children = f.children.filter(function (c) { return !c.auto; });
    f.children.forEach(function (c) { if (c.type === 'folder') prune(c); });
  }

  function autoShortcut(label, id, small, app) {
    var s = shortcut(label, id, small, app.icon, app.icon24);
    s.auto = true;
    return s;
  }

  function syncApps(registry) {
    var pf  = resolve('C:\\Program Files');
    var sys = resolve('C:\\Citrouille');
    if (!pf || !sys) return;

    var desk = resolve(DESKTOP), sm = resolve(STARTMENU), ql = resolve(QUICKLAUNCH);
    var sys32 = ensureFolder('C:\\Citrouille\\System');
    /* On a disk kept from before, the programs that were there have their files and
       shortcuts where the owner left them, and the ones he removed stay removed; only a
       program new since then is put in. */
    var had = keptApps;
    keptApps = null;
    registry_ = registry;
    if (had) keptRemoved.forEach(function (id) { if (registry[id]) registry[id].removed = true; });
    else [pf, sys, sys32, desk, sm, ql].forEach(function (f) { if (f) prune(f); });

    Object.keys(registry).forEach(function (id) {
      if (had && had.indexOf(id) >= 0) return;
      var app = registry[id];
      var small = app.icon16 || app.icon;
      var label = app.label.replace('\n', ' ');

      function exeNode() {
        var e = file(app.exe, 'exe', app.size || 128);
        e.app = id;
        e.auto = true;
        e.icon = small;                     /* Explorer lists at 16px */
        e.icon32 = app.icon;                /* the desktop draws at 32px */
        return e;
      }
      if (app.exe) {
        var exe = exeNode();
        (app.copies || []).forEach(function (d) { var f = ensureFolder(d); if (f) f.children.push(exeNode()); });
        if (app.dir) { var own = ensureFolder(app.dir); if (own) own.children.push(exe); }
        else if (app.system) sys.children.push(exe);
        else {
          var home = folder(label, [exe]);
          home.auto = true;
          pf.children.push(home);
        }
      }

      /* the desktop, the pinned list and Programs are all just folders of shortcuts */
      if (app.desktop && desk) desk.children.push(autoShortcut(label, id, small, app));
      if (app.start && sm) sm.children.push(autoShortcut(label, id, small, app));
      if (app.quick && ql) ql.children.push(autoShortcut(label, id, small, app));
      if (sm && app.group !== undefined) {
        programsFolder(sm, app.group).children.push(autoShortcut(label, id, small, app));
      }
    });
    /* a shortcut saved before its program had a Start menu picture takes it now */
    Object.keys(root).forEach(function (k) {
      walk(root[k], function (node) {
        var a = node.app && registry[node.app];
        if (a && a.icon24 && !node.icon24 && node.icon === (a.icon16 || a.icon)) node.icon24 = a.icon24;
      });
    });
    /* Citrouille Search came to be listed under Programs after disks had been kept with it:
       such a disk is given the shortcut, once */
    var LISTED = 'browser@programs', web = registry.browser;
    if (had && had.indexOf('browser') >= 0 && had.indexOf(LISTED) < 0 && web && !web.removed && sm) {
      var programs = programsFolder(sm, '');
      if (!programs.children.some(function (c) { return c.app === 'browser'; })) {
        programs.children.push(autoShortcut(web.label, 'browser', web.icon16 || web.icon, web));
      }
    }
    appsSeen = Object.keys(registry).concat(LISTED);
  }

  /* ---------- keeping the disks ---------- */

  /* The disks are kept in localStorage (c2k.disk), beside the Control Panel settings, so
     whatever was made, changed, moved or deleted is still there when the page is loaded
     again, the Recycle Bin and where each thing in it came from included. A compact disc
     cannot be written to, so D: always comes from the drive folder. The copy is written
     whenever it has changed, looked at every two seconds and when the page is left. A
     browser that refuses the space keeps the last copy it took, and the machine runs on
     without it.
     The drive folder can change between visits too. Each kept copy notes what was in it
     then, so on the next start anything new in it is added, and a file changed there
     replaces the kept one; a file the owner deleted stays deleted. */
  var KEEP = 'c2k.disk';
  var keptApps = null, keptRemoved = [], appsSeen = null, registry_ = null, lastKept = null;

  /* a short fingerprint of a file as the drive folder gives it */
  function sig(n) {
    var t = JSON.stringify([n.name, n.size, n.text, n.src, n.wave, n.rich, !!n.children]), h = 0;
    /* the system files' fields are added only where there are any, so a copy kept before
       they existed still matches the files that were already there */
    if (n.gen) t += JSON.stringify([n.gen, n.desc, n.imp, n.date, n.use]);
    if (n.attr) t += JSON.stringify(n.attr);
    if (n.opens) t += JSON.stringify(n.opens);
    for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0;
    return h;
  }
  var DISK_SIGS = {};
  Object.keys(disk).forEach(function (k) {
    (function note(list, at) {
      (list || []).forEach(function (n) {
        var p = at + '\\' + n.name;
        DISK_SIGS[p.toLowerCase()] = sig(n);
        if (n.children) note(n.children, p);
      });
    })(disk[k], k.toUpperCase());
  });

  /* a node as plain data: no functions and no page elements */
  function plain(node) {
    var o = {};
    Object.keys(node).forEach(function (k) {
      var v = node[k];
      if (k === 'children') { o.children = v.map(plain); return; }
      if (v == null || typeof v === 'function') return;
      if (typeof v === 'object') {
        if (typeof Node !== 'undefined' && v instanceof Node) return;
        try { o[k] = JSON.parse(JSON.stringify(v)); } catch (e) { }
        return;
      }
      o[k] = v;
    });
    return o;
  }
  function snapshot() {
    var drives = {};
    Object.keys(root).forEach(function (k) { if (driveKind(k) !== 'cd') drives[k] = plain(root[k]); });
    var removed = registry_ ? Object.keys(registry_).filter(function (id) { return registry_[id].removed; }) : [];
    return JSON.stringify({ v: 1, drives: drives, disk: DISK_SIGS, apps: appsSeen, removed: removed });
  }
  /* writes the disks away if they have changed; false if the browser would not take them */
  function keep() {
    if (!appsSeen) return false;          /* not before the programs are on the disk */
    var s;
    try { s = snapshot(); } catch (e) { return false; }
    if (s === lastKept) return true;
    try { localStorage.setItem(KEEP, s); lastKept = s; return true; }
    catch (e) { return false; }
  }

  /* a node that looks like one the disk could hold */
  function sane(n) {
    if (!n || typeof n.name !== 'string' || !n.name) return false;
    if (n.type === 'file') return true;
    return n.type === 'folder' && Array.isArray(n.children) && n.children.every(sane);
  }
  function restoreKept() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEEP) || 'null'); } catch (e) { s = null; }
    if (!s || s.v !== 1 || !s.drives || typeof s.drives !== 'object') return;
    var fresh = {};
    Object.keys(root).forEach(function (k) { fresh[k] = root[k]; });
    try {
      Object.keys(s.drives).forEach(function (k) {
        var d = s.drives[k];
        if (!root[k] || driveKind(k) === 'cd' || !sane(d) || d.type !== 'folder') return;
        root[k] = d;
      });
      /* what the drive folder has gained or changed since the copy was taken */
      var had = s.disk && typeof s.disk === 'object' ? s.disk : {};
      Object.keys(disk).forEach(function (k) {
        var key = k.toUpperCase();
        if (!root[key] || root[key] === fresh[key]) return;
        (function merge(list, from, at) {
          (list || []).forEach(function (r, i) {
            var c = from && from.children[i], p = at + '\\' + r.name, was = had[p.toLowerCase()];
            if (!c) return;
            if (was === undefined) {
              var dest = ensureFolder(at);
              if (dest && indexIn(dest, c.name) < 0) dest.children.push(c);
              return;
            }
            if (r.children) {
              if (r.attr && !c.attr) c.attr = r.attr;
              merge(r.children, c, p);
              return;
            }
            if (was === DISK_SIGS[p.toLowerCase()]) return;
            var dir = resolve(at), j = dir && dir.type === 'folder' ? indexIn(dir, r.name) : -1;
            if (j >= 0 && dir.children[j].type === 'file') dir.children[j] = c;
          });
        })(disk[k], fresh[key], key);
      });
      SHELL_FOLDERS.forEach(ensureFolder);
      keptApps = Array.isArray(s.apps) ? s.apps : null;
      keptRemoved = Array.isArray(s.removed) ? s.removed : [];
    } catch (e) {
      /* a copy that cannot be read is no copy: the machine starts from the drive folder */
      Object.keys(fresh).forEach(function (k) { root[k] = fresh[k]; });
      keptApps = null; keptRemoved = [];
    }
  }
  restoreKept();
  setInterval(keep, 2000);
  window.addEventListener('pagehide', keep);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') keep(); });

  return {
    root: root, resolve: resolve, drives: drives,
    parentPath: parentPath, iconFor: iconFor, largeIconFor: largeIconFor,
    typeOf: typeOf, openerFor: openerFor, isBinary: isBinary, iconForPath: iconForPath,
    menuIconFor: menuIconFor,
    folder: folder, file: file, sound: sound, shortcut: shortcut,
    isSystemIcon: isSystemIcon,
    createShortcut: createShortcut, extOf: extOf, copyTo: copyTo, search: search,
    setOpener: setOpener, addType: addType, ensureFolder: ensureFolder,
    driveKind: driveKind, hasDisc: hasDisc, eject: eject, notReady: notReady,
    formatDrive: formatDrive,
    sortChildren: sortChildren, menuSort: menuSort, setOrder: setOrder, sortBy: sortBy, totalSize: totalSize, isHidden: isHidden, isSystem: isSystem, listable: listable,
    add: add, move: move, removeAt: removeAt, rename: rename, createIn: createIn,
    setClip: setClip, clipboard: clipboard, canPaste: canPaste, paste: paste,
    batch: batch, undo: undo, canUndo: canUndo, undoLabel: undoLabel,
    recycleAt: recycleAt, restore: restore, emptyRecycle: emptyRecycle, recycleCount: recycleCount,
    binHow: binHow, binConfig: function () { return BIN_NOW; }, setBin: setBin, binDefaults: binDefaults,
    binMaxMB: binMaxMB, binUsedKB: binUsedKB, capacityMB: capacityMB, fixedDrives: fixedDrives,
    capacity: function (k) { return CAPACITY[String(k).toUpperCase()] || 0; },
    set onBinDrop(fn) { onBinDrop = fn; },
    set onRecycle(fn) { onRecycle = fn; },
    updateRecycleIcons: updateRecycleIcons, RECYCLED: RECYCLED, CONTROL: CONTROL, locked: locked,
    fileTypes: fileTypes, knownType: knownType,
    same: same, within: within, canon: canon, drop: drop, saveTarget: saveTarget, quietly: quietly,
    addBusy: addBusy, busy: busy, refusalText: refusalText, sizeKB: sizeKB, FLOPPY_KB: FLOPPY_KB,
    inBin: function (p) { return within(p, RECYCLED) && !same(p, RECYCLED); },
    get lastError() { return lastError; },
    set onRefuse(fn) { onRefuse = fn; },
    DESKTOP: DESKTOP, STARTMENU: STARTMENU, QUICKLAUNCH: QUICKLAUNCH,
    syncApps: syncApps, keep: keep
  };
})();
