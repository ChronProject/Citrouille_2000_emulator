/* Citrouille Tarte 2000 - Phone Dialer

   The small Phone Dialer of the Windows 98 and NT 4 period, not Windows 2000's own with its
   directories and conferences: a Number to dial box that remembers the numbers dialled, a
   Dial button, the twelve keys of a telephone and eight Speed dial buttons. Every key plays
   its own dual tone, the two frequencies a telephone sends (a row's and a column's), made
   here as a short wave file and played through the audio engine (SND.openSrc).

   Tools > Connect Using shows the lines the machine has, which are its modems. The machine
   has none (Phone and Modem Options finds no modem to install), so Dial ends as it does on
   any computer without one. Dialer.modems() reads the list from localStorage
   c2k.cpl.modems, a list of { name }, so a modem that is ever installed is used: Dial then
   shows the Dialing box with its Hang Up button, rings, and ends as a call that nobody
   answers, since nothing exists at the other end. Log Calls keeps every call in
   localStorage c2k.dialer.log and Show Log opens it in Notepad as C:\Citrouille\dialer.log.
   The speed dial entries, the numbers dialled and the choices are kept in c2k.dialer. */

var Dialer = (function () {

  var I = 'assets/icons/';
  var KEY = 'c2k.dialer', LOGKEY = 'c2k.dialer.log';
  var LOGFILE = 'C:\\Citrouille\\dialer.log';
  var NO_LINE = 'There are no phone lines available.';
  var ring = 4000;           /* how long a call rings before it ends unanswered */

  /* the dual tones: a key's row frequency and its column frequency, in hertz */
  var ROWS = [697, 770, 852, 941], COLS = [1209, 1336, 1477];
  var PAD = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
             ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', ''], ['#', '']];
  function tonesOf(k) {
    var i = '123456789*0#'.indexOf(k);
    return i < 0 ? null : [ROWS[Math.floor(i / 3)], COLS[i % 3]];
  }

  /* a tenth of a second of the two sines added, as a 16 bit wave file at 8000 samples a second */
  var waves = {};
  function waveOf(k) {
    if (waves[k]) return waves[k];
    var f = tonesOf(k), rate = 8000, n = 960;
    var b = new Uint8Array(44 + n * 2), d = new DataView(b.buffer);
    function str(o, t) { for (var i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i); }
    str(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
    d.setUint32(24, rate, true); d.setUint32(28, rate * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true);
    str(36, 'data'); d.setUint32(40, n * 2, true);
    for (var i = 0; i < n; i++) {
      var v = (Math.sin(2 * Math.PI * f[0] * i / rate) + Math.sin(2 * Math.PI * f[1] * i / rate)) * 0.35;
      d.setInt16(44 + i * 2, Math.round(v * 32767), true);
    }
    var bin = '';
    for (var j = 0; j < b.length; j++) bin += String.fromCharCode(b[j]);
    waves[k] = 'data:audio/wav;base64,' + btoa(bin);
    return waves[k];
  }
  function playTone(k) {
    if (!tonesOf(k) || !window.SND || !SND.openSrc) return;
    var a = SND.openSrc(waveOf(k));
    if (!a) return;
    a.onended = function () { SND.release(a); };
    try { var p = a.play(); if (p && p.catch) p.catch(function () { SND.release(a); }); } catch (e) { SND.release(a); }
  }

  /* ---------- what is kept ---------- */
  function load() {
    var s = { speed: [], recent: [], log: false };
    for (var i = 0; i < 8; i++) s.speed.push({ name: '', number: '' });
    try {
      var got = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (got && typeof got === 'object') {
        if (got.speed) for (var j = 0; j < 8; j++) if (got.speed[j]) s.speed[j] = { name: String(got.speed[j].name || ''), number: String(got.speed[j].number || '') };
        if (got.recent && got.recent.length) s.recent = got.recent.slice(0, 20).map(String);
        s.log = !!got.log;
      }
    } catch (e) { }
    return s;
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } }
  function readLog() { try { return localStorage.getItem(LOGKEY) || ''; } catch (e) { return ''; } }
  function addLog(line) { try { localStorage.setItem(LOGKEY, readLog() + line + '\r\n'); } catch (e) { } }

  /* the lines the machine has: the modems Phone and Modem Options lists */
  function modems() {
    try {
      var m = JSON.parse(localStorage.getItem('c2k.cpl.modems') || '[]');
      return m && m.length ? m : [];
    } catch (e) { return []; }
  }

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function ui() { return SHELL._ui; }

  function stamp() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }

  /* ================= the window ================= */

  function open() {
    var dl = null;
    var win = WM.open({
      id: 'dialer', app: 'dialer', title: 'Phone Dialer', icon: I + 'dialer16.png',
      width: 348, height: 296, resizable: false,
      menu: [
        { label: '&Connect', items: function () { return dl ? connectMenu(dl) : []; } },
        { label: '&Edit', items: function () { return dl ? editMenu(dl) : []; } },
        { label: '&Tools', items: function () { return dl ? toolsMenu(dl) : []; } },
        { label: '&Help', items: function () { return helpMenu(dl); } }
      ],
      onClose: function () { if (dl) dl.stop(); },
      build: function (body, w) { dl = build(body, w); w.dl = dl; }
    });
    win.accel = function (e) {
      if (!dl || e.ctrlKey || e.altKey) return false;
      if (e.key === 'F1') { APPS.helpTopics('dialer'); return true; }
      return false;
    };
    return win;
  }

  function connectMenu(dl) {
    return [
      { label: '&Dial', key: 'Enter', disabled: !dl.number(), action: function () { dl.dial(); } },
      { label: '&Hang Up', disabled: !dl.calling(), action: function () { dl.hangUp(); } },
      '-',
      { label: 'E&xit', action: function () { WM.close(dl.win); } }
    ];
  }
  function editMenu(dl) {
    return [
      { label: '&Speed Dial...', action: function () { dl.speedDialog(); } },
      '-',
      { label: 'Cu&t', key: 'Ctrl+X', action: function () { dl.edit('cut'); } },
      { label: '&Copy', key: 'Ctrl+C', action: function () { dl.edit('copy'); } },
      { label: '&Paste', key: 'Ctrl+V', action: function () { dl.edit('paste'); } },
      { label: '&Delete', key: 'Del', action: function () { dl.edit('delete'); } }
    ];
  }
  function toolsMenu(dl) {
    return [
      { label: '&Connect Using...', action: function () { dl.connectUsing(); } },
      { label: '&Dialing Properties...', action: function () { APPS.run('cpl-phone'); } },
      '-',
      { label: 'Show &Log...', action: function () { dl.showLog(); } },
      { label: '&Log Calls', checked: dl.logging(), action: function () { dl.setLogging(!dl.logging()); } }
    ];
  }
  function helpMenu(dl) {
    return [
      { label: '&Help Topics', key: 'F1', action: function () { APPS.helpTopics('dialer'); } },
      '-',
      { label: '&About Phone Dialer', action: function () {
        APPS.dialog.quiet('About Phone Dialer', 'Citrouille Phone Dialer\nCitrouille Tarte 2000',
                          { icon: I + 'dialer16.png', symbol: I + 'dialer32.png' });
      } }
    ];
  }

  function build(body, win) {
    injectCss();
    var u = ui();
    var st = load();
    var calling = null;            /* the Dialing box and its timer while a call is on */

    var root = el('div', 'dl-wrap', body);
    var lab = u.text('Number to dial:'); lab.classList.add('dl-lab'); root.appendChild(lab);
    var combo = u.editCombo(st.recent.map(function (n) { return { value: n, label: n }; }), '', function () { fit(); }, { max: 40 });
    combo.classList.add('dl-num'); root.appendChild(combo);
    var field = combo.field;
    var dialBtn = u.button('Dial', function () { dial(); });
    dialBtn.classList.add('dl-dial'); root.appendChild(dialBtn);
    dialBtn.disabled = true;
    win.defButton = dialBtn;
    function fit() { dialBtn.disabled = !field.value; }
    field.addEventListener('input', fit);
    field.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); dial(); return; }
      if (e.key.length === 1 && tonesOf(e.key) && !e.ctrlKey && !e.altKey) playTone(e.key);
    });

    /* the Speed dial buttons */
    var sg = el('fieldset', 'sh-group dl-speed', root);
    el('legend', null, sg, 'Speed dial');
    var sbtn = [];
    for (var i = 0; i < 8; i++) (function (i) {
      var b = u.button('', function () { speedPress(i); });
      b.classList.add('dl-sp');
      sg.appendChild(b); sbtn.push(b);
    })(i);
    function paintSpeed() {
      sbtn.forEach(function (b, i) { b.querySelector('span').textContent = st.speed[i].name || ''; b.title = ''; });
    }
    paintSpeed();

    /* the pad */
    var pad = el('div', 'dl-pad', root);
    PAD.forEach(function (k) {
      var b = u.button(k[0] + (k[1] ? '\n' + k[1] : ''), function () { press(k[0]); });
      b.classList.add('dl-key');
      b.onmousedown = function () { playTone(k[0]); };
      pad.appendChild(b);
    });

    function press(k) {
      field.focus();
      var a = field.selectionStart, z = field.selectionEnd;
      var v = field.value;
      field.value = v.slice(0, a) + k + v.slice(z);
      field.setSelectionRange(a + 1, a + 1);
      fit();
    }
    function speedPress(i) {
      var e = st.speed[i];
      if (!e.number) { programDialog(i); return; }
      field.value = e.number; fit();
      dial();
    }

    /* ----- dialling ----- */
    function remember(n) {
      st.recent = [n].concat(st.recent.filter(function (x) { return x !== n; })).slice(0, 20);
      save(st);
      combo.setOptions(st.recent.map(function (x) { return { value: x, label: x }; }), n);
    }
    function nameFor(n) {
      for (var i = 0; i < 8; i++) if (st.speed[i].number === n && st.speed[i].name) return st.speed[i].name;
      return '';
    }
    function logCall(n, how) {
      if (!st.log) return;
      addLog(stamp() + '  ' + n + (nameFor(n) ? ' (' + nameFor(n) + ')' : '') + '  ' + how);
    }
    function dial() {
      var n = field.value.replace(/^\s+|\s+$/g, '');
      if (!n || calling) return;
      if (!modems().length) {
        APPS.dialog.error('Phone Dialer', NO_LINE + '\nTo install a modem, open Phone and Modem Options in Control Panel.',
                          { icon: I + 'dialer16.png', width: 380 });
        logCall(n, 'No phone line');
        return;
      }
      remember(n);
      var line = modems()[0].name;
      var timer = null, box = null, done = false;
      function end(how, message) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        calling = null;
        if (box && WM.list.indexOf(box) >= 0) WM.close(box);
        logCall(n, how);
        if (message) APPS.dialog.warning('Phone Dialer', message, { icon: I + 'dialer16.png', width: 360 });
      }
      box = u.box('dl-dialing', 'Dialing', I + 'dialer16.png', 300, 130, function (d, w) {
        d.appendChild(u.text('Dialing ' + n + '...'));
        d.appendChild(u.text('Using ' + line + '.'));
        var hang = u.button('Hang Up', function () { end('Hung up', ''); });
        w.defButton = hang;
        w.onEscape = function () { end('Hung up', ''); };
        d.appendChild(u.btnRow(hang));
      }, { onClose: function () { end('Hung up', ''); } });
      timer = setTimeout(function () { end('Not answered', 'The call was not answered.'); }, ring);
      calling = { hang: function () { end('Hung up', ''); } };
    }

    /* ----- dialogs ----- */
    function programDialog(i) {
      var nm, no;
      u.box('dl-program', 'Program Speed Dial', I + 'dialer16.png', 290, 168, function (d, w) {
        d.appendChild(u.text('Enter a name and a number for speed dial button ' + (i + 1) + ':'));
        nm = u.field(st.speed[i].name); no = u.field(st.speed[i].number);
        nm.style.width = '170px'; no.style.width = '170px';
        var a = u.text('Name:'), b = u.text('Number:'); a.style.width = '56px'; b.style.width = '56px';
        d.appendChild(u.row(a, nm)); d.appendChild(u.row(b, no));
        function keep() { st.speed[i] = { name: nm.value, number: no.value }; save(st); paintSpeed(); }
        var s1 = u.button('Save', function () { keep(); WM.close(w); });
        var s2 = u.button('Save and Dial', function () {
          keep(); WM.close(w);
          if (no.value) { field.value = no.value; fit(); dial(); }
        });
        s2.style.minWidth = '90px';
        w.defButton = s2;
        d.appendChild(u.btnRow(s1, s2, u.button('Cancel', function () { WM.close(w); })));
        setTimeout(function () { nm.focus(); }, 20);
      });
    }
    function speedDialog() {
      var rows = [];
      u.box('dl-speed', 'Speed Dial', I + 'dialer16.png', 330, 316, function (d, w) {
        var head = el('div', 'dl-sdhead', d);
        el('span', null, head, 'Button'); el('span', null, head, 'Name'); el('span', null, head, 'Number to dial');
        for (var i = 0; i < 8; i++) {
          var r = el('div', 'dl-sdrow', d);
          el('span', 'dl-sdn', r, String(i + 1));
          var a = u.field(st.speed[i].name), b = u.field(st.speed[i].number);
          a.style.width = '110px'; b.style.width = '140px';
          r.appendChild(a); r.appendChild(b);
          rows.push([a, b]);
        }
        var ok = u.button('Save', function () {
          rows.forEach(function (r, i) { st.speed[i] = { name: r[0].value, number: r[1].value }; });
          save(st); paintSpeed(); WM.close(w);
        });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function connectUsing() {
      var m = modems();
      u.box('dl-using', 'Connect Using', I + 'dialer16.png', 330, 170, function (d, w) {
        d.appendChild(u.text('Line used for calling:'));
        var opts = m.length ? m.map(function (x) { return { value: x.name, label: x.name }; }) : [{ value: '', label: '' }];
        var c = u.combo(opts, opts[0].value);
        c.style.width = '290px';
        d.appendChild(c);
        if (!m.length) d.appendChild(u.text(NO_LINE));
        var ok = u.button('OK', function () { WM.close(w); });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function showLog() {
      var text = readLog();
      var dir = 'C:\\Citrouille', node = FS.resolve(LOGFILE);
      if (!node) {
        node = FS.file('dialer.log', 'log', 1, text);
        FS.add(dir, node);
      }
      node.body = text; node.size = Math.max(1, Math.ceil(text.length / 1024));
      EXPLORERS.refreshAll();
      APPS.openNode(node, LOGFILE);
    }

    function edit(what) {
      field.focus();
      var a = field.selectionStart, z = field.selectionEnd, v = field.value;
      if (what === 'copy' || what === 'cut') {
        if (z > a) APPS.setClip(v.slice(a, z));
        if (what === 'cut' && z > a) { field.value = v.slice(0, a) + v.slice(z); field.setSelectionRange(a, a); }
      } else if (what === 'paste') {
        var c = APPS.getClip().replace(/[\r\n]/g, '');
        field.value = v.slice(0, a) + c + v.slice(z); field.setSelectionRange(a + c.length, a + c.length);
      } else if (what === 'delete') {
        field.value = z > a ? v.slice(0, a) + v.slice(z) : v.slice(0, a) + v.slice(a + 1);
        field.setSelectionRange(a, a);
      }
      fit();
    }

    setTimeout(function () { field.focus(); }, 20);

    return {
      win: win,
      number: function () { return field.value; },
      calling: function () { return !!calling; },
      hangUp: function () { if (calling) calling.hang(); },
      stop: function () { if (calling) calling.hang(); },
      dial: dial, speedDialog: speedDialog, connectUsing: connectUsing, showLog: showLog, edit: edit,
      logging: function () { return st.log; },
      setLogging: function (on) { st.log = !!on; save(st); },
      type: function (s) { field.value = s; fit(); },
      press: press, program: programDialog,
      state: function () { return st; },
      speedButton: function (i) { speedPress(i); }
    };
  }

  function injectCss() {
    if (document.getElementById('dl-css')) return;
    var s = document.createElement('style');
    s.id = 'dl-css';
    s.textContent =
      '.dl-wrap{position:absolute;inset:0;background:var(--face)}' +
      '.dl-wrap > *{position:absolute}' +
      '.dl-lab{left:10px;top:10px}' +
      '.dl-num{left:10px;top:28px;width:236px}' +
      '.dl-dial{left:256px;top:27px;width:75px;min-width:0}' +
      '.dl-speed{left:10px;top:62px;width:142px;height:180px;box-sizing:border-box;flex-direction:row;flex-wrap:wrap;gap:4px;' +
        'align-content:flex-start;padding:2px 6px 6px}' +
      '.dl-speed legend{width:100%}' +
      'button.w2k.dl-sp{position:static;width:62px;min-width:0;height:36px;overflow:hidden}' +
      '.dl-pad{left:164px;top:62px;width:168px;display:flex;flex-wrap:wrap;gap:4px}' +
      'button.w2k.dl-key{position:static;width:52px;min-width:0;height:42px}' +
      'button.w2k.dl-key > span{white-space:pre;text-align:center}' +
      '.dl-sdhead,.dl-sdrow{display:flex;gap:6px;align-items:center}' +
      '.dl-sdhead span{line-height:14px}.dl-sdhead span:nth-child(1){width:34px}.dl-sdhead span:nth-child(2){width:110px}' +
      '.dl-sdn{width:34px;line-height:14px;text-align:right;padding-right:6px;box-sizing:border-box}';
    document.head.appendChild(s);
  }

  /* ---------- the program ---------- */
  APPS.registry.dialer = {
    label: 'Phone Dialer', icon: I + 'dialer32.png', icon16: I + 'dialer16.png',
    exe: 'dialer.exe', size: 68, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Communications',
    comment: 'Dials phone numbers for you and keeps a log of the calls',
    run: function () { return open(); }
  };

  return { open: open, tonesOf: tonesOf, waveOf: waveOf, modems: modems, setRing: function (ms) { ring = ms; } };
})();
