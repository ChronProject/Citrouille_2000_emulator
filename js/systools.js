/* Citrouille Tarte 2000 - what the System Tools share
   Disk Cleanup (js/diskcleanup.js), Disk Defragmenter (js/defrag.js) and Backup
   (js/backup.js) are three programs in Start > Programs > Accessories > System Tools. This
   file holds the small pieces they have in common: sizes written the way the shell writes
   them, a progress box, the machine's hard disk and what is on it, and the opener a drive's
   Properties sheet (Tools tab) calls for each program. */

var SYSTOOLS = (function () {

  var I = 'assets/icons/';

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }

  /* 1234567 as 1,234,567 */
  function group(n) { return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* A size as the shell's StrFormatByteSize writes it: bytes below a kilobyte, and above
     it the unit that leaves three figures, cut off and not rounded. */
  function bytes(n) {
    n = Math.max(0, Math.floor(n));
    if (n < 1024) return n + ' bytes';
    var units = ['KB', 'MB', 'GB'], v = n, i = -1;
    do { v /= 1024; i++; } while (v >= 1000 && i < 2);
    var s = v >= 100 ? String(Math.floor(v)) :
            v >= 10 ? (Math.floor(v * 10) / 10).toFixed(1) : (Math.floor(v * 100) / 100).toFixed(2);
    return s + ' ' + units[i];
  }

  /* a short stable number from a piece of text, for the pictures that are made from the
     files on the disk (FNV-1a) */
  function hash(s) {
    var h = 2166136261;
    s = String(s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function imul(a, b) {
    var ah = (a >>> 16) & 0xffff, al = a & 0xffff, bh = (b >>> 16) & 0xffff, bl = b & 0xffff;
    return ((al * bl) + (((ah * bl + al * bh) << 16) >>> 0)) | 0;
  }
  /* a repeatable run of numbers from 0 up to but not including 1 (mulberry32) */
  function prng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = imul(t ^ (t >>> 15), t | 1);
      t ^= t + imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* the machine's hard disks, the ones these programs can work on */
  function hardDisks() { return FS.fixedDrives(); }
  function driveName(key) { var d = FS.resolve(key); return d ? d.name : key; }
  function capacityBytes(key) { return FS.capacity(key); }
  function usedBytes(key) { var d = FS.resolve(key); return d ? Math.min(capacityBytes(key), FS.sizeKB(d) * 1024) : 0; }
  function freeBytes(key) { return Math.max(0, capacityBytes(key) - usedBytes(key)); }

  /* every file and folder under a node, with its path, in the order the disk lists them */
  function walk(node, path, fn) {
    fn(node, path);
    if (node.type === 'folder') node.children.forEach(function (c) { walk(c, path + '\\' + c.name, fn); });
  }

  /* A box with a line of text, a progress bar and a Cancel button, for the work that takes
     a while. set(fraction) fills the bar in whole blocks; text(s) changes the line over it;
     close() takes the box away without calling onCancel. */
  function progress(o) {
    var ui = SHELL._ui, bar, fill, line, whoEl = null, done = false, win;
    win = ui.box(o.id, o.title, o.icon || I + 'msg-info16.png', o.width || 380, o.height || 140, function (d, w) {
      line = ui.text(o.text || '');
      line.style.minHeight = '28px';
      d.appendChild(line);
      d.appendChild(el('div', 'sh-grow'));
      whoEl = o.who ? ui.text(o.who) : null;
      if (whoEl) d.appendChild(whoEl);
      bar = el('div', 'cp-progress', d);
      fill = el('div', null, bar);
      var cancel = ui.button('Cancel', function () { WM.close(w); });
      w.defButton = cancel;
      d.appendChild(ui.btnRow(cancel));
    }, { onClose: function () { if (!done) { done = true; if (o.onCancel) o.onCancel(); } } });
    return {
      win: win,
      set: function (f) {
        f = Math.max(0, Math.min(1, f));
        if (!bar) return;
        fill.style.width = (Math.floor(f * (bar.clientWidth - 6) / 10) * 10) + 'px';
        fill.dataset.f = String(f);
      },
      text: function (s) { if (line) line.textContent = s; },
      who: function (s) { if (whoEl) whoEl.textContent = s; },
      close: function () { done = true; if (win) WM.close(win); }
    };
  }

  /* the dialogs, so each program asks in the same voice */
  function info(title, msg, onPick, buttons, kind) {
    return APPS.dialog(title, msg, { kind: kind || 'info', buttons: buttons, onPick: onPick });
  }

  /* Save As for a report: a text file where the owner says */
  function saveText(title, name, body) {
    APPS.fileDialog({
      mode: 'save', path: 'C:\\My Documents', name: name, exts: ['txt'], kind: 'Text Documents', defExt: 'txt',
      onPick: function (existing, full) {
        var leaf = full.split('\\').pop(), dir = FS.parentPath(full), t = existing;
        if (!t) {
          t = FS.file(leaf, 'txt', 1, '');
          if (!FS.add(dir, t)) { APPS.dialog.error(title, 'Cannot write to ' + dir + '.'); return; }
        }
        t.body = body; t.size = Math.max(1, Math.ceil(body.length / 1024));
      }
    });
  }

  /* what a drive's Properties sheet (its Tools tab) opens: one program for one drive.
     The drive is the one asked for; a floppy or a compact disc has none of these three. */
  var openers = {};
  function openFor(program, key) {
    var f = openers[program];
    if (!f) return null;
    key = String(key || 'C:').toUpperCase();
    if (FS.driveKind(key) !== 'fixed') return null;
    return f(key);
  }
  function register(program, fn) { openers[program] = fn; }

  return {
    el: el, group: group, bytes: bytes, hash: hash, prng: prng, hardDisks: hardDisks, driveName: driveName,
    capacityBytes: capacityBytes, usedBytes: usedBytes, freeBytes: freeBytes, walk: walk, progress: progress,
    info: info, saveText: saveText, openFor: openFor, register: register
  };
})();
