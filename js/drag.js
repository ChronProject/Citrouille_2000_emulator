/* Citrouille Tarte 2000 - dragging files about
   One drag layer shared by Explorer, the desktop and the Start button, so a file behaves
   the same wherever you pick it up. Drop targets register themselves and say what they
   accept; the drag itself only knows about a source path and a ghost image. */

var DRAG = (function () {

  var SCREEN_W = 800;
  var targets = [];          /* {el, accepts(item), drop(item, ev), hilite} */
  var active = null;

  function screenScale() {
    var sr = document.getElementById('screen').getBoundingClientRect();
    return sr.width / SCREEN_W;
  }

  function toScreen(ev) {
    var sr = document.getElementById('screen').getBoundingClientRect();
    var s = sr.width / SCREEN_W;
    return { x: (ev.clientX - sr.left) / s, y: (ev.clientY - sr.top) / s };
  }

  /* el: the element that can receive drops
     accepts(item) -> bool
     drop(item, screenPoint) -> void */
  function target(el, accepts, drop) {
    var t = { el: el, accepts: accepts, drop: drop };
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
          if (targets[j].accepts(item)) return REFUSED;
          break;
        }
        /* a target that will not take this item lets it fall through to what is
           behind, the same as dropping a file on a folder it is already in */
        if (targets[j].accepts && !targets[j].accepts(item)) break;
        return targets[j];
      }
    }
    return null;
  }

  /* Call from mousedown. item is whatever the drop targets need to understand, normally
     {path, node, name, icon, from}. onDrop fires only if a target took it. */
  function begin(ev, item, opts) {
    if (ev.button !== 0) return;
    opts = opts || {};
    var startX = ev.clientX, startY = ev.clientY;
    var started = false, ghost = null, lastTarget = null;

    function move(e2) {
      if (!started) {
        if (Math.abs(e2.clientX - startX) < 4 && Math.abs(e2.clientY - startY) < 4) return;
        started = true;
        active = item;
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
      if (lastTarget && !lastTarget.refused) lastTarget.drop(item, toScreen(e2), e2);
      if (opts.onEnd) opts.onEnd();
    }

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  }

  return {
    begin: begin, target: target, refuse: refuse, toScreen: toScreen, screenScale: screenScale,
    get dragging() { return active; }
  };
})();
