/* Citrouille Tarte 2000 - Utility Manager (utilman.exe)

   Modelled on Windows 2000's Utility Manager, which lists the accessibility programs
   (Narrator, Magnifier and On-Screen Keyboard), says whether each one is running, starts
   and stops it, and can start it when the computer starts or when Utility Manager itself
   starts. Narrator starts when Utility Manager opens, as the real one's did. The Windows
   logo key and U open it.

   The three programs report to it: each one calls UTILMAN.register(id, { label, running,
   start, stop }) when its script loads and UTILMAN.changed() whenever it starts or stops.
   This file also holds the message box the three show when they start, with its "Do not
   show this message again" box. */

var UTILMAN = (function () {

  var I = 'assets/icons/';
  var KEY = 'c2k.utilman';

  /* ---------- the programs it manages ---------- */

  var progs = {}, order = [];
  function register(id, o) {
    o.id = id;
    progs[id] = o;
    if (order.indexOf(id) < 0) order.push(id);
  }
  function running(id) { return !!(progs[id] && progs[id].running()); }
  function start(id) {
    if (!progs[id] || running(id)) return false;
    var r = progs[id].start();
    changed();
    return r !== false;
  }
  function stop(id) {
    if (!progs[id] || !running(id)) return false;
    progs[id].stop();
    changed();
    return true;
  }
  /* the list in the order the real window had it */
  function list() {
    return ['narrator', 'magnify', 'osk'].filter(function (id) { return progs[id]; });
  }

  /* ---------- what is kept ---------- */

  /* per program: boot, started when the computer starts; manager, started when Utility
     Manager starts (Narrator's is on until it is cleared, which is how the real one makes
     Narrator speak as soon as Utility Manager opens) */
  function load() {
    var s = { auto: { narrator: { boot: false, manager: true }, magnify: { boot: false, manager: false }, osk: { boot: false, manager: false } } };
    try {
      var got = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (got && got.auto) Object.keys(s.auto).forEach(function (id) {
        if (got.auto[id]) { s.auto[id].boot = !!got.auto[id].boot; s.auto[id].manager = !!got.auto[id].manager; }
      });
    } catch (e) { }
    return s;
  }
  var set = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(set)); } catch (e) { } }

  /* ---------- the box a program shows when it starts ---------- */

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function ui() { return SHELL._ui; }

  /* An informing box with a picture, its text and "Do not show this message again". The
     choice is kept under o.key; once it is made the box is not shown again and done runs
     at once. o: id, title, icon (16px), symbol (32px), text, key, height, done. */
  function noticeOff(key) { try { return localStorage.getItem(key) === '0'; } catch (e) { return false; } }
  function notice(o) {
    if (noticeOff(o.key)) { if (o.done) o.done(); return null; }
    var u = ui(), finished = false;
    function finish() { if (finished) return; finished = true; if (o.done) o.done(); }
    return u.box(o.id, o.title, o.icon, 372, o.height || 150, function (d, w) {
      var top = el('div', null, d);
      top.style.cssText = 'display:flex;gap:12px;align-items:flex-start;flex:1 1 auto';
      var im = el('img', null, top); im.src = o.symbol; im.alt = '';
      im.style.cssText = 'flex:0 0 32px;width:32px;height:32px';
      var t = el('div', 'sh-text', top, o.text);
      t.style.cssText += ';flex:1 1 auto;padding-top:2px';
      var foot = el('div', 'sh-row', d);
      var lab = el('label', 'sh-row', foot), c = el('input', null, lab);
      c.type = 'checkbox';
      lab.appendChild(document.createTextNode('Do not show this message again'));
      lab.style.flex = '1 1 auto';
      var ok = u.button('OK', function () {
        try { localStorage.setItem(o.key, c.checked ? '0' : '1'); } catch (e) { }
        WM.close(w);
      });
      foot.appendChild(ok);
      w.defButton = ok;
      w.onEscape = function () { WM.close(w); };
      w.notice = { check: c, ok: ok };
    }, { onClose: finish });
  }

  /* ---------- the window ---------- */

  function open(o) {
    var quiet = o && o.quiet;
    var win = WM.find('utilman');
    if (win) { WM.restore(win); WM.focus(win); return win; }
    var u = ui();
    var sel = 0, listEl = null, startB, stopB, c1, c2;
    win = u.box('utilman', 'Utility Manager', I + 'access16.png', 396, 332, function (d, w) {
      var rows = function () {
        return list().map(function (id) { return { cols: [progs[id].label, running(id) ? 'Running' : 'Not running'], icon: progs[id].icon16 }; });
      };
      var table = CPANEL.table(['Name', 'Status'], [210, 150], rows(), { picked: 0, onPick: function (i) { sel = i; sync(); } });
      table.style.height = '96px';
      listEl = table.list;
      d.appendChild(table);

      var g = CPANEL.group('Options', d);
      g.style.cssText += ';display:flex;flex-direction:column;gap:6px;padding:8px';
      startB = u.button('Start', function () { var id = list()[sel]; if (id) start(id); });
      stopB = u.button('Stop', function () { var id = list()[sel]; if (id) stop(id); });
      var br = u.row(startB, stopB); g.appendChild(br);
      c1 = el('label', 'sh-row', g); var b1 = el('input', null, c1); b1.type = 'checkbox';
      c1.appendChild(document.createTextNode('Start automatically when Citrouille starts'));
      c2 = el('label', 'sh-row', g); var b2 = el('input', null, c2); b2.type = 'checkbox';
      c2.appendChild(document.createTextNode('Start automatically when Utility Manager starts'));
      b1.onchange = function () { var id = list()[sel]; if (id) { set.auto[id].boot = b1.checked; save(); } };
      b2.onchange = function () { var id = list()[sel]; if (id) { set.auto[id].manager = b2.checked; save(); } };
      c1.box = b1; c2.box = b2;

      var help = u.button('Help', function () { APPS.helpTopics('utilman'); });
      var close = u.button('Close', function () { WM.close(w); });
      var spacerEl = el('div', 'sh-grow');
      d.appendChild(spacerEl);
      d.appendChild(u.btnRow(help, close));
      w.defButton = close;
      w.onEscape = function () { WM.close(w); };

      /* the buttons and boxes follow the program picked, and the status follows the programs */
      function sync() {
        var id = list()[sel], on = id && running(id);
        startB.disabled = !id || on; stopB.disabled = !id || !on;
        b1.checked = !!(id && set.auto[id].boot); b2.checked = !!(id && set.auto[id].manager);
        listEl.redraw(rows(), true);
        listEl.pick(sel);
      }
      w.um = { sync: sync, table: table, start: startB, stop: stopB, boot: b1, manager: b2 };
      sync();
    }, { onClose: function () { win = null; } });
    win.accel = function (e) {
      if (e.key === 'F1' && !e.altKey && !e.ctrlKey) { APPS.helpTopics('utilman'); return true; }
      return false;
    };
    /* Narrator, and whatever else is set to, starts with Utility Manager */
    if (!quiet) list().forEach(function (id) { if (set.auto[id].manager && !running(id)) start(id); });
    return win;
  }

  /* a program started or stopped: the window, if open, shows it */
  function changed() {
    var w = WM.find('utilman');
    if (w && w.um) w.um.sync();
  }

  /* the programs set to start with the computer, once the desktop is up */
  function atBoot(opts) {
    if (opts && (opts.skipboot || opts.relogon)) return;
    list().forEach(function (id) { if (set.auto[id].boot && !running(id)) start(id); });
  }

  /* The Citrouille logo key and U, if the computer running this lets them through */
  document.addEventListener('keydown', function (e) {
    if (!e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || (e.key !== 'u' && e.key !== 'U')) return;
    if (!(e.isTrusted || e.c2kReal)) return;
    e.preventDefault(); e.stopPropagation();
    open();
  }, true);

  APPS.registry.utilman = {
    label: 'Utility Manager', icon: I + 'access32.png', icon16: I + 'access16.png',
    exe: 'utilman.exe', size: 56, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Accessibility',
    comment: 'Starts and stops the accessibility programs',
    run: function () { return open(); }
  };

  return {
    register: register, running: running, start: start, stop: stop, list: list, changed: changed,
    open: open, atBoot: atBoot, notice: notice, settings: function () { return set; }, save: save,
    prog: function (id) { return progs[id]; }
  };
})();
