/* Citrouille Tarte 2000 - Control Panel's folders and wizards
   Add/Remove Programs, which really uninstalls; Add/Remove Hardware; Printers, where
   Add Printer installs a printer the programs can then print to, though nothing is
   attached to its port; Network and Dial-up Connections, whose one connection is
   the machine's way to the in-world web; Scheduled Tasks; and Administrative Tools, with the consoles it opens.
   The pieces they are built from are in js/cpanel.js. */

(function () {

  var C = CPANEL, ui = SHELL._ui, R = APPS.registry, dialog = APPS.dialog;
  var ICON = 'assets/icons/';
  var el = C.el, group = C.group, img = C.img, lead = C.lead, spacer = C.spacer, right = C.right;
  var box = ui.box, button = ui.button, row = ui.row, text = ui.text, btnRow = ui.btnRow;
  var S = C.S, OWNER = C.OWNER;

  function dis(b) { b.disabled = true; return b; }

  /* Tarte Actualisation. In Windows 2000 the Windows Update button opened Internet Explorer
     at the Windows Update site, and with no connection Internet Explorer 5 showed its
     "Cannot find server" page. Here Citrouille Search goes to Tarte Actualisation's address,
     which no server answers. */
  function actualisation() { return Browser.visit('actualisation.citrouille.com'); }
  function today() { return REGIONAL.shortDate(); }
  function nowTime() { return REGIONAL.time(RUNDEAN.now()); }

  /* ---------- the hardware ---------- */

  /* What Device Manager lists, in its classes. The names are the generic ones Windows
     gives a device it has no maker's driver for; the video and sound devices are the
     machine's own citvid.drv and citsnd.drv. */
  var DEVICES = [
    ['Computer', ['Standard PC']],
    ['Disk drives', ['Generic IDE Disk']],
    ['Display adapters', ['Citrouille Video Adapter']],
    ['DVD/CD-ROM drives', ['Generic CD-ROM Drive']],
    ['Floppy disk controllers', ['Standard floppy disk controller']],
    ['Floppy disk drives', ['Floppy disk drive']],
    ['IDE ATA/ATAPI controllers', ['Primary IDE Channel', 'Secondary IDE Channel', 'Standard Dual Channel PCI IDE Controller']],
    ['Keyboards', ['Standard 101/102-Key PS/2 Keyboard']],
    ['Mice and other pointing devices', ['PS/2 Compatible Mouse']],
    ['Monitors', ['Default Monitor']],
    ['Network adapters', ['PCI Fast Ethernet Adapter']],
    ['Ports (COM & LPT)', ['Communications Port (COM1)', 'Communications Port (COM2)', 'Printer Port (LPT1)']],
    ['Sound, video and game controllers', ['Audio Codecs', 'Citrouille Sound Device', 'Legacy Audio Drivers',
                                           'Legacy Video Capture Devices', 'Media Control Devices', 'Video Codecs']],
    ['System devices', ['Direct memory access controller', 'Numeric data processor', 'PCI bus', 'PCI standard host CPU bridge',
                        'PCI standard ISA bridge', 'Programmable interrupt controller', 'System CMOS/real time clock',
                        'System speaker', 'System timer']]
  ];
  var ADAPTER = 'PCI Fast Ethernet Adapter';

  /* ---------- Add/Remove Programs ---------- */

  /* A program that Setup put under Program Files is in Change or Remove Programs; the
     accessories in the system folder are Citrouille's own components, added and removed
     in the Windows Components Wizard. The shell itself, Notepad, Command Prompt and Task
     Manager are neither. */
  var COMPONENTS = ['calculator', 'paint', 'sound'];
  function programs() {
    return Object.keys(R).filter(function (id) {
      var a = R[id];
      return a.exe && !a.system && !a.dir && !a.cpl && !a.removed;
    }).sort(function (x, y) { return R[x].label.toLowerCase() < R[y].label.toLowerCase() ? -1 : 1; });
  }
  function label(id) { return R[id].label.replace('\n', ' '); }
  function homeOf(id) { var a = R[id]; return a.dir || a.system ? null : 'C:\\Program Files\\' + label(id); }
  function sizeMB(id) {
    var h = homeOf(id), kb = 0;
    (function walk(n) { if (!n) return; if (n.type === 'file') kb += n.size || 0; else (n.children || []).forEach(walk); })(h ? FS.resolve(h) : FS.resolve(APPS.exePath(id)));
    if (!kb) kb = R[id].size || 0;
    return (kb / 1024).toFixed(2) + 'MB';
  }
  function detach(path) {
    var parent = FS.resolve(FS.parentPath(path)), name = path.split('\\').pop().toLowerCase();
    if (!parent || !parent.children) return;
    parent.children = parent.children.filter(function (c) { return c.name.toLowerCase() !== name; });
  }
  /* Takes the program off the disk: its folder or its file and any copies, and the
     shortcuts Setup made on the desktop, in the Start menu and in Quick Launch. A
     shortcut the owner made himself is left, and now points at nothing. */
  function uninstall(id) {
    var a = R[id];
    if (WM.list.some(function (w) { return w.app === id; })) {
      dialog.error('Add/Remove Programs', 'Citrouille cannot remove ' + label(id) + ' while it is running. Close ' + label(id) +
                   ', and then try again.');
      return false;
    }
    var h = homeOf(id);
    if (h) detach(h); else detach(APPS.exePath(id));
    (a.copies || []).forEach(function (d) { detach(d + '\\' + a.exe); });
    [FS.DESKTOP, FS.STARTMENU, FS.QUICKLAUNCH].forEach(function (top) {
      (function walk(f) {
        if (!f || !f.children) return;
        f.children = f.children.filter(function (c) { return !(c.auto && c.kind === 'lnk' && c.app === id); });
        f.children.forEach(function (c) { if (c.type === 'folder') walk(c); });
        f.children = f.children.filter(function (c) { return !(c.auto && c.type === 'folder' && !c.children.length); });
      })(FS.resolve(top));
    });
    a.removed = true;
    C.refresh();
    return true;
  }
  /* Puts a component back the way Setup first put it: its file, and its shortcuts. */
  function reinstall(id) {
    var a = R[id], small = a.icon16 || a.icon, name = label(id);
    function exe() {
      var e = FS.file(a.exe, 'exe', a.size || 128);
      e.app = id; e.auto = true; e.icon = small; e.icon32 = a.icon;
      return e;
    }
    var own = a.dir ? FS.ensureFolder(a.dir) : a.system ? FS.resolve('C:\\Citrouille') : null;
    if (own) own.children.push(exe());
    else { var home = FS.folder(name, [exe()]); home.auto = true; FS.resolve('C:\\Program Files').children.push(home); }
    (a.copies || []).forEach(function (d) { var f = FS.ensureFolder(d); if (f) f.children.push(exe()); });
    function lnk() { var s = FS.shortcut(name, id, small, a.icon, a.icon24); s.auto = true; return s; }
    if (a.desktop) FS.resolve(FS.DESKTOP).children.push(lnk());
    if (a.start) FS.resolve(FS.STARTMENU).children.push(lnk());
    if (a.quick) FS.resolve(FS.QUICKLAUNCH).children.push(lnk());
    if (a.group !== undefined) {
      var at = FS.resolve(FS.STARTMENU);
      ['Programs'].concat(a.group ? a.group.split('\\') : []).forEach(function (n) {
        var next = at.children.filter(function (c) { return c.type === 'folder' && c.name === n; })[0];
        if (!next) { next = FS.folder(n); next.auto = true; at.children.push(next); }
        at = next;
      });
      at.children.push(lnk());
    }
    a.removed = false;
    C.refresh();
  }

  function addRemovePrograms() {
    var have = WM.find('appwiz');
    if (have) { WM.restore(have); WM.focus(have); return have; }
    return WM.open({
      id: 'appwiz', app: 'cpl-programs', title: 'Add/Remove Programs', icon: ICON + 'appwiz16.png', width: 600, height: 450,
      minWidth: 400, minHeight: 300,
      build: function (body, win) {
        var w = el('div', 'cp-arp', body);
        var bar = el('div', 'cp-arpbar', w);
        var pane = el('div', 'cp-arppane', w);
        var tabsB = [['Change or\nRemove\nPrograms', 'appwiz32.png', change], ['Add New\nPrograms', 'cdinstall32.png', addNew],
                     ['Add/Remove\nTarte\nComponents', 'components32.png', components]];
        var btns = tabsB.map(function (t, i) {
          var b = el('div', 'cp-arpbtn', bar);
          b.appendChild(img(ICON + t[1], 'pxm'));
          el('span', 'pxc', b).textContent = t[0];
          b.onmousedown = function () { if (i === 2) { componentsWizard(); return; } pick(i); };
          return b;
        });
        function pick(i) { btns.forEach(function (b, j) { b.classList.toggle('on', i === j); }); pane.innerHTML = ''; tabsB[i][2](); }
        var open = -1;
        function change() {
          var top = row(text('Currently installed programs:'), spacer(), text('Sort by:'),
                        (function () { var c = ui.combo([{ value: 'n', label: 'Name' }, { value: 's', label: 'Size' }], 'n'); c.style.width = '90px'; return c; })());
          pane.appendChild(top);
          var l = el('div', 'sh-list cp-arplist', pane);
          var ids = programs();
          ids.forEach(function (id, i) {
            var r = el('div', 'cp-arprow' + (i === open ? ' sel' : ''), l);
            var h = el('div', 'cp-arph', r);
            h.appendChild(img(R[id].icon16 || R[id].icon));
            el('span', 'sh-grow', h).textContent = label(id);
            el('span', 'cp-arpsz', h).textContent = 'Size';
            el('span', 'cp-arpn', h).textContent = sizeMB(id);
            if (i === open) {
              var d = el('div', 'cp-arpd', r);
              el('div', 'cp-arpsup', d).textContent = 'Click here for support information.';
              var u = el('div', 'cp-arpuse', d); u.textContent = 'Used'; el('span', null, u).textContent = 'rarely';
              var lu = el('div', 'cp-arpuse', d); lu.textContent = 'Last Used On'; el('span', null, lu).textContent = today();
              var rr = el('div', 'sh-row', d);
              el('span', 'sh-grow', rr).textContent = 'To change this program or remove it from your computer, click Change/Remove.';
              rr.appendChild(button('Change/Remove', function () { remove(id); }));
            }
            r.onmousedown = function (e) { if (e.target.closest('button')) return; open = i; pick(0); };
          });
          if (!ids.length) l.appendChild(text(''));
        }
        function remove(id) {
          dialog('Confirm File Deletion', 'Are you sure you want to remove ' + label(id) + ' and all of its components?',
                 { kind: 'question', buttons: ['Yes', 'No'], onPick: function (a) {
                   if (a !== 'Yes') return;
                   if (uninstall(id)) { open = -1; pick(0); dialog('Remove Programs From Your Computer', label(id) + ' was removed from your computer.'); }
                 } });
        }
        function addNew() {
          var g = el('div', 'cp-arpsec', pane);
          var r = el('div', 'sh-row', g);
          r.appendChild(text('Add a program from CD-ROM or floppy disk')); spacer(r);
          r.appendChild(button('CD or Floppy', installFromDisk));
          g.appendChild(text('To add a program from a CD-ROM or floppy disk, click CD or Floppy.'));
          var g2 = el('div', 'cp-arpsec', pane);
          var r2 = el('div', 'sh-row', g2);
          r2.appendChild(text('Add programs from Citrouille')); spacer(r2);
          r2.appendChild(button('Tarte Actualisation', actualisation));
          g2.appendChild(text('To add new Tarte features, device drivers, and system updates over the Internet, click Tarte Actualisation.'));
        }
        function components() { }
        pick(0);
        win.refreshPrograms = function () { pick(0); };
        EXPLORERS.onChange(function () { if (win.el.isConnected && btns[0].classList.contains('on')) pick(0); });
      }
    });
  }
  function installFromDisk() {
    C.wizard({ id: 'instdisk', title: 'Install Program From Floppy Disk or CD-ROM', icon: ICON + 'appwiz16.png', big: ICON + 'cdinstall32.png',
      pages: [
        { title: 'Install Program From Floppy Disk or CD-ROM', sub: '', build: function (h) {
          h.appendChild(text('Insert the product\'s first installation floppy disk or CD-ROM, and then click Next.'));
        }, next: function (st) {
          var found = ['A:', 'D:'].map(function (k) {
            var d = FS.resolve(k);
            return d && d.children ? d.children.filter(function (c) { return /^(setup|install)\.exe$/i.test(c.name); }).map(function (c) { return k + '\\' + c.name; })[0] : null;
          }).filter(function (x) { return x; })[0];
          st.found = found || '';
        } },
        { title: 'Run Installation Program', sub: '', last: true, build: function (h, st) {
          h.appendChild(text(st.found ? 'If this is the correct installation program, click Finish. To start the automatic search again, click Back. To manually search for the installation program, click Browse.'
                                      : 'Citrouille was unable to locate the installation program. Click Back to try again, or Browse to search for the installation program manually.'));
          h.appendChild(text('Open:'));
          var f = ui.field(st.found); f.addEventListener('input', function () { st.found = f.value; });
          h.appendChild(row(f, button('Browse...', function () {
            APPS.fileDialog({ mode: 'open', path: 'A:', exts: ['exe'], kind: 'Programs', onPick: function (n, full) { f.value = full; st.found = full; } });
          })));
        } }
      ], finish: function (st) {
        var n = st.found && FS.resolve(st.found);
        if (!n) { dialog.error('Install Program', 'Cannot find the file \'' + (st.found || '') + '\'. Make sure the path and file name are correct.'); return false; }
        APPS.openNode(n, st.found);
      } });
  }
  function componentsWizard() {
    var want = {};
    COMPONENTS.forEach(function (id) { if (R[id]) want[id] = !R[id].removed; });
    var LIST = [['Accessories and Utilities', 'Includes Citrouille accessories and utilities for your computer.', true],
                ['Indexing Service', 'Enables indexing and fast searching of the contents of the files on your computer.'],
                ['Management and Monitoring Tools', 'Includes tools for monitoring and improving network performance.'],
                ['Networking Services', 'Contains a variety of specialised, network-related services and protocols.'],
                ['Other Network File and Print Services', 'Shares files and printers on this computer with others on the network.'],
                ['Script Debugger', 'Debugs scripts that run on web pages.']];
    C.wizard({ id: 'compwiz', title: 'Tarte Components Wizard', icon: ICON + 'appwiz16.png', big: ICON + 'components32.png', state: want,
      pages: [
        { title: 'Tarte Components', sub: 'You can add or remove components of Citrouille Tarte 2000.', build: function (h, st) {
          h.appendChild(text('To add or remove a component, click the checkbox. A shaded box means that only part of the component will be installed. To see what\'s included in a component, click Details.'));
          h.appendChild(text('Components:'));
          var l = el('div', 'sh-list cp-comps', h), desc = text(LIST[0][1]), at = 0;
          LIST.forEach(function (x, i) {
            var r = el('label', 'sh-row' + (i === 0 ? ' sel' : ''), l);
            var b = el('input', null, r); b.type = 'checkbox';
            if (x[2]) { var on = COMPONENTS.filter(function (id) { return st[id]; }).length; b.checked = on > 0; b.classList.toggle('part', on > 0 && on < COMPONENTS.length); }
            b.onchange = function () { if (x[2]) { COMPONENTS.forEach(function (id) { if (R[id]) st[id] = b.checked; }); b.classList.remove('part'); } };
            r.appendChild(img(ICON + 'components16.png'));
            el('span', 'sh-grow', r).textContent = x[0];
            el('span', 'sh-num', r).textContent = x[2] ? '1.2 MB' : '0.0 MB';
            r.onmousedown = function () { l.querySelectorAll('.sh-row').forEach(function (y) { y.classList.remove('sel'); }); r.classList.add('sel'); at = i; desc.textContent = x[1]; };
          });
          h.appendChild(row(text('Description:'), desc));
          h.appendChild(row(text('Total disk space required:\nSpace available on disk:'), spacer(), button('Details...', function () {
            if (at !== 0) { dialog.quiet(LIST[at][0], 'This component has no parts that can be installed on this computer.'); return; }
            details(st, function () { var w = WM.find('compwiz'); if (w) { var b = l.querySelector('input'); var on = COMPONENTS.filter(function (id) { return st[id]; }).length; b.checked = on > 0; b.classList.toggle('part', on > 0 && on < COMPONENTS.length); } });
          })));
        } },
        { title: 'Configuring Components', sub: 'Setup is making the configuration changes you requested.', build: function (h, st, wiz) {
          var t = text('Please wait while Setup configures the components.'); h.appendChild(t);
          var bar = el('div', 'cp-progress', h); var fill = el('div', null, bar);
          wiz.next.disabled = true; wiz.back.disabled = true;
          var done = [];
          COMPONENTS.forEach(function (id) {
            if (!R[id]) return;
            if (st[id] && R[id].removed) { reinstall(id); done.push(id); }
            else if (!st[id] && !R[id].removed) { if (uninstall(id)) done.push(id); else st[id] = true; }
          });
          var n = 0, tm = setInterval(function () {
            n += 20; fill.style.width = Math.min(100, n) + '%';
            if (n >= 100) { clearInterval(tm); t.textContent = 'Completed.'; wiz.go(); }
          }, 120);
        }, noBack: true },
        { outer: true, title: 'Completing the Tarte Components Wizard', noBack: true, build: function (h) {
          h.appendChild(text('You have successfully completed the Tarte Components Wizard.\n\nTo close this wizard, click Finish.'));
        } }
      ] });
  }
  function details(st, done) {
    var o = {};
    COMPONENTS.forEach(function (id) { o[id] = st[id]; });
    C.small('compdet', 'Accessories and Utilities', ICON + 'appwiz16.png', 380, 300, function (d) {
      d.appendChild(text('To add or remove a component, click the check box. A shaded box means that only part of the component will be installed. To see what\'s included in a component, click Details.'));
      d.appendChild(text('Subcomponents of Accessories and Utilities:'));
      var l = el('div', 'sh-list cp-comps', d);
      COMPONENTS.forEach(function (id) {
        if (!R[id]) return;
        var r = el('label', 'sh-row', l);
        var b = el('input', null, r); b.type = 'checkbox'; b.checked = !!o[id];
        b.onchange = function () { o[id] = b.checked; };
        r.appendChild(img(R[id].icon16));
        el('span', 'sh-grow', r).textContent = label(id);
        el('span', 'sh-num', r).textContent = sizeMB(id).replace('MB', ' MB');
      });
    }, function () { COMPONENTS.forEach(function (id) { st[id] = o[id]; }); done(); });
  }

  /* ---------- Add/Remove Hardware ---------- */

  function hardwareWizard() {
    var all = [];
    DEVICES.forEach(function (c) { c[1].forEach(function (d) { all.push(d); }); });
    C.wizard({ id: 'hdwwiz', title: 'Add/Remove Hardware Wizard', icon: ICON + 'hardware16.png', big: ICON + 'hardware32.png',
      state: { task: 'add', dev: 0, search: true, rem: 'uninstall' }, pages: [
      { outer: true, title: 'Welcome to the Add/Remove Hardware Wizard', build: function (h) {
        h.appendChild(text('This wizard helps you add, remove, unplug, and troubleshoot your hardware.\n\nTo continue, click Next.'));
      } },
      { title: 'Choose a Hardware Task', sub: 'Which hardware task do you want to perform?', build: function (h, st) {
        h.appendChild(text('Select the hardware task you want to perform, and then click Next.'));
        var c = C.controls(st, function () { });
        var rs = c.radios('task', [['add', 'Add/Troubleshoot a device'], ['rem', 'Uninstall/Unplug a device']]);
        h.appendChild(rs[0]);
        var t1 = text('Choose this option if you are adding a new device to your computer or are having problems getting a device working.'); t1.style.paddingLeft = '18px'; h.appendChild(t1);
        h.appendChild(rs[1]);
        var t2 = text('Choose this option to uninstall a device or to prepare the computer to unplug a device.'); t2.style.paddingLeft = '18px'; h.appendChild(t2);
      }, next: function (st) { return st.task === 'add' ? 'choose' : 'remtask'; } },
      { id: 'choose', title: 'Choose a Hardware Device', sub: 'Which hardware device are you having problems with?', build: function (h, st) {
        h.appendChild(text('The following hardware is already installed on your computer. If you are having problems with one of these devices, select the device, and then click Next.\n\nIf you are attempting to add a device and it is not shown below, select Add a new device, and then click Next.'));
        h.appendChild(text('Devices'));
        var l = ui.listBox([{ label: 'Add a new device', icon: ICON + 'hardware16.png' }].concat(all.map(function (d) { return { label: d, icon: ICON + 'hardware16.png' }; })),
                           { picked: st.dev, onPick: function (i) { st.dev = i; } });
        l.style.flex = '1 1 auto'; h.appendChild(l);
      }, next: function (st) { return st.dev === 0 ? 'find' : 'working'; } },
      { id: 'find', title: 'Find New Hardware', sub: 'Citrouille can also detect hardware that is not Plug and Play compatible.', build: function (h, st) {
        h.appendChild(text('When Citrouille detects new hardware, it checks the current settings for the device and installs the correct driver.\n\nDo you want Citrouille to search for your new hardware?'));
        C.controls(st, function () { }).radios('search', [[true, 'Yes, search for new hardware'], [false, 'No, I want to select the hardware from a list']])
          .forEach(function (r) { h.appendChild(r); });
      }, next: function (st) { return st.search ? 'none' : 'types'; } },
      { id: 'types', title: 'Hardware Type', sub: 'What type of hardware do you want to install?', build: function (h) {
        h.appendChild(text('Select the type of hardware you want to install.'));
        h.appendChild(text('Hardware types:'));
        var l = ui.listBox(DEVICES.map(function (c) { return { label: c[0], icon: ICON + 'hardware16.png' }; }), { picked: 0 });
        l.style.flex = '1 1 auto'; h.appendChild(l);
      }, next: function () { return 'none'; } },
      { id: 'none', outer: true, last: true, title: 'Found New Hardware', build: function (h) {
        h.appendChild(text('The wizard did not find any new hardware on your computer.\n\nTo close this wizard, click Finish.'));
      } },
      { id: 'working', outer: true, last: true, title: 'Completing the Add/Remove Hardware Wizard', build: function (h, st) {
        h.appendChild(text('You have selected the following hardware device:\n\n    ' + all[st.dev - 1] + '\n\nThis device is working properly.\n\nTo close this wizard, click Finish.'));
      } },
      { id: 'remtask', title: 'Choose a Removal Task', sub: 'You can either permanently uninstall a device or temporarily unplug a device.', build: function (h, st) {
        h.appendChild(text('Select the removal task you want to perform, and then click Next.'));
        C.controls(st, function () { }).radios('rem', [['uninstall', 'Uninstall a device'], ['unplug', 'Unplug/Eject a device']])
          .forEach(function (r) { h.appendChild(r); });
      }, next: function (st) { return st.rem === 'uninstall' ? 'installed' : 'unplug'; } },
      { id: 'installed', title: 'Installed Devices on Your Computer', sub: 'You can select the device you want to uninstall.', build: function (h, st) {
        h.appendChild(text('Select the device you want to uninstall, and then click Next.'));
        st.dev = 1;
        var l = ui.listBox(all.map(function (d) { return { label: d, icon: ICON + 'hardware16.png' }; }), { picked: 0, onPick: function (i) { st.dev = i + 1; } });
        l.style.flex = '1 1 auto'; h.appendChild(l);
      }, next: function (st) {
        dialog.error('Add/Remove Hardware Wizard', 'Citrouille cannot uninstall ' + all[st.dev - 1] + ' because the computer needs it to run.');
        return false;
      } },
      { id: 'unplug', outer: true, last: true, title: 'Unplug/Eject Devices', build: function (h) {
        h.appendChild(text('There are no devices on this computer that can be unplugged or ejected.\n\nTo close this wizard, click Finish.'));
      } }
    ] });
  }

  /* ---------- the consoles ---------- */

  /* A console in the period's style: a tree of places on the left and what the one picked
     holds on the right, under Action and View menus. A node is { label, icon, kids,
     cols, widths, rows, empty }. */
  function mmc(id, title, icon, rootNode, startAt) {
    var have = WM.find(id);
    if (have) { WM.restore(have); WM.focus(have); return have; }
    var cur = null, open = {};
    return WM.open({
      id: id, title: title, icon: icon, width: 600, height: 400, minWidth: 360, minHeight: 220,
      menu: [{ label: '&Action', items: function () { return [{ label: '&Refresh', action: function () { draw(); } }, '-',
                                                               { label: '&Help', action: function () { HELP.open(); } }]; } },
             { label: '&View', items: function () { return [{ label: '&Choose Columns...', disabled: true }, '-',
                                                             { label: 'C&ustomise...', disabled: true }]; } }],
      build: function (body, win) {
        var w = el('div', 'cp-mmc', body);
        var tree = el('div', 'tr-list cp-mtree', w);
        var pane = el('div', 'cp-mpane', w);
        var sb = el('div', 'statusbar', body); el('span', 'grow', sb);
        function walk(n, depth, path) {
          var r = el('div', 'tr-row' + (n === cur ? ' sel' : ''), tree);
          r.style.paddingLeft = depth * 19 + 'px';
          var cell = el('div', 'tr-cell', r);
          if (n.kids && n.kids.length) {
            var b = el('div', 'tr-box' + (open[path] ? '' : ' plus'), cell);
            b.onmousedown = function (e) { e.stopPropagation(); open[path] = !open[path]; draw(); };
          }
          r.appendChild(img(n.icon || ICON + 'folder16.png'));
          el('span', null, r).textContent = n.label;
          r.onmousedown = function () { cur = n; open[path] = true; draw(); };
          if (open[path] && n.kids) n.kids.forEach(function (k, i) { walk(k, depth + 1, path + '/' + i); });
        }
        function draw() {
          tree.innerHTML = '';
          walk(rootNode, 0, 'r');
          pane.innerHTML = '';
          var n = cur;
          if (n.kids && n.kids.length && !n.cols) {
            var t = C.table(['Name'], [300], n.kids.map(function (k) { return { label: k.label, icon: k.icon || ICON + 'folder16.png', cols: [k.label] }; }),
                            { onOpen: function (i) { cur = n.kids[i]; draw(); } });
            pane.appendChild(t);
          } else if (n.cols) {
            var rows = typeof n.rows === 'function' ? n.rows() : (n.rows || []);
            var t2 = C.table(n.cols, n.widths, rows.map(function (r) { return { cols: r, icon: n.rowIcon }; }));
            pane.appendChild(t2);
            if (!rows.length) { var e = el('div', 'cp-mempty', t2.list); e.textContent = n.empty || 'There are no items to show in this view.'; }
          } else {
            var t3 = el('div', 'sh-list cp-mtext', pane);
            t3.textContent = n.empty || 'There are no items to show in this view.';
          }
          sb.firstChild.textContent = '';
        }
        cur = rootNode; open.r = true;
        if (startAt) { var path = 'r'; var n = rootNode; startAt.forEach(function (i) { open[path] = true; n = n.kids[i]; path += '/' + i; }); cur = n; }
        draw();
      }
    });
  }

  var MI = ICON + 'mmc16.png';
  function devicesNode() {
    var kids = DEVICES.map(function (c) { return { label: c[0], icon: ICON + 'hardware16.png', cols: ['Name'], widths: [300],
                                                   rows: c[1].map(function (d) { return [d]; }), rowIcon: ICON + 'hardware16.png' }; });
    return { label: 'Device Manager', icon: ICON + 'system16.png', kids: [{ label: C.computerName(), icon: ICON + 'system16.png', kids: kids }] };
  }
  function eventsNode() {
    var ev = ['Type', 'Date', 'Time', 'Source', 'Category', 'Event', 'User', 'Computer'], ew = [80, 70, 70, 70, 60, 40, 40, 100];
    function sys() {
      return [['Information', bootDate(), REGIONAL.time(BOOT), 'eventlog', 'None', '6005', 'N/A', C.computerName()],
              ['Warning', bootDate(), REGIONAL.time(BOOT), 'Tcpip', 'None', '4202', 'N/A', C.computerName()]];
    }
    return { label: 'Event Viewer', icon: ICON + 'eventlog16.png', kids: [
      { label: 'Application Log', icon: ICON + 'eventlog16.png', cols: ev, widths: ew, rows: [] },
      { label: 'Security Log', icon: ICON + 'eventlog16.png', cols: ev, widths: ew, rows: [] },
      { label: 'System Log', icon: ICON + 'eventlog16.png', cols: ev, widths: ew, rows: sys }] };
  }
  /* when the machine started, which is when the startup events were logged */
  var BOOT = RUNDEAN.now();
  function bootDate() { return REGIONAL.date(REGIONAL.current().short, BOOT.getFullYear(), BOOT.getMonth() + 1, BOOT.getDate()); }
  var SERVICES = [['Alerter', 'Notifies selected users and computers of administrative alerts.', '', 'Manual'],
                  ['Computer Browser', 'Maintains an up-to-date list of computers on your network.', 'Started', 'Automatic'],
                  ['DHCP Client', 'Manages network configuration by registering and updating IP addresses.', 'Started', 'Automatic'],
                  ['Event Log', 'Logs event messages issued by programs and Citrouille.', 'Started', 'Automatic'],
                  ['Plug and Play', 'Manages device installation and configuration.', 'Started', 'Automatic'],
                  ['Print Spooler', 'Loads files to memory for later printing.', 'Started', 'Automatic'],
                  ['Remote Procedure Call (RPC)', 'Provides the endpoint mapper and other miscellaneous RPC services.', 'Started', 'Automatic'],
                  ['Task Scheduler', 'Enables a program to run at a designated time.', 'Started', 'Automatic'],
                  ['Telnet', 'Allows a remote user to log on to the system and run console programs.', '', 'Manual'],
                  ['Uninterruptible Power Supply', 'Manages an uninterruptible power supply connected to the computer.', '', 'Manual'],
                  ['Workstation', 'Provides network connections and communications.', 'Started', 'Automatic']];
  function servicesNode() {
    return { label: 'Services', icon: ICON + 'services16.png', cols: ['Name', 'Description', 'Status', 'Startup Type', 'Log On As'],
             widths: [150, 200, 50, 70, 80], rows: SERVICES.map(function (s) { return [s[0], s[1], s[2], s[3], 'LocalSystem']; }),
             rowIcon: ICON + 'services16.png' };
  }
  function usersNode() {
    return { label: 'Local Users and Groups', icon: ICON + 'users16.png', kids: [
      { label: 'Users', icon: ICON + 'folder16.png', cols: ['Name', 'Full Name', 'Description'], widths: [120, 120, 240],
        rows: [[OWNER, OWNER, '']], rowIcon: ICON + 'users16.png' },
      { label: 'Groups', icon: ICON + 'folder16.png', cols: ['Name', 'Description'], widths: [130, 340], rowIcon: ICON + 'users16.png',
        rows: [['Administrators', 'Administrators have complete and unrestricted access to the computer/domain'],
               ['Backup Operators', 'Backup Operators can override security restrictions for the sole purpose of backing up or restoring files'],
               ['Guests', 'Guests have the same access as members of the Users group by default'],
               ['Power Users', 'Power Users possess most administrative powers with some restrictions'],
               ['Replicator', 'Supports file replication in a domain'],
               ['Users', 'Users are prevented from making accidental or intentional system-wide changes']] }] };
  }
  function computerManagement(at) {
    var drives = FS.drives().map(function (d) { return ['(' + d.key + ')', d.key === 'A:' ? '3\u00BD-Inch Floppy Disk' : d.key === 'D:' ? 'CD-ROM Disc' : 'Local Disk']; });
    return mmc('compmgmt', 'Computer Management', ICON + 'compmgmt16.png', { label: 'Computer Management (Local)', icon: ICON + 'compmgmt16.png', kids: [
      { label: 'System Tools', icon: ICON + 'tools16.png', kids: [
        eventsNode(),
        { label: 'System Information', icon: ICON + 'system16.png', cols: ['Item', 'Value'], widths: [160, 300], rows: function () {
          return [['OS Name', C.OS.name], ['OS Manufacturer', C.OS.maker], ['System Name', C.computerName()],
                  ['Processor', 'x86 Family 6 Model 8 Stepping 3'], ['Citrouille Directory', 'C:\\Citrouille'],
                  ['System Directory', 'C:\\Citrouille\\System'], ['Locale', REGIONAL.current().name],
                  ['User Name', C.computerName() + '\\' + OWNER], ['Total Physical Memory', String(C.RAM_K).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' KB']];
        } },
        { label: 'Performance Logs and Alerts', icon: ICON + 'perf16.png', kids: [
          { label: 'Counter Logs', icon: ICON + 'perf16.png', cols: ['Name', 'Comment', 'Log File Type', 'Log File Name'], widths: [100, 200, 70, 160],
            rows: [['System Overview', 'This sample log provides an overview of system performance.', 'Binary File', 'C:\\PerfLogs\\System_Overview.blg']] },
          { label: 'Trace Logs', icon: ICON + 'perf16.png', cols: ['Name', 'Comment', 'Log File Type', 'Log File Name'], widths: [100, 200, 70, 160], rows: [] },
          { label: 'Alerts', icon: ICON + 'perf16.png', cols: ['Name', 'Comment'], widths: [140, 300], rows: [] }] },
        { label: 'Shared Folders', icon: ICON + 'folder16.png', kids: [
          { label: 'Shares', icon: ICON + 'folder16.png', cols: ['Shared Folder', 'Shared Path', 'Type', '# Client Redirections', 'Comment'],
            widths: [80, 110, 50, 110, 100], rows: [['ADMIN$', 'C:\\CITROUILLE', 'Tarte', '0', 'Remote Admin'], ['C$', 'C:\\', 'Tarte', '0', 'Default share'],
                                                    ['IPC$', '', 'Tarte', '0', 'Remote IPC']] },
          { label: 'Sessions', icon: ICON + 'folder16.png', cols: ['User', 'Computer', 'Type', 'Open Files'], widths: [100, 100, 80, 80], rows: [] },
          { label: 'Open Files', icon: ICON + 'folder16.png', cols: ['Open File', 'Accessed By', 'Type', '# Locks'], widths: [160, 100, 80, 60], rows: [] }] },
        devicesNode(),
        usersNode()] },
      { label: 'Storage', icon: ICON + 'drive-hdd16.png', kids: [
        { label: 'Disk Management', icon: ICON + 'drive-hdd16.png', cols: ['Volume', 'Layout', 'Type', 'File System', 'Status'], widths: [80, 70, 60, 80, 150],
          rows: [['(C:)', 'Partition', 'Basic', 'FAT', 'Healthy (System)']] },
        { label: 'Disk Defragmenter', icon: ICON + 'drive-hdd16.png', cols: ['Volume', 'Session Status', 'File System'], widths: [100, 120, 100],
          rows: [['(C:)', '', 'FAT']] },
        { label: 'Logical Drives', icon: ICON + 'drive-hdd16.png', cols: ['Name', 'Type'], widths: [100, 200], rows: drives },
        { label: 'Removable Storage', icon: ICON + 'drive-cd16.png' }] },
      { label: 'Services and Applications', icon: ICON + 'services16.png', kids: [
        servicesNode(), { label: 'WMI Control', icon: ICON + 'services16.png' }, { label: 'Indexing Service', icon: ICON + 'search16.png' }] }
    ] }, at);
  }
  C.deviceManager = function () { return mmc('devmgmt', 'Device Manager', ICON + 'system16.png', devicesNode().kids[0]); };
  C.localUsers = function () { return mmc('lusrmgr', 'Local Users and Groups', ICON + 'users16.png', usersNode()); };
  C.computerManagement = computerManagement;

  function securityPolicy() {
    var pc = ['Policy', 'Local Setting', 'Effective Setting'], pw = [260, 120, 120];
    return mmc('secpol', 'Local Security Settings', ICON + 'secpol16.png', { label: 'Security Settings', icon: ICON + 'secpol16.png', kids: [
      { label: 'Account Policies', icon: ICON + 'folder16.png', kids: [
        { label: 'Password Policy', icon: ICON + 'folder16.png', cols: pc, widths: pw, rows: [
          ['Enforce password history', '0 passwords remembered', '0 passwords remembered'], ['Maximum password age', '42 days', '42 days'],
          ['Minimum password age', '0 days', '0 days'], ['Minimum password length', '0 characters', '0 characters'],
          ['Passwords must meet complexity requirements', 'Disabled', 'Disabled'],
          ['Store password using reversible encryption for all users in the domain', 'Disabled', 'Disabled']] },
        { label: 'Account Lockout Policy', icon: ICON + 'folder16.png', cols: pc, widths: pw, rows: [
          ['Account lockout duration', 'Not defined', 'Not defined'], ['Account lockout threshold', '0 invalid logon attempts', '0 invalid logon attempts'],
          ['Reset account lockout counter after', 'Not defined', 'Not defined']] }] },
      { label: 'Local Policies', icon: ICON + 'folder16.png', kids: [
        { label: 'Audit Policy', icon: ICON + 'folder16.png', cols: pc, widths: pw, rows: ['Audit account logon events', 'Audit account management',
          'Audit directory service access', 'Audit logon events', 'Audit object access', 'Audit policy change', 'Audit privilege use',
          'Audit process tracking', 'Audit system events'].map(function (x) { return [x, 'No auditing', 'No auditing']; }) },
        { label: 'User Rights Assignment', icon: ICON + 'folder16.png', cols: pc, widths: pw, rows: [
          ['Access this computer from the network', 'Everyone,Administrators', 'Everyone,Administrators'],
          ['Change the system time', 'Administrators', 'Administrators'], ['Log on locally', OWNER + ',Administrators', OWNER + ',Administrators'],
          ['Shut down the system', 'Administrators', 'Administrators']] },
        { label: 'Security Options', icon: ICON + 'folder16.png', cols: pc, widths: pw, rows: [
          ['Do not display last user name in logon screen', 'Disabled', 'Disabled'],
          ['Message title for users attempting to log on', '', ''], ['Message text for users attempting to log on', '', '']] }] },
      { label: 'Public Key Policies', icon: ICON + 'folder16.png', kids: [{ label: 'Encrypted Data Recovery Agents', icon: ICON + 'folder16.png' }] },
      { label: 'IP Security Policies on Local Machine', icon: ICON + 'secpol16.png', cols: ['Name', 'Description', 'Policy Assigned'], widths: [140, 240, 90],
        rows: [['Client (Respond Only)', 'Communicate normally (unsecured).', 'No'], ['Secure Server (Require Security)', 'For all IP traffic, always require security.', 'No'],
               ['Server (Request Security)', 'For all IP traffic, always request security.', 'No']] }
    ] });
  }
  function odbc() {
    var D = ICON + 'odbc16.png';
    function dsn(p, what) {
      p.appendChild(text(what + ' data sources:'));
      var t = C.table(['Name', 'Driver'], [150, 200], []); t.style.flex = '1 1 auto';
      var r = el('div', 'sh-row', p); r.style.alignItems = 'flex-start'; r.style.flex = '1 1 auto';
      r.appendChild(t); t.style.alignSelf = 'stretch';
      var bs = el('div', 'cp-col', r);
      bs.appendChild(button('Add...', function () { dialog.error('ODBC Data Source Administrator', 'No ODBC drivers that can make a data source are installed.'); }));
      bs.appendChild(dis(button('Remove', null))); bs.appendChild(dis(button('Configure...', null)));
      var g = group('', p); g.querySelector('legend').remove();
      lead(ICON + 'odbc32.png', 'An ODBC ' + what + ' data source stores information about how to connect to the indicated data provider.', g);
    }
    return C.sheet({ id: 'odbcad', title: 'ODBC Data Source Administrator', icon: D, w: 470, h: 400, pages: [
      ['User DSN', function (p) { dsn(p, 'User'); }],
      ['System DSN', function (p) { dsn(p, 'System'); }],
      ['File DSN', function (p) { dsn(p, 'File'); }],
      ['Drivers', function (p) {
        p.appendChild(text('ODBC Drivers that are installed on your system:'));
        var t = C.table(['Name', 'Version', 'Company', 'File'], [170, 70, 120, 60], [['CT Text Driver (*.txt; *.csv)', '4.00.4403.02', C.OS.maker, 'ODBCJT32.DLL']].map(function (r) { return { cols: r }; }));
        t.style.flex = '1 1 auto'; p.appendChild(t);
      }],
      ['Tracing', function (p) {
        var g = group('When to trace', p);
        var c = C.controls({ t: 'stop' }, function () { });
        c.radios('t', [['stop', 'Don\'t trace'], ['all', 'All the time'], ['once', 'One-time only']]).forEach(function (r) { g.appendChild(r); });
        p.appendChild(text('Log file Path:')); p.appendChild(ui.field('C:\\SQL.LOG'));
      }],
      ['Connection Pooling', function (p) {
        p.appendChild(text('Connection Pooling Timeout:'));
        var t = C.table(['Name', 'Pool Timeout'], [250, 90], [{ cols: ['CT Text Driver (*.txt; *.csv)', '<not pooled>'] }]); t.style.flex = '1 1 auto'; p.appendChild(t);
      }],
      ['About', function (p) {
        p.appendChild(text('ODBC Core Components:'));
        var t = C.table(['Description', 'Version', 'File'], [200, 80, 100], [['ODBC Driver Manager', '3.520.4403.2', 'ODBC32.DLL'],
          ['ODBC Administrator', '3.520.4403.2', 'ODBCAD32.EXE'], ['ODBC Control Panel', '3.520.4403.2', 'ODBCCP32.CPL']].map(function (r) { return { cols: r }; }));
        t.style.flex = '1 1 auto'; p.appendChild(t);
      }]
    ] });
  }
  /* the telnet server's own text menu, in a console window */
  function telnetAdmin() {
    var have = WM.find('tlntadmn'); if (have) { WM.focus(have); return have; }
    var MENU = 'Select one of the following options:\n0) Quit this application\n1) List the current users\n2) Terminate a user session ...\n' +
               '3) Display / change registry settings ...\n4) Start Service\n5) Stop Service\n\nType an option number [0 - 5] to select that option: ';
    return WM.open({ id: 'tlntadmn', title: 'Telnet Server Administration', icon: ICON + 'cmd16.png', width: 520, height: 330,
      build: function (body, win) {
        var t = el('textarea', 'cp-console', body); t.spellcheck = false; t.readOnly = false;
        var running = false;
        t.value = C.OS.name + '\nTelnet Server Admin\n\n' + MENU;
        var start = t.value.length;
        t.addEventListener('keydown', function (e) {
          e.stopPropagation();
          if (t.selectionStart < start && e.key.length === 1) { e.preventDefault(); return; }
          if (e.key === 'Backspace' && t.selectionStart <= start) { e.preventDefault(); return; }
          if (e.key !== 'Enter') return;
          e.preventDefault();
          var a = t.value.slice(start).trim(), out = '\n';
          if (a === '0') { WM.close(win); return; }
          if (a === '1') out += '\nThere are no users connected.\n';
          else if (a === '4') { out += running ? '\nThe Telnet service is already running.\n' : '\nThe Telnet service was started successfully.\n'; running = true; }
          else if (a === '5') { out += running ? '\nThe Telnet service was stopped successfully.\n' : '\nThe Telnet service is not started.\n'; running = false; }
          else if (a === '2' || a === '3') out += '\nThere are no users connected.\n';
          else out += '\nInvalid option.\n';
          t.value += out + '\n' + MENU;
          start = t.value.length;
          t.scrollTop = t.scrollHeight;
        });
        setTimeout(function () { t.focus(); t.selectionStart = t.selectionEnd = t.value.length; }, 30);
      } });
  }

  var TOOLS = [['Component Services', 'comsvc', function () {
                  return mmc('comexp', 'Component Services', ICON + 'comsvc16.png', { label: 'Console Root', icon: ICON + 'folder16.png', kids: [
                    { label: 'Component Services', icon: ICON + 'comsvc16.png', kids: [{ label: 'Computers', icon: ICON + 'folder16.png', kids: [
                      { label: 'My Computer', icon: ICON + 'my-computer16.png', kids: [{ label: 'COM+ Applications', icon: ICON + 'folder16.png',
                        cols: ['Name'], widths: [300], rows: [['COM+ Utilities'], ['IIS Utilities'], ['System Application']] },
                        { label: 'Distributed Transaction Coordinator', icon: ICON + 'folder16.png' }] }] }] },
                    eventsNode(), servicesNode()] });
                }],
               ['Computer Management', 'compmgmt', function () { return computerManagement(); }],
               ['Data Sources (ODBC)', 'odbc', odbc],
               ['Event Viewer', 'eventlog', function () { var n = eventsNode(); n.label = 'Event Viewer (Local)'; return mmc('eventvwr', 'Event Viewer', ICON + 'eventlog16.png', n); }],
               ['Local Security Policy', 'secpol', securityPolicy],
               ['Performance', 'perf', function () {
                  return mmc('perfmon', 'Performance', ICON + 'perf16.png', { label: 'Console Root', icon: ICON + 'folder16.png', kids: [
                    { label: 'System Monitor', icon: ICON + 'perf16.png', empty: 'No counters are being displayed. To add counters, click the Add button on the System Monitor toolbar.' },
                    { label: 'Performance Logs and Alerts', icon: ICON + 'perf16.png', kids: [{ label: 'Counter Logs', icon: ICON + 'perf16.png' },
                      { label: 'Trace Logs', icon: ICON + 'perf16.png' }, { label: 'Alerts', icon: ICON + 'perf16.png' }] }] }, [0]);
                }],
               ['Services', 'services', function () { var n = servicesNode(); n.label = 'Services (Local)'; return mmc('servicesmsc', 'Services', ICON + 'services16.png', n); }],
               ['Telnet Server Administration', 'cmd', telnetAdmin]];

  /* ---------- Printers ---------- */

  var PR = C.settings('printers', { list: [], ports: ['LPT1:', 'LPT2:', 'LPT3:', 'COM1:', 'COM2:', 'COM3:', 'COM4:', 'FILE:'], lptRetry: 90 });
  var jobs = {};
  function printers() { return S.printers.list; }
  function defPrinter() { return printers().filter(function (p) { return p.def; })[0] || printers()[0]; }
  function savePrinters() { C.store('printers'); C.refresh(); }
  function printerItems() {
    var out = [C.item('Add Printer', ICON + 'addprinter16.png', ICON + 'addprinter32.png', function () { return addPrinter(); },
                      { tip: 'Starts the Add Printer Wizard, which helps you install a printer.' })];
    printers().forEach(function (p) {
      out.push(C.item(p.name, ICON + 'printer16.png', ICON + 'printer32.png', function () { return queue(p.name); }, {
        tip: 'Documents: ' + (jobs[p.name] || []).length + '\nStatus: ' + ((jobs[p.name] || []).length ? 'Error' : 'Ready') + '\nModel: ' + p.model,
        menu: function () { return printerMenu(p.name); }
      }));
    });
    return out;
  }
  function find(name) { return printers().filter(function (p) { return p.name === name; })[0]; }
  function printerMenu(name) {
    var p = find(name);
    return [{ label: '&Open', bold: true, action: function () { queue(name); } },
            { label: 'Set as De&fault Printer', checked: !!p.def, action: function () { printers().forEach(function (x) { x.def = x === p; }); savePrinters(); } },
            { label: 'Printing Pr&eferences...', action: function () { preferences(name); } },
            { label: 'Pa&use Printing', checked: !!p.paused, action: function () { p.paused = !p.paused; savePrinters(); } },
            { label: 'Cancel All Documents', disabled: !(jobs[name] || []).length, action: function () { jobs[name] = []; C.refresh(); } },
            { label: 'S&haring...', action: function () { printerProps(name, 1); } },
            { label: 'Use Printer Offline', checked: !!p.offline, action: function () { p.offline = !p.offline; savePrinters(); } },
            '-',
            { label: 'Create &Shortcut', action: function () {
              dialog('Shortcut', 'Citrouille cannot create a shortcut here.\n\nDo you want the shortcut to be placed on the desktop instead?',
                     { kind: 'question', buttons: ['Yes', 'No'], onPick: function (a) {
                       if (a === 'Yes') { FS.add(FS.DESKTOP, FS.shortcut(name, 'cpl-printers', ICON + 'printer16.png', ICON + 'printer32.png')); C.refresh(); }
                     } });
            } },
            { label: '&Delete', action: function () {
              dialog('Printers', 'Are you sure you want to delete the printer ' + name + '?', { kind: 'question', buttons: ['Yes', 'No'], onPick: function (a) {
                if (a !== 'Yes') return;
                S.printers.list = printers().filter(function (x) { return x !== p; });
                if (S.printers.list.length && !defPrinter().def) S.printers.list[0].def = true;
                delete jobs[name];
                savePrinters();
              } });
            } },
            '-',
            { label: 'P&roperties', action: function () { printerProps(name, 0); } }];
  }
  function addPrinter(after) {
    var st = { local: true, pnp: true, port: 'LPT1:', model: 'Generic / Text Only', name: '', def: !printers().length, share: false,
               shareName: '', test: true };
    return C.wizard({ id: 'addprinter', title: 'Add Printer Wizard', icon: ICON + 'addprinter16.png', big: ICON + 'addprinter32.png', state: st, pages: [
      { outer: true, title: 'Welcome to the Add Printer Wizard', build: function (h) {
        h.appendChild(text('This wizard helps you install a printer or make printer connections.\n\nTo continue, click Next.'));
      } },
      { title: 'Local or Network Printer', sub: 'Is the printer attached to your computer?', build: function (h) {
        h.appendChild(text('If the printer is directly attached to your computer, click Local printer. If it is attached to another computer, or directly to the network, click Network printer.'));
        var c = C.controls(st, function () { pnp.box.disabled = !st.local; });
        var rs = c.radios('local', [[true, 'Local printer'], [false, 'Network printer']]);
        h.appendChild(rs[0]);
        var pnp = c.check('Automatically detect and install my Plug and Play printer', 'pnp', { indent: 18 }); h.appendChild(pnp);
        h.appendChild(rs[1]);
      }, next: function () {
        if (!st.local) { NETLINK.error('Add Printer Wizard', 'No printers were found on the network.'); return false; }
        return st.pnp ? 'detect' : 'port';
      } },
      { id: 'detect', title: 'New Printer Detection', sub: 'Citrouille is detecting and installing new Plug and Play printers.', build: function (h) {
        h.appendChild(text('The wizard was unable to detect any Plug and Play printers.\n\nTo install a printer manually, click Next.'));
      } },
      { id: 'port', title: 'Select the Printer Port', sub: 'Computers communicate with printers through ports.', build: function (h) {
        h.appendChild(text('Select the port you want your printer to use. If the port is not listed, you can create a new port.'));
        var c = C.controls({ u: 'use' }, function () { });
        var rs = c.radios('u', [['use', 'Use the following port:'], ['new', 'Create a new port:']]);
        h.appendChild(rs[0]);
        var ports = [['LPT1:', 'Printer Port'], ['LPT2:', 'Printer Port'], ['LPT3:', 'Printer Port'], ['COM1:', 'Serial Port'],
                     ['COM2:', 'Serial Port'], ['COM3:', 'Serial Port'], ['COM4:', 'Serial Port'], ['FILE:', 'Print to File']];
        var t = C.table(['Port', 'Description', 'Printer'], [60, 140, 150], ports.map(function (x) { return { cols: [x[0], x[1], ''] }; }),
                        { picked: 0, onPick: function (i) { st.port = ports[i][0]; } });
        t.style.flex = '1 1 auto'; t.style.marginLeft = '18px'; h.appendChild(t);
        var cb = ui.combo([{ value: 'l', label: 'Local Port' }], 'l'); cb.style.width = '160px';
        var r = row(rs[1], spacer(), text('Type:'), cb); h.appendChild(r);
      } },
      { title: 'Add Printer Wizard', sub: 'The manufacturer and model determine which printer to use.', build: function (h) {
        lead(ICON + 'printer32.png', 'Select the manufacturer and model of your printer. If your printer came with an installation disk, click Have Disk. If your printer is not listed, consult your printer documentation for a compatible printer.', h);
        var r = el('div', 'cp-two', h);
        var a = el('div', 'cp-col', r), b = el('div', 'cp-col', r);
        a.appendChild(text('Manufacturers:')); a.appendChild(ui.listBox([{ label: 'Generic' }], { picked: 0 }));
        b.appendChild(text('Printers:')); b.appendChild(ui.listBox([{ label: 'Generic / Text Only' }], { picked: 0 }));
        right(h, button('Tarte Actualisation', actualisation), button('Have Disk...', function () { C.haveDisk(true); }));
      } },
      { title: 'Name Your Printer', sub: 'You must assign a name for this printer.', build: function (h) {
        h.appendChild(text('Supply a name for this printer. Some programs do not support server and printer name combinations of more than 31 characters.'));
        if (!st.name) { st.name = st.model; var n = 2; while (find(st.name)) st.name = st.model + ' (Copy ' + (n++) + ')'; }
        h.appendChild(text('Printer name:'));
        var f = ui.field(st.name); f.addEventListener('input', function () { st.name = f.value; }); h.appendChild(f);
        if (printers().length) {
          h.appendChild(text('Do you want your Tarte-based programs to use this printer as the default printer?'));
          var rs = C.controls(st, function () { }).radios('def', [[true, 'Yes'], [false, 'No']]);
          rs.forEach(function (x) { x.style.paddingLeft = '18px'; h.appendChild(x); });
        }
      }, next: function () {
        st.name = st.name.trim();
        if (!st.name || /[\\,!]/.test(st.name)) { dialog.error('Add Printer Wizard', 'The printer name is invalid.'); return false; }
        if (find(st.name)) { dialog.error('Add Printer Wizard', 'A printer named ' + st.name + ' already exists. Type a different name.'); return false; }
      } },
      { title: 'Printer Sharing', sub: 'You can share this printer with other network users.', build: function (h) {
        h.appendChild(text('Indicate whether you want this printer to be available to other users. If you share this printer, you must provide a share name.'));
        var c = C.controls(st, function () { });
        var rs = c.radios('share', [[false, 'Do not share this printer'], [true, 'Share as:']]);
        h.appendChild(rs[0]);
        if (!st.shareName) st.shareName = st.name.replace(/[^A-Za-z0-9]/g, '').slice(0, 8);
        h.appendChild(row(rs[1], c.field('shareName', 160)));
      } },
      { title: 'Print Test Page', sub: 'To confirm that the printer is installed properly, you can print a test page.', build: function (h) {
        h.appendChild(text('Do you want to print a test page?'));
        C.controls(st, function () { }).radios('test', [[true, 'Yes'], [false, 'No']]).forEach(function (x) { x.style.paddingLeft = '18px'; h.appendChild(x); });
      } },
      { outer: true, title: 'Completing the Add Printer Wizard', build: function (h) {
        h.appendChild(text('You have successfully completed the Add Printer Wizard.\n\nYou specified the following printer settings:'));
        var t = text('Name:\t\t' + st.name + '\nShare name:\t' + (st.share ? st.shareName : '<Not Shared>') + '\nPort:\t\t' + st.port +
                     '\nModel:\t\t' + st.model + '\nDefault:\t\t' + (st.def ? 'Yes' : 'No') + '\nTest page:\t' + (st.test ? 'Yes' : 'No'));
        t.classList.add('cp-summary'); h.appendChild(t);
        h.appendChild(text('To close this wizard, click Finish.'));
      } }
    ], finish: function () {
      if (st.def) printers().forEach(function (x) { x.def = false; });
      printers().push({ name: st.name, port: st.port, model: st.model, def: st.def || !printers().length, share: st.share ? st.shareName : '' });
      savePrinters();
      if (st.test) setTimeout(function () {
        send(st.name, 'Test Page');
        dialog(st.name, 'A test page is now being sent to the printer. Depending on the speed of your printer, it may take a minute or two before the page is printed.\n\nThe test page briefly demonstrates the printer\'s ability to print graphics and text, and it provides technical information about the printer driver.',
               { buttons: ['OK', 'Troubleshoot'], width: 420, onPick: function (a) { if (a === 'Troubleshoot') HELP.open(); } });
      }, 50);
      if (after) after();
    } });
  }

  /* A job goes into the printer's queue and stays there: nothing is attached to the
     port, so writing to it fails the way it fails on a real machine. */
  function send(name, doc) {
    var p = find(name); if (!p) return;
    (jobs[name] = jobs[name] || []).push({ doc: doc, at: nowTime() + '  ' + today(), owner: OWNER });
    C.refresh();
    if (p.paused || p.offline) return;
    setTimeout(function () {
      if (!(jobs[name] || []).length) return;
      dialog.error('Printers Folder', 'There was an error writing to ' + p.port + ' for the document ' + doc + ': The device is not connected.\n\nDo you want to retry or cancel the job?',
                   { buttons: ['Retry', 'Cancel'], width: 420, onPick: function (a) {
                     var q = jobs[name] || [];
                     if (a === 'Cancel') { q.shift(); C.refresh(); }
                     else { var j = q.shift(); C.refresh(); if (j) send(name, j.doc); }
                   } });
    }, 1500);
  }
  function queue(name) {
    var id = 'prqueue:' + name, have = WM.find(id);
    if (have) { WM.restore(have); WM.focus(have); return have; }
    return WM.open({ id: id, title: name, icon: ICON + 'printer16.png', width: 520, height: 220, minWidth: 300, minHeight: 120,
      menu: [{ label: '&Printer', items: function () { return printerMenu(name).filter(function (x) { return x === '-' || !/Open|Shortcut/.test(x.label); }); } },
             { label: '&Document', items: function () { return [{ label: '&Pause', disabled: true }, { label: '&Resume', disabled: true },
                                                                 { label: 'Res&tart', disabled: true }, { label: '&Cancel', disabled: !(jobs[name] || []).length,
                                                                   action: function () { (jobs[name] || []).shift(); C.refresh(); } }, '-',
                                                                 { label: 'P&roperties', disabled: true }]; } },
             { label: '&View', items: function () { return [{ label: '&Status Bar', checked: true }, '-', { label: '&Refresh', action: function () { draw(); } }]; } },
             { label: '&Help', items: function () { return [{ label: '&Help Topics', action: function () { HELP.open(); } }]; } }],
      build: function (body, win) {
        var w = el('div', 'cp-queue', body);
        var t = C.table(['Document Name', 'Status', 'Owner', 'Pages', 'Size', 'Submitted', 'Port'], [130, 80, 90, 40, 40, 110, 50], []);
        w.appendChild(t);
        var sb = el('div', 'statusbar', body); var s = el('span', 'grow', sb);
        function draw() {
          var q = jobs[name] || [], p = find(name);
          t.list.redraw(q.map(function (j, i) { return { icon: ICON + 'file-text16.png', cols: [j.doc, i === 0 && p && !p.paused && !p.offline ? 'Error - Printing' : '', j.owner, '1', '1 KB', j.at, p ? p.port : ''] }; }));
          s.textContent = q.length + ' document(s) in queue';
          if (!p && win.el.isConnected) WM.close(win);
        }
        draw();
        EXPLORERS.onChange(function () { if (win.el.isConnected) draw(); });
      } });
  }
  /* the Add Printer Driver Wizard: the one driver the machine has, put in again */
  function newDriver() {
    C.wizard({ id: 'adddrv', title: 'Add Printer Driver Wizard', icon: ICON + 'printer16.png', big: ICON + 'printer32.png', pages: [
      { outer: true, title: 'Welcome to the Add Printer Driver Wizard', build: function (h) {
        h.appendChild(text('This wizard helps you install a printer driver.\n\nTo continue, click Next.'));
      } },
      { title: 'Printer Driver Selection', sub: 'Select the manufacturer and model of your printer.', build: function (h) {
        var r = el('div', 'cp-two', h);
        var a = el('div', 'cp-col', r), b = el('div', 'cp-col', r);
        a.appendChild(text('Manufacturers:')); a.appendChild(ui.listBox([{ label: 'Generic' }], { picked: 0 }));
        b.appendChild(text('Printers:')); b.appendChild(ui.listBox([{ label: 'Generic / Text Only' }], { picked: 0 }));
        right(h, button('Have Disk...', function () { C.haveDisk(true); }));
      } },
      { outer: true, last: true, title: 'Completing the Add Printer Driver Wizard', build: function (h) {
        h.appendChild(text('You have successfully completed the Add Printer Driver Wizard. You specified the following printer driver settings:\n\n' +
                           'Manufacturer:\tGeneric\nModel:\tGeneric / Text Only\n\nTo close this wizard, click Finish.'));
      } }
    ] });
  }
  function preferences(name) {
    C.small('prpref:' + name, name + ' Printing Preferences', ICON + 'printer16.png', 360, 380, function (d) {
      ui.tabs(d, [{ label: 'Layout', build: function (p) {
        var c = C.controls({ o: 'portrait', order: 'front', pages: '1' }, function () { });
        var g = group('Orientation', p); c.radios('o', [['portrait', 'Portrait'], ['landscape', 'Landscape']]).forEach(function (r) { g.appendChild(r); });
        var g2 = group('Page Order', p); c.radios('order', [['front', 'Front to Back'], ['back', 'Back to Front']]).forEach(function (r) { g2.appendChild(r); });
        p.appendChild(row(text('Pages Per Sheet:'), c.combo('pages', ['1', '2', '4', '6', '9', '16'], 60)));
        right(p, button('Advanced...', function () {
          var pr = find(name) || {}, q = { paper: pr.paper || 'Letter', copies: pr.copies || 1 };
          C.small('pradv:' + name, 'Generic / Text Only Advanced Options', ICON + 'printer16.png', 340, 210, function (d) {
            var cc = C.controls(q, function () { });
            var g = group('Paper/Output', d);
            g.appendChild(row(text('Paper Size:'), spacer(), cc.combo('paper', ['Letter', 'Legal', 'A4', 'A5', 'B5 (JIS)', 'Executive'], 130)));
            g.appendChild(row(text('Copy Count:'), spacer(), cc.spin('copies', 1, 999, 40)));
          }, function () { pr.paper = q.paper; pr.copies = q.copies; C.store('printers'); });
        }));
      } }, { label: 'Paper/Quality', build: function (p) {
        var g = group('Tray Selection', p);
        g.appendChild(row(text('Paper Source:'), ui.combo([{ value: 'a', label: 'Automatically Select' }], 'a')));
      } }]);
    });
  }
  function printerProps(name, start) {
    var p = find(name); if (!p) return;
    var o = { name: p.name, share: !!p.share, shareName: p.share || '', location: p.location || '', comment: p.comment || '', port: p.port,
              always: true, priority: 1 };
    C.box && 0;
    box('prprops:' + name, name + ' Properties', ICON + 'printer16.png', 404, 448, function (d, win) {
      var c = C.controls(o, function () { });
      var pg = ui.tabs(d, [
        { label: 'General', build: function (pp) {
          var r = el('div', 'cp-lead', pp); r.appendChild(img(ICON + 'printer32.png')); var nf = c.field('name'); nf.classList.add('sh-grow'); r.appendChild(nf);
          pp.appendChild(row(text('Location:'), (function () { var f = c.field('location'); f.classList.add('sh-grow'); return f; })()));
          pp.appendChild(text('Comment:'));
          var cm = el('textarea', 'w2k-field cp-comment', pp); cm.value = o.comment; cm.oninput = function () { o.comment = cm.value; };
          pp.appendChild(text('Model:\t' + p.model));
          var g = group('Features', pp);
          g.appendChild(text('Colour: No\nDouble-sided: No\nStaple: No\nSpeed: Unknown\nMaximum resolution: Unknown'));
          right(pp, button('Printing Preferences...', function () { preferences(name); }), button('Print Test Page', function () { send(name, 'Test Page'); }));
        } },
        { label: 'Sharing', build: function (pp) {
          lead(ICON + 'printer32.png', name, pp);
          pp.appendChild(text('You can share this printer with other users on your network. To enable sharing for this printer, click Shared as.'));
          var rs = c.radios('share', [[false, 'Not shared'], [true, 'Shared as:']]);
          pp.appendChild(rs[0]); pp.appendChild(row(rs[1], c.field('shareName', 160)));
        } },
        { label: 'Ports', build: function (pp) {
          lead(ICON + 'printer32.png', name, pp);
          pp.appendChild(text('Print to the following port(s). Documents will print to the first free checked port.'));
          var l = el('div', 'sh-list cp-comps', pp), sel = o.port;
          function kind(x) { return x === 'FILE:' ? 'Print to File' : /^LPT/.test(x) ? 'Printer Port' : /^COM/.test(x) ? 'Serial Port' : 'Local Port'; }
          function draw() {
            l.innerHTML = '';
            S.printers.ports.forEach(function (x) {
              var r = el('label', 'sh-row', l); var b = el('input', null, r); b.type = 'radio'; b.name = 'prport' + name; b.checked = o.port === x;
              b.onchange = function () { o.port = x; sel = x; };
              r.onmousedown = function () { sel = x; };
              r.appendChild(document.createTextNode(x + '\t' + kind(x)));
            });
          }
          draw();
          /* Add Port... adds a local port, Delete Port takes one away unless a printer uses
             it, and Configure Port... has each kind of port's settings */
          right(pp, button('Add Port...', function () {
            var at = 0, types = ['Local Port', 'Standard TCP/IP Port'];
            C.small('prports', 'Printer Ports', ICON + 'printer16.png', 300, 220, function (d) {
              d.appendChild(text('Available port types:'));
              var tl = ui.listBox(types.map(function (x) { return { label: x }; }), { picked: 0, onPick: function (i) { at = i; } }); tl.style.flex = '1 1 auto'; d.appendChild(tl);
            }, function () {
              if (at === 1) { NETLINK.error('Add Standard TCP/IP Printer Port Wizard', 'The device could not be found. Check that it is turned on and that its address is correct.'); return false; }
              var q = { n: '' };
              C.small('portname', 'Port Name', ICON + 'printer16.png', 300, 130, function (d) {
                d.appendChild(text('Enter a port name:'));
                var f = C.controls(q, function () { }).field('n'); f.classList.add('sh-grow'); d.appendChild(f);
              }, function () {
                var n = String(q.n).replace(/^\s+|\s+$/g, '');
                if (!n) return false;
                if (S.printers.ports.some(function (x) { return x.toLowerCase() === n.toLowerCase(); })) { dialog.error('Port Name', 'The port already exists.'); return false; }
                S.printers.ports.push(n); C.store('printers'); draw();
              });
            });
          }), button('Delete Port', function () {
            if (!sel) return;
            if (S.printers.list.some(function (pr) { return pr.port === sel; }) || o.port === sel) { dialog.error('Printer Ports', 'The requested resource is in use.'); return; }
            dialog('Printer Ports', 'Are you sure you want to delete this port?', { kind: 'question', buttons: ['Yes', 'No'], onPick: function (a) {
              if (a !== 'Yes') return;
              S.printers.ports = S.printers.ports.filter(function (x) { return x !== sel; }); C.store('printers'); sel = o.port; draw();
            } });
          }), button('Configure Port...', function () {
            if (!sel) return;
            if (/^LPT/.test(sel)) {
              var q = { s: S.printers.lptRetry };
              C.small('lptcfg', 'Configure LPT Port', ICON + 'printer16.png', 300, 140, function (d) {
                var g = group('Timeout (seconds)', d);
                g.appendChild(row(text('Transmission Retry:'), C.controls(q, function () { }).spin('s', 1, 999, 40)));
              }, function () { S.printers.lptRetry = q.s; C.store('printers'); });
            } else if (/^COM/.test(sel)) {
              var k = 'com' + sel.charAt(3), s = PR[k] || { bps: '9600', data: '8', parity: 'None', stop: '1', flow: 'None' };
              C.small('comcfg', 'Port Settings', ICON + 'printer16.png', 300, 230, function (d) {
                var cc = C.controls(s, function () { });
                [['Bits per second:', 'bps', ['110', '300', '1200', '2400', '4800', '9600', '19200', '38400', '57600', '115200']],
                 ['Data bits:', 'data', ['5', '6', '7', '8']], ['Parity:', 'parity', ['Even', 'Odd', 'None', 'Mark', 'Space']],
                 ['Stop bits:', 'stop', ['1', '1.5', '2']], ['Flow control:', 'flow', ['Xon / Xoff', 'Hardware', 'None']]].forEach(function (x) {
                  d.appendChild(row(text(x[0]), spacer(), cc.combo(x[1], x[2], 110)));
                });
              }, function () { PR[k] = s; C.store('printers'); });
            } else dialog.quiet('Printer Ports', 'There is nothing to configure for this port.');
          }));
        } },
        { label: 'Advanced', build: function (pp) {
          var rs = c.radios('always', [[true, 'Always available'], [false, 'Available from']]);
          pp.appendChild(rs[0]); pp.appendChild(rs[1]);
          pp.appendChild(row(text('Priority:'), c.spin('priority', 1, 99, 36)));
          pp.appendChild(row(text('Driver:'), ui.combo([{ value: 'g', label: p.model }], 'g'), button('New Driver...', newDriver)));
          var g = group('', pp); g.querySelector('legend').remove();
          C.controls({ sp: 'spool', start: 'after' }, function () { }).radios('sp', [['spool', 'Spool print documents so program finishes printing faster'],
                                                                                    ['direct', 'Print directly to the printer']]).forEach(function (r) { g.appendChild(r); });
        } }
      ]);
      if (start) pg.show(start);
      function apply() {
        if (o.name !== p.name && find(o.name)) { dialog.error('Printers', 'A printer named ' + o.name + ' already exists.'); return false; }
        if (o.name !== p.name) { jobs[o.name] = jobs[p.name]; delete jobs[p.name]; }
        p.name = o.name.trim() || p.name; p.share = o.share ? o.shareName : ''; p.location = o.location; p.comment = o.comment; p.port = o.port;
        savePrinters();
      }
      d.appendChild(btnRow(button('OK', function () { if (apply() !== false) WM.close(win); }), button('Cancel', function () { WM.close(win); }),
                           button('Apply', apply)));
    });
  }

  /* The Print box the programs give once a printer is installed, and Page Setup. With
     no printer they still say a printer has to be installed first. */
  function printDialog(app) {
    var doc = (WM.focused && WM.focused.title) || app;
    var st = { printer: defPrinter().name, range: 'all', copies: 1, collate: true, file: false };
    box('printdlg', 'Print', ICON + 'printer16.png', 459, 404, function (d, win) {
      ui.tabs(d, [{ label: 'General', build: function (p) {
        var g = group('Select Printer', p);
        var l = el('div', 'sh-list cp-icons cp-prsel', g);
        var info = text('');
        function draw() {
          l.innerHTML = '';
          [{ name: 'Add Printer', add: true }].concat(printers()).forEach(function (x) {
            var b = el('div', 'cp-icon' + (x.name === st.printer ? ' sel' : ''), l);
            b.appendChild(img(ICON + (x.add ? 'addprinter32.png' : 'printer32.png'), 'pxm'));
            el('span', 'pxc', b).textContent = x.name;
            b.onmousedown = function () { if (x.add) return; st.printer = x.name; draw(); };
            b.ondblclick = function () { if (x.add) addPrinter(draw); };
          });
          var q = (jobs[st.printer] || []).length;
          info.textContent = 'Status:\t' + (q ? 'Error' : 'Ready') + '\nLocation:\t' + (find(st.printer).location || '') + '\nComment:\t' + (find(st.printer).comment || '');
        }
        var c = C.controls(st, function () { });
        var r = el('div', 'sh-row', g); r.style.alignItems = 'flex-start'; r.appendChild(info); info.style.flex = '1 1 auto';
        var rc = el('div', 'cp-col', r);
        rc.appendChild(c.check('Print to file', 'file'));
        rc.appendChild(button('Preferences', function () { preferences(st.printer); }));
        g.appendChild(right(g, button('Find Printer...', function () { NETLINK.error('Find Printers', 'No printers were found on the network.'); })));
        draw();
        var r2 = el('div', 'cp-two', p);
        var pr = group('Page Range', r2);
        var rs = c.radios('range', [['all', 'All'], ['sel', 'Selection'], ['cur', 'Current Page'], ['pages', 'Pages:']]);
        pr.appendChild(rs[0]); pr.appendChild(row(rs[1], rs[2])); pr.appendChild(row(rs[3], ui.field('')));
        pr.appendChild(text('Enter either a single page number or a single page range. For example, 5-12'));
        var cg = el('div', 'cp-col', r2);
        cg.appendChild(row(text('Number of copies:'), c.spin('copies', 1, 9999, 40)));
        cg.appendChild(c.check('Collate', 'collate'));
      } }]);
      var go = button('Print', function () {
        WM.close(win);
        for (var i = 0; i < Math.min(st.copies, 3); i++) send(st.printer, doc);
      });
      d.appendChild(btnRow(go, button('Cancel', function () { WM.close(win); }), dis(button('Apply', null))));
      win.defButton = go;
    });
  }
  function pageSetup(app) {
    var st = { size: 'A4', source: 'auto', orient: 'portrait', l: '20', r: '20', t: '25', b: '25' };
    C.small('pagesetup', 'Page Setup', ICON + 'printer16.png', 426, 380, function (d) {
      var c = C.controls(st, function () { });
      var pv = el('div', 'cp-paper', d); el('div', null, pv);
      var g = group('Paper', d);
      g.appendChild(row(text('Size:'), c.combo('size', ['A4', 'A5', 'Letter', 'Legal'], 220)));
      g.appendChild(row(text('Source:'), c.combo('source', [['auto', 'Automatically Select']], 220)));
      var r = el('div', 'cp-two', d);
      var o = group('Orientation', r); c.radios('orient', [['portrait', 'Portrait'], ['landscape', 'Landscape']]).forEach(function (x) { o.appendChild(x); });
      var m = group('Margins (millimeters)', r);
      m.appendChild(row(text('Left:'), c.field('l', 36), text('Right:'), c.field('r', 36)));
      m.appendChild(row(text('Top:'), c.field('t', 36), text('Bottom:'), c.field('b', 36)));
      if (app === 'Notepad') {
        d.appendChild(row(text('Header:'), ui.field(LANG.coded('&f')))); d.appendChild(row(text('Footer:'), ui.field(LANG.coded('Page &p'))));
      }
    }, null, [button('Printer...', function () { printDialog(app); })]);
  }
  /* what APPS.noPrinter asks: true when there is a printer and this has answered */
  C.printTo = function (app, what) {
    if (!printers().length) return false;
    if (what === 'setup') pageSetup(app); else printDialog(app);
    return true;
  };
  C.printers = printers;

  /* ---------- Network and Dial-up Connections ---------- */

  var NET = C.settings('network', { name: 'Local Area Connection', off: false, ip: 'auto', addr: '', mask: '', gw: '', dns: 'auto',
                                    dns1: '', dns2: '', show: false, client: true, share: true, tcp: true,
                                    adv: { metric: true, append: true, register: true, suffixReg: false, lmhosts: true, netbios: 'default' } });
  function lanStatus() { return S.network.off ? 'Disabled' : 'Connected'; }
  function lanIcon() { return ICON + (S.network.off ? 'lan-unplugged16.png' : 'lan16.png'); }

  /* The connection carries Citrouille Search's pages: how long it has been up, and the
     packets they would have been, for its Status box. Disabled, no page can be fetched. */
  var link = { since: Date.now(), sent: 0, received: 0 };
  window.NETLINK = {
    online: function () { return !S.network.off; },
    /* what something that looks for another computer says: online says what went wrong
       with the connection up; with it disabled the computer is not on a network at all */
    error: function (title, online) {
      dialog.error(title, S.network.off ? 'The computer is not connected to a network. Check that the network cable is plugged in, and then try again.' : online);
    },
    fetched: function (bytes) {
      var packets = Math.ceil(bytes / 1460) + 2;
      link.received += packets;
      link.sent += Math.ceil(packets / 2) + 2;
    }
  };
  function setLan(off) {
    var n = S.network;
    if (n.off === off) return;
    n.off = off;
    C.store('network');
    lanChanged(!off);
  }
  /* after the connection is turned on or off, or its settings are applied */
  var wasOff = S.network.off;
  function lanChanged() {
    var off = S.network.off, w = WM.find('lanstatus');
    if (wasOff && !off) { link.since = Date.now(); link.sent = 0; link.received = 0; }
    wasOff = off;
    if (off && w) WM.close(w);
    trayLan();
    C.refresh();
  }
  /* "Show icon in taskbar when connected": a double click opens Status */
  function trayLan() {
    var n = S.network, b = document.getElementById('traylan');
    if (n.off || !n.show) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement('button');
      b.id = 'traylan';
      var vol = document.getElementById('trayvol');
      vol.parentNode.insertBefore(b, vol);
      b.ondblclick = function () { lanStatusBox(); };
      b.oncontextmenu = function (e) {
        e.preventDefault(); e.stopPropagation();
        var r = document.getElementById('screen').getBoundingClientRect(), k = WM.screenScale();
        Menu.show(Math.round((e.clientX - r.left) / k), Math.round((e.clientY - r.top) / k) - 44, [
          { label: 'Disa&ble', action: function () { setLan(true); } },
          { label: 'Stat&us', bold: true, action: lanStatusBox }]);
      };
    }
    b.setAttribute('data-tip', n.name);
  }
  function lanStatusBox() {
    ui.box('lanstatus', S.network.name + ' Status', ICON + 'lan16.png', 320, 276, function (d, win) {
      var g = group('Connection', d), up = text(''), sent = text(''), got = text('');
      function line(parent, label, value) {
        var l = text(label); l.style.width = '90px';
        parent.appendChild(row(l, spacer(), value));
      }
      line(g, 'Status:', text('Connected'));
      line(g, 'Duration:', up);
      line(g, 'Speed:', text('100.0 Mbps'));
      var g2 = group('Activity', d);
      var head = row(text('Sent'), spacer(), img(ICON + 'lan32.png'), spacer(), text('Received'));
      g2.appendChild(head);
      g2.appendChild(row(sent, spacer(), text('Packets:'), spacer(), got));
      function two(n) { return (n < 10 ? '0' : '') + n; }
      function tick() {
        var s = Math.floor((Date.now() - link.since) / 1000);
        LANG.put(up, two(Math.floor(s / 3600)) + ':' + two(Math.floor(s / 60) % 60) + ':' + two(s % 60));
        LANG.put(sent, String(link.sent));
        LANG.put(got, String(link.received));
      }
      tick();
      var timer = setInterval(function () { if (!d.isConnected) clearInterval(timer); else tick(); }, 1000);
      d.appendChild(ui.btnRow(button('Properties', function () { lanProps(); }), button('Disable', function () { setLan(true); }),
                              button('Close', function () { WM.close(win); })));
    });
  }
  trayLan();
  function netItems() {
    var n = S.network;
    return [C.item('Make New Connection', ICON + 'netwiz16.png', ICON + 'netwiz32.png', function () { return newConnection(); },
                   { tip: 'Connects to another computer, to the Internet, or to a private network.' }),
            /* a double click opens Status, or turns a disabled connection back on */
            C.item(n.name, lanIcon(), ICON + 'lan32.png', function () { return n.off ? setLan(false) : lanStatusBox(); }, {
              typeText: 'LAN Connection', tip: 'Type: LAN Connection\nStatus: ' + lanStatus() + '\n' + ADAPTER,
              menu: function () {
                return [{ label: 'Stat&us', disabled: n.off, action: lanStatusBox },
                        { label: n.off ? 'En&able' : 'Disa&ble', action: function () { setLan(!n.off); } },
                        '-', { label: 'Create &Shortcut', action: function () {
                          FS.add(FS.DESKTOP, FS.shortcut(n.name, 'cpl-network', lanIcon(), ICON + 'lan32.png')); C.refresh(); } },
                        { label: '&Delete', disabled: true }, { label: 'Rena&me', action: renameLan }, '-',
                        { label: 'P&roperties', bold: true, action: lanProps }];
              } })];
  }
  function renameLan() {
    var n = S.network;
    C.small('lanren', 'Rename', ICON + 'lan-unplugged16.png', 300, 120, function (d) {
      d.appendChild(text('Connection name:'));
      var f = ui.field(n.name); f.id = 'lanrenf'; d.appendChild(f);
    }, function (w) {
      var v = w.el.querySelector('#lanrenf').value.trim();
      if (!v || /[\\\/:*?"<>|]/.test(v)) { dialog.error('Rename', 'A connection name cannot contain any of the following characters:\n\\ / : * ? " < > |'); return false; }
      n.name = v; C.store('network'); lanChanged();
    });
  }
  function lanProps() {
    var v = C.copy(S.network);
    return C.sheet({ id: 'lanprops', title: v.name + ' Properties', icon: ICON + 'lan-unplugged16.png', w: 367, h: 430, key: 'network', apply: lanChanged, pages: [
      ['General', function (p, c, vv, win) {
        p.appendChild(text('Connect using:'));
        var a = el('div', 'cp-adapter', p); a.appendChild(img(ICON + 'hardware16.png')); el('span', 'sh-grow', a).textContent = ADAPTER;
        right(p, button('Configure...', function () { C.deviceProps([ADAPTER, 'Network adapters', 'PCI bus 0, device 9, function 0']); }));
        p.appendChild(text('Components checked are used by this connection:'));
        var l = el('div', 'sh-list cp-comps', p), desc = text('');
        var COMP = [['client', 'Client for Citrouille Networks', 'Allows your computer to access resources on a Citrouille network.'],
                    ['share', 'File and Printer Sharing for Citrouille Networks', 'Allows other computers to access resources on your computer using a Citrouille network.'],
                    ['tcp', 'Internet Protocol (TCP/IP)', 'Transmission Control Protocol/Internet Protocol. The default wide area network protocol that provides communication across diverse interconnected networks.']];
        var at = 2;
        COMP.forEach(function (x, i) {
          var r = el('label', 'sh-row' + (i === at ? ' sel' : ''), l);
          var b = el('input', null, r); b.type = 'checkbox'; b.checked = !!vv[x[0]];
          b.onchange = function () { vv[x[0]] = b.checked; win.cp.changed(); };
          r.appendChild(img(ICON + (i === 2 ? 'netproto16.png' : 'lan16.png')));
          el('span', null, r).textContent = x[1];
          r.onmousedown = function () { l.querySelectorAll('.sh-row').forEach(function (y) { y.classList.remove('sel'); }); r.classList.add('sel'); at = i; desc.textContent = x[2]; };
        });
        desc.textContent = COMP[at][2];
        right(p, button('Install...', function () { dialog.quiet('Select Network Component Type', 'All the network components on this machine are installed.'); }),
              dis(button('Uninstall', null)), button('Properties', function () { if (at === 2) tcpip(vv, win); }));
        var g = group('Description', p); g.appendChild(desc);
        p.appendChild(c.check('Show icon in taskbar when connected', 'show'));
      }]
    ] });
  }
  /* Advanced TCP/IP Settings: its four tabs' settings, kept with the connection */
  function tcpipAdvanced(o) {
    var a = C.copy(o.adv || S.network.adv);
    C.small('tcpipadv', 'Advanced TCP/IP Settings', ICON + 'netproto16.png', 404, 448, function (d) {
      var c = C.controls(a, function () { });
      ui.tabs(d, [{ label: 'IP Settings', build: function (p) {
        p.appendChild(text('IP addresses'));
        var t = C.table(['IP address', 'Subnet mask'], [180, 180], [{ cols: [o.ip === 'auto' ? 'DHCP Enabled' : o.addr, o.ip === 'auto' ? '' : o.mask] }]);
        t.style.flex = '0 0 70px'; p.appendChild(t);
        p.appendChild(text('Default gateways:'));
        var t2 = C.table(['Gateway', 'Metric'], [180, 180], o.ip !== 'auto' && o.gw ? [{ cols: [o.gw, 'Automatic'] }] : []);
        t2.style.flex = '0 0 70px'; p.appendChild(t2);
        p.appendChild(c.check('Automatic metric', 'metric'));
      } }, { label: 'DNS', build: function (p) {
        p.appendChild(text('DNS server addresses, in order of use:'));
        var t = C.table(['Address'], [360], [o.dns1, o.dns2].filter(Boolean).map(function (x) { return { cols: [x] }; })); t.style.flex = '0 0 80px'; p.appendChild(t);
        p.appendChild(text('The following three settings are applied to all connections with TCP/IP enabled. For resolution of unqualified names:'));
        p.appendChild(c.check('Append primary and connection specific DNS suffixes', 'append'));
        p.appendChild(c.check('Register this connection\'s addresses in DNS', 'register'));
        p.appendChild(c.check('Use this connection\'s DNS suffix in DNS registration', 'suffixReg'));
      } }, { label: 'WINS', build: function (p) {
        p.appendChild(text('WINS addresses, in order of use:'));
        var t = C.table(['Address'], [360], []); t.style.flex = '0 0 80px'; p.appendChild(t);
        p.appendChild(c.check('Enable LMHOSTS lookup', 'lmhosts'));
        var g = group('NetBIOS setting', p);
        c.radios('netbios', [['default', 'Default: Use NetBIOS setting from the DHCP server'], ['on', 'Enable NetBIOS over TCP/IP'],
                             ['off', 'Disable NetBIOS over TCP/IP']]).forEach(function (r) { g.appendChild(r); });
      } }, { label: 'Options', build: function (p) {
        p.appendChild(text('Optional settings:'));
        var l = ui.listBox([{ label: 'IP security' }, { label: 'TCP/IP filtering' }], { picked: 0 }); l.style.flex = '1 1 auto'; p.appendChild(l);
      } }]);
    }, function () { o.adv = a; });
  }
  function tcpip(v, sheetWin) {
    var o = C.copy(v);
    C.small('tcpip', 'Internet Protocol (TCP/IP) Properties', ICON + 'netproto16.png', 404, 448, function (d) {
      ui.tabs(d, [{ label: 'General', build: function (p) {
        var c = C.controls(o, function () { sync(); });
        p.appendChild(text('You can get IP settings assigned automatically if your network supports this capability. Otherwise, you need to ask your network administrator for the appropriate IP settings.'));
        var rs = c.radios('ip', [['auto', 'Obtain an IP address automatically'], ['fixed', 'Use the following IP address:']]);
        p.appendChild(rs[0]);
        var g = group('', p); g.querySelector('legend').appendChild(rs[1]);
        var f = [['IP address:', 'addr'], ['Subnet mask:', 'mask'], ['Default gateway:', 'gw']].map(function (x) {
          var fl = c.field(x[1], 130); var r = row(text(x[0]), spacer(), fl); g.appendChild(r); return fl; });
        var ds = c.radios('dns', [['auto', 'Obtain DNS server address automatically'], ['fixed', 'Use the following DNS server addresses:']]);
        p.appendChild(ds[0]);
        var g2 = group('', p); g2.querySelector('legend').appendChild(ds[1]);
        var f2 = [['Preferred DNS server:', 'dns1'], ['Alternate DNS server:', 'dns2']].map(function (x) {
          var fl = c.field(x[1], 130); var r = row(text(x[0]), spacer(), fl); g2.appendChild(r); return fl; });
        right(p, button('Advanced...', function () { tcpipAdvanced(o); }));
        function sync() {
          if (o.ip === 'auto') o.dns = 'auto';
          ds[0].box.disabled = o.ip !== 'auto';
          f.forEach(function (x) { x.disabled = o.ip === 'auto'; });
          f2.forEach(function (x) { x.disabled = o.dns === 'auto'; });
          ds.forEach(function (x) { x.box.checked = o.dns === (x === ds[0] ? 'auto' : 'fixed'); });
        }
        sync();
      } }]);
    }, function () {
      if (o.ip === 'fixed' && !/^\d{1,3}(\.\d{1,3}){3}$/.test(o.addr)) { dialog.error('TCP/IP Error', 'You must enter an IP address.'); return false; }
      Object.keys(o).forEach(function (k) { v[k] = o[k]; });
      sheetWin.cp.changed();
    });
  }
  function newConnection() {
    return C.wizard({ id: 'netwiz', title: 'Network Connection Wizard', icon: ICON + 'netwiz16.png', big: ICON + 'netwiz32.png', state: { kind: 'dialnet' }, pages: [
      { outer: true, title: 'Welcome to the Network Connection Wizard', build: function (h) {
        h.appendChild(text('Using this wizard you can create a connection to other computers and networks, enabling applications such as e-mail, Web browsing, file sharing, and printing.\n\nTo continue, click Next.'));
      } },
      { title: 'Network Connection Type', sub: 'You can choose the type of network connection you want to create, based on your network configuration and your networking needs.', build: function (h, st) {
        var c = C.controls(st, function () { });
        [['dialpriv', 'Dial-up to private network', 'Connect using my phone line (modem or ISDN).'],
         ['dialnet', 'Dial-up to the Internet', 'Connect to the Internet through a phone line (modem or ISDN).'],
         ['vpn', 'Connect to a private network through the Internet', 'Create a Virtual Private Network (VPN) connection or \'tunnel\' through the Internet.'],
         ['incoming', 'Accept incoming connections', 'Let other computers connect to mine by phone line, the Internet, or direct cable.'],
         ['direct', 'Connect directly to another computer', 'Connect using my serial, parallel, or infrared port.']].forEach(function (x) {
          h.appendChild(c.radios('kind', [[x[0], x[1]]])[0]);
          var t = text(x[2]); t.style.paddingLeft = '18px'; h.appendChild(t);
        });
        Array.prototype.forEach.call(h.querySelectorAll('input[type=radio]'), function (r) { r.name = 'netkind'; });
      }, next: function (st) {
        if (st.kind === 'direct' || st.kind === 'incoming') return 'device';
        if (st.kind === 'vpn') NETLINK.error('Network Connection Wizard', 'The server did not respond. Check the host name or IP address of the destination.');
        else dialog.error('Network Connection Wizard', 'There is no modem installed on this computer. To install a modem, open Phone and Modem Options in Control Panel.');
        return false;
      } },
      { id: 'device', title: 'Select a Device', sub: 'This is the device that will be used to make the connection.', build: function (h) {
        h.appendChild(text('Select a device:'));
        h.appendChild(ui.combo([{ value: 'p', label: 'Direct Parallel (LPT1)' }, { value: 'c', label: 'Communications cable between two computers (COM1)' }], 'p'));
      }, next: function () { return 'done'; } },
      { id: 'done', outer: true, title: 'Completing the Network Connection Wizard', build: function (h) {
        h.appendChild(text('The connection needs a cable between this computer and the other one before it can be used.\n\nTo close this wizard, click Finish.'));
      } }
    ] });
  }

  /* ---------- Scheduled Tasks ---------- */

  /* Each task keeps its schedule as typed, its Last Run Time (local ms, as RUNDEAN.now()
     counts them), Status and Last Result; log is the run history, Task Scheduler's
     SchedLgU.txt, newest last. */
  C.settings('tasks', { list: [], log: [] });
  var FREQ = [['daily', 'Daily'], ['weekly', 'Weekly'], ['monthly', 'Monthly'], ['once', 'One time only'], ['boot', 'When my computer starts'],
              ['logon', 'When I log on']];
  function taskItems() {
    var out = [C.item('Add Scheduled Task', ICON + 'addtask16.png', ICON + 'addtask32.png', function () { return addTask(); },
                      { tip: 'Starts the Scheduled Task Wizard.' })];
    S.tasks.list.forEach(function (t) {
      out.push(C.item(t.name, ICON + 'task16.png', ICON + 'task32.png', function () { return taskProps(t); }, {
        tip: 'Schedule: ' + freqText(t) + '\nNext Run Time: ' + nextText(t) + '\nLast Run Time: ' + whenText(t.last) +
             '\nStatus: ' + (t.status || ''),
        menu: function () {
          return [{ label: '&Run', action: function () { runTask(t, RUNDEAN.now().getTime()); } }, { label: '&End Task', disabled: true }, '-',
                  { label: '&Delete', action: function () {
                    dialog('Confirm File Delete', 'Are you sure you want to send "' + t.name + '" to the Recycle Bin?', { kind: 'question', buttons: ['Yes', 'No'], onPick: function (a) {
                      if (a !== 'Yes') return; S.tasks.list = S.tasks.list.filter(function (x) { return x !== t; }); C.store('tasks'); C.refresh(); } });
                  } }, '-', { label: 'P&roperties', bold: true, action: function () { taskProps(t); } }];
        } }));
    });
    return out;
  }
  function freqText(t) {
    if (t.freq === 'boot') return 'Run at system startup';
    if (t.freq === 'logon') return 'Run at user logon';
    return 'At ' + t.time + ' ' + ({ daily: 'every day', weekly: 'every week', monthly: 'every month', once: 'on ' + t.start }[t.freq]) + ', starting ' + t.start;
  }
  /* ---------- running the tasks ----------

     Task Scheduler runs a task at its time on the machine's clock, and a "When my computer
     starts" or "When I log on" task when the machine boots, this machine logging its one
     user on as it starts. A run opens the program as double-clicking it would; a program
     no longer there leaves the Status "Could not start" and the log the error Windows
     wrote, 0x80070002. A time that passes while the page is closed is missed, as on a
     switched-off computer: nothing catches up, and the next run is the next one due. The
     clock is looked at every 5 real seconds, about one Chron second, and only the times
     since the last look run; a clock set far forward skips the times it jumps over. */
  function parseStart(t) {
    var f = REGIONAL.current().short, n = String(t.start || '').match(/\d+/g), out = {}, k = 0;
    var order = f.replace(/[^dMy]/g, '').replace(/(.)\1+/g, '$1');
    if (n && n.length >= 3) order.split('').forEach(function (c) { out[c] = parseInt(n[k++], 10); });
    var T = RUNDEAN.TODAY;
    if (out.y < 100) out.y += Math.floor(T.year / 100) * 100;      /* a two-digit year */
    if (!(out.y > 0 && out.M >= 1 && out.M <= 12 && out.d >= 1 && out.d <= 31)) return { y: T.year, m: T.month, d: T.day };
    return { y: out.y, m: out.M, d: out.d };
  }
  /* local times are counted as RUNDEAN.now() counts them, as if they were CUT, so the
     host computer's own time zone plays no part */
  function at(y, m, d, tm) { return Date.UTC(y, m - 1, d, tm.h, tm.m, 0, 0); }
  /* the first run of t after the local time after (ms), or null if it has none to come */
  function nextRun(t, after) {
    if (t.on === false || t.freq === 'boot' || t.freq === 'logon') return null;
    var tm = RUNDEAN.parseTime(t.time), st = parseStart(t);
    if (!tm) return null;
    var first = at(st.y, st.m, st.d, tm);
    if (t.freq === 'once') return first > after ? first : null;
    if (first > after) return first;
    if (t.freq === 'monthly') {
      var a = RUNDEAN.dateAt(after), y = a.getFullYear(), m = a.getMonth() + 1;
      for (var i = 0; i < 49; i++) {
        if (st.d <= RUNDEAN.monthDays(m, y)) { var w = at(y, m, st.d, tm); if (w > after) return w; }
        if (++m > 12) { m = 1; y++; }
      }
      return null;
    }
    var step = t.freq === 'weekly' ? 7 : 1;
    var base = RUNDEAN.dateAt(first), n = Math.floor((after - first) / (step * 86400000));
    for (var j = n; j < n + 3; j++) {
      var x = Date.UTC(base.getFullYear(), base.getMonth(), base.getDate() + j * step, tm.h, tm.m);
      if (x > after) return x;
    }
    return null;
  }
  function whenText(ms) {
    if (ms == null) return 'Never';
    var d = RUNDEAN.dateAt(ms);
    return RUNDEAN.formatTime(d, false) + ' ' + REGIONAL.date(REGIONAL.current().short, d.getFullYear(), d.getMonth() + 1, d.getDate());
  }
  function nextText(t) {
    if (t.on === false) return 'Disabled';
    if (t.freq === 'boot') return 'At system startup';
    if (t.freq === 'logon') return 'At logon';
    return whenText(nextRun(t, RUNDEAN.now().getTime()));
  }
  function runTask(t, when) {
    var ok = !!(R[t.app] && APPS.installed(t.app) && !R[t.app].removed);
    if (ok) { try { APPS.run(t.app, null, null, t.job ? { job: t.job } : undefined); } catch (e) { ok = false; } }
    t.last = when;
    t.status = ok ? '' : 'Could not start';
    if (ok) t.result = '0x0';
    S.tasks.log.push({ task: t.name + '.job', exe: (APPS.exePath(t.app) || t.app).split('\\').pop(), at: when,
                       error: ok ? null : '0x80070002' });
    if (S.tasks.log.length > 200) S.tasks.log.splice(0, S.tasks.log.length - 200);
    C.store('tasks'); C.refresh();
  }
  var lastLook = RUNDEAN.now().getTime();
  var LATE = 120000;      /* two Chron minutes: a time further back than this is missed */
  function look() {
    var now = RUNDEAN.now().getTime(), from = lastLook;
    lastLook = now;
    if (now < from) return;           /* the clock was set back */
    S.tasks.list.slice().forEach(function (t) {
      var due = nextRun(t, from);
      if (due != null && due <= now && now - due < LATE) runTask(t, due);
    });
  }
  setInterval(look, 5000);
  C.tasksLook = look;
  /* logging on again after a log off: the "When I log on" tasks only */
  C.tasksLogon = function () {
    S.tasks.list.slice().forEach(function (t) {
      if (t.on !== false && t.freq === 'logon') runTask(t, RUNDEAN.now().getTime());
    });
  };
  C.tasksBoot = function () {
    lastLook = RUNDEAN.now().getTime();
    S.tasks.list.slice().forEach(function (t) {
      if (t.on !== false && (t.freq === 'boot' || t.freq === 'logon')) runTask(t, RUNDEAN.now().getTime());
    });
  };
  /* pre presets the program, the task's name and the job it runs (Backup's scheduled jobs);
     pre.done(task) is called when the task has been added */
  function addTask(pre) {
    var ids = Object.keys(R).filter(function (id) { return R[id].exe && APPS.installed(id) && !R[id].removed; })
                 .sort(function (a, b) { return label(a).toLowerCase() < label(b).toLowerCase() ? -1 : 1; });
    var st = { app: (pre && pre.app) || ids[0], name: (pre && pre.name) || '', freq: 'daily', time: REGIONAL.time(RUNDEAN.now()).replace(/:\d\d(?=\D*$)/, ''), start: today(), pw: '', pw2: '', open: false };
    return C.wizard({ id: 'taskwiz', title: 'Scheduled Task Wizard', icon: ICON + 'addtask16.png', big: ICON + 'task32.png', art: ICON + 'task32.png', state: st, pages: [
      { outer: true, title: 'Welcome to the Scheduled Task Wizard', build: function (h) {
        h.appendChild(text('This wizard helps you schedule a task for Citrouille to perform, such as running a program at a time that is convenient for you.\n\nClick Next to continue.'));
      }, next: function () { if (pre && pre.app) return 'tname'; } },
      { title: 'Scheduled Task Wizard', sub: 'Click the program you want Citrouille to run.', build: function (h) {
        h.appendChild(text('To see more programs, click Browse.'));
        var t = C.table(['Application', 'Version'], [260, 90], ids.map(function (id) { return { icon: R[id].icon16, cols: [label(id), '5.0'] }; }),
                        { picked: ids.indexOf(st.app), onPick: function (i) { st.app = ids[i]; } });
        t.style.flex = '1 1 auto'; h.appendChild(t);
        right(h, button('Browse...', function () {
          APPS.fileDialog({ mode: 'open', path: 'C:\\Program Files', exts: ['exe'], kind: 'Programs', onPick: function (n) { if (n && n.app) { st.app = n.app; WM.find('taskwiz') && 0; } } });
        }));
      }, next: function () { st.name = st.name || label(st.app); } },
      { id: 'tname', title: 'Scheduled Task Wizard', sub: 'Type a name for this task.', build: function (h) {
        var f = ui.field(st.name); f.addEventListener('input', function () { st.name = f.value; }); h.appendChild(f);
        h.appendChild(text('Perform this task:'));
        C.controls(st, function () { }).radios('freq', FREQ).forEach(function (r) { r.style.paddingLeft = '18px'; h.appendChild(r); });
      }, next: function () {
        if (!st.name.trim()) { dialog.error('Scheduled Task Wizard', 'You must type a name for the task.'); return false; }
        if (st.freq === 'boot' || st.freq === 'logon') return 'user';
      } },
      { title: 'Scheduled Task Wizard', sub: 'Select the time and day you want this task to start.', build: function (h) {
        var c = C.controls(st, function () { });
        h.appendChild(row(text('Start time:'), c.field('time', 90)));
        h.appendChild(row(text('Start date:'), c.field('start', 90)));
      } },
      { id: 'user', title: 'Scheduled Task Wizard', sub: 'Enter the name and password of a user. The task will run as if it were started by that user.', build: function (h) {
        var c = C.controls(st, function () { });
        h.appendChild(row(text('Enter the user name:'), spacer(), (function () { var f = ui.field(C.computerName() + '\\' + OWNER); f.style.width = '200px'; return f; })()));
        var p1 = c.field('pw', 200); p1.type = 'password';
        var p2 = c.field('pw2', 200); p2.type = 'password';
        h.appendChild(row(text('Enter the password:'), spacer(), p1));
        h.appendChild(row(text('Confirm password:'), spacer(), p2));
        h.appendChild(text('If a password is not entered, scheduled tasks might not run.'));
      }, next: function () { if (st.pw !== st.pw2) { dialog.error('Scheduled Task Wizard', 'The passwords you typed do not match.'); return false; } } },
      { outer: true, title: 'You have successfully scheduled the following task:', build: function (h) {
        var r = el('div', 'cp-lead', h); r.appendChild(img(R[st.app].icon)); r.appendChild(text(st.name));
        h.appendChild(text(freqText(st)));
        h.appendChild(C.controls(st, function () { }).check('Open advanced properties for this task when I click Finish.', 'open'));
        h.appendChild(text('Click Finish to add this task to your Tarte schedule.'));
      } }
    ], finish: function () {
      var t = { name: st.name.trim(), app: st.app, freq: st.freq, time: st.time, start: st.start, on: true };
      if (pre && pre.job) t.job = pre.job;
      S.tasks.list = S.tasks.list.filter(function (x) { return x.name.toLowerCase() !== t.name.toLowerCase(); }).concat([t]);
      C.store('tasks'); C.refresh();
      if (pre && pre.done) pre.done(t);
      if (st.open) setTimeout(function () { taskProps(t); }, 0);
    } });
  }
  function taskProps(t) {
    var o = { on: t.on !== false, freq: t.freq, time: t.time, start: t.start, comment: t.comment || '' };
    box('taskprops:' + t.name, t.name, ICON + 'task16.png', 404, 448, function (d, win) {
      var c = C.controls(o, function () { });
      ui.tabs(d, [{ label: 'Task', build: function (p) {
        lead(R[t.app] ? R[t.app].icon : ICON + 'task32.png', 'C:\\Citrouille\\Tasks\\' + t.name + '.job', p);
        var run = ui.field(APPS.exePath(o.app || t.app) || ''); run.classList.add('sh-grow');
        p.appendChild(row(text('Run:'), run));
        /* Browse... picks the program the task runs, from the programs on the disk */
        p.appendChild(right(p, button('Browse...', function () {
          APPS.fileDialog({ mode: 'open', path: 'C:\\Program Files', exts: ['exe'], kind: 'Programs', onPick: function (n, full) {
            var id = Object.keys(R).filter(function (k) { return APPS.exePath(k) && APPS.exePath(k).toLowerCase() === String(full).toLowerCase(); })[0];
            if (!id) { dialog.error(t.name, 'The file is not a program that can be scheduled.'); return; }
            o.app = id; run.value = full;
          } });
        })));
        p.appendChild(row(text('Start in:'), (function () { var f = ui.field(FS.parentPath(APPS.exePath(t.app) || '') || ''); f.classList.add('sh-grow'); return f; })()));
        p.appendChild(text('Comments:'));
        var cm = el('textarea', 'w2k-field cp-comment', p); cm.value = o.comment; cm.oninput = function () { o.comment = cm.value; };
        p.appendChild(row(text('Run as:'), (function () { var f = ui.field(C.computerName() + '\\' + OWNER); f.classList.add('sh-grow'); return f; })(), button('Set password...', function () {
          var q = { a: '', b: '' };
          C.small('taskpw', 'Set Password', ICON + 'key16.png', 300, 150, function (d) {
            var cc = C.controls(q, function () { });
            var f1 = cc.field('a'), f2 = cc.field('b'); f1.type = f2.type = 'password';
            var r1 = row(text('Password:'), spacer(), f1), r2 = row(text('Confirm password:'), spacer(), f2); d.appendChild(r1); d.appendChild(r2);
          }, function () {
            if (q.a !== q.b) { dialog.error('Set Password', 'The passwords you typed do not match.'); return false; }
            if (!CPLFX.passwordIs(q.a)) {
              dialog.error(t.name, 'The account information could not be set.\n\nThe specific error is:\n0x8007052e: Logon failure: unknown user name or bad password.');
              return false;
            }
          });
        })));
        p.appendChild(c.check('Enabled (scheduled task runs at specified time)', 'on'));
      } }, { label: 'Schedule', build: function (p) {
        p.appendChild(text(freqText(o)));
        p.appendChild(row(text('Schedule Task:'), c.combo('freq', FREQ, 150), text('Start time:'), c.field('time', 70)));
        p.appendChild(row(text('Start date:'), c.field('start', 90)));
      } }, { label: 'Settings', build: function (p) {
        var g = group('Scheduled Task Completed', p);
        g.appendChild(C.controls({ a: false, b: true }, function () { }).check('Delete the task if it is not scheduled to run again.', 'a'));
        g.appendChild(row(C.controls({ b: true }, function () { }).check('Stop the task if it runs for:', 'b'), ui.field('72'), text('hour(s)')));
        var g2 = group('Power Management', p);
        g2.appendChild(C.controls({ a: true }, function () { }).check('Don\'t start the task if the computer is running on batteries.', 'a'));
      } }]);
      function apply() { if (o.app) t.app = o.app; t.on = o.on; t.freq = o.freq; t.time = o.time; t.start = o.start; t.comment = o.comment; C.store('tasks'); C.refresh(); }
      d.appendChild(btnRow(button('OK', function () { apply(); WM.close(win); }), button('Cancel', function () { WM.close(win); }), button('Apply', apply)));
    });
  }

  /* ---------- Administrative Tools ---------- */

  function toolItems() {
    return TOOLS.map(function (t) {
      return C.item(t[0], ICON + t[1] + '16.png', ICON + t[1] + '32.png', function () { return t[2](); }, { typeText: 'Shortcut' });
    });
  }

  /* ---------- the applets ---------- */

  function cpl(id, name, icon, comment, run, folder) {
    R[id] = { label: name, icon: ICON + icon + '32.png', icon16: ICON + icon + '16.png', cpl: true, comment: comment, run: run, folder: folder };
  }
  cpl('cpl-programs', 'Add/Remove Programs', 'appwiz', 'Installs and removes programs and Tarte components.', addRemovePrograms);
  cpl('cpl-hardware', 'Add/Remove Hardware', 'hardware', 'Installs, removes, and troubleshoots hardware.', hardwareWizard);
  cpl('cpl-admin', 'Administrative Tools', 'admintools', 'Configures administrative settings for your computer.',
      function () { return C.openFolder('cpl-admin'); }, toolItems);
  cpl('cpl-network', 'Network and Dial-up Connections', 'netconn', 'Connects to other computers, networks, and the Internet.',
      function () { return C.openFolder('cpl-network'); }, netItems);
  cpl('cpl-printers', 'Printers', 'printers', 'Adds, removes, and changes settings for printers.',
      function () { return C.openFolder('cpl-printers'); }, printerItems);
  cpl('cpl-tasks', 'Scheduled Tasks', 'schedtasks', 'Schedules computer tasks to run automatically.',
      function () { return C.openFolder('cpl-tasks'); }, taskItems);

  /* ---------- Recycle Bin Properties ---------- */

  /* The Global tab and one tab for each hard disk (the floppy drive and the compact disc
     drive have no bin). The settings are the bin's own (js/fs.js, FS.binConfig), kept as
     c2k.cpl.recycle. With "Use one setting for all drives" the drive tabs are greyed, and
     with "Configure drives independently" the Global tab's size and
     "Do not move files" are, the way the controls that do not apply are in the real sheet. */
  C.settings('recycle', FS.binDefaults());
  function grey(ctl, off) {
    if (ctl.box) ctl.box.disabled = !!off;
    else { ctl.style.pointerEvents = off ? 'none' : ''; ctl.style.opacity = off ? '0.5' : ''; }
  }
  function recycleProperties() {
    var drives = FS.fixedDrives();
    function allNuke(v) {
      return drives.every(function (k) { return v.same ? v.nuke : v['nuke_' + k.charAt(0)]; });
    }
    function syncAll(win) { (win.cp.sync || []).forEach(function (f) { f(); }); }
    var pages = [['Global', function (p, c, v, win) {
      win.cp.sync = win.cp.sync || [];
      var pct = text(v.pct + '%');
      c.radios('same', [[false, 'Configure drives independently'], [true, 'Use one setting for all drives']],
               { on: function () { syncAll(win); } }).forEach(function (r) { p.appendChild(r); });
      var g = p;
      var nuke = c.check('Do not move files to the Recycle Bin. Remove files immediately when deleted.', 'nuke',
                         { on: function () { syncAll(win); } });
      g.appendChild(nuke);
      g.appendChild(text('Maximum size of Recycle Bin (percent of each drive):'));
      var sl = c.slider('pct', 220, 0, 100, function (n) { pct.textContent = n + '%'; });
      g.appendChild(row(sl, pct));
      var conf = c.check('Display delete confirmation dialog', 'confirm');
      p.appendChild(conf);
      win.cp.sync.push(function () {
        grey(nuke, !win.cp.v.same);
        grey(sl, !win.cp.v.same || win.cp.v.nuke);
        grey(conf, allNuke(win.cp.v));
      });
      syncAll(win);
    }]];
    drives.forEach(function (k) {
      var L = k.charAt(0);
      pages.push([FS.resolve(k).name, function (p, c, v, win) {
        win.cp.sync = win.cp.sync || [];
        var mb = text(''), pct = text(v['pct_' + L] + '%');
        function size() { mb.textContent = FS.capacityMB(k).toLocaleString('en-US') + ' MB\n' + Math.floor(FS.capacityMB(k) * v['pct_' + L] / 100).toLocaleString('en-US') + ' MB'; }
        var nuke = c.check('Do not move files to the Recycle Bin. Remove files immediately when deleted.', 'nuke_' + L,
                           { on: function () { syncAll(win); } });
        p.appendChild(nuke);
        p.appendChild(text('Maximum size of Recycle Bin (percent of drive):'));
        var sl = c.slider('pct_' + L, 220, 0, 100, function (n) { pct.textContent = n + '%'; size(); });
        p.appendChild(row(sl, pct));
        spacer(p);
        p.appendChild(row(text('Hard disk size:\nMaximum size of Recycle Bin (MB):'), spacer(), mb));
        size();
        win.cp.sync.push(function () {
          grey(nuke, !!win.cp.v.same);
          grey(sl, !!win.cp.v.same || !!win.cp.v['nuke_' + L]);
        });
        syncAll(win);
      }]);
    });
    return C.sheet({ id: 'recycle', title: 'Recycle Bin Properties', icon: ICON + 'recycle-empty16.png',
                     w: 367, h: 402, key: 'recycle', pages: pages,
                     apply: function (v) { FS.setBin(v); } });
  }
  C.recycleProperties = recycleProperties;

  C.freeMB = function () { return 1893; };
  C.uninstall = uninstall;
  C.reinstall = reinstall;
  C.programs = programs;
  C.addPrinter = addPrinter;
  C.lanStatus = lanStatus;
  /* for Getting Started, whose Register Now and Connect to the Internet open these */
  C.actualisation = actualisation;
  C.newConnection = newConnection;
  /* for the System Tools: Disk Cleanup opens the components wizard, Backup schedules a job */
  C.componentsWizard = componentsWizard;
  C.addTask = addTask;
  C.nextRun = nextRun;
  C.taskProps = taskProps;
})();
