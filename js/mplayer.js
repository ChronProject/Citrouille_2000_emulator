/* Citrouille Tarte 2000 - Citrouille Media Player

   Modelled on the Windows Media Player 6.4 that Windows 2000 shipped (mplayer2.exe): the menus
   File, View, Play, Favorites, Go and Help; a display, a seek bar, the transport buttons Play,
   Pause, Stop, Previous, Rewind, Fast Forward and Next, Mute and a volume slider, and a status
   bar with the state and the time. It has no media library and no channel tuner, as the 6.4
   had none.

   A picture comes from a <video> element, so a video file the browser can play shows its
   picture and a sound shows what the real one drew for a sound, bars or waves of its
   spectrum, from an AnalyserNode on the same element. A page opened from a file cannot be
   analysed (the browser would silence the sound if it were tried), and shows a black display
   there. Files come from the machine's disk through its file dialog; a folder's other media
   files are the playlist Previous and Next walk. */

var MediaPlayer = (function () {

  var I = 'assets/icons/';
  var KEY = 'c2k.mplayer';
  var EXTS = ['cda', 'wav', 'mp3', 'ogg', 'avi', 'mpg', 'mpeg', 'mp4', 'webm'];
  var STEP = 5;                                     /* seconds Rewind and Fast Forward move */
  var count = 0;

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function ui() { return SHELL._ui; }
  function extOf(name) { var d = name.lastIndexOf('.'); return d > 0 ? name.slice(d + 1).toLowerCase() : ''; }
  function isMedia(n) { return n.type === 'file' && EXTS.indexOf(extOf(n.name)) >= 0; }

  function load() {
    var s = { vol: 0.8, view: 'standard', rewind: true, repeat: false, vis: 'bars', favs: [] };
    var got = null;
    try { got = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
    if (got && typeof got === 'object') Object.keys(s).forEach(function (k) { if (got[k] !== undefined && got[k] !== null) s[k] = got[k]; });
    if (['standard', 'compact', 'minimal'].indexOf(s.view) < 0) s.view = 'standard';
    if (['bars', 'waves'].indexOf(s.vis) < 0) s.vis = 'bars';
    s.vol = Math.max(0, Math.min(1, +s.vol));
    if (!Array.isArray(s.favs)) s.favs = [];
    return s;
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } }

  /* ---------- the window ---------- */

  function open(node, path, opts) {
    count++;
    var id = 'mplayer:' + count, mp = null;
    var win = WM.open({
      id: id, app: 'mplayer', title: 'Citrouille Media Player', icon: I + 'mplayer16.png',
      width: 338, height: 374, minWidth: 300, minHeight: 200,
      menu: [
        { label: '&File', items: function () { return mp ? fileMenu(mp) : []; } },
        { label: '&View', items: function () { return mp ? viewMenu(mp) : []; } },
        { label: '&Play', items: function () { return mp ? playMenu(mp) : []; } },
        { label: 'F&avorites', items: function () { return mp ? favMenu(mp) : []; } },
        { label: '&Go', items: function () { return mp ? goMenu(mp) : []; } },
        { label: '&Help', items: [
          { label: '&Help Topics', key: 'F1', action: function () { APPS.helpTopics('mplayer'); } },
          '-',
          { label: '&About Citrouille Media Player', action: function () {
            APPS.dialog.quiet('About Citrouille Media Player', 'Citrouille Media Player\nCitrouille Tarte 2000',
                              { icon: I + 'mplayer16.png', symbol: I + 'mplayer32.png' });
          } }
        ] }
      ],
      onClose: function () { if (mp) mp.dispose(); },
      build: function (body, w) {
        mp = build(body, w);
        w.mp = mp;
        if (node) mp.openNode(node, path, !(opts && opts.noPlay));
      }
    });
    win.accel = function (e) {
      if (!mp) return false;
      var k = e.key;
      if (!e.altKey && !e.ctrlKey && k === 'F1') { APPS.helpTopics('mplayer'); return true; }
      if (e.ctrlKey && !e.altKey && (k === 'p' || k === 'P')) { mp.toggle(); return true; }
      if (e.ctrlKey && !e.altKey && (k === 's' || k === 'S')) { mp.stop(); return true; }
      if (e.ctrlKey && !e.altKey && (k === 'o' || k === 'O')) { mp.openDialog(); return true; }
      if (e.ctrlKey && !e.altKey && (k === 'b' || k === 'B')) { mp.step(-1); return true; }
      if (e.ctrlKey && !e.altKey && (k === 'f' || k === 'F')) { mp.step(1); return true; }
      if (e.altKey && !e.ctrlKey && k === 'Enter') { mp.fullScreen(true); return true; }
      return false;
    };
    return win;
  }

  function fileMenu(mp) {
    var s = mp.settings, loaded = mp.loaded();
    return [
      { label: '&Open...', key: 'Ctrl+O', action: function () { mp.openDialog(); } },
      { label: 'Open &URL...', action: function () { mp.urlDialog(); } },
      { label: '&Close', disabled: !loaded, action: function () { mp.close(); } },
      '-',
      { label: 'P&roperties', disabled: !loaded, action: function () { mp.properties(); } },
      '-',
      { label: 'E&xit', action: function () { WM.close(mp.win); } }
    ];
  }
  function viewMenu(mp) {
    var s = mp.settings;
    function v(label, k) { return { label: label, checked: s.view === k, action: function () { mp.setView(k); } }; }
    function z(label, f) { return { label: label, action: function () { mp.zoom(f); } }; }
    return [
      v('&Standard', 'standard'), v('Co&mpact', 'compact'), v('M&inimal', 'minimal'),
      { label: '&Full Screen', key: 'Alt+Enter', action: function () { mp.fullScreen(true); } },
      '-',
      { label: 'S&tatistics', action: function () { mp.statistics(); } },
      { label: '&Captions', checked: mp.captions(), action: function () { mp.setCaptions(!mp.captions()); } },
      { label: '&Always on Top', checked: mp.onTop(), action: function () { mp.setOnTop(!mp.onTop()); } },
      { label: '&Zoom', items: [z('&50%', 0.5), z('&100%', 1), z('&200%', 2), '-', z('&Fit to Window', 0)] },
      '-',
      { label: '&Options...', action: function () { mp.optionsDialog(); } },
      { label: 'Pla&yback', items: [
        { label: '&Auto Rewind', checked: s.rewind, action: function () { s.rewind = !s.rewind; save(s); } },
        { label: '&Repeat', checked: s.repeat, action: function () { s.repeat = !s.repeat; save(s); } }
      ] }
    ];
  }
  function playMenu(mp) {
    var l = mp.loaded(), st = mp.state();
    return [
      { label: st === 'playing' ? '&Pause' : '&Play', key: 'Ctrl+P', disabled: !l, action: function () { mp.toggle(); } },
      { label: '&Stop', key: 'Ctrl+S', disabled: !l || st === 'stopped', action: function () { mp.stop(); } },
      '-',
      { label: '&Fast Forward', disabled: !l, action: function () { mp.skip(STEP); } },
      { label: '&Rewind', disabled: !l, action: function () { mp.skip(-STEP); } },
      '-',
      { label: 'Pre&vious', key: 'Ctrl+B', disabled: !l, action: function () { mp.step(-1); } },
      { label: '&Next', key: 'Ctrl+F', disabled: !l, action: function () { mp.step(1); } },
      '-',
      { label: 'V&olume', items: [
        { label: '&Up', action: function () { mp.volume(0.1); } },
        { label: '&Down', action: function () { mp.volume(-0.1); } },
        { label: '&Mute', checked: mp.muted(), action: function () { mp.setMuted(!mp.muted()); } }
      ] }
    ];
  }
  function favMenu(mp) {
    var s = mp.settings, out = [
      { label: '&Add to Favorites...', disabled: !mp.loaded(), action: function () { mp.addFavourite(); } },
      { label: '&Organize Favorites...', disabled: !s.favs.length, action: function () { mp.organise(); } }
    ];
    if (s.favs.length) out.push('-');
    s.favs.forEach(function (f, i) {
      out.push({ label: f.name, keep: true, action: function () { mp.openFavourite(i); } });
    });
    return out;
  }
  function goMenu(mp) {
    return [
      { label: '&Previous', disabled: !mp.loaded(), action: function () { mp.step(-1); } },
      { label: '&Next', disabled: !mp.loaded(), action: function () { mp.step(1); } }
    ];
  }

  /* ---------- the player ---------- */

  function build(body, win) {
    injectCss();
    MM.css();
    var settings = load();
    var u = ui();
    var node = null, path = '', state = 'stopped', muted = false, dead = false;
    var capt = false, top = false, full = null, vid = null, timer = null;

    var root = el('div', 'mp-root', body);
    var view = el('div', 'mp-view', root);
    var video = el('video', 'mp-video', view);
    video.preload = 'auto';
    var cv = el('canvas', 'mp-vis', view);
    var seekRow = el('div', 'mp-seek', root);
    var seek = u.slider('h', 300, 0, function (v) { if (video.duration) { video.currentTime = v * video.duration; paint(); } });
    seekRow.appendChild(seek);
    var bar = el('div', 'mp-bar', root);
    function mk(g, tip, fn) { var b = MM.button(g, tip, fn, 30, 24); bar.appendChild(b); return b; }
    var bPlay = mk('play', 'Play', function () { play(); });
    var bPause = mk('pause', 'Pause', function () { pause(); });
    var bStop = mk('stop', 'Stop', function () { stop(); });
    el('span', 'mp-gap', bar);
    var bPrev = mk('previous', 'Previous', function () { step(-1); });
    var bBack = mk('back', 'Rewind', function () { skip(-STEP); });
    var bSkip = mk('skip', 'Fast Forward', function () { skip(STEP); });
    var bNext = mk('next', 'Next', function () { step(1); });
    el('span', 'mp-grow', bar);
    var bMute = mk('speaker', 'Mute', function () { setMuted(!muted); });
    var vol = u.slider('h', 70, settings.vol, function (v) { settings.vol = v; save(settings); level(); });
    bar.appendChild(vol);
    var status = el('div', 'statusbar mp-status', root);
    var cellA = el('span', 'grow', status, 'Ready'), cellB = el('span', 'mp-time', status, '00:00');

    function level() { video.volume = muted || SND.silent() ? 0 : Math.max(0, Math.min(1, SND.volume() * settings.vol)); }

    /* ----- the spectrum ----- */
    var ctx = null, analyser = null, tapped = false, data = null;
    function tap() {
      if (tapped || location.protocol === 'file:') return;
      tapped = true;
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        ctx = new AC();
        var src = ctx.createMediaElementSource(video);
        analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.6;
        src.connect(analyser);
        analyser.connect(ctx.destination);
        data = new Uint8Array(analyser.frequencyBinCount);
      } catch (e) { analyser = null; }
    }
    var peaks = [];
    function drawVis() {
      var w = cv.offsetWidth, h = cv.offsetHeight;
      if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      var g = cv.getContext('2d');
      g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
      if (!analyser || video.videoWidth) return;
      var n = 32, i;
      if (settings.vis === 'bars') {
        analyser.getByteFrequencyData(data);
        var bw = Math.floor(w / n);
        for (i = 0; i < n; i++) {
          var v = data[i] / 255, bh = Math.round(v * (h - 8));
          peaks[i] = Math.max(bh, (peaks[i] || 0) - 2);
          g.fillStyle = '#00c000';
          g.fillRect(i * bw + 1, h - bh, bw - 2, bh);
          g.fillStyle = '#c0ffc0';
          g.fillRect(i * bw + 1, h - peaks[i] - 3, bw - 2, 2);
        }
      } else {
        analyser.getByteTimeDomainData(data);
        g.fillStyle = '#00ff00';
        var mid = Math.floor(h / 2);
        for (i = 0; i < w; i++) {
          var s = data[Math.floor(i * data.length / w)] / 128 - 1, y = mid + Math.round(s * (h / 2 - 2));
          g.fillRect(i, y, 1, 2);
        }
      }
    }

    /* ----- the transport ----- */
    function clock(t) { return MM.clock(t); }
    function playing() { return state === 'playing'; }
    function play() {
      if (!node) return;
      if (video.ended || (settings.rewind && video.duration && video.currentTime >= video.duration - 0.05)) video.currentTime = 0;
      tap();
      if (ctx && ctx.resume) ctx.resume();
      level();
      var p = video.play();
      if (p && p.catch) p.catch(function () { state = 'stopped'; paint(); });
      state = 'playing';
      paint();
    }
    function pause() { if (!node) return; video.pause(); state = 'paused'; paint(); }
    function toggle() { if (state === 'playing') pause(); else play(); }
    function stop() {
      if (!node) return;
      video.pause();
      try { video.currentTime = 0; } catch (e) { }
      state = 'stopped';
      paint();
    }
    function skip(d) {
      if (!node || !video.duration) return;
      video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + d));
      paint();
    }
    /* Previous and Next walk the other media files in the file's folder, in the order of
       their names */
    function siblings() {
      var dir = path ? FS.resolve(FS.parentPath(path)) : null;
      if (!dir || !dir.children) return [];
      return dir.children.filter(isMedia).sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });
    }
    function step(d) {
      var list = siblings(), i = list.indexOf(node);
      if (i < 0 || !list.length) { if (node) { video.currentTime = 0; } return; }
      var j = i + d;
      if (j < 0 || j >= list.length) { if (settings.repeat) j = (j + list.length) % list.length; else return; }
      openNode(list[j], FS.parentPath(path) + '\\' + list[j].name, state === 'playing');
    }
    function setMuted(m) { muted = !!m; level(); paint(); }

    video.addEventListener('ended', function () {
      if (settings.repeat) { video.currentTime = 0; video.play(); return; }
      state = 'stopped';
      if (settings.rewind) { try { video.currentTime = 0; } catch (e) { } }
      paint();
    });
    video.addEventListener('error', function () {
      if (!node || dead) return;
      var n = node.name;
      state = 'stopped';
      node = null; path = '';
      paint();
      APPS.dialog.error('Citrouille Media Player', 'Invalid file format.', { width: 340 });
    });
    video.addEventListener('loadedmetadata', function () { paint(); layout(); });

    /* ----- files ----- */
    function openNode(n, p, start) {
      if (!n || !n.src) {
        APPS.dialog.error('Citrouille Media Player', 'Invalid file format.', { width: 340 });
        return;
      }
      node = n; path = p || '';
      state = 'stopped';
      video.src = n.src;
      try { video.load(); } catch (e) { }
      WM.setTitle(win, n.name + ' - Citrouille Media Player');
      level(); paint();
      if (start) play();
    }
    function closeFile() {
      video.pause();
      video.removeAttribute('src');
      try { video.load(); } catch (e) { }
      node = null; path = ''; state = 'stopped';
      WM.setTitle(win, 'Citrouille Media Player');
      paint(); layout();
    }
    function openDialog() {
      APPS.fileDialog({
        mode: 'open', path: path ? FS.parentPath(path) : null, exts: EXTS, kind: 'Media Files',
        onPick: function (picked, full) {
          if (EXTS.indexOf(extOf(picked.name)) < 0) {
            APPS.dialog.error('Citrouille Media Player', 'Invalid file format.', { width: 340 });
            return;
          }
          openNode(picked, full, true);
        }
      });
    }
    /* Open URL asks a server for a file, and no server here has any */
    function urlDialog() {
      u.box('mp-url', 'Open URL', I + 'mplayer16.png', 360, 130, function (box, w) {
        var r = el('div', 'sh-row', box);
        r.appendChild(u.text('Open:'));
        var f = u.field('http://'); f.classList.add('sh-grow');
        r.appendChild(f);
        var ok = u.button('OK', function () {
          WM.close(w);
          NETLINK.error('Open URL', 'Citrouille Media Player cannot open this file. The server could not be found.');
        });
        w.defButton = ok;
        box.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }

    /* ----- Favourites ----- */
    function addFavourite() {
      if (!node) return;
      var p = path;
      if (!settings.favs.some(function (f) { return f.path === p; })) settings.favs.push({ name: node.name, path: p });
      save(settings);
    }
    function openFavourite(i) {
      var f = settings.favs[i], n = f && FS.resolve(f.path);
      if (!n) { APPS.dialog.error('Citrouille Media Player', 'The file ' + (f ? f.name : '') + ' cannot be found.'); return; }
      openNode(n, f.path, true);
    }
    function organise() {
      u.box('mp-favs', 'Organize Favorites', I + 'mplayer16.png', 320, 260, function (box, w) {
        var pick = -1;
        function rows() { return settings.favs.map(function (f) { return { label: f.name }; }); }
        var list = u.listBox(rows(), { onPick: function (i) { pick = i; } });
        list.style.height = '140px';
        box.appendChild(list);
        var del = u.button('Delete', function () {
          if (pick < 0) return;
          settings.favs.splice(pick, 1); pick = -1; save(settings); list.redraw(rows());
        });
        var ok = u.button('Close', function () { WM.close(w); });
        w.defButton = ok;
        box.appendChild(u.btnRow(del, ok));
      });
    }

    /* ----- the view ----- */
    function layout() {
      root.className = 'mp-root mp-' + settings.view + (full ? ' mp-full' : '');
      drawVis();
    }
    function setView(v) { settings.view = v; save(settings); layout(); }
    function zoom(f) {
      var vw = video.videoWidth || 320, vh = video.videoHeight || 240;
      if (!f) { win.el.style.width = '338px'; win.el.style.height = '374px'; layout(); return; }
      var cw = win.el.offsetWidth - view.offsetWidth, ch = win.el.offsetHeight - view.offsetHeight;
      win.el.style.width = Math.max(300, Math.round(vw * f) + cw) + 'px';
      win.el.style.height = Math.max(200, Math.round(vh * f) + ch) + 'px';
      layout();
    }
    function fullScreen(on) {
      var screen = document.getElementById('screen');
      if (on && !full && screen) {
        full = el('div', 'mp-fs', screen);
        full.appendChild(view);
        full.tabIndex = 0;
        full.onclick = function () { fullScreen(false); };
        full.onkeydown = function (e) { if (e.key === 'Escape') fullScreen(false); };
        full.focus();
      } else if (!on && full) {
        root.insertBefore(view, seekRow);
        full.parentNode.removeChild(full);
        full = null;
      }
      layout();
    }
    function setCaptions(on) {
      capt = !!on;
      for (var i = 0; i < video.textTracks.length; i++) video.textTracks[i].mode = capt ? 'showing' : 'hidden';
    }
    function setOnTop(on) { top = !!on; if (top) win.el.style.zIndex = 4000; }

    function propRows() {
      var n = node;
      return [['Title:', n ? n.name : ''], ['Location:', path ? FS.parentPath(path) : ''],
              ['Type:', n ? FS.typeOf(n) : ''], ['Duration:', video.duration ? clock(video.duration) : ''],
              ['Copyright:', 'No copyright information']];
    }
    function properties() {
      u.box('mp-props', 'Properties', I + 'mplayer16.png', 340, 210, function (box, w) {
        var g = el('fieldset', 'sh-group', box);
        el('legend', null, g, 'Details');
        propRows().forEach(function (p) {
          var r = el('div', 'sh-row', g);
          el('div', 'sh-text mp-key', r, p[0]); el('div', 'sh-text', r, p[1]);
        });
        var ok = u.button('OK', function () { WM.close(w); });
        w.defButton = ok;
        box.appendChild(u.btnRow(ok));
      });
    }
    function statistics() {
      u.box('mp-stats', 'Statistics', I + 'mplayer16.png', 320, 230, function (box, w) {
        var rows = [['State:', 'stateText'], ['Position:', 'pos'], ['Duration:', 'dur'], ['Picture size:', 'size'], ['Volume:', 'vol']];
        var cells = {};
        var g = el('fieldset', 'sh-group', box);
        el('legend', null, g, 'Playback');
        rows.forEach(function (p) {
          var r = el('div', 'sh-row', g);
          el('div', 'sh-text mp-key', r, p[0]); cells[p[1]] = el('div', 'sh-text', r, '');
        });
        function fill() {
          cells.stateText.textContent = state === 'playing' ? 'Playing' : state === 'paused' ? 'Paused' : 'Stopped';
          cells.pos.textContent = clock(video.currentTime);
          cells.dur.textContent = video.duration ? clock(video.duration) : '';
          cells.size.textContent = video.videoWidth ? video.videoWidth + ' x ' + video.videoHeight : 'No picture';
          cells.vol.textContent = Math.round((muted ? 0 : settings.vol) * 100) + '%';
        }
        fill();
        var t = setInterval(function () { if (!document.body.contains(box)) { clearInterval(t); return; } fill(); }, 500);
        var ok = u.button('Close', function () { clearInterval(t); WM.close(w); });
        w.defButton = ok;
        box.appendChild(u.btnRow(ok));
      });
    }
    function optionsDialog() {
      u.box('mp-options', 'Options', I + 'mplayer16.png', 330, 250, function (box, w) {
        var pick = { rewind: settings.rewind, repeat: settings.repeat, vis: settings.vis };
        function check(host, label, key) {
          var l = el('label', 'sh-row', host), c = el('input', null, l);
          c.type = 'checkbox'; c.checked = !!pick[key];
          c.onchange = function () { pick[key] = c.checked; };
          l.appendChild(document.createTextNode(label));
        }
        var g = el('fieldset', 'sh-group', box);
        el('legend', null, g, 'Playback');
        check(g, 'Auto rewind', 'rewind');
        check(g, 'Repeat', 'repeat');
        var g2 = el('fieldset', 'sh-group', box);
        el('legend', null, g2, 'Visualisation');
        [['Bars', 'bars'], ['Waves', 'waves']].forEach(function (p) {
          var l = el('label', 'sh-row', g2), r = el('input', null, l);
          r.type = 'radio'; r.name = 'mpvis'; r.checked = pick.vis === p[1];
          r.onchange = function () { if (r.checked) pick.vis = p[1]; };
          l.appendChild(document.createTextNode(p[0]));
        });
        var ok = u.button('OK', function () {
          settings.rewind = pick.rewind; settings.repeat = pick.repeat; settings.vis = pick.vis; save(settings);
          WM.close(w);
        });
        w.defButton = ok;
        box.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }

    /* ----- the display ----- */
    function paint() {
      var has = !!node, dur = video.duration || 0, t = video.currentTime || 0;
      cellA.textContent = !has ? 'Ready' : state === 'playing' ? 'Playing' : state === 'paused' ? 'Paused' : 'Stopped';
      cellB.textContent = clock(t) + (dur ? ' / ' + clock(dur) : '');
      seek.set(dur ? Math.min(1, t / dur) : 0);
      bPlay.disabled = !has || state === 'playing';
      bPause.disabled = !has || state !== 'playing';
      bStop.disabled = !has || state === 'stopped';
      bPrev.disabled = bNext.disabled = !has;
      bBack.disabled = bSkip.disabled = !has;
      bPause.classList.toggle('mm-on', state === 'paused');
      bMute.classList.toggle('mm-on', muted);
      MM.setGlyph(bMute, muted ? 'muted' : 'speaker');
      var pic = !!video.videoWidth;
      video.style.display = pic ? '' : 'none';
      cv.style.display = pic ? 'none' : '';
    }
    function tick() {
      if (top) win.el.style.zIndex = 4000;
      level();
      if (state === 'playing') paint();
      drawVis();
    }
    timer = setInterval(tick, 50);
    if (window.ResizeObserver) new ResizeObserver(function () {
      var w = seekRow.clientWidth - 16;
      if (w > 20) seek.style.width = w + 'px';
    }).observe(seekRow);

    function dispose() {
      dead = true;
      clearInterval(timer);
      fullScreen(false);
      try { video.pause(); video.removeAttribute('src'); video.load(); } catch (e) { }
      try { if (ctx) ctx.close(); } catch (e) { }
    }

    layout(); paint();
    return {
      win: win, settings: settings, video: video, openNode: openNode, openDialog: openDialog, urlDialog: urlDialog,
      play: play, pause: pause, toggle: toggle, stop: stop, skip: skip, step: step, close: closeFile,
      loaded: function () { return !!node; }, state: function () { return state; },
      muted: function () { return muted; }, setMuted: setMuted,
      volume: function (d) { settings.vol = Math.max(0, Math.min(1, settings.vol + d)); save(settings); vol.set(settings.vol); level(); },
      setView: setView, zoom: zoom, fullScreen: fullScreen, statistics: statistics, properties: properties,
      captions: function () { return capt; }, setCaptions: setCaptions,
      onTop: function () { return top; }, setOnTop: setOnTop, optionsDialog: optionsDialog,
      addFavourite: addFavourite, openFavourite: openFavourite, organise: organise, dispose: dispose,
      info: function () {
        return { state: state, node: node ? node.name : '', time: video.currentTime || 0, duration: video.duration || 0,
                 view: settings.view, volume: video.volume, muted: muted, analyser: !!analyser, full: !!full,
                 status: cellA.textContent, clock: cellB.textContent, title: win.title };
      },
      /* what the display drew last, for the checks: the number of lit columns */
      lit: function () {
        var g = cv.getContext('2d'), w = cv.width, h = cv.height, n = 0;
        if (!w || !h) return 0;
        var d = g.getImageData(0, 0, w, h).data;
        for (var i = 0; i < d.length; i += 4) if (d[i + 1] > 100) n++;
        return n;
      }
    };
  }

  function injectCss() {
    if (document.getElementById('mp-css')) return;
    var s = document.createElement('style');
    s.id = 'mp-css';
    s.textContent =
      '.mp-root{position:absolute;inset:0;background:#D4D0C8;display:flex;flex-direction:column}' +
      '.mp-view{flex:1 1 auto;min-height:0;background:#000;position:relative;margin:2px 2px 0 2px;overflow:hidden;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.mp-video{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;background:#000}' +
      '.mp-vis{position:absolute;left:0;top:0;width:100%;height:100%}' +
      '.mp-seek{flex:0 0 22px;padding:0 8px;position:relative}' +
      '.mp-bar{flex:0 0 28px;display:flex;gap:2px;align-items:center;padding:0 8px}' +
      '.mp-gap{flex:0 0 6px}' +
      '.mp-grow{flex:1 1 auto}' +
      '.mp-status{flex:0 0 20px}' +
      '.mp-time{flex:0 0 100px}' +
      '.mp-compact .mp-status{display:none}' +
      '.mp-minimal .mp-status,.mp-minimal .mp-seek{display:none}' +
      '.mp-fs{position:absolute;inset:0;z-index:9500;background:#000;cursor:none}' +
      '.mp-fs .mp-view{position:absolute;inset:0;margin:0;box-shadow:none}' +
      '.mp-key{flex:0 0 90px}';
    document.head.appendChild(s);
  }

  APPS.registry.mplayer = {
    label: 'Citrouille Media Player', icon: I + 'mplayer32.png', icon16: I + 'mplayer16.png',
    exe: 'mplayer2.exe', size: 164, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Entertainment',
    comment: 'Plays sound and video files',
    run: function (node, path, opts) { return open(node, path, opts); }
  };

  return { open: open };
})();
