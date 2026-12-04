/* Citrouille Tarte 2000 - Address Book

   Modelled on Windows 2000's wab.exe, the Windows Address Book of Outlook Express 5: a
   toolbar (New, Properties, Delete, Find People, Print, Action), a tree of "Folders and
   Groups" (Shared Contacts, Main Identity's Contacts, its groups and any folders made),
   and a list of contacts with the columns Name, E-Mail Address, Business Phone and Home
   Phone. A contact has the real property sheet, with the tabs Name, Home, Business,
   Personal, Other, NetMeeting and Digital IDs; a group has Group and Group Details; Find
   People searches the Address Book, and the Internet directory services it lists cannot be
   reached, as on a computer with no network.

   The book is kept in localStorage c2k.wab, and written to C:\Citrouille\Application Data\Address
   Book\Main Identity.wab as well (a text file of JSON under a one line heading, where the
   real one is binary), which File > Import and Export > Address Book (WAB) read and write.
   Business Card (vCard) reads and writes .vcf files, vCard 2.1, and the text file of
   comma separated values is read by its headings. It starts with no contacts. Print says,
   as everywhere here, that there is no printer. */

var AddressBook = (function () {

  var I = 'assets/icons/', GL = 'assets/ui/glyphs/';
  var KEY = 'c2k.wab';
  var DIR = 'C:\\Citrouille\\Application Data\\Address Book';
  var FILE = DIR + '\\Main Identity.wab';
  var HEAD = 'Citrouille Address Book data file';
  var COLS = [['name', 'Name', 150], ['email', 'E-Mail Address', 150], ['biz', 'Business Phone', 100], ['home', 'Home Phone', 100]];

  /* ---------- the book ---------- */
  function emptyBook() { return { next: 1, folders: [], contacts: [], groups: [] }; }
  function loadBook() {
    var b = emptyBook();
    try {
      var got = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (got && typeof got === 'object') {
        ['next', 'folders', 'contacts', 'groups'].forEach(function (k) { if (got[k] !== undefined) b[k] = got[k]; });
      }
    } catch (e) { }
    return b;
  }
  function newContact() {
    return { first: '', middle: '', last: '', title: '', display: '', nick: '', emails: [], plain: false,
             homeStreet: '', homeCity: '', homeState: '', homeZip: '', homeCountry: '', homePhone: '', homeFax: '', homeCell: '', homeWeb: '',
             bizCompany: '', bizTitle: '', bizDept: '', bizOffice: '', bizStreet: '', bizCity: '', bizState: '', bizZip: '', bizCountry: '',
             bizPhone: '', bizFax: '', bizPager: '', bizWeb: '', spouse: '', children: [], birthday: '', anniversary: '', gender: '',
             notes: '', servers: [], folder: 'main' };
  }
  function nameOf(c) {
    if (c.display) return c.display;
    var n = [c.first, c.middle, c.last].filter(function (x) { return x; }).join(' ');
    return n || c.nick || (c.emails[0] ? c.emails[0].a : '') || c.bizCompany || '';
  }
  function mailOf(c) {
    var d = c.emails.filter(function (e) { return e.def; })[0] || c.emails[0];
    return d ? d.a : '';
  }
  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function ui() { return SHELL._ui; }
  /* a place on the page as a place on the screen, which is what a menu is shown at */
  function onScreen(cx, cy) {
    var sr = document.getElementById('screen').getBoundingClientRect(), k = sr.width / SCREEN.w;
    return { x: Math.round((cx - sr.left) / k), y: Math.round((cy - sr.top) / k) };
  }
  function has(s, q) { return String(s || '').toLowerCase().indexOf(q.toLowerCase()) >= 0; }

  /* ---------- vCard ---------- */
  function cardOf(c) {
    var L = ['BEGIN:VCARD', 'VERSION:2.1'];
    function add(k, v) { if (v) L.push(k + ':' + String(v).replace(/\r?\n/g, '\\n')); }
    L.push('N:' + [c.last, c.first, c.middle, c.title, ''].join(';'));
    add('FN', nameOf(c)); add('NICKNAME', c.nick);
    if (c.bizCompany || c.bizDept) L.push('ORG:' + c.bizCompany + ';' + c.bizDept);
    add('TITLE', c.bizTitle);
    c.emails.forEach(function (e) { L.push('EMAIL;INTERNET' + (e.def ? ';PREF' : '') + ':' + e.a); });
    add('TEL;HOME;VOICE', c.homePhone); add('TEL;HOME;FAX', c.homeFax); add('TEL;CELL;VOICE', c.homeCell);
    add('TEL;WORK;VOICE', c.bizPhone); add('TEL;WORK;FAX', c.bizFax); add('TEL;PAGER', c.bizPager);
    if (c.homeStreet || c.homeCity || c.homeState || c.homeZip || c.homeCountry)
      L.push('ADR;HOME:;;' + [c.homeStreet, c.homeCity, c.homeState, c.homeZip, c.homeCountry].join(';'));
    if (c.bizStreet || c.bizCity || c.bizState || c.bizZip || c.bizCountry)
      L.push('ADR;WORK:;;' + [c.bizStreet, c.bizCity, c.bizState, c.bizZip, c.bizCountry].join(';'));
    add('URL;HOME', c.homeWeb); add('URL;WORK', c.bizWeb); add('BDAY', c.birthday); add('NOTE', c.notes);
    L.push('END:VCARD');
    return L.join('\r\n') + '\r\n';
  }
  function cardsIn(text) {
    var out = [], cur = null;
    String(text).replace(/\r?\n[ \t]/g, '').split(/\r?\n/).forEach(function (line) {
      var u = line.toUpperCase();
      if (u === 'BEGIN:VCARD') { cur = newContact(); return; }
      if (u === 'END:VCARD') { if (cur) out.push(cur); cur = null; return; }
      if (!cur) return;
      var i = line.indexOf(':');
      if (i < 0) return;
      var head = line.slice(0, i).toUpperCase().split(';'), key = head[0], par = head.slice(1), val = line.slice(i + 1);
      val = val.replace(/\\n/gi, '\n').replace(/\\,/g, ',');
      var parts = val.split(';');
      function is(w) { return par.indexOf(w) >= 0; }
      if (key === 'N') { cur.last = parts[0] || ''; cur.first = parts[1] || ''; cur.middle = parts[2] || ''; cur.title = parts[3] || ''; }
      else if (key === 'FN') cur.display = val;
      else if (key === 'NICKNAME') cur.nick = val;
      else if (key === 'ORG') { cur.bizCompany = parts[0] || ''; cur.bizDept = parts[1] || ''; }
      else if (key === 'TITLE') cur.bizTitle = val;
      else if (key === 'EMAIL') cur.emails.push({ a: val, def: is('PREF') });
      else if (key === 'TEL') {
        if (is('FAX')) { if (is('WORK')) cur.bizFax = val; else cur.homeFax = val; }
        else if (is('CELL')) cur.homeCell = val;
        else if (is('PAGER')) cur.bizPager = val;
        else if (is('WORK')) cur.bizPhone = val;
        else cur.homePhone = val;
      } else if (key === 'ADR') {
        var w = is('WORK') ? 'biz' : 'home';
        cur[w + 'Street'] = parts[2] || ''; cur[w + 'City'] = parts[3] || ''; cur[w + 'State'] = parts[4] || '';
        cur[w + 'Zip'] = parts[5] || ''; cur[w + 'Country'] = parts[6] || '';
      } else if (key === 'URL') { if (is('WORK')) cur.bizWeb = val; else cur.homeWeb = val; }
      else if (key === 'BDAY') cur.birthday = val;
      else if (key === 'NOTE') cur.notes = val;
    });
    out.forEach(function (c) { if (c.emails.length && !c.emails.some(function (e) { return e.def; })) c.emails[0].def = true; });
    return out;
  }

  /* ---------- comma separated values ---------- */
  var CSV = [['Name', function (c) { return nameOf(c); }], ['First Name', 'first'], ['Middle Name', 'middle'], ['Last Name', 'last'],
             ['Title', 'title'], ['Nickname', 'nick'], ['E-mail Address', function (c) { return mailOf(c); }],
             ['Home Street', 'homeStreet'], ['Home City', 'homeCity'], ['Home State', 'homeState'], ['Home Postal Code', 'homeZip'],
             ['Home Country/Region', 'homeCountry'], ['Home Phone', 'homePhone'], ['Home Fax', 'homeFax'], ['Mobile Phone', 'homeCell'],
             ['Personal Web Page', 'homeWeb'], ['Company', 'bizCompany'], ['Job Title', 'bizTitle'], ['Department', 'bizDept'],
             ['Office Location', 'bizOffice'], ['Business Street', 'bizStreet'], ['Business City', 'bizCity'], ['Business State', 'bizState'],
             ['Business Postal Code', 'bizZip'], ['Business Country/Region', 'bizCountry'], ['Business Phone', 'bizPhone'],
             ['Business Fax', 'bizFax'], ['Pager', 'bizPager'], ['Business Web Page', 'bizWeb'], ['Notes', 'notes']];
  function csvLine(cells) { return cells.map(function (v) { v = String(v == null ? '' : v); return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }
  function csvOf(list) {
    var L = [csvLine(CSV.map(function (f) { return f[0]; }))];
    list.forEach(function (c) { L.push(csvLine(CSV.map(function (f) { return typeof f[1] === 'function' ? f[1](c) : c[f[1]]; }))); });
    return L.join('\r\n') + '\r\n';
  }
  function csvRows(text) {
    var rows = [], row = [], cell = '', q = false, s = String(text);
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (q) { if (ch === '"') { if (s.charAt(i + 1) === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
      else if (ch === '"') q = true;
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && s.charAt(i + 1) === '\n') i++; row.push(cell); cell = ''; if (row.length > 1 || row[0]) rows.push(row); row = []; }
      else cell += ch;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  function contactsOfCsv(text) {
    var rows = csvRows(text), out = [];
    if (rows.length < 2) return out;
    var map = rows[0].map(function (h) { return CSV.filter(function (f) { return f[0].toLowerCase() === h.toLowerCase(); })[0]; });
    rows.slice(1).forEach(function (r) {
      var c = newContact(), shown = '';
      map.forEach(function (f, i) {
        if (!f || r[i] === undefined || r[i] === '') return;
        if (f[0] === 'Name') shown = r[i];
        else if (f[0] === 'E-mail Address') c.emails.push({ a: r[i], def: true });
        else if (typeof f[1] === 'string') c[f[1]] = r[i];
      });
      if (shown && !c.first && !c.last) c.display = shown;
      out.push(c);
    });
    return out;
  }

  /* ================= the window ================= */

  function open() {
    var ab = null;
    var win = WM.open({
      id: 'wab', app: 'wab', title: 'Address Book - Main Identity', icon: I + 'wab16.png',
      width: 640, height: 440, minWidth: 440, minHeight: 260,
      menu: [
        { label: '&File', items: function () { return ab ? fileMenu(ab) : []; } },
        { label: '&Edit', items: function () { return ab ? editMenu(ab) : []; } },
        { label: '&View', items: function () { return ab ? viewMenu(ab) : []; } },
        { label: '&Tools', ctx: 'wab', items: function () { return ab ? toolsMenu(ab) : []; } },
        { label: '&Help', items: function () { return helpMenu(); } }
      ],
      build: function (body, w) { ab = build(body, w); w.ab = ab; }
    });
    win.accel = function (e) {
      if (!ab || e.altKey) return false;
      if (e.key === 'F1') { APPS.helpTopics('wab'); return true; }
      if (e.key === 'F5') { ab.refresh(); return true; }
      if (e.ctrlKey && (e.key === 'f' || e.key === 'F')) { ab.find(); return true; }
      if (e.ctrlKey && e.shiftKey && (e.key === 'N' || e.key === 'n')) { ab.newContact(); return true; }
      if (e.ctrlKey && (e.key === 'a' || e.key === 'A') && document.activeElement === ab.list) { ab.selectAll(); return true; }
      return false;
    };
    return win;
  }

  function fileMenu(ab) {
    return [
      { label: '&New Contact...', key: 'Ctrl+Shift+N', action: function () { ab.newContact(); } },
      { label: 'New &Group...', action: function () { ab.newGroup(); } },
      { label: 'New &Folder...', action: function () { ab.newFolder(); } },
      '-',
      { label: 'Propert&ies', disabled: !ab.picked().length, action: function () { ab.properties(); } },
      { label: '&Delete', ctx: 'wab', disabled: !ab.picked().length && !ab.canDeleteNode(), action: function () { ab.remove(); } },
      '-',
      { label: '&Import', items: [
        { label: '&Address Book (WAB)...', action: function () { ab.importWab(); } },
        { label: '&Business Card (vCard)...', action: function () { ab.importCard(); } },
        { label: '&Other Address Book...', action: function () { ab.importCsv(); } }
      ] },
      { label: 'E&xport', items: [
        { label: '&Address Book (WAB)...', action: function () { ab.exportWab(); } },
        { label: '&Business Card (vCard)...', disabled: !ab.picked().length, action: function () { ab.exportCard(); } },
        { label: '&Other Address Book...', action: function () { ab.exportCsv(); } }
      ] },
      '-',
      { label: '&Print...', key: 'Ctrl+P', action: function () { APPS.noPrinter('Address Book'); } },
      '-',
      { label: 'E&xit', action: function () { WM.close(ab.win); } }
    ];
  }
  function editMenu(ab) {
    return [
      { label: 'Select &All', key: 'Ctrl+A', action: function () { ab.selectAll(); } },
      '-',
      { label: '&Find People...', key: 'Ctrl+F', action: function () { ab.find(); } }
    ];
  }
  function viewMenu(ab) {
    var sort = function (k) { return { label: k[1], checked: ab.sortBy() === k[0], action: function () { ab.sort(k[0], ab.asc()); } }; };
    return [
      { label: '&Toolbar', checked: ab.bar('tool'), action: function () { ab.setBar('tool', !ab.bar('tool')); } },
      { label: '&Status Bar', checked: ab.bar('status'), action: function () { ab.setBar('status', !ab.bar('status')); } },
      { label: 'Folders and &Groups', checked: ab.bar('tree'), action: function () { ab.setBar('tree', !ab.bar('tree')); } },
      '-',
      { label: '&Sort By', items: COLS.map(sort).concat(['-',
        { label: '&Ascending', checked: ab.asc(), action: function () { ab.sort(ab.sortBy(), true); } },
        { label: 'D&escending', checked: !ab.asc(), action: function () { ab.sort(ab.sortBy(), false); } }]) },
      { label: '&Refresh', key: 'F5', action: function () { ab.refresh(); } }
    ];
  }
  function toolsMenu(ab) {
    return [
      { label: '&Send Mail', disabled: !ab.picked().length, action: function () { ab.sendMail(); } },
      { label: '&Dial', disabled: ab.picked().length !== 1, action: function () { ab.dial(); } }
    ];
  }
  function helpMenu() {
    return [
      { label: '&Help Topics', key: 'F1', action: function () { APPS.helpTopics('wab'); } },
      '-',
      { label: '&About Address Book', action: function () {
        APPS.dialog.quiet('About Address Book', 'Citrouille Address Book\nCitrouille Tarte 2000', { icon: I + 'wab16.png', symbol: I + 'wab32.png' });
      } }
    ];
  }

  function build(body, win) {
    injectCss();
    var u = ui();
    var book = loadBook();
    var at = { kind: 'root', id: null };           /* what the tree has picked */
    var sel = [];                                  /* ids of the contacts picked */
    var sortKey = 'name', asc = true;
    var bars = { tool: true, status: true, tree: true };

    var root = el('div', 'ab-wrap', body);

    /* the toolbar */
    var tb = el('div', 'ab-bar', root);
    function tbtn(icon, label, fn, menu) {
      var b = el('button', 'ab-btn', tb);
      var im = el('img', null, b); im.src = icon; im.alt = '';
      el('span', null, b, label);
      b.onmousedown = function (e) { e.preventDefault(); };
      b.onclick = function (e) {
        if (b.disabled) return;
        if (menu) { var r = b.getBoundingClientRect(), p = onScreen(r.left, r.bottom); Menu.show(p.x, p.y, menu()); }
        else fn();
      };
      return b;
    }
    tbtn(I + 'file16.png', 'New', null, function () {
      return [{ label: 'New &Contact...', action: newContactDialog }, { label: 'New &Group...', action: newGroupDialog }, { label: 'New &Folder...', action: newFolder }];
    });
    var bProps = tbtn(GL + 'ht-props.png', 'Properties', function () { properties(); });
    var bDel = tbtn(GL + 'wab-delete.png', 'Delete', function () { remove(); });
    el('span', 'ab-sep', tb);
    tbtn(I + 'search16.png', 'Find People', function () { find(); });
    tbtn(I + 'printer16.png', 'Print', function () { APPS.noPrinter('Address Book'); });
    var bAct = tbtn(I + 'dialer16.png', 'Action', null, function () {
      return [{ label: '&Send Mail', disabled: !sel.length, action: sendMail }, { label: '&Dial', disabled: sel.length !== 1, action: dial }];
    });

    var main = el('div', 'ab-main', root);
    var treeBox = el('div', 'ab-tree', main);
    var treeHead = el('div', 'ab-treehead', treeBox, 'Folders and Groups');
    var tree = el('div', 'ab-treelist', treeBox);
    var right = el('div', 'ab-right', main);
    var head = el('div', 'sh-cols ab-cols', right);
    COLS.forEach(function (c) {
      var d = el('div', null, head, c[1]);
      d.style.width = c[2] + 'px';
      d.onclick = function () { sort(c[0], sortKey === c[0] ? !asc : true); };
    });
    /* room for the headings to go as far as the list does beside its vertical scroll bar */
    el('span', null, head).style.flex = '0 0 24px';
    var list = el('div', 'sh-list ab-list', right);
    list.tabIndex = 0;
    var wide = COLS.reduce(function (n, c) { return n + c[2]; }, 0);
    list.addEventListener('scroll', function () { head.scrollLeft = list.scrollLeft; });
    var status = el('div', 'statusbar ab-status', root);
    var st1 = el('span', 'grow', status);

    /* ----- the data shown ----- */
    function foldersOf() { return [{ id: 'shared', name: 'Shared Contacts' }, { id: 'main', name: 'Main Identity\'s Contacts' }].concat(book.folders); }
    function shown() {
      var out;
      if (at.kind === 'root') out = book.contacts.slice();
      else if (at.kind === 'folder') out = book.contacts.filter(function (c) { return c.folder === at.id; });
      else {
        var g = book.groups.filter(function (x) { return x.id === at.id; })[0];
        out = g ? book.contacts.filter(function (c) { return g.members.indexOf(c.id) >= 0; }) : [];
      }
      var key = { name: nameOf, email: mailOf, biz: function (c) { return c.bizPhone; }, home: function (c) { return c.homePhone; } }[sortKey];
      out.sort(function (a, b) {
        var x = String(key(a)).toLowerCase(), y = String(key(b)).toLowerCase();
        return x < y ? (asc ? -1 : 1) : x > y ? (asc ? 1 : -1) : 0;
      });
      return out;
    }
    function persist() {
      try { localStorage.setItem(KEY, JSON.stringify(book)); } catch (e) { }
      var text = HEAD + '\r\n' + JSON.stringify(book);
      var node = FS.resolve(FILE);
      if (!node) {
        FS.ensureFolder(DIR);
        node = FS.file('Main Identity.wab', 'wab', 1, text);
        FS.add(DIR, node);
      }
      node.body = text; node.size = Math.max(1, Math.ceil(text.length / 1024));
      EXPLORERS.refreshAll();
    }

    function drawTree() {
      tree.textContent = '';
      function node(label, icon, depth, kind, id) {
        var n = el('div', 'ab-node' + (at.kind === kind && at.id === id ? ' sel' : ''), tree);
        n.style.paddingLeft = (3 + depth * 16) + 'px';
        var im = el('img', null, n); im.src = icon; im.alt = '';
        el('span', null, n, label);
        n.onmousedown = function () { at = { kind: kind, id: id }; sel = []; drawTree(); drawList(); };
        n.oncontextmenu = function (e) {
          e.preventDefault(); e.stopPropagation();
          at = { kind: kind, id: id }; sel = []; drawTree(); drawList();
          var q = onScreen(e.clientX, e.clientY);
          Menu.show(q.x, q.y, [{ label: '&Delete', disabled: !(kind === 'group' || (kind === 'folder' && id !== 'main' && id !== 'shared')), action: remove },
            '-', { label: 'New &Contact...', action: newContactDialog }]);
        };
        return n;
      }
      node('Address Book', I + 'wab16.png', 0, 'root', null);
      node('Shared Contacts', I + 'wab16.png', 1, 'folder', 'shared');
      node('Main Identity\'s Contacts', I + 'wab16.png', 1, 'folder', 'main');
      book.groups.filter(function (g) { return g.folder === 'main'; }).forEach(function (g) { node(g.name, GL + 'wab-group.png', 2, 'group', g.id); });
      book.folders.forEach(function (f) {
        node(f.name, I + 'folder16.png', 1, 'folder', f.id);
        book.groups.filter(function (g) { return g.folder === f.id; }).forEach(function (g) { node(g.name, GL + 'wab-group.png', 2, 'group', g.id); });
      });
    }
    function drawList() {
      var rows = shown();
      sel = sel.filter(function (id) { return rows.some(function (c) { return c.id === id; }); });
      list.textContent = '';
      /* as wide as the columns even with nobody in it */
      el('div', null, list).style.cssText = 'width:' + wide + 'px;height:0';
      rows.forEach(function (c) {
        var r = el('div', 'sh-opt' + (sel.indexOf(c.id) >= 0 ? ' sel' : ''), list);
        r.style.gap = '0';
        r.style.minWidth = wide + 'px';
        r._id = c.id;
        var im = el('img', null, r); im.src = I + 'wab16.png'; im.alt = ''; im.style.marginRight = '4px';
        [nameOf(c), mailOf(c), c.bizPhone, c.homePhone].forEach(function (t, i) {
          var s = el('div', 'c', r, t || '');
          s.style.width = (COLS[i].length && [150, 150, 100, 100][i] - (i === 0 ? 23 : 0)) + 'px';
        });
      });
      st1.textContent = rows.length + ' Object(s)';
      bProps.disabled = !sel.length; bDel.disabled = !sel.length && !canDeleteNode();
      [bProps, bDel].forEach(function (b) { b.classList.toggle('dis', b.disabled); });
      bAct.classList.toggle('dis', !sel.length);
    }
    list.addEventListener('mousedown', function (e) {
      list.focus();
      var r = e.target.closest('.sh-opt');
      if (!r) { sel = []; drawList(); return; }
      var id = r._id;
      if (e.ctrlKey) sel = sel.indexOf(id) >= 0 ? sel.filter(function (x) { return x !== id; }) : sel.concat([id]);
      else if (e.shiftKey && sel.length) {
        var ids = shown().map(function (c) { return c.id; }), a = ids.indexOf(sel[sel.length - 1]), b = ids.indexOf(id);
        sel = ids.slice(Math.min(a, b), Math.max(a, b) + 1);
      } else sel = [id];
      drawList();
    });
    list.addEventListener('dblclick', function (e) { if (e.target.closest('.sh-opt')) properties(); });
    list.addEventListener('contextmenu', function (e) {
      var r = e.target.closest('.sh-opt');
      if (!r) return;
      e.preventDefault(); e.stopPropagation();
      if (sel.indexOf(r._id) < 0) { sel = [r._id]; drawList(); }
      var q = onScreen(e.clientX, e.clientY);
      Menu.show(q.x, q.y, [
        { label: 'P&roperties', bold: true, action: properties }, { label: '&Delete', action: remove }, '-',
        { label: '&Send Mail', ctx: 'abl', action: sendMail }, { label: 'D&ial', disabled: sel.length !== 1, action: dial }]);
    });
    list._keys = ['Enter', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Delete'];
    list.addEventListener('keydown', function (e) {
      var rows = shown(), ids = rows.map(function (c) { return c.id; }), i = sel.length ? ids.indexOf(sel[sel.length - 1]) : -1;
      if (e.key === 'ArrowDown') i = Math.min(ids.length - 1, i + 1);
      else if (e.key === 'ArrowUp') i = Math.max(0, i - 1);
      else if (e.key === 'Home') i = 0;
      else if (e.key === 'End') i = ids.length - 1;
      else if (e.key === 'Enter') { e.preventDefault(); properties(); return; }
      else if (e.key === 'Delete') { e.preventDefault(); remove(); return; }
      else return;
      e.preventDefault();
      if (i >= 0 && ids[i] !== undefined) { sel = [ids[i]]; drawList(); var r = list.querySelectorAll('.sh-opt')[i]; if (r && r.scrollIntoView) r.scrollIntoView({ block: 'nearest' }); }
    });

    /* ----- sorting, bars ----- */
    function sort(k, a) { sortKey = k; asc = a; drawList(); }
    function setBar(k, on) {
      bars[k] = on;
      if (k === 'tool') tb.style.display = on ? '' : 'none';
      else if (k === 'status') status.style.display = on ? '' : 'none';
      else treeBox.style.display = on ? '' : 'none';
    }

    /* ----- making, changing and deleting ----- */
    function byId(id) { return book.contacts.filter(function (c) { return c.id === id; })[0]; }
    function add(c) {
      c.id = 'c' + (book.next++);
      c.folder = at.kind === 'folder' ? at.id : 'main';
      book.contacts.push(c);
      if (at.kind === 'group') { var g = book.groups.filter(function (x) { return x.id === at.id; })[0]; if (g) g.members.push(c.id); }
      persist(); sel = [c.id]; drawList();
    }
    function newContactDialog() { contactSheet(newContact(), function (c) { add(c); }, true); }
    function properties() {
      if (!sel.length) return;
      var c = byId(sel[0]);
      if (c) contactSheet(JSON.parse(JSON.stringify(c)), function (n) {
        Object.keys(n).forEach(function (k) { c[k] = n[k]; });
        persist(); drawList();
      }, false);
    }
    function canDeleteNode() {
      return at.kind === 'group' || (at.kind === 'folder' && at.id !== 'main' && at.id !== 'shared');
    }
    function remove() {
      if (sel.length) {
        var names = sel.map(function (id) { return nameOf(byId(id)); });
        APPS.dialog.warning('Address Book',
          sel.length === 1 ? 'Are you sure you want to delete \'' + names[0] + '\'?' : 'Are you sure you want to delete these ' + sel.length + ' items?',
          { icon: I + 'wab16.png', buttons: ['Yes', 'No'], onPick: function (a) {
            if (a !== 'Yes') return;
            if (at.kind === 'group') {
              var g = book.groups.filter(function (x) { return x.id === at.id; })[0];
              if (g) g.members = g.members.filter(function (m) { return sel.indexOf(m) < 0; });
            } else {
              book.contacts = book.contacts.filter(function (c) { return sel.indexOf(c.id) < 0; });
              book.groups.forEach(function (g) { g.members = g.members.filter(function (m) { return sel.indexOf(m) < 0; }); });
            }
            sel = []; persist(); drawList();
          } });
      } else if (canDeleteNode()) {
        var isGroup = at.kind === 'group';
        APPS.dialog.warning('Address Book', isGroup ? 'Are you sure you want to delete this group?' : 'Are you sure you want to delete this folder?',
          { icon: I + 'wab16.png', buttons: ['Yes', 'No'], onPick: function (a) {
            if (a !== 'Yes') return;
            if (isGroup) book.groups = book.groups.filter(function (g) { return g.id !== at.id; });
            else {
              book.contacts = book.contacts.filter(function (c) { return c.folder !== at.id; });
              book.groups = book.groups.filter(function (g) { return g.folder !== at.id; });
              book.folders = book.folders.filter(function (f) { return f.id !== at.id; });
            }
            at = { kind: 'root', id: null }; persist(); drawTree(); drawList();
          } });
      }
    }
    function newFolder() {
      u.box('ab-folder', 'New Folder', I + 'wab16.png', 320, 140, function (d, w) {
        d.appendChild(u.text('Type a name for the new folder:'));
        var f = u.field(''); f.classList.add('sh-grow'); f.maxLength = 63;
        d.appendChild(u.row(f));
        var ok = u.button('OK', function () {
          var n = f.value.replace(/^\s+|\s+$/g, '');
          if (!n) return;
          var id = 'f' + (book.next++);
          book.folders.push({ id: id, name: n });
          at = { kind: 'folder', id: id }; persist(); drawTree(); drawList(); WM.close(w);
        });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
        setTimeout(function () { f.focus(); }, 20);
      });
    }
    function newGroupDialog() {
      var g = { id: '', name: '', folder: at.kind === 'folder' && at.id !== 'shared' ? at.id : 'main', members: [], details: {} };
      groupSheet(g, function (x) {
        x.id = 'g' + (book.next++);
        book.groups.push(x);
        at = { kind: 'group', id: x.id }; sel = []; persist(); drawTree(); drawList();
      }, true);
    }

    /* ----- the contact's property sheet ----- */
    function contactSheet(c, done, isNew) {
      var title = isNew ? 'Properties' : (nameOf(c) + ' Properties');
      u.box('ab-contact', title, I + 'wab16.png', 400, 480, function (d, w) {
        function fieldRow(p, label, key, width, wide) {
          var f = u.field(c[key] || ''); f.oninput = function () { c[key] = f.value; };
          if (width) f.style.width = width + 'px'; else f.classList.add('sh-grow');
          var t = u.text(label); t.style.width = (wide || 96) + 'px'; t.style.flex = '0 0 auto';
          p.appendChild(u.row(t, f));
          return f;
        }
        var pages = [];
        pages.push({ label: 'Name', build: function (p) {
          p.appendChild(u.text('Enter name and e-mail information about this contact here.'));
          var f1 = u.field(c.first), f2 = u.field(c.middle), f3 = u.field(c.last);
          [[f1, 'first'], [f2, 'middle'], [f3, 'last']].forEach(function (x) { x[0].oninput = function () { c[x[1]] = x[0].value; synth(); }; });
          f1.style.width = '84px'; f2.style.width = '60px'; f3.style.width = '84px';
          p.appendChild(u.row(u.text('First:'), f1, u.text('Middle:'), f2, u.text('Last:'), f3));
          fieldRow(p, 'Title:', 'title', 70, 40);
          var shownBox = u.editCombo([], c.display, function (v) { c.display = v; }, { max: 60 });
          shownBox.classList.add('sh-grow');
          p.appendChild(u.row(u.text('Display:'), shownBox));
          function synth() {
            var f = c.first, m = c.middle, l = c.last, o = [];
            if (f || l) {
              o.push([f, m, l].filter(function (x) { return x; }).join(' '));
              o.push([l, f].filter(function (x) { return x; }).join(' '));
              if (l && f) o.push(l + ', ' + f);
              if (c.nick) o.push(c.nick);
            }
            shownBox.setOptions(o.map(function (x) { return { value: x, label: x }; }), c.display);
          }
          synth();
          var nk = fieldRow(p, 'Nickname:', 'nick', 0, 58); nk.addEventListener('input', synth);
          var add = u.field(''); add.classList.add('sh-grow');
          var addBtn = u.button('Add', function () { addMail(); });
          p.appendChild(u.row(u.text('Add new:'), add, addBtn));
          var em = u.listBox([], { picked: -1, onPick: function () { sync(); } });
          em.style.flex = '1 1 auto'; em.style.minHeight = '70px';
          var side = el('div', null); side.style.cssText = 'display:flex;flex-direction:column;gap:6px;width:90px';
          var bEdit = u.button('Edit', function () {
            var i = em.picked(); if (i < 0) return;
            add.value = c.emails[i].a; c.emails.splice(i, 1); drawMail(); add.focus();
          });
          var bRem = u.button('Remove', function () { var i = em.picked(); if (i < 0) return; c.emails.splice(i, 1); drawMail(); });
          var bDef = u.button('Set as Default', function () {
            var i = em.picked(); if (i < 0) return;
            c.emails.forEach(function (e, j) { e.def = j === i; }); drawMail(i);
          });
          [bEdit, bRem, bDef].forEach(function (b) { b.style.minWidth = '0'; b.style.width = '90px'; side.appendChild(b); });
          var mid = el('div', null); mid.style.cssText = 'display:flex;gap:8px;flex:1 1 auto;min-height:0';
          mid.appendChild(em); mid.appendChild(side);
          p.appendChild(mid);
          function sync() { var i = em.picked(); bEdit.disabled = bRem.disabled = bDef.disabled = i < 0; }
          function drawMail(pick) {
            em.redraw(c.emails.map(function (e) { return { label: e.a + (e.def ? ' (Default E-Mail)' : '') }; }));
            if (pick !== undefined) em.pick(pick);
            sync();
          }
          function addMail() {
            var a = add.value.replace(/^\s+|\s+$/g, '');
            if (!a) return;
            c.emails.push({ a: a, def: !c.emails.length });
            add.value = ''; drawMail(c.emails.length - 1);
          }
          add.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); addMail(); } });
          drawMail();
          check(p, 'Send E-Mail using plain text only.', c.plain, function (v) { c.plain = v; });
        } });
        pages.push({ label: 'Home', build: function (p) {
          p.appendChild(u.text('Enter home information about this contact here.'));
          fieldRow(p, 'Street Address:', 'homeStreet'); fieldRow(p, 'City:', 'homeCity'); fieldRow(p, 'State/Province:', 'homeState');
          fieldRow(p, 'Zip Code:', 'homeZip'); fieldRow(p, 'Country/Region:', 'homeCountry');
          fieldRow(p, 'Phone:', 'homePhone'); fieldRow(p, 'Fax:', 'homeFax'); fieldRow(p, 'Cellular:', 'homeCell');
          var web = fieldRow(p, 'Personal Web Page:', 'homeWeb', 0, 110);
        } });
        pages.push({ label: 'Business', build: function (p) {
          p.appendChild(u.text('Enter business-related information about this contact here.'));
          fieldRow(p, 'Company:', 'bizCompany'); fieldRow(p, 'Job Title:', 'bizTitle'); fieldRow(p, 'Department:', 'bizDept');
          fieldRow(p, 'Office:', 'bizOffice'); fieldRow(p, 'Street Address:', 'bizStreet'); fieldRow(p, 'City:', 'bizCity');
          fieldRow(p, 'State/Province:', 'bizState'); fieldRow(p, 'Zip Code:', 'bizZip'); fieldRow(p, 'Country/Region:', 'bizCountry');
          fieldRow(p, 'Phone:', 'bizPhone'); fieldRow(p, 'Fax:', 'bizFax'); fieldRow(p, 'Pager:', 'bizPager');
          fieldRow(p, 'Business Web Page:', 'bizWeb', 0, 110);
        } });
        pages.push({ label: 'Personal', build: function (p) {
          p.appendChild(u.text('Enter personal information about this contact here.'));
          fieldRow(p, 'Spouse:', 'spouse');
          var ch = u.field(''); ch.classList.add('sh-grow');
          p.appendChild(u.row(u.text('Children:'), ch, u.button('Add', function () { addKid(); })));
          var kl = u.listBox([], { picked: -1 });
          kl.style.height = '60px'; kl.style.flex = '0 0 60px';
          var kb = el('div', null); kb.style.cssText = 'display:flex;gap:8px';
          kb.appendChild(kl); kl.style.flex = '1 1 auto';
          var kside = el('div', null); kside.style.cssText = 'display:flex;flex-direction:column;gap:6px;width:75px';
          kside.appendChild(u.button('Edit', function () { var i = kl.picked(); if (i < 0) return; ch.value = c.children[i]; c.children.splice(i, 1); drawKids(); }));
          kside.appendChild(u.button('Remove', function () { var i = kl.picked(); if (i < 0) return; c.children.splice(i, 1); drawKids(); }));
          kb.appendChild(kside); p.appendChild(kb);
          function drawKids() { kl.redraw(c.children.map(function (x) { return { label: x }; })); }
          function addKid() { var v = ch.value.replace(/^\s+|\s+$/g, ''); if (!v) return; c.children.push(v); ch.value = ''; drawKids(); }
          drawKids();
          fieldRow(p, 'Birthday:', 'birthday', 110); fieldRow(p, 'Anniversary:', 'anniversary', 110);
          var gd = u.combo([{ value: '', label: 'Unspecified' }, { value: 'Female', label: 'Female' }, { value: 'Male', label: 'Male' }], c.gender, function (v) { c.gender = v; });
          gd.style.width = '110px';
          p.appendChild(u.row(u.text('Gender:'), gd));
        } });
        pages.push({ label: 'Other', build: function (p) {
          p.appendChild(u.text('Add other information about this contact here.'));
          p.appendChild(u.text('Notes:'));
          var ta = document.createElement('textarea'); ta.className = 'w2k-field'; ta.value = c.notes; ta.spellcheck = false;
          ta.style.flex = '1 1 auto'; ta.style.resize = 'none';
          ta.oninput = function () { c.notes = ta.value; };
          ta.addEventListener('keydown', function (e) { e.stopPropagation(); });
          p.appendChild(ta);
          p.appendChild(u.text('Group membership:'));
          var inGroups = book.groups.filter(function (g) { return c.id && g.members.indexOf(c.id) >= 0; });
          var gl = u.listBox(inGroups.map(function (g) { return { label: g.name }; }), { picked: -1 });
          gl.style.flex = '0 0 60px';
          p.appendChild(gl);
        } });
        pages.push({ label: 'NetMeeting', build: function (p) {
          p.appendChild(u.text('Specify conferencing information for this contact here.'));
          var add = u.field(''); add.classList.add('sh-grow');
          p.appendChild(u.row(u.text('Add new:'), add, u.button('Add', function () {
            var v = add.value.replace(/^\s+|\s+$/g, ''); if (!v) return; c.servers.push(v); add.value = ''; draw();
          })));
          p.appendChild(u.text('Conferencing addresses:'));
          var l = u.listBox([], { picked: -1 }); l.style.flex = '1 1 auto';
          var side = el('div', null); side.style.cssText = 'display:flex;flex-direction:column;gap:6px;width:90px';
          side.appendChild(u.button('Edit', function () { var i = l.picked(); if (i < 0) return; add.value = c.servers[i]; c.servers.splice(i, 1); draw(); }));
          side.appendChild(u.button('Remove', function () { var i = l.picked(); if (i < 0) return; c.servers.splice(i, 1); draw(); }));
          var bx = el('div', null); bx.style.cssText = 'display:flex;gap:8px;flex:1 1 auto;min-height:0';
          bx.appendChild(l); bx.appendChild(side); p.appendChild(bx);
          function draw() { l.redraw(c.servers.map(function (x) { return { label: x }; })); }
          draw();
        } });
        pages.push({ label: 'Digital IDs', build: function (p) {
          p.appendChild(u.text('Select a digital ID to see its certificates, or import one for this contact.'));
          p.appendChild(u.text('Select an e-mail address:'));
          var em = u.combo(c.emails.length ? c.emails.map(function (e) { return { value: e.a, label: e.a }; }) : [{ value: '', label: '' }], c.emails.length ? c.emails[0].a : '');
          em.style.width = '240px'; p.appendChild(em);
          p.appendChild(u.text('Digital IDs:'));
          var l = u.listBox([], { picked: -1 }); l.style.flex = '1 1 auto'; p.appendChild(l);
          var side = u.row(u.button('Properties', function () { }), u.button('Set as Default', function () { }), u.button('Remove', function () { }));
          Array.prototype.forEach.call(side.children, function (b) { b.disabled = true; b.style.minWidth = '0'; });
          p.appendChild(side);
          var imp = u.button('Import...', function () {
            APPS.fileDialog({ mode: 'open', exts: ['cer'], kind: 'Digital IDs', onPick: function () {
              APPS.dialog.error('Address Book', 'The file does not contain a digital ID.', { icon: I + 'wab16.png', width: 340 });
            } });
          });
          imp.style.alignSelf = 'flex-start'; p.appendChild(imp);
        } });
        var sheet = u.tabs(d, pages);
        var ok = u.button('OK', function () {
          if (!nameOf(c) && !c.emails.length && !c.bizPhone && !c.homePhone) {
            if (isNew) { WM.close(w); return; }
          }
          WM.close(w); done(c);
        });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }

    /* ----- a group ----- */
    function groupSheet(g, done, isNew) {
      var src = JSON.parse(JSON.stringify(g));
      u.box('ab-group', isNew ? 'Properties' : (g.name + ' Properties'), I + 'wab16.png', 400, 440, function (d, w) {
        var members;
        ui().tabs(d, [{ label: 'Group', build: function (p) {
          p.appendChild(u.text('Type a name for your group, and then add members. You can add contacts from your Address Book, or add new names.'));
          var nm = u.field(src.name); nm.classList.add('sh-grow'); nm.maxLength = 60; nm.oninput = function () { src.name = nm.value; };
          p.appendChild(u.row(u.text('Group Name:'), nm));
          var sm = u.button('Select Members...', function () { selectMembers(src, draw); });
          var nc = u.button('New Contact...', function () {
            contactSheet(newContact(), function (c) {
              c.id = 'c' + (book.next++); c.folder = 'main'; book.contacts.push(c); src.members.push(c.id); persist(); draw(); drawList();
            }, true);
          });
          var rm = u.button('Remove', function () {
            var i = members.picked(); if (i < 0) return;
            var rows = src.members.map(byId).filter(function (x) { return x; });
            src.members = src.members.filter(function (m) { return !rows[i] || m !== rows[i].id; }); draw();
          });
          [sm, nc, rm].forEach(function (b) { b.style.minWidth = '0'; b.style.width = '110px'; });
          var cols = u.colHead(['Name', 'E-Mail Address'], [150, 150]);
          members = u.listBox([], { widths: [150, 150], picked: -1 });
          members.style.flex = '1 1 auto';
          var wrap = el('div', null); wrap.style.cssText = 'display:flex;gap:8px;flex:1 1 auto;min-height:0';
          var left = el('div', null, wrap); left.style.cssText = 'display:flex;flex-direction:column;flex:1 1 auto;min-width:0';
          left.appendChild(cols); left.appendChild(members);
          var side = el('div', null, wrap); side.style.cssText = 'display:flex;flex-direction:column;gap:6px;width:110px';
          side.appendChild(sm); side.appendChild(nc); side.appendChild(rm);
          p.appendChild(wrap);
          var ne = u.field(''); ne.classList.add('sh-grow');
          var nm2 = u.field(''); nm2.style.width = '120px';
          p.appendChild(u.row(u.text('Name:'), nm2, u.text('E-Mail:'), ne, u.button('Add', function () {
            if (!ne.value && !nm2.value) return;
            var c = newContact();
            c.display = nm2.value; if (ne.value) c.emails.push({ a: ne.value, def: true });
            c.id = 'c' + (book.next++); c.folder = 'main'; book.contacts.push(c); src.members.push(c.id);
            nm2.value = ne.value = ''; persist(); draw(); drawList();
          })));
          function draw() {
            var rows = src.members.map(byId).filter(function (x) { return x; });
            members.redraw(rows.map(function (c) { return { cols: [nameOf(c), mailOf(c)] }; }));
          }
          draw();
        } }, { label: 'Group Details', build: function (p) {
          p.appendChild(u.text('Enter any additional information about this group here.'));
          [['Name:', 'name'], ['Street Address:', 'street'], ['City:', 'city'], ['State/Province:', 'state'], ['Zip Code:', 'zip'],
           ['Country/Region:', 'country'], ['Phone:', 'phone'], ['Fax:', 'fax'], ['Web Page:', 'web']].forEach(function (f) {
            var x = u.field(src.details[f[1]] || ''); x.classList.add('sh-grow'); x.oninput = function () { src.details[f[1]] = x.value; };
            var t = u.text(f[0]); t.style.width = '96px'; t.style.flex = '0 0 auto';
            p.appendChild(u.row(t, x));
          });
          p.appendChild(u.text('Notes:'));
          var ta = document.createElement('textarea'); ta.className = 'w2k-field'; ta.value = src.details.notes || ''; ta.spellcheck = false;
          ta.style.flex = '1 1 auto'; ta.style.resize = 'none';
          ta.oninput = function () { src.details.notes = ta.value; };
          ta.addEventListener('keydown', function (e) { e.stopPropagation(); });
          p.appendChild(ta);
        } }]);
        var ok = u.button('OK', function () {
          if (!src.name.replace(/^\s+|\s+$/g, '')) {
            APPS.dialog.error('Address Book', 'You must type a name for this group.', { icon: I + 'wab16.png', width: 340 });
            return;
          }
          WM.close(w);
          Object.keys(src).forEach(function (k) { g[k] = src[k]; });
          done(g);
        });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }
    function selectMembers(src, draw) {
      var chosen = src.members.slice();
      u.box('ab-members', 'Select Group Members', I + 'wab16.png', 480, 330, function (d, w) {
        var cols = el('div', null, d); cols.style.cssText = 'display:flex;gap:8px;flex:1 1 auto;min-height:0;align-items:stretch';
        var all = book.contacts.slice().sort(function (a, b) { return nameOf(a).toLowerCase() < nameOf(b).toLowerCase() ? -1 : 1; });
        var leftList = u.listBox(all.map(function (c) { return { label: nameOf(c), icon: I + 'wab16.png' }; }), { picked: -1, onOpen: function () { pickOne(); } });
        var rightList = u.listBox([], { picked: -1 });
        leftList.style.flex = '1 1 0'; rightList.style.flex = '1 1 0';
        var mid = el('div', null); mid.style.cssText = 'display:flex;flex-direction:column;gap:6px;justify-content:center;width:84px';
        var pickBtn = u.button('Select ->', function () { pickOne(); });
        var delBtn = u.button('<- Remove', function () {
          var i = rightList.picked(); if (i < 0) return; chosen.splice(i, 1); draw2();
        });
        [pickBtn, delBtn].forEach(function (b) { b.style.minWidth = '0'; b.style.width = '84px'; mid.appendChild(b); });
        cols.appendChild(leftList); cols.appendChild(mid); cols.appendChild(rightList);
        function pickOne() {
          var i = leftList.picked(); if (i < 0) return;
          if (chosen.indexOf(all[i].id) < 0) chosen.push(all[i].id);
          draw2();
        }
        function draw2() { rightList.redraw(chosen.map(byId).filter(function (x) { return x; }).map(function (c) { return { label: nameOf(c), icon: I + 'wab16.png' }; })); }
        draw2();
        var ok = u.button('OK', function () { src.members = chosen; WM.close(w); draw(); });
        w.defButton = ok;
        d.appendChild(u.btnRow(ok, u.button('Cancel', function () { WM.close(w); })));
      });
    }

    /* ----- Find People ----- */
    var SERVICES = ['Address Book', 'Bigfoot Internet Directory Service', 'InfoSpace Internet Directory Service',
                    'InfoSpace Business Directory', 'Switchboard Business Directory', 'Verisign Internet Directory Service',
                    'WhoWhere Internet Directory Service'];
    function find() {
      var found = [];
      u.box('ab-find', 'Find People', I + 'search16.png', 480, 450, function (d, w) {
        var where = 'Address Book';
        var lk = u.combo(SERVICES.map(function (s) { return { value: s, label: s }; }), where, function (v) { where = v; });
        lk.style.width = '300px';
        d.appendChild(u.row(u.text('Look in:'), lk));
        var q = { name: '', email: '', addr: '', phone: '', other: '' }, crit = [];
        var pages = ui().tabs(d, [{ label: 'People', build: function (p) {
          [['Name:', 'name'], ['E-mail:', 'email'], ['Address:', 'addr'], ['Phone:', 'phone'], ['Other:', 'other']].forEach(function (f) {
            var x = u.field(''); x.classList.add('sh-grow'); x.oninput = function () { q[f[1]] = x.value; };
            x.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.stopPropagation(); e.preventDefault(); go(); } });
            var t = u.text(f[0]); t.style.width = '60px'; t.style.flex = '0 0 auto';
            p.appendChild(u.row(t, x));
          });
        } }, { label: 'Advanced', build: function (p) {
          p.appendChild(u.text('Define Criteria'));
          var fld = u.combo(opts(['Name', 'E-mail', 'Address', 'Phone', 'Other']), 'Name'); fld.style.width = '80px';
          var how = u.combo(opts(['contains', 'is', 'starts with', 'ends with', 'sounds like']), 'contains'); how.style.width = '90px';
          var val = u.field(''); val.classList.add('sh-grow');
          p.appendChild(u.row(fld, how, val));
          var cl = u.listBox([], { picked: -1 }); cl.style.flex = '1 1 auto';
          function draw() { cl.redraw(crit.map(function (c) { return { label: c.f + ' ' + c.h + ' ' + c.v }; })); }
          var addB = u.button('Add to list', function () { if (!val.value) return; crit.push({ f: fld.value(), h: how.value(), v: val.value }); val.value = ''; draw(); });
          var remB = u.button('Remove', function () { var i = cl.picked(); if (i < 0) return; crit.splice(i, 1); draw(); });
          var bx = el('div', null); bx.style.cssText = 'display:flex;gap:8px;flex:1 1 auto;min-height:0';
          bx.appendChild(cl);
          var side = el('div', null, bx); side.style.cssText = 'display:flex;flex-direction:column;gap:6px;width:90px';
          addB.style.minWidth = remB.style.minWidth = '0'; addB.style.width = remB.style.width = '90px';
          side.appendChild(addB); side.appendChild(remB);
          p.appendChild(bx);
        } }]);
        pages.style.flex = '0 0 150px';
        var cols = u.colHead(['Name', 'E-Mail Address', 'Business Phone', 'Home Phone'], [120, 130, 100, 100]);
        var res = u.listBox([], { widths: [120, 130, 100, 100], picked: -1, onOpen: function (i) { if (found[i]) { WM.close(w); at = { kind: 'root', id: null }; sel = [found[i].id]; drawTree(); drawList(); properties(); } } });
        res.style.flex = '1 1 auto'; res.style.minHeight = '90px';
        var info = u.text('');
        d.appendChild(cols); d.appendChild(res); d.appendChild(info);
        function matches(c) {
          var all = JSON.stringify(c);
          var ok = (!q.name || has(nameOf(c), q.name) || has(c.nick, q.name)) &&
            (!q.email || c.emails.some(function (e) { return has(e.a, q.email); })) &&
            (!q.addr || ['homeStreet', 'homeCity', 'homeState', 'homeZip', 'homeCountry', 'bizStreet', 'bizCity', 'bizState', 'bizZip', 'bizCountry'].some(function (k) { return has(c[k], q.addr); })) &&
            (!q.phone || ['homePhone', 'homeFax', 'homeCell', 'bizPhone', 'bizFax', 'bizPager'].some(function (k) { return has(c[k], q.phone); })) &&
            (!q.other || has(all, q.other));
          return ok && crit.every(function (k) {
            var hay = { 'Name': nameOf(c) + ' ' + c.nick, 'E-mail': c.emails.map(function (e) { return e.a; }).join(' '),
              'Address': [c.homeStreet, c.homeCity, c.bizStreet, c.bizCity].join(' '), 'Phone': [c.homePhone, c.bizPhone, c.homeCell].join(' '), 'Other': all }[k.f] || '';
            var h = hay.toLowerCase(), v = k.v.toLowerCase();
            return k.h === 'contains' ? h.indexOf(v) >= 0 : k.h === 'is' ? h.replace(/^\s+|\s+$/g, '') === v :
                   k.h === 'starts with' ? h.indexOf(v) === 0 : k.h === 'ends with' ? h.slice(-v.length) === v : h.indexOf(v.slice(0, 2)) >= 0;
          });
        }
        function go() {
          if (where !== 'Address Book') {
            found = []; res.redraw([]);
            info.textContent = 'The directory service could not be reached.';
            APPS.dialog.error('Find People', 'The connection to ' + where + ' failed. Check your network connection and try again.', { icon: I + 'search16.png', width: 400 });
            return;
          }
          found = book.contacts.filter(matches);
          res.redraw(found.map(function (c) { return { cols: [nameOf(c), mailOf(c), c.bizPhone, c.homePhone], icon: I + 'wab16.png' }; }));
          info.textContent = found.length + ' name(s) found.';
        }
        var fb = u.button('Find Now', function () { go(); });
        var stop = u.button('Stop', function () { }); stop.disabled = true;
        var clear = u.button('Clear All', function () {
          Object.keys(q).forEach(function (k) { q[k] = ''; });
          crit = []; found = []; res.redraw([]); info.textContent = '';
          Array.prototype.forEach.call(d.querySelectorAll('.w2k-field'), function (x) { x.value = ''; });
        });
        var cl = u.button('Close', function () { WM.close(w); });
        w.defButton = fb;
        d.appendChild(u.btnRow(fb, stop, clear, cl));
        setTimeout(function () { var f = d.querySelector('.w2k-field'); if (f) f.focus(); }, 20);
      });
    }
    function opts(l) { return l.map(function (x) { return { value: x, label: x }; }); }
    function check(host, label, on, fn) {
      var l = el('label', 'sh-row', host), c = el('input', null, l);
      c.type = 'checkbox'; c.checked = !!on; c.onchange = function () { fn(c.checked); };
      l.appendChild(document.createTextNode(label));
    }

    /* ----- actions ----- */
    function picked() { return sel.map(byId).filter(function (x) { return x; }); }
    function sendMail() {
      APPS.dialog.warning('Address Book',
        'There is no default mail client or the current mail client cannot fulfill the messaging request. Please run your mail program and set it as the default mail client.',
        { icon: I + 'wab16.png', width: 420 });
    }
    function dial() {
      var c = picked()[0];
      if (!c) return;
      var n = c.bizPhone || c.homePhone || c.homeCell;
      var win2 = APPS.run('dialer');
      if (win2 && win2.dl && n) win2.dl.type(n);
    }

    /* ----- files ----- */
    function readFile(done, exts, kind) {
      APPS.fileDialog({ mode: 'open', exts: exts, kind: kind, onPick: function (node) { if (node) done(String(node.body || '')); } });
    }
    function writeFile(name, exts, kind, text) {
      APPS.fileDialog({ mode: 'save', name: name, exts: exts, kind: kind, defExt: exts[0], onPick: function (n, full) {
        var t = FS.saveTarget(full, exts[0]);
        if (!t) { APPS.dialog.error('Address Book', 'Cannot write to ' + full + '.'); return; }
        t.body = text; t.size = Math.max(1, Math.ceil(text.length / 1024)); EXPLORERS.refreshAll();
      } });
    }
    function bring(list2) {
      list2.forEach(function (c) { c.id = 'c' + (book.next++); c.folder = at.kind === 'folder' ? at.id : 'main'; book.contacts.push(c); });
      sel = list2.map(function (c) { return c.id; });
      persist(); drawList();
    }
    function importCard() {
      readFile(function (text) {
        var got = cardsIn(text);
        if (!got.length) { APPS.dialog.error('Address Book', 'The file does not contain a business card.', { icon: I + 'wab16.png', width: 360 }); return; }
        bring(got);
      }, ['vcf'], 'vCard files');
    }
    function importCsv() {
      readFile(function (text) {
        var got = contactsOfCsv(text);
        if (!got.length) { APPS.dialog.error('Address Book', 'The file does not contain any contacts.', { icon: I + 'wab16.png', width: 360 }); return; }
        bring(got);
      }, ['csv', 'txt'], 'Text File (Comma Separated Values)');
    }
    function importWab() {
      readFile(function (text) {
        var i = text.indexOf('\n'), data = null;
        try { if (text.indexOf(HEAD) === 0) data = JSON.parse(text.slice(i + 1)); } catch (e) { }
        if (!data || !data.contacts) { APPS.dialog.error('Address Book', 'The file is not an Address Book file.', { icon: I + 'wab16.png', width: 360 }); return; }
        var map = {};
        data.contacts.forEach(function (c) { var old = c.id; c.id = 'c' + (book.next++); map[old] = c.id; c.folder = 'main'; book.contacts.push(c); });
        (data.groups || []).forEach(function (g) {
          g.id = 'g' + (book.next++); g.folder = 'main';
          g.members = g.members.map(function (m) { return map[m]; }).filter(function (m) { return m; });
          book.groups.push(g);
        });
        persist(); drawTree(); drawList();
      }, ['wab'], 'Address Book files');
    }
    function exportCard() { writeFile('Contacts.vcf', ['vcf'], 'vCard files', picked().map(cardOf).join('')); }
    function exportCsv() { writeFile('Contacts.csv', ['csv'], 'Text File (Comma Separated Values)', csvOf(book.contacts)); }
    function exportWab() { writeFile('Address Book.wab', ['wab'], 'Address Book files', HEAD + '\r\n' + JSON.stringify(book)); }

    persist();
    drawTree(); drawList();
    setTimeout(function () { list.focus(); }, 20);

    return {
      win: win, list: list, book: book,
      picked: picked, canDeleteNode: canDeleteNode, newContact: newContactDialog, newGroup: newGroupDialog, newFolder: newFolder,
      properties: properties, remove: remove, find: find, sendMail: sendMail, dial: dial,
      importWab: importWab, importCard: importCard, importCsv: importCsv, exportWab: exportWab, exportCard: exportCard, exportCsv: exportCsv,
      importText: function (text) { var got = cardsIn(text); if (got.length) bring(got); },
      selectAll: function () { sel = shown().map(function (c) { return c.id; }); drawList(); },
      refresh: function () { book = loadBook(); drawTree(); drawList(); },
      sort: sort, sortBy: function () { return sortKey; }, asc: function () { return asc; },
      bar: function (k) { return bars[k]; }, setBar: setBar,
      add: function (c) { var n = newContact(); Object.keys(c).forEach(function (k) { n[k] = c[k]; }); add(n); return n; },
      pick: function (ids) { sel = ids; drawList(); }, goto: function (kind, id) { at = { kind: kind, id: id }; sel = []; drawTree(); drawList(); },
      shown: shown, contactSheet: contactSheet, groupSheet: groupSheet, drawTree: drawTree, drawList: drawList,
      status: function () { return st1.textContent; }
    };
  }

  function injectCss() {
    if (document.getElementById('ab-css')) return;
    var s = document.createElement('style');
    s.id = 'ab-css';
    s.textContent =
      '.ab-wrap{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--face)}' +
      '.ab-bar{flex:0 0 28px;display:flex;align-items:center;padding:0 2px;gap:2px;border-bottom:1px solid #808080;box-shadow:0 1px 0 #fff}' +
      '.ab-btn{height:24px;display:flex;align-items:center;gap:4px;padding:0 6px;border:0;background:transparent;cursor:default;line-height:14px;color:#000;font:inherit}' +
      '.ab-btn:hover:not(.dis){box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #808080}' +
      '.ab-btn:active:not(.dis){box-shadow:inset 1px 1px 0 #808080,inset -1px -1px 0 #fff}' +
      '.ab-btn.dis{color:#808080}.ab-btn.dis img{opacity:.45}' +
      '.ab-sep{flex:0 0 2px;height:22px;margin:0 4px;box-shadow:inset 1px 0 0 #808080,inset -1px 0 0 #fff}' +
      '.ab-main{flex:1 1 auto;min-height:0;display:flex;gap:4px;padding:4px}' +
      '.ab-tree{flex:0 0 170px;display:flex;flex-direction:column;min-height:0}' +
      '.ab-treehead{height:18px;line-height:16px;padding:0 4px;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #808080}' +
      '.ab-treelist{flex:1 1 auto;min-height:0;overflow:auto;background:#fff;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.ab-node{display:flex;align-items:center;gap:4px;height:18px;line-height:14px;white-space:nowrap;cursor:default;padding-right:4px}' +
      '.ab-node.sel{background:var(--sel);color:var(--seltext)}' +
      '.ab-right{flex:1 1 auto;min-width:0;display:flex;flex-direction:column}' +
      '.ab-cols{flex:0 0 18px;overflow:hidden}' +
      '.ab-list{flex:1 1 auto;min-height:0;outline:0}' +
      '.ab-status{flex:0 0 20px}';
    document.head.appendChild(s);
  }

  /* ---------- the program ---------- */
  APPS.registry.wab = {
    label: 'Address Book', icon: I + 'wab32.png', icon16: I + 'wab16.png',
    exe: 'wab.exe', size: 144, dir: 'C:\\Citrouille\\System', group: 'Accessories',
    comment: 'Keeps the names, addresses and phone numbers of the people you know',
    /* a .vcf opened from a folder is read into the book; the book's own .wab is the book itself */
    run: function (node, path) {
      var w = open();
      if (node && /\.vcf$/i.test(node.name) && w.ab) w.ab.importText(String(node.body || ''));
      return w;
    }
  };

  return { open: open, cardOf: cardOf, cardsIn: cardsIn, csvOf: csvOf, contactsOfCsv: contactsOfCsv, newContact: newContact, nameOf: nameOf };
})();
