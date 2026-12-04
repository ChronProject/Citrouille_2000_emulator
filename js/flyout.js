/* Cascading submenus, shared by the Start menu and the context menus.
   An item with an `items` array opens a panel to its right on hover, the way the real
   shell does: the panel flips to the left if it would run off the screen, and a whole
   chain of them closes as soon as the pointer moves to a sibling. */
var Flyout = (function () {

  var TASKBAR = 28;
  var open = [];                 /* the panels currently on screen, outermost first */

  function closeFrom(depth) {
    while (open.length > depth) {
      var p = open.pop();
      if (p.owner) p.owner.classList.remove('open');
      p.el.remove();
    }
    if (kb.root && kb.level > open.length) kb.level = open.length;
  }

  function closeAll() { closeFrom(0); }

  /* A label carries its access key the way Windows menu text does, with an ampersand
     before the letter: "Save &As..." is Save As with the A underlined. "&&" is an
     ampersand itself. The letter is only drawn underlined while the keyboard is driving
     the menus. Returns the access key in lower case, or '' when there is none. The label
     is put in the language of menus and dialogs first (see js/lang.js), whole, so the
     translation's own access key is the one underlined; keep leaves it as it is, for a
     file's name. ctx names the menu, such as 'start', for a label a language words
     differently there. */
  function setLabel(el, text, keep, ctx) {
    return LANG.raw(function () { return cut(el, keep ? LANG.kept(text) : LANG.menu(text, ctx)); });
  }
  function cut(el, text) {
    el.textContent = '';
    var s = String(text == null ? '' : text), run = '', key = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (c === '&' && i + 1 < s.length) {
        var n = s.charAt(++i);
        if (n === '&') { run += '&'; continue; }
        if (key) { run += n; continue; }
        if (run) el.appendChild(document.createTextNode(run));
        run = '';
        var u = document.createElement('u');
        u.textContent = n;
        el.appendChild(u);
        key = n.toLowerCase();
        continue;
      }
      run += c;
    }
    if (run) el.appendChild(document.createTextNode(run));
    return key;
  }

  /* lights one row of a panel, the way the pointer or the arrow keys do */
  function setHot(row) {
    if (!row || !row.parentNode) return;
    Array.prototype.forEach.call(row.parentNode.children, function (r) {
      if (r !== row) r.classList.remove('hot');
    });
    row.classList.add('hot');
  }

  /* Fills a host element with rows. depth is how deep this panel is, so hovering a row
     can shut everything below it. */
  function fill(host, items, depth, onPick, variant) {
    host.innerHTML = '';
    /* Only keep an icon column if something in this menu actually has one, so a plain
       text menu is not left with an empty gutter down its left edge. */
    var anyIcon = items.some(function (it) { return it && it.icon; });
    items.forEach(function (it) {
      if (it === '-' || it.sep) {
        var s = document.createElement('div');
        s.className = 'msep';
        host.appendChild(s);
        return;
      }
      var d = document.createElement('div');
      /* bold marks the default command, the one a double click carries out */
      d.className = 'mitem' + (it.disabled ? ' dis' : '') + (it.checked ? ' checked' : '') +
                    (it.bold ? ' mdef' : '');

      if (anyIcon) {
        var im = document.createElement('img');
        im.src = it.icon || '';
        im.alt = '';
        if (!it.icon) im.style.visibility = 'hidden';
        d.appendChild(im);
      }

      var sp = document.createElement('span');
      sp.className = 'mlabel';
      d._mn = setLabel(sp, it.label, it.keep, it.ctx || variant);
      d.appendChild(sp);
      /* a keyboard shortcut, set off to the right, as in "Close  Alt+F4" */
      if (it.key) {
        var k = document.createElement('span');
        k.className = 'mkey';
        k.textContent = it.key;
        d.appendChild(k);
      }
      /* A row that is itself a file, a Start menu entry say, has a right-click menu of
         its own. it.context returns its items; picking one closes the menus first. */
      if (it.context) {
        d.addEventListener('contextmenu', function (e) {
          e.preventDefault();
          e.stopPropagation();
          var scr = document.getElementById('screen').getBoundingClientRect();
          var s = scr.width / SCREEN.w;
          Menu.show(Math.round((e.clientX - scr.left) / s), Math.round((e.clientY - scr.top) / s),
                    it.context());
        });
      }

      /* an entry that can be dragged to a new place among those of its folder: reorder is
         { folder, name }, and the menu's own list is changed with the rows */
      if (it.reorder) {
        d._item = it;
        d.addEventListener('mousedown', function (e) {
          function peers() {
            return Array.prototype.filter.call(host.children, function (c) {
              return c._item && c._item.reorder && c._item.reorder.folder === it.reorder.folder;
            });
          }
          DRAG.reorder(e, d, peers, false, function (from, to) {
            var rows = peers(), moved = rows.splice(from, 1)[0];
            var before = rows[to] || null;
            rows.splice(to, 0, moved);
            host.insertBefore(moved, before || rows[rows.length - 2].nextSibling);
            var i = items.indexOf(moved._item);
            items.splice(i, 1);
            var j = before ? items.indexOf(before._item) : items.indexOf(rows[rows.length - 2]._item) + 1;
            items.splice(j, 0, moved._item);
            FS.setOrder(it.reorder.folder, rows.map(function (r) { return r._item.reorder.name; }));
          });
        });
      }

      var kids = it.items && it.items.length ? it.items : null;
      if (it.items) d.classList.add('has-sub');   /* the arrow, even when it is empty */
      /* A row that opens something can carry a pop-up description. One that opens a
         submenu never does, as on the real menu. */
      if (it.tip && !it.items) d.setAttribute('data-tip', it.tip);

      /* What the keyboard needs to drive the row the same way the pointer does. */
      d._sub = !!kids;
      d._dis = !!it.disabled;
      /* A panel opened from depth d lives at open[d-1], so the children of the rows in
         this panel start at index `depth`. Closing from there drops this row's own
         submenu and everything under it, which is what moving to a sibling should do. */
      d._open = function () {
        closeFrom(depth);
        if (kids && !it.disabled) openPanel(d, kids, depth + 1, onPick, variant);
      };
      d._pick = function () {
        if (it.disabled || kids) return;          /* a submenu row is not a command */
        closeAll();
        if (onPick) onPick();
        if (it.action) it.action();
      };

      d.addEventListener('mouseenter', function () {
        setHot(d);
        if (kb.root) kb.level = depth;
        d._open();
      });
      /* the light goes with the pointer, unless the row's submenu is open */
      d.addEventListener('mouseleave', function () {
        if (!d.classList.contains('open')) d.classList.remove('hot');
      });

      if (!it.disabled) {
        d.addEventListener('click', function (e) {
          e.stopPropagation();
          d._pick();
        });
      }
      host.appendChild(d);
    });
  }

  /* The shortcut keys of a menu stand in a column of their own, each starting at the same
     place, the way a menu lays out the text after a tab. Every key is made as wide as the
     widest. Measuring needs the panel on the screen, so this runs once it is shown. */
  function alignKeys(host) {
    var keys = Array.prototype.filter.call(host.querySelectorAll('.mkey'), function (k) {
      return k.parentNode.parentNode === host;
    });
    var w = 0;
    keys.forEach(function (k) { k.style.minWidth = ''; w = Math.max(w, k.offsetWidth); });
    keys.forEach(function (k) { k.style.minWidth = w + 'px'; });
  }

  /* opens one panel beside the row that owns it */
  function openPanel(ownerRow, items, depth, onPick, variant) {
    var el = document.createElement('div');
    el.className = 'flyout' + (variant ? ' flyout-' + variant : '');
    el.addEventListener('mousedown', function (e) { e.preventDefault(); });
    document.getElementById('screen').appendChild(el);
    fill(el, items, depth, onPick, variant);
    alignKeys(el);
    ownerRow.classList.add('open');

    var scr = document.getElementById('screen').getBoundingClientRect();
    var s = scr.width / SCREEN.w;
    var r = ownerRow.getBoundingClientRect();
    var left = (r.right - scr.left) / s - 3;
    var top = (r.top - scr.top) / s - 3;

    var w = el.offsetWidth, h = el.offsetHeight;
    if (left + w > SCREEN.w - 2) left = (r.left - scr.left) / s - w + 3;
    if (left < 2) left = 2;
    if (top + h > SCREEN.h - TASKBAR) top = SCREEN.h - TASKBAR - h;
    if (top < 2) top = 2;

    el.style.left = Math.round(left) + 'px';
    el.style.top = Math.round(top) + 'px';
    open.push({ el: el, owner: ownerRow });
  }

  /* ---------- the keyboard ---------- */

  /* While a menu is on the screen it holds the keyboard, as real menus do. The up and
     down arrows move the light, Right and Enter open a submenu, Left and Escape close
     one, Enter carries out the lit command, and a letter picks the command whose access
     key it is. Several commands sharing a letter take turns being lit instead. The
     Start menu, whose entries are files, also matches a name by its first letter.
     kb.level is the panel the keys work in: 0 is the menu itself, 1 its first submenu. */
  var kb = { root: null, level: 0, opts: null };

  function panelAt(level) { return level === 0 ? kb.root : (open[level - 1] ? open[level - 1].el : null); }
  function rowsIn(p) {
    return p ? Array.prototype.filter.call(p.children, function (r) { return r.classList.contains('mitem'); }) : [];
  }
  function hotIn(p) {
    var rows = rowsIn(p);
    for (var i = 0; i < rows.length; i++) if (rows[i].classList.contains('hot')) return rows[i];
    return null;
  }
  function live(rows) { return rows.filter(function (r) { return !r._dis; }); }

  function cues(on) { var s = document.getElementById('screen'); if (s) s.classList.toggle('kbcues', !!on); }

  /* opts: first (light the first command), cues (underline the access keys), side
     (function(dir) for Left and Right at the top level, which a menu bar uses to move to
     its neighbour), letters (match names by their first letter), escape (what Escape
     does at the top level) */
  function kbBegin(root, opts) {
    kb.root = root;
    kb.level = 0;
    kb.opts = opts || {};
    /* the Start menu keeps its rows between openings, so a light left from last time goes */
    Array.prototype.forEach.call(root.querySelectorAll('.mitem.hot'), function (r) { r.classList.remove('hot'); });
    cues(kb.opts.cues);
    if (kb.opts.first) { var f = live(rowsIn(root))[0]; if (f) setHot(f); }
  }
  function kbEnd(root) {
    if (root && kb.root !== root) return;
    kb.root = null;
    kb.opts = null;
    kb.level = 0;
    cues(false);
  }

  function enterSub(row) {
    row._open();
    if (!open.length || open[open.length - 1].owner !== row) return;
    kb.level = open.length;
    var f = live(rowsIn(panelAt(kb.level)))[0];
    if (f) setHot(f);
  }
  function backOut() {
    var owner = open[kb.level - 1] && open[kb.level - 1].owner;
    closeFrom(kb.level - 1);
    kb.level = open.length;
    if (owner) setHot(owner);
  }

  function labelOf(row) { var l = row.querySelector('.mlabel'); return l ? l.textContent : ''; }

  function kbKey(e) {
    if (!kb.root) return false;
    if (kb.level > open.length) kb.level = open.length;
    var k = e.key, p = panelAt(kb.level), rows = rowsIn(p), cur = hotIn(p), on = live(rows);
    if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Home' || k === 'End') {
      if (!on.length) return true;
      var i = on.indexOf(cur), next;
      if (k === 'Home') next = on[0];
      else if (k === 'End') next = on[on.length - 1];
      else if (i < 0) next = k === 'ArrowDown' ? on[0] : on[on.length - 1];
      else next = on[(i + (k === 'ArrowDown' ? 1 : -1) + on.length) % on.length];
      closeFrom(kb.level);
      setHot(next);
      return true;
    }
    if (k === 'ArrowRight') {
      if (cur && cur._sub && !cur._dis) enterSub(cur);
      else if (kb.opts.side) kb.opts.side(1);
      return true;
    }
    if (k === 'ArrowLeft') {
      if (kb.level > 0) backOut();
      else if (kb.opts.side) kb.opts.side(-1);
      return true;
    }
    if (k === 'Enter') {
      if (!cur) { if (kb.opts.escape) kb.opts.escape(); return true; }
      if (cur._dis) return true;
      if (cur._sub) enterSub(cur); else cur._pick();
      return true;
    }
    if (k === 'Escape') {
      if (kb.level > 0) backOut();
      else if (kb.opts.escape) kb.opts.escape();
      return true;
    }
    if (k.length === 1 && !e.ctrlKey && !e.metaKey && k !== ' ') {
      var ch = k.toLowerCase();
      var hits = rows.filter(function (r) { return r._mn === ch; });
      if (!hits.length && kb.opts.letters) {
        hits = rows.filter(function (r) { return labelOf(r).charAt(0).toLowerCase() === ch; });
      }
      /* a letter no command in the open menu has gets the default beep */
      if (!hits.length) { SND.play('beep'); return true; }
      if (hits.length > 1) {
        var at = hits.indexOf(cur);
        closeFrom(kb.level);
        setHot(hits[(at + 1) % hits.length]);
        return true;
      }
      var r = hits[0];
      setHot(r);
      if (r._dis) return true;
      if (r._sub) enterSub(r); else r._pick();
      return true;
    }
    return true;
  }

  return { fill: fill, closeAll: closeAll, closeFrom: closeFrom, setLabel: setLabel, alignKeys: alignKeys,
           kbBegin: kbBegin, kbEnd: kbEnd, kbKey: kbKey, cues: cues,
           get kbActive() { return !!kb.root; },
           get depth() { return open.length; } };
})();
