/* Citrouille Tarte 2000 - Minesweeper, fully playable */

var Minesweeper = (function () {

  var LEVELS = {
    beginner:     { w: 9,  h: 9,  mines: 10 },
    intermediate: { w: 16, h: 16, mines: 40 },
    expert:       { w: 30, h: 16, mines: 99 }
  };

  var NUMCOL = ['', '#0000FF', '#008000', '#FF0000', '#000080',
                '#800000', '#008080', '#000000', '#808080'];

  function build(body, win) {
    var state = {
      level: 'beginner',
      w: 0, h: 0, mines: 0,
      grid: null, revealed: null, flagged: null,
      started: false, dead: false, won: false,
      time: 0, timer: null, left: 0
    };

    injectCss();

    var root = document.createElement('div');
    root.className = 'ms-root';
    body.appendChild(root);

    var panel = document.createElement('div');
    panel.className = 'ms-panel';
    root.appendChild(panel);

    var head = document.createElement('div');
    head.className = 'ms-head';
    panel.appendChild(head);

    var mineDisp = counter(); head.appendChild(mineDisp.el);
    var face = document.createElement('button');
    face.className = 'ms-face';
    head.appendChild(face);
    var timeDisp = counter(); head.appendChild(timeDisp.el);

    var boardEl = document.createElement('div');
    boardEl.className = 'ms-board';
    panel.appendChild(boardEl);

    face.onclick = function () { reset(state.level); };

    win.menuHook = function (level) { reset(level); };

    function counter() {
      var e = document.createElement('div');
      e.className = 'ms-counter';
      return {
        el: e,
        set: function (n) {
          n = Math.max(-99, Math.min(999, n));
          var s = (n < 0 ? '-' : '') + String(Math.abs(n)).padStart(n < 0 ? 2 : 3, '0');
          e.textContent = s;
        }
      };
    }

    function reset(level) {
      state.level = level || state.level;
      var L = LEVELS[state.level];
      state.w = L.w; state.h = L.h; state.mines = L.mines;
      state.grid = new Array(L.w * L.h).fill(0);
      state.revealed = new Array(L.w * L.h).fill(false);
      state.flagged = new Array(L.w * L.h).fill(false);
      state.started = false; state.dead = false; state.won = false;
      state.time = 0; state.left = L.mines;
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      timeDisp.set(0);
      mineDisp.set(state.left);
      face.textContent = ':)';
      drawBoard();
      sizeWindow();
    }

    function sizeWindow() {
      if (win.maximized) return;
      var w = state.w * 16 + 20 + 6;
      var h = state.h * 16 + 20 + 33 + 18 + 6 + 21;
      win.el.style.width = w + 'px';
      win.el.style.height = h + 'px';
    }

    function drawBoard() {
      boardEl.innerHTML = '';
      boardEl.style.width = (state.w * 16) + 'px';
      boardEl.style.height = (state.h * 16) + 'px';
      for (var i = 0; i < state.w * state.h; i++) {
        var c = document.createElement('div');
        c.className = 'ms-cell';
        c.dataset.i = i;
        boardEl.appendChild(c);
      }
      paint();
    }

    function idx(x, y) { return y * state.w + x; }

    function neighbours(i) {
      var x = i % state.w, y = Math.floor(i / state.w), out = [];
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        var nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= state.w || ny >= state.h) continue;
        out.push(idx(nx, ny));
      }
      return out;
    }

    function layMines(safe) {
      var pool = [];
      var protectedSet = neighbours(safe).concat([safe]);
      for (var i = 0; i < state.w * state.h; i++) {
        if (protectedSet.indexOf(i) < 0) pool.push(i);
      }
      for (var k = pool.length - 1; k > 0; k--) {
        var j = Math.floor(Math.random() * (k + 1));
        var t = pool[k]; pool[k] = pool[j]; pool[j] = t;
      }
      var n = Math.min(state.mines, pool.length);
      for (var m = 0; m < n; m++) state.grid[pool[m]] = -1;
      for (var c = 0; c < state.grid.length; c++) {
        if (state.grid[c] === -1) continue;
        var count = 0;
        neighbours(c).forEach(function (nb) { if (state.grid[nb] === -1) count++; });
        state.grid[c] = count;
      }
    }

    function startTimer() {
      if (state.timer) return;
      state.timer = setInterval(function () {
        state.time++;
        timeDisp.set(state.time);
        if (state.time >= 999) clearInterval(state.timer);
      }, 1000);
    }

    function reveal(i) {
      if (state.revealed[i] || state.flagged[i]) return;
      state.revealed[i] = true;
      if (state.grid[i] === 0) neighbours(i).forEach(reveal);
    }

    function chord(i) {
      var flags = 0;
      var nbs = neighbours(i);
      nbs.forEach(function (n) { if (state.flagged[n]) flags++; });
      if (flags !== state.grid[i]) return;
      nbs.forEach(function (n) {
        if (!state.flagged[n] && !state.revealed[n]) {
          if (state.grid[n] === -1) { boom(n); }
          else reveal(n);
        }
      });
    }

    function boom(i) {
      state.dead = true;
      state.revealed[i] = true;
      state.hitMine = i;
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      face.textContent = 'X(';
      for (var k = 0; k < state.grid.length; k++) {
        if (state.grid[k] === -1 && !state.flagged[k]) state.revealed[k] = true;
      }
    }

    function checkWin() {
      for (var i = 0; i < state.grid.length; i++) {
        if (state.grid[i] !== -1 && !state.revealed[i]) return;
      }
      state.won = true;
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      face.textContent = 'B)';
      for (var k = 0; k < state.grid.length; k++) {
        if (state.grid[k] === -1) state.flagged[k] = true;
      }
      state.left = 0;
      mineDisp.set(0);
    }

    function paint() {
      var cells = boardEl.children;
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i];
        c.className = 'ms-cell';
        c.textContent = '';
        c.style.color = '';
        if (state.flagged[i] && !state.revealed[i]) {
          c.classList.add('flag');
          c.textContent = 'P';
        } else if (state.revealed[i]) {
          c.classList.add('open');
          if (state.grid[i] === -1) {
            c.classList.add('mine');
            if (state.hitMine === i) c.classList.add('boom');
            c.textContent = '*';
          } else if (state.grid[i] > 0) {
            c.textContent = state.grid[i];
            c.style.color = NUMCOL[state.grid[i]];
          }
        }
      }
    }

    boardEl.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    boardEl.addEventListener('mousedown', function (e) {
      if (state.dead || state.won) return;
      var t = e.target;
      if (!t.classList.contains('ms-cell')) return;
      if (e.button === 0) face.textContent = ':O';
    });

    boardEl.addEventListener('mouseup', function (e) {
      if (state.dead || state.won) return;
      var t = e.target;
      if (!t.classList.contains('ms-cell')) { face.textContent = ':)'; return; }
      var i = parseInt(t.dataset.i, 10);

      if (e.button === 2) {
        if (state.revealed[i]) return;
        state.flagged[i] = !state.flagged[i];
        state.left += state.flagged[i] ? -1 : 1;
        mineDisp.set(state.left);
        paint();
        return;
      }

      if (e.button !== 0) return;
      face.textContent = ':)';

      if (!state.started) {
        layMines(i);
        state.started = true;
        startTimer();
      }

      if (state.revealed[i]) { chord(i); }
      else if (state.grid[i] === -1) { boom(i); }
      else { reveal(i); }

      paint();
      if (!state.dead) checkWin();
    });

    reset('beginner');
  }

  function injectCss() {
    if (document.getElementById('ms-css')) return;
    var s = document.createElement('style');
    s.id = 'ms-css';
    s.textContent =
      '.ms-root{position:absolute;inset:0;background:#D4D0C8;padding:5px}' +
      '.ms-panel{display:inline-block;padding:5px;background:#D4D0C8;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.ms-head{display:flex;align-items:center;justify-content:space-between;' +
        'height:27px;margin-bottom:5px;padding:3px;background:#D4D0C8;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.ms-counter{width:39px;height:23px;background:#000;color:#f00;' +
        'font-family:"Courier New",monospace;font-size:18px;font-weight:bold;' +
        'line-height:23px;text-align:center;letter-spacing:1px}' +
      '.ms-face{width:24px;height:24px;background:#D4D0C8;border:0;cursor:default;' +
        'font-family:Tahoma,sans-serif;font-size:10px;font-weight:bold;' +
        'box-shadow:inset -1px -1px 0 #404040,inset 1px 1px 0 #fff,' +
        'inset -2px -2px 0 #808080,inset 2px 2px 0 #D4D0C8}' +
      '.ms-face:active{box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040}' +
      '.ms-board{display:flex;flex-wrap:wrap;align-content:flex-start;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,' +
        'inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.ms-cell{width:16px;height:16px;flex:0 0 16px;background:#D4D0C8;' +
        'font-family:Tahoma,sans-serif;font-size:11px;font-weight:bold;' +
        'line-height:16px;text-align:center;cursor:default;' +
        'box-shadow:inset -1px -1px 0 #808080,inset 1px 1px 0 #fff}' +
      '.ms-cell.open{box-shadow:inset 1px 1px 0 #808080;background:#D4D0C8}' +
      '.ms-cell.mine{background:#D4D0C8}' +
      '.ms-cell.boom{background:#f00}' +
      '.ms-cell.flag{color:#f00}';
    document.head.appendChild(s);
  }

  return { build: build, LEVELS: LEVELS };
})();
