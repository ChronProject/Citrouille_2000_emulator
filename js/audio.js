/* Citrouille Tarte 2000 - sound
   The scheme's sounds, one per event, plus the volume the tray control sets.
   Level and mute are remembered between sessions, the same as the display setting.

   One thing worth knowing: a browser will not let a page make a noise until the person
   has interacted with it, so the startup sound can be refused on a cold load. When that
   happens it is armed to play on the first click instead, but only for a few seconds, so
   a machine left sitting does not suddenly chime minutes later. */

var SND = (function () {

  /* The scheme sounds are the files in the machine's own C:\Citrouille\Media, the way
     Windows plays its sounds out of C:\Windows\Media. Replace one in drive\ to change it. */
  var DIR = 'drive/C/Citrouille/Media/';
  /* Each event and the file the scheme gives it. Apart from the machine's own start and
     exit sounds, these are Windows 2000's default assignments: chord for the message
     boxes with a symbol (information, warning and error), ding for the default beep, the
     click for Explorer starting to show a folder, and notify for new mail. A message box
     asking a question has no sound in the scheme, so it has no entry. */
  var NAMES = {
    startup: 'citrouille start.wav', shutdown: 'citrouille shutdown.wav', recycle: 'recycle.wav',
    asterisk: 'chord.wav', exclamation: 'chord.wav', critical: 'chord.wav',
    beep: 'ding.wav', navigate: 'start.wav', mail: 'notify.wav'
  };
  var FILES = {};
  Object.keys(NAMES).forEach(function (k) { FILES[k] = encodeURI(DIR + NAMES[k]); });

  /* An event plays whatever file is at its name in C:\Citrouille\Media now: nothing once
     the file has been deleted or renamed, and another sound if another was put there. */
  function sourceOf(name) {
    if (!FILES[name]) return null;
    if (!window.FS) return FILES[name];
    var n = FS.resolve('C:\\Citrouille\\Media\\' + NAMES[name]);
    return n && n.src && !n.empty ? n.src : null;
  }

  /* How long a refused startup sound stays armed. It has to outlast someone watching
     the boot bar before touching anything, so it is generous; past that the machine has
     been sitting long enough that a sudden chime would just be odd. */
  var GRACE = 60000;
  var cache = {};
  var level = 0.7;
  var muted = false;
  var armed = null;
  var live = [];                  /* elements handed to the player, kept at the set level */

  function readPref(k, d) {
    try { var v = localStorage.getItem('c2k.' + k); return v === null ? d : v; }
    catch (e) { return d; }
  }
  function writePref(k, v) {
    try { localStorage.setItem('c2k.' + k, v); } catch (e) { }
  }

  level = Math.max(0, Math.min(1, parseFloat(readPref('volume', '0.7')) || 0));
  muted = readPref('muted', '0') === '1';

  function element(src) {
    if (!cache[src]) {
      var a = new Audio(src);
      a.preload = 'auto';
      cache[src] = a;
    }
    return cache[src];
  }

  function apply(a) {
    a.volume = muted ? 0 : level;
    a.muted = muted;
  }

  /* Plays a sound and reports whether it actually started. Never throws: a refused or
     missing sound must not take the shell down with it. */
  function play(name) {
    var src = sourceOf(name);
    if (!src) return Promise.resolve(false);
    var a = element(src);
    apply(a);
    if (muted || level === 0) return Promise.resolve(false);
    try { a.currentTime = 0; } catch (e) { }
    var p = a.play();
    if (!p || !p.then) return Promise.resolve(true);
    return p.then(function () { return true; }, function () { return false; });
  }

  /* For the startup sound, which may be refused on a cold load. */
  function playOrArm(name) {
    return play(name).then(function (started) {
      if (started) return true;
      var until = Date.now() + GRACE;
      armed = function () {
        armed = null;
        if (Date.now() > until) return;
        play(name);
      };
      return false;
    });
  }

  function gesture() {
    if (armed) armed();
  }

  /* An element of its own for the player, so scrubbing a file does not disturb the
     shell's own sounds. Returns null for a name it does not have. */
  function open(name) {
    return openSrc(sourceOf(name));
  }

  /* the same, for any sound file on the disk, by its address */
  function openSrc(src) {
    if (!src) return null;
    var a = new Audio(src);
    a.preload = 'auto';
    apply(a);
    live.push(a);
    return a;
  }

  /* the shell keeps every element it owns at the current level */
  function known(name) { return !!FILES[name]; }

  function volume() { return level; }

  function setVolume(v) {
    level = Math.max(0, Math.min(1, v));
    writePref('volume', String(level));
    refresh();
  }

  /* the shell's own sounds and anything the player is holding */
  function refresh() {
    Object.keys(cache).forEach(function (k) { apply(cache[k]); });
    live.forEach(apply);
  }

  /* A player says when it is done with an element. An Audio built in script is never in
     the document, so there is no way to notice on its own that it has gone. */
  function release(a) {
    var i = live.indexOf(a);
    if (i >= 0) live.splice(i, 1);
  }

  function isMuted() { return muted; }
  function setMuted(m) {
    muted = !!m;
    writePref('muted', muted ? '1' : '0');
    refresh();
  }

  /* the tray shows a crossed out speaker when nothing will be heard */
  function silent() { return muted || level === 0; }

  return {
    play: play, playOrArm: playOrArm, gesture: gesture,
    open: open, openSrc: openSrc, known: known, release: release,
    volume: volume, setVolume: setVolume,
    isMuted: isMuted, setMuted: setMuted, silent: silent
  };
})();
