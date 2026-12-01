/* Citrouille Tarte 2000 - HyperTerminal

   Modelled on Windows 2000's hypertrm.exe: a terminal window with a toolbar and a status
   bar, the Connection Description and Connect To dialogs that make a connection, the
   Connect dialog that dials it, a connection's Properties (Connect To and Settings tabs,
   with ASCII Setup and Terminal Setup), and File, Edit, View, Call, Transfer and Help menus.
   The screen is 80 columns by 24 rows of js/vtterm.js's terminal, white on black, with a
   backscroll buffer.

   Nothing exists at the other end of a line here. A connection made Direct to Com1 or Com2
   is open as soon as it is called, with its time running in the status bar, and what is
   typed goes out of the port, where nothing answers: it shows on the screen only when
   ASCII Setup's "Echo typed characters locally" is on, as on a real serial line. A
   connection by modem needs a modem, and the machine has none (Phone and Modem Options
   finds none to install); modems() reads them from localStorage c2k.cpl.modems, a list of
   { name }, as js/dialer.js does. Such a line takes the modem commands at the keyboard when
   it is not connected (AT answers OK) and dialling it ends in NO CARRIER.

   A saved connection is a .ht file, a text file of Key=Value lines under "HyperTerminal data
   file", in Programs\Accessories\Communications\HyperTerminal of the Start menu, which is where
   the real program keeps them. The Send File and Receive File dialogs and Capture Text work
   to the point of the transfer, which never gets an answer. */

var HyperTerminal = (function () {

  var I = 'assets/icons/', GL = 'assets/ui/glyphs/';
  var FOLDER = 'C:\\Citrouille\\Start Menu\\Programs\\Accessories\\Communications\\HyperTerminal';
  var ICONS = ['hypertrm32.png', 'dialer32.png', 'telephony32.png', 'wab32.png'];
  var COLOURS = ['#000000', '#800000', '#008000', '#808000', '#000080', '#800080', '#008080', '#C0C0C0'];
  var BRIGHT = ['#808080', '#FF0000', '#00FF00', '#FFFF00', '#0000FF', '#FF00FF', '#00FFFF', '#FFFFFF'];
  var EMULATIONS = ['Auto detect', 'ANSI', 'ANSIW', 'Minitel', 'TTY', 'Viewdata', 'VT100', 'VT100J', 'VT52', 'VT220', 'VT320', 'VT340+'];
  var PROTOCOLS = ['Xmodem', '1K Xmodem', 'Ymodem', 'Ymodem-G', 'Zmodem', 'Zmodem with Crash Recovery', 'Kermit'];
  var COLS = 80, ROWS = 24;
  var counter = 0;
  var dialMs = 3500;         /* how long a modem line rings before NO CARRIER */

  /* ---------- a connection, and the file it is saved in ---------- */
  function phoneDefaults() {
    var p = {};
    try { p = JSON.parse(localStorage.getItem('c2k.cpl.phone') || '{}') || {}; } catch (e) { }
    return p;
  }
  function modems() {
    try { var m = JSON.parse(localStorage.getItem('c2k.cpl.modems') || '[]'); return m && m.length ? m : []; }
    catch (e) { return []; }
  }
  function devices() {
    var out = modems().map(function (m) { return { id: 'modem:' + m.name, label: m.name, modem: true }; });
    out.push({ id: 'com1', label: 'Direct to Com1' }, { id: 'com2', label: 'Direct to Com2' });
    return out;
  }
  function newConn(name) {
    var p = phoneDefaults();
    return {
      name: name || '', icon: 0, country: p.country || 'Kanland', area: p.area || '', phone: '',
      device: devices()[0].id, useCodes: true, redial: false,
      bps: 2400, bits: 8, parity: 'None', stop: '1', flow: 'Hardware',
      keys: 'terminal', backspace: 'ctrlh', emulation: 'Auto detect', telnetId: 'ANSI', backscroll: 500, sound: true,
      sendLF: false, echo: false, lineDelay: 0, charDelay: 0, appendLF: false, force7: false, wrap: true,
      cursor: 'block', blink: true, font: 'Citrouille Mono', pt: 9
    };
  }
  var FIELDS = ['name', 'icon', 'country', 'area', 'phone', 'device', 'useCodes', 'redial', 'bps', 'bits', 'parity', 'stop', 'flow',
                'keys', 'backspace', 'emulation', 'telnetId', 'backscroll', 'sound', 'sendLF', 'echo', 'lineDelay', 'charDelay',
                'appendLF', 'force7', 'wrap', 'cursor', 'blink', 'font', 'pt'];
  function write(c) {
    var out = ['HyperTerminal data file'];
    FIELDS.forEach(function (k) {
      var v = c[k];
      out.push(k + '=' + (v === true ? '1' : v === false ? '0' : String(v)));
    });
    return out.join('\r\n') + '\r\n';
  }
  function read(text) {
    var c = newConn(''), lines = String(text || '').split(/\r?\n/);
    if (lines[0] !== 'HyperTerminal data file') return null;
    lines.slice(1).forEach(function (l) {
      var i = l.indexOf('=');
      if (i < 0) return;
      var k = l.slice(0, i), v = l.slice(i + 1);
      if (FIELDS.indexOf(k) < 0) return;
      var was = c[k];
      c[k] = typeof was === 'boolean' ? v === '1' : typeof was === 'number' ? (parseFloat(v) || 0) : v;
    });
    return c;
  }
  function copy(c) { var o = {}; Object.keys(c).forEach(function (k) { o[k] = c[k]; }); return o; }

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function ui() { return SHELL._ui; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function two(n) { return (n < 10 ? '0' : '') + n; }

  /* a check box and an option button, as the shell's dialogs draw them */
  function check(host, label, on, fn) {
    var l = el('label', 'sh-row', host), c = el('input', null, l);
    c.type = 'checkbox'; c.checked = !!on;
    c.onchange = function () { fn(c.checked); };
    l.appendChild(document.createTextNode(label));
    return c;
  }
  var radios = 0;
  function radioSet(host, options, value, fn) {
    var name = 'htr' + (++radios);
    options.forEach(function (o) {
      var l = el('label', 'sh-row', host), r = el('input', null, l);
      r.type = 'radio'; r.name = name; r.checked = o[0] === value;
      r.onchange = function () { if (r.checked) fn(o[0]); };
      l.appendChild(document.createTextNode(o[1]));
    });
  }
  function group(host, title) {
    var g = el('fieldset', 'sh-group', host);
    el('legend', null, g, title);
    return g;
  }
  function labelled(host, label, control, wide) {
    var t = ui().text(label); t.style.width = (wide || 96) + 'px'; t.style.flex = '0 0 auto';
    var r = ui().row(t, control);
    host.appendChild(r);
    return r;
  }
  function opts(list) { return list.map(function (x) { return { value: String(x), label: String(x) }; }); }

  /* ================= the window ================= */

  function run(node, path) {
    var h = open();
    if (node && node.body) h.loadNode(node, path);
    else setTimeout(function () { h.describe(); }, 30);
    return h.win;
  }

  function open() {
    counter++;
    var id = 'hypertrm:' + counter;
    var inst = null;
    var win = WM.open({
      id: id, app: 'hypertrm', title: 'Untitled - HyperTerminal', icon: I + 'hypertrm16.png',
      width: 640, height: 440, minWidth: 420, minHeight: 240,
      menu: [
        { label: '&File', items: function () { return inst ? fileMenu(inst) : []; } },
        { label: '&Edit', items: function () { return inst ? editMenu(inst) : []; } },
        { label: '&View', items: function () { return inst ? viewMenu(inst) : []; } },
        { label: '&Call', items: function () { return inst ? callMenu(inst) : []; } },
        { label: '&Transfer', items: function () { return inst ? transferMenu(inst) : []; } },
        { label: '&Help', items: function () { return helpMenu(); } }
      ],
      onClose: function (w) { return inst ? inst.closing(w) : undefined; },
      build: function (body, w) { inst = build(body, w, id); w.ht = inst; }
    });
    win.accel = function (e) {
      if (!inst) return false;
      if (e.key === 'F1' && !e.ctrlKey && !e.altKey) { APPS.helpTopics('hypertrm'); return true; }
      return false;
    };
    return inst;
  }

  function fileMenu(h) {
    return [
      { label: '&New Connection', action: function () { h.newConnection(); } },
      { label: '&Open...', action: function () { h.openFile(); } },
      { label: '&Save', action: function () { h.save(); } },
      { label: 'Save &As...', action: function () { h.saveAs(); } },
      '-',
      { label: 'Page Set&up...', action: function () { APPS.noPrinter('HyperTerminal'); } },
      { label: '&Print...', action: function () { APPS.noPrinter('HyperTerminal'); } },
      '-',
      { label: 'Prop&erties', action: function () { h.properties(); } },
      '-',
      { label: 'E&xit', action: function () { WM.close(h.win); } }
    ];
  }
  function editMenu(h) {
    return [
      { label: '&Copy', key: 'Ctrl+C', disabled: !h.selection(), action: function () { h.copy(); } },
      { label: 'Paste to &Host', key: 'Ctrl+V', disabled: !h.connected() || !APPS.getClip(), action: function () { h.paste(); } },
      '-',
      { label: 'Select &All', action: function () { h.selectAll(); } }
    ];
  }
  function viewMenu(h) {
    return [
      { label: '&Toolbar', checked: h.bar('tool'), action: function () { h.setBar('tool', !h.bar('tool')); } },
      { label: '&Status Bar', checked: h.bar('status'), action: function () { h.setBar('status', !h.bar('status')); } },
      '-',
      { label: '&Font...', ctx: 'ht', action: function () { h.fontDialog(); } }
    ];
  }
  function callMenu(h) {
    return [
      { label: '&Call', disabled: h.connected() || h.busy(), action: function () { h.call(); } },
      { label: '&Disconnect', disabled: !h.connected(), action: function () { h.disconnect(); } },
      '-',
      { label: '&Wait for a Call', disabled: h.connected() || h.busy() || h.waiting(), action: function () { h.wait(true); } },
      { label: '&Stop Waiting', disabled: !h.waiting(), action: function () { h.wait(false); } }
    ];
  }
  function transferMenu(h) {
    return [
      { label: '&Send File...', disabled: !h.connected(), action: function () { h.sendFile(); } },
      { label: '&Receive File...', disabled: !h.connected(), action: function () { h.receiveFile(); } },
      { label: 'Capture &Text', items: [
        { label: '&Start...', disabled: !!h.capturing(), action: function () { h.captureDialog(); } },
        { label: 'S&top', disabled: !h.capturing(), action: function () { h.captureStop(); } },
        { label: '&Pause', disabled: !h.capturing() || h.capturePaused(), action: function () { h.capturePause(true); } },
        { label: '&Resume', disabled: !h.capturing() || !h.capturePaused(), action: function () { h.capturePause(false); } }
      ] },
      { label: 'Send Te&xt File...', disabled: !h.connected(), action: function () { h.sendTextFile(); } },
      { label: 'Capture to &Printer', action: function () { APPS.noPrinter('HyperTerminal'); } }
    ];
  }
  function helpMenu() {
    return [
      { label: '&Help Topics', key: 'F1', action: function () { APPS.helpTopics('hypertrm'); } },
      '-',
      { label: '&About HyperTerminal', action: function () {
        APPS.dialog.quiet('About HyperTerminal', 'Citrouille HyperTerminal\nCitrouille Tarte 2000',
                          { icon: I + 'hypertrm16.png', symbol: I + 'hypertrm32.png' });
      } }
    ];
  }

  function build(body, win, id) {
    injectCss();
    var u = ui();
    var conn = newConn('');
    var saved = null;              /* { node, path } of the .ht file this connection is in */
    var dirty = false;
    var connected = false, dialing = false, waitingCall = false, since = 0, tick = null;
    var term = new VT.Term({ cols: COLS, rows: ROWS, backscroll: conn.backscroll, onBell: function () { SND.play('beep'); } });
    var cap = null;                /* { node, path, paused } */
    var stick = true, modemLine = '';
    var cw = 7, lh = 14;
    var bars = { tool: true, status: true };

    var root = el('div', 'ht-wrap', body);

    /* the toolbar: New, Open, Call, Disconnect, Send, Receive, Properties */
    var tb = el('div', 'ht-bar', root);
    function tbtn(icon, tip, fn) {
      var b = el('button', 'ht-btn', tb);
      b.style.backgroundImage = 'url(' + icon + ')';
      b.setAttribute('data-tip', tip);
      b.onmousedown = function (e) { e.preventDefault(); };
      b.onclick = function () { if (!b.disabled) fn(); };
      return b;
    }
    function tsep() { el('span', 'ht-sep', tb); }
    tbtn(I + 'file16.png', 'New', function () { newConnection(); });
    tbtn(I + 'folder-open16.png', 'Open', function () { openFile(); });
    tsep();
    var bCall = tbtn(I + 'dialer16.png', 'Call', function () { call(); });
    var bHang = tbtn(GL + 'ht-hang.png', 'Disconnect', function () { disconnect(); });
    tsep();
    var bSend = tbtn(GL + 'ht-send.png', 'Send', function () { sendFile(); });
    var bRecv = tbtn(GL + 'ht-receive.png', 'Receive', function () { receiveFile(); });
    tsep();
    tbtn(GL + 'ht-props.png', 'Properties', function () { properties(); });

    /* the screen */
    var screen = el('div', 'ht-screen', root);
    screen.tabIndex = 0;
    screen._keys = ['Tab', 'Enter', 'Escape', 'Backspace'];
    var page = el('div', 'ht-page', screen);
    page.style.width = (COLS * cw) + 'px';

    /* the status bar */
    var status = el('div', 'statusbar ht-status', root);
    var sp = [];
    [['grow', 0], ['', 92], ['', 92], ['', 0], ['', 0], ['', 0], ['', 0], ['', 0]].forEach(function (d) {
      var s = el('span', d[0], status);
      if (d[1]) s.style.minWidth = d[1] + 'px';
      sp.push(s);
    });
    sp[3].textContent = 'SCROLL'; sp[4].textContent = 'CAPS'; sp[5].textContent = 'NUM';
    sp[6].textContent = 'Capture'; sp[7].textContent = 'Print echo';
    [3, 4, 5, 6, 7].forEach(function (i) { sp[i].classList.add('ht-off'); });

    /* ----- drawing the screen ----- */
    function colour(at, which) {
      var n = which === 'fg' ? at & 15 : (at >> 4) & 15, bold = which === 'fg' && (at & 0x100);
      if (!n) return null;
      return (bold ? BRIGHT : COLOURS)[n - 1];
    }
    function piece(text, at, isCur) {
      var html = esc(text);
      var fg = colour(at, 'fg'), bg = colour(at, 'bg');
      if (at & 0x400) { var t = fg || '#FFFFFF'; fg = bg || '#000000'; bg = t; }
      var st = (fg ? 'color:' + fg + ';' : '') + (bg ? 'background:' + bg + ';' : '') + (at & 0x200 ? 'text-decoration:underline;' : '');
      if (isCur) html = '<span class="ht-cur ht-' + conn.cursor + (conn.blink ? ' ht-blink' : '') + '">' + html + '</span>';
      return st ? '<span style="' + st + '">' + html + '</span>' : html;
    }
    function rowHtml(r, cur) {
      var out = '', i = 0, n = r.t.length;
      while (i < n) {
        var at = r.a[i], j = i + 1;
        if (i !== cur) while (j < n && r.a[j] === at && j !== cur) j++;
        out += piece(r.t.slice(i, j).join(''), at, i === cur);
        i = j;
      }
      return out;
    }
    var pending = false;
    function draw() {
      pending = false;
      var lines = term.lines(), last = lines.length - ROWS;
      var s = '';
      for (var k = 0; k < lines.length; k++) {
        s += '<div class="ht-row">' + rowHtml(lines[k], k === last + term.y && term.cursorOn ? term.x : -1) + '</div>';
      }
      page.innerHTML = s;
      if (stick) screen.scrollTop = screen.scrollHeight;
    }
    function redraw() { if (!pending) { pending = true; setTimeout(draw, 0); } }
    screen.addEventListener('scroll', function () { stick = screen.scrollTop + screen.clientHeight >= screen.scrollHeight - 2; });

    function fontFamily() {
      var f = ACCESSORIES.fonts, face = f.list.filter(function (x) { return x.name === conn.font; })[0] || f.list[1];
      return { family: f.familiesAt(face, conn.pt), px: f.ptToPx(conn.pt), face: face };
    }
    function applyFont() {
      var f = fontFamily();
      page.style.fontFamily = f.family; page.style.fontSize = f.px + 'px';
      lh = f.px <= 12 ? 14 : f.px + 2 + (f.px % 2);
      page.style.lineHeight = lh + 'px';
      ACCESSORIES.fonts.aliasIfScalable(page, f.family);
      /* a character's width is measured from the font itself once it is drawn */
      var m = el('span', null, page, '0000000000'); m.style.position = 'absolute'; m.style.visibility = 'hidden'; m.style.whiteSpace = 'pre';
      cw = Math.max(5, Math.round(m.offsetWidth / 10));
      page.removeChild(m);
      page.style.width = (COLS * cw) + 'px';
      page.style.setProperty('--ht-lh', lh + 'px');
      redraw();
    }

    /* ----- what is received and what is sent ----- */
    function receive(s) {
      term.opt.tty = conn.emulation === 'TTY';
      term.opt.wrap = conn.wrap; term.opt.appendLF = conn.appendLF; term.opt.force7 = conn.force7;
      term.write(s);
      if (cap && !cap.paused) {
        cap.node.body += s.replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '');
        cap.node.size = Math.max(1, Math.ceil(cap.node.body.length / 1024));
      }
      redraw();
    }
    function send(s) {
      if (!s) return;
      if (conn.device.indexOf('modem:') === 0 && !connected) { modemTyped(s); return; }
      if (!connected) return;
      /* the bytes go out of the port; nothing answers. Typed text shows only when it is echoed here */
      if (conn.echo) receive(s);
    }
    function modemTyped(s) {
      for (var i = 0; i < s.length; i++) {
        var c = s.charAt(i);
        if (c === '\r') {
          receive('\r\n');
          var cmd = modemLine.replace(/^\s+|\s+$/g, '').toUpperCase(); modemLine = '';
          if (!cmd) continue;
          if (/^AT/.test(cmd)) {
            var d = /D[TP]?\s*([0-9*#,;W]+)/.exec(cmd);
            if (d) { dialModem(d[1]); } else receive('OK\r\n');
          } else receive('ERROR\r\n');
        } else if (c === '\b' || c === '\x7f') { if (modemLine) { modemLine = modemLine.slice(0, -1); receive('\b \b'); } }
        else { modemLine += c; receive(c); }
      }
    }
    function dialModem(n) {
      dialing = true; showState();
      setTimeout(function () {
        if (!dialing) return;
        dialing = false;
        receive('NO CARRIER\r\n');
        showState();
      }, dialMs);
    }
    function typed(e) {
      var k = e.key, s = null, ansi = conn.emulation !== 'TTY';
      if (k === 'Enter') s = '\r' + (conn.sendLF ? '\n' : '');
      else if (k === 'Backspace') s = conn.backspace === 'del' ? '\x7f' : conn.backspace === 'ctrlhsp' ? '\b \b' : '\b';
      else if (k === 'Tab') s = '\t';
      else if (k === 'Escape') s = '\x1b';
      else if (conn.keys === 'terminal' && ansi && { ArrowUp: 'A', ArrowDown: 'B', ArrowRight: 'C', ArrowLeft: 'D', Home: 'H', End: 'F' }[k])
        s = '\x1b[' + { ArrowUp: 'A', ArrowDown: 'B', ArrowRight: 'C', ArrowLeft: 'D', Home: 'H', End: 'F' }[k];
      else if (e.ctrlKey && !e.altKey && conn.keys === 'terminal' && /^[a-z]$/i.test(k)) s = String.fromCharCode(k.toUpperCase().charCodeAt(0) - 64);
      else if (k.length === 1 && !e.ctrlKey && !e.altKey) s = k;
      return s;
    }
    screen.addEventListener('keydown', function (e) {
      lockKeys(e);
      if (e.key === 'F1' || e.key === 'F10' || e.altKey) return;
      if (conn.keys === 'windows' && e.ctrlKey) return;
      var s = typed(e);
      if (s === null) return;
      e.preventDefault(); e.stopPropagation();
      /* a delay between characters or lines is accepted and kept; the bytes still go at once */
      send(s);
    });
    screen.addEventListener('keyup', lockKeys);
    function lockKeys(e) {
      if (!e.getModifierState) return;
      sp[4].classList.toggle('ht-off', !e.getModifierState('CapsLock'));
      sp[5].classList.toggle('ht-off', !e.getModifierState('NumLock'));
      sp[3].classList.toggle('ht-off', !e.getModifierState('ScrollLock'));
    }
    screen.addEventListener('mousedown', function () { setTimeout(function () { screen.focus(); }, 0); });
    document.addEventListener('mouseup', function () { /* the selection decides Copy's state at the menu */ });

    /* ----- the state ----- */
    function clock() {
      var t = Math.floor((Date.now() - since) / 1000);
      return Math.floor(t / 3600) + ':' + two(Math.floor(t / 60) % 60) + ':' + two(t % 60);
    }
    function showState() {
      sp[0].textContent = connected ? 'Connected ' + clock() : dialing ? 'Dialing' : waitingCall ? 'Waiting for a call' : 'Disconnected';
      sp[1].textContent = conn.emulation;
      sp[2].textContent = connected ? conn.bps + ' ' + conn.bits + '-' + conn.parity.charAt(0) + '-' + conn.stop : 'Auto detect';
      sp[6].classList.toggle('ht-off', !cap);
      bCall.disabled = connected || dialing; bHang.disabled = !connected && !dialing;
      bSend.disabled = bRecv.disabled = !connected;
      [bCall, bHang, bSend, bRecv].forEach(function (b) { b.classList.toggle('dis', b.disabled); });
    }
    function title() {
      WM.setTitle(win, (conn.name || 'Untitled') + ' - HyperTerminal', false);
    }
    function isModem() { return conn.device.indexOf('modem:') === 0; }
    function deviceLabel() {
      var d = devices().filter(function (x) { return x.id === conn.device; })[0];
      return d ? d.label : conn.device;
    }

    function call() {
      if (connected || dialing) return;
      if (!conn.name) { describe(); return; }
      if (!isModem()) { connect(); return; }
      connectDialog();
    }
    function connect() {
      connected = true; since = Date.now(); waitingCall = false;
      clearInterval(tick); tick = setInterval(showState, 1000);
      showState();
      screen.focus();
    }
    function disconnect() {
      var was = connected || dialing;
      connected = false; dialing = false; waitingCall = false;
      clearInterval(tick); tick = null;
      showState();
      return was;
    }
    function wait(on) { waitingCall = on; showState(); }

    /* ----- the dialogs ----- */
    function describe() {
      var name, pick = 0, list = [];
      u.box('ht-desc', 'Connection Description', I + 'hypertrm16.png', 400, 270, function (d, w) {
        var top = u.row(el('img', null), u.text('New Connection'));
        top.firstChild.src = I + 'hypertrm32.png';
        top.firstChild.style.flex = '0 0 32px'; top.style.fontWeight = 'bold';
        d.appendChild(top);
        d.appendChild(u.text('Enter a name and choose an icon for the connection:'));
        name = u.field(conn.name || ''); name.maxLength = 31;
        name.classList.add('sh-grow');
        d.appendChild(u.row(u.text('Name:'), name));
        d.appendChild(u.text('Icon:'));
        var strip = el('div', 'ht-icons', d);
        ICONS.forEach(function (ic, i) {
          var b = el('div', 'ht-icon' + (i === pick ? ' sel' : ''), strip);
          var im = el('img', null, b); im.src = I + ic; im.alt = '';
          b.onmousedown = function (e) { e.preventDefault(); pick = i; list.forEach(function (x, j) { x.classList.toggle('sel', j === i); }); };
          b.ondblclick = function () { ok.click(); };
          list.push(b);
        });
        var ok = u.button('OK', function () {
          var n = name.value.replace(/^\s+|\s+$/g, '');
          if (!n) return;
          conn.name = n; conn.icon = pick; dirty = true; title();
          WM.close(w);
          connectTo();
        });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
        setTimeout(function () { name.focus(); }, 20);
      });
    }

    function countryOptions() {
      return (window.CPANEL_COUNTRIES || [['Kanland', '19']]).map(function (x) {
        return { value: x[0], label: x[0] + (x[1] ? ' (' + x[1] + ')' : '') };
      });
    }
    /* the fields of a connection's phone and device, shared by Connect To and Properties */
    function connectFields(d, c, onDevice) {
      var country = u.combo(countryOptions(), c.country, function (v) { c.country = v; });
      country.style.width = '210px';
      var area = u.field(c.area); area.style.width = '70px';
      var phone = u.field(c.phone); phone.classList.add('sh-grow');
      area.oninput = function () { c.area = area.value; }; phone.oninput = function () { c.phone = phone.value; };
      var using = u.combo(devices().map(function (x) { return { value: x.id, label: x.label }; }), c.device, function (v) {
        c.device = v; paint();
        if (onDevice) onDevice();
      });
      using.style.width = '210px';
      var cl = labelled(d, 'Country/region:', country, 100), al = labelled(d, 'Area code:', area, 100), pl = labelled(d, 'Phone number:', phone, 100);
      d.appendChild(u.text('Connect using:'));
      var ur = u.row(using);
      var conf = u.button('Configure...', function () { configure(c); });
      ur.appendChild(conf);
      d.appendChild(ur);
      function paint() {
        var modem = c.device.indexOf('modem:') === 0;
        [country, area, phone].forEach(function (x) { x.style.opacity = modem ? '' : '0.4'; x.style.pointerEvents = modem ? '' : 'none'; });
        area.disabled = phone.disabled = !modem;
        conf.disabled = false;
      }
      paint();
      return { paint: paint };
    }
    function connectTo() {
      var c = copy(conn);
      u.box('ht-connectto', 'Connect To', I + 'hypertrm16.png', 400, 330, function (d, w) {
        var top = u.row(el('img', null), u.text(c.name));
        top.firstChild.src = I + ICONS[c.icon]; top.firstChild.style.flex = '0 0 32px'; top.style.fontWeight = 'bold';
        d.appendChild(top);
        d.appendChild(u.text('Enter details for the phone number that you want to dial:'));
        connectFields(d, c);
        var ok = u.button('OK', function () {
          conn = c; dirty = true; applyConn(); WM.close(w);
          if (!isModem()) { connect(); } else connectDialog();
        });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }
    /* the port's settings, for a connection made direct to a port */
    function configure(c) {
      var direct = c.device.indexOf('com') === 0;
      var port = direct ? (c.device === 'com1' ? 'Com1' : 'Com2') : '';
      if (!direct) {
        APPS.dialog.quiet('HyperTerminal', 'The modem\'s settings are changed in Phone and Modem Options in Control Panel.', { icon: I + 'hypertrm16.png', width: 380 });
        return;
      }
      var v = { bps: c.bps, bits: c.bits, parity: c.parity, stop: c.stop, flow: c.flow };
      u.box('ht-port', port + ' Properties', I + 'hypertrm16.png', 330, 300, function (d, w) {
        var pg = ui().tabs(d, [{ label: 'Port Settings', build: function (p) {
          var b = u.combo(opts([110, 300, 600, 1200, 2400, 4800, 9600, 14400, 19200, 38400, 57600, 115200, 230400, 460800, 921600]), String(v.bps), function (x) { v.bps = parseInt(x, 10); });
          var db = u.combo(opts([5, 6, 7, 8]), String(v.bits), function (x) { v.bits = parseInt(x, 10); });
          var pa = u.combo(opts(['None', 'Even', 'Odd', 'Mark', 'Space']), v.parity, function (x) { v.parity = x; });
          var sb = u.combo(opts(['1', '1.5', '2']), v.stop, function (x) { v.stop = x; });
          var fl = u.combo(opts(['Xon / Xoff', 'Hardware', 'None']), v.flow, function (x) { v.flow = x; });
          [b, db, pa, sb, fl].forEach(function (x) { x.style.width = '140px'; });
          labelled(p, 'Bits per second:', b, 110); labelled(p, 'Data bits:', db, 110); labelled(p, 'Parity:', pa, 110);
          labelled(p, 'Stop bits:', sb, 110); labelled(p, 'Flow control:', fl, 110);
          var rd = u.button('Restore Defaults', function () {
            v = { bps: 2400, bits: 8, parity: 'None', stop: '1', flow: 'Hardware' };
            b.set('2400'); db.set('8'); pa.set('None'); sb.set('1'); fl.set('Hardware');
          });
          rd.style.alignSelf = 'flex-end'; rd.style.minWidth = '110px';
          p.appendChild(rd);
        } }]);
        var ok = u.button('OK', function () { c.bps = v.bps; c.bits = v.bits; c.parity = v.parity; c.stop = v.stop; c.flow = v.flow; WM.close(w); });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function connectDialog() {
      var number = (conn.useCodes && conn.area ? '(' + conn.area + ') ' : '') + conn.phone;
      var locs = [];
      try { locs = (JSON.parse(localStorage.getItem('c2k.cpl.phone') || '{}').locs || []).map(function (l) { return l.name; }); } catch (e) { }
      if (!locs.length) locs = ['My Location'];
      u.box('ht-connect', 'Connect', I + 'hypertrm16.png', 380, 250, function (d, w) {
        var top = u.row(el('img', null), u.text(conn.name));
        top.firstChild.src = I + ICONS[conn.icon]; top.firstChild.style.flex = '0 0 32px'; top.style.fontWeight = 'bold';
        d.appendChild(top);
        var ph = u.field(number); ph.readOnly = true; ph.classList.add('sh-grow');
        d.appendChild(u.row(u.text('Phone number:'), ph));
        var lc = u.combo(locs.map(function (x) { return { value: x, label: x }; }), locs[0]); lc.style.width = '170px';
        d.appendChild(u.row(u.text('Your location:'), lc));
        d.appendChild(u.button('Dialing Properties...', function () { APPS.run('cpl-phone'); }));
        d.lastChild.style.alignSelf = 'flex-start'; d.lastChild.style.minWidth = '130px';
        var dial = u.button('Dial', function () {
          WM.close(w);
          modemLine = '';
          receive('ATDT' + conn.phone + '\r\n');
          dialModem(conn.phone);
        });
        w.defButton = dial;
        d.appendChild(u.btnRow(dial, u.button('Modify...', function () { WM.close(w); properties(); }), u.button('Cancel', function () { WM.close(w); })));
      });
    }

    function applyConn() {
      term.setBackscroll(conn.backscroll);
      title(); applyFont(); showState();
    }

    function properties() {
      var c = copy(conn);
      u.box('ht-props', (conn.name || 'Untitled') + ' Properties', I + 'hypertrm16.png', 400, 440, function (d, w) {
        ui().tabs(d, [{ label: 'Connect To', build: function (p) {
          var top = u.row(el('img', null), u.field(c.name));
          top.firstChild.src = I + ICONS[c.icon]; top.firstChild.style.flex = '0 0 32px';
          top.lastChild.classList.add('sh-grow'); top.lastChild.maxLength = 31;
          top.lastChild.oninput = function () { c.name = top.lastChild.value; };
          p.appendChild(top);
          p.appendChild(u.text('Change Icon...'));
          p.lastChild.style.display = 'none';
          connectFields(p, c);
          check(p, 'Use country/region code and area code', c.useCodes, function (v) { c.useCodes = v; });
          check(p, 'Redial on busy', c.redial, function (v) { c.redial = v; });
        } }, { label: 'Settings', build: function (p) {
          var g = group(p, 'Function, arrow, and ctrl keys act as');
          radioSet(g, [['terminal', 'Terminal keys'], ['windows', 'Windows keys']], c.keys, function (v) { c.keys = v; });
          var g2 = group(p, 'Backspace key sends');
          radioSet(g2, [['ctrlh', 'Ctrl+H'], ['del', 'Del'], ['ctrlhsp', 'Ctrl+H, Space, Ctrl+H']], c.backspace, function (v) { c.backspace = v; });
          var em = u.combo(opts(EMULATIONS), c.emulation, function (v) { c.emulation = v; }); em.style.width = '140px';
          var tset = u.button('Terminal Setup...', function () { terminalSetup(c); });
          p.appendChild(u.row(u.text('Emulation:'), em, tset));
          var tid = u.field(c.telnetId); tid.style.width = '140px'; tid.oninput = function () { c.telnetId = tid.value; };
          p.appendChild(u.row(u.text('Telnet terminal ID:'), tid));
          var bs = u.field(String(c.backscroll)); bs.style.width = '60px'; bs.maxLength = 4;
          bs.oninput = function () { var n = parseInt(bs.value, 10); if (n >= 0) c.backscroll = Math.min(500, n); };
          p.appendChild(u.row(u.text('Backscroll buffer lines:'), bs));
          check(p, 'Play sound when connecting or disconnecting', c.sound, function (v) { c.sound = v; });
          var tr = u.button('Input Translation...', function () {
            APPS.dialog.quiet('Host Translation Setup', 'The input translation of the host\'s character set is not in use.', { icon: I + 'hypertrm16.png', width: 380 });
          });
          var as = u.button('ASCII Setup...', function () { asciiSetup(c); });
          tr.style.minWidth = '110px'; as.style.minWidth = '110px';
          p.appendChild(u.row(tr, as));
        } }]);
        var ok = u.button('OK', function () {
          var was = conn.name;
          conn = c; dirty = true; applyConn();
          WM.close(w);
        });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function asciiSetup(c) {
      u.box('ht-ascii', 'ASCII Setup', I + 'hypertrm16.png', 330, 380, function (d, w) {
        var v = copy(c);
        var g = group(d, 'ASCII Sending');
        check(g, 'Send line ends with line feeds', v.sendLF, function (x) { v.sendLF = x; });
        check(g, 'Echo typed characters locally', v.echo, function (x) { v.echo = x; });
        var ld = u.field(String(v.lineDelay)); ld.style.width = '50px'; ld.oninput = function () { v.lineDelay = parseInt(ld.value, 10) || 0; };
        var cd = u.field(String(v.charDelay)); cd.style.width = '50px'; cd.oninput = function () { v.charDelay = parseInt(cd.value, 10) || 0; };
        g.appendChild(u.row(u.text('Line delay:'), ld, u.text('milliseconds.')));
        g.appendChild(u.row(u.text('Character delay:'), cd, u.text('milliseconds.')));
        var g2 = group(d, 'ASCII Receiving');
        check(g2, 'Append line feeds to incoming line ends', v.appendLF, function (x) { v.appendLF = x; });
        check(g2, 'Force incoming data to 7-bit ASCII', v.force7, function (x) { v.force7 = x; });
        check(g2, 'Wrap lines that exceed terminal width', v.wrap, function (x) { v.wrap = x; });
        var ok = u.button('OK', function () {
          ['sendLF', 'echo', 'lineDelay', 'charDelay', 'appendLF', 'force7', 'wrap'].forEach(function (k) { c[k] = v[k]; });
          WM.close(w);
        });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function terminalSetup(c) {
      u.box('ht-term', 'ANSI Terminal Setup', I + 'hypertrm16.png', 300, 250, function (d, w) {
        var v = { cursor: c.cursor, blink: c.blink };
        var g = group(d, 'Cursor');
        radioSet(g, [['block', 'Block'], ['underline', 'Underline'], ['line', 'Line']], v.cursor, function (x) { v.cursor = x; });
        check(g, 'Blink', v.blink, function (x) { v.blink = x; });
        var ok = u.button('OK', function () { c.cursor = v.cursor; c.blink = v.blink; WM.close(w); });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function fontDialog() {
      var FACES = ['Citrouille Mono', 'Courier New', 'Lucida Console'], SIZES = [8, 9, 10, 11, 12, 14, 16, 18];
      u.box('ht-font', 'Font', I + 'hypertrm16.png', 360, 300, function (d, w) {
        var v = { font: conn.font, pt: conn.pt };
        var cols = el('div', null, d);
        cols.style.cssText = 'display:flex;gap:8px;flex:1 1 auto;min-height:0';
        var l1 = u.listBox(FACES.map(function (n) { return { label: n }; }), { picked: Math.max(0, FACES.indexOf(v.font)), onPick: function (i) { v.font = FACES[i]; sample(); } });
        var l2 = u.listBox(SIZES.map(function (n) { return { label: String(n) }; }), { picked: Math.max(0, SIZES.indexOf(v.pt)), onPick: function (i) { v.pt = SIZES[i]; sample(); } });
        l1.style.flex = '1 1 auto'; l2.style.flex = '0 0 60px';
        cols.appendChild(l1); cols.appendChild(l2);
        var sm = el('div', 'ht-sample', d, 'AaBbYyZz');
        function sample() {
          var fx = ACCESSORIES.fonts, face = fx.list.filter(function (x) { return x.name === v.font; })[0];
          sm.style.fontFamily = fx.familiesAt(face, v.pt); sm.style.fontSize = fx.ptToPx(v.pt) + 'px';
        }
        sample();
        var ok = u.button('OK', function () { conn.font = v.font; conn.pt = v.pt; dirty = true; applyFont(); WM.close(w); });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }

    /* ----- transfers and capture ----- */
    function sendFile() {
      transferDialog('Send File', 'Send', 'Send', function (file, proto) { progress(proto + ' file send for ' + (conn.name || 'Untitled'), 'Sending:', file); });
    }
    function receiveFile() {
      transferDialog('Receive File', 'Receive', 'Receive', function (dir, proto) { progress(proto + ' file receive for ' + (conn.name || 'Untitled'), 'Storing as:', dir); });
    }
    function transferDialog(title, verb, button, go) {
      u.box('ht-xfer', title, I + 'hypertrm16.png', 380, 220, function (d, w) {
        var send = verb === 'Send';
        d.appendChild(u.text(send ? 'Place the file on the computer that will receive it, and then choose a protocol.' : 'Place the file in a folder on this computer, and then choose a protocol.'));
        var f = u.field(send ? '' : 'C:\\My Documents'); f.classList.add('sh-grow');
        var fl = u.row(u.text(send ? 'Filename:' : 'Place received file in the following folder:'));
        d.appendChild(fl); d.appendChild(u.row(f));
        var proto = 'Zmodem';
        var pc = u.combo(opts(PROTOCOLS), proto, function (v) { proto = v; }); pc.style.width = '200px';
        d.appendChild(u.row(u.text('Protocol:'), pc));
        var ok = u.button(button, function () { WM.close(w); go(f.value, proto); });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Close', function () { WM.close(w); }), u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function progress(title, label, what) {
      var timer = null;
      u.box('ht-progress', title, I + 'hypertrm16.png', 360, 170, function (d, w) {
        d.appendChild(u.row(u.text(label), u.text(what)));
        d.appendChild(u.row(u.text('Status:'), u.text('Waiting')));
        var cancel = u.button('Cancel', function () { WM.close(w); });
        w.defButton = cancel;
        d.appendChild(u.btnRow(cancel));
      }, { onClose: function () { clearTimeout(timer); } });
    }
    function captureDialog() {
      u.box('ht-capture', 'Capture Text', I + 'hypertrm16.png', 380, 170, function (d, w) {
        d.appendChild(u.text('File:'));
        var f = u.field('C:\\My Documents\\Capture.txt'); f.classList.add('sh-grow');
        var br = u.button('Browse...', function () {
          APPS.fileDialog({ mode: 'save', exts: ['txt'], defExt: 'txt', name: 'Capture.txt', onPick: function (n, full) { f.value = full; } });
        });
        d.appendChild(u.row(f, br));
        var go = u.button('Start', function () {
          var t = FS.saveTarget(f.value, 'txt');
          if (!t) { APPS.dialog.error('Capture Text', 'Cannot write to ' + f.value + '.'); return; }
          t.body = ''; cap = { node: t, path: f.value, paused: false };
          EXPLORERS.refreshAll(); showState(); WM.close(w);
        });
        w.defButton = go;
        d.appendChild(u.btnRow(go, u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function sendTextFile() {
      APPS.fileDialog({ mode: 'open', exts: ['txt'], onPick: function (n) {
        send(String(n.body || '').replace(/\r?\n/g, '\r'));
      } });
    }

    /* ----- files ----- */
    /* the program's own folder, which holds its shortcut and the saved connections */
    function toFolder() { FS.ensureFolder(FOLDER); }
    function saveTo(path) {
      var t = FS.saveTarget(path, 'ht');
      if (!t) return false;
      t.kind = 'ht'; t.body = write(conn); t.size = 1;
      saved = { node: t, path: path };
      dirty = false; EXPLORERS.refreshAll();
      return true;
    }
    function save() {
      if (saved) { saveTo(saved.path); return; }
      if (!conn.name) { describe(); return; }
      toFolder();
      saveTo(FOLDER + '\\' + conn.name + '.ht');
    }
    function saveAs() {
      toFolder();
      APPS.fileDialog({ mode: 'save', path: FOLDER, name: (conn.name || 'Untitled') + '.ht', exts: ['ht'], kind: 'HyperTerminal sessions',
        defExt: 'ht', onPick: function (n, full) { saveTo(full); } });
    }
    function loadNode(node, path) {
      var c = read(node.body);
      if (!c) {
        APPS.dialog.error('HyperTerminal', 'The file ' + node.name + ' is not a HyperTerminal connection.', { icon: I + 'hypertrm16.png', width: 380 });
        return false;
      }
      disconnect();
      conn = c; saved = { node: node, path: path }; dirty = false;
      term.reset(); term.setBackscroll(conn.backscroll);
      applyConn();
      if (!isModem()) connect(); else connectDialog();
      return true;
    }
    function guard(go) {
      if (!dirty || !conn.name) { go(); return; }
      APPS.dialog.warning('HyperTerminal', 'Do you want to save session ' + conn.name + '?',
        { icon: I + 'hypertrm16.png', buttons: ['Yes', 'No', 'Cancel'], onPick: function (a) {
          if (a === 'Cancel') return;
          if (a === 'Yes') save();
          go();
        } });
    }
    function openFile() {
      toFolder();
      APPS.fileDialog({ mode: 'open', path: FOLDER, exts: ['ht'], kind: 'HyperTerminal sessions', onPick: function (n, full) {
        if (n) loadNode(n, full);
      } });
    }
    function newConnection() {
      var go = function () { disconnect(); conn = newConn(''); saved = null; dirty = false; term.reset(); applyConn(); describe(); };
      if (connected) {
        APPS.dialog.warning('HyperTerminal', 'You are currently connected. Do you want to disconnect now?',
          { icon: I + 'hypertrm16.png', buttons: ['Yes', 'No'], onPick: function (a) { if (a === 'Yes') guard(go); } });
      } else guard(go);
    }

    function closing(w) {
      if (w.closing2) return undefined;
      var finish = function () {
        w.closing2 = true; clearInterval(tick); dialing = false;
        document.removeEventListener('mouseup', function () { });
        WM.close(w);
      };
      var go = function () { guard(finish); };
      if (connected) {
        APPS.dialog.warning('HyperTerminal', 'You are currently connected. Are you sure you want to disconnect?',
          { icon: I + 'hypertrm16.png', buttons: ['Yes', 'No'], onPick: function (a) { if (a === 'Yes') { disconnect(); go(); } } });
      } else go();
      return false;
    }

    /* ----- selection ----- */
    function selection() {
      if (pending) draw();
      var s = window.getSelection ? window.getSelection() : null;
      return s && !s.isCollapsed && screen.contains(s.anchorNode) ? String(s) : '';
    }
    function selectAll() {
      if (pending) draw();
      var r = document.createRange(); r.selectNodeContents(page);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    }

    showState(); title(); applyFont();
    applyFont();
    setTimeout(function () { screen.focus(); }, 20);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { applyFont(); });

    return {
      win: win, term: term, describe: describe, call: call, disconnect: disconnect, wait: wait,
      connected: function () { return connected; }, busy: function () { return dialing; }, waiting: function () { return waitingCall; },
      conn: function () { return conn; }, setConn: function (c) { conn = c; applyConn(); },
      newConnection: newConnection, openFile: openFile, save: save, saveAs: saveAs, loadNode: loadNode, properties: properties,
      saved: function () { return saved; }, dirty: function () { return dirty; },
      copy: function () { var s = selection(); if (s) APPS.setClip(s); },
      paste: function () { send(APPS.getClip().replace(/\r?\n/g, '\r')); },
      selection: selection, selectAll: selectAll,
      bar: function (k) { return bars[k]; },
      setBar: function (k, on) {
        bars[k] = on;
        (k === 'tool' ? tb : status).style.display = on ? '' : 'none';
      },
      fontDialog: fontDialog, sendFile: sendFile, receiveFile: receiveFile, sendTextFile: sendTextFile,
      captureDialog: captureDialog, capturing: function () { return cap; }, capturePaused: function () { return cap && cap.paused; },
      captureStop: function () { cap = null; showState(); },
      capturePause: function (p) { if (cap) cap.paused = p; },
      closing: closing, send: send, receive: receive, typed: typed, screen: screen, page: page,
      statusText: function () { return sp.map(function (s) { return s.textContent; }); },
      connect: connect, configure: configure, asciiSetup: asciiSetup, terminalSetup: terminalSetup,
      applyConn: applyConn, connectTo: connectTo, connectDialog: connectDialog, draw: draw
    };
  }

  function injectCss() {
    if (document.getElementById('ht-css')) return;
    var s = document.createElement('style');
    s.id = 'ht-css';
    s.textContent =
      '.ht-wrap{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--face)}' +
      '.ht-bar{flex:0 0 26px;display:flex;align-items:center;padding:0 2px;border-bottom:1px solid #808080;box-shadow:0 1px 0 #fff}' +
      '.ht-btn{width:23px;height:22px;margin-bottom:1px;border:0;padding:0;cursor:default;background:transparent no-repeat 3px 3px}' +
      '.ht-btn:hover:not(.dis){box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #808080}' +
      '.ht-btn:active:not(.dis){box-shadow:inset 1px 1px 0 #808080,inset -1px -1px 0 #fff;background-position:4px 4px}' +
      '.ht-btn.dis{opacity:.45}' +
      '.ht-sep{flex:0 0 2px;height:20px;margin:0 4px 1px;box-shadow:inset 1px 0 0 #808080,inset -1px 0 0 #fff}' +
      '.ht-screen{flex:1 1 auto;min-height:0;background:#000;color:#fff;overflow:auto;outline:0;cursor:text;' +
        'border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.ht-page{white-space:pre;user-select:text;-webkit-user-select:text}' +
      '.ht-row{height:var(--ht-lh,14px)}' +
      '.ht-cur.ht-block{background:#fff;color:#000}' +
      '.ht-cur.ht-underline{box-shadow:inset 0 -2px 0 #fff}' +
      '.ht-cur.ht-line{box-shadow:inset 2px 0 0 #fff}' +
      '.ht-screen:focus .ht-blink{animation:ht-blink 1s steps(1) infinite}' +
      '@keyframes ht-blink{50%{opacity:0}}' +
      '.ht-status{flex:0 0 20px}.ht-status span{flex:0 0 auto}.ht-status span.grow{flex:1 1 auto}' +
      '.ht-status span.ht-off{color:#808080;text-shadow:1px 1px 0 #fff}' +
      '.ht-icons{display:flex;flex-wrap:wrap;gap:2px;padding:4px;background:#fff;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.ht-icon{width:40px;height:40px;display:flex;align-items:center;justify-content:center;border:1px solid transparent}' +
      '.ht-icon.sel{background:var(--sel);border:1px dotted #fff}' +
      '.ht-sample{height:60px;background:#fff;color:#000;padding:8px;border:2px solid transparent;border-image:var(--sunken-edge);overflow:hidden}';
    document.head.appendChild(s);
  }

  /* ---------- the program ---------- */
  APPS.registry.hypertrm = {
    label: 'HyperTerminal', icon: I + 'hypertrm32.png', icon16: I + 'hypertrm16.png',
    exe: 'hypertrm.exe', size: 56, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Communications\\HyperTerminal',
    comment: 'Connects to other computers, Telnet sites, bulletin boards and online services',
    run: function (node, path) { return run(node, path); }
  };

  return { run: run, open: open, write: write, read: read, newConn: newConn, devices: devices, FOLDER: FOLDER,
           setDialMs: function (ms) { dialMs = ms; } };
})();
