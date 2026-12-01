/* The screen savers other than Blank: Starfield and Marquee, with the Settings dialogs
   Display Properties opens for them. The shell starts one with SAVERFX.run(kind, host) and
   calls the function that returns to take it off; it knows nothing else about them. */
var SAVERFX = (function () {
  var KEY = 'c2k.cpl.saverfx';
  var DEFAULTS = {
    stars: { density: 5, speed: 5 },
    marquee: { pos: 'centre', speed: 5, bg: '#000000', text: 'Citrouille Tarte 2000',
               face: 0, size: 36, bold: false, cunaric: false, colour: '#FFFFFF' }
  };
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
    var out = copy(DEFAULTS);
    if (s) Object.keys(out).forEach(function (k) {
      if (s[k]) Object.keys(out[k]).forEach(function (f) { if (s[k][f] != null) out[k][f] = s[k][f]; });
    });
    return out;
  }
  var set = load();
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(set)); } catch (e) { } }

  /* The savers that have a Settings button, by the kind Display Properties lists them
     under. */
  var KINDS = [{ value: 'starfield', label: 'Starfield' }, { value: 'marquee', label: 'Marquee' }];

  function size() { return { w: SCREEN.w, h: SCREEN.h }; }

  /* ---------- Starfield ---------- */

  /* Stars stream out of the middle of the screen and fly past it: each has a place on the
     screen's plane and a depth, the depth shrinks at the warp speed, and the star is drawn
     where its place lands at that depth, brighter and bigger the nearer it is. One that
     leaves the screen starts again at the far end. Density 1 to 10 is 20 stars for each
     step; warp speed 1 to 10 crosses the whole depth in 6 down to 0.6 seconds. */
  function starfield(host) {
    var d = size(), cv = document.createElement('canvas');
    cv.width = d.w; cv.height = d.h;
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated';
    host.appendChild(cv);
    var g = cv.getContext('2d'), cx = d.w / 2, cy = d.h / 2, f = d.w / 2;
    var o = set.stars, n = Math.max(1, o.density) * 20, per = 6 / Math.max(1, o.speed);
    var stars = [], i;
    function born(s, anywhere) {
      s.x = Math.random() * 2 - 1; s.y = (Math.random() * 2 - 1) * d.h / d.w;
      s.z = anywhere ? 0.05 + Math.random() * 0.95 : 1;
      return s;
    }
    for (i = 0; i < n; i++) stars.push(born({}, true));
    var last = null, raf = 0, dead = false;
    function frame(t) {
      if (dead) return;
      var dt = last == null ? 0 : Math.max(0, Math.min(0.1, (t - last) / 1000));
      last = t;
      g.fillStyle = '#000'; g.fillRect(0, 0, d.w, d.h);
      for (i = 0; i < n; i++) {
        var s = stars[i];
        s.z -= dt / per;
        var sx = cx + s.x / s.z * f * 0.5, sy = cy + s.y / s.z * f * 0.5;
        if (s.z <= 0.03 || sx < 0 || sx >= d.w || sy < 0 || sy >= d.h) { born(s, false); continue; }
        var near = 1 - s.z, v = Math.round(70 + 185 * near);
        g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
        var px = s.z < 0.12 ? 3 : s.z < 0.4 ? 2 : 1;
        g.fillRect(Math.floor(sx), Math.floor(sy), px, px);
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return function () { dead = true; cancelAnimationFrame(raf); cv.remove(); };
  }

  /* ---------- Marquee ---------- */

  function fontOf(o) {
    var A = window.ACCESSORIES, face = A && A.fonts.list[o.face] || { css: 'Citrouille UI', px: 11, generic: 'sans-serif' };
    return { family: A ? A.fonts.familiesAt(face, o.size) : '"' + face.css + '", ' + face.generic,
             px: A ? A.fonts.ptToPx(o.size) : Math.round(o.size * 96 / 72) };
  }
  /* The text crosses the screen from right to left at 40 pixels a second for each step of
     speed, and starts at the right again once it has gone; its row is the middle of the
     screen, or a new place each time. */
  function marquee(host) {
    var d = size(), o = set.marquee, ft = fontOf(o);
    host.style.background = o.bg;
    var t = document.createElement('div');
    t.textContent = o.text;
    t.style.cssText = 'position:absolute;white-space:pre;line-height:1;cursor:none;' +
      'color:' + o.colour + ';font-family:' + ft.family + ';font-size:' + ft.px + 'px;' +
      'font-weight:' + (o.bold ? 'bold' : 'normal') + ';font-style:' + (o.cunaric ? 'italic' : 'normal');
    host.appendChild(t);
    var x = d.w, row = 0, last = null, raf = 0, dead = false;
    function newRow() {
      var h = t.offsetHeight || ft.px;
      row = o.pos === 'random' ? Math.floor(Math.random() * Math.max(1, d.h - h)) : Math.round((d.h - h) / 2);
      t.style.top = row + 'px';
    }
    newRow();
    function frame(ts) {
      if (dead) return;
      var dt = last == null ? 0 : Math.max(0, Math.min(0.1, (ts - last) / 1000));
      last = ts;
      x -= dt * 40 * Math.max(1, o.speed);
      if (x < -t.offsetWidth) { x = d.w; newRow(); }
      t.style.left = Math.round(x) + 'px';
      raf = requestAnimationFrame(frame);
    }
    t.style.left = x + 'px';
    raf = requestAnimationFrame(frame);
    return function () { dead = true; cancelAnimationFrame(raf); t.remove(); host.style.background = ''; };
  }

  /* Starts the saver of that kind in host, a full-screen element; returns the function
     that stops it. A kind without moving parts (Blank) returns a function that does
     nothing. */
  function run(kind, host) {
    if (kind === 'starfield') return starfield(host);
    if (kind === 'marquee') return marquee(host);
    return function () { };
  }

  /* ---------- Settings ---------- */

  function has(kind) { return kind === 'starfield' || kind === 'marquee'; }
  function settings(kind) {
    if (kind === 'starfield') starSettings();
    else if (kind === 'marquee') marqueeSettings();
  }
  function ui() { return SHELL._ui; }

  function starSettings() {
    var o = copy(set.stars);
    CPANEL.small('saver-stars', 'Settings for Starfield', ICON() + 'display16.png', 300, 190, function (d) {
      var c = CPANEL.controls(o, function () { });
      var u = ui();
      d.appendChild(u.text('Starfield density:'));
      d.appendChild(u.row(u.text('Low'), c.slider('density', 160, 1, 10), u.text('High')));
      d.appendChild(u.text('Warp speed:'));
      d.appendChild(u.row(u.text('Slow'), c.slider('speed', 160, 1, 10), u.text('Fast')));
    }, function () { set.stars = o; keep(); });
  }

  function marqueeSettings() {
    var o = copy(set.marquee), u = ui();
    CPANEL.small('saver-marquee', 'Settings for Marquee', ICON() + 'display16.png', 330, 250, function (d, win) {
      var c = CPANEL.controls(o, function () { });
      d.appendChild(u.text('Position:'));
      d.appendChild(c.combo('pos', [['centre', 'Centre'], ['random', 'Random']], 120));
      d.appendChild(u.text('Speed:'));
      d.appendChild(u.row(u.text('Slow'), c.slider('speed', 160, 1, 10), u.text('Fast')));
      var sw = u.row();
      var swatch = document.createElement('div');
      function paint() { swatch.style.cssText = 'width:44px;height:19px;box-sizing:border-box;border:1px solid #808080;background:' + o.bg; }
      paint();
      sw.appendChild(u.text('Background colour:'));
      sw.appendChild(swatch);
      sw.appendChild(u.button('Choose...', function () {
        ACCESSORIES.colourDialog({ id: 'saver-bg', title: 'Colour', icon: ICON() + 'display16.png', colour: o.bg,
                                   onOK: function (hex) { o.bg = hex; paint(); } });
      }));
      d.appendChild(sw);
      d.appendChild(u.text('Text:'));
      var tf = c.field('text', 280); d.appendChild(tf);
      d.appendChild(u.button('Format Text...', function () { formatText(o); }));
    }, function () { set.marquee = o; keep(); });
  }

  /* Format Text: the face, size, style and colour the Marquee's words are set in */
  function formatText(o) {
    var u = ui();
    CPANEL.small('saver-format', 'Font', ICON() + 'display16.png', 320, 215, function (d) {
      var c = CPANEL.controls(o, function () { });
      var faces = ACCESSORIES.fonts.list.map(function (f, i) { return [i, f.name]; });
      var sizes = ACCESSORIES.fonts.sizes.map(function (n) { return [n, String(n)]; });
      d.appendChild(u.text('Font:'));
      d.appendChild(c.combo('face', faces, 200));
      d.appendChild(u.text('Size:'));
      d.appendChild(c.combo('size', sizes, 80));
      d.appendChild(c.check('Bold', 'bold'));
      d.appendChild(c.check('Cunaric', 'cunaric'));
      var sw = u.row(), swatch = document.createElement('div');
      function paint() { swatch.style.cssText = 'width:44px;height:19px;box-sizing:border-box;border:1px solid #808080;background:' + o.colour; }
      paint();
      sw.appendChild(u.text('Colour:'));
      sw.appendChild(swatch);
      sw.appendChild(u.button('Choose...', function () {
        ACCESSORIES.colourDialog({ id: 'saver-fg', title: 'Colour', icon: ICON() + 'display16.png', colour: o.colour,
                                   onOK: function (hex) { o.colour = hex; paint(); } });
      }));
      d.appendChild(sw);
    });
  }
  function ICON() { return 'assets/icons/'; }

  /* what a kind is set to now, for the checks and the Settings dialogs */
  function settingsOf(kind) { return set[kind === 'starfield' ? 'stars' : kind]; }

  return { KINDS: KINDS, run: run, has: has, settings: settings, settingsOf: settingsOf };
})();
