/* Citrouille Tarte 2000 - Solitaire (Klondike)

   Modelled on Windows 2000's Solitaire. Seven row stacks (tableau), the deck (stock) and the
   card turned up beside it (waste), and four suit stacks (foundations). Click the deck to turn
   one card or three, drag a card or a run of cards to another row stack or a suit stack,
   double-click a card to send it to a suit stack, right-click the table or press Ctrl+A to
   send every card that can go. The cards are drawn by tools/build-cards.py and read from
   assets/ui/cards.png (faces), cardbacks.png and cardslots.png.

   Mouse positions are read against the table's own rectangle and the screen's scale
   (WM.screenScale), so they are right at every display scale, in Stretch to fit too.
   Solitaire.seed(n) makes the next deals repeatable, which the checks use. */

var Solitaire = (function () {

  var I = 'assets/icons/', U = 'assets/ui/';
  var KEY = 'c2k.solitaire';

  var CW = 71, CH = 96, GAP = 12, MX = 10, MY = 10;
  var DOWN = 3, UP = 15, FAN = 15;
  var ROW2 = MY + CH + GAP;
  var TW = MX * 2 + 7 * CW + 6 * GAP, TH = 432, STATUS = 20;
  var SUITS = 4, BACKS = 12;

  /* ---------- the deals, repeatable when seeded ---------- */
  var seedState = null;
  function rnd() {
    if (seedState === null) return Math.random();
    seedState = (seedState * 1664525 + 1013904223) >>> 0;
    return seedState / 4294967296;
  }
  function seed(n) { seedState = (n === null || n === undefined) ? null : (n >>> 0); }

  /* ---------- settings, kept in localStorage like the Control Panel's ---------- */
  function defaults() {
    return { draw3: false, scoring: 'standard', timed: true, status: true, outline: false, keep: false, back: 0 };
  }
  function loadSettings() {
    var s = defaults(), got = null;
    try { got = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
    if (got && typeof got === 'object') {
      Object.keys(s).forEach(function (k) { if (got[k] !== undefined && got[k] !== null) s[k] = got[k]; });
    }
    if (['standard', 'vegas', 'none'].indexOf(s.scoring) < 0) s.scoring = 'standard';
    s.back = Math.max(0, Math.min(BACKS - 1, s.back | 0));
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
  function isRed(suit) { return suit === 1 || suit === 2; }
  function colX(col) { return MX + col * (CW + GAP); }

  /* ================= the window ================= */

  function open() {
    var sol = null;
    var win = WM.open({
      id: 'solitaire', app: 'solitaire', title: 'Solitaire', icon: I + 'solitaire16.png',
      width: TW + 6, height: TH + STATUS + 70, minWidth: 300, minHeight: 240,
      menu: [
        { label: '&Game', items: function () { return sol ? gameMenu(sol) : []; } },
        { label: '&Help', items: function () { return sol ? helpMenu(sol) : []; } }
      ],
      onClose: function () { if (sol) sol.stop(); },
      build: function (body, w) { sol = build(body, w); w.sol = sol; }
    });
    win.accel = function (e) {
      if (!sol) return false;
      var k = e.key;
      if (!e.altKey && !e.ctrlKey && k === 'F2') { sol.deal(); return true; }
      if (!e.altKey && !e.ctrlKey && k === 'F1') { APPS.helpTopics('solitaire'); return true; }
      if (e.ctrlKey && !e.altKey && (k === 'z' || k === 'Z')) { sol.undo(); return true; }
      if (e.ctrlKey && !e.altKey && (k === 'a' || k === 'A')) { sol.autoplay(); return true; }
      return false;
    };
    return win;
  }

  function gameMenu(sol) {
    return [
      { label: '&Deal', key: 'F2', action: function () { sol.deal(); } },
      '-',
      { label: '&Undo', ctx: 'sol', key: 'Ctrl+Z', disabled: !sol.canUndo(), action: function () { sol.undo(); } },
      { label: 'De&ck...', action: function () { sol.deckDialog(); } },
      { label: '&Options...', action: function () { sol.optionsDialog(); } },
      '-',
      { label: 'E&xit', action: function () { WM.close(sol.win); } }
    ];
  }

  function helpMenu(sol) {
    return [
      { label: '&Contents', key: 'F1', action: function () { APPS.helpTopics('solitaire'); } },
      { label: '&Search for Help on...', action: function () { HELP.openTab(1, 'solitaire'); } },
      { label: '&Using Help', action: function () { APPS.helpTopics('usinghelp'); } },
      '-',
      { label: '&About Solitaire', action: function () {
        APPS.dialog.quiet('About Solitaire', 'Citrouille Solitaire\nCitrouille Tarte 2000',
                          { icon: I + 'solitaire16.png', symbol: I + 'solitaire32.png' });
      } }
    ];
  }

  function build(body, win) {
    injectCss();
    var settings = loadSettings();

    /* the cards: id is suit * 13 + rank, suits in the order clubs, diamonds, hearts, spades */
    var C = [];
    var S = {
      stock: [], waste: [], found: [[], [], [], []], tab: [[], [], [], [], [], [], []],
      fan: 0, passes: 0, score: 0, time: 0, running: 0,
      started: false, over: false, won: false, animating: false
    };
    var undoState = null;
    var timer = null, anim = null;

    var root = el('div', 'sol-root', body);
    var table = el('div', 'sol-table', root);
    var status = el('div', 'statusbar sol-status', root);
    var scoreCell = el('span', 'grow', status, '');
    var timeCell = el('span', 'sol-time', status, '');

    /* the empty places, under the cards */
    var stockSlot = el('div', 'sol-slot', table);
    stockSlot.style.left = colX(0) + 'px'; stockSlot.style.top = MY + 'px';
    var slots = [];
    function slot(x, y) {
      var s = el('div', 'sol-slot', table);
      s.style.left = x + 'px'; s.style.top = y + 'px';
      slots.push(s);
      return s;
    }
    slot(colX(1), MY);
    for (var j = 0; j < 4; j++) slot(colX(3 + j), MY);
    for (var t = 0; t < 7; t++) slot(colX(t), ROW2);

    for (var id = 0; id < 52; id++) {
      var c = { id: id, s: Math.floor(id / 13), r: id % 13, up: false, el: el('div', 'sol-card', table) };
      c.el._card = c;
      C.push(c);
    }

    /* ----- where a card is ----- */
    function locate(card) {
      var i, k;
      if ((k = S.stock.indexOf(card)) >= 0) return { kind: 'stock', i: 0, idx: k };
      if ((k = S.waste.indexOf(card)) >= 0) return { kind: 'waste', i: 0, idx: k };
      for (i = 0; i < 4; i++) if ((k = S.found[i].indexOf(card)) >= 0) return { kind: 'found', i: i, idx: k };
      for (i = 0; i < 7; i++) if ((k = S.tab[i].indexOf(card)) >= 0) return { kind: 'tab', i: i, idx: k };
      return null;
    }
    function pileOf(kind, i) {
      return kind === 'stock' ? S.stock : kind === 'waste' ? S.waste : kind === 'found' ? S.found[i] : S.tab[i];
    }

    /* ----- drawing ----- */
    function show(card) {
      var key = card.up ? 'f' + card.id : 'b' + settings.back;
      if (card.el._key === key) return;
      card.el._key = key;
      if (card.up) {
        card.el.style.backgroundImage = 'url(' + U + 'cards.png)';
        card.el.style.backgroundPosition = (-card.r * CW) + 'px ' + (-card.s * CH) + 'px';
      } else {
        card.el.style.backgroundImage = 'url(' + U + 'cardbacks.png)';
        card.el.style.backgroundPosition = (-settings.back * CW) + 'px 0px';
      }
    }
    function put(card, x, y, z) {
      show(card);
      card.x = x; card.y = y;
      var s = card.el.style;
      s.left = x + 'px'; s.top = y + 'px'; s.zIndex = z; s.display = '';
    }
    function layout() {
      var z = 1, i;
      S.stock.forEach(function (c) { put(c, colX(0), MY, z++); });
      var n = S.waste.length, fan = Math.min(S.fan, n, 3);
      S.waste.forEach(function (c, k) {
        var f = k - (n - fan);
        put(c, colX(1) + (f > 0 ? f * FAN : 0), MY, z++);
      });
      for (i = 0; i < 4; i++) S.found[i].forEach(function (c) { put(c, colX(3 + i), MY, z++); });
      for (i = 0; i < 7; i++) {
        var y = ROW2;
        S.tab[i].forEach(function (c) { put(c, colX(i), y, z++); y += c.up ? UP : DOWN; });
      }
      var again = S.stock.length === 0 && S.waste.length > 0;
      var can = again && canRecycle();
      stockSlot.style.backgroundPosition = (-(again ? (can ? 1 : 2) : 0) * CW) + 'px 0px';
      paintStatus();
    }
    function canRecycle() {
      if (settings.scoring !== 'vegas') return true;
      return S.passes < (settings.draw3 ? 2 : 0);
    }

    function paintStatus() {
      status.style.display = settings.status ? '' : 'none';
      var shown = settings.scoring === 'vegas' ? (S.score < 0 ? '-$' + (-S.score) : '$' + S.score) : S.score;
      scoreCell.textContent = settings.scoring === 'none' ? '' : 'Score: ' + shown;
      timeCell.textContent = settings.timed ? 'Time: ' + S.time : '';
      timeCell.style.display = settings.timed ? '' : 'none';
      scoreCell.style.display = settings.scoring === 'none' ? 'none' : '';
    }

    /* the window is exactly the table, the status bar when shown, and nothing more */
    function fit() {
      if (win.maximized) return;
      var cw = TW, ch = TH + (settings.status ? STATUS : 0);
      win.el.style.width = (cw + 40) + 'px'; win.el.style.height = (ch + 80) + 'px';
      var dw = win.el.offsetWidth - body.clientWidth, dh = win.el.offsetHeight - body.clientHeight;
      win.el.style.width = (cw + dw) + 'px'; win.el.style.height = (ch + dh) + 'px';
      win.rect.w = cw + dw; win.rect.h = ch + dh;
      root.classList.toggle('sol-nostatus', !settings.status);
    }

    /* ----- a deal ----- */
    function deal() {
      stopAnim(); stopTimer();
      var carry = (settings.scoring === 'vegas' && settings.keep && S.dealt) ? S.score : 0;
      var ids = [];
      for (var i = 0; i < 52; i++) ids.push(i);
      for (var k = 51; k > 0; k--) {
        var j = Math.floor(rnd() * (k + 1)), t = ids[k]; ids[k] = ids[j]; ids[j] = t;
      }
      S.stock = []; S.waste = []; S.found = [[], [], [], []]; S.tab = [[], [], [], [], [], [], []];
      C.forEach(function (c) { c.up = false; c.el.style.display = ''; });
      var at = 0;
      for (i = 0; i < 7; i++) {
        for (var n = 0; n <= i; n++) { var c = C[ids[at++]]; c.up = n === i; S.tab[i].push(c); }
      }
      while (at < 52) S.stock.push(C[ids[at++]]);
      S.fan = 0; S.passes = 0; S.time = 0;
      S.score = settings.scoring === 'vegas' ? carry - 52 : 0;
      S.started = false; S.over = false; S.won = false; S.dealt = true;
      undoState = null;
      removeOutline();
      layout();
    }

    /* ----- the clock ----- */
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function tick() {
      if (S.over || !S.started) return;
      S.time++;
      /* a timed game of Standard scoring takes 2 points for every 10 seconds */
      if (settings.timed && settings.scoring === 'standard' && S.time % 10 === 0) S.score = Math.max(0, S.score - 2);
      paintStatus();
    }
    function begun() {
      if (S.started) return;
      S.started = true;
      if (settings.timed && !timer) timer = setInterval(tick, 1000);
    }

    /* ----- keeping the last move, for Undo ----- */
    function dump() {
      function ids(list) { return list.map(function (c) { return [c.id, c.up]; }); }
      return { stock: ids(S.stock), waste: ids(S.waste), found: S.found.map(ids), tab: S.tab.map(ids),
               fan: S.fan, passes: S.passes, score: S.score };
    }
    function restore(d) {
      function cards(list) { return list.map(function (p) { var c = C[p[0]]; c.up = p[1]; return c; }); }
      S.stock = cards(d.stock); S.waste = cards(d.waste); S.found = d.found.map(cards); S.tab = d.tab.map(cards);
      S.fan = d.fan; S.passes = d.passes; S.score = d.score;
    }
    function save() { undoState = dump(); }
    function undo() {
      if (!undoState || S.animating) return;
      restore(undoState); undoState = null;
      layout();
    }

    /* ----- the rules ----- */
    function canTab(card, pile) {
      if (!pile.length) return card.r === 12;
      var t = pile[pile.length - 1];
      return t.up && isRed(t.s) !== isRed(card.s) && t.r === card.r + 1;
    }
    function canFound(card, f) {
      if (!f.length) return card.r === 0;
      var t = f[f.length - 1];
      return t.s === card.s && t.r + 1 === card.r;
    }
    function points(n) {
      if (settings.scoring === 'none') return;
      S.score += n;
      if (settings.scoring === 'standard' && S.score < 0) S.score = 0;
    }
    function legal(from, to) {
      var pile = pileOf(from.kind, from.i), n = from.n || 1;
      if (pile.length < n) return false;
      var first = pile[pile.length - n];
      if (!first.up) return false;
      if (from.kind === 'stock') return false;
      if ((from.kind === 'waste' || from.kind === 'found') && n !== 1) return false;
      if (to.kind === 'found') return n === 1 && canFound(first, S.found[to.i]);
      if (to.kind === 'tab') return !(from.kind === 'tab' && from.i === to.i) && canTab(first, S.tab[to.i]);
      return false;
    }

    /* a move that has been judged legal: it is scored, and the card under a lifted one turns over */
    function move(from, to) {
      if (S.over || !legal(from, to)) return false;
      var n = from.n || 1, src = pileOf(from.kind, from.i), dst = pileOf(to.kind, to.i);
      save(); begun();
      var cards = src.splice(src.length - n, n);
      cards.forEach(function (c) { dst.push(c); });
      var vegas = settings.scoring === 'vegas';
      if (to.kind === 'found' && from.kind === 'waste') points(vegas ? 5 : 10);
      else if (to.kind === 'found' && from.kind === 'tab') points(vegas ? 5 : 10);
      else if (to.kind === 'tab' && from.kind === 'waste') points(vegas ? 0 : 5);
      else if (to.kind === 'tab' && from.kind === 'found') points(vegas ? -5 : -15);
      if (from.kind === 'waste') S.fan = Math.max(0, S.fan - 1);
      if (from.kind === 'tab' && src.length && !src[src.length - 1].up) {
        src[src.length - 1].up = true;
        points(vegas ? 0 : 5);
      }
      layout();
      checkWin();
      return true;
    }

    /* turn a face down card on the top of a row stack by clicking it */
    function flip(card) {
      var at = locate(card);
      if (!at || at.kind !== 'tab' || card.up || at.idx !== S.tab[at.i].length - 1 || S.over) return false;
      save(); begun();
      card.up = true;
      points(settings.scoring === 'vegas' ? 0 : 5);
      layout();
      return true;
    }

    function drawStock() {
      if (S.over) return false;
      if (S.stock.length) {
        save(); begun();
        var n = settings.draw3 ? 3 : 1, took = 0;
        while (n-- > 0 && S.stock.length) { var c = S.stock.pop(); c.up = true; S.waste.push(c); took++; }
        S.fan = took;
        layout();
        return true;
      }
      if (!S.waste.length || !canRecycle()) return false;
      save(); begun();
      S.passes++;
      if (settings.scoring === 'standard') {
        if (!settings.draw3) points(-100);
        else if (S.passes >= 3) points(-20);
      }
      while (S.waste.length) { var w = S.waste.pop(); w.up = false; S.stock.push(w); }
      S.fan = 0;
      layout();
      return true;
    }

    /* the first suit stack a card can go to */
    function toFoundation(from) {
      for (var j = 0; j < 4; j++) if (move(from, { kind: 'found', i: j })) return true;
      return false;
    }
    function topOf(kind, i) { var p = pileOf(kind, i); return p.length ? { kind: kind, i: i, n: 1 } : null; }
    function autoCard(card) {
      var at = locate(card);
      if (!at || !card.up) return false;
      var pile = pileOf(at.kind, at.i);
      if (at.kind === 'stock' || at.kind === 'found' || at.idx !== pile.length - 1) return false;
      return toFoundation({ kind: at.kind, i: at.i, n: 1 });
    }
    /* every card that can go to a suit stack, one after another */
    function autoplay() {
      if (S.over || S.animating) return 0;
      var first = dump(), moved = 0, again = true;
      while (again) {
        again = false;
        var from = [{ kind: 'waste', i: 0, n: 1 }];
        for (var i = 0; i < 7; i++) from.push({ kind: 'tab', i: i, n: 1 });
        for (var k = 0; k < from.length; k++) {
          if (S.over) break;
          if (pileOf(from[k].kind, from[k].i).length && toFoundation(from[k])) { moved++; again = true; }
        }
      }
      if (moved) undoState = first;
      return moved;
    }

    /* ----- winning ----- */
    function checkWin() {
      for (var j = 0; j < 4; j++) if (S.found[j].length !== 13) return;
      S.over = true; S.won = true;
      stopTimer();
      if (settings.scoring === 'standard' && settings.timed && S.time >= 30) points(Math.floor(700000 / S.time));
      layout();
      startAnim();
    }

    function startAnim() {
      stopAnim();
      var cv = el('canvas', 'sol-anim', table);
      cv.width = table.offsetWidth || TW; cv.height = table.offsetHeight || TH;
      var img = new Image();
      img.src = U + 'cards.png';
      var list = [];
      for (var r = 12; r >= 0; r--) for (var j = 0; j < 4; j++) {
        var pile = S.found[j];
        if (pile[r]) list.push({ card: pile[r], j: j });
      }
      S.animating = true;
      anim = { cv: cv, ctx: cv.getContext('2d'), img: img, list: list, cur: null, iv: null, done: false };
      anim.step = animStep;
      anim.iv = setInterval(function () { for (var i = 0; i < 3; i++) if (!animStep()) break; }, 20);
      cv.onmousedown = function (e) { e.preventDefault(); e.stopPropagation(); finishAnim(); };
      cv.oncontextmenu = function (e) { e.preventDefault(); };
    }
    /* one step of the cascade: the card in flight falls and bounces, and is drawn where it is
       without clearing the last, which is what leaves the trails */
    function animStep() {
      if (!anim || anim.done) return false;
      var a = anim, W = a.cv.width, H = a.cv.height;
      if (!a.cur) {
        var next = a.list.shift();
        if (!next) { finishAnim(); return false; }
        next.card.el.style.display = 'none';
        var vx = 3 + Math.floor(rnd() * 5);
        a.cur = { sx: next.card.s * CH, rx: next.card.r * CW, x: colX(3 + next.j), y: MY, vx: rnd() < 0.5 ? -vx : vx, vy: 0 };
      }
      var c = a.cur;
      c.vy += 1;
      c.x += c.vx; c.y += c.vy;
      if (c.y + CH >= H) { c.y = H - CH; c.vy = -c.vy * 0.85; if (Math.abs(c.vy) < 3) c.vy = -(6 + Math.floor(rnd() * 8)); }
      try { a.ctx.drawImage(a.img, c.rx, c.sx, CW, CH, Math.round(c.x), Math.round(c.y), CW, CH); } catch (e) { }
      if (c.x > W || c.x + CW < 0) a.cur = null;
      return true;
    }
    function stopAnim() {
      if (!anim) return;
      clearInterval(anim.iv);
      if (anim.cv.parentNode) anim.cv.parentNode.removeChild(anim.cv);
      anim = null; S.animating = false;
    }
    /* a click ends the cascade, and the game asks about another */
    function finishAnim() {
      if (!anim || anim.done) return;
      anim.done = true;
      clearInterval(anim.iv);
      S.animating = false;
      setTimeout(function () {
        if (!anim) return;
        var cv = anim.cv; anim = null;
        if (cv.parentNode) cv.parentNode.removeChild(cv);
        C.forEach(function (c) { c.el.style.display = ''; });
        layout();
        APPS.dialog('Solitaire', 'Congratulations, you win!\nDeal again?',
                    { kind: 'question', buttons: ['Yes', 'No'], icon: I + 'solitaire16.png',
                      onPick: function (a) { if (a === 'Yes' && WM.list.indexOf(win) >= 0) deal(); } });
      }, 0);
    }

    /* ----- the pointer ----- */
    var drag = null, outlineEls = [];
    function local(e) {
      var r = table.getBoundingClientRect(), k = WM.screenScale() || 1;
      return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
    }
    function removeOutline() { outlineEls.forEach(function (o) { if (o.parentNode) o.parentNode.removeChild(o); }); outlineEls = []; }

    table.addEventListener('mousedown', function (e) {
      if (e.button !== 0 || S.over) return;
      e.preventDefault();
      var tg = e.target, card = tg._card;
      if (tg === stockSlot) { drawStock(); return; }
      if (!card) return;
      var at = locate(card);
      if (!at) return;
      if (at.kind === 'stock') { drawStock(); return; }
      if (!card.up) { flip(card); return; }
      var pile = pileOf(at.kind, at.i), n = pile.length - at.idx;
      if ((at.kind === 'waste' || at.kind === 'found') && n !== 1) return;
      var p = local(e);
      drag = { from: { kind: at.kind, i: at.i, n: n }, cards: pile.slice(at.idx), px: p.x, py: p.y, moved: false };
      document.addEventListener('mousemove', dragMove, true);
      document.addEventListener('mouseup', dragEnd, true);
    });
    function dragMove(e) {
      if (!drag) return;
      var p = local(e), dx = p.x - drag.px, dy = p.y - drag.py;
      if (!drag.moved) {
        if (Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
        drag.moved = true;
        drag.cards.forEach(function (c, i) { c.el.style.zIndex = 5000 + i; });
        if (settings.outline) {
          var o = el('div', 'sol-outline', table);
          o.style.width = CW + 'px';
          o.style.height = (CH + (drag.cards.length - 1) * UP) + 'px';
          outlineEls.push(o);
        }
      }
      moveDragged(dx, dy);
    }
    function moveDragged(dx, dy) {
      drag.dx = dx; drag.dy = dy;
      var first = drag.cards[0];
      if (settings.outline) {
        var o = outlineEls[0];
        o.style.left = Math.round(first.x + dx) + 'px'; o.style.top = Math.round(first.y + dy) + 'px';
      } else {
        drag.cards.forEach(function (c) {
          c.el.style.left = Math.round(c.x + dx) + 'px'; c.el.style.top = Math.round(c.y + dy) + 'px';
        });
      }
    }
    /* the place the dragged card overlaps most, among those it may go to */
    function targetFor(from, x, y) {
      var best = null, bestArea = 0;
      function consider(to, tx, ty) {
        if (!legal(from, to)) return;
        var ox = Math.min(x + CW, tx + CW) - Math.max(x, tx), oy = Math.min(y + CH, ty + CH) - Math.max(y, ty);
        if (ox > 0 && oy > 0 && ox * oy > bestArea) { bestArea = ox * oy; best = to; }
      }
      var i;
      for (i = 0; i < 4; i++) consider({ kind: 'found', i: i }, colX(3 + i), MY);
      for (i = 0; i < 7; i++) {
        var pile = S.tab[i], last = pile.length ? pile[pile.length - 1] : null;
        consider({ kind: 'tab', i: i }, colX(i), last ? last.y : ROW2);
      }
      return best;
    }
    function dragEnd(e) {
      document.removeEventListener('mousemove', dragMove, true);
      document.removeEventListener('mouseup', dragEnd, true);
      var d = drag; drag = null;
      removeOutline();
      if (!d || !d.moved) return;
      var first = d.cards[0];
      var to = targetFor(d.from, first.x + d.dx, first.y + d.dy);
      if (to) move(d.from, to); else layout();
    }
    table.addEventListener('dblclick', function (e) {
      var card = e.target._card;
      if (!card || S.over) return;
      e.preventDefault();
      autoCard(card);
    });
    root.addEventListener('contextmenu', function (e) { e.preventDefault(); autoplay(); });

    /* ----- the settings ----- */
    function apply() {
      C.forEach(function (c) { c.el._key = null; });
      paintStatus(); fit(); layout();
      if (settings.timed && S.started && !S.over && !timer) timer = setInterval(tick, 1000);
      if (!settings.timed) stopTimer();
    }
    function setOptions(o) {
      var vegasChange = o.scoring !== undefined && o.scoring !== settings.scoring;
      var drawChange = o.draw3 !== undefined && o.draw3 !== settings.draw3;
      Object.keys(o).forEach(function (k) { if (k in settings) settings[k] = o[k]; });
      saveSettings(settings);
      /* a change of the way the cards are turned or scored starts the game over */
      if ((vegasChange || drawChange) && S.started) { deal(); apply(); return; }
      if (vegasChange) { S.score = settings.scoring === 'vegas' ? -52 : 0; }
      apply();
    }
    function setBack(n) { settings.back = Math.max(0, Math.min(BACKS - 1, n | 0)); saveSettings(settings); apply(); }

    /* ----- the dialogs ----- */
    function optionsDialog() {
      var u = ui();
      u.box('sol-options', 'Options', I + 'solitaire16.png', 300, 242, function (d, w) {
        var pick = { draw3: settings.draw3, scoring: settings.scoring, timed: settings.timed, status: settings.status,
                     outline: settings.outline, keep: settings.keep };
        var top = el('div', null, d);
        top.style.cssText = 'display:flex;gap:8px';
        function group(title, parent) {
          var g = el('fieldset', 'sh-group', parent);
          g.style.cssText = 'flex:1 1 0;padding:4px 8px 6px';
          el('legend', null, g, title);
          return g;
        }
        function radio(host, name, label, on, fn) {
          var l = el('label', 'sh-row', host), r = el('input', null, l);
          r.type = 'radio'; r.name = name; r.checked = on;
          r.onchange = function () { if (r.checked) fn(); };
          l.appendChild(document.createTextNode(label));
          return r;
        }
        var keepBox;
        var g1 = group('Draw', top);
        radio(g1, 'soldraw', 'Draw One', !pick.draw3, function () { pick.draw3 = false; });
        radio(g1, 'soldraw', 'Draw Three', pick.draw3, function () { pick.draw3 = true; });
        var g2 = group('Scoring', top);
        radio(g2, 'solscore', 'Standard', pick.scoring === 'standard', function () { pick.scoring = 'standard'; keepBox.disabled = true; });
        radio(g2, 'solscore', 'Vegas', pick.scoring === 'vegas', function () { pick.scoring = 'vegas'; keepBox.disabled = false; });
        radio(g2, 'solscore', 'None', pick.scoring === 'none', function () { pick.scoring = 'none'; keepBox.disabled = true; });
        var boxes = el('div', null, d);
        boxes.style.cssText = 'display:flex;flex-direction:column;gap:2px;padding-left:2px';
        function check(label, key) {
          var l = el('label', 'sh-row', boxes), c = el('input', null, l);
          c.type = 'checkbox'; c.checked = !!pick[key];
          c.onchange = function () { pick[key] = c.checked; };
          l.appendChild(document.createTextNode(label));
          return c;
        }
        check('Timed game', 'timed'); check('Status bar', 'status'); check('Outline dragging', 'outline');
        keepBox = check('Keep running score', 'keep');
        keepBox.disabled = pick.scoring !== 'vegas';
        var ok = u.button('OK', function () { WM.close(w); setOptions(pick); });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }

    function deckDialog() {
      var u = ui();
      u.box('sol-deck', 'Select Card Back', I + 'solitaire16.png', 520, 308, function (d, w) {
        var pick = settings.back, items = [];
        var grid = el('div', 'sol-decks', d);
        function mark() { items.forEach(function (it, i) { it.classList.toggle('sel', i === pick); }); }
        for (var i = 0; i < BACKS; i++) (function (i) {
          var it = el('div', 'sol-deckitem', grid), im = el('div', 'sol-card', it);
          im.style.position = 'static';
          im.style.backgroundImage = 'url(' + U + 'cardbacks.png)';
          im.style.backgroundPosition = (-i * CW) + 'px 0px';
          it.onmousedown = function (e) { e.preventDefault(); pick = i; mark(); };
          it.ondblclick = function () { WM.close(w); setBack(i); };
          items.push(it);
        })(i);
        mark();
        var ok = u.button('OK', function () { WM.close(w); setBack(pick); });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }

    /* ----- what the checks and the menus use ----- */
    function spec(list, upDefault) {
      return (list || []).map(function (p) {
        var id = typeof p === 'number' ? p : p[0], up = typeof p === 'number' ? upDefault : !!p[1];
        var c = C[id]; c.up = up; return c;
      });
    }
    var api = {
      win: win, state: S, settings: settings, cards: C, table: table, root: root,
      deal: deal, undo: undo, canUndo: function () { return !!undoState && !S.animating; },
      draw: drawStock, move: move, flip: flip, auto: autoCard, autoplay: autoplay, locate: locate,
      tick: tick, setOptions: setOptions, setBack: setBack, optionsDialog: optionsDialog, deckDialog: deckDialog,
      scoreText: function () { return scoreCell.textContent; }, timeText: function () { return timeCell.textContent; },
      status: status, stockSlot: stockSlot,
      animStep: animStep, finishAnim: finishAnim, anim: function () { return anim; },
      /* sets the piles to exactly what the lists say; a card is an id, or [id, face up] */
      load: function (p) {
        stopAnim(); stopTimer();
        C.forEach(function (c) { c.el.style.display = ''; });
        S.stock = spec(p.stock, false); S.waste = spec(p.waste, true);
        S.found = [0, 1, 2, 3].map(function (j) { return spec((p.found || [])[j], true); });
        S.tab = [0, 1, 2, 3, 4, 5, 6].map(function (j) { return spec((p.tab || [])[j], true); });
        S.fan = Math.min(p.fan || 0, S.waste.length);
        S.passes = p.passes || 0; S.score = p.score || 0; S.time = 0;
        S.started = false; S.over = false; S.won = false; undoState = null;
        layout();
      },
      stop: function () {
        stopTimer(); stopAnim();
        document.removeEventListener('mousemove', dragMove, true);
        document.removeEventListener('mouseup', dragEnd, true);
      }
    };
    fit();
    deal();
    return api;
  }

  function injectCss() {
    if (document.getElementById('sol-css')) return;
    var s = document.createElement('style');
    s.id = 'sol-css';
    s.textContent =
      '.sol-root{position:absolute;inset:0;background:#008000;overflow:hidden}' +
      '.sol-table{position:absolute;left:0;top:0;right:0;bottom:20px;background:#008000;overflow:hidden}' +
      '.sol-nostatus .sol-table{bottom:0}' +
      '.sol-status{position:absolute;left:0;right:0;bottom:0;background:#D4D0C8;z-index:3000}' +
      '.sol-time{flex:0 0 100px}' +
      '.sol-card{position:absolute;width:71px;height:96px;background-repeat:no-repeat}' +
      '.sol-slot{position:absolute;width:71px;height:96px;background:url(' + U + 'cardslots.png) 0 0 no-repeat}' +
      '.sol-outline{position:absolute;border:1px dotted #fff;z-index:6000;pointer-events:none}' +
      '.sol-anim{position:absolute;left:0;top:0;z-index:4000;image-rendering:pixelated}' +
      '.sol-decks{display:flex;flex-wrap:wrap;gap:4px;padding:2px}' +
      '.sol-deckitem{width:80px;height:104px;padding:4px 4px 4px 4px;background:#D4D0C8}' +
      '.sol-deckitem.sel{background:#0A246A}';
    document.head.appendChild(s);
  }

  /* ---------- the program ---------- */
  APPS.registry.solitaire = {
    label: 'Solitaire', icon: I + 'solitaire32.png', icon16: I + 'solitaire16.png',
    exe: 'sol.exe', size: 420, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Games',
    comment: 'Plays a game of Klondike Solitaire',
    run: function () { return open(); }
  };

  return { open: open, seed: seed, build: build };
})();
