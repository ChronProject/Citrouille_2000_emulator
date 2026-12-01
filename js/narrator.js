/* Citrouille Tarte 2000 - Narrator (narrator.exe)

   Modelled on Windows 2000's Narrator, a text-to-speech utility for users who are blind or
   have low vision. Its dialog has four boxes (Announce events on screen, Read typed
   characters, Move mouse pointer to the active item, Start Narrator minimised) and the
   buttons Voice..., Help and Exit; Voice Settings has dials for speed, volume and pitch.
   When it starts it shows what it is, with "Do not show this message again".

   The speech is the browser's own (speechSynthesis). Narrator reads the title of the
   window that comes forward and, in a dialog, its message and buttons; a menu as it opens
   and each item as it is lit; the control that takes the keyboard (a button, a check box
   or option button with its state, an edit box); and the characters that are typed. CTRL
   alone silences the voice. CTRL+SHIFT+SPACEBAR reads the whole window, CTRL+SHIFT+ENTER
   the item the keyboard is on, CTRL+SHIFT+INSERT that item in more detail. The voice
   is one of the browser's whose language is the language of menus and dialogs, when there
   is one. Where the browser has no speech or no voice, Narrator cannot open and says so as
   Windows does on a computer without the text-to-speech software.

   Everything it says goes through one engine object, which the checks replace; the default
   one is speechSynthesis. */

var NARRATOR = (function () {

  var I = 'assets/icons/';
  var KEY = 'c2k.narrator';

  function defaults() {
    return { announce: true, typed: true, move: false, minimized: false, speed: 5, volume: 5, pitch: 5 };
  }
  var st = defaults();
  function load() {
    st = defaults();
    try {
      var got = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (got) Object.keys(st).forEach(function (k) { if (got[k] !== undefined && got[k] !== null) st[k] = got[k]; });
    } catch (e) { }
    ['speed', 'volume', 'pitch'].forEach(function (k) { st[k] = Math.max(1, Math.min(9, st[k] | 0)) || 5; });
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } }
  load();

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }

  /* ---------- the voice ---------- */

  /* the language tag of each language of menus and dialogs, for choosing a voice */
  var TAGS = { kn: 'en-GB', 'kn-AT': 'en-US', kg: 'de', fl: 'nb', av: 'da', cu: 'it', vn: 'fr', 'vn-NC': 'fr-CA',
               ak: 'ja', kr: 'sv', gw: 'cy' };

  /* the browser's speech, as an engine: voices(), wait(fn) for when the voices arrive,
     speak(text, o) with o.rate, o.pitch, o.volume, o.voice and o.lang, and cancel() */
  var browser = {
    available: function () { return !!(window.speechSynthesis && window.SpeechSynthesisUtterance); },
    voices: function () { try { return window.speechSynthesis ? window.speechSynthesis.getVoices() || [] : []; } catch (e) { return []; } },
    wait: function (fn) {
      if (!window.speechSynthesis || !window.speechSynthesis.addEventListener) return;
      var done = function () { window.speechSynthesis.removeEventListener('voiceschanged', done); fn(); };
      window.speechSynthesis.addEventListener('voiceschanged', done);
    },
    speak: function (text, o) {
      var u = new window.SpeechSynthesisUtterance(text);
      u.rate = o.rate; u.pitch = o.pitch; u.volume = o.volume;
      if (o.voice) u.voice = o.voice;
      if (o.lang) u.lang = o.lang;
      window.speechSynthesis.speak(u);
    },
    cancel: function () { if (window.speechSynthesis) window.speechSynthesis.cancel(); }
  };
  var engine = browser;
  var said = [];                      /* what has been said, newest last, for the checks */

  function tag() { return TAGS[LANG.id()] || 'en-GB'; }
  /* a voice of the language of menus and dialogs, if the engine has one */
  function voice() {
    var want = tag().toLowerCase(), base = want.split('-')[0], v = engine.voices(), found = null;
    v.forEach(function (x) {
      var l = String(x.lang || '').toLowerCase().replace('_', '-');
      if (!found && l === want) found = x;
    });
    v.forEach(function (x) {
      var l = String(x.lang || '').toLowerCase().replace('_', '-');
      if (!found && (l.split('-')[0] === base || (base === 'nb' && l.split('-')[0] === 'no'))) found = x;
    });
    return found;
  }
  /* The dials, 1 to 9, 5 in the middle: the speed doubles every four steps, the pitch
     changes by half as much, and the volume rises from a fifth to full. */
  function rate() { return Math.pow(2, (st.speed - 5) / 4); }
  function pitch() { return Math.pow(2, (st.pitch - 5) / 8); }
  function volume() { return 0.2 + 0.8 * (st.volume - 1) / 8; }

  function speak(text, keep) {
    text = clean(text);
    if (!on || !text) return;
    if (!keep) engine.cancel();
    said.push(text); if (said.length > 60) said.shift();
    var v = voice();
    engine.speak(text, { rate: rate(), pitch: pitch(), volume: volume(), voice: v, lang: v ? v.lang : tag() });
  }
  function clean(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').replace(/^ | $/g, ''); }
  /* a line of Narrator's own, in the language of menus and dialogs */
  function say(template, a) {
    var s = LANG.t ? LANG.t(template) : template;
    return String(s == null ? template : s).replace('{0}', clean(a));
  }

  /* ---------- what is on the screen, in words ---------- */

  function visible(e) { return e && e.getClientRects && e.getClientRects().length > 0; }
  function textOf(e) { return clean(e ? e.textContent : ''); }
  /* the words that go with a control: its own label, the label it sits in, or the text just
     before it in the same row */
  function labelOf(c) {
    if (c.getAttribute && c.getAttribute('aria-label')) return clean(c.getAttribute('aria-label'));
    var l = c.closest && c.closest('label');
    if (l) return textOf(l);
    var p = c.previousElementSibling;
    if (p && !/^(INPUT|TEXTAREA|BUTTON)$/.test(p.tagName) && textOf(p)) return textOf(p);
    var row = c.parentElement;
    if (row) { var t = row.querySelector('.sh-text, span'); if (t && t !== c && !t.contains(c) && textOf(t)) return textOf(t); }
    return '';
  }
  function windowOf(e) {
    var w = e && e.closest ? e.closest('.window') : null;
    if (!w) return null;
    for (var i = 0; i < WM.list.length; i++) if (WM.list[i].el === w) return WM.list[i];
    return null;
  }
  function describe(c, more) {
    if (!c || c.nodeType !== 1) return '';
    var tagN = c.tagName, w = windowOf(c), out = '';
    if (tagN === 'BUTTON') {
      if (c.closest('.menubar')) return say('{0}, menu', textOf(c));
      if (c.classList.contains('tbtn')) return c.getAttribute('data-tip') ? say('{0}, button', c.getAttribute('data-tip')) : '';
      return say('{0}, button', textOf(c) || c.getAttribute('data-tip') || (w ? w.title : ''));
    }
    if (tagN === 'INPUT' && c.type === 'checkbox') return say(c.checked ? '{0}, check box, checked' : '{0}, check box, not checked', labelOf(c));
    if (tagN === 'INPUT' && c.type === 'radio') return say(c.checked ? '{0}, option button, selected' : '{0}, option button, not selected', labelOf(c));
    if (tagN === 'INPUT' || tagN === 'TEXTAREA' || c.isContentEditable) {
      out = say('{0}, edit box', labelOf(c) || (w ? w.title : ''));
      if (more && c.value) out += '. ' + clean(c.value).slice(0, 400);
      return out;
    }
    if (c.classList.contains('mitem')) {
      var t = textOf(c.querySelector('span') || c);
      return c.classList.contains('dis') ? say('{0}, unavailable', t) : t;
    }
    if (c.classList.contains('sh-opt') || c.classList.contains('ex-item') || c.classList.contains('dicon')) return textOf(c);
    return textOf(c).slice(0, 200);
  }
  /* what a window says when it comes forward: its title, and in a dialog its message and
     buttons too */
  function announceWindow(w) {
    if (!w || w.minimized) return;
    var s = say('Active window, {0}', w.title);
    if (w.dialog) {
      var msg = [];
      Array.prototype.forEach.call(w.body.querySelectorAll('.dlg-msg, .sh-text'), function (t) { if (textOf(t)) msg.push(textOf(t)); });
      if (msg.length) s += '. ' + msg.join('. ');
      var btns = [];
      Array.prototype.forEach.call(w.body.querySelectorAll('button.w2k'), function (b) { if (visible(b)) btns.push(textOf(b)); });
      if (btns.length) s += '. ' + btns.join(', ');
    }
    speak(s);
  }
  function wholeWindow() {
    var w = WM.focused;
    if (!w) return;
    var parts = [say('Active window, {0}', w.title)];
    Array.prototype.forEach.call(w.body.querySelectorAll('button, input, textarea, .sh-text, .dlg-msg, label, .sh-opt'), function (n) {
      if (!visible(n)) return;
      var d = n.tagName === 'LABEL' ? (n.querySelector('input') ? '' : textOf(n)) : describe(n, true);
      if (d) parts.push(d);
    });
    speak(parts.join('. ').slice(0, 2000));
  }
  function moveTo(c) {
    if (!st.move || !c || !document.pointerLockElement || !window.CPLFX || !CPLFX.moveTo) return;
    var r = c.getBoundingClientRect(), sr = document.getElementById('screen').getBoundingClientRect(), k = WM.screenScale();
    CPLFX.moveTo(Math.round((r.left + r.width / 2 - sr.left) / k), Math.round((r.top + r.height / 2 - sr.top) / k));
  }

  /* ---------- listening to the machine ---------- */

  var KEYWORDS = { ' ': 'Spacebar', Enter: 'Enter', Backspace: 'Backspace', Tab: 'Tab', Escape: 'Escape', Delete: 'Delete' };
  function keyName(k) {
    if (KEYWORDS[k]) return LANG.t ? LANG.t(KEYWORDS[k]) || KEYWORDS[k] : KEYWORDS[k];
    return k.length === 1 ? k : '';
  }
  /* the name of the menu that has opened: the heading of the menu bar above it, or Start */
  function menuName(f) {
    var r = f.getBoundingClientRect(), best = null, gap = 1e9, w = WM.focused;
    if (w && w.bar) w.bar.forEach(function (b) {
      var q = b.btn.getBoundingClientRect(), d = Math.abs(q.left - r.left) + Math.abs(q.bottom - r.top);
      if (d < gap) { gap = d; best = b.btn; }
    });
    if (best && gap < 24 * WM.screenScale()) return textOf(best);
    return LANG.t ? LANG.t('Start') : 'Start';
  }
  function onKey(e) {
    if (!on || !on.win) return;
    var k = e.key;
    if (k === 'Control' && !e.shiftKey && !e.altKey) { engine.cancel(); return; }
    if (e.ctrlKey && e.shiftKey && !e.altKey) {
      if (k === ' ') { e.preventDefault(); e.stopPropagation(); wholeWindow(); return; }
      if (k === 'Enter') { e.preventDefault(); e.stopPropagation(); speak(describe(document.activeElement, true) || describeWindow()); return; }
      if (k === 'Insert') { e.preventDefault(); e.stopPropagation(); speak(detail(document.activeElement)); return; }
    }
    if (st.typed && !e.ctrlKey && !e.altKey && !e.metaKey) {
      var n = keyName(k);
      if (n) speak(n);
    }
  }
  function describeWindow() { var w = WM.focused; return w ? say('Active window, {0}', w.title) : ''; }
  function detail(c) {
    var w = c ? windowOf(c) : null, s = describe(c, true);
    if (w) s += '. ' + say('Active window, {0}', w.title);
    return s;
  }
  function onFocus(e) {
    if (!on || !on.win || !st.announce) return;
    var t = e.target;
    if (!t || t.nodeType !== 1) return;
    setTimeout(function () {
      if (!on) return;
      var d = describe(t);
      if (d) speak(d);
      moveTo(t);
    }, 0);
  }
  function watch() {
    var scr = document.getElementById('screen');
    on.seenWin = WM.focused;
    on.poll = setInterval(function () {
      if (!on || !on.win) return;
      var w = WM.focused;
      if (w !== on.seenWin) {
        on.seenWin = w;
        if (w && st.announce) announceWindow(w);
      }
    }, 150);
    if (window.MutationObserver) {
      on.observer = new MutationObserver(function (list) {
        if (!on || !st.announce) return;
        list.forEach(function (r) {
          var t = r.target;
          if (r.type === 'attributes' && (t.id === 'ctxmenu' || t.id === 'startmenu') && (r.oldValue || '').split(' ').indexOf('hidden') >= 0 && !t.classList.contains('hidden')) {
            /* a menu of the menu bar, a shortcut menu, or Start, has opened */
            speak(say('{0}, menu', t.id === 'startmenu' ? menuName(t.querySelector('#startitems') || t) : menuName(t)));
          } else if (r.type === 'attributes' && t.classList && t.classList.contains('mitem') && t.classList.contains('hot') && r.oldValue !== null &&
              !/\bhot\b/.test(r.oldValue || '')) {
            speak(describe(t)); moveTo(t);
          } else if (r.type === 'childList') {
            Array.prototype.forEach.call(r.addedNodes, function (n) {
              if (n.nodeType !== 1 || !n.classList) return;
              var f = n.classList.contains('flyout') ? n : n.querySelector && n.querySelector('.flyout');
              if (f) speak(say('{0}, menu', menuName(f)));
            });
          }
        });
      });
      on.observer.observe(scr, { attributes: true, attributeFilter: ['class'], attributeOldValue: true, subtree: true, childList: true });
    }
  }

  /* ---------- starting and stopping ---------- */

  var on = null;
  /* A window closed without its own close handler takes the program with it */
  function alive() {
    if (on && !on.pending && (!on.win || WM.list.indexOf(on.win) < 0)) teardown();
  }
  function isRunning() { alive(); return !!on; }

  /* whether the engine has a voice, waiting a moment for a browser that lists them late */
  function whenVoices(done) {
    if (!engine.available || !engine.available()) { done(false); return; }
    if (engine.voices().length) { done(true); return; }
    var finished = false;
    function end() { if (finished) return; finished = true; done(engine.voices().length > 0); }
    if (engine.wait) engine.wait(end);
    setTimeout(end, 1500);
  }

  function start(o) {
    alive();
    if (on) { if (on.win) { WM.restore(on.win); WM.focus(on.win); } return on.win; }
    load();
    on = { win: null, pending: true };
    whenVoices(function (ok) {
      if (!on || !on.pending) return;
      if (!ok) {
        on = null;
        UTILMAN.changed();
        APPS.dialog.error('Narrator', 'Narrator could not open.\n\nCitrouille Tarte 2000 could not start this program. Your computer may not have the required text-to-speech hardware or software required to use Narrator.',
                          { width: 440, icon: I + 'narrator16.png' });
        return;
      }
      UTILMAN.notice({
        id: 'narrator-note', title: 'Narrator', icon: I + 'narrator16.png', symbol: I + 'narrator32.png',
        key: 'c2k.narrator.note', height: 214,
        text: 'Narrator is a text-to-speech utility for users who are blind or have low vision. It reads what is displayed on the screen: the active window, menu options and the text you type.\n\nNarrator is designed to work with Notepad, Taperlettre, Control Panel programs and the desktop, and may not read words aloud correctly in other programs. It is intended to provide a minimum level of functionality. Most users who are blind or have low vision will need a screen reader with higher functionality for daily use.',
        done: function () { if (on && on.pending) go(o); }
      });
    });
    return null;
  }

  function go() {
    on = { win: null };
    on.win = dialog();
    watch();
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('focusin', onFocus, true);
    if (st.minimized) WM.minimize(on.win);
    UTILMAN.changed();
    speak(say('Active window, {0}', 'Narrator'));
  }

  function teardown() {
    if (!on) return;
    var s = on;
    engine.cancel();
    on = null;
    clearInterval(s.poll);
    if (s.observer) s.observer.disconnect();
    document.removeEventListener('keydown', onKey, true);
    document.removeEventListener('focusin', onFocus, true);
    UTILMAN.changed();
  }

  function stop() {
    if (!on) return;
    if (on.pending) { on = null; return; }
    var w = on.win;
    if (w) WM.close(w); else teardown();
  }

  /* ---------- the dialogs ---------- */

  function dialog() {
    var u = SHELL._ui, win;
    win = u.box('narrator', 'Narrator', I + 'narrator16.png', 290, 196, function (d, w) {
      var c = CPANEL.controls(st, function () { save(); });
      var g = el('div', null, d);
      g.style.cssText = 'display:flex;flex-direction:column;gap:6px;padding:6px 4px';
      g.appendChild(c.check('Announce events on screen', 'announce'));
      g.appendChild(c.check('Read typed characters', 'typed'));
      g.appendChild(c.check('Move mouse pointer to the active item', 'move'));
      g.appendChild(c.check('Start Narrator minimised', 'minimized'));
      d.appendChild(el('div', 'sh-grow'));
      var exit = u.button('Exit', function () { WM.close(w); });
      d.appendChild(u.btnRow(u.button('Voice...', voiceDialog), u.button('Help', function () { APPS.helpTopics('narrator'); }), exit));
      w.defButton = null;
      w.onEscape = function () { WM.minimize(w); };
      w.nr = { controls: c };
    }, { onClose: function () { teardown(); } });
    win.app = 'narrator';
    win.accel = function (e) {
      if (e.key === 'F1' && !e.altKey && !e.ctrlKey) { APPS.helpTopics('narrator'); return true; }
      return false;
    };
    return win;
  }

  /* Voice Settings: a dial each for speed, volume and pitch, 1 to 9 */
  function voiceDialog() {
    var u = SHELL._ui, v = { speed: st.speed, volume: st.volume, pitch: st.pitch };
    return u.box('narrator-voice', 'Voice Settings', I + 'narrator16.png', 300, 214, function (d, w) {
      var c = CPANEL.controls(v, function () { });
      [['Speed', 'speed'], ['Volume', 'volume'], ['Pitch', 'pitch']].forEach(function (p) {
        var r = u.row(u.text(p[0] + ':'), CPANEL.spacer(), c.slider(p[1], 150, 1, 9));
        r.style.padding = '4px 6px';
        d.appendChild(r);
      });
      d.appendChild(el('div', 'sh-grow'));
      var ok = u.button('OK', function () {
        st.speed = v.speed; st.volume = v.volume; st.pitch = v.pitch; save();
        WM.close(w);
        speak(say('Active window, {0}', 'Narrator'));
      });
      d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      w.defButton = ok;
      w.nv = { values: v };
    });
  }

  /* ---------- the program ---------- */

  APPS.registry.narrator = {
    label: 'Narrator', icon: I + 'narrator32.png', icon16: I + 'narrator16.png',
    exe: 'narrator.exe', size: 92, dir: 'C:\\Citrouille\\System', group: 'Accessories\\Accessibility',
    comment: 'Reads what is on the screen aloud',
    run: function () { return start(); }
  };
  UTILMAN.register('narrator', {
    label: 'Narrator', icon16: I + 'narrator16.png',
    running: isRunning, start: function () { start(); }, stop: stop
  });

  return {
    start: start, stop: stop, running: isRunning, settings: function () { return st; },
    state: function () { return on; }, said: function () { return said; }, speak: speak, describe: describe,
    /* the checks swap the browser's speech for their own */
    setEngine: function (e) { engine = e || browser; }, browser: browser,
    voice: voice, rate: rate, pitch: pitch, volume: volume, tag: tag, voiceDialog: voiceDialog,
    set: function (o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; }); save(); }, reset: function () { st = defaults(); save(); }
  };
})();
