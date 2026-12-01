/* Citrouille Tarte 2000 - Help

   One window, laid out like the period's help viewer: a toolbar, the Contents, Index and
   Search tabs on the left, and the topic on the right. Every topic describes only what
   this machine actually does. Each program's Help Topics opens its own page. */

var HELP = (function () {

  var I = 'assets/icons/', UI = 'assets/ui/', GL = 'assets/ui/glyphs/';

  /* ---------- the topics ---------- */

  function steps(list) { return '<ol>' + list.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>'; }
  function bullets(list) { return '<ul>' + list.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>'; }
  function notes(list) { return '<p class="hp-head">Notes</p>' + bullets(list); }
  function b(s) { return '<b>' + s + '</b>'; }

  /* id: [title, index words, body, related topics] */
  var T = {
    usinghelp: ['Using Help', ['Help', 'finding topics', 'Index', 'Search'],
      '<p>Help explains how to use Citrouille Tarte 2000 and the programs that come with it. There are three ways to find a topic:</p>' +
      bullets([b('Contents') + ' lists the topics by subject. Click a book to open it, and then click a topic.',
               b('Index') + ' lists words in alphabetical order. Type the first letters of a word, and then click ' + b('Display') + '.',
               b('Search') + ' finds every topic that contains a word. Type the word, click ' + b('List Topics') + ', and then double-click a topic.']) +
      notes(['The ' + b('Help Topics') + ' command on a program\'s Help menu opens Help at the topic for that program.',
             'To go back to a topic you have already read, click ' + b('Back') + '. To give the topic more room, click ' + b('Hide') + '.']),
      ['desktop', 'startprog']],

    desktop: ['The desktop', ['desktop', 'icons', 'My Computer', 'Recycle Bin'],
      '<p>The desktop is the screen you see when the computer has started. Its icons open the places you use most:</p>' +
      bullets([b('My Computer') + ' shows the disk drives and Control Panel.',
               b('File Explorer') + ' shows the folders on drive C.',
               b('Recycle Bin') + ' holds the files and folders you have deleted.']) +
      '<p>To open an icon, double-click it. To see what else you can do with it, right-click it.</p>',
      ['startprog', 'browse', 'display']],

    startprog: ['Starting a program', ['programs, starting', 'Start menu', 'Run', 'Accessories'],
      steps(['Click ' + b('Start') + ', and then point to ' + b('Programs') + '.',
             'Point to ' + b('Accessories') + '.',
             'Click the program you want.']) +
      notes(['Sound is in the ' + b('Entertainment') + ' folder inside Accessories.',
             'You can also start a program by its name. Click ' + b('Start') + ', click ' + b('Run') +
             ', type the name, such as <b>calc</b> or <b>notepad</b>, and then click ' + b('OK') + '.']),
      ['taskbar', 'calc', 'notepad']],

    taskbar: ['Using the taskbar', ['taskbar', 'windows, switching', 'Quick Launch'],
      '<p>Each open window has a button on the taskbar. Click a button to bring its window to the front, and click it again to minimise the window.</p>' +
      '<p>The icons beside the ' + b('Start') + ' button are Quick Launch. Click one to start its program.</p>' +
      '<p>Right-click an empty part of the taskbar to cascade or tile the open windows, to open Task Manager, or to choose the toolbars the taskbar shows.</p>',
      ['startprog', 'taskmgr']],

    shutdown: ['Shutting down the computer', ['shutting down', 'turning off'],
      steps(['Save any documents you have open.',
             'Click ' + b('Start') + ', and then click ' + b('Shut Down') + '.',
             'When the screen says <b>It is now safe to turn off your computer</b>, you can switch it off.']),
      ['desktop']],

    browse: ['Finding your way around your disks', ['folders, opening', 'drives', 'Address bar', 'File Explorer'],
      steps(['Double-click ' + b('My Computer') + '.',
             'Double-click a drive, and then double-click folders to open them.']) +
      notes([b('Back') + ' and ' + b('Forward') + ' move between the places you have looked at, and ' + b('Up') + ' opens the folder that contains this one.',
             'You can also type a location, such as <b>C:\\My Documents</b>, in the Address bar and press ENTER.',
             'To see all the folders in a list on the left, right-click a folder and then click ' + b('Explore') + '.']),
      ['newitem', 'copy', 'find']],

    newitem: ['Creating a folder or document', ['folders, creating', 'documents, creating', 'New'],
      steps(['Open the folder where you want the new item.',
             'On the ' + b('File') + ' menu, point to ' + b('New') + ', and then click ' + b('Folder') + ' or the kind of document you want.',
             'Type a name for it, and then press ENTER.']) +
      notes(['You can also right-click a blank part of a folder or of the desktop, and then point to ' + b('New') + '.']),
      ['rename', 'browse']],

    rename: ['Renaming a file or folder', ['renaming', 'names'],
      steps(['Right-click the file or folder, and then click ' + b('Rename') + '.',
             'Type the new name, and then press ENTER.']) +
      notes(['A name cannot contain any of these characters: \\ / : * ? " &lt; &gt; |']),
      ['newitem']],

    copy: ['Copying and moving files', ['copying', 'moving', 'floppy disks', 'Send To'],
      '<p>To move a file or folder, drag it to the folder where you want it.</p>' +
      '<p>To copy a file or folder:</p>' +
      steps(['Right-click it, and then click ' + b('Copy') + '.',
             'Open the folder where you want the copy, right-click a blank part of it, and then click ' + b('Paste') + '.']) +
      notes(['To copy a file to a floppy disk, right-click it, point to ' + b('Send To') + ', and then click ' + b('3\u00BD Floppy (A:)') + '.']),
      ['delete', 'shortcuts']],

    delete: ['Deleting files and using the Recycle Bin', ['deleting', 'Recycle Bin', 'restoring files'],
      '<p>To delete a file or folder, right-click it, and then click ' + b('Delete') + '. It goes to the Recycle Bin and stays there until the bin is emptied.</p>' +
      '<p>To get a deleted file back:</p>' +
      steps(['Double-click ' + b('Recycle Bin') + '.',
             'Right-click the file, and then click ' + b('Restore') + '.']) +
      notes(['To remove everything in the Recycle Bin for good, right-click ' + b('Recycle Bin') + ', and then click ' + b('Empty Recycle Bin') + '.']),
      ['copy']],

    find: ['Searching for files and folders', ['searching', 'finding files', 'Find'],
      steps(['Click ' + b('Start') + ', point to ' + b('Find') + ', and then click ' + b('Files or Folders') + '.',
             'In ' + b('Search for files or folders named') + ', type all or part of the name.',
             'To find files that contain a word, type the word in ' + b('Containing text') + '.',
             'In ' + b('Look in') + ', click the drive or folder to search, and then click ' + b('Search Now') + '.']),
      ['browse']],

    shortcuts: ['Creating a shortcut', ['shortcuts'],
      '<p>A shortcut opens a file, a folder or a program from somewhere else, such as the desktop.</p>' +
      bullets(['To put a shortcut on the desktop, right-click the item, point to ' + b('Send To') + ', and then click ' + b('Desktop (create shortcut)') + '.',
               'To make a shortcut in the same folder, right-click the item, and then click ' + b('Create Shortcut') + '.']),
      ['copy']],

    calc: ['Using Calculator', ['Calculator', 'arithmetic', 'memory'],
      '<p>Calculator works like a pocket calculator. Click its buttons, or type the numbers and signs on the keyboard.</p>' +
      bullets(['Press ENTER or click ' + b('=') + ' for the result. Clicking ' + b('=') + ' again repeats the last operation.',
               b('C') + ' clears the calculation, ' + b('CE') + ' clears the number being typed, and ' + b('Backspace') + ' removes its last digit.',
               b('MS') + ' stores the number on show, ' + b('MR') + ' brings it back, ' + b('M+') + ' adds to it, and ' + b('MC') + ' clears it. An M shows while a number is stored.',
               'To use the result in another program, click ' + b('Copy') + ' on the ' + b('Edit') + ' menu.']),
      ['startprog']],

    cmd: ['Using Command Prompt', ['Command Prompt', 'commands', 'DIR', 'batch files'],
      '<p>Command Prompt carries out commands typed at the keyboard. Type a command, and then press ENTER.</p>' +
      bullets([b('DIR') + ' lists the files in the current folder.',
               b('CD') + ' changes to another folder, and ' + b('CD..') + ' goes up one.',
               b('COPY') + ', ' + b('MOVE') + ', ' + b('REN') + ' and ' + b('DEL') + ' copy, move, rename and delete files.',
               b('MD') + ' and ' + b('RD') + ' make and remove folders.',
               b('TYPE') + ' shows what a text file contains, and ' + b('CLS') + ' clears the screen.',
               b('EXIT') + ' closes Command Prompt.']) +
      '<p>To see every command, type <b>HELP</b>.</p>' +
      notes(['Typing the name of a program, such as <b>notepad</b>, starts it. Typing the name of a document opens it, and a batch file (.bat) runs its commands one after another.',
             'The UP ARROW key brings back the commands you typed before. TAB finishes a file name.']),
      ['startprog']],

    paint: ['Using Citrouille Paint', ['Citrouille Paint', 'drawing', 'pictures, editing', 'Magnifier', 'zoom'],
      steps(['Click a tool in the tool box on the left.',
             'Click a colour at the bottom of the window. The left mouse button picks the drawing colour, and the right button the background colour.',
             'Drag on the picture to draw.']) +
      notes([b('Undo') + ' on the ' + b('Edit') + ' menu takes back the last three changes.',
             'To see part of the picture larger, click the ' + b('Magnifier') + ', and then click that part. Click it again to go back to normal size. ' +
             b('Zoom') + ' on the ' + b('View') + ' menu has more sizes, and ' + b('Show Grid') + ' at 400% and over.',
             'To use the picture as the desktop background, click ' + b('Set As Wallpaper') + ' on the ' + b('File') + ' menu.']),
      ['imageview', 'display']],

    imageview: ['Using Image Viewer', ['Image Viewer', 'pictures, viewing'],
      '<p>Image Viewer shows pictures. Double-click a picture file to open it.</p>' +
      bullets(['On the ' + b('View') + ' menu, ' + b('Zoom In') + ' and ' + b('Zoom Out') + ' change the size, ' + b('Best Fit') +
               ' fits the picture to the window, and ' + b('Actual Size') + ' shows it at its own size.',
               'To change a picture, right-click the file, and then click ' + b('Edit') + '. It opens in Citrouille Paint.']),
      ['paint']],

    notepad: ['Using Notepad', ['Notepad', 'text files'],
      '<p>Notepad writes and edits plain text, with no fonts or formatting.</p>' +
      bullets(['To find a word, click ' + b('Find') + ' on the ' + b('Search') + ' menu. ' + b('Find Next') + ' finds the next one.',
               'To put the time and date in the text, click ' + b('Time/Date') + ' on the ' + b('Edit') + ' menu.',
               b('Word Wrap') + ' on the ' + b('Edit') + ' menu fits long lines into the window.']) +
      '<p>For documents with fonts and formatting, use Taperlettre.</p>',
      ['taperlettre']],

    sound: ['Using Sound', ['Sound', 'playing sounds', 'volume'],
      '<p>Sound plays sound files. Double-click a sound file to open it, and then click ' + b('Play') + '. ' + b('Stop') + ' stops it.</p>' +
      notes(['To set the volume, double-click the speaker next to the clock on the taskbar.']),
      ['sounds']],

    taperlettre: ['Using Taperlettre', ['Taperlettre', 'documents', 'formatting', 'bold', 'cunaric', 'font size', 'objects'],
      '<p>Taperlettre writes documents with fonts and formatting, and saves them as .doc files.</p>' +
      bullets(['Select the text to change, and then click ' + b('B') + ' for bold, ' + b('C') + ' for cunaric or ' + b('U') +
               ' for underline on the format bar, or pick a font in the font box.',
               'To change the size of the text, pick a size in the size box on the format bar. To use a size that is not in the list, click in the box, type a size from 1 to 1638, and then press ENTER. ' +
               b('Font') + ' on the ' + b('Format') + ' menu sets the font, style and size together.',
               'The alignment buttons line text up on the left, in the centre or on the right, and the bullet button makes a list.',
               'To put a picture in a document, click ' + b('Object') + ' on the ' + b('Insert') + ' menu. ' + b('Create New') +
               ' draws one in Citrouille Paint, and ' + b('Create from File') + ' uses a picture or file you already have.',
               'To put in the date or the time, click ' + b('Date and Time') + ' on the ' + b('Insert') + ' menu.']),
      ['notepad', 'paint']],

    taskmgr: ['Using Task Manager', ['Task Manager', 'programs, closing', 'End Task'],
      '<p>Task Manager shows the programs that are running and how busy the computer is. To open it, right-click an empty part of the taskbar, and then click ' + b('Task Manager') + '.</p>' +
      bullets([b('Applications') + ' lists the open programs. To close one that has stopped responding, click it, and then click ' + b('End Task') + '.',
               b('Processes') + ' lists every program file that is running.',
               b('Performance') + ' shows how much of the processor and memory is in use.']),
      ['taskbar']],

    control: ['Using Control Panel', ['Control Panel', 'settings'],
      '<p>Control Panel holds the computer\'s settings. To open it, click ' + b('Start') + ', point to ' + b('Settings') +
      ', and then click ' + b('Control Panel') + '. It is also in My Computer.</p>' +
      '<p>Double-click an icon to change its settings.</p>',
      ['display', 'datetime', 'sounds', 'fonts']],

    display: ['Changing the desktop background', ['wallpaper', 'background', 'Display'],
      steps(['Right-click a blank part of the desktop, and then click ' + b('Properties') + '.',
             'On the ' + b('Background') + ' tab, click a picture in the list, or click ' + b('Browse') + ' to find one.',
             'In ' + b('Picture Display') + ', click ' + b('Centre') + ', ' + b('Tile') + ' or ' + b('Stretch') + '.',
             'Click ' + b('OK') + '.']) +
      notes(['For a plain background, click ' + b('(None)') + '.',
             'Display in Control Panel opens the same window.']),
      ['saver', 'paint']],

    saver: ['Using a screen saver', ['screen saver'],
      '<p>A screen saver blanks the screen when the computer has not been used for a while.</p>' +
      steps(['Right-click a blank part of the desktop, click ' + b('Properties') + ', and then click the ' + b('Screen Saver') + ' tab.',
             'In the ' + b('Screen Saver') + ' box, click ' + b('Blank') + '.',
             'In ' + b('Wait') + ', type the number of minutes, and then click ' + b('OK') + '.']) +
      notes(['To bring the screen back, move the mouse or press any key.',
             'Click ' + b('Preview') + ' to see the screen saver straight away.']),
      ['display']],

    datetime: ['Setting the date and time', ['date', 'time', 'clock', 'calendar'],
      steps(['Double-click the clock on the taskbar.',
             'Click the month, type the year, and then click the day on the calendar.',
             'Type the time. PM marks the morning, and MM the afternoon and evening.',
             'Click ' + b('OK') + '.']) +
      notes(['Clicking the clock once shows this month\'s calendar.',
             'Date/Time in Control Panel opens the same window.']),
      ['control']],

    sounds: ['Changing sounds and the volume', ['sounds', 'volume', 'Sounds and Multimedia'],
      steps(['In Control Panel, double-click ' + b('Sounds and Multimedia') + '.',
             'Click an event in the list to see the sound it plays, and click the play button to hear it.',
             'Drag the ' + b('Sound Volume') + ' slider to set the volume.',
             'Click ' + b('OK') + '.']) +
      notes(['To take the speaker off the taskbar, clear ' + b('Show volume control on the taskbar') + '.']),
      ['sound', 'control']],

    fonts: ['Looking at your fonts', ['fonts'],
      '<p>The fonts on the computer are kept in the Fonts folder. To see them, double-click ' + b('Fonts') + ' in Control Panel.</p>',
      ['control']]
  };

  /* A topic the dictionary of the language of menus and dialogs translates is shown in
     it, title, index words and body alike (see js/lang.js); the related topics stay. */
  var HT = LANG.help();
  Object.keys(HT).forEach(function (id) {
    if (T[id]) T[id] = [HT[id][0], HT[id][1], HT[id][2], T[id][3]];
  });

  var BOOKS = [
    ['Introducing Citrouille Tarte 2000', ['usinghelp', 'desktop', 'startprog', 'taskbar', 'shutdown']],
    ['Files and folders', ['browse', 'newitem', 'rename', 'copy', 'delete', 'find', 'shortcuts']],
    ['Accessories', ['calc', 'paint', 'cmd', 'imageview', 'notepad', 'sound', 'taperlettre', 'taskmgr']],
    ['Control Panel', ['control', 'display', 'saver', 'datetime', 'sounds', 'fonts']]
  ];
  var HOME = 'usinghelp';

  /* the Index: every word, and the topics it leads to */
  var INDEX = {};
  Object.keys(T).forEach(function (id) {
    T[id][1].forEach(function (k) { (INDEX[k] = INDEX[k] || []).push(id); });
  });
  var WORDS = Object.keys(INDEX).sort(function (a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; });

  function plain(id) {
    var d = document.createElement('div');
    d.innerHTML = T[id][2];
    return (T[id][0] + ' ' + d.textContent).toLowerCase();
  }

  /* ---------- the window ---------- */

  var win = null, st = null;

  /* Each program's help is a file in C:\Citrouille\Help, and the rest is in tarte.chm. A
     help file that has been deleted or renamed cannot be shown; one opened directly, from
     wherever it is, can. */
  var FILE_OF = { calc: 'calc.chm', paint: 'citpaint.chm', cmd: 'cmd.chm', notepad: 'notepad.chm',
                  imageview: 'imgview.chm', sound: 'sndrec.chm', taskmgr: 'taskmgr.chm', taperlettre: 'taperlettre.chm' };
  function open(topic, fromFile) {
    if (topic && !T[topic]) topic = null;
    var need = 'C:\\Citrouille\\Help\\' + (FILE_OF[topic] || 'tarte.chm');
    if (!fromFile && !FS.resolve(need)) {
      APPS.dialog.error('Citrouille Help', 'Cannot find the file ' + need + '.', { icon: I + 'sm-help16.png' });
      return null;
    }
    if (win && WM.list.indexOf(win) >= 0) {
      WM.restore(win); WM.focus(win);
      if (topic || !st.cur) show(topic || HOME);
      return win;
    }
    st = { cur: null, back: [], fwd: [], hidden: false, openBooks: {}, tabs: null, at: null };
    win = WM.open({
      id: 'help', title: 'Citrouille Tarte 2000', icon: I + 'sm-help16.png',
      width: 600, height: 430, minWidth: 360, minHeight: 240,
      build: build,
      onClose: function () { win = null; }
    });
    win.accel = keys;
    show(topic || HOME);
    return win;
  }

  var page, treeEl, backBtn, fwdBtn, hideBtn, optBtn, left, navTabs, indexTab = {}, searchTab = {};

  /* The viewer's keys, which work wherever its focus is: Alt+C, Alt+N and Alt+S bring up
     Contents, Index and Search, Alt+O drops the Options menu, Alt+Left and Alt+Right are
     Back and Forward, Alt+D displays the topic picked in Index or Search and Alt+L lists
     the topics in Search, and F6 moves between the tabs and the topic. */
  function keys(e) {
    var k = e.key;
    if (e.altKey && !e.ctrlKey) {
      if (k === 'ArrowLeft') { back(); return true; }
      if (k === 'ArrowRight') { forward(); return true; }
      var ch = (k.length === 1 ? k : String(e.code || '').replace(/^Key/, '')).toLowerCase();
      var tab = { c: 0, n: 1, s: 2 }[ch];
      if (tab != null) {
        if (st.hidden) toggleTabs();
        navTabs.show(tab);
        focusNav();
        return true;
      }
      if (ch === 'o') { options(true); return true; }
      if (ch === 'd') {
        if (navTabs.current() === 1 && indexTab.display) indexTab.display();
        if (navTabs.current() === 2 && searchTab.display) searchTab.display();
        return true;
      }
      if (ch === 'l') { if (navTabs.current() === 2 && searchTab.find) searchTab.find(); return true; }
      return false;
    }
    if (k === 'F6' && !e.ctrlKey && !e.shiftKey) {
      if (left.contains(document.activeElement) && !st.hidden) page.focus(); else focusNav();
      return true;
    }
    return false;
  }
  /* the control the keyboard starts in on the tab that is showing */
  function focusNav() {
    if (st.hidden) { page.focus(); return; }
    var i = navTabs.current();
    if (i === 0) treeEl.focus();
    else if (i === 1 && indexTab.field) { indexTab.field.focus(); indexTab.field.select(); }
    else if (i === 2 && searchTab.field) { searchTab.field.focus(); searchTab.field.select(); }
  }
  /* the Options button's menu, dropped by a click or by Alt+O */
  function options(viaKey) {
    var r = optBtn.getBoundingClientRect(), sr = document.getElementById('screen').getBoundingClientRect(), k = sr.width / SCREEN.w;
    Menu.show(Math.round((r.left - sr.left) / k), Math.round((r.bottom - sr.top) / k), [
      { label: st.hidden ? 'Show &Tabs' : 'Hide &Tabs', action: toggleTabs },
      { label: '&Back', disabled: !st.back.length, action: back },
      { label: '&Forward', disabled: !st.fwd.length, action: forward },
      { label: '&Home', action: function () { show(HOME); } },
      '-',
      { label: '&Print...', action: function () { APPS.noPrinter('Citrouille Help'); } }
    ], { first: viaKey, cues: viaKey });
  }

  function tbButton(host, label, glyph, fn) {
    var bt = document.createElement('button');
    bt.className = 'hp-tb';
    /* the picture and the label are centred on whole pixels (see .pxm and .pxc in
       win2k.css), so a button of odd width does not blur them */
    if (glyph) { var im = document.createElement('img'); im.className = 'pxm'; im.src = glyph; im.alt = ''; bt.appendChild(im); }
    var sp = document.createElement('span'); sp.className = 'pxc'; sp.textContent = label; bt.appendChild(sp);
    bt.onmousedown = function (e) { e.preventDefault(); };
    bt.onclick = fn;
    host.appendChild(bt);
    return bt;
  }

  function build(body) {
    injectCss();
    var u = SHELL._ui;
    var wrap = document.createElement('div');
    wrap.className = 'hp-wrap';
    body.appendChild(wrap);

    var bar = document.createElement('div');
    bar.className = 'hp-bar';
    wrap.appendChild(bar);
    hideBtn = tbButton(bar, 'Hide', GL + 'hp-hide.png', toggleTabs);
    backBtn = tbButton(bar, 'Back', UI + 'tb-back.png', back);
    fwdBtn = tbButton(bar, 'Forward', UI + 'tb-fwd.png', forward);
    optBtn = tbButton(bar, 'Options', GL + 'hp-options.png', function () { options(false); });

    var main = document.createElement('div');
    main.className = 'hp-main';
    wrap.appendChild(main);
    left = document.createElement('div');
    left.className = 'hp-left';
    main.appendChild(left);
    page = document.createElement('div');
    page.className = 'hp-page';
    page.tabIndex = 0;                  /* F6 and Tab reach the topic, to scroll it */
    main.appendChild(page);

    navTabs = u.tabs(left, [
      { label: 'Contents', build: function (p) {
        treeEl = document.createElement('div');
        treeEl.className = 'hp-box hp-tree';
        treeEl.tabIndex = 0;
        treeEl.addEventListener('keydown', treeKeys);
        p.appendChild(treeEl);
        drawTree();
      } },
      { label: 'Index', build: function (p) {
        p.appendChild(u.text('Type in the keyword to find:'));
        var f = u.field('');
        p.appendChild(f);
        var list = document.createElement('div');
        list.className = 'hp-box hp-list';
        p.appendChild(list);
        var rows = [];
        WORDS.forEach(function (w) {
          var ids = INDEX[w];
          rows.push({ label: w, id: ids.length === 1 ? ids[0] : null, indent: 0 });
          if (ids.length > 1) ids.forEach(function (id) { rows.push({ label: T[id][0], id: id, indent: 1 }); });
        });
        var picked = -1;
        function draw() {
          list.innerHTML = '';
          rows.forEach(function (r, i) {
            var d = document.createElement('div');
            d.className = 'hp-irow' + (i === picked ? ' sel' : '');
            d.style.paddingLeft = (3 + r.indent * 14) + 'px';
            var s = document.createElement('span'); s.textContent = r.label; d.appendChild(s);
            d.onmousedown = function () { picked = i; draw(); };
            d.ondblclick = display;
            list.appendChild(d);
          });
        }
        function display() {
          var r = rows[picked];
          if (!r) return;
          if (r.id) { show(r.id); return; }
          /* a word with several topics: the first of them under it */
          if (rows[picked + 1] && rows[picked + 1].id) show(rows[picked + 1].id);
        }
        f.addEventListener('input', function () {
          var t = f.value.toLowerCase();
          for (var i = 0; i < rows.length; i++) {
            if (!rows[i].indent && rows[i].label.toLowerCase().indexOf(t) === 0) { picked = i; break; }
          }
          draw();
          var el = list.children[picked];
          if (el) list.scrollTop = el.offsetTop - list.offsetTop;
        });
        /* Enter displays the word that is picked, and the arrows move down and up the list
           while the typing stays in the box */
        f.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') display();
          if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
          e.preventDefault();
          picked = Math.max(0, Math.min(rows.length - 1, picked + (e.key === 'ArrowDown' ? 1 : -1)));
          draw();
          var el = list.children[picked];
          if (el) el.scrollIntoView({ block: 'nearest' });
        });
        indexTab = { field: f, display: display };
        draw();
        var go = u.button('Display', display);
        p.appendChild(u.btnRow(go));
      } },
      { label: 'Search', build: function (p) {
        p.appendChild(u.text('Type in the keyword to find:'));
        var f = u.field('');
        var listBtn = u.button('List Topics', find);
        p.appendChild(u.row(f, listBtn));
        f.classList.add('sh-grow');
        p.appendChild(u.text('Select topic to display:'));
        var list = document.createElement('div');
        list.className = 'hp-box hp-list';
        p.appendChild(list);
        var found = [], picked = -1;
        function draw() {
          list.innerHTML = '';
          found.forEach(function (id, i) {
            var d = document.createElement('div');
            d.className = 'hp-irow' + (i === picked ? ' sel' : '');
            var s = document.createElement('span'); s.textContent = T[id][0]; d.appendChild(s);
            d.onmousedown = function () { picked = i; draw(); };
            d.ondblclick = function () { show(id); };
            list.appendChild(d);
          });
        }
        function find() {
          var words = f.value.toLowerCase().split(/\s+/).filter(Boolean);
          found = !words.length ? [] : Object.keys(T).filter(function (id) {
            var t = plain(id);
            return words.every(function (w) { return t.indexOf(w) >= 0; });
          });
          picked = found.length ? 0 : -1;
          draw();
          if (!found.length && words.length) APPS.dialog('Citrouille Help', 'No topics found.');
        }
        f.addEventListener('keydown', function (e) { if (e.key === 'Enter') find(); });
        function display() { if (found[picked]) show(found[picked]); }
        searchTab = { field: f, find: find, display: display };
        p.appendChild(u.btnRow(u.button('Display', display)));
      } }
    ]);
  }

  /* the Contents tree: books that open and close, and the topics in them */
  /* st.at is the row picked in the tree, 'b' and a book's number or 't' and a topic's
     id; it follows the topic on show, and the arrow keys move it. treeRows lists the rows
     as they are drawn. */
  var treeRows = [];
  function drawTree() {
    if (!treeEl) return;
    treeEl.innerHTML = '';
    treeRows = [];
    BOOKS.forEach(function (bk, i) {
      var openBk = !!st.openBooks[i];
      var r = row(bk[0], I + 'help-book16.png', 0, st.at === 'b' + i);
      treeRows.push('b' + i);
      r.onmousedown = function () { st.at = 'b' + i; st.openBooks[i] = !openBk; drawTree(); };
      if (!openBk) return;
      bk[1].forEach(function (id) {
        var t = row(T[id][0], I + 'help-page16.png', 1, st.at === 't' + id);
        treeRows.push('t' + id);
        t.onmousedown = function () { show(id); };
      });
    });
    var on = treeEl.querySelector('.hp-trow.sel');
    if (on && treeEl === document.activeElement) on.scrollIntoView({ block: 'nearest' });
    function row(label, icon, depth, sel) {
      var d = document.createElement('div');
      d.className = 'hp-trow' + (sel ? ' sel' : '');
      d.style.paddingLeft = (2 + depth * 18) + 'px';
      var im = document.createElement('img'); im.src = icon; im.alt = '';
      var s = document.createElement('span'); s.textContent = label;
      d.appendChild(im); d.appendChild(s);
      treeEl.appendChild(d);
      return d;
    }
  }

  /* The Contents tree from the keyboard: Up and Down pick a row, Right opens a book and
     Left closes it, or goes from a topic up to its book, and Enter shows the topic or
     opens and closes the book. */
  function treeKeys(e) {
    var k = e.key, i = treeRows.indexOf(st.at);
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'Enter'].indexOf(k) < 0) return;
    if (e.altKey || e.ctrlKey) return;
    e.preventDefault();
    e.stopPropagation();
    var at = st.at || '', book = at.charAt(0) === 'b' ? +at.slice(1) : -1;
    if (book < 0 && at) BOOKS.forEach(function (bk, j) { if (bk[1].indexOf(at.slice(1)) >= 0 && book < 0) book = j; });
    if (k === 'ArrowDown' || k === 'ArrowUp') {
      st.at = treeRows[Math.max(0, Math.min(treeRows.length - 1, i < 0 ? 0 : i + (k === 'ArrowDown' ? 1 : -1)))];
    } else if (k === 'Home') st.at = treeRows[0];
    else if (k === 'End') st.at = treeRows[treeRows.length - 1];
    else if (k === 'ArrowRight') { if (at.charAt(0) === 'b') st.openBooks[book] = true; }
    else if (k === 'ArrowLeft') {
      if (at.charAt(0) === 'b') st.openBooks[book] = false;
      else if (book >= 0) st.at = 'b' + book;
    } else if (k === 'Enter') {
      if (at.charAt(0) === 't') { show(at.slice(1)); return; }
      if (book >= 0) st.openBooks[book] = !st.openBooks[book];
    }
    drawTree();
  }

  function show(id, fromHistory) {
    if (!T[id] || !page) return;
    /* the topic pane is a web page, so going to a topic clicks as Explorer does */
    SND.play('navigate');
    if (!fromHistory && st.cur && st.cur !== id) { st.back.push(st.cur); st.fwd = []; }
    st.cur = id;
    st.at = 't' + id;
    var t = T[id];
    page.innerHTML = '<h1>' + t[0] + '</h1>' + t[2] +
      (t[3] && t[3].length ? '<p class="hp-head">Related Topics</p><p>' +
        t[3].map(function (r) { return '<a class="hp-link" data-topic="' + r + '">' + T[r][0] + '</a>'; }).join('<br>') + '</p>' : '');
    Array.prototype.forEach.call(page.querySelectorAll('.hp-link'), function (a) {
      a.onclick = function () { show(a.getAttribute('data-topic')); };
    });
    page.scrollTop = 0;
    /* the book holding the topic opens, so Contents shows where it is */
    BOOKS.forEach(function (bk, i) { if (bk[1].indexOf(id) >= 0) st.openBooks[i] = true; });
    drawTree();
    backBtn.disabled = !st.back.length;
    fwdBtn.disabled = !st.fwd.length;
    backBtn.querySelector('img').src = UI + (st.back.length ? 'tb-back.png' : 'tb-back-dis.png');
    fwdBtn.querySelector('img').src = UI + (st.fwd.length ? 'tb-fwd.png' : 'tb-fwd-dis.png');
  }
  function back() { if (!st.back.length) return; st.fwd.push(st.cur); show(st.back.pop(), true); }
  function forward() { if (!st.fwd.length) return; st.back.push(st.cur); show(st.fwd.pop(), true); }
  function toggleTabs() {
    st.hidden = !st.hidden;
    left.style.display = st.hidden ? 'none' : '';
    hideBtn.querySelector('span').textContent = st.hidden ? 'Show' : 'Hide';
    hideBtn.querySelector('img').src = GL + (st.hidden ? 'hp-show.png' : 'hp-hide.png');
  }

  function injectCss() {
    if (document.getElementById('help-css')) return;
    var s = document.createElement('style');
    s.id = 'help-css';
    s.textContent =
      '.hp-wrap{position:absolute;inset:0;display:flex;flex-direction:column;background:#D4D0C8}' +
      /* A button is its 16px picture over a 14px line of the system font, so every width
         and height is whole pixels. Without font:inherit a button takes the browser's own
         font, whose fractional letter widths make the labels and the buttons fractional. */
      '.hp-bar{flex:0 0 40px;display:flex;align-items:stretch;gap:2px;padding:2px 4px;border-bottom:1px solid #808080;box-shadow:0 1px 0 #fff}' +
      '.hp-tb{min-width:50px;border:0;padding:2px 6px 1px;font:inherit;line-height:14px;color:#000;background:transparent;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;gap:2px;cursor:default}' +
      '.hp-tb img{flex:0 0 16px;width:16px;height:16px}' +
      '.hp-tb:hover{box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #808080}' +
      '.hp-tb:active{box-shadow:inset 1px 1px 0 #808080,inset -1px -1px 0 #fff}' +
      '.hp-tb:disabled{color:#808080;box-shadow:none}' +
      '.hp-main{flex:1 1 auto;min-height:0;display:flex;gap:4px;padding:4px}' +
      '.hp-left{flex:0 0 196px;width:196px;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}' +
      '.hp-left .sh-page{flex:1 1 auto;min-height:0;min-width:0}' +
      '.hp-list{overflow-x:hidden}' +
      /* the panes that scroll draw their sunken edge as a border (win2k.css's
         --sunken-edge), so what scrolls is clipped inside it */
      '.hp-box{flex:1 1 auto;min-height:0;overflow:auto;background:#fff;padding:0;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.hp-trow,.hp-irow{display:flex;align-items:center;gap:4px;height:18px;white-space:nowrap;cursor:default}' +
      '.hp-trow img{flex:0 0 16px}' +
      '.hp-trow.sel span,.hp-irow.sel span{background:#0A246A;color:#fff}' +
      '.hp-trow span,.hp-irow span{padding:0 2px}' +
      '.hp-page{flex:1 1 auto;min-width:0;overflow:auto;background:#fff;padding:6px 12px;line-height:16px;outline:0;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.hp-tree{outline:0}' +
      '.hp-page h1{font-size:inherit;font-weight:bold;margin:0 0 10px;padding-bottom:6px;border-bottom:1px solid #C0C0C0}' +
      '.hp-page p{margin:0 0 8px}' +
      '.hp-page ol,.hp-page ul{margin:0 0 8px;padding-left:22px}' +
      '.hp-page li{margin-bottom:4px}' +
      '.hp-head{font-weight:bold;margin-top:12px!important}' +
      '.hp-link{color:#0000FF;text-decoration:underline;cursor:pointer}';
    document.head.appendChild(s);
  }

  /* The help files in C:\Citrouille\Help open at their program's page. The viewer is a
     program of its own, so it sits beside explorer.exe like the real one did. */
  var CHM = {};
  CHM['tarte.chm'] = HOME;
  Object.keys(FILE_OF).forEach(function (t) { CHM[FILE_OF[t]] = t; });
  APPS.registry.help = {
    label: 'Help', icon: I + 'sm-help.png', icon16: I + 'sm-help16.png',
    exe: 'help.exe', size: 18, system: true,
    run: function (node) { return open(node && CHM[node.name.toLowerCase()] || null, !!node); }
  };

  return { open: open, TOPICS: T };
})();
