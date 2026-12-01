/* Citrouille Tarte 2000 - the accessories: Calculator, Command Prompt, Citrouille Paint
   and Taperlettre. Each registers itself with the programs list, so it gets its file in
   C:\Citrouille (or Program Files, for Taperlettre), its Start menu entry under
   Accessories, and its place in Open With, exactly as the built-in programs do. */

var ACCESSORIES = (function () {

  var I = 'assets/icons/', GL = 'assets/ui/glyphs/';
  function ui() { return SHELL._ui; }
  function dialog(t, m, o) { return APPS.dialog(t, m, o); }
  dialog.warning = function (t, m, o) { return APPS.dialog.warning(t, m, o); };
  dialog.error = function (t, m, o) { return APPS.dialog.error(t, m, o); };
  dialog.quiet = function (t, m, o) { return APPS.dialog.quiet(t, m, o); };
  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function group3(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ================= Calculator ================= */

  /* The standard calculator: immediate execution, the way the real one works, so 2 + 3 x 4
     is 20. Pressing = again repeats the last operation. The display always ends in a
     point when the number is whole, as the real display does. */
  var calcCount = 0;
  function calculator() {
    calcCount++;
    var id = 'calc:' + calcCount;
    var s = { shown: '0', acc: null, op: null, fresh: true, lastOp: null, lastArg: null,
              mem: 0, err: false, group: false };
    var disp, memBox, memMark;

    function val() { return s.err ? 0 : (parseFloat(s.shown) || 0); }
    function setNum(v) {
      if (!isFinite(v)) { fail('Cannot divide by zero.'); return; }
      var t = String(+v.toPrecision(15));
      s.shown = t;
      s.err = false;
      paint();
    }
    function fail(msg) { s.shown = msg; s.err = true; s.acc = null; s.op = null; s.fresh = true; paint(); }
    /* The number is kept with a point; the display writes it with the decimal and digit
       grouping symbols of the current locale, as the real one follows Regional Options. */
    function symbols() {
      var f = window.REGIONAL ? REGIONAL.current() : null;
      return { dec: f ? f.dec : '.', grp: f ? f.grp : ',' };
    }
    function localised(t) {
      var y = symbols();
      return t.replace(/[.,]/g, function (c) { return c === '.' ? y.dec : y.grp; });
    }
    function paint() {
      var t = s.shown;
      if (!s.err) {
        if (t.indexOf('.') < 0 && t.indexOf('e') < 0) t += '.';
        if (s.group) {
          var neg = t.charAt(0) === '-', body = neg ? t.slice(1) : t;
          var dot = body.indexOf('.');
          body = group3(body.slice(0, dot)) + body.slice(dot);
          t = (neg ? '-' : '') + body;
        }
        t = localised(t);
      }
      disp.textContent = t;
      memMark.textContent = s.mem !== 0 ? 'M' : '';
    }
    function compute(a, op, b) {
      if (op === '+') return a + b;
      if (op === '-') return a - b;
      if (op === '*') return a * b;
      if (op === '/') return b === 0 ? Infinity : a / b;
      return b;
    }
    function digit(d) {
      if (s.err) { s.err = false; s.shown = '0'; s.fresh = true; }
      if (s.fresh) { s.shown = d === '.' ? '0.' : d; s.fresh = false; }
      else if (d === '.') { if (s.shown.indexOf('.') < 0) s.shown += '.'; }
      else if (s.shown === '0') s.shown = d;
      else if (s.shown.replace(/[-.]/g, '').length < 32) s.shown += d;
      paint();
    }
    function operator(o) {
      if (s.err) return;
      var v = val();
      if (s.op && !s.fresh) {
        v = compute(s.acc, s.op, v);
        if (!isFinite(v)) { fail('Cannot divide by zero.'); return; }
        setNum(v);
      }
      s.acc = v; s.op = o; s.fresh = true; s.lastOp = null;
    }
    function equals() {
      if (s.err) return;
      var r;
      if (s.op) {
        var b = val();
        r = compute(s.acc, s.op, b);
        s.lastOp = s.op; s.lastArg = b; s.op = null;
      } else if (s.lastOp) {
        r = compute(val(), s.lastOp, s.lastArg);
      } else { s.fresh = true; return; }
      if (!isFinite(r)) { fail('Cannot divide by zero.'); return; }
      s.acc = r; setNum(r); s.fresh = true;
    }
    function unary(kind) {
      if (s.err) return;
      var v = val();
      if (kind === 'sqrt') { if (v < 0) { fail('Invalid input for function.'); return; } setNum(Math.sqrt(v)); }
      else if (kind === 'inv') { if (v === 0) { fail('Cannot divide by zero.'); return; } setNum(1 / v); }
      else if (kind === 'pct') { setNum(s.acc != null ? s.acc * v / 100 : 0); }
      s.fresh = true;
    }
    function negate() {
      if (s.err || s.shown === '0') return;
      s.shown = s.shown.charAt(0) === '-' ? s.shown.slice(1) : '-' + s.shown;
      paint();
    }
    function back() {
      if (s.err || s.fresh) return;
      s.shown = s.shown.slice(0, -1);
      if (s.shown === '' || s.shown === '-') s.shown = '0';
      paint();
    }
    function clearEntry() { s.err = false; s.shown = '0'; s.fresh = true; paint(); }
    function clearAll() { s.acc = null; s.op = null; s.lastOp = null; clearEntry(); }
    function memory(k) {
      if (k === 'MC') s.mem = 0;
      else if (k === 'MR') { setNum(s.mem); s.fresh = true; }
      else if (k === 'MS') s.mem = val();
      else if (k === 'M+') s.mem += val();
      paint();
    }
    function press(k) {
      if (/^[0-9.]$/.test(k)) digit(k);
      else if ('+-*/'.indexOf(k) >= 0) operator(k);
      else if (k === '=') equals();
      else if (k === 'sqrt' || k === 'inv' || k === 'pct') unary(k);
      else if (k === '+/-') negate();
      else if (k === 'Backspace') back();
      else if (k === 'CE') clearEntry();
      else if (k === 'C') clearAll();
      else if (/^M/.test(k)) memory(k);
    }

    function copy() { APPS.setClip(s.err ? '' : localised(s.shown)); }
    function paste() {
      var y = symbols(), t = String(APPS.getClip());
      if (y.grp && y.grp !== y.dec) t = t.split(y.grp).join('');
      var v = parseFloat(t.split(y.dec).join('.'));
      if (!isNaN(v)) { setNum(v); s.fresh = true; }
    }

    return WM.open({
      id: id, app: 'calculator', title: 'Calculator', icon: I + 'calc16.png',
      width: 268, height: 252, resizable: false,
      menu: [
        { label: '&Edit', items: function () { return [
          { label: '&Copy', key: 'Ctrl+C', action: copy },
          { label: '&Paste', key: 'Ctrl+V', disabled: !APPS.getClip(), action: paste }
        ]; } },
        { label: '&View', items: function () { return [
          { label: 'S&tandard', checked: true },
          '-',
          { label: '&Digit grouping', checked: s.group, action: function () { s.group = !s.group; paint(); } }
        ]; } },
        { label: '&Help', items: [
          { label: '&Help Topics', action: function () { APPS.helpTopics('calc'); } },
          '-',
          { label: '&About Calculator', action: function () {
            dialog.quiet('About Calculator', 'Citrouille Calculator' + '\n' + 'Citrouille Tarte 2000'); } }
        ] }
      ],
      build: function (body, win) {
        injectCss();
        var w = el('div', 'calc-wrap', body);
        w.tabIndex = 0;
        disp = el('div', 'calc-disp', w);
        var top = el('div', 'calc-row', w);
        memBox = el('div', 'calc-mem', top);
        memMark = el('span', 'pxc', memBox);
        var wide = el('div', 'calc-wide', top);
        [['Backspace', 'Backspace'], ['CE', 'CE'], ['C', 'C']].forEach(function (b) {
          var x = el('button', 'w2k calc-btn red', wide);
          el('span', null, x, b[0]);
          x.onclick = function () { press(b[1]); };
        });
        var rows = [
          ['MC', '7', '8', '9', '/', 'sqrt'],
          ['MR', '4', '5', '6', '*', '%'],
          ['MS', '1', '2', '3', '-', '1/x'],
          ['M+', '0', '+/-', '.', '+', '=']
        ];
        var keyOf = { 'sqrt': 'sqrt', '%': 'pct', '1/x': 'inv' };
        rows.forEach(function (r) {
          var row = el('div', 'calc-row', w);
          r.forEach(function (label, i) {
            var blue = /^[0-9.]$/.test(label) || label === '+/-' || label === 'sqrt' || label === '%' || label === '1/x';
            var b = el('button', 'w2k calc-btn ' + (blue ? 'blue' : 'red') + (i === 0 ? ' calc-m' : ''), row);
            el('span', null, b, label === '.' ? symbols().dec : label);
            b.onclick = function () { press(keyOf[label] || label); w.focus(); };
          });
        });
        /* The keyboard works too: digits, the operators, Enter, Escape and the rest, and
           the memory keys, Ctrl+L for MC, Ctrl+R for MR, Ctrl+M for MS and Ctrl+P for M+ */
        w.addEventListener('keydown', function (e) {
          e.stopPropagation();
          var k = e.key;
          if (e.ctrlKey && !e.altKey) {
            var fn = { c: copy, v: paste, l: function () { press('MC'); }, r: function () { press('MR'); },
                       m: function () { press('MS'); }, p: function () { press('M+'); } }[k.toLowerCase()];
            if (fn) { e.preventDefault(); fn(); }
            return;
          }
          if (/^[0-9]$/.test(k) || k === '.' || k === ',') press(k === ',' ? '.' : k);
          else if ('+-*/'.indexOf(k) >= 0 && k.length === 1) press(k);
          else if (k === 'Enter' || k === '=') { e.preventDefault(); press('='); }
          else if (k === 'Escape') press('C');
          else if (k === 'Delete') press('CE');
          else if (k === 'Backspace') { e.preventDefault(); press('Backspace'); }
          else if (k === '%') press('pct');
          else if (k === 'r' || k === 'R') press('inv');
          else if (k === '@') press('sqrt');
          else if (k === 'F9') { e.preventDefault(); press('+/-'); }
        });
        w.addEventListener('mousedown', function () { setTimeout(function () { w.focus(); }, 0); });
        paint();
        setTimeout(function () { w.focus(); }, 20);
      }
    });
  }

  /* ================= Command Prompt ================= */

  /* A console on the machine's own disks. The commands are the everyday ones; a program's
     name starts the program, a document's name opens it, and a batch file is run line by
     line. Anything else is not recognised, in the real wording. */
  var cmdCount = 0;
  /* a console's current folder is in use while the console is open, so it cannot be
     deleted, renamed or moved out from under it */
  var consoles = {};
  FS.addBusy(function () { return Object.keys(consoles).map(function (k) { return consoles[k](); }); });
  /* what the disk said when it refused, in Command Prompt's own words */
  var CMD_SAYS = {
    denied: 'Access is denied.',
    inuse: 'The process cannot access the file because it is being used by another process.',
    notready: 'The device is not ready.',
    space: 'There is not enough space on the disk.',
    sub: 'The process cannot access the file because it is being used by another process.'
  };
  var SERIALS = { 'A:': '0B21-14F3', 'C:': '1C5E-3A07', 'D:': '3F0A-9C42' };
  var TOTAL = { 'A:': FS.capacity('A:'), 'C:': FS.capacity('C:') };
  function used(list) {
    return (list || []).reduce(function (n, c) {
      return n + (c.type === 'folder' ? used(c.children) : (c.wave ? c.wave.bytes : (c.size || 0) * 1024));
    }, 0);
  }

  var HELP = [
    'For more information on a specific command, type HELP command-name',
    'CD       Displays the name of or changes the current directory.',
    'CLS      Clears the screen.',
    'COPY     Copies one or more files to another location.',
    'DATE     Displays the date.',
    'DEL      Deletes one or more files.',
    'DIR      Displays a list of files and subdirectories in a directory.',
    'ECHO     Displays messages, or turns command echoing on or off.',
    'EXIT     Quits the command interpreter.',
    'HELP     Provides help information for commands.',
    'MD       Creates a directory.',
    'MOVE     Moves files from one directory to another directory.',
    'PATH     Displays or sets a search path for executable files.',
    'RD       Removes a directory.',
    'REN      Renames a file or files.',
    'SET      Displays or sets environment variables.',
    'START    Starts a program or opens a file in a separate window.',
    'TIME     Displays the time.',
    'TITLE    Sets the window title for this window.',
    'TYPE     Displays the contents of a text file.',
    'VER      Displays the version.',
    'VOL      Displays a disk volume label and serial number.'
  ];

  function cmdPrompt(node, path) {
    cmdCount++;
    var id = 'cmd:' + cmdCount;
    var lines = ['Citrouille Tarte 2000', '(C) Copyright 1979-2000 Citrouille Corporation.', ''].map(LANG.t);
    var drive = 'C:', dirs = { 'A:': 'A:', 'C:': 'C:', 'D:': 'D:' };
    var input = '', hist = [], hpos = -1, echo = true;
    var env = { COMSPEC: 'C:\\Citrouille\\System\\cmd.exe', PATH: 'C:\\Citrouille;C:\\Citrouille\\System',
                PROMPT: '$P$G', TEMP: 'C:\\Citrouille\\Temp', TARTE: 'C:\\Citrouille' };
    /* System Properties' Environment Variables, as they are when this window opens */
    if (window.CPANEL && CPANEL.envVarsNow) env = CPANEL.envVarsNow();
    var screenEl, win;

    function cwd() { return dirs[drive]; }
    function show(p) { return /^[A-Za-z]:$/.test(p) ? p + '\\' : p; }
    function prompt() { return show(cwd()) + '>'; }
    /* What the commands say is in the language of menus and dialogs, line by line as it
       is said; a file's own text (keep) and what was typed stay as they are. */
    function out(s, keep) { String(s).split('\n').forEach(function (l) { lines.push(keep ? l : LANG.t(l)); }); }
    function paint() {
      if (lines.length > 400) lines = lines.slice(lines.length - 400);
      LANG.raw(function () {
        screenEl.textContent = '';
        el('span', null, screenEl, lines.join('\n') + '\n' + (echo ? prompt() : '') + input);
        el('span', 'cmd-caret', screenEl, '_');
      });
      screenEl.scrollTop = screenEl.scrollHeight;
    }

    /* a path as typed, made whole against the current drive and folder, with . and ..
       worked out, and spelled the way the disk spells it */
    function abs(p) {
      p = String(p || '').replace(/\//g, '\\').replace(/^"|"$/g, '');
      var base;
      if (/^[A-Za-z]:/.test(p)) { base = p.slice(0, 2).toUpperCase(); p = p.slice(2); if (p.charAt(0) !== '\\' && p) base = dirs[base] || base; }
      else if (p.charAt(0) === '\\') base = drive;
      else base = cwd();
      var parts = base.split('\\');
      p.split('\\').forEach(function (seg) {
        if (!seg || seg === '.') return;
        if (seg === '..') { if (parts.length > 1) parts.pop(); return; }
        parts.push(seg);
      });
      return canon(parts.join('\\'));
    }
    function canon(p) {
      var parts = p.split('\\'), at = parts[0].toUpperCase(), node = FS.resolve(at);
      for (var i = 1; i < parts.length && node; i++) {
        var nx = null;
        (node.children || []).forEach(function (c) { if (c.name.toLowerCase() === parts[i].toLowerCase()) nx = c; });
        if (!nx) return at + '\\' + parts.slice(i).join('\\');
        at += '\\' + nx.name; node = nx;
      }
      return at;
    }
    function args(line) {
      var outA = [], m, re = /"([^"]*)"|(\S+)/g;
      while ((m = re.exec(line))) outA.push(m[1] != null ? m[1] : m[2]);
      return outA;
    }
    function notReady(p) {
      var k = FS.notReady(p);
      if (k) { out('The device is not ready.'); return true; }
      return false;
    }
    function bytesOf(n) { return n.wave ? n.wave.bytes : (n.size || 0) * 1024; }
    function wild(name) { return /[*?]/.test(name); }
    function matcher(pat) {
      var re = new RegExp('^' + pat.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i');
      return function (s) { return re.test(s); };
    }
    /* the files a name stands for: one, or every match of a pattern in its folder */
    function expand(arg) {
      var full = abs(arg), dir = FS.parentPath(full), leaf = full.split('\\').pop();
      if (wild(leaf)) {
        var f = FS.resolve(dir), test = matcher(leaf);
        return (f && f.children ? f.children : []).filter(function (c) { return c.type === 'file' && test(c.name); })
          .map(function (c) { return dir + '\\' + c.name; });
      }
      return FS.resolve(full) ? [full] : [];
    }

    var CMDS = {
      cd: function (a, raw) {
        if (!a.length) { out(show(cwd())); return; }
        var target = abs(raw.trim());
        if (notReady(target)) return;
        var n = FS.resolve(target);
        if (!n || n.type !== 'folder') { out('The system cannot find the path specified.'); return; }
        dirs[target.split('\\')[0]] = target;
      },
      cls: function () { lines = []; },
      copy: function (a) {
        if (a.length < 1) { out('The syntax of the command is incorrect.'); return; }
        var src = expand(a[0]);
        if (!src.length) { out('The system cannot find the file specified.'); return; }
        var dst = abs(a[1] || '.'), dn = FS.resolve(dst), done = 0;
        /* Copying onto a file that is already there replaces it. The copy is made first,
           under a spare name, so a copy that fails leaves the old file as it was. */
        function into(dir, name, sp) {
          if (FS.same(sp, dir + '\\' + name)) { out('The file cannot be copied onto itself.'); return; }
          if (!FS.resolve(dir)) { out('The system cannot find the path specified.'); return; }
          var old = FS.resolve(dir + '\\' + name);
          if (old && old.type === 'folder') { out('Access is denied.'); return; }
          var before = FS.lastError;
          if (!FS.copyTo(sp, dir)) { why(before, 'Access is denied.'); return; }
          var d = FS.resolve(dir), made = d.children[d.children.length - 1];
          if (old && !FS.removeAt(dir + '\\' + old.name)) {
            d.children.splice(d.children.indexOf(made), 1);
            why(before, 'Access is denied.');
            return;
          }
          made.name = name;
          done++;
        }
        src.forEach(function (sp) {
          var leaf = sp.split('\\').pop();
          if (dn && dn.type === 'folder') { if (src.length > 1) out(leaf); into(dst, leaf, sp); }
          else into(FS.parentPath(dst), dst.split('\\').pop(), sp);
        });
        out('        ' + done + ' file(s) copied.');
      },
      date: function () {
        out('The current date is: ' + RUNDEAN.formatLong(RUNDEAN.TODAY.year, RUNDEAN.TODAY.month, RUNDEAN.TODAY.day));
      },
      del: function (a) {
        if (!a.length) { out('The syntax of the command is incorrect.'); return; }
        var list = expand(a[0]);
        if (!list.length) { out('Could Not Find ' + show(abs(a[0]))); return; }
        list.forEach(function (p) {
          var n = FS.resolve(p), before = FS.lastError;
          if (n && n.type === 'file' && !FS.removeAt(p)) { out(show(p)); why(before, 'Access is denied.'); }
        });
      },
      dir: function (a) {
        /* /W lists the names across the screen and /B lists the bare names; the other
           switches change nothing here */
        var sw = a.filter(function (x) { return x.charAt(0) === '/'; }).join('').toLowerCase();
        /* /A shows every file; /A:H, /A:S, /A:R, /A:D or /A:-H and so on pick by attribute. Without
           it the hidden and system files are left out. */
        var attrSw = /\/a(:?)([-hsrda]*)/.exec(sw);
        if (attrSw) sw = sw.replace(attrSw[0], '');
        a = a.filter(function (x) { return x.charAt(0) !== '/'; });
        var wide = sw.indexOf('w') >= 0, bare = sw.indexOf('b') >= 0;
        var target = abs(a[0] || '.');
        if (notReady(target)) return;
        var n = FS.resolve(target), pat = null;
        if (!n || n.type !== 'folder') {
          var leaf = target.split('\\').pop();
          if (wild(leaf) || (n && n.type === 'file')) { pat = matcher(leaf); target = FS.parentPath(target); n = FS.resolve(target); }
        }
        if (!n || n.type !== 'folder') { out('File Not Found'); return; }
        function attrOk(c) {
          var at = String(c.attr || '') + (c.type === 'folder' ? 'd' : '');
          if (!attrSw) return at.indexOf('h') < 0 && at.indexOf('s') < 0;
          if (!attrSw[2]) return true;
          var want = attrSw[2], ok = true, i = 0;
          while (i < want.length) {
            var neg = want.charAt(i) === '-';
            if (neg) i++;
            var ch = want.charAt(i++);
            if (ch && (at.indexOf(ch) >= 0) === neg) ok = false;
          }
          return ok;
        }
        var list = FS.sortChildren(n.children, true).filter(function (c) { return (!pat || pat(c.name)) && attrOk(c); });
        if (bare) {
          if (!list.length) out('File Not Found');
          list.forEach(function (c) { out(c.name); });
          return;
        }
        var dk = target.split('\\')[0];
        out(' Volume in drive ' + dk.charAt(0) + ' has no label.');
        out(' Volume Serial Number is ' + (SERIALS[dk] || '0000-0000'));
        out('');
        out(' Directory of ' + show(target));
        out('');
        var files = 0, dirsN = 0, total = 0, names = [];
        if (target.indexOf('\\') >= 0 && !pat) {
          if (wide) names.push('[.]', '[..]');
          else { out('               <DIR>          .'); out('               <DIR>          ..'); }
          dirsN += 2;
        }
        list.forEach(function (c) {
          if (c.type === 'folder') {
            dirsN++;
            if (wide) names.push('[' + c.name + ']'); else out('               <DIR>          ' + c.name);
          } else {
            var b = bytesOf(c); total += b; files++;
            if (wide) { names.push(c.name); return; }
            var sz = group3(b);
            out(new Array(Math.max(1, 30 - sz.length)).join(' ') + sz + ' ' + c.name);
          }
        });
        if (wide && names.length) {
          var colw = names.reduce(function (m, s) { return Math.max(m, s.length); }, 0) + 3;
          var per = Math.max(1, Math.floor(79 / colw));
          for (var i = 0; i < names.length; i += per) {
            out(names.slice(i, i + per).map(function (s, j, row) {
              return j === row.length - 1 ? s : s + new Array(colw - s.length + 1).join(' ');
            }).join(''));
          }
        }
        var free = Math.max(0, (TOTAL[dk] || 0) - used(FS.resolve(dk).children));
        out(pad(files, 16) + ' File(s) ' + pad(group3(total), 14) + ' bytes');
        out(pad(dirsN, 16) + ' Dir(s) ' + pad(group3(free), 15) + ' bytes free');
      },
      echo: function (a, raw) {
        var t = raw.trim();
        if (!t) { out(echo ? 'ECHO is on.' : 'ECHO is off.'); return; }
        if (/^off$/i.test(t)) { echo = false; return; }
        if (/^on$/i.test(t)) { echo = true; return; }
        out(raw.replace(/^\s/, ''), true);
      },
      exit: function () { WM.close(win); },
      help: function () { HELP.forEach(out); },
      md: function (a) {
        if (!a.length) { out('The syntax of the command is incorrect.'); return; }
        var p = abs(a[0]);
        if (FS.resolve(p)) { out('A subdirectory or file ' + a[0] + ' already exists.'); return; }
        if (!FS.resolve(FS.parentPath(p))) { out('The system cannot find the path specified.'); return; }
        var before = FS.lastError;
        if (!FS.add(FS.parentPath(p), FS.folder(p.split('\\').pop()), 'create')) why(before, 'Access is denied.');
      },
      move: function (a) {
        if (a.length < 2) { out('The syntax of the command is incorrect.'); return; }
        var src = expand(a[0]);
        if (!src.length) { out('The system cannot find the file specified.'); return; }
        var dst = abs(a[1]), dn = FS.resolve(dst), before = FS.lastError, bad = false;
        /* Moving onto a file that is already there replaces it. The file is moved first,
           and whatever spare name it was given is replaced once the old file is gone. */
        src.forEach(function (sp) {
          var n = FS.resolve(sp);
          if (!n) return;
          if (dn && dn.type === 'folder') { if (!FS.move(sp, dst)) bad = true; return; }
          var dir = FS.parentPath(dst), name = dst.split('\\').pop();
          if (!FS.resolve(dir)) { out('The system cannot find the path specified.'); return; }
          var there = FS.resolve(dst);
          if (there && there.type === 'folder') { bad = true; return; }
          if (FS.same(FS.parentPath(sp), dir)) {
            if (there && there !== n && !FS.removeAt(dst)) { bad = true; return; }
            if (!FS.rename(sp, name)) bad = true;
            return;
          }
          if (!FS.move(sp, dir)) { bad = true; return; }
          if (there && !FS.removeAt(dir + '\\' + there.name)) { bad = true; return; }
          if (n.name !== name && !FS.rename(dir + '\\' + n.name, name)) bad = true;
        });
        if (bad) why(before, 'Access is denied.');
      },
      path: function (a, raw) {
        var t = raw.trim();
        if (!t) { out('PATH=' + (env.PATH || '')); return; }
        env.PATH = t === ';' ? '' : t;
      },
      rd: function (a) {
        if (!a.length) { out('The syntax of the command is incorrect.'); return; }
        var p = abs(a[0]), n = FS.resolve(p);
        if (!n || n.type !== 'folder') { out('The system cannot find the file specified.'); return; }
        if (n.children.length) { out('The directory is not empty.'); return; }
        var before = FS.lastError;
        if (!FS.removeAt(p)) why(before, 'Access is denied.');
      },
      ren: function (a) {
        if (a.length < 2) { out('The syntax of the command is incorrect.'); return; }
        var p = abs(a[0]);
        if (!FS.resolve(p)) { out('The system cannot find the file specified.'); return; }
        var before = FS.lastError;
        if (!FS.rename(p, a[1])) why(before, 'A duplicate file name exists, or the file cannot be found.');
      },
      set: function (a, raw) {
        var t = raw.trim();
        if (!t || t.indexOf('=') < 0) {
          var keys = Object.keys(env).sort().filter(function (k) { return !t || k.toLowerCase().indexOf(t.toLowerCase()) === 0; });
          if (!keys.length) { out('Environment variable ' + t + ' not defined'); return; }
          keys.forEach(function (k) { out(k + '=' + env[k]); });
          return;
        }
        var k = t.slice(0, t.indexOf('=')).trim().toUpperCase(), v = t.slice(t.indexOf('=') + 1);
        if (v) env[k] = v; else delete env[k];
      },
      start: function (a) { if (a.length) launch(a[0], true); else cmdPrompt(); },
      time: function () { out('The current time is: ' + clockText(RUNDEAN.now())); },
      title: function (a, raw) { WM.setTitle(win, raw.trim() || 'Command Prompt'); },
      type: function (a) {
        if (!a.length) { out('The syntax of the command is incorrect.'); return; }
        var list = expand(a[0]);
        if (!list.length) { out('The system cannot find the file specified.'); return; }
        list.forEach(function (p) {
          var n = FS.resolve(p);
          if (n.type === 'folder') { out('Access is denied.'); return; }
          if (list.length > 1) { out(''); out(p.split('\\').pop()); out(''); }
          out(String(APPS.fileText(n)).replace(/\r/g, ''), true);
        });
      },
      ver: function () { out(''); out('Citrouille Tarte 2000'); },
      vol: function (a) {
        var dk = (a[0] || drive).slice(0, 2).toUpperCase();
        if (notReady(dk)) return;
        out(' Volume in drive ' + dk.charAt(0) + ' has no label.');
        out(' Volume Serial Number is ' + (SERIALS[dk] || '0000-0000'));
      }
    };
    CMDS.chdir = CMDS.cd; CMDS.erase = CMDS.del; CMDS.mkdir = CMDS.md; CMDS.rmdir = CMDS.rd; CMDS.rename = CMDS.ren;

    function pad(v, w) { v = String(v); return new Array(Math.max(1, w - v.length + 1)).join(' ') + v; }
    /* prints why the disk refused, when it said, and the console's usual line when not */
    function why(before, fallback) {
      var e = FS.lastError;
      out(e && e !== before && CMD_SAYS[e.kind] || fallback);
    }

    /* a name that is not a command: a program, a batch file, or a document */
    function launch(name, viaStart) {
      var low = name.toLowerCase().replace(/^"|"$/g, '');
      var ids = Object.keys(APPS.registry);
      for (var i = 0; i < ids.length; i++) {
        var app = APPS.registry[ids[i]];
        if (app.exe && APPS.installed(ids[i]) &&
            (app.exe.toLowerCase() === low || app.exe.toLowerCase().replace(/\.exe$/, '') === low)) {
          if (ids[i] === 'cmd' && !viaStart) { out(''); out('Citrouille Tarte 2000'); out('(C) Copyright 1979-2000 Citrouille Corporation.'); return true; }
          APPS.run(ids[i]);
          return true;
        }
      }
      /* the folders on the PATH are searched as well as the current one */
      var tries = [abs(name)];
      (env.PATH || '').split(';').forEach(function (d) { if (d) tries.push(canon(d.replace(/\\$/, '') + '\\' + name)); });
      var found = null;
      tries.some(function (p) {
        var n = FS.resolve(p) || FS.resolve(p + '.bat') || FS.resolve(p + '.exe');
        if (n && n.type === 'file') { found = { n: n, p: FS.resolve(p) ? p : (FS.resolve(p + '.bat') ? p + '.bat' : p + '.exe') }; return true; }
        return false;
      });
      if (!found) return false;
      if (FS.extOf(found.n.name) === 'bat' && !viaStart) { runBatch(found.n); return true; }
      APPS.openNode(found.n, found.p);
      return true;
    }

    function runBatch(n) {
      var keepEcho = echo;
      String(n.body || '').replace(/\r/g, '').split('\n').forEach(function (l) {
        var line = l.trim(), quiet = false;
        if (!line || /^(rem\b|::)/i.test(line)) return;
        if (line.charAt(0) === '@') { quiet = true; line = line.slice(1).trim(); }
        if (echo && !quiet) out(prompt() + line, true);
        exec(line);
      });
      echo = keepEcho;
    }

    function exec(line) {
      line = line.trim();
      if (!line) return;
      var m = /^([A-Za-z]:)$/.exec(line);
      if (m) {
        var dk = m[1].toUpperCase();
        if (!FS.resolve(dk)) { out('The system cannot find the drive specified.'); return; }
        if (notReady(dk)) return;
        drive = dk;
        return;
      }
      /* cd.. and cd\ work without a space, as they do in the real one */
      var c = /^(cd|chdir)(\.\.|\\.*|\..*)$/i.exec(line);
      if (c) { CMDS.cd(['x'], c[2]); return; }
      var name = line.split(/\s+/)[0], raw = line.slice(name.length);
      var key = name.toLowerCase();
      if (key === 'echo.') { out(''); return; }
      if (CMDS.hasOwnProperty(key)) { CMDS[key](args(raw), raw); return; }
      if (!launch(name)) {
        out('\'' + name + '\' is not recognised as an internal or external command,');
        out('operable program or batch file.');
      }
    }

    function submit() {
      var line = input;
      out((echo ? prompt() : '') + line);
      if (line.trim()) { hist.push(line); hpos = hist.length; }
      input = '';
      FS.quietly(function () { exec(line); });
      EXPLORERS.refreshAll();
      if (WM.find(id)) { out(''); paint(); }
    }

    /* Tab finishes the name being typed from what is in the current folder */
    function complete() {
      var m = /(^|\s)("?)([^\s"]*)$/.exec(input);
      var stem = m ? m[3] : '';
      var full = abs(stem || '.'), dir = stem && !/\\$/.test(stem) ? FS.parentPath(full) : full;
      var leaf = stem && !/\\$/.test(stem) ? full.split('\\').pop().toLowerCase() : '';
      var f = FS.resolve(dir);
      if (!f || !f.children) return;
      var hit = FS.sortChildren(f.children).filter(function (c) { return c.name.toLowerCase().indexOf(leaf) === 0; })[0];
      if (!hit) return;
      var prefix = stem.lastIndexOf('\\') >= 0 ? stem.slice(0, stem.lastIndexOf('\\') + 1) : '';
      var word = prefix + hit.name;
      if (/\s/.test(word)) word = '"' + word + '"';
      input = input.slice(0, input.length - (m ? m[2].length + m[3].length : 0)) + word;
    }

    win = WM.open({
      id: id, app: 'cmd', title: 'Command Prompt', icon: I + 'cmd16.png',
      width: 600, height: 360, minWidth: 240, minHeight: 120,
      onClose: function () { delete consoles[id]; },
      build: function (body) {
        injectCss();
        screenEl = el('div', 'cmd-body', body);
        screenEl.tabIndex = 0;
        screenEl._keys = ['Tab', 'Enter', 'Escape', 'Backspace'];
        /* Ctrl+C abandons the line being typed, showing ^C after it, and F3 types out the
           rest of the last command, as the console's own keys do */
        screenEl.addEventListener('keydown', function (e) {
          e.stopPropagation();
          var k = e.key;
          if (e.ctrlKey && (k === 'v' || k === 'V')) { input += String(APPS.getClip() || '').replace(/\r?\n/g, ' '); paint(); e.preventDefault(); return; }
          if (e.ctrlKey && !e.altKey && (k === 'c' || k === 'C')) {
            e.preventDefault();
            out((echo ? prompt() : '') + input + '^C');
            input = '';
            paint();
            return;
          }
          if (e.ctrlKey || e.altKey || e.metaKey) return;
          if (k === 'F3') {
            e.preventDefault();
            var last = hist[hist.length - 1] || '';
            if (input.length < last.length) input += last.slice(input.length);
            paint();
            return;
          }
          if (k === 'Enter') { e.preventDefault(); submit(); return; }
          if (k === 'Backspace') { e.preventDefault(); input = input.slice(0, -1); }
          else if (k === 'Escape') input = '';
          else if (k === 'ArrowUp') { e.preventDefault(); if (hpos > 0) { hpos--; input = hist[hpos]; } }
          else if (k === 'ArrowDown') { e.preventDefault(); if (hpos < hist.length - 1) { hpos++; input = hist[hpos]; } else { hpos = hist.length; input = ''; } }
          else if (k === 'Tab') { e.preventDefault(); complete(); }
          else if (k.length === 1) { e.preventDefault(); input += k; }
          else return;
          paint();
        });
        screenEl.addEventListener('mousedown', function () { setTimeout(function () { screenEl.focus(); }, 0); });
        paint();
        setTimeout(function () { screenEl.focus(); }, 20);
      }
    });
    /* opened on a batch file: it runs, and the window stays for its output */
    if (node && FS.extOf(node.name) === 'bat') {
      var dir = FS.parentPath(path || '');
      if (dir) { drive = dir.split('\\')[0].toUpperCase(); dirs[drive] = dir; }
      FS.quietly(function () { runBatch(node); });
      EXPLORERS.refreshAll();
      out('');
      paint();
    }
    consoles[id] = cwd;
    /* types a line and presses Enter, for anything that drives the window from outside */
    win.run = function (line) { input = line; submit(); };
    return win;
  }

  function two(n) { return ('0' + n).slice(-2); }
  /* the time in Regional Options' style, which rundean.js keeps */
  function clockText(date) { return RUNDEAN.formatTime(date, true); }

  /* ================= Citrouille Paint ================= */

  /* A canvas, the tools on the left, the colours along the bottom. Every mark is set
     pixel by pixel, with no smoothing, so lines and shapes come out hard-edged the way the
     period's paint program drew them. The left button paints in the foreground colour and
     the right button in the background colour. */
  var PALETTE = [
    '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080',
    '#808040', '#004040', '#0080FF', '#004080', '#8000FF', '#804000',
    '#FFFFFF', '#C0C0C0', '#FF0000', '#FFFF00', '#00FF00', '#00FFFF', '#0000FF', '#FF00FF',
    '#FFFF80', '#00FF80', '#80FFFF', '#8080FF', '#FF0080', '#FF8040'
  ];
  var TOOLS = [
    ['eraser', 'Eraser/Colour Eraser'], ['fill', 'Fill With Colour'],
    ['pick', 'Pick Colour'], ['zoom', 'Magnifier'],
    ['pencil', 'Pencil'], ['brush', 'Brush'],
    ['airbrush', 'Airbrush'], ['line', 'Line'],
    ['rect', 'Rectangle'], ['ellipse', 'Ellipse']
  ];
  var SIZES = {
    eraser: [4, 6, 8, 10], brush: [1, 2, 3, 4], airbrush: [4, 8, 12],
    line: [1, 2, 3, 4, 5], rect: [1, 2, 3, 4, 5], ellipse: [1, 2, 3, 4, 5]
  };
  var paintCount = 0;
  var PICTURES = ['bmp', 'png', 'gif', 'jpg', 'jpeg'];

  /* ---------- the colour dialog ---------- */

  /* The system's colour dialog (comdlg32's ChooseColor), which Paint opens for Edit
     Colours. Its 48 basic colours, six rows of eight, are the ones the real dialog has. */
  var BASIC_COLOURS = [
    '#FF8080', '#FFFF80', '#80FF80', '#00FF80', '#80FFFF', '#0080FF', '#FF80C0', '#FF80FF',
    '#FF0000', '#FFFF00', '#80FF00', '#00FF40', '#00FFFF', '#0080C0', '#8080C0', '#FF00FF',
    '#804040', '#FF8040', '#00FF00', '#008080', '#004080', '#8080FF', '#800040', '#FF0080',
    '#800000', '#FF8000', '#008000', '#008040', '#0000FF', '#0000A0', '#800080', '#8000FF',
    '#400000', '#804000', '#004000', '#004040', '#000080', '#000040', '#400040', '#400080',
    '#000000', '#808000', '#808040', '#808080', '#408080', '#C0C0C0', '#400040', '#FFFFFF'
  ];
  /* Hue, saturation and luminosity the way the dialog counts them, in whole steps up to
     240, worked out with Microsoft's own integer routines for RGB and HLS (Knowledge Base
     article Q29240), so the fields show the numbers the real ones do. A grey has no hue
     and is given 160. */
  var HLSMAX = 240, RGBMAX = 255;
  function rgbToHls(r, g, b) {
    var max = Math.max(r, g, b), min = Math.min(r, g, b), sum = max + min, dif = max - min;
    var l = Math.floor((sum * HLSMAX + RGBMAX) / (2 * RGBMAX)), h, s;
    if (!dif) return { h: HLSMAX * 2 / 3, s: 0, l: l };
    if (l <= HLSMAX / 2) s = Math.floor((dif * HLSMAX + Math.floor(sum / 2)) / sum);
    else s = Math.floor((dif * HLSMAX + Math.floor((2 * RGBMAX - sum) / 2)) / (2 * RGBMAX - sum));
    function delta(c) { return Math.floor(((max - c) * (HLSMAX / 6) + Math.floor(dif / 2)) / dif); }
    if (r === max) h = delta(b) - delta(g);
    else if (g === max) h = HLSMAX / 3 + delta(r) - delta(b);
    else h = HLSMAX * 2 / 3 + delta(g) - delta(r);
    if (h < 0) h += HLSMAX;
    if (h > HLSMAX) h -= HLSMAX;
    return { h: h, s: s, l: l };
  }
  function hueToRgb(n1, n2, hue) {
    if (hue < 0) hue += HLSMAX;
    if (hue > HLSMAX) hue -= HLSMAX;
    if (hue < HLSMAX / 6) return n1 + Math.floor(((n2 - n1) * hue + HLSMAX / 12) / (HLSMAX / 6));
    if (hue < HLSMAX / 2) return n2;
    if (hue < HLSMAX * 2 / 3) return n1 + Math.floor(((n2 - n1) * (HLSMAX * 2 / 3 - hue) + HLSMAX / 12) / (HLSMAX / 6));
    return n1;
  }
  function hlsToRgb(h, l, s) {
    if (!s) { var v = Math.floor(l * RGBMAX / HLSMAX); return [v, v, v]; }
    var m2 = l <= HLSMAX / 2 ? Math.floor((l * (HLSMAX + s) + HLSMAX / 2) / HLSMAX)
                             : l + s - Math.floor((l * s + HLSMAX / 2) / HLSMAX);
    var m1 = 2 * l - m2;
    function part(x) {
      return Math.max(0, Math.min(RGBMAX, Math.floor((hueToRgb(m1, m2, x) * RGBMAX + HLSMAX / 2) / HLSMAX)));
    }
    return [part(h + HLSMAX / 3), part(h), part(h - HLSMAX / 3)];
  }
  function rgbHex(c) { return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('').toUpperCase(); }
  function hexRgb(s) { return [1, 3, 5].map(function (i) { return parseInt(s.slice(i, i + 2), 16) || 0; }); }

  /* The 16 custom colours, white until one is added. They are kept with the other
     settings (localStorage c2k.cpl.customcolours), so they outlast the session. */
  var customList = null;
  function customColours() {
    if (customList) return customList;
    customList = [];
    for (var i = 0; i < 16; i++) customList.push('#FFFFFF');
    try {
      var k = JSON.parse(localStorage.getItem('c2k.cpl.customcolours') || 'null');
      if (k && k.length === 16) k.forEach(function (c, j) { if (/^#[0-9A-F]{6}$/.test(c)) customList[j] = c; });
    } catch (e) { }
    return customList;
  }
  function keepCustomColours() {
    try { localStorage.setItem('c2k.cpl.customcolours', JSON.stringify(customList)); } catch (e) { }
  }

  /* The dialog itself, laid out from the real one's resource, its dialog units turned
     into pixels at Tahoma 8 (base units of 6 by 13, so x times 1.5 and y times 1.625);
     the buttons and fields keep the machine's own heights. It opens compact, and Define
     Custom Colours widens it to the right with the spectrum, the luminosity bar, the
     preview and the six fields. The spectrum and the bar are painted in the real
     dialog's steps: 48 columns of hue by 24 rows of saturation, and 24 bands of
     luminosity. A translation that needs more room widens the dialog.
     o: { id, title, icon, colour: '#RRGGBB', onOK(colour) } */
  function colourDialog(o) {
    var u = ui();
    var custom = customColours();
    return u.box(o.id, o.title, o.icon, 231, 323, function (d, w) {
      var rgb = hexRgb(o.colour), hls = rgbToHls(rgb[0], rgb[1], rgb[2]);
      var picked = BASIC_COLOURS.indexOf(rgbHex(rgb)), next = 0, full = false, keys = {};
      d.classList.add('cc-wrap');
      function at(e, x, y, wd, ht) {
        e.style.left = x + 'px'; e.style.top = y + 'px';
        if (wd != null) e.style.width = wd + 'px';
        if (ht != null) e.style.height = ht + 'px';
        return e;
      }
      /* A label with its access key, translated whole. The letter is not underlined, as
         Windows 2000 hides the underlines until Alt is used, but Alt and the letter
         still work. */
      function caption(s, fn) {
        var r = LANG.menu(s), m = /&([^&])/.exec(r);
        if (m && fn) keys[m[1].toLowerCase()] = fn;
        return r.replace(/&(.)/g, '$1');
      }
      function words(e, s) { LANG.raw(function () { e.textContent = s; }); return e; }
      function label(s, fn, cls) { return words(el('div', 'cc-text' + (cls ? ' ' + cls : ''), d), caption(s, fn)); }
      function wide(e) { e.classList.add('cc-full'); return e; }

      /* the two grids of colours; the chosen one is framed in black */
      function grid(list, rows, y, pick) {
        var g = at(el('div', 'cc-grid', d), 6, y, 210, rows * 23);
        g.tabIndex = 0;
        g.cur = -1;
        var frame = el('div', 'cc-frame', g);
        var cells = list.map(function (c, i) {
          var s = at(el('div', 'cc-sw', g), (i % 8) * 26, Math.floor(i / 8) * 23);
          s.onmousedown = function (e) { if (e.button === 0) { e.preventDefault(); g.focus(); pick(i); } };
          return s;
        });
        g.addEventListener('keydown', function (e) {
          var i = g.cur, n = list.length;
          if (!/^Arrow/.test(e.key) || e.altKey || e.ctrlKey) return;
          if (i < 0) i = 0;
          else if (e.key === 'ArrowLeft') i = Math.max(0, i - 1);
          else if (e.key === 'ArrowRight') i = Math.min(n - 1, i + 1);
          else if (e.key === 'ArrowUp') i = i >= 8 ? i - 8 : i;
          else if (e.key === 'ArrowDown') i = i + 8 < n ? i + 8 : i;
          e.preventDefault();
          pick(i);
        });
        g.draw = function (cur) {
          g.cur = cur;
          cells.forEach(function (s, i) { s.style.background = list[i]; });
          frame.style.display = cur < 0 ? 'none' : 'block';
          if (cur >= 0) at(frame, (cur % 8) * 26 - 2, Math.floor(cur / 8) * 23 - 2);
        };
        return g;
      }
      /* Add to Custom Colours fills the slots a column at a time, top then bottom */
      function slot(n) { return (n % 2) * 8 + Math.floor(n / 2); }

      var lBasic = label('&Basic colours:', function () { gBasic.focus(); });
      var gBasic = grid(BASIC_COLOURS, 6, 23, function (i) {
        picked = i; setRgb(hexRgb(BASIC_COLOURS[i]));
      });
      var lCustom = label('&Custom colours:', function () { gCustom.focus(); });
      var gCustom = grid(custom, 2, 189, function (i) {
        next = (i % 8) * 2 + Math.floor(i / 8); picked = -1; setRgb(hexRgb(custom[i]));
      });
      var bDefine = u.button('', function () { expand(); });
      words(bDefine.firstChild, caption('&Define Custom Colours >>', function () { expand(); }));
      d.appendChild(bDefine);
      var bOK = d.appendChild(u.button('OK', function () { WM.close(w); o.onOK(rgbHex(rgb)); }));
      var bCancel = d.appendChild(u.button('Cancel', function () { WM.close(w); }));

      var spec = wide(el('canvas', 'cc-spec', d)), lum = wide(el('canvas', 'cc-lum', d));
      var arrow = wide(el('canvas', 'cc-arrow', d));
      var preview = wide(el('div', 'cc-prev', d));
      /* "Colour|Solid" under the preview, its bar at the preview's middle */
      var both = caption('Colour|S&olid', function () { }), cut = both.indexOf('|');
      var lColour = wide(words(el('div', 'cc-text cc-r', d), cut < 0 ? both : both.slice(0, cut)));
      var lSolid = wide(words(el('div', 'cc-text', d), cut < 0 ? '' : both.slice(cut)));
      var F = {};
      function number(s, k, max) {
        var f = wide(u.field(''));
        f.maxLength = 3;
        d.appendChild(f);
        var l = wide(label(s, function () { if (full) { f.focus(); f.select(); } }, 'cc-r'));
        /* only digits, and nothing over the field's highest value */
        f.addEventListener('input', function () {
          var v = f.value.replace(/[^0-9]/g, ''), n = v ? parseInt(v, 10) : 0;
          if (n > max) { n = max; v = String(max); }
          if (v !== f.value) f.value = v;
          typed(k, n);
        });
        F[k] = { f: f, l: l };
      }
      number('Hu&e:', 'h', HLSMAX - 1); number('&Sat:', 's', HLSMAX); number('&Lum:', 'l', HLSMAX);
      number('&Red:', 'r', RGBMAX); number('&Green:', 'g', RGBMAX); number('Bl&ue:', 'b', RGBMAX);
      var bAdd = wide(u.button('', function () { add(); }));
      words(bAdd.firstChild, caption('&Add to Custom Colours', function () { if (full) add(); }));
      d.appendChild(bAdd);

      /* Where everything goes, worked out again once the type has loaded. X is where the
         wide part starts, and r1 and r2 are the right edges of the two columns of labels;
         at the real dialog's size they come to 228, 321 and 401. */
      var X = 228, specW = 177, FW = 447;
      function nat(e) {
        var r = document.createRange();
        r.selectNodeContents(e);
        return Math.ceil(r.getBoundingClientRect().width / (WM.screenScale() || 1));
      }
      function layout() {
        d.classList.add('cc-open');
        var extra = Math.max(0, nat(lBasic) - 210, nat(lCustom) - 210, nat(bDefine.firstChild) + 16 - 210);
        X = 228 + extra;
        var wSolid = nat(lSolid), wLum = nat(F.l.l);
        var w1 = Math.max(nat(F.h.l), nat(F.s.l), wLum), w2 = Math.max(nat(F.r.l), nat(F.g.l), nat(F.b.l));
        if (!full) d.classList.remove('cc-open');
        var r1 = Math.max(X + 93, X + 63 + w1, X + 36 + wSolid + wLum);
        var r2 = Math.max(r1 + 80, r1 + 34 + w2);
        at(lBasic, 6, 7); at(lCustom, 6, 172);
        at(bDefine, 6, 245, 210 + extra, 21); at(bOK, 6, 271, 66, 21); at(bCancel, 78, 271, 66, 21);
        at(preview, X, 202, 60, 42);
        at(lColour, X - 130, 245, 160, 14); at(lSolid, X + 30, 245);
        [['h', 202], ['s', 224], ['l', 247]].forEach(function (p) {
          at(F[p[0]].l, X + 60, p[1] + 2, r1 - X - 60, 14); at(F[p[0]].f, r1 + 3, p[1], 27, 19);
        });
        [['r', 202], ['g', 224], ['b', 247]].forEach(function (p) {
          at(F[p[0]].l, r1 + 30, p[1] + 2, r2 - r1 - 30, 14); at(F[p[0]].f, r2 + 3, p[1], 27, 19);
        });
        FW = r2 + 46;
        var lumX = r2 + 19;
        specW = lumX - 15 - X;
        at(bAdd, X, 271, r2 + 40 - X, 21);
        at(spec, X, 7, specW, 189); spec.width = specW; spec.height = 189;
        at(lum, lumX, 7, 12, 189); lum.width = 12; lum.height = 189;
        at(arrow, lumX + 13, 0, 5, 210); arrow.width = 5; arrow.height = 210;
        paintSpectrum();
        size();
        draw();
      }
      /* the window: 225 by 299 inside its frame when compact, 447 by 299 when full */
      function size() {
        var cw = full ? FW : X - 3;
        w.el.style.width = (cw + 6) + 'px';
        if (w.rect) w.rect.w = cw + 6;
      }

      /* the thin sunken edge Windows draws round the spectrum, the bar and the preview */
      function edge(c, wd, ht) {
        c.fillStyle = '#808080'; c.fillRect(0, 0, wd - 1, 1); c.fillRect(0, 0, 1, ht - 1);
        c.fillStyle = '#FFFFFF'; c.fillRect(0, ht - 1, wd, 1); c.fillRect(wd - 1, 0, 1, ht);
      }
      var specImg = null;
      function paintSpectrum() {
        var c = spec.getContext('2d'), ht = 189;
        var xdif = Math.floor(specW / 48), ydif = Math.floor(ht / 24) + 1;
        var hdif = Math.floor((HLSMAX - 1) / 48), sdif = HLSMAX / 24;
        for (var x = 0, hue = 0; hue < HLSMAX - 1 + hdif; hue += hdif, x += xdif) {
          for (var sat = 0, bottom = ht; sat < HLSMAX + sdif; sat += sdif, bottom -= ydif) {
            c.fillStyle = rgbHex(hlsToRgb(hue, HLSMAX / 2, sat));
            c.fillRect(x, bottom - ydif, xdif, ydif);
          }
        }
        edge(c, specW, ht);
        specImg = c.getImageData(0, 0, specW, ht);
      }
      /* the cross on the spectrum: four short black bars round the colour's point */
      function paintCross() {
        var c = spec.getContext('2d');
        c.putImageData(specImg, 0, 0);
        var x = Math.floor(specW * hls.h / (HLSMAX - 1)), y = 189 - Math.floor(189 * hls.s / HLSMAX);
        c.fillStyle = '#000000';
        c.fillRect(x - 8, y - 1, 4, 3); c.fillRect(x + 5, y - 1, 4, 3);
        c.fillRect(x - 1, y - 8, 3, 4); c.fillRect(x - 1, y + 5, 3, 4);
      }
      function paintLum() {
        var c = lum.getContext('2d'), ht = 189, ydif = Math.floor(ht / 24) + 1, bottom = ht;
        for (var l = 0; l < HLSMAX + 10; l += 10, bottom -= ydif) {
          var top = Math.max(0, bottom - ydif);
          c.fillStyle = rgbHex(hlsToRgb(hls.h, l, hls.s));
          c.fillRect(0, top, 12, bottom - top);
        }
        edge(c, 12, ht);
      }
      /* the arrow beside the bar, its point at the colour's luminosity */
      function paintArrow() {
        var c = arrow.getContext('2d'), y = 7 + 189 - Math.floor(189 * hls.l / HLSMAX);
        c.clearRect(0, 0, 5, 210);
        c.fillStyle = '#000000';
        for (var k = -4; k <= 4; k++) c.fillRect(Math.abs(k), y + k, 5 - Math.abs(k), 1);
      }
      function fill(which) {
        var v = { h: hls.h, s: hls.s, l: hls.l, r: rgb[0], g: rgb[1], b: rgb[2] };
        which.forEach(function (k) { F[k].f.value = String(v[k]); });
      }
      function draw() {
        gBasic.draw(picked);
        gCustom.draw(slot(next));
        preview.style.background = rgbHex(rgb);
        fill(['h', 's', 'l', 'r', 'g', 'b']);
        paintCross(); paintLum(); paintArrow();
      }
      function setRgb(c) {
        rgb = c; hls = rgbToHls(c[0], c[1], c[2]);
        draw();
      }
      /* a number typed into a field: the fields of the other kind follow it */
      function typed(k, n) {
        if (k === 'r' || k === 'g' || k === 'b') {
          rgb['rgb'.indexOf(k)] = n;
          hls = rgbToHls(rgb[0], rgb[1], rgb[2]);
          fill(['h', 's', 'l']);
        } else {
          hls[k] = n;
          rgb = hlsToRgb(hls.h, hls.l, hls.s);
          fill(['r', 'g', 'b']);
        }
        preview.style.background = rgbHex(rgb);
        paintCross(); paintLum(); paintArrow();
      }
      function expand() {
        if (full) return;
        full = true;
        d.classList.add('cc-open');
        bDefine.disabled = true;
        size();
        F.h.f.focus(); F.h.f.select();
      }
      function add() {
        custom[slot(next)] = rgbHex(rgb);
        keepCustomColours();
        next = (next + 1) % 16;
        gCustom.draw(slot(next));
      }

      /* pressing on the spectrum or the bar, and dragging */
      function drag(target, fn) {
        target.addEventListener('mousedown', function (e) {
          if (e.button !== 0) return;
          e.preventDefault();
          fn(e);
          function up() {
            document.removeEventListener('mousemove', fn, true);
            document.removeEventListener('mouseup', up, true);
          }
          document.addEventListener('mousemove', fn, true);
          document.addEventListener('mouseup', up, true);
        });
      }
      function point(e, c) {
        var r = c.getBoundingClientRect();
        return { x: (e.clientX - r.left) * c.width / r.width, y: (e.clientY - r.top) * c.height / r.height };
      }
      function clamp(v, max) { return Math.max(0, Math.min(max, Math.floor(v))); }
      drag(spec, function (e) {
        var p = point(e, spec);
        hls.h = clamp(p.x * (HLSMAX - 1) / specW, HLSMAX - 1);
        hls.s = clamp((189 - p.y) * HLSMAX / 189, HLSMAX);
        rgb = hlsToRgb(hls.h, hls.l, hls.s);
        fill(['h', 's', 'r', 'g', 'b']);
        preview.style.background = rgbHex(rgb);
        paintCross(); paintLum();
      });
      /* the arrow's strip works the bar as well; both are read against the bar */
      function lumAt(e) {
        var p = point(e, lum);
        hls.l = clamp((189 - p.y) * HLSMAX / 189, HLSMAX);
        rgb = hlsToRgb(hls.h, hls.l, hls.s);
        fill(['l', 'r', 'g', 'b']);
        preview.style.background = rgbHex(rgb);
        paintArrow();
      }
      drag(lum, lumAt);
      drag(arrow, lumAt);

      /* Alt and a label's letter */
      w.accel = function (e) {
        if (!e.altKey || e.ctrlKey) return false;
        var k = /^[a-z]$/i.test(e.key) ? e.key.toLowerCase() : (e.code || '').replace(/^Key/, '').toLowerCase();
        if (!keys[k]) return false;
        keys[k]();
        return true;
      };

      layout();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { if (w.el.isConnected) layout(); });
      }
      setTimeout(function () { if (w.el.isConnected) gBasic.focus(); }, 0);
    });
  }

  /* opts.embed is set when the picture belongs to a document rather than a file:
     { doc: the document's name, onUpdate(url): puts the picture back into it } */
  function paint(node, path, opts) {
    var embed = (opts && opts.embed) || null;
    paintCount++;
    var id = 'paint:' + paintCount;
    /* zoom is the magnification now; back is the one the Magnifier goes to from normal
       size, which is Large Size until another is picked */
    /* palette is this window's Colour Box, which Edit Colours changes; swatch is the box
       last picked for the foreground, the one Edit Colours edits */
    var st = { tool: 'pencil', prev: 'pencil', fg: '#000000', bg: '#FFFFFF', zoom: 1, back: 4, grid: false,
               palette: PALETTE.slice(), swatch: 0,
               size: { eraser: 8, brush: 2, airbrush: 8, line: 1, rect: 1, ellipse: 1 },
               file: null, path: null, dirty: false, undo: [], redo: [], thumb: null };
    var cv, ov, ctx, octx, area, wrap, gridEl, magEl, statusXY, curBox, swatchEls = [], toolEls = {}, optsEl, win;

    function W() { return cv.width; } function H() { return cv.height; }
    function title() {
      WM.setTitle(win, (embed ? 'Bitmap Image in ' + embed.doc : st.file ? st.file.name : 'untitled') + ' - Citrouille Paint');
    }
    function snap() {
      st.undo.push(ctx.getImageData(0, 0, W(), H()));
      if (st.undo.length > 3) st.undo.shift();
      st.redo = [];
    }
    function undo() {
      if (!st.undo.length) return;
      st.redo.push(ctx.getImageData(0, 0, W(), H()));
      var d = st.undo.pop();
      if (d.width !== W() || d.height !== H()) setSize(d.width, d.height, true);
      ctx.putImageData(d, 0, 0);
      st.dirty = true;
    }
    function repeat() {
      if (!st.redo.length) return;
      st.undo.push(ctx.getImageData(0, 0, W(), H()));
      var d = st.redo.pop();
      if (d.width !== W() || d.height !== H()) setSize(d.width, d.height, true);
      ctx.putImageData(d, 0, 0);
    }
    function setSize(w, h, keep) {
      var old = keep ? null : ctx.getImageData(0, 0, Math.min(w, W()), Math.min(h, H()));
      cv.width = ov.width = w; cv.height = ov.height = h;
      ctx.fillStyle = st.bg; ctx.fillRect(0, 0, w, h);
      if (old) ctx.putImageData(old, 0, 0);
      layout();
    }
    function layout() {
      var z = st.zoom, w = cv.width * z, h = cv.height * z;
      [cv, ov].forEach(function (c) { c.style.width = w + 'px'; c.style.height = h + 'px'; });
      wrap.style.width = w + 'px';
      wrap.style.height = h + 'px';
      /* the grid is one cell repeated, a picture pixel across: a dark grey line along its
         top and left, dotted with light grey. It only shows at 400% and over. */
      var grid = st.grid && z >= 4;
      gridEl.style.display = grid ? 'block' : 'none';
      if (grid && gridEl.cell !== z) {
        var g = document.createElement('canvas');
        g.width = g.height = z;
        var c = g.getContext('2d');
        c.fillStyle = '#808080'; c.fillRect(0, 0, 1, z); c.fillRect(0, 0, z, 1);
        c.fillStyle = '#C0C0C0';
        for (var i = 1; i < z; i += 2) { c.fillRect(i, 0, 1, 1); c.fillRect(0, i, 1, 1); }
        gridEl.style.backgroundImage = 'url(' + g.toDataURL() + ')';
        gridEl.style.backgroundSize = z + 'px ' + z + 'px';
        gridEl.cell = z;
      }
      magEl.style.display = 'none';
      thumbPaint();
    }

    /* ---- zooming ---- */
    var MAGS = [1, 2, 6, 8];               /* what the Magnifier's option box offers */
    var MARGIN = 2;                        /* the grey the picture sits in, inside the edge */
    /* Sets the magnification. The picture point at the top left of the view stays there,
       unless at is given: then that picture point goes to the top left. */
    function zoomTo(z, at) {
      if (z === st.zoom && !at) return;
      var old = st.zoom;
      var ax = at ? at.x : Math.max(0, area.scrollLeft - MARGIN) / old;
      var ay = at ? at.y : Math.max(0, area.scrollTop - MARGIN) / old;
      st.zoom = z;
      if (z !== 1) st.back = z;
      layout();
      area.scrollLeft = ax ? Math.round(ax * z) + MARGIN : 0;
      area.scrollTop = ay ? Math.round(ay * z) + MARGIN : 0;
      if (st.tool === 'zoom') drawOpts();
    }
    /* the part of the picture the Magnifier would fill the view with: centred on the
       pointer, and moved, then cut, to stay inside the picture */
    function magRect(p) {
      var z = st.back;
      var w = Math.floor(area.clientWidth / z), h = Math.floor(area.clientHeight / z);
      var x = Math.max(0, Math.min(W() - w, Math.floor(p.x - w / 2)));
      var y = Math.max(0, Math.min(H() - h, Math.floor(p.y - h / 2)));
      return { x: x, y: y, w: Math.min(w, W() - x), h: Math.min(h, H() - y) };
    }
    /* at normal size the Magnifier shows that part as an inverted outline */
    function magHover(e) {
      if (st.tool !== 'zoom' || st.zoom !== 1) { magEl.style.display = 'none'; return; }
      var r = magRect(pointOf(e));
      magEl.style.left = r.x + 'px'; magEl.style.top = r.y + 'px';
      magEl.style.width = r.w + 'px'; magEl.style.height = r.h + 'px';
      magEl.style.display = 'block';
    }
    /* a click with the Magnifier zooms into the outlined part, or back to normal size */
    function magnify(p) {
      if (st.zoom !== 1) { zoomTo(1); return; }
      zoomTo(st.back, magRect(p));
    }
    function toggleGrid() { if (st.zoom < 4) return; st.grid = !st.grid; layout(); }
    function customZoom() {
      var u = ui();
      u.box('ptzoom:' + id, 'Custom Zoom', I + 'paint16.png', 250, 176, function (d, w) {
        var pick = st.zoom;
        d.appendChild(u.row(u.text('Current zoom:'), u.text(st.zoom * 100 + '%')));
        var g = el('fieldset', 'sh-group', d);
        el('legend', null, g, 'Zoom to');
        var list = el('div', 'pt-zooms', g);
        [1, 2, 4, 6, 8].forEach(function (z) {
          var l = el('label', 'sh-row', list), r = el('input', null, l);
          r.type = 'radio'; r.name = 'zoom' + id; r.checked = z === st.zoom;
          r.onchange = function () { pick = z; };
          l.appendChild(document.createTextNode(z * 100 + '%'));
        });
        d.appendChild(u.btnRow(u.button('OK', function () { WM.close(w); zoomTo(pick); }),
                               u.button('Cancel', function () { WM.close(w); })));
      });
    }
    /* The Thumbnail window shows the picture at normal size while the view is zoomed.
       When the picture is bigger than it, the part shown follows the scroll bars. */
    function toggleThumb() {
      if (st.thumb) { WM.close(st.thumb); return; }
      var tc = null;
      st.thumb = WM.open({
        id: 'ptthumb:' + id, title: 'Thumbnail', icon: I + 'paint16.png',
        x: parseInt(win.el.style.left, 10) + 90, y: parseInt(win.el.style.top, 10) + 90,
        width: 124, height: 126, resizable: false, dialog: true,
        onClose: function () { clearInterval(st.thumbTimer); st.thumb = null; },
        build: function (body) {
          var box = el('div', 'pt-thumb', body);
          tc = el('canvas', null, box);
          tc.width = 108; tc.height = 92;
        }
      });
      st.thumb.canvas = tc;
      st.thumbTimer = setInterval(thumbPaint, 150);
      thumbPaint();
    }
    function thumbPaint() {
      if (!st.thumb || !st.thumb.canvas) return;
      if (WM.list.indexOf(st.thumb) < 0) { clearInterval(st.thumbTimer); st.thumb = null; return; }
      var tc = st.thumb.canvas, g = tc.getContext('2d');
      var sw = Math.max(1, wrap.offsetWidth + MARGIN - area.clientWidth);
      var sh = Math.max(1, wrap.offsetHeight + MARGIN - area.clientHeight);
      var vx = Math.floor(Math.max(0, Math.min(1, area.scrollLeft / sw) * (W() - tc.width)));
      var vy = Math.floor(Math.max(0, Math.min(1, area.scrollTop / sh) * (H() - tc.height)));
      var cw = Math.min(tc.width, W()), ch = Math.min(tc.height, H());
      g.fillStyle = '#808080';
      g.fillRect(0, 0, tc.width, tc.height);
      g.drawImage(cv, vx, vy, cw, ch, 0, 0, cw, ch);
    }
    function dot(c, x, y, color, s) {
      c.fillStyle = color;
      var o = Math.floor((s - 1) / 2);
      c.fillRect(x - o, y - o, s, s);
    }
    /* Bresenham's line, stamped with a square of the given size */
    function line(c, x0, y0, x1, y1, color, s) {
      var dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx + dy;
      for (;;) {
        dot(c, x0, y0, color, s);
        if (x0 === x1 && y0 === y1) break;
        var e2 = 2 * err;
        if (e2 >= dy) { err += dy; x0 += sx; }
        if (e2 <= dx) { err += dx; y0 += sy; }
      }
    }
    function rect(c, x0, y0, x1, y1, color, s) {
      line(c, x0, y0, x1, y0, color, s); line(c, x1, y0, x1, y1, color, s);
      line(c, x1, y1, x0, y1, color, s); line(c, x0, y1, x0, y0, color, s);
    }
    /* the midpoint ellipse inside the box the two corners make */
    function ellipse(c, x0, y0, x1, y1, color, s) {
      var l = Math.min(x0, x1), r = Math.max(x0, x1), t = Math.min(y0, y1), b = Math.max(y0, y1);
      var a = (r - l) / 2, bb = (b - t) / 2, cx = (l + r) / 2, cy = (t + b) / 2;
      if (a < 0.5 || bb < 0.5) { line(c, l, t, r, b, color, s); return; }
      var steps = Math.max(16, Math.ceil(Math.PI * (a + bb) * 2));
      var px = null, py = null;
      for (var i = 0; i <= steps; i++) {
        var th = i / steps * Math.PI * 2;
        var x = Math.round(cx + a * Math.cos(th)), y = Math.round(cy + bb * Math.sin(th));
        if (px !== null) line(c, px, py, x, y, color, s); else dot(c, x, y, color, s);
        px = x; py = y;
      }
    }
    function hex(r, g, b) { return '#' + [r, g, b].map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('').toUpperCase(); }
    function flood(x, y, color) {
      var img = ctx.getImageData(0, 0, W(), H()), d = img.data, w = W(), h = H();
      var i0 = (y * w + x) * 4, tr = d[i0], tg = d[i0 + 1], tb = d[i0 + 2];
      var fr = parseInt(color.slice(1, 3), 16), fg = parseInt(color.slice(3, 5), 16), fb = parseInt(color.slice(5, 7), 16);
      if (tr === fr && tg === fg && tb === fb) return;
      var stack = [[x, y]];
      function same(i) { return d[i] === tr && d[i + 1] === tg && d[i + 2] === tb; }
      while (stack.length) {
        var p = stack.pop(), px = p[0], py = p[1];
        var i = (py * w + px) * 4;
        while (px >= 0 && same(i)) { px--; i -= 4; }
        px++; i += 4;
        var up = false, down = false;
        while (px < w && same(i)) {
          d[i] = fr; d[i + 1] = fg; d[i + 2] = fb; d[i + 3] = 255;
          if (py > 0) { var u = i - w * 4; if (same(u)) { if (!up) { stack.push([px, py - 1]); up = true; } } else up = false; }
          if (py < h - 1) { var dn = i + w * 4; if (same(dn)) { if (!down) { stack.push([px, py + 1]); down = true; } } else down = false; }
          px++; i += 4;
        }
      }
      ctx.putImageData(img, 0, 0);
    }
    function pointOf(e) {
      var r = cv.getBoundingClientRect();
      return { x: Math.floor((e.clientX - r.left) / r.width * W()), y: Math.floor((e.clientY - r.top) / r.height * H()) };
    }
    /* Pick Color and the Magnifier hand back to the tool before them once used */
    function setTool(t) {
      if (t !== 'pick' && t !== 'zoom') st.prev = t;
      st.tool = t;
      Object.keys(toolEls).forEach(function (k) { toolEls[k].classList.toggle('on', k === t); });
      magEl.style.display = 'none';
      drawOpts();
    }
    function drawOpts() {
      optsEl.innerHTML = '';
      if (st.tool === 'zoom') {
        MAGS.forEach(function (m) {
          var o = el('div', 'pt-opt pt-magopt' + (st.zoom === m ? ' on' : ''), optsEl, m + 'x');
          o.onmousedown = function (ev) { ev.preventDefault(); zoomTo(m); };
        });
        return;
      }
      var list = SIZES[st.tool];
      if (!list) return;
      list.forEach(function (sz) {
        var o = el('div', 'pt-opt' + (st.size[st.tool] === sz ? ' on' : ''), optsEl);
        var bar = el('i', null, o);
        bar.style.height = Math.min(sz, 10) + 'px';
        bar.style.width = st.tool === 'eraser' ? Math.min(sz, 10) + 'px' : '26px';
        o.onmousedown = function (ev) { ev.preventDefault(); st.size[st.tool] = sz; drawOpts(); };
      });
    }
    function paintColors() {
      curBox.querySelector('.pt-fg').style.background = st.fg;
      curBox.querySelector('.pt-bg').style.background = st.bg;
    }

    /* the strokes: pressing starts one, moving draws, releasing ends it */
    function down(e) {
      if (e.button !== 0 && e.button !== 2) return;
      e.preventDefault();
      var right = e.button === 2, col = right ? st.bg : st.fg;
      var p = pointOf(e), last = p, t = st.tool, spray = null;
      if (t === 'zoom') { magnify(p); setTool(st.prev); return; }
      if (t === 'pick') {
        var px = ctx.getImageData(Math.max(0, Math.min(W() - 1, p.x)), Math.max(0, Math.min(H() - 1, p.y)), 1, 1).data;
        if (right) st.bg = hex(px[0], px[1], px[2]); else st.fg = hex(px[0], px[1], px[2]);
        paintColors(); setTool(st.prev); return;
      }
      snap();
      st.dirty = true;
      if (t === 'fill') { if (p.x >= 0 && p.y >= 0 && p.x < W() && p.y < H()) flood(p.x, p.y, col); return; }
      if (t === 'pencil') dot(ctx, p.x, p.y, col, 1);
      if (t === 'brush') dot(ctx, p.x, p.y, col, st.size.brush + 1);
      if (t === 'eraser') dot(ctx, p.x, p.y, st.bg, st.size.eraser);
      if (t === 'airbrush') {
        var sprayAt = p;
        spray = setInterval(function () {
          var r = st.size.airbrush;
          for (var k = 0; k < r * 2; k++) {
            var ang = Math.random() * Math.PI * 2, dist = Math.random() * r;
            dot(ctx, Math.round(sprayAt.x + Math.cos(ang) * dist), Math.round(sprayAt.y + Math.sin(ang) * dist), col, 1);
          }
        }, 30);
        down.setSpray = function (q) { sprayAt = q; };
      }
      function move(e2) {
        var q = pointOf(e2);
        statusXY.textContent = q.x + ',' + q.y;
        if (t === 'pencil') line(ctx, last.x, last.y, q.x, q.y, col, 1);
        else if (t === 'brush') line(ctx, last.x, last.y, q.x, q.y, col, st.size.brush + 1);
        else if (t === 'eraser') line(ctx, last.x, last.y, q.x, q.y, st.bg, st.size.eraser);
        else if (t === 'airbrush') down.setSpray(q);
        else if (t === 'line' || t === 'rect' || t === 'ellipse') {
          octx.clearRect(0, 0, W(), H());
          var s = st.size[t];
          if (t === 'line') line(octx, p.x, p.y, q.x, q.y, col, s);
          if (t === 'rect') rect(octx, p.x, p.y, q.x, q.y, col, s);
          if (t === 'ellipse') ellipse(octx, p.x, p.y, q.x, q.y, col, s);
        }
        last = q;
      }
      function up(e3) {
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
        if (spray) clearInterval(spray);
        var q = pointOf(e3), s = st.size[t];
        octx.clearRect(0, 0, W(), H());
        if (t === 'line') line(ctx, p.x, p.y, q.x, q.y, col, s);
        if (t === 'rect') rect(ctx, p.x, p.y, q.x, q.y, col, s);
        if (t === 'ellipse') ellipse(ctx, p.x, p.y, q.x, q.y, col, s);
      }
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    }

    /* ---- files ---- */
    function load(n, p) {
      st.file = n; st.path = p; st.undo = []; st.redo = []; st.dirty = false;
      if (!n || n.empty) { setSize(400, 300, true); title(); return; }
      if (!n.src) {
        dialog.error('Citrouille Paint', 'Citrouille Paint cannot read this file.' + '\n' +
               'This is not a valid bitmap file, or its format is not currently supported.');
        st.file = null; st.path = null; setSize(400, 300, true); title(); return;
      }
      var img = new Image();
      img.onload = function () {
        cv.width = ov.width = img.naturalWidth; cv.height = ov.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);
        layout(); title();
      };
      img.onerror = function () { dialog.error('Citrouille Paint', 'Citrouille Paint cannot read this file.'); };
      img.src = n.src;
      title();
    }
    function picture() {
      try { return cv.toDataURL('image/png'); }
      catch (e) { return null; }      /* a picture opened straight off disk may not be readable back */
    }
    function save(after) {
      var url = picture();
      if (!url) { dialog.error('Citrouille Paint', 'Citrouille Paint cannot save this picture.'); return; }
      var t = FS.saveTarget(st.path);
      if (!t) { saveAs(after); return; }
      st.file = t;
      st.file.src = url;
      st.file.size = Math.max(1, Math.ceil((W() * H() * 3 + 54) / 1024));
      delete st.file.empty;
      st.dirty = false;
      EXPLORERS.refreshAll();
      if (after) after();
    }
    function saveAs(after) {
      APPS.fileDialog({
        mode: 'save', path: st.path ? FS.parentPath(st.path) : 'C:\\My Documents\\My Pictures',
        name: st.file ? st.file.name : 'untitled.bmp', exts: ['bmp'], kind: '24-bit Bitmap', defExt: 'bmp',
        onPick: function (existing, full) {
          var name = full.split('\\').pop(), dir = FS.parentPath(full), target = existing;
          if (!target) {
            target = FS.file(name, FS.extOf(name) || 'bmp', 1);
            if (!FS.add(dir, target)) { dialog.error('Save As', 'Cannot write to ' + dir + '.'); return; }
          }
          st.file = target; st.path = dir + '\\' + target.name;
          save(after);
          title();
        }
      });
    }
    function guard(go) {
      if (!st.dirty) { go(); return; }
      dialog.warning('Citrouille Paint', 'Save changes to ' + (st.file ? st.file.name : 'untitled') + '?',
             { buttons: ['Yes', 'No', 'Cancel'], onPick: function (a) {
               if (a === 'Cancel') return;
               if (a === 'No') { go(); return; }
               save(go);
             } });
    }
    function wallpaper(mode) {
      var url = picture();
      if (!url) { dialog.error('Citrouille Paint', 'Citrouille Paint cannot set this picture as the wallpaper.'); return; }
      var d = document.getElementById('desktop');
      d.style.backgroundImage = 'url("' + url + '")';
      d.style.backgroundRepeat = mode === 'tile' ? 'repeat' : 'no-repeat';
      d.style.backgroundPosition = mode === 'tile' ? '0 0' : 'center';
      d.style.backgroundSize = 'auto';
    }

    /* ---- the Image and Colors menus ---- */
    function transform(kind) {
      snap(); st.dirty = true;
      var t = document.createElement('canvas'), w = W(), h = H(), g;
      t.width = w; t.height = h; t.getContext('2d').drawImage(cv, 0, 0);
      if (kind === 'flipH' || kind === 'flipV' || kind === 'rot180') {
        ctx.save();
        ctx.translate(kind !== 'flipV' ? w : 0, kind !== 'flipH' ? h : 0);
        ctx.scale(kind !== 'flipV' ? -1 : 1, kind !== 'flipH' ? -1 : 1);
        ctx.drawImage(t, 0, 0); ctx.restore();
        return;
      }
      cv.width = ov.width = h; cv.height = ov.height = w;
      g = ctx;
      g.save();
      if (kind === 'rot90') { g.translate(h, 0); g.rotate(Math.PI / 2); }
      else { g.translate(0, w); g.rotate(-Math.PI / 2); }
      g.drawImage(t, 0, 0); g.restore();
      layout();
    }
    function flipDialog() {
      var u = ui();
      u.box('ptflip:' + id, 'Flip and Rotate', I + 'paint16.png', 260, 200, function (d, w) {
        var g = el('fieldset', 'sh-group', d); el('legend', null, g, 'Flip or rotate');
        var choice = 'flipH';
        [['flipH', 'Flip horizontal'], ['flipV', 'Flip vertical'], ['rot90', 'Rotate by angle 90\u00B0'],
         ['rot180', 'Rotate by angle 180\u00B0'], ['rot270', 'Rotate by angle 270\u00B0']].forEach(function (o, i) {
          var l = el('label', 'sh-row', g), r = el('input', null, l);
          r.type = 'radio'; r.name = 'flip' + id; r.checked = i === 0;
          r.onchange = function () { choice = o[0]; };
          l.appendChild(document.createTextNode(o[1]));
        });
        d.appendChild(u.btnRow(u.button('OK', function () { WM.close(w); transform(choice); }),
                               u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function attributes() {
      var u = ui();
      u.box('ptattr:' + id, 'Attributes', I + 'paint16.png', 250, 150, function (d, w) {
        var fw = u.field(String(W())), fh = u.field(String(H()));
        fw.style.width = fh.style.width = '60px';
        d.appendChild(u.row(u.text('Width:'), fw, u.text('Height:'), fh));
        d.appendChild(u.text('Units: Pixels'));
        d.appendChild(u.btnRow(u.button('OK', function () {
          var nw = parseInt(fw.value, 10), nh = parseInt(fh.value, 10);
          if (!(nw > 0 && nh > 0 && nw <= 2000 && nh <= 2000)) {
            dialog.warning('Citrouille Paint', 'Please enter a whole number between 1 and 2000.');
            return;
          }
          WM.close(w); snap(); st.dirty = true; setSize(nw, nh);
        }), u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function clearImage() { snap(); st.dirty = true; ctx.fillStyle = st.bg; ctx.fillRect(0, 0, W(), H()); }
    function newPic() { guard(function () { load(null, null); }); }
    function openPic() {
      guard(function () {
        APPS.fileDialog({ mode: 'open', path: st.path ? FS.parentPath(st.path) : 'C:\\My Documents\\My Pictures',
          exts: PICTURES, kind: 'Pictures', onPick: function (n, full) { load(n, full); } });
      });
    }
    /* The keys the menus list, which work wherever the window's focus is. Ctrl+T, for
       the Tool Box, never arrives in a browser, which keeps it for a new tab. */
    function keys(e) {
      /* Repeat is F4, as Paint had it until Windows XP moved it to Ctrl+Y */
      if (e.key === 'F4' && !e.ctrlKey && !e.altKey && !e.shiftKey) { repeat(); return true; }
      if (!e.ctrlKey || e.altKey) return false;
      var k = e.key.toLowerCase(), fn = null;
      if (e.shiftKey) { if (k === 'n') fn = clearImage; }
      else fn = { n: embed ? null : newPic, o: embed ? null : openPic, s: function () { if (embed) update(); else save(); },
                  p: function () { APPS.noPrinter('Citrouille Paint'); },
                  z: undo, r: flipDialog, i: invert, e: attributes, g: toggleGrid,
                  t: function () { bar('pt-notools'); }, l: function () { bar('pt-nocolors'); },
                  pageup: function () { zoomTo(1); }, pagedown: function () { zoomTo(4); } }[k];
      if (!fn) return false;
      fn();
      return true;
    }
    /* View's Tool Box, Color Box and Status Bar each show or hide a part of the window */
    function bar(cls) { win.el.classList.toggle(cls); }
    function barShown(cls) { return !win.el.classList.contains(cls); }
    /* editing a picture that sits in a document: Update Document puts it back there,
       and Save Copy As writes it to a file without taking it out of the document */
    function update() {
      var url = picture();
      if (!url) { dialog.error('Citrouille Paint', 'Citrouille Paint cannot update ' + embed.doc + '.'); return; }
      embed.onUpdate(url);
      st.dirty = false;
    }
    function saveCopy() {
      APPS.fileDialog({
        mode: 'save', path: 'C:\\My Documents\\My Pictures', name: 'untitled.bmp',
        exts: ['bmp'], kind: '24-bit Bitmap', defExt: 'bmp',
        onPick: function (existing, full) {
          var url = picture();
          if (!url) { dialog.error('Citrouille Paint', 'Citrouille Paint cannot save this picture.'); return; }
          var dir = FS.parentPath(full), target = existing;
          if (!target) {
            target = FS.file(full.split('\\').pop(), 'bmp', 1);
            if (!FS.add(dir, target)) { dialog.error('Save Copy As', 'Cannot write to ' + dir + '.'); return; }
          }
          target.src = url;
          target.size = Math.max(1, Math.ceil((W() * H() * 3 + 54) / 1024));
          delete target.empty;
          EXPLORERS.refreshAll();
        }
      });
    }
    function invert() {
      snap(); st.dirty = true;
      var img = ctx.getImageData(0, 0, W(), H()), d = img.data;
      for (var i = 0; i < d.length; i += 4) { d[i] = 255 - d[i]; d[i + 1] = 255 - d[i + 1]; d[i + 2] = 255 - d[i + 2]; }
      ctx.putImageData(img, 0, 0);
    }
    /* Colours, Edit Colours, or a double click on a box of the Colour Box: the colour
       dialog, opened on the box's colour. OK puts the colour in that box and makes it the
       foreground colour. */
    function editColors(i) {
      var at = i == null ? st.swatch : i;
      colourDialog({ id: 'ptcol:' + id, title: 'Edit Colours', icon: I + 'paint16.png',
        colour: i == null ? st.fg : st.palette[at],
        onOK: function (c) {
          st.palette[at] = c; swatchEls[at].style.background = c;
          st.fg = c; st.swatch = at; paintColors();
        } });
    }

    win = WM.open({
      id: id, app: 'paint', title: 'untitled - Citrouille Paint', icon: I + 'paint16.png',
      width: 600, height: 440, minWidth: 320, minHeight: 240,
      menu: [
        { label: '&File', items: function () { return embed ? [
          { label: '&Update Document', key: 'Ctrl+S', action: update },
          { label: 'Save Copy &As...', action: saveCopy },
          '-',
          { label: '&Print...', key: 'Ctrl+P', action: function () { APPS.noPrinter('Citrouille Paint'); } },
          '-',
          { label: 'Set As &Wallpaper (Tiled)', action: function () { wallpaper('tile'); } },
          { label: 'Set As Wa&llpaper (Centred)', action: function () { wallpaper('center'); } },
          '-',
          { label: 'E&xit && Return to ' + String(embed.doc).replace(/&/g, '&&'), action: function () { WM.close(win); } }
        ] : [
          { label: '&New', key: 'Ctrl+N', action: newPic },
          { label: '&Open...', key: 'Ctrl+O', action: openPic },
          { label: '&Save', key: 'Ctrl+S', action: function () { save(); } },
          { label: 'Save &As...', action: function () { saveAs(); } },
          '-',
          { label: '&Print...', key: 'Ctrl+P', action: function () { APPS.noPrinter('Citrouille Paint'); } },
          '-',
          { label: 'Set As &Wallpaper (Tiled)', action: function () { wallpaper('tile'); } },
          { label: 'Set As Wa&llpaper (Centred)', action: function () { wallpaper('center'); } },
          '-',
          { label: 'E&xit', key: 'Alt+F4', action: function () { WM.close(win); } }
        ]; } },
        { label: '&Edit', items: function () { return [
          { label: '&Undo', key: 'Ctrl+Z', disabled: !st.undo.length, action: undo },
          { label: '&Repeat', key: 'F4', disabled: !st.redo.length, action: repeat }
        ]; } },
        { label: '&View', items: function () { return [
          { label: '&Tool Box', key: 'Ctrl+T', checked: barShown('pt-notools'), action: function () { bar('pt-notools'); } },
          { label: '&Colour Box', key: 'Ctrl+L', checked: barShown('pt-nocolors'), action: function () { bar('pt-nocolors'); } },
          { label: '&Status Bar', checked: barShown('pt-nostatus'), action: function () { bar('pt-nostatus'); } },
          '-',
          { label: '&Zoom', items: [
            { label: '&Normal Size', key: 'Ctrl+PgUp', disabled: st.zoom === 1, action: function () { zoomTo(1); } },
            { label: '&Large Size', key: 'Ctrl+PgDn', disabled: st.zoom === 4, action: function () { zoomTo(4); } },
            { label: 'C&ustom...', action: customZoom },
            '-',
            { label: 'Show &Grid', key: 'Ctrl+G', disabled: st.zoom < 4, checked: st.grid, action: toggleGrid },
            { label: 'Show T&humbnail', checked: !!st.thumb, action: toggleThumb }
          ] }
        ]; } },
        { label: '&Image', items: [
          { label: '&Flip/Rotate...', key: 'Ctrl+R', action: flipDialog },
          { label: '&Invert Colours', key: 'Ctrl+I', action: invert },
          { label: '&Attributes...', key: 'Ctrl+E', action: attributes },
          { label: '&Clear Image', key: 'Ctrl+Shft+N', action: clearImage }
        ] },
        { label: '&Colours', items: [{ label: '&Edit Colours...', action: function () { editColors(); } }] },
        { label: '&Help', items: [
          { label: '&Help Topics', action: function () { APPS.helpTopics('paint'); } },
          '-',
          { label: '&About Citrouille Paint', action: function () {
            dialog.quiet('About Citrouille Paint', 'Citrouille Paint' + '\n' + 'Citrouille Tarte 2000'); } }
        ] }
      ],
      onClose: function (w) {
        /* a picture in a document goes back into it on the way out */
        if (embed && st.dirty) update();
        if (!embed && st.dirty && !w.closing) {
          w.closing = true;
          guard(function () { st.dirty = false; WM.close(w); });
          setTimeout(function () { w.closing = false; }, 0);
          return false;
        }
        if (st.thumb) WM.close(st.thumb);
      },
      build: function (body) {
        injectCss();
        var wrapAll = el('div', 'pt-wrap', body);
        wrapAll.tabIndex = 0;
        wrapAll.addEventListener('mousedown', function () { setTimeout(function () { wrapAll.focus(); }, 0); });
        var main = el('div', 'pt-main', wrapAll);
        var tools = el('div', 'pt-tools', main);
        var grid = el('div', 'pt-grid', tools);
        TOOLS.forEach(function (t) {
          var b = el('button', 'pt-tool', grid);
          b.style.backgroundImage = 'url(' + GL + 'tool-' + t[0] + '.png)';
          b.setAttribute('data-tip', t[1]);
          b.onmousedown = function (e) { e.preventDefault(); setTool(t[0]); };
          toolEls[t[0]] = b;
        });
        optsEl = el('div', 'pt-opts', tools);
        area = el('div', 'pt-area', main);
        wrap = el('div', 'pt-canvas', area);
        cv = el('canvas', null, wrap); ov = el('canvas', 'pt-over', wrap);
        gridEl = el('div', 'pt-gridlines', wrap);
        magEl = el('div', 'pt-magbox', wrap);
        cv.width = ov.width = 400; cv.height = ov.height = 300;
        ctx = cv.getContext('2d', { willReadFrequently: true }); octx = ov.getContext('2d');
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, 400, 300);
        ov.addEventListener('mousedown', down);
        ov.addEventListener('contextmenu', function (e) { e.preventDefault(); e.stopPropagation(); });
        ov.addEventListener('mousemove', function (e) { var q = pointOf(e); statusXY.textContent = q.x + ',' + q.y; magHover(e); });
        ov.addEventListener('mouseleave', function () { statusXY.textContent = ''; magEl.style.display = 'none'; });
        var colors = el('div', 'pt-colors', wrapAll);
        curBox = el('div', 'pt-cur', colors);
        el('div', 'pt-bg', curBox); el('div', 'pt-fg', curBox);
        var sws = el('div', 'pt-swatches', colors);
        st.palette.forEach(function (c, i) {
          var sw = el('div', 'pt-sw', sws);
          sw.style.background = c;
          sw.onmousedown = function (e) {
            e.preventDefault();
            if (e.button === 2) st.bg = st.palette[i]; else { st.fg = st.palette[i]; st.swatch = i; }
            paintColors();
          };
          sw.ondblclick = function (e) { if (e.button === 0) editColors(i); };
          sw.oncontextmenu = function (e) { e.preventDefault(); e.stopPropagation(); };
          swatchEls.push(sw);
        });
        var sb = el('div', 'statusbar pt-status', wrapAll);
        el('span', 'grow', sb, 'For Help, click Help Topics on the Help Menu.');
        statusXY = el('span', 'pt-xy', sb, '');
        setTool('pencil');
        paintColors();
        layout();
      }
    });
    win.accel = keys;
    if (node) load(node, path);
    return win;
  }

  /* ================= Taperlettre ================= */

  /* Citrouille's word processor, in the cut-down form that comes with the system: a
     toolbar, a format bar, a ruler, and a page that keeps fonts, sizes, bold, cunaric,
     underline, alignment and bullets. Its documents are .doc files. */
  var taperCount = 0;
  /* Each font comes in the sizes WordPad offers any TrueType font, in points, and any
     other size from 1 to 1638 can be typed into the size box. The screen is 96 dots to the
     inch and a point is 1/72 of an inch, so a size is drawn pt * 96 / 72 pixels high,
     rounded: 8 pt is the 11 px the rest of the machine is set in. A pixel font is sharp
     only at its own pixel size, so the family a piece of text is set in follows its size:
     "Citrouille UI 21" is Tahoma at 16 pt, which the machine shows as Loxbury. The size
     each of the first two fonts was first made in keeps the plain family name
     (css/fonts.css), and the others are in css/font-sizes.css. */
  var SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48, 72];
  /* name is what the machine shows; the real font each was traced from is named in
     tools/build-fonts.ps1. px is the size that has the plain family name, 0 for a font
     whose every size is numbered. New fonts are added at the end: a format holds an index
     into this list, so none may move. */
  var FONTS = [
    { name: 'Loxbury', css: 'Citrouille UI', px: 11, generic: 'sans-serif', file: 'loxbury.ttf' },
    { name: 'Citrouille Mono', css: 'Citrouille Mono', px: 12, generic: 'monospace', file: 'citmono.ttf' },
    { name: 'Arial', css: 'Citrouille Arial', px: 0, generic: 'sans-serif', file: 'arial.ttf' },
    { name: 'Arial Black', css: 'Citrouille Arial Black', px: 0, generic: 'sans-serif', file: 'ariblk.ttf' },
    { name: 'Verdana', css: 'Citrouille Verdana', px: 0, generic: 'sans-serif', file: 'verdana.ttf' },
    { name: 'Impact', css: 'Citrouille Impact', px: 0, generic: 'sans-serif', file: 'impact.ttf' },
    { name: 'Courier New', css: 'Citrouille Courier New', px: 0, generic: 'monospace', file: 'cour.ttf' },
    { name: 'Lucida Console', css: 'Citrouille Lucida Console', px: 0, generic: 'monospace', file: 'lucon.ttf' },
    { name: 'Times New Curan', css: 'Citrouille Times New Curan', px: 0, generic: 'serif', file: 'times.ttf' },
    { name: 'Giorgia', css: 'Citrouille Giorgia', px: 0, generic: 'serif', file: 'giorgia.ttf' },
    { name: 'Valdino Linetype', css: 'Citrouille Valdino Linetype', px: 0, generic: 'serif', file: 'valdino.ttf' },
    { name: 'Lucida Sans Universal', css: 'Citrouille Lucida Sans Universal', px: 0, generic: 'sans-serif', file: 'l_10646.ttf' },
    { name: 'Citdings', css: 'Citrouille Citdings', px: 0, generic: 'sans-serif', file: 'citdings.ttf' },
    { name: 'Citrouille Sans Serif', css: 'Citrouille Sans Serif', px: 0, generic: 'sans-serif', file: 'citsans.ttf' },
    { name: 'Comic Sans CT', css: 'Citrouille Comic Sans CT', px: 0, generic: 'sans-serif', file: 'comic.ttf' },
    { name: 'Trebuchet CT', css: 'Citrouille Trebuchet CT', px: 0, generic: 'sans-serif', file: 'trebuc.ttf' },
    { name: 'Symbol', css: 'Citrouille Symbol', px: 0, generic: 'sans-serif', file: 'symbol.ttf' },
    { name: 'Webdings', css: 'Citrouille Webdings', px: 0, generic: 'sans-serif', file: 'webdings.ttf' },
    { name: 'Marlett', css: 'Citrouille Marlett', px: 0, generic: 'sans-serif', file: 'marlett.ttf' }
  ];
  /* the fonts in the order WordPad lists them, which is alphabetical */
  function fontNames() {
    return FONTS.map(function (f) { return f.name; }).sort(function (a, b) {
      a = a.toLowerCase(); b = b.toLowerCase();
      return a < b ? -1 : a > b ? 1 : 0;
    });
  }
  function ptToPx(pt) { return Math.round(pt * 96 / 72); }
  /* the pixel sizes tools/build-fonts.ps1 builds: every one from 4 to 48, and the listed
     sizes above that */
  function hasPixelFont(px) { return px >= 4 && px <= 48 || px === 64 || px === 80 || px === 96; }
  /* The families that draw a font at a size. A size with no pixel font of its own is drawn
     from the installed outline ("Citrouille UI Scalable" is Tahoma itself), which the page
     cuts to whole pixels with its alias filter; above 36 pt that comes out close to what
     GDI draws without smoothing. A machine without the outline gets the next larger pixel
     font, stretched and cut the same way. */
  function familiesAt(f, pt) { return familiesAtPx(f, ptToPx(pt)); }
  /* the same for a size given in pixels, which is what Display's Appearance holds */
  function familiesAtPx(f, px) {
    if (px === f.px) return '"' + f.css + '", ' + uiAt(px, f) + f.generic;
    if (hasPixelFont(px)) return '"' + f.css + ' ' + px + '", ' + uiAt(px, f) + f.generic;
    var near = px < 4 ? 4 : px < 64 ? 64 : px < 80 ? 80 : 96;
    return '"' + f.css + ' Scalable", "' + f.css + ' ' + near + '", ' + uiAt(near, f) + f.generic;
  }
  /* What draws a character the font itself has no glyph for: the UI font at the same size,
     which also holds the runes, the Japanese and the currency signs (css/script-fonts.css).
     It comes straight after the font, so a character the font does have is never drawn
     from it. Loxbury needs no entry because it is that family. */
  function uiAt(px, f) {
    if (f.css === 'Citrouille UI') return '';
    return '"Citrouille UI' + (px === 11 ? '' : ' ' + px) + '", ';
  }
  /* a size the way WordPad shows it, to the nearest half point: "13" or "10.5" */
  function ptLabel(pt) {
    var halves = Math.floor((Math.round(pt * 20) + 5) / 10);
    return halves % 2 ? (halves / 2).toFixed(1) : String(halves / 2);
  }
  /* The size box read the way WordPad reads it: a number of points, decimals allowed,
     kept as whole twentieths of a point (twips). -1 is a blank box, which changes nothing,
     and -2 is something that is not a number. */
  function twipsOf(text) {
    var s = String(text).replace(/^[ \t]+|[ \t]+$/g, '');
    if (!s) return -1;
    if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)) return -2;
    var d = parseFloat(s);
    return d < 0 ? 0 : Math.floor(d * 20);
  }
  /* WordPad takes 20 to 32760 twips, which is 1 to 1638 points */
  function twipsOk(tw) { return tw >= 20 && tw <= 32760; }

  /* what Taperlettre last copied, text and markup, so a paste brings the formats back */
  var tlClip = null;
  function taperlettre(node, path) {
    taperCount++;
    var id = 'taper:' + taperCount;
    var st = { file: null, path: null, dirty: false, find: '' };
    var ed, win, fontCombo, sizeCombo, saved = null;
    /* a font or size picked with nothing selected waits at the caret for what is typed */
    var pending = null;

    function name() { return st.file ? st.file.name : 'Document'; }
    function title() { WM.setTitle(win, name() + ' - Taperlettre'); }
    function focusEd() { ed.focus(); if (saved) { var s = window.getSelection(); s.removeAllRanges(); s.addRange(saved); } }
    function keepSel() {
      var s = window.getSelection();
      if (s.rangeCount && ed.contains(s.anchorNode)) saved = s.getRangeAt(0).cloneRange();
    }
    function cmd(c, v) {
      focusEd();
      if (c !== 'selectAll') pushUndo();
      inCmd = true;
      document.execCommand(c, false, v == null ? null : v);
      inCmd = false;
      st.dirty = true;
      keepSel();
      layoutTabs();
    }
    function selectedText() { var s = window.getSelection(); return s.rangeCount && ed.contains(s.anchorNode) ? s.toString() : ''; }
    function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
    function clean(html) { return String(html).replace(/<\s*\/?\s*(script|iframe|object|embed|style)[^>]*>/gi, '').replace(/\son\w+="[^"]*"/gi, ''); }

    /* ---- undo ---- */
    /* The page keeps its own undo stack of whole-page snapshots, since the browser's list
       knows nothing of the indents, tab stops and object sizes set by changing the page's
       markup directly, nor of font changes made the same way. A snapshot is the page's
       markup and where the selection was, taken before each change; typing and deleting
       share one snapshot for a run of the same kind. */
    var undoStack = [], redoStack = [], typingRun = null, noPush = 0, inCmd = false;
    function pathOf(n) {
      var p = [];
      while (n && n !== ed) { p.unshift(Array.prototype.indexOf.call(n.parentNode.childNodes, n)); n = n.parentNode; }
      return p;
    }
    function nodeAt(p) { var n = ed; for (var i = 0; i < p.length && n; i++) n = n.childNodes[p[i]]; return n; }
    function nodeLen(n) { return n.nodeType === 3 ? n.length : n.childNodes.length; }
    /* the selection in the page, or the one kept while a dialog or the ruler has the keyboard */
    function curRange() {
      var s = window.getSelection();
      if (s.rangeCount && ed.contains(s.anchorNode)) return s.getRangeAt(0);
      return saved;
    }
    function snapshot() {
      var r = curRange();
      return { html: ed.innerHTML, sel: r ? { a: pathOf(r.startContainer), ao: r.startOffset, f: pathOf(r.endContainer), fo: r.endOffset } : null };
    }
    function pushSnap(sn) {
      undoStack.push(sn);
      if (undoStack.length > 60) undoStack.shift();
      redoStack.length = 0;
      typingRun = null;
    }
    function pushUndo() { if (!noPush) pushSnap(snapshot()); }
    /* one undo step for everything done inside fn */
    function asOneStep(fn) { pushUndo(); noPush++; try { fn(); } finally { noPush--; } }
    function restore(sn) {
      ed.innerHTML = sn.html;
      pending = null; saved = null; setObj(null);
      ed.focus();
      if (sn.sel) {
        try {
          var a = nodeAt(sn.sel.a), f = nodeAt(sn.sel.f), r = document.createRange(), s = window.getSelection();
          r.setStart(a, Math.min(sn.sel.ao, nodeLen(a)));
          r.setEnd(f, Math.min(sn.sel.fo, nodeLen(f)));
          s.removeAllRanges();
          s.addRange(r);
        } catch (x) { /* a selection that no longer exists is left to the browser */ }
      }
      keepSel();
      st.dirty = true;
      typingRun = null;
      syncBar();
      syncObj();
    }
    function undo() { if (!undoStack.length) return; redoStack.push(snapshot()); restore(undoStack.pop()); }
    function redo() { if (!redoStack.length) return; undoStack.push(snapshot()); restore(redoStack.pop()); }

    /* ---- paragraphs: indents and tab stops ---- */
    /* The ruler and the page count in the ruler's own pixels, 72 to the inch. A paragraph
       holds its indents as inline margins and text-indent, and its tab stops as
       data-tabs, a list of pixel positions from the left of the text. In a bulleted
       paragraph the text sits at its left indent and the bullet hangs 24px before it. */
    var IN = 72, SNAP = IN / 16, TAB_DEF = IN / 2, LI_L = 24;
    var BSEL = 'p,li,div,h1,h2,h3,h4,h5,h6,blockquote,pre';
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function snapPx(x) { return Math.round(Math.round(x / SNAP) * SNAP); }
    function scaleK() {
      var sr = document.getElementById('screen').getBoundingClientRect();
      return sr.width / SCREEN.w || 1;
    }
    /* the width of the text on the page, which the right indent and the ruler's end count from */
    function textW() { var w = ed.clientWidth - 12; return w > 60 ? w : 504; }
    /* a measurement shown in inches, and one typed in inches, centimetres, millimetres,
       points or picas; blank is null and anything else that is not a number is NaN */
    function showInches(px) { return String(Math.round(px / IN * 100) / 100) + '"'; }
    function parseMeasure(t) {
      t = String(t).replace(/^\s+|\s+$/g, '');
      if (!t) return null;
      var m = /^(-?\d*[.,]?\d+|-?\d+[.,]?)\s*("|in|inch|inches|cm|mm|pt|pi|pica)?$/i.exec(t);
      if (!m) return NaN;
      var v = parseFloat(m[1].replace(',', '.')), u = (m[2] || '"').toLowerCase();
      if (u === 'cm') v /= 2.54; else if (u === 'mm') v /= 25.4; else if (u === 'pt') v /= 72;
      else if (u === 'pi' || u === 'pica') v /= 6;
      return Math.round(v * IN);
    }
    function blocksIn(r) {
      var out = [], all = ed.querySelectorAll(BSEL), i;
      if (!r) return out;
      for (i = 0; i < all.length; i++) {
        var b = all[i];
        if (b.querySelector(BSEL) || b.closest('.tl-obj')) continue;
        if (r.intersectsNode(b)) out.push(b);
      }
      if (!out.length) {
        var n = r.startContainer === ed ? ed.childNodes[Math.min(r.startOffset, ed.childNodes.length - 1)] : null;
        if (n && n.nodeType === 1) { var q = n.matches(BSEL) ? n : n.querySelector(BSEL); if (q && !q.querySelector(BSEL)) out.push(q); }
      }
      /* a selection that stops at the very start of a paragraph does not take that paragraph in */
      if (out.length > 1 && !r.collapsed) {
        var pre = document.createRange();
        pre.selectNodeContents(out[out.length - 1]);
        pre.setEnd(r.endContainer, r.endOffset);
        if (pre.toString() === '' && !pre.cloneContents().querySelector('.tl-obj')) out.pop();
      }
      return out;
    }
    /* the paragraphs the caret or selection is in; an empty page counts as its first paragraph */
    function blocksNow() {
      var bl = blocksIn(curRange());
      if (!bl.length) { var f = ed.querySelector(BSEL); if (f && !f.querySelector(BSEL)) bl = [f]; }
      return bl;
    }
    function fmtOf(b) {
      var cs = getComputedStyle(b), li = b.nodeName === 'LI';
      var tabs = (b.getAttribute('data-tabs') || '').split(',').map(Number).filter(function (n) { return n > 0; });
      tabs.sort(function (a, c) { return a - c; });
      return { li: li, L: Math.round(parseFloat(cs.marginLeft)) || 0, R: Math.round(parseFloat(cs.marginRight)) || 0,
               F: li ? 0 : Math.round(parseFloat(cs.textIndent)) || 0, tabs: tabs };
    }
    /* the first line's own position, from the left of the text */
    function firstOf(f) { return f.li ? f.L - LI_L : f.L + f.F; }
    /* a value is held to the text's width only when it was changed, so what was set at a
       wide size stays in the paragraph while the window is narrow */
    function clampFmt(f, o) {
      var W = textW(), minL = f.li ? LI_L : 0;
      if (f.L !== o.L) f.L = Math.round(clamp(f.L, minL, Math.max(minL, W - 9)));
      if (f.R !== o.R) f.R = Math.round(clamp(f.R, 0, Math.max(0, W - 9 - f.L)));
      if (f.li) f.F = 0; else if (f.F !== o.F) f.F = Math.round(clamp(f.F, -f.L, Math.max(-f.L, W - 9 - f.R - f.L)));
      var seen = {};
      f.tabs = f.tabs.filter(function (t) { t = Math.round(t); if (t <= 0 || seen[t]) return false; seen[t] = 1; return true; })
                     .map(Math.round).sort(function (a, c) { return a - c; });
      return f;
    }
    function writeFmt(b, f) {
      var s = b.style;
      if (f.L !== (f.li ? LI_L : 0)) s.marginLeft = f.L + 'px'; else s.removeProperty('margin-left');
      if (f.R) s.marginRight = f.R + 'px'; else s.removeProperty('margin-right');
      if (f.F) s.textIndent = f.F + 'px'; else s.removeProperty('text-indent');
      if (f.tabs.length) b.setAttribute('data-tabs', f.tabs.join(',')); else b.removeAttribute('data-tabs');
      if (!b.getAttribute('style')) b.removeAttribute('style');
    }
    /* changes the paragraphs one way or another: fn gets each one's format and changes it */
    function applyFmt(bl, fn) {
      if (!bl.length) return;
      pushUndo();
      bl.forEach(function (b) { var f = fmtOf(b), o = fmtOf(b); fn(f, b); writeFmt(b, clampFmt(f, o)); });
      layoutTabs();
      st.dirty = true;
      keepSel();
      syncRuler();
    }
    /* what the paragraphs have in common; a value is null where they differ */
    function commonFmt(bl) {
      var c = { L: null, R: null, F: null, P1: null, li: false, tabs: null }, fs = bl.map(fmtOf), i;
      if (!fs.length) return c;
      function same(fn) { var v = fn(fs[0]); for (i = 1; i < fs.length; i++) if (fn(fs[i]) !== v) return null; return v; }
      c.L = same(function (f) { return f.L; });
      c.R = same(function (f) { return f.R; });
      c.F = same(function (f) { return f.li ? -LI_L : f.F; });
      c.P1 = same(firstOf);
      c.li = fs.every(function (f) { return f.li; });
      var t = same(function (f) { return f.tabs.join(','); });
      c.tabs = t === null ? null : t ? t.split(',').map(Number) : [];
      return c;
    }
    /* the next stop after x: the paragraph's own stops, then every half inch past the last */
    function nextStop(x, tabs) {
      for (var i = 0; i < tabs.length; i++) if (tabs[i] > x) return tabs[i];
      var from = Math.max(x, tabs.length ? tabs[tabs.length - 1] : 0);
      return (Math.floor(from / TAB_DEF) + 1) * TAB_DEF;
    }
    /* A tab is a span of its own that is as wide as it takes to reach the next stop. This
       measures where each one starts, in the ruler's pixels, and sets its width. */
    function layoutTabs() {
      var tabs = ed.querySelectorAll('.tl-tab'), k = scaleK(), er = ed.getBoundingClientRect(), i, W = textW();
      for (i = 0; i < tabs.length; i++) {
        var t = tabs[i], b = t.closest(BSEL);
        if (!t.textContent) { t.parentNode.removeChild(t); continue; }
        if (t.textContent !== '\t') {
          var extra = t.textContent.replace('\t', '');
          t.textContent = '\t';
          t.parentNode.insertBefore(document.createTextNode(extra), t.nextSibling);
        }
        t.style.width = '0px';
        var x = Math.round((t.getBoundingClientRect().left - er.left) / k - 6);
        var stop = nextStop(x, b ? fmtOf(b).tabs : []);
        t.style.width = Math.max(1, Math.min(stop, Math.max(W, x + 1)) - x) + 'px';
      }
    }
    function insertTab() {
      focusEd();
      var s = window.getSelection();
      if (!s.rangeCount || !ed.contains(s.anchorNode)) return;
      pushUndo();
      var r = s.getRangeAt(0), sp = document.createElement('span');
      r.deleteContents();
      sp.className = 'tl-tab';
      sp.textContent = '\t';
      r.insertNode(sp);
      r.setStartAfter(sp);
      r.collapse(true);
      s.removeAllRanges();
      s.addRange(r);
      layoutTabs();
      st.dirty = true;
      keepSel();
    }

    /* ---- the ruler ---- */
    var marks, rulerEl, rmHost, tabHost, mFirst, mLeft, mBox, mRight, guide, page, drag = null;
    function artUrl(rows) {
      var c = document.createElement('canvas'), g;
      c.width = rows[0].length; c.height = rows.length;
      g = c.getContext('2d');
      rows.forEach(function (row, y) {
        for (var x = 0; x < row.length; x++) {
          var ch = row.charAt(x);
          if (ch === ' ') continue;
          g.fillStyle = ch === '#' ? '#000000' : '#D4D0C8';
          g.fillRect(x, y, 1, 1);
        }
      });
      return c.toDataURL('image/png');
    }
    var ART = {
      down: ['#########', ' #.....# ', '  #...#  ', '   #.#   ', '    #    '],
      up: ['    #    ', '   #.#   ', '  #...#  ', ' #.....# ', '#########'],
      box: ['#.......#', '#.......#', '#########'],
      tab: ['#    ', '#    ', '#    ', '#    ', '#    ', '#####']
    };
    var RULER_H = 20, RULER_X = 8;
    function marker(kind, art, top, w, h) {
      var m = el('div', 'tl-mk tl-mk-' + kind, rmHost);
      m.setAttribute('data-m', kind);
      m.style.cssText = 'top:' + top + 'px;width:' + w + 'px;height:' + h + 'px;background-image:url(' + artUrl(art) + ')';
      return m;
    }
    function putMarker(m, x) {
      if (x == null) { m.style.display = 'none'; return; }
      m.style.display = 'block';
      m.style.left = (x - 4) + 'px';
    }
    function drawTabs(list) {
      tabHost.innerHTML = '';
      (list || []).forEach(function (x) {
        var m = el('div', 'tl-mk tl-mk-tab', tabHost);
        m.setAttribute('data-m', 'tab');
        m.setAttribute('data-x', String(x));
        m.style.cssText = 'left:' + x + 'px;top:11px;width:5px;height:6px;background-image:url(' + artUrl(ART.tab) + ')';
      });
    }
    /* shows the indents and tab stops of the paragraphs the caret or selection is in; a
       marker is left off where the selected paragraphs differ */
    function syncRuler() {
      if (!rmHost || drag) return;
      var c = commonFmt(blocksNow()), W = textW();
      /* a number at every whole inch that fits in the text's width */
      var count = Math.floor(W / IN);
      if (marks.childNodes.length !== count) {
        marks.innerHTML = '';
        for (var n = 1; n <= count; n++) { var m = el('span', null, marks, String(n)); m.style.left = (n * IN - 3) + 'px'; }
      }
      putMarker(mFirst, c.P1);
      putMarker(mLeft, c.L);
      putMarker(mBox, c.L);
      putMarker(mRight, c.R == null ? null : W - c.R);
      drawTabs(c.tabs);
    }
    function rulerPos(e) {
      var rr = rulerEl.getBoundingClientRect(), k = scaleK();
      return { x: (e.clientX - rr.left) / k - RULER_X, y: (e.clientY - rr.top) / k, w: rr.width / k };
    }
    function showGuide(x) {
      if (x == null) { guide.style.display = 'none'; return; }
      guide.style.display = 'block';
      guide.style.left = (6 + x) + 'px';
      guide.style.height = Math.max(ed.offsetHeight, page.clientHeight) + 'px';
    }
    function rulerDown(e) {
      if (e.button) return;
      e.preventDefault();
      var bl = blocksNow();
      if (!bl.length) return;
      var kind = e.target.getAttribute && e.target.getAttribute('data-m'), pos = rulerPos(e), W = textW();
      var f0 = fmtOf(bl[0]), c = commonFmt(bl), d;
      if (kind === 'first' && c.li) kind = 'box';
      if (kind === 'first') d = { kind: kind, from: firstOf(f0), el: mFirst };
      else if (kind === 'left') d = { kind: kind, from: f0.L, el: mLeft };
      else if (kind === 'box') d = { kind: kind, from: f0.L, el: mBox };
      else if (kind === 'right') d = { kind: kind, from: f0.R, el: mRight };
      else if (kind === 'tab') d = { kind: kind, from: Number(e.target.getAttribute('data-x')), el: e.target };
      else if (pos.y >= RULER_H / 2 && pos.x > 0 && pos.x < W) {
        /* a click on the lower half of the bare ruler sets a stop there */
        var nx = snapPx(pos.x);
        if (nx <= 0) return;
        var m = el('div', 'tl-mk tl-mk-tab', tabHost);
        m.setAttribute('data-m', 'tab');
        m.style.cssText = 'top:11px;width:5px;height:6px;background-image:url(' + artUrl(ART.tab) + ')';
        d = { kind: 'tab', from: nx, el: m, fresh: true, to: nx };
        m.style.left = nx + 'px';
      } else return;
      d.bl = bl; d.pos0 = pos; d.to = d.fresh ? d.to : d.from; d.off = false;
      drag = d;
      if (d.kind !== 'tab') showGuide(d.kind === 'right' ? W - d.from : d.from);
      document.addEventListener('mousemove', rulerMove, true);
      document.addEventListener('mouseup', rulerUp, true);
    }
    function dragTarget(e) {
      var d = drag, pos = rulerPos(e), W = textW(), v, delta = pos.x - d.pos0.x;
      if (d.kind === 'tab') {
        d.off = pos.y < 0 || pos.y > RULER_H || pos.x < -RULER_X || pos.x > pos.w;
        return clamp(d.fresh ? snapPx(pos.x) : snapPx(d.from + delta), 1, W);
      }
      if (d.kind === 'right') {
        var f0 = fmtOf(d.bl[0]);
        v = clamp(snapPx(d.from - delta), 0, Math.max(0, W - 9 - Math.max(f0.L, firstOf(f0))));
        return v;
      }
      v = snapPx(d.from + delta);
      var r0 = fmtOf(d.bl[0]).R;
      if (d.kind === 'first') return clamp(v, 0, Math.max(0, W - 9 - r0));
      return clamp(v, d.bl[0].nodeName === 'LI' ? LI_L : 0, Math.max(0, W - 9 - r0));
    }
    function rulerMove(e) {
      if (!drag) return;
      var d = drag, v = dragTarget(e), W = textW();
      d.to = v;
      if (d.kind === 'tab') { d.el.style.display = d.off ? 'none' : 'block'; d.el.style.left = v + 'px'; return; }
      if (d.kind === 'right') { putMarker(d.el, W - v); showGuide(W - v); return; }
      putMarker(d.el, v);
      if (d.kind === 'box') { putMarker(mLeft, v); putMarker(mBox, v); }
      showGuide(v);
    }
    function rulerUp(e) {
      document.removeEventListener('mousemove', rulerMove, true);
      document.removeEventListener('mouseup', rulerUp, true);
      var d = drag;
      if (!d) return;
      var v = dragTarget(e);
      drag = null;
      showGuide(null);
      if (d.kind === 'tab') {
        var bl = d.bl, old = d.fresh ? null : d.from;
        if (!(d.fresh && d.off) && (d.fresh || d.off || v !== old)) {
          applyFmt(bl, function (f) {
            if (old != null) f.tabs = f.tabs.filter(function (t) { return t !== old; });
            if (!d.off) f.tabs.push(v);
          });
        } else if (d.fresh) syncRuler();
        syncRuler();
      } else {
        var delta = v - d.from;
        if (d.kind === 'right') {
          if (v !== d.from) applyFmt(d.bl, function (f) { f.R = v; });
        } else if (delta) {
          applyFmt(d.bl, function (f) {
            if (d.kind === 'first') f.F = v - f.L;
            else if (d.kind === 'left') { var p1 = firstOf(f); f.L = v; f.F = p1 - v; }
            else f.L += delta;
          });
        }
        syncRuler();
      }
      focusEd();
    }

    /* ---- Format > Paragraph and Tabs ---- */
    function measureError(msg, field) {
      dialog.error('Taperlettre', msg, { onPick: function () { if (field) { field.focus(); field.select(); } } });
    }
    function paragraphDialog() {
      keepSel();
      var u = ui(), bl = blocksNow(), c = commonFmt(bl), fields = {}, W = textW();
      u.box('tlpara:' + id, 'Paragraph', I + 'taper16.png', 262, 196, function (d, w) {
        var g = el('fieldset', 'sh-group', d);
        el('legend', null, g, 'Indentation');
        function line(label, key, val) {
          var f = u.field(val == null ? '' : showInches(val));
          f.style.width = '84px';
          var t = u.text(label);
          t.style.width = '64px';
          fields[key] = f;
          g.appendChild(u.row(t, f));
          return f;
        }
        line('Left:', 'L', c.L);
        line('Right:', 'R', c.R);
        line('First line:', 'F', c.F);
        /* a bulleted paragraph's bullet hangs at a fixed distance, so its first line is not set apart */
        if (c.li) fields.F.disabled = true;
        var al = u.combo([{ value: 'justifyLeft', label: 'Left' }, { value: 'justifyRight', label: 'Right' },
                          { value: 'justifyCenter', label: 'Centre' }],
                         document.queryCommandState('justifyCenter') ? 'justifyCenter' :
                         document.queryCommandState('justifyRight') ? 'justifyRight' : 'justifyLeft');
        al.style.width = '120px';
        d.appendChild(u.row(u.text('Alignment:'), al));
        function ok() {
          var v = {}, base = bl.length ? fmtOf(bl[0]) : { L: 0, R: 0, F: 0, li: false, tabs: [] };
          var keys = ['L', 'R', 'F'];
          for (var i = 0; i < keys.length; i++) {
            var p = fields[keys[i]].disabled ? null : parseMeasure(fields[keys[i]].value);
            if (p !== p) { measureError('Invalid number format', fields[keys[i]]); return; }
            v[keys[i]] = p;
          }
          var L = v.L == null ? base.L : v.L, R = v.R == null ? base.R : v.R, F = v.F == null ? base.F : v.F;
          var minL = base.li ? LI_L : 0;
          if (L < minL || R < 0 || L + R > W - 9 || (!base.li && (L + F < 0 || L + F > W - 9))) {
            var bad = L < minL || L + R > W - 9 ? fields.L : R < 0 ? fields.R : fields.F;
            measureError('The measurement is out of range.', bad);
            return;
          }
          WM.close(w);
          asOneStep(function () {
            applyFmt(bl, function (f) {
              if (v.L != null) f.L = v.L;
              if (v.R != null) f.R = v.R;
              if (v.F != null && !f.li) f.F = v.F;
            });
            var a = al.value();
            if (a !== (document.queryCommandState('justifyCenter') ? 'justifyCenter' :
                       document.queryCommandState('justifyRight') ? 'justifyRight' : 'justifyLeft')) cmd(a);
          });
          syncBar();
        }
        d.appendChild(u.btnRow(u.button('OK', ok), u.button('Cancel', function () { WM.close(w); })));
        Object.keys(fields).forEach(function (k) {
          fields[k].addEventListener('keydown', function (e) {
            if (e.key === 'Enter') { e.preventDefault(); ok(); }
            if (e.key === 'Escape') { e.preventDefault(); WM.close(w); }
          });
        });
        setTimeout(function () { fields.L.focus(); fields.L.select(); }, 20);
      });
    }
    function tabsDialog() {
      keepSel();
      var u = ui(), bl = blocksNow(), c = commonFmt(bl), stops = (c.tabs || []).slice(), W = textW();
      u.box('tltabs:' + id, 'Tabs', I + 'taper16.png', 262, 270, function (d, w) {
        var f = u.field('');
        f.classList.add('tl-dlgfield');
        d.appendChild(u.text('Tab stop position:'));
        d.appendChild(f);
        var list = u.listBox([], { onPick: function (i) { f.value = showInches(stops[i]); } });
        list.style.height = '100px';
        list.style.flex = '0 0 auto';
        d.appendChild(list);
        function redraw(keep) { list.redraw(stops.map(function (s) { return { label: showInches(s) }; }), keep); }
        redraw();
        function typed() {
          var v = parseMeasure(f.value);
          if (v === null) return null;
          if (v !== v) { measureError('Invalid number format', f); return NaN; }
          if (v <= 0 || v > W) { measureError('The measurement is out of range.', f); return NaN; }
          return v;
        }
        var set = u.button('Set', function () {
          var v = typed();
          if (v == null || v !== v) return;
          if (stops.indexOf(v) < 0) stops.push(v);
          stops.sort(function (a, b) { return a - b; });
          redraw();
          f.value = '';
          f.focus();
        });
        var clear = u.button('Clear', function () {
          var v = typed();
          if (v !== v) return;
          var i = v == null ? list.picked() : stops.indexOf(v);
          if (i < 0 || i >= stops.length) return;
          stops.splice(i, 1);
          redraw();
          f.value = '';
        });
        var clearAll = u.button('Clear All', function () { stops = []; redraw(); f.value = ''; });
        d.appendChild(u.row(set, clear, clearAll));
        d.appendChild(u.btnRow(u.button('OK', function () {
          WM.close(w);
          applyFmt(bl, function (g) { g.tabs = stops.slice(); });
        }), u.button('Cancel', function () { WM.close(w); })));
        f.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); set.click(); }
          if (e.key === 'Escape') { e.preventDefault(); WM.close(w); }
        });
        setTimeout(function () { f.focus(); }, 20);
      });
    }

    /* ---- the page's own clipboard ---- */
    /* The machine's clipboard holds text, so a copy also keeps the page's markup beside
       it. A paste whose text is still what the machine's clipboard holds brings the
       markup back with its paragraph formats, fonts and objects; anything else pastes as
       plain text. */
    function hasSelection() { var r = curRange(); return !!r && !r.collapsed; }
    function selectionHtml() {
      var r = curRange();
      if (!r || r.collapsed) return '';
      var frag = r.cloneContents(), n = r.commonAncestorContainer;
      if (n.nodeType === 3) n = n.parentNode;
      while (n && n !== ed) {
        var w = n.cloneNode(false);
        w.appendChild(frag);
        frag = document.createDocumentFragment();
        frag.appendChild(w);
        n = n.parentNode;
      }
      var h = document.createElement('div');
      h.appendChild(frag);
      return h.innerHTML;
    }
    function copySel() {
      var h = selectionHtml();
      if (!h) return;
      tlClip = { text: selectedText(), html: h };
      APPS.setClip(tlClip.text);
    }
    function isEmptyBlock(b) { return !/\S/.test(b.textContent) && !b.querySelector('.tl-obj,img'); }
    function copyFormat(from, to) {
      if (from.hasAttribute('style')) to.setAttribute('style', from.getAttribute('style'));
      if (from.hasAttribute('data-tabs')) to.setAttribute('data-tabs', from.getAttribute('data-tabs'));
    }
    function dropBr(b) { var l = b.lastChild; if (l && l.nodeName === 'BR') b.removeChild(l); }
    function pasteRich(html) {
      focusEd();
      var s = window.getSelection(), r;
      if (s.rangeCount && ed.contains(s.anchorNode)) r = s.getRangeAt(0);
      else { r = document.createRange(); r.selectNodeContents(ed.lastElementChild || ed); r.collapse(false); }
      pushUndo();
      r.deleteContents();
      var t = document.createElement('template');
      t.innerHTML = clean(html);
      var blocks = [], run = null;
      Array.prototype.slice.call(t.content.childNodes).forEach(function (n) {
        if (n.nodeType === 1 && /^(UL|OL)$/.test(n.nodeName)) {
          run = null;
          Array.prototype.forEach.call(n.children, function (li) { blocks.push({ el: li, li: true }); });
        } else if (n.nodeType === 1 && n.matches(BSEL)) { run = null; blocks.push({ el: n, li: n.nodeName === 'LI' }); }
        else {
          if (!run) { run = { el: document.createElement('p'), li: false, loose: true }; blocks.push(run); }
          run.el.appendChild(n);
        }
      });
      var dest = r.startContainer === ed ? null : r.startContainer.nodeType === 1 && r.startContainer.matches(BSEL) ? r.startContainer : r.startContainer.parentNode.closest(BSEL);
      if (!blocks.length) return;
      if (blocks.length === 1 || !dest || !ed.contains(dest)) {
        var one = blocks.length === 1 ? blocks[0].el : null, nodes = document.createDocumentFragment(), last;
        if (one) while (one.firstChild) nodes.appendChild(one.firstChild);
        else blocks.forEach(function (b) { while (b.el.firstChild) nodes.appendChild(b.el.firstChild); });
        last = nodes.lastChild;
        if (dest && one && isEmptyBlock(dest) && !blocks[0].loose) { dropBr(dest); copyFormat(one, dest); }
        if (!last) return;
        r.insertNode(nodes);
        var d2 = last.parentNode;
        if (d2 && d2.lastChild && d2.lastChild.nodeName === 'BR' && d2.lastChild !== last && d2.childNodes.length > 1) d2.removeChild(d2.lastChild);
        r.setStartAfter(last);
        r.collapse(true);
        s.removeAllRanges(); s.addRange(r);
      } else {
        /* the paragraph is cut in two at the caret; the first pasted paragraph joins the
           first half, the last joins the second, and the ones between come in whole */
        var tailR = document.createRange();
        tailR.setStart(r.startContainer, r.startOffset);
        tailR.setEnd(dest, dest.childNodes.length);
        var tail = dest.cloneNode(false);
        tail.appendChild(tailR.extractContents());
        dest.parentNode.insertBefore(tail, dest.nextSibling);
        var first = blocks.shift(), lastB = blocks.pop(), head = dest;
        if (isEmptyBlock(head)) { dropBr(head); copyFormat(first.el, head); }
        while (first.el.firstChild) head.appendChild(first.el.firstChild);
        var at = head, destLi = head.nodeName === 'LI';
        blocks.forEach(function (b) {
          var nb = document.createElement(destLi || b.li ? 'li' : (b.el.nodeName === 'LI' ? 'p' : b.el.nodeName));
          copyFormat(b.el, nb);
          while (b.el.firstChild) nb.appendChild(b.el.firstChild);
          if (b.li && !destLi) {
            var ul = document.createElement('ul');
            ul.appendChild(nb);
            dest.parentNode.insertBefore(ul, tail);
          } else tail.parentNode.insertBefore(nb, tail);
          at = nb;
        });
        var carry = 0;
        if (!isEmptyBlock(lastB.el) || lastB.el.firstChild) {
          if (isEmptyBlock(tail)) { dropBr(tail); copyFormat(lastB.el, tail); }
          var kids = Array.prototype.slice.call(lastB.el.childNodes);
          if (kids.length === 1 && kids[0].nodeName === 'BR') kids = [];
          kids.forEach(function (kid, i) { tail.insertBefore(kid, tail.childNodes[i]); });
          carry = kids.length;
        }
        if (!tail.firstChild) tail.appendChild(document.createElement('br'));
        if (!head.firstChild) head.appendChild(document.createElement('br'));
        r = document.createRange();
        r.setStart(tail, carry);
        r.collapse(true);
        s.removeAllRanges(); s.addRange(r);
      }
      layoutTabs();
      st.dirty = true;
      keepSel();
      syncBar();
    }

    /* ---- selecting and sizing an object ---- */
    /* A click on an object selects it: a hatched frame with eight handles, which are
       dragged to size it. The frame is drawn over the page, outside its markup. Corners
       size freely; Shift keeps the shape. */
    var selObj = null, selBox = null, sizing = null, OBJ_MAX = 1600;
    var HANDLES = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
    function objMin(o) { return o.tagName === 'IMG' ? { w: 8, h: 8 } : { w: 24, h: 36 }; }
    function objPos(o) {
      var x = 0, y = 0, n = o;
      while (n && n !== page) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      return { x: x, y: y };
    }
    function placeBox() {
      if (!selObj || !selBox) return;
      var p = objPos(selObj), w = selObj.offsetWidth, h = selObj.offsetHeight;
      selBox.style.cssText = 'left:' + p.x + 'px;top:' + p.y + 'px;width:' + w + 'px;height:' + h + 'px';
      HANDLES.forEach(function (n) {
        /* a handle is five pixels, so it sits two outside the edge and three inside on every side */
        var hd = selBox.querySelector('.tl-h-' + n), x = n.indexOf('w') >= 0 ? -2 : n.indexOf('e') >= 0 ? w - 3 : Math.floor(w / 2) - 2,
            y = n.indexOf('n') >= 0 ? -2 : n.indexOf('s') >= 0 ? h - 3 : Math.floor(h / 2) - 2;
        hd.style.left = x + 'px';
        hd.style.top = y + 'px';
      });
    }
    function setObj(o) {
      if (o === selObj) { placeBox(); return; }
      if (selBox && selBox.parentNode) selBox.parentNode.removeChild(selBox);
      selBox = null; selObj = o || null;
      if (!selObj || !page) return;
      selBox = el('div', 'tl-sel', page);
      ['t', 'b', 'l', 'r'].forEach(function (n) { el('div', 'tl-hatch tl-hatch-' + n, selBox); });
      HANDLES.forEach(function (n) {
        var hd = el('div', 'tl-h tl-h-' + n, selBox);
        hd.setAttribute('data-h', n);
        hd.addEventListener('mousedown', handleDown);
      });
      placeBox();
    }
    /* the page's selection is exactly one object */
    function syncObj() {
      var s = window.getSelection(), o = null;
      if (s.rangeCount && ed.contains(s.anchorNode)) {
        var r = s.getRangeAt(0);
        if (!r.collapsed && r.startContainer === r.endContainer && r.endOffset - r.startOffset === 1) {
          var c = r.startContainer.childNodes[r.startOffset];
          if (c && c.nodeType === 1 && c.classList.contains('tl-obj')) o = c;
        }
      }
      setObj(o);
    }
    function selectObject(o) {
      focusEd();
      var r = document.createRange(), s = window.getSelection();
      r.selectNode(o);
      s.removeAllRanges();
      s.addRange(r);
      keepSel();
      setObj(o);
    }
    function sizeObject(o, w, h) {
      var m = objMin(o);
      o.style.width = Math.round(clamp(w, m.w, OBJ_MAX)) + 'px';
      o.style.height = Math.round(clamp(h, m.h, OBJ_MAX)) + 'px';
    }
    function handleDown(e) {
      if (e.button || !selObj) return;
      e.preventDefault();
      e.stopPropagation();
      sizing = { dir: e.target.getAttribute('data-h'), x: e.clientX, y: e.clientY, w: selObj.offsetWidth, h: selObj.offsetHeight,
                 before: snapshot(), o: selObj, html: ed.innerHTML };
      document.addEventListener('mousemove', handleMove, true);
      document.addEventListener('mouseup', handleUp, true);
    }
    function handleMove(e) {
      if (!sizing) return;
      var z = sizing, k = scaleK(), dx = (e.clientX - z.x) / k, dy = (e.clientY - z.y) / k, w = z.w, h = z.h;
      if (z.dir.indexOf('e') >= 0) w = z.w + dx;
      if (z.dir.indexOf('w') >= 0) w = z.w - dx;
      if (z.dir.indexOf('s') >= 0) h = z.h + dy;
      if (z.dir.indexOf('n') >= 0) h = z.h - dy;
      if (e.shiftKey && z.dir.length === 2) {
        var f = Math.max(w / z.w, h / z.h);
        w = z.w * f; h = z.h * f;
      }
      sizeObject(z.o, w, h);
      placeBox();
    }
    function handleUp() {
      document.removeEventListener('mousemove', handleMove, true);
      document.removeEventListener('mouseup', handleUp, true);
      var z = sizing;
      sizing = null;
      if (!z) return;
      if (ed.innerHTML !== z.html) { pushSnap(z.before); st.dirty = true; layoutTabs(); }
      placeBox();
      focusEd();
    }

    function load(n, p) {
      st.file = n; st.path = p; st.dirty = false;
      undoStack = []; redoStack = []; typingRun = null; pending = null; saved = null; setObj(null);
      var body = n && typeof n.body === 'string' ? n.body : '';
      function lines(t) { return t.split(/\r?\n/).map(function (l) { return '<p>' + (esc(l) || '<br>') + '</p>'; }).join(''); }
      /* a document of its own keeps its formatting; anything else opens as the text a
         text editor would show, gibberish included */
      if (!n) ed.innerHTML = '<p><br></p>';
      else if (FS.extOf(n.name) !== 'doc') ed.innerHTML = lines(String(APPS.fileText(n))) || '<p><br></p>';
      else if (n.rich) ed.innerHTML = clean(body) || '<p><br></p>';
      else ed.innerHTML = body ? lines(body) : '<p><br></p>';
      /* a linked picture shows the file as it is now */
      Array.prototype.forEach.call(ed.querySelectorAll('img.tl-obj[data-link]'), function (im) {
        var f = FS.resolve(im.getAttribute('data-link'));
        if (f && f.src) im.setAttribute('src', f.src);
      });
      title();
      ed.focus();
      layoutTabs();
      syncRuler();
    }

    /* ---- objects ---- */
    /* Insert Object puts a picture or a file into the page. The kinds of object on offer
       are the ones a program on the machine can edit in a document, which here is only
       Citrouille Paint's. The Result wording is the system dialog's own. */
    var OBJ_TYPES = [{ name: 'Bitmap Image', icon: I + 'paint32.png' }];
    var objCount = 0;
    function attr(s) { return esc(s).replace(/"/g, '&quot;'); }
    function blankBitmap() {
      var c = document.createElement('canvas');
      c.width = 100; c.height = 100;
      var g = c.getContext('2d');
      g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 100, 100);
      return c.toDataURL('image/png');
    }
    function iconHtml(icon, caption, attrs) {
      return '<span class="tl-obj tl-icon" contenteditable="false"' + attrs + '><img src="' + attr(icon) + '" alt="">' +
             esc(caption) + '</span>';
    }
    function newKey() { objCount++; return 'o' + Date.now().toString(36) + objCount; }
    /* puts an object in at the caret, inside the paragraph the caret is in. The browser's
       own insert command lifts an object that cannot be typed into out of its paragraph,
       so this places it by hand. */
    function insertObject(html) {
      focusEd();
      pushUndo();
      var s = window.getSelection(), r;
      if (s.rangeCount && ed.contains(s.anchorNode)) r = s.getRangeAt(0);
      else { r = document.createRange(); r.selectNodeContents(ed.lastElementChild || ed); r.collapse(false); }
      r.deleteContents();
      /* between two paragraphs, it goes at the end of the one before */
      if (r.startContainer === ed) {
        var before = ed.childNodes[r.startOffset - 1] || ed.firstChild;
        if (before && before.nodeType === 1) { r.selectNodeContents(before); r.collapse(false); }
      }
      var t = document.createElement('template');
      t.innerHTML = html;
      var last = t.content.lastChild;
      r.insertNode(t.content);
      /* an empty paragraph keeps a <br> as a placeholder, which would now push the
         object onto a line of its own */
      var p = last.parentNode;
      if (p && p.lastChild && p.lastChild.nodeName === 'BR' && p.lastChild !== last && p.lastChild.previousSibling === last) p.removeChild(p.lastChild);
      r.setStartAfter(last);
      r.collapse(true);
      s.removeAllRanges();
      s.addRange(r);
      st.dirty = true;
      keepSel();
    }
    /* Paint edits an embedded picture and hands it back; the object is found again by
       its key, since the page may have been changed around it in the meantime */
    function editBitmap(o) {
      var key = o.getAttribute('data-obj');
      if (!key) { key = newKey(); o.setAttribute('data-obj', key); }
      var src = o.tagName === 'IMG' ? o.getAttribute('src') : o.getAttribute('data-src');
      APPS.run('paint', { type: 'file', name: 'Bitmap Image', src: src }, null, { embed: { doc: name(), onUpdate: function (url) {
        var t = ed.querySelector('[data-obj="' + key + '"]');
        if (!t) return;
        pushUndo();
        if (t.tagName === 'IMG') t.setAttribute('src', url); else t.setAttribute('data-src', url);
        st.dirty = true;
      } } });
    }
    /* double-clicking an object opens it: an embedded picture in Paint, and a linked or
       packaged file in the program its type belongs to */
    function openObject(o) {
      var link = o.getAttribute('data-link'), path = link || o.getAttribute('data-path');
      if (!link && o.getAttribute('data-kind') === 'bmp') { editBitmap(o); return; }
      if (!path) return;
      var n = FS.resolve(path);
      if (!n) { dialog.error('Taperlettre', 'Cannot find ' + path + '.'); return; }
      if (o.tagName === 'IMG') APPS.run('paint', n, path); else APPS.openNode(n, path);
    }
    function objectDialog() {
      keepSel();
      var u = ui();
      u.box('tlobj:' + id, 'Insert Object', I + 'taper16.png', 440, 252, function (d, w) {
        var mode = 'new', type = 0, asIcon = false, link = false;
        var top = el('div', 'tl-objtop', d);
        var left = el('div', 'tl-objleft', top);
        function radio(label, val) {
          var l = el('label', 'sh-row', left), r = el('input', null, l);
          r.type = 'radio'; r.name = 'objmode' + id; r.checked = val === mode;
          r.onchange = function () { mode = val; redraw(); };
          l.appendChild(document.createTextNode(label));
        }
        radio('Create New', 'new');
        radio('Create from File', 'file');

        var mid = el('div', 'tl-objmid', top);
        var newPane = el('div', 'tl-objpane', mid);
        newPane.appendChild(u.text('Object Type:'));
        var list = u.listBox(OBJ_TYPES.map(function (t) { return { label: t.name }; }), {
          picked: 0, onPick: function (i) { type = i; redraw(); }, onOpen: go });
        list.classList.add('tl-objlist');
        newPane.appendChild(list);
        var filePane = el('div', 'tl-objpane', mid);
        filePane.appendChild(u.text('File:'));
        var fileF = u.field((st.path ? FS.parentPath(st.path) : 'C:\\My Documents') + '\\');
        fileF.addEventListener('input', redraw);
        filePane.appendChild(fileF);
        var browse = u.button('Browse...', function () {
          var at = fileF.value.replace(/\\[^\\]*$/, '');
          APPS.fileDialog({ mode: 'open', path: FS.resolve(at) ? at : null,
            onPick: function (n, full) { fileF.value = full; redraw(); } });
        });
        var ll = el('label', 'sh-row'), lc = el('input', null, ll);
        lc.type = 'checkbox';
        lc.onchange = function () { link = lc.checked; redraw(); };
        ll.appendChild(document.createTextNode('Link'));
        filePane.appendChild(u.row(browse, ll));

        var right = el('div', 'tl-objright', top);
        right.appendChild(u.button('OK', go));
        right.appendChild(u.button('Cancel', function () { WM.close(w); }));
        var il = el('label', 'sh-row tl-objicon', right), ic = el('input', null, il);
        ic.type = 'checkbox';
        ic.onchange = function () { asIcon = ic.checked; redraw(); };
        il.appendChild(document.createTextNode('Display As Icon'));
        var prev = el('div', 'tl-objprev', right);

        var res = el('fieldset', 'sh-group tl-objres', d);
        el('legend', null, res, 'Result');
        var resText = el('div', 'sh-text', res);

        function picked() {
          var p = fileF.value.trim().replace(/^"|"$/g, ''), n = FS.resolve(p);
          return n && n.type === 'file' ? { n: n, p: p } : null;
        }
        function redraw() {
          newPane.style.display = mode === 'new' ? 'flex' : 'none';
          filePane.style.display = mode === 'file' ? 'flex' : 'none';
          var t, tail = asIcon ? ' It will be displayed as an icon.' : '';
          if (mode === 'new') t = 'Inserts a new ' + OBJ_TYPES[type].name + ' object into your document.' + tail;
          else if (!link) t = 'Inserts the contents of the file as an object into your document so that you may ' +
                              'activate it using the program which created it.' + tail;
          else if (!asIcon) t = 'Inserts a picture of the file contents into your document. The picture will be ' +
                                'linked to the file so that changes to the file will be reflected in your document.';
          else t = 'Inserts an icon into your document which represents the file. The icon will be linked to the ' +
                   'file so that changes to the file will be reflected in your document.';
          resText.textContent = t;
          prev.innerHTML = '';
          if (asIcon) {
            var f = mode === 'file' ? picked() : null;
            var pi = el('img', null, prev);
            pi.src = mode === 'new' ? OBJ_TYPES[type].icon : f ? FS.largeIconFor(f.n) : I + 'file-doc32.png';
            el('div', null, prev, mode === 'new' ? OBJ_TYPES[type].name : f ? f.n.name : 'Package');
          }
        }
        function go() {
          var html;
          if (mode === 'new') {
            var src = blankBitmap(), key = newKey();
            html = asIcon
              ? iconHtml(OBJ_TYPES[type].icon, OBJ_TYPES[type].name, ' data-kind="bmp" data-obj="' + key + '" data-src="' + attr(src) + '"')
              : '<img class="tl-obj" data-kind="bmp" data-obj="' + key + '" src="' + attr(src) + '" alt="">';
            WM.close(w);
            insertObject(html);
            var o = ed.querySelector('[data-obj="' + key + '"]');
            if (o) editBitmap(o);
            return;
          }
          var f = picked();
          if (!f) {
            dialog.error('Insert Object', (fileF.value.trim() ? 'Cannot find ' + fileF.value.trim() + '.' : 'Cannot find the file.') + '\n' +
                   'Check the file name, or use Browse to find the file.');
            return;
          }
          var isPic = PICTURES.indexOf(FS.extOf(f.n.name)) >= 0 && f.n.src && !f.n.empty;
          var where = link ? ' data-link="' + attr(f.p) + '"' : ' data-path="' + attr(f.p) + '"';
          if (isPic && !asIcon) {
            html = '<img class="tl-obj"' + (link ? '' : ' data-kind="bmp"') + where + ' src="' + attr(f.n.src) + '" alt="">';
          } else {
            html = iconHtml(FS.largeIconFor(f.n), f.n.name, where);
          }
          WM.close(w);
          insertObject(html);
        }
        redraw();
      });
    }
    function save(after) {
      var t = FS.saveTarget(st.path);
      if (!t) { saveAs(after); return; }
      st.file = t;
      var plain = FS.extOf(st.file.name) !== 'doc';
      st.file.body = plain ? ed.innerText.replace(/\n$/, '') : ed.innerHTML;
      if (plain) delete st.file.rich; else st.file.rich = true;
      st.file.size = plain ? Math.ceil(st.file.body.length / 1024) : Math.max(1, Math.ceil(st.file.body.length / 1024));
      delete st.file.empty;
      st.dirty = false;
      EXPLORERS.refreshAll();
      if (after) after();
    }
    function saveAs(after) {
      APPS.fileDialog({
        mode: 'save', path: st.path ? FS.parentPath(st.path) : null,
        name: st.file ? st.file.name : 'Document.doc', exts: ['doc'], kind: 'Taperlettre Documents', defExt: 'doc',
        onPick: function (existing, full) {
          var nm = full.split('\\').pop(), dir = FS.parentPath(full), target = existing;
          if (!target) {
            target = FS.file(nm, FS.extOf(nm) || 'doc', 1, '');
            if (!FS.add(dir, target)) { dialog.error('Save As', 'Cannot write to ' + dir + '.'); return; }
          }
          st.file = target; st.path = dir + '\\' + target.name;
          save(after);
          title();
        }
      });
    }
    function guard(go) {
      if (!st.dirty) { go(); return; }
      dialog.warning('Taperlettre', 'Save changes to ' + name() + '?',
             { buttons: ['Yes', 'No', 'Cancel'], onPick: function (a) {
               if (a === 'Cancel') return;
               if (a === 'No') { go(); return; }
               save(go);
             } });
    }

    function newDoc() { guard(function () { load(null, null); }); }
    function openDoc() {
      guard(function () {
        APPS.fileDialog({ mode: 'open', path: st.path ? FS.parentPath(st.path) : null, exts: ['doc'],
          kind: 'Taperlettre Documents', onPick: function (n, full) { load(n, full); } });
      });
    }
    /* the machine's clipboard holds text, so what is cut or copied here pastes into
       Notepad and back, and pasting brings in no formatting from elsewhere */
    function cut() { if (!hasSelection()) return; copySel(); cmd('delete'); }
    function paste() {
      var c = APPS.getClip();
      if (tlClip && c === tlClip.text && (c || tlClip.html)) pasteRich(tlClip.html);
      else if (c) cmd('insertText', c);
    }

    /* Find looks through the page's text from the caret on, and picks what it finds */
    function findNext() {
      if (!st.find) { findDialog(); return; }
      var walker = document.createTreeWalker(ed, NodeFilter.SHOW_TEXT), nodes = [], t;
      while ((t = walker.nextNode())) nodes.push(t);
      var text = nodes.map(function (n) { return n.nodeValue; }).join('');
      var s = window.getSelection(), from = 0;
      if (s.rangeCount && ed.contains(s.focusNode)) {
        var r = document.createRange(); r.setStart(ed, 0); r.setEnd(s.getRangeAt(0).endContainer, s.getRangeAt(0).endOffset);
        from = r.toString().length;
      }
      var at = text.toLowerCase().indexOf(st.find.toLowerCase(), from);
      if (at < 0) { dialog('Taperlettre', 'Taperlettre has finished searching the document.'); return; }
      function locate(pos) {
        for (var i = 0, acc = 0; i < nodes.length; i++) {
          var len = nodes[i].nodeValue.length;
          if (pos <= acc + len) return { n: nodes[i], o: pos - acc };
          acc += len;
        }
        return { n: nodes[nodes.length - 1], o: nodes[nodes.length - 1].nodeValue.length };
      }
      var a = locate(at), b = locate(at + st.find.length), range = document.createRange();
      range.setStart(a.n, a.o); range.setEnd(b.n, b.o);
      ed.focus(); s.removeAllRanges(); s.addRange(range); keepSel();
      if (a.n.parentNode && a.n.parentNode.scrollIntoView) a.n.parentNode.scrollIntoView({ block: 'nearest' });
    }
    function findDialog() {
      var u = ui();
      u.box('tlfind:' + id, 'Find', I + 'taper16.png', 330, 110, function (d, w) {
        var f = u.field(selectedText() || st.find);
        f.classList.add('sh-grow');
        var go = u.button('Find Next', function () { st.find = f.value; findNext(); });
        d.appendChild(u.row(u.text('Find what:'), f, go));
        d.appendChild(u.btnRow(u.button('Cancel', function () { WM.close(w); })));
        f.addEventListener('keydown', function (e) { if (e.key === 'Enter') go.click(); });
        setTimeout(function () { f.focus(); f.select(); }, 20);
      });
    }
    function dateDialog() {
      var u = ui(), T = RUNDEAN.TODAY, now = RUNDEAN.now();
      /* the dates are written the current locale's way, in its month names */
      var cur = REGIONAL.current();
      var forms = [REGIONAL.date('d MMMM yyyy', T.year, T.month, T.day), RUNDEAN.formatLong(T.year, T.month, T.day),
                   REGIONAL.date(cur.short, T.year, T.month, T.day), RUNDEAN.clock(now), clockText(now)];
      u.box('tldate:' + id, 'Date and Time', I + 'clock16.png', 260, 220, function (d, w) {
        var pick = 0;
        d.appendChild(u.text('Available formats:'));
        var l = u.listBox(forms.map(function (f) { return { label: f }; }), {
          picked: 0, onPick: function (i) { pick = i; }, onOpen: function () { go(); } });
        l.style.flex = '1 1 auto';
        d.appendChild(l);
        function go() { WM.close(w); cmd('insertText', forms[pick]); }
        d.appendChild(u.btnRow(u.button('OK', go), u.button('Cancel', function () { WM.close(w); })));
      });
    }
    /* ---- fonts and sizes ---- */
    /* A format is { font, face, pt }: font is the FONTS entry that draws the text, face a
       name typed into the font box that the machine has no font for ('' when there is
       none), and pt the size in points. A typed face and a size off the list ride along
       in the span's own style as --tl-face and --tl-pt, so they are saved with the
       document and pass down to whatever the span holds. */
    function quoteFace(n) { return '"' + n.replace(/["\\]/g, '\\$&') + '"'; }
    function unquoteFace(v) {
      v = v.replace(/^\s+|\s+$/g, '');
      return /^".*"$/.test(v) ? v.slice(1, -1).replace(/\\(.)/g, '$1') : v;
    }
    function faceName(f) { return f.face || FONTS[f.font].name; }
    /* a size read back from pixels: the listed size drawn that big, or else the nearest
       half point */
    function ptOfPx(px) {
      var hit = SIZES.filter(function (p) { return ptToPx(p) === px; })[0];
      return hit || Math.round(px * 0.75 * 2) / 2;
    }
    /* the format a piece of the page is drawn in, read back from the page. A --tl-pt that
       no longer matches the pixel size was handed down from a span further out and is not
       this piece's own. */
    function formatOf(node) {
      var e = node.nodeType === 1 ? node : node.parentNode;
      var cs = getComputedStyle(e), fam = cs.fontFamily.replace(/["']/g, '');
      var px = Math.round(parseFloat(cs.fontSize)), font = 0;
      /* the first family of the stack, without its size: "Citrouille Arial 21" is Arial */
      var first = fam.split(',')[0].replace(/^\s+|\s+$/g, '').replace(/ (Scalable|\d+)$/, '');
      FONTS.forEach(function (f, i) { if (first === f.css) font = i; });
      var pt = parseFloat(cs.getPropertyValue('--tl-pt'));
      if (!(pt > 0) || ptToPx(pt) !== px) pt = ptOfPx(px);
      return { font: font, face: unquoteFace(cs.getPropertyValue('--tl-face')), pt: pt };
    }
    /* the pieces of text a range covers, each with the stretch of it that is covered. The
       caption under an object belongs to the object, and the blank text between paragraphs
       is not text of the page. */
    function textIn(r) {
      var out = [], walk = document.createTreeWalker(ed, NodeFilter.SHOW_TEXT), t;
      while ((t = walk.nextNode())) {
        if (!r.intersectsNode(t) || t.parentNode.closest('.tl-obj')) continue;
        if (!/\S/.test(t.nodeValue) && /^(DIV|UL|OL)$/.test(t.parentNode.nodeName)) continue;
        var a = t === r.startContainer ? r.startOffset : 0, b = t === r.endContainer ? r.endOffset : t.length;
        if (a < b) out.push({ t: t, a: a, b: b });
      }
      return out;
    }
    /* the format of a selection, with name null when it holds more than one font and pt
       -1 when it holds more than one size, which is how WordPad blanks its boxes */
    function formatAcross(r) {
      var parts = r.collapsed ? [] : textIn(r);
      var out = formatOf(parts.length ? parts[0].t : r.startContainer);
      out.name = faceName(out);
      parts.forEach(function (x) {
        var f = formatOf(x.t);
        if (faceName(f) !== out.name) out.name = null;
        if (f.pt !== out.pt) out.pt = -1;
      });
      return out;
    }
    function pendingHere(r) {
      return pending && r.collapsed && r.startContainer === pending.node && r.startOffset === pending.at ? pending : null;
    }
    function currentFormat() {
      var s = window.getSelection();
      if (!s.rangeCount || !ed.contains(s.anchorNode)) return { font: 0, face: '', pt: SIZES[0], name: FONTS[0].name };
      var r = s.getRangeAt(0), p = pendingHere(r);
      return p ? { font: p.font, face: p.face, pt: p.pt, name: faceName(p) } : formatAcross(r);
    }
    /* a span that says nothing but a font and a size, which is what this puts in */
    var FONT_PROPS = ['font-family', 'font-size', '--tl-face', '--tl-pt'];
    function isFontSpan(e) {
      if (!e || e.nodeName !== 'SPAN' || e.attributes.length !== 1 || !e.style.length) return false;
      for (var i = 0; i < e.style.length; i++) if (FONT_PROPS.indexOf(e.style[i]) < 0) return false;
      return true;
    }
    /* Sets one piece of text in a format, in the span around it when that span holds it
       alone, or else in a new span. A new span inside another font span is lifted out of
       it, splitting the outer one, so restyling the same words again and again does not
       nest spans ever deeper. */
    function restyle(t, f) {
      var p = t.parentNode, sp = p, px = ptToPx(f.pt);
      if (!isFontSpan(p) || p.childNodes.length !== 1) {
        sp = document.createElement('span');
        p.insertBefore(sp, t);
        sp.appendChild(t);
        if (isFontSpan(p)) {
          var rest = p.cloneNode(false);
          while (sp.nextSibling) rest.appendChild(sp.nextSibling);
          p.parentNode.insertBefore(sp, p.nextSibling);
          if (rest.firstChild) p.parentNode.insertBefore(rest, sp.nextSibling);
          if (!p.firstChild) p.parentNode.removeChild(p);
        }
      }
      /* the generic family is what draws the text if no Citrouille font can be had */
      sp.style.fontFamily = familiesAt(FONTS[f.font], f.pt);
      sp.style.fontSize = px + 'px';
      /* a size the pixels already say is not written down, and a face that would be
         handed down from a span further out is cleared */
      sp.style.removeProperty('--tl-pt');
      sp.style.removeProperty('--tl-face');
      if (ptOfPx(px) !== f.pt) sp.style.setProperty('--tl-pt', String(f.pt));
      if (f.face) sp.style.setProperty('--tl-face', quoteFace(f.face));
      else if (getComputedStyle(sp).getPropertyValue('--tl-face').replace(/\s/g, '')) sp.style.setProperty('--tl-face', 'initial');
      return sp;
    }
    /* Puts what is selected in a new font, size or both. change holds only what changes,
       out of font, face and pt; as in WordPad, each piece keeps the rest, so a new size
       leaves every piece in its own font. With nothing selected, the choice waits at the
       caret and applies to what is typed there next. */
    function setFormat(change) {
      function apply(f) {
        return { font: 'font' in change ? change.font : f.font, face: 'face' in change ? change.face : f.face,
                 pt: 'pt' in change ? change.pt : f.pt };
      }
      focusEd();
      var s = window.getSelection();
      if (!s.rangeCount || !ed.contains(s.anchorNode)) return;
      var r = s.getRangeAt(0);
      if (r.collapsed) {
        pending = apply(pendingHere(r) || formatOf(r.startContainer));
        pending.node = r.startContainer;
        pending.at = r.startOffset;
        syncBar();
        return;
      }
      pushUndo();
      /* every piece's format is read before any piece is changed */
      var parts = textIn(r);
      parts.forEach(function (x) { x.f = formatOf(x.t); });
      var texts = [], spans = [];
      parts.forEach(function (x) {
        var t = x.t;
        if (x.b < t.length) t.splitText(x.b);
        if (x.a > 0) t = t.splitText(x.a);
        texts.push(t);
        spans.push(restyle(t, apply(x.f)));
      });
      /* neighbouring pieces that have ended up alike become one span */
      spans.forEach(function (sp) {
        var prev = sp.previousSibling;
        if (sp.parentNode && isFontSpan(prev) && prev.getAttribute('style') === sp.getAttribute('style')) {
          while (sp.firstChild) prev.appendChild(sp.firstChild);
          sp.parentNode.removeChild(sp);
        }
      });
      if (texts.length) {
        var nr = document.createRange(), last = texts[texts.length - 1];
        nr.setStart(texts[0], 0);
        nr.setEnd(last, last.length);
        s.removeAllRanges();
        s.addRange(nr);
      }
      st.dirty = true;
      keepSel();
      syncBar();
    }
    /* what has just been typed at a caret holding a choice is put in that format, and the
       caret stays inside it so the typing goes on in the same format */
    function typedWithPending(data) {
      var p = pending, s = window.getSelection();
      pending = null;
      if (!s.rangeCount) return;
      var t = s.focusNode, o = s.focusOffset, n = data.length;
      if (!t || t.nodeType !== 3 || o < n || t.nodeValue.slice(o - n, o) !== data) return;
      if (o < t.length) t.splitText(o);
      if (o > n) t = t.splitText(o - n);
      restyle(t, p);
      var r = document.createRange();
      r.setStart(t, t.length);
      r.collapse(true);
      s.removeAllRanges();
      s.addRange(r);
      keepSel();
    }
    /* A font name typed in, as WordPad takes it: one of the machine's fonts in any mix of
       capitals is that font, and any other name is kept as typed, with no message, and
       drawn in the font the machine falls back on, which is Loxbury. A blank box changes
       nothing. */
    function fontByName(text) {
      var n = String(text).replace(/^\s+|\s+$/g, '');
      if (!n) return null;
      var i = FONTS.map(function (f) { return f.name.toLowerCase(); }).indexOf(n.toLowerCase());
      return i >= 0 ? { font: i, face: '' } : { font: 0, face: n };
    }
    /* what is typed into the format bar's boxes, applied when Enter is pressed or the box
       is left. A bad size gets WordPad's own message, and the box goes back to the size
       the text is in. */
    function fontBoxTyped(v, fromList) {
      var c = fromList ? { font: FONTS.map(function (f) { return f.name; }).indexOf(v), face: '' } : fontByName(v);
      if (c) setFormat(c); else syncBar();
    }
    function sizeBoxTyped(v, fromList) {
      if (fromList) { setFormat({ pt: v }); return; }
      var tw = twipsOf(v);
      if (tw === -1) { syncBar(); return; }
      if (tw === -2 || !twipsOk(tw)) {
        dialog.warning('Taperlettre', tw === -2 ? 'This is not a valid number.' : 'The number must be between 1 and 1638.',
               { onPick: function () { syncBar(); focusEd(); } });
        return;
      }
      setFormat({ pt: tw / 20 });
    }

    /* Font: the font, its style and its size, as the system's Font dialog has them, opened
       on what the selection is in now. Each list has a box above it that can be typed
       into, and what is typed picks the line that says the same. A box left blank, as one
       opens when the selection holds more than one font or size, leaves that alone. */
    function fontDialog() {
      var u = ui(), now = currentFormat();
      var isB0 = document.queryCommandState('bold'), isI0 = document.queryCommandState('italic');
      var under = document.queryCommandState('underline');
      u.box('tlfont:' + id, 'Font', I + 'taper16.png', 360, 252, function (d, w) {
        var style = (isB0 ? 2 : 0) + (isI0 ? 1 : 0);
        var styles = ['Regular', 'Cunaric', 'Bold', 'Bold Cunaric'];
        var names = fontNames();
        function lower(a) { return a.map(function (x) { return String(x).toLowerCase(); }); }
        var cols = el('div', 'sh-row', d); cols.style.alignItems = 'flex-start';
        function column(cls, label, value, rows, picked, onPick, max) {
          var c = el('div', cls, cols);
          c.appendChild(u.text(label));
          var f = u.field(value);
          f.classList.add('tl-dlgfield');
          f.maxLength = max;
          c.appendChild(f);
          var l = u.listBox(rows.map(function (x) { return { label: String(x) }; }), { picked: picked, onPick: function (i) {
            f.value = String(rows[i]);
            onPick(i);
          } });
          l.style.height = '80px';
          c.appendChild(l);
          f.addEventListener('input', function () {
            var i = lower(rows).indexOf(f.value.replace(/^\s+|\s+$/g, '').toLowerCase());
            l.pick(i);
            if (i >= 0) onPick(i);
          });
          f.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') { e.preventDefault(); ok(); }
            if (e.key === 'Escape') { e.preventDefault(); WM.close(w); }
          });
          /* once the dialog is laid out, the picked line is scrolled into view */
          setTimeout(function () { l.pick(l.picked()); }, 0);
          return f;
        }
        var fontF = column('sh-grow', 'Font:', now.name || '', names,
                           now.name ? lower(names).indexOf(now.name.toLowerCase()) : -1, function () {}, 31);
        /* only the Font column stretches, so no two columns split an odd width into halves */
        column('tl-stylecol', 'Font style:', styles[style], styles, style, function (i) { style = i; }, 31);
        var sizeF = column('tl-sizecol', 'Size:', now.pt < 0 ? '' : ptLabel(now.pt), SIZES, SIZES.indexOf(now.pt),
                           function () {}, 4);
        var ul = el('label', 'sh-row', d), cb = el('input', null, ul); cb.type = 'checkbox';
        cb.checked = under;
        cb.onchange = function () { under = cb.checked; };
        ul.appendChild(document.createTextNode('Underline'));
        function ok() {
          var change = fontByName(fontF.value) || {}, tw = twipsOf(sizeF.value);
          if (tw === -2 || tw >= 0 && !twipsOk(tw)) {
            dialog.warning('Font', tw === -2 ? 'Size must be a number.' : 'Size must be between 1 and 1638 points.',
                   { onPick: function () { sizeF.focus(); sizeF.select(); } });
            return;
          }
          if (tw > 0) change.pt = tw / 20;
          WM.close(w);
          setFormat(change);
          var isB = document.queryCommandState('bold'), isI = document.queryCommandState('italic'), isU = document.queryCommandState('underline');
          if (isB !== (style >= 2)) cmd('bold');
          if (isI !== (style === 1 || style === 3)) cmd('italic');
          if (isU !== under) cmd('underline');
          syncBar();
        }
        d.appendChild(u.btnRow(u.button('OK', ok), u.button('Cancel', function () { WM.close(w); })));
      });
    }
    /* The format bar shows the font, size and styles where the caret is, or of what is
       selected; a box is blank when the selection holds more than one. A choice waiting
       at the caret is dropped once the caret moves away from where it was made. */
    function syncBar() {
      if (!fontCombo) return;
      var s = window.getSelection();
      if (pending && s.rangeCount && ed.contains(s.anchorNode) && !pendingHere(s.getRangeAt(0))) pending = null;
      var fmt = currentFormat();
      fontCombo.set(fmt.name);
      sizeCombo.set(fmt.pt < 0 ? null : SIZES.indexOf(fmt.pt) >= 0 ? fmt.pt : ptLabel(fmt.pt));
      ['bold', 'italic', 'underline', 'justifyLeft', 'justifyCenter', 'justifyRight', 'insertUnorderedList'].forEach(function (c) {
        var b = win.el.querySelector('[data-cmd="' + c + '"]');
        if (b) b.classList.toggle('on', document.queryCommandState(c));
      });
      syncRuler();
    }

    win = WM.open({
      id: id, app: 'taperlettre', title: 'Document - Taperlettre', icon: I + 'taper16.png',
      width: 580, height: 420, minWidth: 320, minHeight: 220,
      menu: [
        { label: '&File', items: [
          { label: '&New', key: 'Ctrl+N', action: newDoc },
          { label: '&Open...', key: 'Ctrl+O', action: openDoc },
          { label: '&Save', key: 'Ctrl+S', action: function () { save(); } },
          { label: 'Save &As...', action: function () { saveAs(); } },
          '-',
          { label: '&Print...', key: 'Ctrl+P', action: function () { APPS.noPrinter('Taperlettre'); } },
          { label: 'Page Set&up...', action: function () { APPS.noPrinter('Taperlettre', 'setup'); } },
          '-',
          { label: 'E&xit', action: function () { WM.close(win); } }
        ] },
        { label: '&Edit', items: function () { var some = hasSelection(); return [
          { label: '&Undo', key: 'Ctrl+Z', action: undo },
          '-',
          { label: 'Cu&t', key: 'Ctrl+X', disabled: !some, action: cut },
          { label: '&Copy', key: 'Ctrl+C', disabled: !some, action: copySel },
          { label: '&Paste', key: 'Ctrl+V', disabled: !APPS.getClip() && !(tlClip && tlClip.html), action: paste },
          { label: 'Cle&ar', key: 'Del', disabled: !some, action: function () { cmd('delete'); } },
          { label: 'Select A&ll', key: 'Ctrl+A', action: function () { cmd('selectAll'); } },
          '-',
          { label: '&Find...', key: 'Ctrl+F', action: findDialog },
          { label: 'Find &Next', key: 'F3', action: findNext }
        ]; } },
        { label: '&View', items: function () {
          function bar(cls, label) {
            return { label: label, checked: !win.el.classList.contains(cls), action: function () { win.el.classList.toggle(cls); } };
          }
          return [bar('tl-notool', '&Toolbar'), bar('tl-nofmt', '&Format Bar'), bar('tl-noruler', '&Ruler'), bar('tl-nostatus', '&Status Bar')];
        } },
        { label: '&Insert', items: [
          { label: '&Date and Time...', action: dateDialog },
          { label: '&Object...', action: objectDialog }
        ] },
        { label: 'F&ormat', items: function () { return [
          { label: '&Font...', action: fontDialog },
          { label: '&Bullet Style', checked: document.queryCommandState('insertUnorderedList'),
            action: function () { cmd('insertUnorderedList'); syncBar(); } },
          { label: '&Paragraph...', action: paragraphDialog },
          { label: '&Tabs...', action: tabsDialog }
        ]; } },
        { label: '&Help', items: [
          { label: '&Help Topics', action: function () { APPS.helpTopics('taperlettre'); } },
          '-',
          { label: '&About Taperlettre', action: function () {
            dialog.quiet('About Taperlettre', 'Taperlettre' + '\n' + 'Citrouille Corporation'); } }
        ] }
      ],
      onClose: function (w) {
        if (!st.dirty || w.closing) return;
        w.closing = true;
        guard(function () { st.dirty = false; WM.close(w); });
        setTimeout(function () { w.closing = false; }, 0);
        return false;
      },
      build: function (body, w0) {
        injectCss();
        var wrap = el('div', 'tl-wrap', body);
        function tbar(cls) { return el('div', 'tl-bar ' + cls, wrap); }
        function btn(host, icon, tip, fn, cmdName) {
          var b = el('button', 'tl-btn', host);
          b.style.backgroundImage = 'url(' + icon + ')';
          b.setAttribute('data-tip', tip);
          if (cmdName) b.setAttribute('data-cmd', cmdName);
          b.onmousedown = function (e) { e.preventDefault(); };
          b.onclick = fn;
          return b;
        }
        function sep(host) { el('span', 'tl-sep', host); }
        var tb = tbar('tl-tools');
        btn(tb, I + 'file16.png', 'New', newDoc);
        btn(tb, I + 'folder-open16.png', 'Open', openDoc);
        btn(tb, GL + 'tp-save.png', 'Save', function () { save(); });
        sep(tb);
        btn(tb, I + 'printer16.png', 'Print', function () { APPS.noPrinter('Taperlettre'); });
        btn(tb, I + 'search16.png', 'Find', findDialog);
        sep(tb);
        btn(tb, GL + 'tp-cut.png', 'Cut', cut);
        btn(tb, GL + 'tp-copy.png', 'Copy', copySel);
        btn(tb, GL + 'tp-paste.png', 'Paste', paste);
        btn(tb, GL + 'tp-undo.png', 'Undo', undo);
        sep(tb);
        btn(tb, I + 'clock16.png', 'Date/Time', dateDialog);

        var fb = tbar('tl-fmt');
        /* both boxes can be typed into, as WordPad's could: Enter or leaving the box applies
           what was typed, Escape puts back what the text is in, and either way the keyboard
           goes back to the page. The font box holds a face name, the size box four
           characters. */
        var boxOpts = function (max) {
          return { max: max, onDone: focusEd, onCancel: function () { syncBar(); focusEd(); } };
        };
        fontCombo = ui().editCombo(fontNames().map(function (n) { return { value: n, label: n }; }), 'Loxbury',
                                   fontBoxTyped, boxOpts(31));
        fontCombo.classList.add('tl-font');
        fb.appendChild(fontCombo);
        sizeCombo = ui().editCombo(SIZES.map(function (p) { return { value: p, label: String(p) }; }), SIZES[0],
                                   sizeBoxTyped, boxOpts(4));
        sizeCombo.classList.add('tl-size');
        fb.appendChild(sizeCombo);
        sep(fb);
        btn(fb, GL + 'tp-bold.png', 'Bold', function () { cmd('bold'); syncBar(); }, 'bold');
        btn(fb, GL + 'tp-cunaric.png', 'Cunaric', function () { cmd('italic'); syncBar(); }, 'italic');
        btn(fb, GL + 'tp-underline.png', 'Underline', function () { cmd('underline'); syncBar(); }, 'underline');
        sep(fb);
        btn(fb, GL + 'tp-left.png', 'Align Left', function () { cmd('justifyLeft'); syncBar(); }, 'justifyLeft');
        btn(fb, GL + 'tp-center.png', 'Centre', function () { cmd('justifyCenter'); syncBar(); }, 'justifyCenter');
        btn(fb, GL + 'tp-right.png', 'Align Right', function () { cmd('justifyRight'); syncBar(); }, 'justifyRight');
        btn(fb, GL + 'tp-bullets.png', 'Bullets', function () { cmd('insertUnorderedList'); syncBar(); }, 'insertUnorderedList');

        var ruler = el('div', 'tl-ruler', wrap);
        marks = el('div', 'tl-marks', ruler);
        /* the indent markers and tab stops are drawn over the numbers, from the text's left edge */
        rulerEl = ruler;
        rmHost = el('div', 'tl-rm', ruler);
        tabHost = el('div', 'tl-tabs', rmHost);
        mFirst = marker('first', ART.down, 2, 9, 5);
        mLeft = marker('left', ART.up, 7, 9, 5);
        mBox = marker('box', ART.box, 12, 9, 3);
        mRight = marker('right', ART.up, 9, 9, 5);
        ruler.addEventListener('mousedown', rulerDown);

        page = el('div', 'tl-page', wrap);
        ed = el('div', 'tl-edit', page);
        guide = el('div', 'tl-guide', page);
        ed.contentEditable = 'true';
        ed.spellcheck = false;
        ed.innerHTML = '<p><br></p>';
        document.execCommand('defaultParagraphSeparator', false, 'p');
        ed.addEventListener('input', function (e) {
          st.dirty = true;
          if (pending && e.inputType === 'insertText' && e.data) typedWithPending(e.data);
          if (ed.querySelector('.tl-tab')) layoutTabs();
          syncObj();
        });
        /* the browser's own undo list is not used: every change goes through the page's */
        ed.addEventListener('beforeinput', function (e) {
          var t = e.inputType;
          if (t === 'historyUndo') { e.preventDefault(); undo(); return; }
          if (t === 'historyRedo') { e.preventDefault(); redo(); return; }
          if (inCmd || noPush) return;
          var run = t === 'insertText' ? 'text' : t === 'deleteContentBackward' ? 'back' : t === 'deleteContentForward' ? 'fwd' : null;
          if (run && run === typingRun) return;
          pushUndo();
          typingRun = run;
        });
        ed.addEventListener('mousedown', function (e) {
          typingRun = null;
          var o = e.target.closest && e.target.closest('.tl-obj');
          if (o && ed.contains(o) && !e.button) selectObject(o);
        });
        document.addEventListener('selectionchange', function onSel() {
          if (!win || !win.el.isConnected) { document.removeEventListener('selectionchange', onSel); return; }
          syncRuler();
        });
        if (window.ResizeObserver) new ResizeObserver(function () { syncRuler(); placeBox(); layoutTabs(); }).observe(page);
        ed.addEventListener('dblclick', function (e) {
          var o = e.target.closest && e.target.closest('.tl-obj');
          if (!o || !ed.contains(o)) return;
          e.preventDefault();
          openObject(o);
        });
        /* The page's keys. Ctrl+L, Ctrl+E and Ctrl+R align the paragraph left, centre and
           right, as the word processor's text box does; Ctrl+B, Ctrl+I and Ctrl+U are the
           page's own. Tab types a tab, held at its width by a span that keeps white space. */
        ed.addEventListener('keydown', function (e) {
          e.stopPropagation();
          var k = e.key;
          if (k === 'F1') { e.preventDefault(); APPS.helpTopics('taperlettre'); return; }
          if (k === 'F3') { e.preventDefault(); findNext(); return; }
          if (k === 'Tab' && !e.ctrlKey && !e.altKey) {
            e.preventDefault();
            if (!e.shiftKey) insertTab();
            return;
          }
          if (/^(Arrow|Home$|End$|Page)/.test(k)) typingRun = null;
          if (k === 'Escape' && selObj) {
            e.preventDefault();
            var er = document.createRange(), es = window.getSelection();
            er.setStartAfter(selObj); er.collapse(true);
            es.removeAllRanges(); es.addRange(er);
            keepSel(); setObj(null);
            return;
          }
          if (!e.ctrlKey || e.altKey || e.shiftKey) return;
          function align(c) { return function () { cmd(c); syncBar(); }; }
          var fn = { n: newDoc, o: openDoc, s: function () { save(); }, p: function () { APPS.noPrinter('Taperlettre'); },
                     f: findDialog, x: cut, c: copySel, v: paste, z: undo, y: redo,
                     l: align('justifyLeft'), e: align('justifyCenter'), r: align('justifyRight') }[k.toLowerCase()];
          if (!fn) return;
          e.preventDefault();
          keepSel();
          fn();
        });
        ['keyup', 'mouseup'].forEach(function (ev) { ed.addEventListener(ev, function () { keepSel(); syncBar(); syncObj(); }); });
        /* right-clicking the page gives the page's own menu */
        ed.addEventListener('contextmenu', function (e) {
          e.preventDefault(); e.stopPropagation();
          keepSel();
          var some = hasSelection();
          var sr = document.getElementById('screen').getBoundingClientRect(), k = sr.width / SCREEN.w;
          Menu.show(Math.round((e.clientX - sr.left) / k), Math.round((e.clientY - sr.top) / k), [
            { label: 'Cu&t', disabled: !some, action: cut },
            { label: '&Copy', disabled: !some, action: copySel },
            { label: '&Paste', disabled: !APPS.getClip() && !(tlClip && tlClip.html), action: paste },
            '-',
            { label: '&Font...', action: fontDialog },
            { label: '&Bullet Style', checked: document.queryCommandState('insertUnorderedList'),
              action: function () { cmd('insertUnorderedList'); syncBar(); } },
            { label: '&Paragraph...', action: paragraphDialog }
          ]);
        });
        var sb = el('div', 'statusbar tl-status', wrap);
        el('span', 'grow', sb, 'For Help, press F1');
        setTimeout(function () { ed.focus(); }, 20);
      }
    });
    /* the ruler's numbers, an object's frame and the tabs follow the text's new width */
    win.onResize = function () { syncRuler(); placeBox(); layoutTabs(); };
    if (node) load(node, path);
    return win;
  }

  /* ================= the look ================= */

  /* Taperlettre's alias filter: every pixel of what it is put on comes out either fully
     inked or blank, which is how GDI draws type with smoothing off. The cut is at half
     cover, as GDI fills a pixel whose centre is inside the outline; a lower cut thickens
     the strokes and a higher one breaks them. It is on the page once, whoever uses it. */
  function ensureAlias() {
    if (document.getElementById('tl-alias')) return;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    svg.innerHTML = '<filter id="tl-alias" x="-10%" y="-20%" width="120%" height="140%" color-interpolation-filters="sRGB">' +
      '<feComponentTransfer><feFuncA type="discrete" tableValues="0 1"/></feComponentTransfer></filter>';
    document.body.appendChild(svg);
  }
  /* Puts the filter on an element whose family stack starts with a "Scalable" family, the
     installed outline, which is what any size with no pixel font falls to; takes it off
     one that does not. Notepad, the font viewer and Display's Appearance use this. */
  function aliasIfScalable(el, family) {
    if (/^"[^"]* Scalable"/.test(family)) { ensureAlias(); el.style.filter = 'url(#tl-alias)'; }
    else el.style.filter = '';
  }

  function injectCss() {
    if (document.getElementById('acc-css')) return;
    ensureAlias();
    /* the hatching of a selected object's frame: every fourth diagonal, a pixel wide */
    var hc = document.createElement('canvas'), hg = hc.getContext('2d'), hx, hy;
    hc.width = 4; hc.height = 4;
    for (hx = 0; hx < 4; hx++) for (hy = 0; hy < 4; hy++) if ((hx + hy) % 4 === 0 || (hx + hy) % 4 === 1) hg.fillRect(hx, hy, 1, 1);
    var hatch = hc.toDataURL('image/png');
    var s = document.createElement('style');
    s.id = 'acc-css';
    var sunken = 'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8;';
    var raised = 'box-shadow:inset -1px -1px 0 #404040,inset 1px 1px 0 #fff,inset -2px -2px 0 #808080;';
    s.textContent =
      /* Calculator */
      '.calc-wrap{position:absolute;inset:0;padding:6px 8px;background:#D4D0C8;display:flex;flex-direction:column;gap:5px;outline:none}' +
      /* Every line of text is the font's own 14px, placed by padding: a taller line-height
         would add an odd amount of leading and put the type on a half pixel. In the 21px
         display and on the 29px keys the odd pixel of room goes below the text. */
      '.calc-disp{height:21px;line-height:14px;padding:3px 6px 4px;text-align:right;background:#fff;white-space:nowrap;overflow:hidden;' + sunken + '}' +
      '.calc-row{display:flex;gap:4px;align-items:stretch}' +
      '.calc-mem{flex:0 0 36px;height:29px;margin-right:5px;line-height:14px;padding:7px 0 8px;' + sunken + '}' +
      '.calc-wide{flex:1 1 auto;display:flex;gap:4px}' +
      'button.w2k.calc-btn{min-width:0;flex:0 0 36px;height:29px;padding:7px 0 8px}' +
      /* The three wide keys share the row. Sharing it with flex:1 gives each a third of
         an odd width, so the first two take the whole pixels below a third and the last
         takes what is left. */
      '.calc-wide button.w2k.calc-btn{flex:1 1 0;flex:0 0 round(down,(100% - 8px) / 3,1px)}' +
      '.calc-wide button.w2k.calc-btn:last-child{flex:1 1 0}' +
      'button.w2k.calc-btn.calc-m{margin-right:5px}' +
      '.calc-btn.red{color:#FF0000}.calc-btn.blue{color:#0000FF}' +
      /* Command Prompt */
      '.cmd-body{position:absolute;inset:0;background:#000;color:#C0C0C0;font-family:"Citrouille Mono",monospace;' +
        'font-size:12px;line-height:14px;padding:0 2px;white-space:pre-wrap;word-break:break-all;overflow-y:scroll;outline:none;cursor:default}' +
      '.cmd-caret{animation:cmdblink 1.06s steps(1) infinite}' +
      '@keyframes cmdblink{50%{visibility:hidden}}' +
      /* Citrouille Paint */
      '.pt-wrap{position:absolute;inset:0;display:flex;flex-direction:column;background:#D4D0C8;outline:none}' +
      '.pt-main{flex:1 1 auto;min-height:0;display:flex}' +
      '.pt-tools{flex:0 0 56px;display:flex;flex-direction:column;align-items:center;padding:2px 0}' +
      '.pt-grid{display:grid;grid-template-columns:25px 25px}' +
      '.pt-tool{width:25px;height:25px;border:0;padding:0;cursor:default;background:#D4D0C8 no-repeat 4px 4px;' + raised + '}' +
      '.pt-tool.on{background-color:#E8E8E8;background-position:5px 5px;box-shadow:inset 1px 1px 0 #404040,inset 2px 2px 0 #808080,inset -1px -1px 0 #fff}' +
      '.pt-opts{width:42px;height:66px;margin-top:6px;display:flex;flex-direction:column;justify-content:space-around;align-items:center;padding:3px 0;' + sunken + '}' +
      '.pt-opt{width:34px;height:12px;display:flex;align-items:center;justify-content:center;cursor:default}' +
      '.pt-opt i{background:#000;display:block}' +
      '.pt-opt.on{background:#0A246A}.pt-opt.on i{background:#fff}' +
      /* The picture area and Taperlettre's page scroll, so their sunken edge is a border
         (win2k.css's --sunken-edge) that what scrolls is clipped inside. */
      '.pt-area{flex:1 1 auto;min-width:0;position:relative;overflow:auto;background:#808080;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.pt-canvas{position:absolute;left:2px;top:2px}' +
      '.pt-canvas canvas{position:absolute;left:0;top:0;image-rendering:pixelated}' +
      '.pt-gridlines{position:absolute;inset:0;pointer-events:none;display:none;image-rendering:pixelated}' +
      '.pt-magbox{position:absolute;display:none;pointer-events:none;box-sizing:border-box;' +
        'border:1px solid #fff;mix-blend-mode:difference}' +
      '.pt-magopt{justify-content:flex-start;padding-left:8px;line-height:12px}' +
      '.pt-magopt.on{color:#fff}' +
      '.pt-zooms{display:grid;grid-auto-flow:column;grid-template-rows:repeat(3,auto);gap:6px 28px;padding:2px 4px}' +
      '.pt-thumb{position:absolute;inset:2px;background:#808080;' + sunken + 'padding:2px}' +
      '.pt-thumb canvas{display:block;width:108px;height:92px;image-rendering:pixelated}' +
      '.pt-colors{flex:0 0 auto;display:flex;gap:6px;padding:4px 4px 2px}' +
      '.pt-cur{position:relative;width:32px;height:32px;background:#fff;' + sunken + '}' +
      '.pt-cur div{position:absolute;width:13px;height:13px;box-shadow:0 0 0 1px #808080,1px 1px 0 1px #fff}' +
      '.pt-fg{left:6px;top:6px}.pt-bg{left:13px;top:13px}' +
      '.pt-swatches{display:grid;grid-template-columns:repeat(14,16px)}' +
      '.pt-sw{width:16px;height:16px;box-shadow:inset 1px 1px 0 #808080,inset -1px -1px 0 #fff,inset 2px 2px 0 #404040;cursor:default}' +
      /* the colour dialog */
      '.cc-wrap{padding:0}' +
      '.cc-wrap > *{position:absolute}' +
      '.cc-full{display:none!important}' +
      '.cc-open .cc-full{display:block!important}' +
      '.cc-wrap button.w2k{min-width:0;padding-left:0;padding-right:0}' +
      '.cc-text{line-height:14px;white-space:nowrap;pointer-events:none}' +
      '.cc-r{text-align:right}' +
      '.cc-grid{outline:0}' +
      '.cc-sw{position:absolute;width:22px;height:19px;' +
        'box-shadow:inset -1px -1px 0 #fff,inset 1px 1px 0 #808080,inset -2px -2px 0 #D4D0C8,inset 2px 2px 0 #404040}' +
      '.cc-frame{position:absolute;width:26px;height:23px;border:1px solid #000;pointer-events:none}' +
      '.cc-prev{box-shadow:inset -1px -1px 0 #fff,inset 1px 1px 0 #808080}' +
      '.cc-wrap canvas{display:block;image-rendering:pixelated}' +
      '.cc-wrap .w2k-field{padding-left:3px;padding-right:2px}' +
      '.pt-xy{width:90px}' +
      '.pt-notools .pt-tools,.pt-nocolors .pt-colors,.pt-nostatus .pt-status{display:none}' +
      /* Taperlettre */
      '.tl-wrap{position:absolute;inset:0;display:flex;flex-direction:column;background:#D4D0C8}' +
      '.tl-bar{flex:0 0 26px;display:flex;align-items:center;gap:0;padding:0 2px;border-bottom:1px solid #808080;box-shadow:0 1px 0 #fff}' +
      /* The bar leaves 25px for its contents. The buttons (22px) and separators (20px) are
         even, so each takes a 1px margin below and the odd pixel of room goes under it,
         where Windows' whole-number centring puts it, instead of half a pixel either side. */
      '.tl-btn{width:23px;height:22px;margin-bottom:1px;border:0;padding:0;cursor:default;background:transparent no-repeat 3px 3px}' +
      '.tl-btn:hover{box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #808080}' +
      '.tl-btn:active,.tl-btn.on{box-shadow:inset 1px 1px 0 #808080,inset -1px -1px 0 #fff;background-position:4px 4px}' +
      '.tl-btn.on{background-color:#E8E8E8}' +
      '.tl-sep{flex:0 0 2px;height:20px;margin:0 4px 1px;box-shadow:inset 1px 0 0 #808080,inset -1px 0 0 #fff}' +
      '.tl-fmt .sh-combo{margin-right:4px}' +
      '.tl-font{width:140px}.tl-size{width:44px}.tl-sizecol{flex:0 0 52px}.tl-stylecol{flex:0 0 104px}' +
      '.tl-ruler{flex:0 0 20px;position:relative;overflow:hidden;margin:2px 2px 0;background:#fff;' + sunken + '}' +
      '.tl-marks{position:absolute;left:8px;right:4px;top:3px;bottom:3px;' +
        'background:repeating-linear-gradient(to right,#000 0 1px,transparent 1px 9px) 0 100%/100% 3px no-repeat}' +
      '.tl-marks span{position:absolute;top:-1px;line-height:12px}' +
      '.tl-page{position:relative;flex:1 1 auto;min-height:0;overflow:auto;margin:2px;background:#fff;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.tl-edit{min-height:100%;padding:2px 6px;outline:none;line-height:14px;font-family:"Citrouille UI";cursor:text}' +
      '.tl-edit p{margin:0}.tl-edit ul{margin:0;padding:0}.tl-edit li{margin-left:24px}' +
      /* a tab is as wide as it takes to reach the next stop, which the script sets */
      '.tl-tab{display:inline-block;white-space:pre;tab-size:1}' +
      '.tl-edit span.tl-tab[style]{line-height:inherit}' +
      /* text in another size makes its line as tall as that font, as WordPad's lines are;
         the font's height is a whole, even number of pixels, so the type stays on the grid */
      '.tl-edit span[style]{line-height:normal}' +
      /* a size with no pixel font is drawn from the outline and cut to whole pixels; so is
         markup from elsewhere that sets the plain pixel font at a size it was not made for */
      '.tl-edit span[style*="Scalable"],.tl-edit font[size],.tl-edit big,.tl-edit small,' +
        '.tl-edit h1,.tl-edit h2,.tl-edit h3,.tl-edit h4,.tl-edit h5,.tl-edit h6{filter:url(#tl-alias)}' +
      '.tl-dlgfield{display:block;width:100%;margin-bottom:2px}' +
      '.tl-edit img.tl-obj{vertical-align:bottom;cursor:default;image-rendering:pixelated}' +
      '.tl-edit span.tl-icon[style]{line-height:14px;box-sizing:border-box;justify-content:center}' +
      '.tl-icon[style] img{flex:1 1 0;min-height:0;width:100%;object-fit:contain;image-rendering:pixelated}' +
      /* the ruler's markers, the guide line that follows a drag, and a selected object's
         hatched frame and sizing handles */
      '.tl-rm{position:absolute;left:8px;top:0;width:0;height:0}' +
      '.tl-tabs{position:absolute;left:0;top:0}' +
      '.tl-mk{position:absolute;background-repeat:no-repeat;image-rendering:pixelated}' +
      '.tl-guide{position:absolute;top:0;width:1px;display:none;pointer-events:none;background:repeating-linear-gradient(to bottom,#000 0 1px,transparent 1px 2px)}' +
      '.tl-sel{position:absolute;pointer-events:none;z-index:2}' +
      '.tl-hatch{position:absolute;background:url(' + hatch + ')}' +
      '.tl-hatch-t{left:0;right:0;top:0;height:3px}.tl-hatch-b{left:0;right:0;bottom:0;height:3px}' +
      '.tl-hatch-l{left:0;top:0;bottom:0;width:3px}.tl-hatch-r{right:0;top:0;bottom:0;width:3px}' +
      '.tl-h{position:absolute;width:5px;height:5px;background:#000;pointer-events:auto}' +
      '.tl-icon{display:inline-flex;flex-direction:column;align-items:center;vertical-align:bottom;padding:2px 4px;cursor:default}' +
      '.tl-icon img{margin-bottom:2px}' +
      '.tl-objtop{flex:1 1 auto;min-height:0;display:flex;gap:10px}' +
      '.tl-objleft{flex:0 0 104px;display:flex;flex-direction:column;gap:8px;padding-top:18px}' +
      '.tl-objmid{flex:1 1 auto;min-width:0;display:flex;flex-direction:column}' +
      '.tl-objpane{flex:1 1 auto;min-height:0;flex-direction:column;gap:4px}' +
      '.tl-objlist{flex:1 1 auto;min-height:0}' +
      '.tl-objright{flex:0 0 84px;display:flex;flex-direction:column;gap:6px}' +
      '.tl-objright button.w2k{min-width:0;width:84px}' +
      '.tl-objicon{margin-top:4px;white-space:nowrap}' +
      '.tl-objprev{text-align:center}.tl-objprev img{display:block;margin:2px auto}' +
      '.tl-objres{flex:0 0 auto}' +
      '.tl-notool .tl-tools,.tl-nofmt .tl-fmt,.tl-noruler .tl-ruler,.tl-nostatus .tl-status{display:none}';
    document.head.appendChild(s);
  }

  /* ================= the programs list ================= */

  var R = APPS.registry;
  R.calculator = {
    label: 'Calculator', icon: I + 'calc32.png', icon16: I + 'calc16.png',
    exe: 'calc.exe', size: 92, dir: 'C:\\Citrouille\\System', group: 'Accessories',
    comment: 'Performs basic arithmetic tasks with an on-screen calculator',
    run: function () { return calculator(); }
  };
  R.cmd = {
    label: 'Command Prompt', icon: I + 'cmd32.png', icon16: I + 'cmd16.png',
    exe: 'cmd.exe', size: 232, dir: 'C:\\Citrouille\\System', group: 'Accessories',
    comment: 'Performs text-based (command-line) functions',
    run: function (node, path) { return cmdPrompt(node, path); }
  };
  R.paint = {
    label: 'Citrouille Paint', icon: I + 'paint32.png', icon16: I + 'paint16.png',
    exe: 'citpaint.exe', size: 340, dir: 'C:\\Citrouille\\System', group: 'Accessories',
    comment: 'Creates and edits drawings',
    run: function (node, path, opts) { return paint(node, path, opts); }
  };
  /* not part of the shell, so it is installed under Program Files like any program */
  R.taperlettre = {
    label: 'Taperlettre', icon: I + 'taper32.png', icon16: I + 'taper16.png',
    exe: 'taperlettre.exe', size: 196, group: 'Accessories',
    comment: 'Creates and edits text documents with complex formatting',
    run: function (node, path) { return taperlettre(node, path); }
  };

  /* colourDialog is the system's, which Display Properties' Other... opens too */
  /* the font list, sizes and family logic Notepad's Font dialog shares with Taperlettre's */
  var fonts = { list: FONTS, names: fontNames, sizes: SIZES, ptToPx: ptToPx, familiesAt: familiesAt, familiesAtPx: familiesAtPx, hasPixelFont: hasPixelFont,
             aliasIfScalable: aliasIfScalable, ensureAlias: ensureAlias };
  return { calculator: calculator, cmdPrompt: cmdPrompt, paint: paint, taperlettre: taperlettre, colourDialog: colourDialog,
           fonts: fonts };
})();
