/* Citrouille Tarte 2000 - CD Player

   Modelled on the CD Player of Windows 2000 (cdplayer.exe, its Help is "Deluxe CD Player"):
   the menus Disc, View, Options, Internet and Help, a display with the track and the time,
   Play, Pause, Stop, Previous Track, Skip Back, Skip Forward, Next Track and Eject buttons, a
   volume slider and a Mute button, and a status bar with the length of the disc and of the
   track. The modes are Standard, Random, Repeat Track, Repeat All and Preview, as the Help
   lists them; Edit Playlist (Options, Playlist) and Preferences are dialogs.

   The compact disc drive is D:. The tracks of an audio disc are its .cda files (or other sounds, .wav and .mp3)
   in the root of D: and in a Music folder on it, in the order of their names. A disc with
   none, or no disc, shows "No Disc" and asks for an audio CD. Eject takes the disc out
   and pressing it again closes the tray (FS.eject). Sound comes through SND, which keeps it
   at the volume of the tray; the slider is a share of that. */

var CDPlayer = (function () {

  var I = 'assets/icons/';
  var KEY = 'c2k.cdplayer';
  var DRIVE = 'D:';
  var AUDIO = /\.(cda|wav|mp3)$/i;
  var STEP = 5;                         /* seconds Skip Back and Skip Forward move */

  /* ---------- what is kept between sessions ---------- */
  function defaults() {
    return { time: 'trackElapsed', mode: 'standard', preview: 10, tiny: false, vol: 0.8, discs: {} };
  }
  function load() {
    var s = defaults(), got = null;
    try { got = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
    if (got && typeof got === 'object') {
      Object.keys(s).forEach(function (k) { if (got[k] !== undefined && got[k] !== null) s[k] = got[k]; });
    }
    if (['trackElapsed', 'trackRemaining', 'discElapsed', 'discRemaining'].indexOf(s.time) < 0) s.time = 'trackElapsed';
    if (['standard', 'random', 'repeatTrack', 'repeatAll', 'preview'].indexOf(s.mode) < 0) s.mode = 'standard';
    s.preview = Math.max(5, Math.min(30, s.preview | 0 || 10));
    s.vol = Math.max(0, Math.min(1, +s.vol));
    if (!s.discs || typeof s.discs !== 'object') s.discs = {};
    return s;
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } }

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function ui() { return SHELL._ui; }

  /* ---------- the disc ---------- */

  /* The sounds on the disc as tracks, or null when there is no disc or nothing on it to
     play. The names put them in order; a Music folder is read after the root. */
  function readDisc() {
    if (!FS.hasDisc(DRIVE)) return null;
    var root = FS.resolve(DRIVE + '\\');
    if (!root || !root.children) return null;
    var out = [];
    function take(folder, path) {
      folder.children.filter(function (n) { return n.type === 'file' && AUDIO.test(n.name); })
        .sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; })
        .forEach(function (n) { out.push({ node: n, path: path + '\\' + n.name, secs: MM.lengthOf(n) }); });
    }
    take(root, DRIVE);
    var music = root.children.filter(function (n) { return n.type === 'folder' && n.name.toLowerCase() === 'music'; })[0];
    if (music) take(music, DRIVE + '\\' + music.name);
    return out.length ? out : null;
  }
  function discId(tracks) { return tracks.map(function (t) { return t.path.toLowerCase(); }).join('|'); }

  /* ---------- the window ---------- */

  function open(opts) {
    var cd = null;
    var win = WM.open({
      id: 'cdplayer', app: 'cdplayer', title: 'CD Player', icon: I + 'cdplayer16.png',
      width: 328, height: 190, resizable: false,
      menu: [
        { label: '&Disc', items: function () { return cd ? discMenu(cd) : []; } },
        { label: '&View', items: function () { return cd ? viewMenu(cd) : []; } },
        { label: '&Options', items: function () { return cd ? optionsMenu(cd) : []; } },
        { label: '&Internet', items: function () { return cd ? internetMenu(cd) : []; } },
        { label: '&Help', items: function () { return helpMenu(); } }
      ],
      onClose: function () { if (cd) cd.stop(true); if (cd) cd.dispose(); },
      build: function (body, w) { cd = build(body, w); w.cd = cd; if (opts && opts.autoplay) cd.play(); }
    });
    win.accel = function (e) {
      if (!cd) return false;
      if (!e.altKey && !e.ctrlKey && e.key === 'F1') { APPS.helpTopics('cdplayer'); return true; }
      return false;
    };
    return win;
  }

  function discMenu(cd) {
    var has = !!cd.tracks();
    return [
      { label: has ? '&1 Audio CD (D:)' : '&1 Compact Disc (D:)', checked: true, action: function () { } },
      '-',
      { label: 'E&xit', action: function () { WM.close(cd.win); } }
    ];
  }
  function viewMenu(cd) {
    var s = cd.settings;
    function t(label, v) { return { label: label, checked: s.time === v, action: function () { cd.setTime(v); } }; }
    return [
      { label: '&Normal View', checked: !s.tiny, action: function () { cd.setTiny(false); } },
      { label: '&Tiny View', checked: !!s.tiny, action: function () { cd.setTiny(true); } },
      '-',
      t('Track Time &Elapsed', 'trackElapsed'),
      t('Track Time &Remaining', 'trackRemaining'),
      t('&CD Time Elapsed', 'discElapsed'),
      t('CD Ti&me Remaining', 'discRemaining')
    ];
  }
  function optionsMenu(cd) {
    var s = cd.settings;
    function m(label, v) { return { label: label, checked: s.mode === v, action: function () { cd.setMode(v); } }; }
    return [
      { label: '&Playlist...', disabled: !cd.tracks(), action: function () { cd.playlistDialog(); } },
      { label: 'Pre&ferences...', action: function () { cd.prefsDialog(); } },
      '-',
      m('&Standard', 'standard'), m('&Random', 'random'), m('Repeat &Track', 'repeatTrack'),
      m('Repeat &All', 'repeatAll'), m('Pre&view', 'preview')
    ];
  }
  /* the real Download track names asks an Internet service this web does not have */
  function internetMenu(cd) {
    return [{ label: '&Download Track Names', action: function () {
      NETLINK.error('CD Player', 'No track names were found for this disc.');
    } }];
  }
  function helpMenu() {
    return [
      { label: '&Help Topics', key: 'F1', action: function () { APPS.helpTopics('cdplayer'); } },
      '-',
      { label: '&About CD Player', action: function () {
        APPS.dialog.quiet('About CD Player', 'Citrouille CD Player\nCitrouille Tarte 2000',
                          { icon: I + 'cdplayer16.png', symbol: I + 'cdplayer32.png' });
      } }
    ];
  }

  function build(body, win) {
    injectCss();
    var settings = load();
    var trk = null, id = '';             /* the tracks on the disc and the disc's own name */
    var order = [], at = 0;               /* the play order, and where in it the player is */
    var audio = null, state = 'stopped';  /* stopped, playing or paused */
    var muted = false, shuffled = [], timer = null, lastSig = '';

    var root = el('div', 'cd-root', body);
    var disp = el('div', 'cd-disp', root);
    var l1 = el('div', 'cd-l1', disp), l2 = el('div', 'cd-l2', disp), l3 = el('div', 'cd-l3', disp);
    var bar = el('div', 'cd-bar', root);
    var vol = el('div', 'cd-vol', root);
    var status = el('div', 'statusbar cd-status', root);
    var cellA = el('span', 'grow', status, ''), cellB = el('span', 'cd-cell', status, '');

    function mk(g, tip, fn) { var b = MM.button(g, tip, fn, 30, 24); bar.appendChild(b); return b; }
    var bPlay = mk('play', 'Play', function () { play(); });
    var bPause = mk('pause', 'Pause', function () { pause(); });
    var bStop = mk('stop', 'Stop', function () { stop(); });
    el('span', 'cd-gap', bar);
    var bPrev = mk('previous', 'Previous Track', function () { prev(); });
    var bBack = mk('back', 'Skip Back', function () { skip(-STEP); });
    var bSkip = mk('skip', 'Skip Forward', function () { skip(STEP); });
    var bNext = mk('next', 'Next Track', function () { next(); });
    el('span', 'cd-gap', bar);
    var bEject = mk('eject', 'Eject', function () { eject(); });

    el('span', 'cd-vlab', vol, 'Volume');
    var slider = ui().slider('h', 150, settings.vol, function (v) { settings.vol = v; save(settings); level(); });
    slider.classList.add('cd-slide');
    vol.appendChild(slider);
    var bMute = MM.button('speaker', 'Mute', function () { muted = !muted; level(); paint(); }, 30, 24);
    vol.appendChild(bMute);

    l1.onclick = function () {
      var all = ['trackElapsed', 'trackRemaining', 'discElapsed', 'discRemaining'];
      setTime(all[(all.indexOf(settings.time) + 1) % 4]);
    };

    /* ----- the disc and the play order ----- */
    function disc() { return settings.discs[id] || (settings.discs[id] = { artist: '', title: '', names: [], list: null }); }
    function nameOf(i) {
      var d = id ? disc() : null;
      return (d && d.names[i]) || ('Track ' + MM.two(i + 1));
    }
    function standardOrder() {
      var d = disc(), n = trk.length;
      if (d.list && d.list.length) return d.list.filter(function (i) { return i >= 0 && i < n; });
      var o = []; for (var i = 0; i < n; i++) o.push(i);
      return o;
    }
    function remakeOrder(keepTrack) {
      var cur = order.length ? order[at] : -1;
      order = trk ? standardOrder() : [];
      at = 0;
      if (keepTrack && cur >= 0) { var j = order.indexOf(cur); if (j >= 0) at = j; }
    }

    /* the tracks of a sound whose length the header does not give are measured once it loads */
    function measure() {
      if (!trk) return;
      trk.forEach(function (t) {
        if (t.secs || t.probing || !t.node.src) return;
        t.probing = true;
        var a = new Audio(t.node.src);
        a.preload = 'metadata';
        a.addEventListener('loadedmetadata', function () { if (isFinite(a.duration)) t.secs = a.duration; paint(); });
      });
    }

    function sync() {
      var now = readDisc(), sig = now ? discId(now) : '';
      if (sig === lastSig) return;
      lastSig = sig;
      stop(true);
      trk = now; id = sig;
      remakeOrder(false);
      measure();
      paint();
    }

    function secsOf(i) { return trk && trk[i] ? trk[i].secs || 0 : 0; }
    function elapsed() { return audio ? audio.currentTime : 0; }
    function total() { var s = 0; if (trk) trk.forEach(function (t) { s += t.secs || 0; }); return s; }
    function discPlayed() {
      var s = 0, i;
      if (!order.length) return 0;
      for (i = 0; i < at; i++) s += secsOf(order[i]);
      return s + elapsed();
    }
    function listTotal() { var s = 0; order.forEach(function (i) { s += secsOf(i); }); return s; }

    function level() {
      if (!audio) return;
      audio.volume = muted || SND.silent() ? 0 : SND.volume() * settings.vol;
    }

    /* ----- the transport ----- */
    function load1() {
      drop();
      if (!trk || !order.length) return false;
      var t = trk[order[at]];
      audio = SND.openSrc(t.node.src);
      if (!audio) return false;
      level();
      var el = audio;
      el.addEventListener('loadedmetadata', function () { if (isFinite(el.duration) && !t.secs) { t.secs = el.duration; paint(); } });
      el.addEventListener('ended', function () { if (audio === el) advance(); });
      return true;
    }
    function drop() {
      if (!audio) return;
      audio.pause();
      SND.release(audio);
      audio = null;
    }
    function play() {
      if (!trk) return;
      if (state === 'paused' && audio) { audio.play(); state = 'playing'; paint(); return; }
      if (state === 'playing') return;
      if (settings.mode === 'random' && at === 0 && state === 'stopped') shuffle();
      if (!load1()) return;
      state = 'playing';
      var p = audio.play();
      if (p && p.catch) p.catch(function () { });
      paint();
    }
    function pause() {
      if (state === 'playing' && audio) { audio.pause(); state = 'paused'; }
      else if (state === 'paused') { play(); return; }
      paint();
    }
    function stop(quiet) {
      drop();
      state = 'stopped';
      at = 0;
      if (!quiet) paint();
    }
    function shuffle() {
      var o = standardOrder();
      for (var i = o.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1)), x = o[i]; o[i] = o[j]; o[j] = x;
      }
      order = o;
    }
    function go(i) {
      var was = state;
      drop();
      at = i;
      if (was === 'playing' || was === 'paused') { state = 'stopped'; play(); }
      else paint();
    }
    function next() {
      if (!trk) return;
      go(at + 1 < order.length ? at + 1 : (settings.mode === 'repeatAll' ? 0 : at));
    }
    function prev() {
      if (!trk) return;
      if (elapsed() > 3 && audio) { audio.currentTime = 0; paint(); return; }
      go(at > 0 ? at - 1 : (settings.mode === 'repeatAll' ? order.length - 1 : 0));
    }
    function skip(d) {
      if (!audio) return;
      var len = secsOf(order[at]) || audio.duration || 0;
      audio.currentTime = Math.max(0, Math.min(Math.max(0, len - 0.05), audio.currentTime + d));
      paint();
    }
    /* what follows a track that has come to its end, by the mode */
    function advance() {
      var m = settings.mode;
      if (m === 'repeatTrack') { if (audio) { audio.currentTime = 0; audio.play(); } return; }
      if (at + 1 < order.length) { go(at + 1); return; }
      if (m === 'repeatAll') { drop(); state = 'stopped'; at = 0; play(); return; }
      stop();
    }
    function eject() {
      stop(true);
      FS.eject(DRIVE);
      if (window.EXPLORERS) EXPLORERS.refreshAll();
      sync();
    }

    /* a track opened from a folder is played from where it is in the play order */
    function playPath(path) {
      sync();
      var i = -1;
      (trk || []).forEach(function (t, n) { if (t.path.toLowerCase() === String(path).toLowerCase()) i = n; });
      if (i < 0) return;
      /* a track the play list leaves out is played from the disc as it stands */
      if (order.indexOf(i) < 0) order = trk.map(function (t, n) { return n; });
      drop();
      at = order.indexOf(i);
      state = 'stopped';
      if (!load1()) return;
      state = 'playing';
      var p = audio.play();
      if (p && p.catch) p.catch(function () { });
      paint();
    }

    /* ----- the display ----- */
    function timeText() {
      if (!trk) return '--:--';
      var t = settings.time, len = secsOf(order[at]);
      if (t === 'trackElapsed') return MM.clock(elapsed());
      if (t === 'trackRemaining') return '-' + MM.clock(Math.max(0, len - elapsed()));
      if (t === 'discElapsed') return MM.clock(discPlayed());
      return '-' + MM.clock(Math.max(0, listTotal() - discPlayed()));
    }
    function paint() {
      var no = !trk;
      l1.textContent = '[' + (no ? '--' : MM.two(order[at] + 1)) + ']  ' + timeText();
      if (no) {
        l2.textContent = 'No Disc';
        l3.textContent = '';
      } else {
        var d = disc();
        l2.textContent = d.artist || d.title ? (d.artist + (d.artist && d.title ? ' / ' : '') + d.title) : 'Audio CD';
        l3.textContent = nameOf(order[at]);
      }
      cellA.textContent = no ? 'Please insert an audio CD' : 'Total Play: ' + MM.clock(listTotal()) + ' m:s';
      cellB.textContent = no ? '' : 'Track: ' + MM.clock(secsOf(order[at])) + ' m:s';
      cellB.style.display = no ? 'none' : '';
      bPlay.disabled = no || state === 'playing';
      bPause.disabled = no || state === 'stopped';
      bStop.disabled = no || state === 'stopped';
      bPrev.disabled = bNext.disabled = no;
      bBack.disabled = bSkip.disabled = no || state === 'stopped';
      bMute.classList.toggle('mm-on', muted);
      MM.setGlyph(bMute, muted ? 'muted' : 'speaker');
      bPause.classList.toggle('mm-on', state === 'paused');
      root.classList.toggle('cd-tiny', !!settings.tiny);
    }
    function tick() {
      sync();
      if (audio) { level(); if (state === 'playing') paint(); }
      /* the Preview mode plays only the start of each track */
      if (audio && state === 'playing' && settings.mode === 'preview' && audio.currentTime >= settings.preview) {
        if (at + 1 < order.length) go(at + 1); else stop();
      }
    }
    timer = setInterval(tick, 250);

    function setTime(v) { settings.time = v; save(settings); paint(); }
    function setMode(v) {
      settings.mode = v; save(settings);
      if (state === 'stopped') { remakeOrder(false); }
      paint();
    }
    function setTiny(v) {
      settings.tiny = !!v; save(settings);
      win.el.style.height = (v ? 100 : 190) + 'px';
      paint();
    }

    /* ----- Edit Playlist ----- */
    function playlistDialog() {
      if (!trk) return;
      var u = ui(), d = disc();
      u.box('cd-playlist', 'Disc Settings', I + 'cdplayer16.png', 420, 372, function (box, w) {
        var names = d.names.slice(), list = standardOrder().slice(), avail = -1, inList = -1;
        function nm(i) { return names[i] || ('Track ' + MM.two(i + 1)); }
        var top = el('div', 'sh-row', box);
        var artist = u.field(d.artist), title = u.field(d.title);
        top.appendChild(u.text('Artist:')); top.appendChild(artist);
        var top2 = el('div', 'sh-row', box);
        top2.appendChild(u.text('Title:')); top2.appendChild(title);
        var cols = el('div', 'cd-cols', box);
        var left = el('div', 'cd-col', cols), right = el('div', 'cd-col', cols);
        el('div', 'sh-text', left, 'Available Tracks:');
        el('div', 'sh-text', right, 'Play List:');
        function rowsAvail() { return trk.map(function (t, i) { return { label: MM.two(i + 1) + '  ' + nm(i) + '  ' + MM.clock(t.secs) }; }); }
        function rowsList() { return list.map(function (i) { return { label: MM.two(i + 1) + '  ' + nm(i) }; }); }
        var lAvail = u.listBox(rowsAvail(), { onPick: function (i) { avail = i; field.value = names[i] || ''; } });
        var lList = u.listBox(rowsList(), { onPick: function (i) { inList = i; } });
        lAvail.classList.add('cd-list'); lList.classList.add('cd-list');
        left.appendChild(lAvail); right.appendChild(lList);
        var nameRow = el('div', 'sh-row', box);
        nameRow.appendChild(u.text('Track name:'));
        var field = u.field('');
        nameRow.appendChild(field);
        function redraw() { lAvail.redraw(rowsAvail(), true); lList.redraw(rowsList(), true); }
        nameRow.appendChild(u.button('Set Name', function () {
          if (avail < 0) return;
          names[avail] = field.value; redraw();
        }));
        var b1 = u.btnRow(
          u.button('Add to Playlist', function () { if (avail >= 0) { list.push(avail); redraw(); } }),
          u.button('Remove', function () { if (inList >= 0) { list.splice(inList, 1); inList = -1; redraw(); } }),
          u.button('Clear All', function () { list = []; inList = -1; redraw(); }),
          u.button('Reset', function () { list = trk.map(function (t, i) { return i; }); redraw(); }));
        box.appendChild(b1);
        var ok = u.button('OK', function () {
          d.artist = artist.value; d.title = title.value; d.names = names;
          var plain = list.length === trk.length && list.every(function (v, i) { return v === i; });
          d.list = plain ? null : list;
          save(settings);
          WM.close(w);
          if (state === 'stopped') remakeOrder(false);
          paint();
        });
        w.defButton = ok;
        box.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }

    /* ----- Preferences ----- */
    function prefsDialog() {
      var u = ui();
      u.box('cd-prefs', 'Preferences', I + 'cdplayer16.png', 330, 250, function (box, w) {
        var pick = { time: settings.time, preview: settings.preview };
        var g = el('fieldset', 'sh-group', box);
        el('legend', null, g, 'Time display options');
        [['Track time elapsed', 'trackElapsed'], ['Track time remaining', 'trackRemaining'],
         ['CD time elapsed', 'discElapsed'], ['CD time remaining', 'discRemaining']].forEach(function (p) {
          var l = el('label', 'sh-row', g), r = el('input', null, l);
          r.type = 'radio'; r.name = 'cdtime'; r.checked = pick.time === p[1];
          r.onchange = function () { if (r.checked) pick.time = p[1]; };
          l.appendChild(document.createTextNode(p[0]));
        });
        var g2 = el('fieldset', 'sh-group', box);
        el('legend', null, g2, 'Preview time');
        var shown = el('div', 'sh-text', g2, pick.preview + ' seconds');
        var sl = u.slider('h', 200, (pick.preview - 5) / 25, function (v) {
          pick.preview = 5 + Math.round(v * 25);
          shown.textContent = pick.preview + ' seconds';
        });
        g2.appendChild(sl);
        var ok = u.button('OK', function () {
          settings.time = pick.time; settings.preview = pick.preview; save(settings);
          WM.close(w); paint();
        });
        w.defButton = ok;
        box.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }

    function dispose() { if (timer) clearInterval(timer); timer = null; }

    sync();
    paint();
    return {
      win: win, settings: settings, tracks: function () { return trk; },
      play: play, playPath: playPath, pause: pause, stop: stop, next: next, prev: prev, skip: skip, eject: eject,
      setTime: setTime, setMode: setMode, setTiny: setTiny, playlistDialog: playlistDialog, prefsDialog: prefsDialog,
      dispose: dispose, tick: tick,
      /* what the checks read */
      info: function () {
        return { state: state, track: order.length ? order[at] : -1, order: order.slice(), l1: l1.textContent,
                 l2: l2.textContent, l3: l3.textContent, status: cellA.textContent, muted: muted,
                 volume: audio ? audio.volume : -1, at: elapsed() };
      },
      /* a track comes to its end, which a check cannot wait for */
      finish: function () { if (audio) advance(); }
    };
  }

  function injectCss() {
    if (document.getElementById('cd-css')) return;
    var s = document.createElement('style');
    s.id = 'cd-css';
    s.textContent =
      '.cd-root{position:absolute;inset:0;background:#D4D0C8}' +
      '.cd-disp{position:absolute;left:6px;top:6px;right:6px;height:56px;background:#fff;padding:2px 4px;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.cd-disp div{height:16px;line-height:16px;overflow:hidden;white-space:nowrap}' +
      '.cd-l1{cursor:default}' +
      '.cd-bar{position:absolute;left:6px;top:68px;display:flex;gap:2px;align-items:center}' +
      '.cd-gap{flex:0 0 6px}' +
      '.cd-vol{position:absolute;left:6px;top:98px;right:6px;display:flex;gap:6px;align-items:center}' +
      '.cd-vlab{flex:0 0 auto}' +
      '.cd-slide{flex:0 0 auto}' +
      '.cd-status{position:absolute;left:0;right:0;bottom:0;background:#D4D0C8}' +
      '.cd-cell{flex:0 0 112px}' +
      '.cd-tiny .cd-disp,.cd-tiny .cd-vol{display:none}' +
      '.cd-tiny .cd-bar{top:6px}' +
      '.cd-cols{display:flex;gap:8px}' +
      '.cd-col{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:2px}' +
      '.cd-list{height:130px}';
    document.head.appendChild(s);
  }

  APPS.registry.cdplayer = {
    label: 'CD Player', icon: I + 'cdplayer32.png', icon16: I + 'cdplayer16.png',
    exe: 'cdplayer.exe', size: 104, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Entertainment',
    comment: 'Plays audio CDs',
    run: function (node, path, opts) {
      var w = open(opts);
      if (path && w.cd) w.cd.playPath(path);
      return w;
    }
  };

  return { open: open };
})();
