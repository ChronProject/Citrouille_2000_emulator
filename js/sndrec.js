/* Citrouille Tarte 2000 - Sound Recorder

   Modelled on the Sound Recorder of Windows 2000 (sndrec32.exe). The window has the menus
   File, Edit, Effects and Help; the position and the length of the sound on either side of
   the wave display, the slider under it, and the buttons Rewind, Fast Forward, Play, Stop and
   Record. A sound is kept as samples, one array for each channel, so that Edit and Effects
   can work on it; File Save writes it back out as a plain PCM .wav file on the machine's
   disk (the file's src is the data of the wave), and File Open reads the file again.

   A sound that is not plain PCM, an .mp3 or a compressed wave, or one the browser will not
   let a page read (a page opened from a file cannot read the files of drive\), is played
   but not edited, as the real one cannot edit a compressed sound: the Edit and Effects
   items are greyed and the wave display shows no line.

   Recording asks the browser for the microphone (getUserMedia) and takes it through the
   Web Audio API, a recording at the format of the sound, at most 60 seconds at a time as the
   real one does. A machine without a microphone, or a person who refuses it, gets what
   Windows says without a recording device. */

var SndRec = (function () {

  var I = 'assets/icons/';
  var MAXREC = 60;                                   /* seconds one recording can take */
  var DEF = { rate: 11025, bits: 8, ch: 1 };          /* what New starts with */
  var SOUND_EXTS = ['wav', 'mp3'];
  var count = 0;
  var clip = null;                                   /* Copy's sound, shared by every window */

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function ui() { return SHELL._ui; }
  function extOf(name) { var d = name.lastIndexOf('.'); return d > 0 ? name.slice(d + 1).toLowerCase() : ''; }
  function secs(v) { return (isFinite(v) ? v : 0).toFixed(2) + ' sec.'; }
  function group3(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function khz(rate) { return (rate / 1000).toFixed(3) + ' kHz'; }
  function kinds(ch) { return ch === 1 ? 'Mono' : 'Stereo'; }
  function formatText(f) { return 'PCM ' + khz(f.rate) + ', ' + f.bits + ' Bit, ' + kinds(f.ch); }

  /* ---------- samples ---------- */

  function blank(ch, n) { var o = []; for (var c = 0; c < ch; c++) o.push(new Float32Array(n || 0)); return o; }
  function frames(chs) { return chs.length ? chs[0].length : 0; }
  function copyOf(chs) { return chs.map(function (a) { return new Float32Array(a); }); }

  /* a sound at another rate and number of channels, by averaging down and interpolating up */
  function convert(chs, rate, toRate, toCh) {
    var n = frames(chs), out = blank(toCh, Math.round(n * toRate / rate)), m = frames(out), c, i;
    var step = rate / toRate;
    for (c = 0; c < toCh; c++) {
      var src;
      if (chs.length === toCh) src = chs[c];
      else if (toCh === 1) {
        src = new Float32Array(n);
        for (i = 0; i < n; i++) { var s = 0; chs.forEach(function (a) { s += a[i]; }); src[i] = s / chs.length; }
      } else src = chs[Math.min(c, chs.length - 1)];
      for (i = 0; i < m; i++) {
        if (step > 1) {
          var a0 = Math.floor(i * step), a1 = Math.min(n, Math.max(a0 + 1, Math.floor((i + 1) * step))), t = 0;
          for (var j = a0; j < a1; j++) t += src[j];
          out[c][i] = a1 > a0 ? t / (a1 - a0) : 0;
        } else {
          var p = i * step, k = Math.floor(p), f = p - k;
          out[c][i] = (src[k] || 0) * (1 - f) + (k + 1 < n ? src[k + 1] : src[k] || 0) * f;
        }
      }
    }
    return out;
  }
  function insert(chs, at, add) {
    return chs.map(function (a, c) {
      var o = new Float32Array(a.length + add[c].length);
      o.set(a.subarray(0, at), 0); o.set(add[c], at); o.set(a.subarray(at), at + add[c].length);
      return o;
    });
  }
  function mix(chs, at, add) {
    var n = Math.max(frames(chs), at + frames(add));
    return chs.map(function (a, c) {
      var o = new Float32Array(n);
      o.set(a, 0);
      for (var i = 0; i < add[c].length; i++) o[at + i] = Math.max(-1, Math.min(1, o[at + i] + add[c][i]));
      return o;
    });
  }
  function overwrite(chs, at, add) {
    var n = Math.max(frames(chs), at + frames(add));
    return chs.map(function (a, c) {
      var o = new Float32Array(n);
      o.set(a, 0); o.set(add[c], at);
      return o;
    });
  }
  function part(chs, from, to) { return chs.map(function (a) { return new Float32Array(a.subarray(from, to)); }); }
  function gain(chs, g) {
    return chs.map(function (a) {
      var o = new Float32Array(a.length);
      for (var i = 0; i < a.length; i++) o[i] = Math.max(-1, Math.min(1, a[i] * g));
      return o;
    });
  }
  /* twice as fast: every other sample; half as fast: every sample twice */
  function faster(chs) {
    return chs.map(function (a) {
      var o = new Float32Array(Math.floor(a.length / 2));
      for (var i = 0; i < o.length; i++) o[i] = a[i * 2];
      return o;
    });
  }
  function slower(chs) {
    return chs.map(function (a) {
      var o = new Float32Array(a.length * 2);
      for (var i = 0; i < a.length; i++) { o[i * 2] = a[i]; o[i * 2 + 1] = a[i]; }
      return o;
    });
  }
  /* an echo a fifth of a second behind at half the strength; the sound keeps its length */
  function echo(chs, rate) {
    var d = Math.round(rate * 0.2);
    return chs.map(function (a) {
      var o = new Float32Array(a.length);
      for (var i = 0; i < a.length; i++) o[i] = Math.max(-1, Math.min(1, a[i] + (i >= d ? a[i - d] * 0.5 : 0)));
      return o;
    });
  }
  function reverse(chs) {
    return chs.map(function (a) {
      var o = new Float32Array(a.length);
      for (var i = 0; i < a.length; i++) o[i] = a[a.length - 1 - i];
      return o;
    });
  }

  /* ---------- the window ---------- */

  function open(node, path, opts) {
    count++;
    var id = 'sound:' + count, sr = null;
    var win = WM.open({
      id: id, app: 'sound', title: 'Untitled - Sound Recorder', icon: I + 'sndrec16.png',
      width: 304, height: 182, resizable: false,
      menu: [
        { label: '&File', items: function () { return sr ? fileMenu(sr) : []; } },
        { label: '&Edit', items: function () { return sr ? editMenu(sr) : []; } },
        { label: 'Effect&s', items: function () { return sr ? effectsMenu(sr) : []; } },
        { label: '&Help', items: [
          { label: '&Help Topics', key: 'F1', action: function () { APPS.helpTopics('sound'); } },
          '-',
          { label: '&About Sound Recorder', action: function () {
            APPS.dialog.quiet('About Sound Recorder', 'Citrouille Sound Recorder\nCitrouille Tarte 2000',
                              { icon: I + 'sndrec16.png', symbol: I + 'sndrec32.png' });
          } }
        ] }
      ],
      onClose: function (w) {
        if (!sr) return;
        if (sr.dirty && !w.forceClose) {
          sr.guard(function () { w.forceClose = true; WM.close(w); });
          return false;
        }
        sr.dispose();
      },
      build: function (body, w) {
        sr = build(body, w);
        w.sr = sr;
        sr.load(node || null, path || null, !(opts && opts.noPlay));
      }
    });
    win.accel = function (e) {
      if (!e.altKey && !e.ctrlKey && e.key === 'F1') { APPS.helpTopics('sound'); return true; }
      return false;
    };
    return win;
  }

  function fileMenu(sr) {
    return [
      { label: '&New', action: function () { sr.guard(function () { sr.load(null, null, false); }); } },
      { label: '&Open...', action: function () { sr.openDialog(); } },
      { label: '&Save', disabled: !sr.canSave(), action: function () { sr.save(); } },
      { label: 'Save &As...', action: function () { sr.saveAs(); } },
      { label: '&Revert...', ctx: 'sr', disabled: !sr.canRevert(), action: function () { sr.revert(); } },
      { label: '&Properties', action: function () { sr.properties(); } },
      '-',
      { label: 'E&xit', action: function () { WM.close(sr.win); } }
    ];
  }
  function editMenu(sr) {
    var ed = sr.editable(), at = sr.pos(), len = sr.length();
    return [
      { label: '&Copy', disabled: !ed, action: function () { sr.copy(); } },
      { label: '&Paste Insert', disabled: !ed || !clip, action: function () { sr.paste(false); } },
      { label: 'Paste Mi&x', disabled: !ed || !clip, action: function () { sr.paste(true); } },
      { label: '&Insert File...', disabled: !ed, action: function () { sr.fileInto(false); } },
      { label: '&Mix with File...', disabled: !ed, action: function () { sr.fileInto(true); } },
      '-',
      { label: 'Delete &Before Current Position', disabled: !ed || at <= 0, action: function () { sr.cut(true); } },
      { label: 'Delete &After Current Position', disabled: !ed || at >= len, action: function () { sr.cut(false); } },
      '-',
      { label: 'A&udio Properties', action: function () { APPS.run('cpl-sounds'); } }
    ];
  }
  function effectsMenu(sr) {
    var ed = sr.editable();
    function e(label, fn) { return { label: label, disabled: !ed, action: function () { sr.effect(fn); } }; }
    return [
      e('&Increase Volume (by 25%)', function (s) { return gain(s.chs, 1.25); }),
      e('&Decrease Volume', function (s) { return gain(s.chs, 0.75); }),
      '-',
      e('I&ncrease Speed (by 100%)', function (s) { return faster(s.chs); }),
      e('D&ecrease Speed', function (s) { return slower(s.chs); }),
      '-',
      e('&Add Echo', function (s) { return echo(s.chs, s.rate); }),
      e('&Reverse', function (s) { return reverse(s.chs); })
    ];
  }

  function build(body, win) {
    injectCss();
    var u = ui();
    /* the sound: samples when it can be edited, else only what the player can play */
    var S = { chs: blank(DEF.ch, 0), rate: DEF.rate, bits: DEF.bits, ch: DEF.ch, plain: true, secs: 0, src: null };
    var node = null, path = null, dirty = false, orig = null;
    var audio = null, stale = true, url = null, at = 0, playing = false, recording = null, dead = false;

    var root = el('div', 'sr-root', body);
    var top = el('div', 'sr-top', root);
    var posBox = el('div', 'sr-side', top), posLab = el('div', null, posBox, 'Position:'), posVal = el('div', null, posBox, secs(0));
    var scope = el('div', 'sr-scope', top), cv = el('canvas', 'sr-cv', scope);
    var lenBox = el('div', 'sr-side sr-r', top), lenLab = el('div', null, lenBox, 'Length:'), lenVal = el('div', null, lenBox, secs(0));
    var slide = u.slider('h', 280, 0, function (v) { seek(v * length()); });
    slide.classList.add('sr-slide');
    root.appendChild(slide);
    var btns = el('div', 'sr-btns', root);
    function mk(g, tip, fn) { var b = MM.button(g, tip, fn, 52, 26); btns.appendChild(b); return b; }
    var bRew = mk('rewind', 'Rewind', function () { seek(0); });
    var bFwd = mk('forward', 'Fast Forward', function () { seek(length()); });
    var bPlay = mk('play', 'Play', function () { play(); });
    var bStop = mk('stop', 'Stop', function () { stop(); });
    var bRec = mk('record', 'Record', function () { record(); });

    function length() { return S.plain ? frames(S.chs) / S.rate : (S.secs || 0); }

    /* ----- the audio element, rebuilt when the samples have changed ----- */
    function release() {
      if (audio) { audio.pause(); SND.release(audio); audio = null; }
      if (url && url.indexOf('blob:') === 0) { try { URL.revokeObjectURL(url); } catch (e) { } }
      url = null;
    }
    function ready() {
      if (audio && !stale) return true;
      var was = at;
      release();
      stale = false;
      if (S.plain) {
        if (!frames(S.chs)) return false;
        url = MM.blobURL(MM.encode(S.chs, S.rate, S.bits));
      } else if (S.src) url = S.src;
      else return false;
      audio = S.keyed ? SND.open(S.keyed) : SND.openSrc(url);
      if (!audio) return false;
      audio.addEventListener('loadedmetadata', function () {
        if (!S.plain && isFinite(audio.duration)) { S.secs = audio.duration; paint(); }
        if (was) { try { audio.currentTime = was; } catch (e) { } }
      });
      audio.addEventListener('timeupdate', function () { if (playing) { at = audio.currentTime; paint(); } });
      audio.addEventListener('ended', function () { playing = false; at = length(); paint(); });
      return true;
    }
    function play() {
      if (recording) return;
      if (!ready()) return;
      if (at >= length() - 0.001) at = 0;
      try { audio.currentTime = at; } catch (e) { }
      playing = true;
      var p = audio.play();
      if (p && p.catch) p.catch(function () { playing = false; paint(); });
      paint();
    }
    function stop() {
      if (recording) { finishRecord(); return; }
      if (audio) audio.pause();
      playing = false;
      paint();
    }
    function seek(t) {
      at = Math.max(0, Math.min(length(), t));
      if (audio) { try { audio.currentTime = at; } catch (e) { } }
      paint();
    }

    /* ----- the display ----- */
    function drawWave() {
      var w = cv.offsetWidth, h = cv.offsetHeight;
      if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      var g = cv.getContext('2d');
      g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
      if (!S.plain && !recording) return;
      var mid = Math.floor(h / 2);
      g.fillStyle = '#00ff00';
      var data = recording ? recording.view() : S.chs[0], n = data.length;
      if (!n) { g.fillRect(0, mid, w, 1); return; }
      for (var x = 0; x < w; x++) {
        var a = Math.floor(x * n / w), b = Math.max(a + 1, Math.floor((x + 1) * n / w)), lo = 0, hi = 0;
        for (var i = a; i < b && i < n; i += Math.max(1, Math.floor((b - a) / 16))) {
          if (data[i] < lo) lo = data[i];
          if (data[i] > hi) hi = data[i];
        }
        var y0 = mid - Math.round(hi * (h / 2 - 1)), y1 = mid - Math.round(lo * (h / 2 - 1));
        g.fillRect(x, y0, 1, Math.max(1, y1 - y0 + 1));
      }
    }
    function paint() {
      var len = recording ? Math.max(length(), recording.from + recording.secs()) : length();
      var pos = recording ? recording.from + recording.secs() : at;
      posVal.textContent = secs(pos);
      lenVal.textContent = secs(len);
      slide.set(len ? Math.min(1, pos / len) : 0);
      var live = !!recording;
      bRew.disabled = bFwd.disabled = live || !len;
      bPlay.disabled = live || !len || playing;
      bStop.disabled = !live && !playing;
      bRec.disabled = live || !S.plain;
      root.classList.toggle('sr-recording', live);
      drawWave();
      win.el && win.el.setAttribute('data-sound', playing ? 'playing' : live ? 'recording' : 'idle');
    }

    /* ----- loading and saving ----- */
    function titleName() { return node ? node.name : 'Untitled'; }
    function retitle() { WM.setTitle(win, titleName() + ' - Sound Recorder'); }
    function reset(chs, rate, bits) {
      release();
      S = { chs: chs, rate: rate, bits: bits, ch: chs.length, plain: true, secs: 0, src: null };
      stale = true; at = 0; playing = false;
    }
    function keepOriginal() { orig = S.plain ? { chs: copyOf(S.chs), rate: S.rate, bits: S.bits } : null; dirty = false; }

    /* Puts a sound in the window, or empties it, which is File New. play says to start it. */
    function load(n, p, start) {
      node = n; path = p;
      if (!n || n.empty || (!n.src && !n.sound)) {
        reset(blank(DEF.ch, 0), DEF.rate, DEF.bits);
        keepOriginal(); retitle(); paint();
        return;
      }
      retitle();
      var src = n.src;
      function unreadable() {
        if (dead) return;
        release();
        S = { chs: blank(1, 0), rate: DEF.rate, bits: DEF.bits, ch: 1, plain: false,
              secs: MM.lengthOf(n), src: src || null, keyed: n.sound || null };
        stale = true; at = 0; orig = null; dirty = false;
        paint();
        if (start) play();
      }
      if (!src) { unreadable(); return; }
      MM.load(src, function (buf) {
        if (dead) return;
        var d = buf && MM.decode(buf);
        if (!d) { unreadable(); return; }
        reset(d.chs, d.rate, d.bits);
        keepOriginal(); paint();
        if (start) play();
      });
    }
    function wave() {
      var bytes = frames(S.chs) * S.ch * (S.bits / 8);
      return { tag: 1, channels: S.ch, rate: S.rate, bits: S.bits, bytes: bytes };
    }
    function write(target, full) {
      var bytes = MM.encode(S.chs, S.rate, S.bits);
      target.src = MM.dataURL(bytes);
      target.wave = wave();
      target.size = Math.max(1, Math.ceil(bytes.length / 1024));
      delete target.empty; delete target.sound;
      node = target; path = full;
      keepOriginal(); retitle();
      if (window.EXPLORERS) EXPLORERS.refreshAll();
      FS.keep();
      paint();
    }
    function canSave() { return S.plain && (dirty || !node || !!node.empty); }
    function save() {
      if (!S.plain) return;
      var t = path ? FS.saveTarget(path) : null;
      if (!t) { saveAs(); return; }
      write(t, path);
    }
    function saveAs(after) {
      if (!S.plain) {
        APPS.dialog.error('Save As', 'Sound Recorder cannot save a sound it cannot edit.');
        return;
      }
      APPS.fileDialog({
        mode: 'save', path: path ? FS.parentPath(path) : null,
        name: node ? node.name : 'Untitled.wav', exts: ['wav'], kind: 'Sounds', defExt: 'wav',
        onPick: function (existing, full) {
          var name = full.split('\\').pop(), dir = FS.parentPath(full), target = existing;
          if (!target) {
            target = FS.file(name, FS.extOf(name) || 'wav', 1);
            if (!FS.add(dir, target)) { APPS.dialog.error('Save As', 'Cannot write to ' + dir + '.'); return; }
          } else if (!FS.saveTarget(full)) return;
          write(target, dir + '\\' + target.name);
          if (after) after();
        }
      });
    }
    function openDialog() {
      guard(function () {
        APPS.fileDialog({
          mode: 'open', path: path ? FS.parentPath(path) : null, exts: SOUND_EXTS, kind: 'Sounds',
          onPick: function (picked, full) {
            if (SOUND_EXTS.indexOf(extOf(picked.name)) < 0) {
              APPS.dialog.error('Sound Recorder', 'Cannot open ' + picked.name + '.' + '\n' + 'It is not a sound file.');
              return;
            }
            load(picked, full, false);
          }
        });
      });
    }
    /* what to do with unsaved changes before something throws them away */
    function guard(go) {
      if (!dirty) { go(); return; }
      stop();
      APPS.dialog.warning('Sound Recorder', 'Save changes to ' + titleName() + '?',
        { buttons: ['Yes', 'No', 'Cancel'], onPick: function (a) {
          if (a === 'Cancel') return;
          if (a === 'No') { dirty = false; go(); return; }
          if (path && FS.saveTarget(path)) { save(); go(); } else saveAs(go);
        } });
    }
    function revert() {
      if (!canRevert()) return;
      APPS.dialog.warning('Revert', 'Revert to the saved version of ' + titleName() + '?',
        { buttons: ['Yes', 'No'], onPick: function (a) {
          if (a !== 'Yes' || !orig) return;
          reset(copyOf(orig.chs), orig.rate, orig.bits);
          keepOriginal(); paint();
        } });
    }
    function canRevert() { return dirty && !!orig; }

    /* ----- Edit and Effects ----- */
    function changed(chs) {
      release();
      S.chs = chs; stale = true; dirty = true;
      at = Math.min(at, length());
      paint();
    }
    function effect(fn) { if (S.plain && !recording) { stop(); changed(fn(S)); } }
    function copy() { if (S.plain) clip = { chs: copyOf(S.chs), rate: S.rate }; }
    function adapt(chs, rate) {
      return rate === S.rate && chs.length === S.ch ? chs : convert(chs, rate, S.rate, S.ch);
    }
    function paste(mixing) {
      if (!clip || !S.plain) return;
      stop();
      var add = adapt(clip.chs, clip.rate), from = Math.round(at * S.rate);
      changed(mixing ? mix(S.chs, from, add) : insert(S.chs, from, add));
    }
    function fileInto(mixing) {
      if (!S.plain) return;
      stop();
      APPS.fileDialog({
        mode: 'open', path: path ? FS.parentPath(path) : null, exts: ['wav'], kind: 'Sounds',
        onPick: function (picked) {
          if (!picked.src) { APPS.dialog.error('Sound Recorder', 'Cannot open ' + picked.name + '.' + '\n' + 'It is not a sound file.'); return; }
          MM.load(picked.src, function (buf) {
            var d = buf && MM.decode(buf);
            if (!d) { APPS.dialog.error('Sound Recorder', 'Cannot open ' + picked.name + '.' + '\n' + 'It is not a sound file.'); return; }
            var add = adapt(d.chs, d.rate), from = Math.round(at * S.rate);
            changed(mixing ? mix(S.chs, from, add) : insert(S.chs, from, add));
          });
        }
      });
    }
    function cut(before) {
      if (!S.plain) return;
      stop();
      var from = Math.round(at * S.rate), n = frames(S.chs);
      APPS.dialog.warning('Sound Recorder',
        before ? 'Delete all the sound before the current position?' : 'Delete all the sound after the current position?',
        { buttons: ['Yes', 'No'], onPick: function (a) {
          if (a !== 'Yes') return;
          if (before) { changed(part(S.chs, from, n)); at = 0; } else changed(part(S.chs, 0, from));
          paint();
        } });
    }

    /* ----- recording ----- */
    function noDevice() {
      APPS.dialog.error('Sound Recorder', 'There is no sound recording device.' + '\n' +
                        'To record sounds, your computer must be equipped with a microphone.');
    }
    function record() {
      if (recording || !S.plain) return;
      stop();
      var md = navigator.mediaDevices, AC = window.AudioContext || window.webkitAudioContext;
      if (!md || !md.getUserMedia || !AC) { noDevice(); return; }
      recording = { pending: true, from: at, secs: function () { return 0; }, view: function () { return new Float32Array(0); } };
      paint();
      md.getUserMedia({ audio: true }).then(function (stream) {
        if (dead || !recording) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
        var ctx = new AC(), srcNode = ctx.createMediaStreamSource(stream);
        if (ctx.resume) ctx.resume();
        var proc = ctx.createScriptProcessor(4096, 1, 1);
        var out = [], acc = 0, nAcc = 0, phase = 0, ratio = S.rate / ctx.sampleRate;
        var r = recording;
        r.pending = false;
        r.secs = function () { return out.length / S.rate; };
        r.view = function () { return new Float32Array(out); };
        r.stop = function () {
          try { proc.disconnect(); srcNode.disconnect(); } catch (e) { }
          stream.getTracks().forEach(function (t) { t.stop(); });
          try { ctx.close(); } catch (e) { }
          return out;
        };
        /* takes the microphone's samples at the machine's rate down to the sound's, a box
           average for each sample out */
        r.feed = function (d) {
          var max = Math.round(MAXREC * S.rate);
          for (var i = 0; i < d.length && out.length < max; i++) {
            acc += d[i]; nAcc++; phase += ratio;
            if (phase >= 1) { phase -= 1; out.push(acc / nAcc); acc = 0; nAcc = 0; }
          }
          if (out.length >= max) { finishRecord(); }
        };
        proc.onaudioprocess = function (e) { r.feed(e.inputBuffer.getChannelData(0)); };
        srcNode.connect(proc);
        proc.connect(ctx.destination);
        r.timer = setInterval(paint, 100);
        paint();
      }, function () {
        recording = null;
        paint();
        noDevice();
      });
    }
    function finishRecord() {
      var r = recording;
      if (!r) return;
      recording = null;
      if (r.pending) { paint(); return; }
      clearInterval(r.timer);
      var data = r.stop();
      if (data.length) {
        var f = new Float32Array(data), add = [];
        for (var c = 0; c < S.ch; c++) add.push(f);
        var from = Math.round(r.from * S.rate);
        changed(overwrite(S.chs, from, add));
        at = (from + data.length) / S.rate;
      }
      paint();
    }

    /* ----- File Properties and Audio Properties ----- */
    function properties() {
      var d = S.plain ? wave() : (node && node.wave) || null;
      var bytes = d ? d.bytes : (node && !node.empty ? (node.size || 0) * 1024 : 0);
      u.box('sndprops', titleName() + ' Properties', I + 'sndrec16.png', 340, 250, function (box, w) {
        var g = el('fieldset', 'sh-group', box);
        el('legend', null, g, 'Details');
        [['Copyright:', 'No copyright information'], ['Length:', secs(length())],
         ['Data size:', group3(bytes) + ' bytes'],
         ['Audio format:', S.plain ? formatText(S) : (d ? 'Compressed ' + khz(d.rate) : 'Unknown')]].forEach(function (p) {
          var r = el('div', 'sh-row', g);
          el('div', 'sh-text sr-key', r, p[0]); el('div', 'sh-text', r, p[1]);
        });
        var g2 = el('fieldset', 'sh-group', box);
        el('legend', null, g2, 'Format Conversion');
        var r2 = el('div', 'sh-row', g2);
        r2.appendChild(u.text('Choose from:'));
        r2.appendChild(u.combo([{ label: 'All formats', value: 'all' }], 'all'));
        var conv = u.button('Convert Now...', function () { WM.close(w); convertDialog(); });
        conv.disabled = !S.plain;
        r2.appendChild(conv);
        var ok = u.button('OK', function () { WM.close(w); });
        w.defButton = ok;
        box.appendChild(u.btnRow(ok));
      });
    }
    /* the sound at another rate, number of bits and channels */
    function convertTo(rate, bits, ch) {
      if (!S.plain) return;
      stop();
      var chs = convert(S.chs, S.rate, rate, ch);
      release();
      S.chs = chs; S.rate = rate; S.bits = bits; S.ch = ch;
      stale = true; dirty = true; at = Math.min(at, length());
      paint();
    }
    var QUALITY = [['CD Quality', 44100, 16, 2], ['Radio Quality', 22050, 8, 1], ['Telephone Quality', 11025, 8, 1]];
    function convertDialog() {
      var attrs = [], pick = { rate: S.rate, bits: S.bits, ch: S.ch };
      [8000, 11025, 22050, 44100].forEach(function (rate) {
        [8, 16].forEach(function (bits) {
          [1, 2].forEach(function (ch) {
            attrs.push({ label: khz(rate) + ', ' + bits + ' Bit, ' + kinds(ch) + '   ' + Math.round(rate * bits * ch / 1000) + ' kb/sec',
                         value: rate + ',' + bits + ',' + ch });
          });
        });
      });
      u.box('sndsel', 'Sound Selection', I + 'sndrec16.png', 340, 210, function (box, w) {
        var named = null, a = null;
        var r1 = el('div', 'sh-row', box); r1.appendChild(u.text('Name:'));
        var opts = [{ label: '[untitled]', value: 'x' }].concat(QUALITY.map(function (q, i) { return { label: q[0], value: String(i) }; }));
        named = u.combo(opts, 'x', function (v) {
          if (v === 'x') return;
          var q = QUALITY[+v];
          pick.rate = q[1]; pick.bits = q[2]; pick.ch = q[3];
          a.set(q[1] + ',' + q[2] + ',' + q[3]);
        });
        r1.appendChild(named);
        var r2 = el('div', 'sh-row', box); r2.appendChild(u.text('Format:'));
        r2.appendChild(u.combo([{ label: 'PCM', value: 'pcm' }], 'pcm'));
        var r3 = el('div', 'sh-row', box); r3.appendChild(u.text('Attributes:'));
        a = u.combo(attrs, S.rate + ',' + S.bits + ',' + S.ch, function (v) {
          var p = v.split(','); pick.rate = +p[0]; pick.bits = +p[1]; pick.ch = +p[2];
        });
        r3.appendChild(a);
        var ok = u.button('OK', function () { WM.close(w); convertTo(pick.rate, pick.bits, pick.ch); });
        w.defButton = ok;
        box.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }

    function dispose() {
      dead = true;
      if (recording) { var r = recording; recording = null; if (r.timer) clearInterval(r.timer); if (r.stop) r.stop(); }
      release();
    }

    return {
      win: win, load: load, guard: guard, openDialog: openDialog, save: save, saveAs: saveAs, revert: revert,
      canSave: canSave, canRevert: canRevert, properties: properties, copy: copy, paste: paste, fileInto: fileInto,
      cut: cut, effect: effect, convertTo: convertTo, dispose: dispose, play: play, stop: stop, record: record, seek: seek,
      editable: function () { return S.plain && !recording; },
      pos: function () { return at; }, length: length,
      get chs() { return S.chs; }, get rate() { return S.rate; }, get bits() { return S.bits; },
      feed: function (d, rate) { if (recording && recording.feed) { recording.rate = rate; recording.feed(d); } },
      get dirty() { return dirty; }, get node() { return node; }, get path() { return path; },
      setSamples: function (chs, rate, bits) { reset(chs, rate, bits); dirty = true; paint(); },
      info: function () { return { pos: at, length: length(), playing: playing, recording: !!recording, plain: S.plain,
                                   rate: S.rate, bits: S.bits, ch: S.ch, dirty: dirty,
                                   posText: posVal.textContent, lenText: lenVal.textContent }; }
    };
  }

  function injectCss() {
    if (document.getElementById('sr-css')) return;
    var s = document.createElement('style');
    s.id = 'sr-css';
    s.textContent =
      '.sr-root{position:absolute;inset:0;background:#D4D0C8}' +
      '.sr-top{position:absolute;left:8px;top:8px;right:8px;height:60px;display:flex;gap:6px}' +
      '.sr-side{flex:0 0 70px;line-height:14px}' +
      '.sr-side div{height:14px;line-height:14px;white-space:nowrap}' +
      '.sr-r{text-align:right}' +
      '.sr-scope{flex:1 1 auto;min-width:0;background:#000;position:relative;' +
        'box-shadow:inset 1px 1px 0 #808080,inset 2px 2px 0 #404040,inset -1px -1px 0 #fff,inset -2px -2px 0 #D4D0C8}' +
      '.sr-cv{position:absolute;left:2px;top:2px;right:2px;bottom:2px;width:calc(100% - 4px);height:calc(100% - 4px)}' +
      '.sr-slide{position:absolute;left:8px;top:76px;width:288px}' +
      '.sr-btns{position:absolute;left:8px;right:8px;top:106px;display:flex;gap:4px;justify-content:space-between}' +
      '.sr-key{flex:0 0 90px}';
    document.head.appendChild(s);
  }

  return { open: open };
})();
