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
        if (lastTarget) lastTarget.el.classList.remove('droptarget');
        if (t) t.el.classList.add('droptarget');
        lastTarget = t;
      }
    }

    function up(e2) {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
      if (!started) return;
      if (ghost) ghost.remove();
      if (lastTarget) lastTarget.el.classList.remove('droptarget');
      active = null;
      if (lastTarget) lastTarget.drop(item, toScreen(e2), e2);
      if (opts.onEnd) opts.onEnd();
    }

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  }

  return {
    begin: begin, target: target, toScreen: toScreen, screenScale: screenScale,
    get dragging() { return active; }
  };
})();
