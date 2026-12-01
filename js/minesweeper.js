/* Citrouille Tarte 2000 - Minesweeper

   Modelled on Windows 2000's: a 16px square for every cell, a mine counter and a timer in
   seven-segment digits either side of the face, three levels and a custom field, marks
   (?), best times kept for each level, and the game's own Help. The pictures are drawn
   pixel by pixel by tools/build-minesweeper-art.py and read from one sheet,
   assets/ui/minesweeper.png (see the table at the top of that script).

   Left button opens a square, right button cycles flag, question mark and clear, and both
   buttons (or the middle one) on an opened number open the squares round it once as many
   flags as the number are placed. The first square opened is never a mine.

   Minesweeper.seed(n) makes the next layouts repeatable, which the checks use. */

var Minesweeper = (function () {

  var I = 'assets/icons/', U = 'assets/ui/';
  var KEY = 'c2k.minesweeper';

  var LEVELS = {
    beginner:     { w: 9,  h: 9,  mines: 10 },
    intermediate: { w: 16, h: 16, mines: 40 },
    expert:       { w: 30, h: 16, mines: 99 }
  };
  var LEVEL_IDS = ['beginner', 'intermediate', 'expert'];
  var LIMITS = { minW: 8, maxW: 30, minH: 9, maxH: 24, minMines: 10 };

  /* positions on the sheet: cells across the top, then the digits, then the faces */
  var CELL = { COVERED: 0, FLAG: 1, QUESTION: 2, EMPTY: 3, NUMBER: 3, MINE: 12, HIT: 13, WRONG: 14, QUESTION_DOWN: 15 };
  var FACE = { SMILE: 0, SMILE_DOWN: 1, OOH: 2, DEAD: 3, COOL: 4 };

  /* ---------- the layouts, repeatable when seeded ---------- */
  var seedState = null;
  function rnd() {
    if (seedState === null) return Math.random();
    seedState = (seedState * 1664525 + 1013904223) >>> 0;
    return seedState / 4294967296;
  }
  function seed(n) { seedState = (n === null || n === undefined) ? null : (n >>> 0); }

  /* ---------- settings, kept in localStorage like the Control Panel's ---------- */
  function defaults() {
    return {
      level: 'beginner', w: 9, h: 9, mines: 10,
      marks: true, colour: true, sound: false, name: 'Anonymous',
      times: { beginner: { t: 999, name: 'Anonymous' }, intermediate: { t: 999, name: 'Anonymous' },
               expert: { t: 999, name: 'Anonymous' } }
    };
  }
  function loadSettings() {
    var s = defaults(), got = null;
    try { got = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
    if (got && typeof got === 'object') {
      ['level', 'w', 'h', 'mines', 'marks', 'colour', 'sound', 'name'].forEach(function (k) {
        if (got[k] !== undefined && got[k] !== null) s[k] = got[k];
      });
      LEVEL_IDS.forEach(function (l) {
        var t = got.times && got.times[l];
        if (t && typeof t.t === 'number') s.times[l] = { t: t.t, name: String(t.name || 'Anonymous') };
      });
    }
    if (s.level !== 'custom' && !LEVELS[s.level]) s.level = 'beginner';
    return s;
  }
  function saveSettings(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } }

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function ui() { return SHELL._ui; }

  /* ================= the window ================= */

  function open() {
    var ms = null;
    var win = WM.open({
      id: 'minesweeper', app: 'minesweeper', title: 'Minesweeper', icon: I + 'minesweeper16.png',
      width: 200, height: 260, resizable: false,
      menu: [
        { label: '&Game', items: function () { return ms ? gameMenu(ms) : []; } },
        { label: '&Help', items: function () { return ms ? helpMenu(ms) : []; } }
      ],
      onClose: function () { if (ms) ms.stop(); },
      build: function (body, w) { ms = build(body, w); w.ms = ms; }
    });
    win.accel = function (e) {
      if (!ms || e.ctrlKey || e.altKey) return false;
      if (e.key === 'F2') { ms.newGame(); return true; }
      if (e.key === 'F1') { APPS.helpTopics('minesweeper'); return true; }
      return false;
    };
    return win;
  }

  function gameMenu(ms) {
    var st = ms.settings;
    function level(id, label) {
      return { label: label, checked: st.level === id, action: function () { ms.setLevel(id); } };
    }
    return [
      { label: '&New', key: 'F2', action: function () { ms.newGame(); } },
      '-',
      level('beginner', '&Beginner'), level('intermediate', '&Intermediate'), level('expert', '&Expert'),
      { label: '&Custom...', checked: st.level === 'custom', action: function () { ms.customDialog(); } },
      '-',
      { label: '&Marks (?)', checked: st.marks, action: function () { ms.setMarks(!st.marks); } },
      { label: 'Co&lour', checked: st.colour, action: function () { ms.setColour(!st.colour); } },
      { label: '&Sound', checked: st.sound, action: function () { ms.setSound(!st.sound); } },
      '-',
      { label: 'Best &Times...', action: function () { ms.timesDialog(); } },
      '-',
      { label: 'E&xit', action: function () { WM.close(ms.win); } }
    ];
  }

  function helpMenu(ms) {
    return [
      { label: '&Contents', key: 'F1', action: function () { APPS.helpTopics('minesweeper'); } },
      { label: '&Search for Help on...', action: function () { HELP.openTab(1, 'minesweeper'); } },
      { label: '&Using Help', action: function () { APPS.helpTopics('usinghelp'); } },
      '-',
      { label: '&About Minesweeper', action: function () {
        APPS.dialog.quiet('About Minesweeper', 'Citrouille Minesweeper\nCitrouille Tarte 2000',
                          { icon: I + 'minesweeper16.png', symbol: I + 'minesweeper32.png' });
      } }
    ];
  }

  function build(body, win) {
    injectCss();
    var settings = loadSettings();
    var S = {                       /* the game in play */
      w: 9, h: 9, mines: 10,
      mine: null,                   /* 1 where a mine is */
      count: null,                  /* mines round a square */
      shown: null,                  /* opened */
      mark: null,                   /* 0 none, 1 flag, 2 question mark */
      started: false, over: false, won: false, lost: false,
      time: 0, left: 0, hit: -1,
      pressed: [], faceDown: false, ooh: false
    };
    var timer = null;

    var root = el('div', 'ms-root', body);
    var head = el('div', 'ms-head', root);
    var mineLed = led(head, 'ms-led-l'), timeLed = led(head, 'ms-led-r');
    var face = el('div', 'ms-face', head);
    var field = el('div', 'ms-field', root);
    var boardEl = el('div', 'ms-board', field);
    var cells = [];

    function led(parent, cls) {
      var box = el('div', 'ms-led ' + cls, parent), ds = [];
      for (var i = 0; i < 3; i++) ds.push(el('div', 'ms-digit', box));
      return {
        el: box, value: 0,
        set: function (n) {
          n = Math.max(-99, Math.min(999, Math.round(n)));
          this.value = n;
          var t = n < 0 ? '-' + ('0' + (-n)).slice(-2) : ('00' + n).slice(-3);
          for (var k = 0; k < 3; k++) {
            var ch = t.charAt(k), at = ch === '-' ? 10 : +ch;
            ds[k].style.backgroundPosition = (-13 * at) + 'px -16px';
          }
        }
      };
    }

    /* ----- the board ----- */
    function size() { return S.w * S.h; }
    function neighbours(i) {
      var x = i % S.w, y = (i - x) / S.w, out = [];
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        var nx = x + dx, ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < S.w && ny < S.h) out.push(ny * S.w + nx);
      }
      return out;
    }
    function fill(n, v) { var a = []; for (var i = 0; i < n; i++) a.push(v); return a; }

    function newGame() {
      stopTimer();
      var lv = settings.level === 'custom' ? { w: settings.w, h: settings.h, mines: settings.mines }
                                           : LEVELS[settings.level];
      var resize = S.w !== lv.w || S.h !== lv.h || !cells.length;
      S.w = lv.w; S.h = lv.h; S.mines = lv.mines;
      S.mine = fill(size(), 0); S.count = fill(size(), 0); S.shown = fill(size(), false); S.mark = fill(size(), 0);
      S.started = false; S.over = false; S.won = false; S.lost = false; S.laid = false;
      S.time = 0; S.left = S.mines; S.hit = -1; S.pressed = []; S.ooh = false; S.faceDown = false;
      if (resize) buildCells();
      fit();
      paintAll();
    }

    function buildCells() {
      boardEl.innerHTML = '';
      cells = [];
      boardEl.style.width = (S.w * 16) + 'px';
      boardEl.style.height = (S.h * 16) + 'px';
      for (var i = 0; i < size(); i++) cells.push(el('div', 'ms-cell', boardEl));
    }

    /* The window is sized so that its client area is exactly the game: 16 pixels a square
       and 24 round it across, 67 down (an outer edge of 3, a gap of 6, the face's panel of 37,
       another gap of 6, and the field's edge of 3 each side of the squares) */
    function fit() {
      var cw = S.w * 16 + 24, ch = S.h * 16 + 67;
      root.style.width = cw + 'px'; root.style.height = ch + 'px';
      head.style.width = (S.w * 16 + 6) + 'px';
      face.style.left = Math.floor((S.w * 16 + 2 - 24) / 2) + 'px';
      if (win.maximized) return;
      win.el.style.width = (cw + 40) + 'px'; win.el.style.height = (ch + 80) + 'px';
      var dw = win.el.offsetWidth - body.clientWidth, dh = win.el.offsetHeight - body.clientHeight;
      win.el.style.width = (cw + dw) + 'px'; win.el.style.height = (ch + dh) + 'px';
      win.rect.w = cw + dw; win.rect.h = ch + dh;
      /* a bigger field must not run off the screen */
      var r = win.rect;
      var left = parseInt(win.el.style.left, 10) || 0, top = parseInt(win.el.style.top, 10) || 0;
      if (left + r.w > SCREEN.w) { left = Math.max(0, SCREEN.w - r.w); win.el.style.left = left + 'px'; }
      if (top + r.h > SCREEN.h - 28) { top = Math.max(0, SCREEN.h - 28 - r.h); win.el.style.top = top + 'px'; }
      win.rect.x = left; win.rect.y = top;
    }

    function cellSprite(i) {
      if (S.shown[i]) {
        if (S.mine[i]) return S.hit === i ? CELL.HIT : CELL.MINE;
        return CELL.NUMBER + S.count[i];
      }
      if (S.lost) {
        if (S.mine[i] && S.mark[i] !== 1) return CELL.MINE;
        if (!S.mine[i] && S.mark[i] === 1) return CELL.WRONG;
      }
      if (S.mark[i] === 1) return CELL.FLAG;
      var down = S.pressed.indexOf(i) >= 0;
      if (S.mark[i] === 2) return down ? CELL.QUESTION_DOWN : CELL.QUESTION;
      return down ? CELL.EMPTY : CELL.COVERED;
    }
    function paintCell(i) {
      var n = cellSprite(i);
      cells[i].style.backgroundPosition = (-16 * n) + 'px 0';
      cells[i]._n = n;
    }
    function faceSprite() {
      if (S.lost) return FACE.DEAD;
      if (S.won) return FACE.COOL;
      if (S.faceDown) return FACE.SMILE_DOWN;
      return S.ooh ? FACE.OOH : FACE.SMILE;
    }
    function paintFace() {
      face._n = faceSprite();
      face.style.backgroundPosition = (-24 * face._n) + 'px -39px';
    }
    function paintAll() {
      for (var i = 0; i < size(); i++) paintCell(i);
      paintFace();
      mineLed.set(S.left);
      timeLed.set(S.time);
    }

    /* ----- play ----- */
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function tick() {
      if (S.over || !S.started) return;
      if (S.time < 999) S.time++;
      timeLed.set(S.time);
      if (settings.sound) SND.tone([1500], 20);
    }
    function startTimer() {
      if (timer) return;
      S.time = 1;
      timeLed.set(S.time);
      timer = setInterval(tick, 1000);
    }

    /* mines are laid at the first square opened, never under it */
    function layMines(safe) {
      var pool = [];
      for (var i = 0; i < size(); i++) if (i !== safe) pool.push(i);
      for (var k = pool.length - 1; k > 0; k--) {
        var j = Math.floor(rnd() * (k + 1)), t = pool[k]; pool[k] = pool[j]; pool[j] = t;
      }
      var n = Math.min(S.mines, pool.length);
      var list = [];
      for (var m = 0; m < n; m++) list.push(pool[m]);
      setMines(list);
    }
    function setMines(list) {
      S.mine = fill(size(), 0);
      list.forEach(function (i) { S.mine[i] = 1; });
      for (var c = 0; c < size(); c++) {
        var n = 0;
        neighbours(c).forEach(function (nb) { if (S.mine[nb]) n++; });
        S.count[c] = n;
      }
      S.laid = true;
    }

    function begin(i) {
      if (S.started) return;
      if (!S.laid) layMines(i);
      S.started = true;
      startTimer();
    }

    /* opens a square and, where nothing is round it, the squares round that */
    function flood(i) {
      var stack = [i];
      while (stack.length) {
        var at = stack.pop();
        if (S.shown[at] || S.mark[at] === 1) continue;
        S.shown[at] = true; S.mark[at] = 0;
        paintCell(at);
        if (S.count[at] === 0 && !S.mine[at]) neighbours(at).forEach(function (n) { if (!S.shown[n]) stack.push(n); });
      }
    }

    function open1(i) {
      if (S.over || S.shown[i] || S.mark[i] === 1) return;
      begin(i);
      if (S.mine[i]) { lose(i); return; }
      flood(i);
      checkWin();
    }

    function toggleMark(i) {
      if (S.over || S.shown[i]) return;
      var m = S.mark[i];
      if (m === 0) m = 1;
      else if (m === 1) m = settings.marks ? 2 : 0;
      else m = 0;
      if (S.mark[i] === 1) S.left++;
      if (m === 1) S.left--;
      S.mark[i] = m;
      paintCell(i);
      mineLed.set(S.left);
    }

    function chord(i) {
      if (S.over || !S.shown[i] || S.count[i] === 0) return;
      var nb = neighbours(i), flags = 0;
      nb.forEach(function (n) { if (S.mark[n] === 1) flags++; });
      if (flags !== S.count[i]) return;
      var boom = -1;
      nb.forEach(function (n) {
        if (S.shown[n] || S.mark[n] === 1) return;
        if (S.mine[n]) { if (boom < 0) boom = n; } else flood(n);
      });
      if (boom >= 0) { lose(boom); return; }
      checkWin();
    }

    function lose(i) {
      S.over = true; S.lost = true; S.hit = i; S.shown[i] = true;
      stopTimer();
      for (var k = 0; k < size(); k++) if (S.mine[k] && S.mark[k] !== 1) S.shown[k] = k === i;
      paintAll();
      if (settings.sound) SND.tone([300, 200, 120], 120);
    }

    function checkWin() {
      for (var i = 0; i < size(); i++) if (!S.mine[i] && !S.shown[i]) return;
      S.over = true; S.won = true;
      stopTimer();
      for (var k = 0; k < size(); k++) if (S.mine[k]) S.mark[k] = 1;
      S.left = 0;
      paintAll();
      if (settings.sound) SND.tone([523, 659, 784, 1047], 90);
      record();
    }

    /* the fastest time of a level is kept with its owner's name; a custom field has none */
    function record() {
      var lv = settings.level;
      if (lv === 'custom') return;
      var best = settings.times[lv];
      if (S.time >= best.t) return;
      nameDialog(lv, S.time);
    }

    /* ----- the pointer ----- */
    var held = 0, chording = false, spent = false, listening = false;
    function cellAt(e) {
      var r = boardEl.getBoundingClientRect();
      if (!r.width) return -1;
      var k = r.width / (S.w * 16);
      var x = Math.floor((e.clientX - r.left) / k / 16), y = Math.floor((e.clientY - r.top) / k / 16);
      if (x < 0 || y < 0 || x >= S.w || y >= S.h) return -1;
      return y * S.w + x;
    }
    function press(list) {
      var old = S.pressed;
      S.pressed = list;
      old.concat(list).forEach(function (i) { paintCell(i); });
      var ooh = list.length > 0;
      if (ooh !== S.ooh) { S.ooh = ooh; paintFace(); }
    }
    function pressFor(i) {
      if (i < 0 || S.over) return [];
      if (chording) {
        return neighbours(i).concat(S.shown[i] ? [] : [i]).filter(function (n) { return !S.shown[n] && S.mark[n] !== 1; });
      }
      return !S.shown[i] && S.mark[i] !== 1 ? [i] : [];
    }
    function bitOf(e) { return e.button === 0 ? 1 : e.button === 2 ? 2 : e.button === 1 ? 4 : 0; }

    boardEl.addEventListener('mousedown', function (e) {
      var bit = bitOf(e);
      if (!bit) return;
      e.preventDefault();
      if (S.over && !held) return;
      held |= bit;
      var i = cellAt(e);
      if (!listening) {
        listening = true;
        document.addEventListener('mousemove', move, true);
        document.addEventListener('mouseup', up, true);
      }
      if (held === 2) { toggleMark(i); spent = true; return; }
      if ((held & 4) || held === 3) { chording = true; spent = false; }
      if (!spent) press(pressFor(i));
    });
    boardEl.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    function move(e) {
      if (!held || spent) return;
      press(pressFor(cellAt(e)));
    }
    function up(e) {
      var bit = bitOf(e);
      var i = cellAt(e);
      if (!spent && held) {
        if (chording) { press([]); chord(i); spent = true; }
        else if (bit === 1) { press([]); spent = true; if (i >= 0) open1(i); }
      }
      held &= ~bit;
      if (!held) {
        chording = false; spent = false; listening = false;
        document.removeEventListener('mousemove', move, true);
        document.removeEventListener('mouseup', up, true);
        press([]);
      }
    }
    boardEl.addEventListener('mouseleave', function () { if (!held) press([]); });

    /* the face is a button: it is pressed while the pointer is down on it, and starts a
       new game when the pointer is let go of over it */
    face.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      S.faceDown = true; paintFace();
      function release(ev) {
        document.removeEventListener('mouseup', release, true);
        var r = face.getBoundingClientRect();
        var over = ev.clientX >= r.left && ev.clientX < r.right && ev.clientY >= r.top && ev.clientY < r.bottom;
        S.faceDown = false;
        if (over) newGame(); else paintFace();
      }
      document.addEventListener('mouseup', release, true);
    });

    /* ----- the settings ----- */
    function apply() { root.classList.toggle('ms-mono', !settings.colour); }
    function setLevel(id) {
      settings.level = id;
      var lv = LEVELS[id];
      settings.w = lv.w; settings.h = lv.h; settings.mines = lv.mines;
      saveSettings(settings); newGame();
    }
    function setCustom(h, w, m) {
      h = Math.max(LIMITS.minH, Math.min(LIMITS.maxH, h | 0));
      w = Math.max(LIMITS.minW, Math.min(LIMITS.maxW, w | 0));
      m = Math.max(LIMITS.minMines, Math.min((h - 1) * (w - 1), m | 0));
      settings.level = 'custom'; settings.h = h; settings.w = w; settings.mines = m;
      saveSettings(settings); newGame();
    }
    function setMarks(on) {
      settings.marks = !!on;
      if (!on) for (var i = 0; i < size(); i++) if (S.mark[i] === 2) { S.mark[i] = 0; paintCell(i); }
      saveSettings(settings);
    }
    function setColour(on) { settings.colour = !!on; saveSettings(settings); apply(); }
    function setSound(on) { settings.sound = !!on; saveSettings(settings); }

    /* ----- dialogs ----- */
    function customDialog() {
      var u = ui(), fh, fw, fm;
      u.box('ms-custom', 'Custom Field', I + 'minesweeper16.png', 206, 142, function (d, w) {
        d.style.flexDirection = 'row';
        var left = el('div', null, d), right = el('div', null, d);
        left.style.cssText = 'display:flex;flex-direction:column;gap:6px;flex:1 1 auto;padding-top:2px';
        right.style.cssText = 'display:flex;flex-direction:column;gap:6px;flex:0 0 75px';
        function line(label, v) {
          var f = u.field(String(v)); f.style.width = '40px'; f.maxLength = 3;
          var lab = u.text(label); lab.style.width = '50px';
          left.appendChild(u.row(lab, f));
          return f;
        }
        fh = line('Height:', settings.h); fw = line('Width:', settings.w); fm = line('Mines:', settings.mines);
        var ok = u.button('OK', function () {
          WM.close(w);
          setCustom(parseInt(fh.value, 10) || LIMITS.minH, parseInt(fw.value, 10) || LIMITS.minW,
                    parseInt(fm.value, 10) || LIMITS.minMines);
        });
        w.defButton = ok;
        right.appendChild(ok);
        right.appendChild(u.button('Cancel', function () { WM.close(w); }));
        setTimeout(function () { fh.focus(); fh.select(); }, 20);
      });
    }

    var TIMES_NAMES = [['beginner', 'Beginner:'], ['intermediate', 'Intermediate:'], ['expert', 'Expert:']];
    function timesDialog() {
      var u = ui(), rows = {};
      return u.box('ms-times', 'Fastest Mine Sweepers', I + 'minesweeper16.png', 290, 150, function (d, w) {
        var grid = el('div', null, d);
        grid.style.cssText = 'display:flex;flex-direction:column;gap:6px;padding:6px 0 0 6px';
        function paint() {
          TIMES_NAMES.forEach(function (p) {
            var t = settings.times[p[0]];
            rows[p[0]].time.textContent = t.t + ' seconds';
            rows[p[0]].name.textContent = t.name;
          });
        }
        TIMES_NAMES.forEach(function (p) {
          var r = el('div', null, grid), a = u.text(p[1]), b = u.text(''), c = u.text('');
          r.style.cssText = 'display:flex;gap:6px';
          a.style.width = '80px'; b.style.width = '70px';
          r.appendChild(a); r.appendChild(b); r.appendChild(c);
          rows[p[0]] = { time: b, name: c };
        });
        paint();
        var ok = u.button('OK', function () { WM.close(w); });
        w.defButton = ok;
        var reset = u.button('Reset Scores', function () {
          settings.times = defaults().times; saveSettings(settings); paint();
        });
        d.appendChild(u.btnRow(reset, ok));
      });
    }

    var NAME_TEXT = {
      beginner: 'You have the fastest time for beginner level.',
      intermediate: 'You have the fastest time for intermediate level.',
      expert: 'You have the fastest time for expert level.'
    };
    function nameDialog(level, time) {
      var u = ui();
      u.box('ms-name', 'Minesweeper', I + 'minesweeper16.png', 280, 150, function (d, w) {
        var done = false, f;
        function finish() {
          if (done) return;
          done = true;
          var n = (f.value || '').replace(/^\s+|\s+$/g, '') || 'Anonymous';
          settings.times[level] = { t: time, name: n };
          settings.name = n;
          saveSettings(settings);
          WM.close(w);
          timesDialog();
        }
        d.appendChild(u.text(NAME_TEXT[level] + '\nPlease enter your name.'));
        f = u.field(settings.name); f.maxLength = 32;
        d.appendChild(f);
        var ok = u.button('OK', finish);
        w.defButton = ok;
        w.onEscape = finish;
        d.appendChild(u.btnRow(ok));
        setTimeout(function () { f.focus(); f.select(); }, 20);
      }, { onClose: function () { /* closing the box keeps the time under the last name used */
        var cur = settings.times[level];
        if (cur.t > time) { settings.times[level] = { t: time, name: settings.name }; saveSettings(settings); }
      } });
    }

    /* ----- what the checks and the menus use ----- */
    var api = {
      win: win, state: S, settings: settings, newGame: newGame, setLevel: setLevel, setCustom: setCustom,
      setMarks: setMarks, setColour: setColour, setSound: setSound,
      customDialog: customDialog, timesDialog: timesDialog,
      open: open1, mark: toggleMark, chord: chord, tick: tick,
      /* puts the mines where the list says before the first square is opened */
      place: function (list) { if (!S.started) setMines(list); },
      cell: function (i) { return cells[i]; }, cells: function () { return cells; },
      face: face, mineLed: mineLed, timeLed: timeLed, board: boardEl, root: root,
      sprite: function (i) { return cells[i]._n; }, faceSprite: function () { return face._n; },
      stop: function () { stopTimer(); document.removeEventListener('mousemove', move, true); document.removeEventListener('mouseup', up, true); }
    };
    apply();
    newGame();
    return api;
  }

  function injectCss() {
    if (document.getElementById('ms-css')) return;
    var s = document.createElement('style');
    s.id = 'ms-css';
    s.textContent =
      '.ms-root{position:absolute;left:0;top:0;background:#D4D0C8;padding:6px;' +
        'border:3px solid transparent;border-image:url(' + U + 'ms-outer.png) 3}' +
      '.ms-mono{filter:grayscale(1)}' +
      '.ms-head{position:relative;height:37px;margin-bottom:6px;' +
        'border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.ms-led{position:absolute;top:4px;width:41px;height:25px;background:#000;' +
        'border:1px solid transparent;border-image:var(--thin-sunken-edge)}' +
      '.ms-led-l{left:5px}.ms-led-r{right:5px}' +
      '.ms-digit{float:left;width:13px;height:23px;background:url(' + U + 'minesweeper.png) 0 -16px no-repeat}' +
      '.ms-face{position:absolute;top:4px;width:24px;height:24px;' +
        'background:url(' + U + 'minesweeper.png) 0 -39px no-repeat}' +
      '.ms-field{width:100%;border:3px solid transparent;border-image:url(' + U + 'ms-field.png) 3;' +
        'padding:0;display:block}' +
      '.ms-board{display:flex;flex-wrap:wrap;align-content:flex-start}' +
      '.ms-cell{width:16px;height:16px;flex:0 0 16px;' +
        'background:url(' + U + 'minesweeper.png) 0 0 no-repeat}';
    document.head.appendChild(s);
  }

  /* ---------- the program ---------- */
  APPS.registry.minesweeper = {
    label: 'Minesweeper', icon: I + 'minesweeper32.png', icon16: I + 'minesweeper16.png',
    exe: 'minesweeper.exe', size: 24, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Games',
    comment: 'Clears a field of mines without setting one off',
    run: function () { return open(); }
  };

  return { open: open, seed: seed, LEVELS: LEVELS, build: build };
})();
