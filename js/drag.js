/* Citrouille Tarte 2000 - dragging files about
   One drag layer shared by Explorer, the desktop and the Start button, so a file behaves
   the same wherever you pick it up. Drop targets register themselves and say what they
   accept; the drag itself only knows about a source path and a ghost image. */

var DRAG = (function () {

  var targets = [];          /* {el, accepts(item), drop(item, ev), hilite} */
  var active = null;

  function screenScale() {
    var sr = document.getElementById('screen').getBoundingClientRect();
    return sr.width / SCREEN.w;
  }

  function toScreen(ev) {
    var sr = document.getElementById('screen').getBoundingClientRect();
    var s = sr.width / SCREEN.w;
    return { x: (ev.clientX - sr.left) / s, y: (ev.clientY - sr.top) / s };
  }

  /* The shell's own items are dragged by this layer. Left alone, the browser starts a
     drag of its own on an item's picture, and then no more mouse events arrive here. */
  document.addEventListener('dragstart', function (e) {
    var t = e.target.nodeType === 1 ? e.target : e.target.parentNode;
    if (t && t.closest && t.closest('.ex-item, .dicon, .fd-item, .mitem')) e.preventDefault();
  });

  /* what is being dragged: item.items when several picked things go at once */
  function parts(item) { return item.items || [item]; }
  function every(accepts, item) { return parts(item).every(function (p) { return accepts(p); }); }

  /* el: the element that can receive drops
     accepts(item) -> bool, asked of each thing dragged
     drop(item, screenPoint) -> void, once for each
     more, all optional:
       into()                       the folder a drop puts things in; with it, a drag with
                                    the right button asks what to do
       all(items, screenPoint, held)  takes several at once instead of drop
       placed(name, screenPoint, n)   where the nth thing made there by that menu goes */
  function target(el, accepts, drop, more) {
    var t = { el: el, accepts: accepts, drop: drop };
    Object.keys(more || {}).forEach(function (k) { t[k] = more[k]; });
    targets.push(t);
    return function () {                       /* call to unregister */
      var i = targets.indexOf(t);
      if (i >= 0) targets.splice(i, 1);
    };
  }

  /* An item that takes no drops but stops one falling through to what is behind it, as
     a document or My Computer on the desktop does: Windows refused the drop there, and
     the dragged icon stayed where it was, instead of being moved onto the other.
     applies(item) says whether it refuses this item (an icon dropped on itself is only
     being moved a little, so it lets that through). */
  var REFUSED = { el: null, refused: true };
  function refuse(el, applies) {
    var t = { el: el, refuse: true, accepts: applies };
    targets.push(t);
    return function () {
      var i = targets.indexOf(t);
      if (i >= 0) targets.splice(i, 1);
    };
  }

  /* Whatever the pointer is actually over decides, in painting order, so a folder row
     beats the list it sits in, a window beats the desktop behind it, and the front
     window beats one it overlaps. Comparing rectangles by DOM depth got the last of
     those wrong: two overlapping Explorer lists are the same depth, so the drop went
     to whichever window happened to open first rather than the one on top.
     The ghost is pointer-events:none, so it never appears in this list. */
  function targetUnder(ev, item) {
    var chain = document.elementsFromPoint(ev.clientX, ev.clientY);
    for (var i = 0; i < chain.length; i++) {
      for (var j = 0; j < targets.length; j++) {
        if (targets[j].el !== chain[i]) continue;
        if (targets[j].refuse) {
          if (every(targets[j].accepts, item)) return REFUSED;
          break;
        }
        /* a target that will not take this item lets it fall through to what is
           behind, the same as dropping a file on a folder it is already in */
        if (targets[j].accepts && !every(targets[j].accepts, item)) break;
        return targets[j];
      }
    }
    return null;
  }

  /* Dragging an entry of a menu or of Quick Launch to a new place among its own kind.
     Call from mousedown. el is the entry; entries() gives the elements it may move among,
     in order; across says they run left to right. A line shows where it would go, and
     done(from, to) moves it. A press that never moves stays a click. */
  function reorder(ev, el, entries, across, done) {
    if (ev.button !== 0) return;
    var startX = ev.clientX, startY = ev.clientY, line = null, to = -1;
    function move(e2) {
      if (!line) {
        if (Math.abs(e2.clientX - startX) < 4 && Math.abs(e2.clientY - startY) < 4) return;
        line = document.createElement('div');
        line.className = 'reorderline';
        document.getElementById('screen').appendChild(line);
      }
      var list = entries(), first = list[0].getBoundingClientRect(), last = list[list.length - 1].getBoundingClientRect();
      var x = e2.clientX, y = e2.clientY, slack = 12;
      var out = x < first.left - slack || x > last.right + slack || y < first.top - slack || y > last.bottom + slack;
      document.getElementById('screen').classList.toggle('nodrop', out);
      line.style.display = out ? 'none' : '';
      to = -1;
      if (out) return;
      to = 0;
      list.forEach(function (o) {
        var r = o.getBoundingClientRect();
        if (across ? x > r.left + r.width / 2 : y > r.top + r.height / 2) to++;
      });
      var r = to < list.length ? list[to].getBoundingClientRect() : last;
      var edge = toScreen({ clientX: across ? (to < list.length ? r.left : r.right) : r.left,
                            clientY: across ? r.top : (to < list.length ? r.top : r.bottom) });
      var s = screenScale();
      line.style.left = Math.round(edge.x - (across ? 1 : 0)) + 'px';
      line.style.top = Math.round(edge.y - (across ? 0 : 1)) + 'px';
      line.style.width = across ? '2px' : Math.round(r.width / s) + 'px';
      line.style.height = across ? Math.round(r.height / s) + 'px' : '2px';
    }
    function up() {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
      if (!line) return;
      line.remove();
      document.getElementById('screen').classList.remove('nodrop');
      /* the button coming up after a drag is not a click on whatever is under it */
      function swallow(e) { e.stopPropagation(); e.preventDefault(); }
      document.addEventListener('click', swallow, true);
      setTimeout(function () { document.removeEventListener('click', swallow, true); }, 0);
      var list = entries(), from = list.indexOf(el);
      if (from < 0 || to < 0 || to === from || to === from + 1) return;
      done(from, to > from ? to - 1 : to);
    }
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  }

  function driveOf(path) { return String(path).split('\\')[0].toUpperCase(); }

  /* Hands what was dragged to a target. Several going to the bin are one command, which
     asks once; going anywhere else they are one thing to undo. */
  function deliver(t, item, p, ev) {
    var list = item.items;
    if (!list) { t.drop(item, p, ev); return; }
    if (t.all) { t.all(list, p, item); return; }
    var dest = t.into ? t.into() : null;
    if (dest && FS.same(dest, FS.RECYCLED)) {
      SHELL.deleteItems(list.map(function (i) { return i.path; }));
      return;
    }
    FS.batch(dest && driveOf(dest) !== driveOf(list[0].path) ? 'Copy' : 'Move', function () {
      list.forEach(function (i) { t.drop(i, p, ev); });
    });
  }

  /* What letting go of the right button offers, as in Windows 2000. Move is the default
     within a drive and Copy across drives; the bin only takes a move. */
  function dropMenu(t, item, p, ev) {
    var list = parts(item), dest = t.into();
    var bin = FS.same(dest, FS.RECYCLED), near = driveOf(dest) === driveOf(list[0].path);
    /* does one thing to each; make gives the name of what is now in the folder */
    function each(label, make) {
      var n = 0;
      FS.batch(label, function () {
        list.forEach(function (i) {
          var name = make(i);
          if (name && t.placed) t.placed(name, p, n++);
        });
      });
      EXPLORERS.refreshAll();
    }
    function move() {
      if (near || bin) { deliver(t, item, p, ev); return; }
      each('Move', function (i) { return FS.move(i.path, dest) ? i.node.name : null; });
    }
    function copy() {
      each('Copy', function (i) {
        if (FS.isSystemIcon(i.node, i.path) || !FS.copyTo(i.path, dest)) return null;
        var kids = FS.resolve(dest).children;
        return kids[kids.length - 1].name;
      });
    }
    function link() { each('Copy', function (i) { return FS.createShortcut(i.path, dest); }); }
    var items = [{ label: '&Move Here', bold: near || bin, action: move }];
    if (!bin) {
      items.unshift({ label: '&Copy Here', bold: !near, action: copy });
      items.push({ label: 'Create &Shortcut(s) Here', action: link });
    }
    Menu.show(Math.round(p.x), Math.round(p.y), items.concat(['-', { label: 'Cancel', action: function () { } }]));
  }

  /* The button coming up at the end of a right drag does not also open the menu of
     whatever is under the pointer. */
  function eatContextMenu() {
    function eat(e) { e.preventDefault(); e.stopImmediatePropagation(); }
    function stop() {
      window.removeEventListener('contextmenu', eat, true);
      window.removeEventListener('mousedown', stop, true);
    }
    window.addEventListener('contextmenu', eat, true);
    window.addEventListener('mousedown', stop, true);
    setTimeout(stop, 200);
  }

  /* Call from mousedown. item is whatever the drop targets need to understand, normally
     {path, node, name, icon, from}, with items listing them all when several are dragged.
     onDrop fires only if a target took it. opts.right lets the right button drag too. */
  function begin(ev, item, opts) {
    opts = opts || {};
    var right = ev.button === 2 && !!opts.right;
    if (ev.button !== 0 && !right) return;
    var startX = ev.clientX, startY = ev.clientY;
    var started = false, ghost = null, lastTarget = null;

    function move(e2) {
      if (!started) {
        if (Math.abs(e2.clientX - startX) < 4 && Math.abs(e2.clientY - startY) < 4) return;
        started = true;
        active = item;
        /* where the menu came up as the button went down, dragging takes it away */
        if (right) Menu.hide();
        ghost = document.createElement('div');
        ghost.className = 'dragghost';
        var im = document.createElement('img');
        im.src = item.icon;
        ghost.appendChild(im);
        var sp = document.createElement('span');
        LANG.name(sp, item.name, item.node);
        ghost.appendChild(sp);
        document.getElementById('screen').appendChild(ghost);
        if (opts.onStart) opts.onStart();
      }
      var p = toScreen(e2);
      ghost.style.left = (p.x + 8) + 'px';
      ghost.style.top = (p.y + 8) + 'px';

      var t = targetUnder(e2, item);
      if (t !== lastTarget) {
        if (lastTarget && lastTarget.el) lastTarget.el.classList.remove('droptarget');
        if (t && t.el) t.el.classList.add('droptarget');
        lastTarget = t;
      }
      /* nowhere to drop it, or a place that refuses it: the "no drop" pointer */
      document.getElementById('screen').classList.toggle('nodrop', !t || !!t.refused);
      hoverTask(e2);
    }

    /* Held over a taskbar button for a moment, a drag brings that window to the front,
       so the file can be dropped into it, as the Windows 2000 taskbar did. */
    var hoverBtn = null, hoverTimer = null;
    function hoverTask(e2) {
      var top = document.elementFromPoint(e2.clientX, e2.clientY);
      var btn = top && top.closest ? top.closest('.taskbtn') : null;
      if (btn === hoverBtn) return;
      clearTimeout(hoverTimer);
      hoverBtn = btn;
      if (!btn) return;
      hoverTimer = setTimeout(function () {
        var w = WM.list.filter(function (x) { return x.taskBtn === btn; })[0];
        if (!w) return;
        if (w.minimized) WM.restore(w);
        WM.focus(w);
      }, 500);
    }

    function up(e2) {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
      clearTimeout(hoverTimer);
      document.getElementById('screen').classList.remove('nodrop');
      if (!started) return;
      if (ghost) ghost.remove();
      if (lastTarget && lastTarget.el) lastTarget.el.classList.remove('droptarget');
      active = null;
      if (right) eatContextMenu();
      if (lastTarget && !lastTarget.refused) {
        if (right && lastTarget.into) dropMenu(lastTarget, item, toScreen(e2), e2);
        else deliver(lastTarget, item, toScreen(e2), e2);
      }
      if (opts.onEnd) opts.onEnd();
    }

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  }

  return {
    begin: begin, reorder: reorder, target: target, refuse: refuse, toScreen: toScreen, screenScale: screenScale,
    get dragging() { return active; }
  };
})();
