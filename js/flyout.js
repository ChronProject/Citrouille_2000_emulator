/* Cascading submenus, shared by the Start menu and the context menus.
   An item with an `items` array opens a panel to its right on hover, the way the real
   shell does: the panel flips to the left if it would run off the screen, and a whole
   chain of them closes as soon as the pointer moves to a sibling. */
var Flyout = (function () {

  var SCREEN_W = 800, SCREEN_H = 600, TASKBAR = 28;
  var open = [];                 /* the panels currently on screen, outermost first */

  function closeFrom(depth) {
    while (open.length > depth) {
      var p = open.pop();
      if (p.owner) p.owner.classList.remove('open');
      p.el.remove();
    }
  }

  function closeAll() { closeFrom(0); }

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
      sp.textContent = it.label;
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
          var s = scr.width / SCREEN_W;
          Menu.show(Math.round((e.clientX - scr.left) / s), Math.round((e.clientY - scr.top) / s),
                    it.context());
        });
      }

      var kids = it.items && it.items.length ? it.items : null;
      if (it.items) d.classList.add('has-sub');   /* the arrow, even when it is empty */
      /* A row that opens something can carry a pop-up description. One that opens a
         submenu never does, as on the real menu. */
      if (it.tip && !it.items) d.setAttribute('data-tip', it.tip);

      d.addEventListener('mouseenter', function () {
        /* A panel opened from depth d lives at open[d-1], so the children of the rows in
           this panel start at index `depth`. Closing from there drops this row's own
           submenu and everything under it, which is what moving to a sibling should do. */
        closeFrom(depth);
        if (kids && !it.disabled) openPanel(d, kids, depth + 1, onPick, variant);
      });

      if (!it.disabled) {
        d.addEventListener('click', function (e) {
          e.stopPropagation();
          if (kids) return;                       /* a submenu row is not a command */
          closeAll();
          if (onPick) onPick();
          if (it.action) it.action();
        });
      }
      host.appendChild(d);
    });
  }

  /* opens one panel beside the row that owns it */
  function openPanel(ownerRow, items, depth, onPick, variant) {
    var el = document.createElement('div');
    el.className = 'flyout' + (variant ? ' flyout-' + variant : '');
    el.addEventListener('mousedown', function (e) { e.preventDefault(); });
    document.getElementById('screen').appendChild(el);
    fill(el, items, depth, onPick, variant);
    ownerRow.classList.add('open');

    var scr = document.getElementById('screen').getBoundingClientRect();
    var s = scr.width / SCREEN_W;
    var r = ownerRow.getBoundingClientRect();
    var left = (r.right - scr.left) / s - 3;
    var top = (r.top - scr.top) / s - 3;

    var w = el.offsetWidth, h = el.offsetHeight;
    if (left + w > SCREEN_W - 2) left = (r.left - scr.left) / s - w + 3;
    if (left < 2) left = 2;
    if (top + h > SCREEN_H - TASKBAR) top = SCREEN_H - TASKBAR - h;
    if (top < 2) top = 2;

    el.style.left = Math.round(left) + 'px';
    el.style.top = Math.round(top) + 'px';
    open.push({ el: el, owner: ownerRow });
  }

  return { fill: fill, closeAll: closeAll, closeFrom: closeFrom,
           get depth() { return open.length; } };
})();
