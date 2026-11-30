/* Citrouille Tarte 2000 - Getting Started
   The screen that greets the user each time the machine starts, the way Windows 2000
   showed "Getting Started with Windows 2000" (welcome.exe) at every logon until "Show
   this screen at startup" was cleared. It is also a program of its own, in Start >
   Programs > Accessories > System Tools, so it can be opened again after it is turned
   off. Its three options open what the machine has in place of each: the Citrouille
   Search error page, since registering needs a network the machine does not have; Help;
   and the Network Connection Wizard. */

var WELCOME = (function () {

  var ICON = 'assets/icons/';
  var KEY = 'c2k.welcome.show';

  /* Whether it shows at startup. On until the box is cleared, kept like the other
     settings, and read as on if the browser keeps no storage. */
  function showAtStartup() {
    try { return localStorage.getItem(KEY) !== '0'; } catch (e) { return true; }
  }
  function setShowAtStartup(on) {
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) { }
  }

  var OPTIONS = [
    { title: 'Register Now', icon: ICON + 'register32.png',
      text: 'Register your copy of Citrouille Tarte 2000 with Citrouille Corporation for product support and news of updates.',
      run: function () { return CPANEL.actualisation(); } },
    { title: 'Discover Tarte', icon: ICON + 'tour32.png',
      text: 'Take a tour of Citrouille Tarte 2000, from the desktop and the Start menu to the programs that come with it.',
      /* Help opens at its first topic when it is given none */
      run: function () { return HELP.open(null); } },
    { title: 'Connect to the Internet', icon: ICON + 'connworld32.png',
      text: 'Set up this computer to connect to the Internet through a network or a modem.',
      run: function () { return CPANEL.newConnection(); } }
  ];

  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }

  /* An ordinary window with a taskbar button, but a fixed size and only the close
     button, like the real one. A second call brings the open one forward. */
  function open() {
    return WM.open({
      id: 'welcome', app: 'welcome', title: 'Getting Started with Citrouille Tarte',
      icon: ICON + 'tarte16.png', width: 560, height: 360, resizable: false, dialog: true,
      build: function (body, win) {
        var page = el('div', 'wl', body);

        var banner = el('div', 'wl-banner', page);
        var logo = el('img', 'wl-logo', banner);
        logo.src = 'assets/ui/welcome-banner.png'; logo.alt = '';
        el('div', 'wl-head', banner).textContent = 'Getting Started';

        var list = el('div', 'wl-body', page);
        OPTIONS.forEach(function (o) {
          var item = el('div', 'wl-item', list);
          var ic = el('img', 'wl-icon', item); ic.src = o.icon; ic.alt = '';
          var words = el('div', 'wl-words', item);
          var link = el('span', 'wl-link', words);
          link.textContent = o.title;
          link.onclick = function () { o.run(); };
          el('div', 'wl-text', words).textContent = o.text;
        });

        var foot = el('div', 'wl-foot', page);
        var l = el('label', 'wl-show', foot);
        var c = el('input', null, l); c.type = 'checkbox';
        c.checked = showAtStartup();
        c.onchange = function () { setShowAtStartup(c.checked); };
        l.appendChild(document.createTextNode('Show this screen at startup'));
        var exit = SHELL._ui.button('Exit', function () { WM.close(win); }, 'wl-exit');
        foot.appendChild(exit);
      }
    });
  }

  /* Called once the desktop is up and the startup sound has started. Under #dev it
     stays shut, so the checks and the dev links start on a bare desktop; #dev:welcome
     opens it as a program instead, through the dev list. */
  var shownAtBoot = false;
  function atBoot(opts) {
    if (opts && opts.skipboot) return null;
    if (!showAtStartup()) return null;
    shownAtBoot = true;
    return open();
  }

  APPS.registry.welcome = {
    label: 'Getting Started', icon: ICON + 'tarte32.png', icon16: ICON + 'tarte16.png',
    exe: 'welcome.exe', size: 140, dir: 'C:\\Citrouille\\System', group: 'Accessories\\System Tools',
    comment: 'Registers your copy of Citrouille Tarte 2000, takes a tour of it and connects it to the Internet',
    run: function () { return open(); }
  };

  return { open: open, atBoot: atBoot, showAtStartup: showAtStartup,
           bootShown: function () { return shownAtBoot; } };
})();
