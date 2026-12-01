/* Citrouille Tarte 2000 - Regional Options
   The locales: how each one writes numbers, money, the time and the date, on the
   Rundean calendar. A locale's month and weekday names are those of its language's
   tradition: the Old Fellnorian ones (Mithalvan, Protadag and so on) for every Germanic
   language, for Gweraeg and for Kanish wherever it is spoken, the Curance ones, in each
   daughter language's form, for Cunarian and Voseni, and Akasoran's own, in its own script:
   Krenish and Gweraeg in the Krenish-Gwerinish runes, Akasoran in Japanese. A locale changes only formats. Picking one and pressing
   OK or Apply sets the machine's clock, its long dates and its short ones. The language
   of the menus is the General tab's other list, Menus and dialogs, which js/lang.js
   reads when the machine starts. */

var REGIONAL = (function () {

  var C = CPANEL, ui = SHELL._ui, dialog = APPS.dialog;
  var ICON = 'assets/icons/';
  var el = C.el, group = C.group, text = ui.text, row = ui.row, button = ui.button, spacer = C.spacer, right = C.right;

  /* The month names and weekday names of each calendar tradition. Old Fellnorian is the
     North Rundean one (Mithal and Sith, van and bruni; the weekdays ending in dag), used
     by every Germanic language and by Gweraeg, and the one Kanish keeps everywhere. The
     Curance one is used in Curance lands: the wiki's Curance month names in the form each
     daughter language gives them, and weekdays named after the planets, in the order the
     planetary hours give them with the Sun's day last, where Iliosdag stood. The wiki's own
     abbreviations are used for the Old Fellnorian months and weekdays. */
  var FELL = ['Mithalvan', 'Sithvan', 'Ungertre', 'Mithaltre', 'Sithtre', 'Ungerbruni', 'Mithalbruni', 'Sithbruni',
              'Ungergull', 'Mithalgull', 'Sithgull', 'Ungervan'];
  var FELL_AB = ['Mva', 'Sva', 'Utr', 'Mtr', 'Str', 'Ubr', 'Mbr', 'Sbr', 'Ugu', 'Mgu', 'Sgu', 'Uva'];
  var DAYS = RUNDEAN.WEEKDAYS.map(function (w) { return w.name; });
  var DAYS_AB = ['Pro', 'Def', 'Tri', 'Tet', 'Pem', 'Ekt', 'Ili'];
  /* Cunarian, after the Italian of the wiki's Cunarian archangel names (Enneduanna,
     Cittave, Tuovo), and Voseni, after its French (Aquilon, Enedouanne, Citavé) */
  var CU = ['Luminario', 'Roriario', 'Atilario', 'Vinicio', 'Trenazio', 'Consario', 'Giovenale', 'Rundenio', 'Dositesio',
            'Algescenzio', 'Silenario', 'Duttunario'];
  var CU_AB = ['Lum', 'Ror', 'Ati', 'Vin', 'Tre', 'Con', 'Gio', 'Run', 'Dos', 'Alg', 'Sil', 'Dut'];
  var CU_DAYS = ['Odoritedì', 'Trenadì', 'Lisiadì', 'Aquilonedì', 'Goizedì', 'Lunedì', 'Soledì'];
  var CU_DAYS_AB = ['Odo', 'Tre', 'Lis', 'Aqu', 'Goi', 'Lun', 'Sol'];
  var VN = ['Luminaire', 'Roriaire', 'Atilaire', 'Vinace', 'Trenace', 'Consaire', 'Juvenal', 'Rundane', 'Dosithée',
            'Algescent', 'Silenaire', 'Ductunaire'];
  var VN_AB = ['Lum', 'Ror', 'Ati', 'Vin', 'Tre', 'Con', 'Juv', 'Run', 'Dos', 'Alg', 'Sil', 'Duc'];
  var VN_DAYS = ['Odoridi', 'Trenadi', 'Lysidi', 'Aquilondi', 'Goizédi', 'Lunedi', 'Soldi'];
  var VN_DAYS_AB = ['Odo', 'Tre', 'Lys', 'Aqu', 'Goi', 'Lun', 'Sol'];
  /* Akasoran: each Old Fellnorian name translated part by part, the season word after
     its prefix and 月 (month) after both, as Japanese month names end */
  var AK = ['仲水月', '晩水月', '若木月', '仲木月', '晩木月',
            '若熱月', '仲熱月', '晩熱月', '若金月', '仲金月',
            '晩金月', '若水月'];
  /* the Akasoran days: the numbered days 一日 to 六日, and 天日 for the sun day */
  var AK_DAYS = ['一日', '二日', '三日', '四日', '五日', '六日', '天日'];
  var AK_AB = ['一', '二', '三', '四', '五', '六', '天'];
  /* a set: its months, their short forms, its days, their short forms */
  var SETS = {
    fell: { m: FELL, ma: FELL_AB, d: DAYS, da: DAYS_AB },
    cu: { m: CU, ma: CU_AB, d: CU_DAYS, da: CU_DAYS_AB },
    vn: { m: VN, ma: VN_AB, d: VN_DAYS, da: VN_DAYS_AB },
    ak: { m: AK, ma: AK, d: AK_DAYS, da: AK_AB }
  };

  /* The Krenish-Gwerinish runes, from the user's script converter (the "krenogwero"
     table), which js/lang.js holds, since the Krenish and Gweraeg menus use it too. */
  var runes = LANG.runes;

  /* id, language, country, indicator, months, decimal, grouping symbol, currency symbol,
     its position (0 = before, 1 = after, 2 = before with a space, 3 = after with a space),
     negative currency format, time format, morning and afternoon symbols, short date,
     long date. Every locale has Chron's PM (morning) and MM (afternoon), even those that
     keep a 24-hour clock, so a 12-hour style chosen on the Time tab always shows one; a
     locale written in runes writes them in runes, like its month and day names, and
     Akasoran, being Japanese, has 午前 and 午後, as Japanese Windows did */
  var LIST = [
    ['ak-AK', 'Akasoran', 'Akasora', 'AK', 'ak', '.', ',', '圏', 0, 1, 'H:mm:ss', '午前', '午後', 'dd-MM-yyyy', 'yyyy年MMMMd日(dddd)'],
    ['av-AV', 'Avansch', 'Avanta', 'AV', 'fell', ',', '.', 'Þ', 3, 8, 'HH:mm:ss', 'PM', 'MM', 'dd-MM-yyyy', 'dddd, d MMMM yyyy'],
    ['cu-CU', 'Cunarian', 'Cunaria', 'CU', 'cu', ',', '.', 'CUS', 3, 8, 'HH:mm:ss', 'PM', 'MM', 'dd/MM/yyyy', 'dddd, d MMMM yyyy'],
    ['cu-DI', 'Cunarian', 'Dimuro', 'CU', 'cu', ',', '.', 'T$', 2, 12, 'HH:mm:ss', 'PM', 'MM', 'MM/dd/yyyy', 'dddd, MMMM d, yyyy'],
    ['fl-FL', 'Fellnorian', 'Fellnor', 'FL', 'fell', ',', '.', 'Þ', 3, 8, 'HH:mm:ss', 'PM', 'MM', 'dd-MM-yyyy', 'dddd, d MMMM yyyy'],
    ['fl-NU', 'Fellnorian', 'Nunattiavak', 'FL', 'fell', ',', '.', 'NÞ', 3, 8, 'HH:mm:ss', 'PM', 'MM', 'dd/MM/yyyy', 'dddd, d MMMM yyyy'],
    ['gw-GW', 'Gweraeg', 'Gwerinlur', 'GW', 'fell', ',', '.', 'Ψ', 3, 8, 'HH:mm:ss', 'PM', 'MM', 'yyyy-MM-dd', 'dddd, yyyy MMMM d', true],
    ['gw-NU', 'Gweraeg', 'Nunattiavak', 'GW', 'fell', ',', '.', 'NÞ', 3, 8, 'HH:mm:ss', 'PM', 'MM', 'dd/MM/yyyy', 'dddd, d MMMM yyyy', true],
    ['kg-KG', 'Kagan', 'Kaganland', 'KG', 'fell', ',', '.', '¤', 3, 8, 'HH:mm:ss', 'PM', 'MM', 'dd/MM/yyyy', 'dddd, d MMMM yyyy'],
    ['kn-AT', 'Kanish', 'Athanasia', 'KN', 'fell', '.', ',', 'T$', 0, 1, 'hh:mm:ss tt', 'PM', 'MM', 'MM/dd/yyyy', 'dddd, MMMM d, yyyy'],
    ['kn-KN', 'Kanish', 'Kanland', 'KN', 'fell', '.', ',', '₭', 0, 1, 'hh:mm:ss tt', 'PM', 'MM', 'dd/MM/yyyy', 'dddd, d MMMM yyyy'],
    ['kn-NU', 'Kanish', 'Nunattiavak', 'KN', 'fell', '.', ',', 'NÞ', 0, 1, 'hh:mm:ss tt', 'PM', 'MM', 'dd/MM/yyyy', 'dddd, d MMMM yyyy'],
    ['kr-KR', 'Krenish', 'Krenland', 'KR', 'fell', ',', '.', 'KÞ', 3, 8, 'HH:mm:ss', 'PM', 'MM', 'dd-MM-yyyy', 'dddd, d MMMM yyyy', true],
    ['sw-SW', 'Swanish', 'Swanders', 'SW', 'fell', '.', ',', 'Ꞩ', 0, 1, 'hh:mm:ss tt', 'PM', 'MM', 'dd-MM-yyyy', 'dddd, d MMMM yyyy'],
    ['vn-NC', 'Voseni', 'New Cona', 'VN', 'vn', ',', ' ', 'T$', 3, 8, 'HH:mm:ss', 'PM', 'MM', 'MM/dd/yyyy', 'dddd, MMMM d, yyyy'],
    ['vn-VO', 'Voseni', 'Vosennac', 'VN', 'vn', ',', ' ', 'D', 3, 8, 'HH:mm:ss', 'PM', 'MM', 'yyyy-MM-dd', 'dddd, yyyy MMMM d']
  ];
  /* Each locale is listed by its language's and its country's own names, the same in every
     language of menus and dialogs: the languages after the wiki's Weltenzyklopädie:Lang,
     the countries after their articles (Avand from Fellnor-Avanta's etymology, Nouvelle
     Cona, and Gwerinllur and Nunattiavak in Gweraeg from the infoboxes), Swanders as the
     user gave it, and Krenland as Krenrige, after Swedish Sverige (Svea rike). */
  var NATIVE = {
    'ak-AK': '\u8d64\u7a7a\u8a9e (\u8d64\u7a7a)',
    'av-AV': 'Avansk (Avand)',
    'cu-CU': 'Cunariano (Cunaria)',
    'cu-DI': 'Cunariano (Dimuro)',
    'fl-FL': 'Fellnorsk (Fellnor)',
    'fl-NU': 'Fellnorsk (Nunattiavak)',
    'gw-GW': '\u16b8\u16a2\u16a2\u16c6\u16b1\u16c5\u16c6\u16b8 (\u16b8\u16a2\u16a2\u16c6\u16b1\u16c1\u16bf\u16b4\u16b4\u16a2\u16b1)',
    'gw-NU': '\u16b8\u16a2\u16a2\u16c6\u16b1\u16c5\u16c6\u16b8 (\u16bf\u16a2\u16bf\u16c5\u16d0\u16d0\u16c1\u16c5\u16a2\u16c1\u16c5\u16f2)',
    'kg-KG': 'Kagansch (Kaganland)',
    'kn-AT': 'Kanish (Athanasia)',
    'kn-KN': 'Kanish (Kanland)',
    'kn-NU': 'Kanish (Nunattiavak)',
    'kr-KR': '\u16f2\u16b1\u16c6\u16bf\u16cc\u16f2\u16c5 (\u16f2\u16b1\u16c6\u16bf\u16b1\u16c1\u16b8\u16c6)',
    'sw-SW': 'S\u01bfanisc (S\u01bfanders)',
    'vn-NC': 'Vosenais (Nouvelle Cona)',
    'vn-VO': 'Vosenais (Vosennac)'
  };
  var LOC = {};
  /* the locale names, and the languages alone, are left as they are written, in the
     runes too */
  LANG.latin(LIST.map(function (x) { return NATIVE[x[0]]; }), LIST.map(function (x) { return x[1]; }));
  LIST.forEach(function (x) {
    var rune = !!x[15];
    var set = SETS[x[4]];
    var months = set.m, ab = set.ma, days = set.d, dab = set.da;
    /* the shortest names, over the calendars' columns: the first character of an
       Akasoran day, the first two letters of the others */
    var dmin = x[4] === 'ak' ? AK_AB : days.map(function (d) { return d.slice(0, 2); });
    if (rune) { months = months.map(runes); ab = ab.map(runes); days = days.map(runes); dab = dab.map(runes); dmin = dmin.map(runes); }
    LOC[x[0]] = {
      id: x[0], name: NATIVE[x[0]], lang: x[1], country: x[2], kb: x[3], set: x[4],
      months: months, monthsAb: ab, days: days, daysAb: dab, daysMin: dmin,
      dec: x[5], grp: x[6], digits: 2, grouping: '3', negSign: '-', negNum: 1, lead: 1, list: x[5] === ',' ? ';' : ',',
      measure: 'metric', cur: x[7], curPos: x[8], curNeg: x[9], curDec: x[5], curGrp: x[6], curDigits: 2, curGrouping: '3',
      time: x[10], tsep: ':', am: rune ? runes(x[11]) : x[11], pm: rune ? runes(x[12]) : x[12], short: x[13], dsep: x[13].replace(/[dMy]/g, '').charAt(0), long: x[14]
    };
  });

  var S = C.settings('regional', { locale: 'kn-KN', over: {}, groups: {}, sysLocale: 'kn-KN' });
  var IL = C.settings('inputloc', { list: ['kn-KN'], def: 'kn-KN', indicator: true });
  /* the language of menus and dialogs from the next startup on */
  C.settings('language', { ui: LANG.chosen() });
  function eff(v) {
    var b = LOC[v.locale] || LOC['kn-KN'], o = {};
    Object.keys(b).forEach(function (k) { o[k] = b[k]; });
    Object.keys(v.over || {}).forEach(function (k) { o[k] = v.over[k]; });
    return o;
  }
  function current() { return eff(C.S.regional); }

  /* ---------- formatting ---------- */

  function groupDigits(s, sym, how) {
    if (how === '0') return s;
    if (how === '3;2') {
      if (s.length <= 3) return s;
      var head = s.slice(0, -3), tail = s.slice(-3);
      return head.replace(/\B(?=(\d{2})+(?!\d))/g, sym) + sym + tail;
    }
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, sym);
  }
  function digits(n, dec, places, grp, how, lead) {
    var s = Math.abs(n).toFixed(places), parts = s.split('.');
    var whole = groupDigits(parts[0], grp, how);
    if (whole === '0' && !lead && places) whole = '';
    return whole + (places ? dec + parts[1] : '');
  }
  var NEG_NUM = ['(1)', '-1', '- 1', '1-', '1 -'];
  function number(n, f) {
    var s = digits(n, f.dec, f.digits, f.grp, f.grouping, f.lead);
    if (n >= 0) return s;
    return NEG_NUM[f.negNum].replace('-', f.negSign).replace('1', s);
  }
  var POS_CUR = ['$1', '1$', '$ 1', '1 $'];
  var NEG_CUR = ['($1)', '-$1', '$-1', '$1-', '(1$)', '-1$', '1-$', '1$-', '-1 $', '-$ 1', '1 $-', '$ 1-', '$ -1', '1- $', '($ 1)', '(1 $)'];
  function money(n, f) {
    var s = digits(n, f.curDec, f.curDigits, f.curGrp, f.curGrouping, 1);
    var pat = n >= 0 ? POS_CUR[f.curPos] : NEG_CUR[f.curNeg];
    return pat.replace('-', f.negSign).replace('1', s).replace('$', f.cur);
  }
  function date(fmt, y, m, d, f) {
    var wd = RUNDEAN.weekday(y, m, d) - 1, out = '';
    for (var i = 0; i < fmt.length; ) {
      var ch = fmt.charAt(i), n = 1;
      while (fmt.charAt(i + n) === ch) n++;
      if (ch === "'") { var j = fmt.indexOf("'", i + 1); if (j < 0) j = fmt.length; out += fmt.slice(i + 1, j); i = j + 1; continue; }
      if (ch === 'd') out += n === 1 ? d : n === 2 ? ('0' + d).slice(-2) : n === 3 ? f.daysAb[wd] : f.days[wd];
      else if (ch === 'M') out += n === 1 ? m : n === 2 ? ('0' + m).slice(-2) : n === 3 ? f.monthsAb[m - 1] : f.months[m - 1];
      else if (ch === 'y') out += n <= 2 ? ('0' + y % 100).slice(-2) : String(y);
      else out += fmt.slice(i, i + n);
      i += n;
    }
    return out;
  }
  function T() { return RUNDEAN.TODAY; }
  function shortDate(y, m, d) { var f = current(), t = T(); return date(f.short, y || t.year, m || t.month, d || t.day, f); }
  function longDate(y, m, d) { var f = current(); return date(f.long, y, m, d, f); }

  /* The machine follows the locale: the clocks through rundean.js's time style, and the
     long dates the tray and the calendar show through formatLong. */
  function applyLocale() {
    var f = current();
    RUNDEAN.setTimeStyle({ format: f.time, sep: f.tsep, am: f.am, pm: f.pm });
    RUNDEAN.formatLong = longDate;
    if (SHELL.tickClock) SHELL.tickClock();
  }
  applyLocale();

  /* ---------- Input Locales, shared with Keyboard ---------- */

  function inputLocalesPage(p, win) {
    var v = C.copy(C.S.inputloc);
    (win.cpExtra = win.cpExtra || []).push(function () {
      var was = C.S.inputloc.def;
      C.S.inputloc = C.copy(v); C.store('inputloc');
      /* a new default is the current input locale too, and a removed current one gives
         way to the default */
      if (v.def !== was || v.list.indexOf(cur) < 0) cur = v.def;
      indicator();
    });
    var g = group('Installed input locales', p);
    g.style.flex = '1 1 auto';
    var t = C.table(['Input language', 'Keyboard layout/IME'], [190, 140], [], { picked: 0 });
    t.style.flex = '1 1 auto';
    g.appendChild(t);
    function draw() {
      t.list.redraw(v.list.map(function (id) { var l = LOC[id]; return { cols: [l.kb + '  ' + l.name, l.lang] }; }), true);
      deflt.textContent = 'Default input locale:  ' + LOC[v.def].name;
    }
    var rm = button('Remove', function () {
      var i = t.list.picked();
      if (i < 0) return;
      if (v.list.length < 2) { dialog.error('Input Locales', 'Cannot remove the only installed input locale.'); return; }
      var id = v.list[i]; v.list.splice(i, 1);
      if (v.def === id) v.def = v.list[0];
      win.cp.changed(); draw();
    });
    g.appendChild(right(g, button('Add...', function () { addLocale(v, function () { win.cp.changed(); draw(); }); }), rm,
                        button('Properties...', function () {
                          var l = LOC[v.list[Math.max(0, t.list.picked())]];
                          dialog.quiet('Input Locale Properties', 'Input locale:  ' + l.name + '\nKeyboard layout/IME:  ' + l.lang);
                        })));
    var deflt = text('');
    g.appendChild(row(deflt, spacer(), button('Set as Default', function () {
      var i = t.list.picked(); if (i < 0) return; v.def = v.list[i]; win.cp.changed(); draw();
    })));
    var hk = group('Hot keys for input locales', p);
    var h = C.table(['Item', 'Key sequence'], [220, 110], [{ cols: ['Switch between input locales', 'Left Alt+Shift'] }], { picked: 0 });
    h.style.flex = '0 0 60px';
    hk.appendChild(h);
    hk.appendChild(right(hk, button('Change Key Sequence...', function () {
      C.small('hotkey', 'Change Key Sequence', ICON + 'keyboard16.png', 300, 160, function (d) {
        var c = C.controls({ on: true, k: 'alt' }, function () { });
        d.appendChild(c.check('Switch input locales', 'on'));
        var rs = c.radios('k', [['ctrl', 'Ctrl'], ['alt', 'Left Alt']]);
        d.appendChild(row(rs[0], rs[1], text('+ Shift')));
      });
    })));
    p.appendChild(C.controls(v, function () { win.cp.changed(); }).check('Enable indicator on taskbar', 'indicator'));
    draw();
  }
  /* ---------- the input locale indicator ----------

     The machine has one current input locale, the default when it starts. The tray's
     indicator shows its code; a click on it drops the installed locales, the current one
     ticked, and Show the Indicator; Left Alt+Shift, the hot key Input Locales shows, steps
     to the next one. Enable indicator on taskbar shows or hides it. */
  var cur = IL.list.indexOf(IL.def) >= 0 ? IL.def : IL.list[0];
  function indicator() {
    var b = document.getElementById('traykn'), s = C.S.inputloc;
    if (!b) return;
    var l = LOC[cur];
    b.style.backgroundImage = 'url(assets/ui/tray-' + l.kb.toLowerCase() + '.png)';
    b.setAttribute('data-tip', 'Keyboard layout: ' + l.kb);
    b.style.display = s.indicator ? '' : 'none';
  }
  function setInput(id) { if (C.S.inputloc.list.indexOf(id) >= 0) { cur = id; indicator(); } }
  function nextInput() {
    var L = C.S.inputloc.list;
    setInput(L[(L.indexOf(cur) + 1) % L.length]);
  }
  function inputMenu() {
    return C.S.inputloc.list.map(function (id) {
      var l = LOC[id];
      return { label: l.kb + '  ' + l.name, checked: id === cur, action: function () { setInput(id); } };
    }).concat(['-', { label: '&Show the Indicator', checked: !!C.S.inputloc.indicator, action: function () {
      C.S.inputloc.indicator = !C.S.inputloc.indicator; C.store('inputloc'); indicator();
    } }]);
  }
  var altLeft = false;
  document.addEventListener('keydown', function (e) {
    if (e.code === 'AltLeft') altLeft = true;
    if ((e.code === 'AltLeft' && e.shiftKey) || ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && e.altKey && altLeft)) nextInput();
  }, true);
  document.addEventListener('keyup', function (e) { if (e.code === 'AltLeft') altLeft = false; }, true);
  indicator();

  function addLocale(v, done) {
    var pick = 'kn-KN';
    C.small('addloc', 'Add Input Locale', ICON + 'keyboard16.png', 330, 150, function (d) {
      d.appendChild(text('Input locale:'));
      d.appendChild(ui.combo(LIST.map(function (x) { return { value: x[0], label: LOC[x[0]].name }; }), pick, function (x) { pick = x; }));
      d.appendChild(text('Keyboard layout/IME:'));
      d.appendChild(ui.combo([{ value: 'x', label: 'Same as the input locale\'s language' }], 'x'));
    }, function () {
      if (v.list.indexOf(pick) >= 0) { dialog.error('Add Input Locale', 'This input locale is already installed.'); return false; }
      v.list.push(pick); done();
    });
  }

  /* ---------- Regional Options ---------- */

  var GROUPS = ['Akasoran', 'Emasic', 'Krenish-Gwerinish Runes', 'Eastern (Curan letters)'];
  function regionalOptions() {
    var I = ICON + 'regional16.png';
    var rebuild = [];
    return C.sheet({ id: 'cpl-regional', title: 'Regional Options', icon: I, w: 404, h: 478, key: 'regional', pages: [
      ['General', function (p, c, v, win) {
        var g = group('Settings for the current user', p);
        g.style.flex = '1 1 auto';
        g.appendChild(text('Many programs support international settings for numbers, currencies, times, and dates. Set the locale in order to use the standard settings.'));
        g.appendChild(text('Your locale (location):'));
        g.appendChild(c.combo('locale', LIST.map(function (x) { return [x[0], LOC[x[0]].name]; }), 0, function () {
          v.over = {};
          rebuild.forEach(function (f) { f(); });
        }));
        /* Menus and dialogs, the list the Multilingual User Interface added. Like it, a new
           choice waits for the next startup, and says so when it is applied. */
        var menus = C.S.language.ui;
        g.appendChild(text('Menus and dialogs:'));
        g.appendChild(ui.combo(LANG.LIST.map(function (x) { return { value: x[0], label: x[1] }; }), menus,
                               function (x) { menus = x; win.cp.changed(); }));
        (win.cpExtra = win.cpExtra || []).push(function () {
          if (menus === C.S.language.ui) return;
          C.S.language.ui = menus; C.store('language');
          dialog('Change Regional Options', 'You must log off or restart your computer for the new settings to take effect.');
        });
        var g2 = group('Language settings for the system', p);
        g2.appendChild(text('Your system is configured to read and write documents in multiple languages.'));
        var l = el('div', 'sh-list cp-comps', g2);
        GROUPS.forEach(function (n, i) {
          var r = el('label', 'sh-row', l); var b = el('input', null, r); b.type = 'checkbox';
          var west = i === GROUPS.length - 1;
          b.checked = west || !!v.groups[n]; b.disabled = west;
          b.onchange = function () { v.groups[n] = b.checked; win.cp.changed(); };
          r.appendChild(document.createTextNode(n));
        });
        g2.appendChild(row(button('Set default...', function () { setDefault(v, win); }), spacer(), button('Advanced...', advanced)));
      }],
      ['Numbers', function (p, c, v, win) { page(p, v, win, numbers); }],
      ['Currency', function (p, c, v, win) { page(p, v, win, currency); }],
      ['Time', function (p, c, v, win) { page(p, v, win, timeTab); }],
      ['Date', function (p, c, v, win) { page(p, v, win, dateTab); }],
      ['Input Locales', function (p, c, v, win) { inputLocalesPage(p, win); }]
    ], apply: function () { applyLocale(); } });
    /* a tab whose fields edit the locale's values; picking another locale builds it again */
    function page(p, v, win, build) {
      function make() {
        p.innerHTML = '';
        var f = eff(v), samples = [];
        function set(k, x) { v.over[k] = x; win.cp.changed(); f = eff(v); samples.forEach(function (s) { s(); }); }
        function combo(k, opts, w) {
          var cb = ui.editCombo(opts.map(function (o) { return typeof o === 'string' ? { value: o, label: o } : { value: o[0], label: o[1] }; }),
                                f[k], function (x) { set(k, x); }, { max: 80 });
          cb.style.width = (w || 140) + 'px';
          return cb;
        }
        function pick(k, opts, w) {
          var cb = ui.combo(opts.map(function (o, i) { return { value: o[0], label: o[1] }; }), f[k], function (x) { set(k, x); });
          cb.style.width = (w || 140) + 'px';
          return cb;
        }
        function line(label, ctl) { var r = row(text(label), spacer(), ctl); p.appendChild(r); return r; }
        function sample(label, fn, host) {
          var fl = el('div', 'w2k-field cp-sample');
          (host || p).appendChild(row(text(label), spacer(), fl));
          var s = function () { fl.textContent = fn(f); };
          samples.push(s); s();
        }
        build(p, f, { combo: combo, pick: pick, line: line, sample: sample, group: function (t) { return group(t, p); } });
      }
      rebuild.push(make);
      make();
    }
  }
  var N = 123456789;
  function numbers(p, f, u) {
    var g = u.group('Appearance samples');
    u.sample('Positive:', function (f) { return number(N, f); }, g);
    u.sample('Negative:', function (f) { return number(-N, f); }, g);
    u.line('Decimal symbol:', u.combo('dec', ['.', ',']));
    u.line('No. of digits after decimal:', u.pick('digits', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return [n, String(n)]; })));
    u.line('Digit grouping symbol:', u.combo('grp', [',', '.', ' ']));
    u.line('Digit grouping:', u.pick('grouping', [['0', '123456789'], ['3', groupDigits('123456789', f.grp, '3')], ['3;2', groupDigits('123456789', f.grp, '3;2')]]));
    u.line('Negative sign symbol:', u.combo('negSign', ['-']));
    u.line('Negative number format:', u.pick('negNum', NEG_NUM.map(function (x, i) { return [i, x.replace('1', '1' + f.dec + '1')]; })));
    u.line('Display leading zeros:', u.pick('lead', [[0, f.dec + '7'], [1, '0' + f.dec + '7']]));
    u.line('List separator:', u.combo('list', [',', ';']));
    u.line('Measurement system:', u.pick('measure', [['metric', 'Metric'], ['imperial', 'Imperial']]));
  }
  function currency(p, f, u) {
    var g = u.group('Appearance samples');
    u.sample('Positive:', function (f) { return money(N, f); }, g);
    u.sample('Negative:', function (f) { return money(-N, f); }, g);
    u.line('Currency symbol:', u.combo('cur', [f.cur]));
    u.line('Position of currency symbol:', u.pick('curPos', POS_CUR.map(function (x, i) { return [i, x.replace('$', f.cur).replace('1', '1' + f.curDec + '1')]; })));
    u.line('Negative number format:', u.pick('curNeg', NEG_CUR.map(function (x, i) { return [i, x.replace('$', f.cur).replace('1', '1' + f.curDec + '1')]; })));
    u.line('Decimal symbol:', u.combo('curDec', ['.', ',']));
    u.line('No. of digits after decimal:', u.pick('curDigits', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return [n, String(n)]; })));
    u.line('Digit grouping symbol:', u.combo('curGrp', [',', '.', ' ']));
    u.line('Digit grouping:', u.pick('curGrouping', [['0', '123456789'], ['3', groupDigits('123456789', f.curGrp, '3')], ['3;2', groupDigits('123456789', f.curGrp, '3;2')]]));
  }
  function timeTab(p, f, u) {
    var g = u.group('Appearance samples');
    /* the sample takes the tab's current values each time it is redrawn, as the others do */
    u.sample('Time sample:', function (f) { return withStyle(f, function () { return RUNDEAN.formatTime(RUNDEAN.now(), true); }); }, g);
    var tf = f.time.indexOf('t') >= 0 ? ['h:mm:ss tt', 'hh:mm:ss tt', 'H:mm:ss', 'HH:mm:ss'] : ['H:mm:ss', 'HH:mm:ss', 'h:mm:ss tt', 'hh:mm:ss tt'];
    u.line('Time format:', u.combo('time', tf));
    u.line('Time separator:', u.combo('tsep', [':', '.']));
    u.line('PM symbol (morning):', u.combo('am', ['PM', '']));
    u.line('MM symbol (afternoon):', u.combo('pm', ['MM', '']));
    var n = group('', p); n.querySelector('legend').remove();
    n.appendChild(text('Time format notation\nh = hour   m = minute   s = second   t = PM or MM\n\nh = 12 hour      H = 24 hour\nhh, mm, ss = leading zero     h, m, s = no leading zero'));
  }
  function withStyle(f, fn) {
    var was = {}; Object.keys(RUNDEAN.timeStyle).forEach(function (k) { was[k] = RUNDEAN.timeStyle[k]; });
    RUNDEAN.setTimeStyle({ format: f.time, sep: f.tsep, am: f.am, pm: f.pm });
    try { return fn(); } finally { RUNDEAN.setTimeStyle(was); }
  }
  function dateTab(p, f, u) {
    var t = T();
    var g = u.group('Calendar');
    g.appendChild(row(text('Calendar type:'), (function () { var c = ui.combo([{ value: 'r', label: 'Rundean calendar' }], 'r'); c.style.width = '170px'; return c; })()));
    var c2 = C.controls({ y: 2029 }, function () { });
    g.appendChild(row(text('When a two digit year is entered, interpret as a year between:')));
    g.appendChild(row(text('1930    and'), c2.spin('y', 99, 9999, 40)));
    var s = u.group('Short date');
    u.sample('Short date sample:', function (f) { return date(f.short, t.year, t.month, t.day, f); }, s);
    var shorts = [f.short, 'd/M/yyyy', 'dd/MM/yy', 'MM/dd/yyyy', 'yyyy-MM-dd', 'dd-MM-yyyy', 'dd.MM.yyyy'].filter(function (x, i, a) { return a.indexOf(x) === i; });
    s.appendChild(row(text('Short date format:'), spacer(), u.combo('short', shorts)));
    s.appendChild(row(text('Date separator:'), spacer(), u.combo('dsep', ['/', '-', '.'], 60)));
    var l = u.group('Long date');
    u.sample('Long date sample:', function (f) { return date(f.long, t.year, t.month, t.day, f); }, l);
    var longs = [f.long, 'dddd, d MMMM yyyy', 'd MMMM yyyy', 'dddd, MMMM d, yyyy', 'MMMM d, yyyy'].filter(function (x, i, a) { return a.indexOf(x) === i; });
    l.appendChild(row(text('Long date format:'), spacer(), u.combo('long', longs, 160)));
    p.querySelectorAll('.cp-sample').forEach(function (x) { x.style.width = '200px'; });
  }
  function setDefault(v, win) {
    var pick = v.sysLocale;
    C.small('sysloc', 'Select System Locale', ICON + 'regional16.png', 340, 150, function (d) {
      d.appendChild(text('Select the appropriate locale to enable the corresponding code pages and fonts for programs that do not use Unicode.'));
      d.appendChild(ui.combo(LIST.map(function (x) { return { value: x[0], label: LOC[x[0]].name }; }), pick, function (x) { pick = x; }));
    }, function () {
      if (pick !== v.sysLocale) {
        v.sysLocale = pick; win.cp.changed();
        dialog('Change Regional Options', 'You must restart your computer for the new settings to take effect.');
      }
    });
  }
  function advanced() {
    C.small('advreg', 'Advanced Regional Options', ICON + 'regional16.png', 340, 300, function (d) {
      d.appendChild(text('Code page conversion tables'));
      var l = el('div', 'sh-list cp-comps', d);
      ['850 (OEM - Multilingual Curan letters)', '932 (ANSI/OEM - Akasoran Shift-JIS)', '1252 (ANSI - Curan letters)'].forEach(function (n) {
        var r = el('label', 'sh-row', l); var b = el('input', null, r); b.type = 'checkbox'; b.checked = true; b.disabled = n.indexOf('1252') === 0;
        r.appendChild(document.createTextNode(n));
      });
    });
  }

  APPS.registry['cpl-regional'] = { label: 'Regional Options', icon: ICON + 'regional32.png', icon16: ICON + 'regional16.png', cpl: true,
    comment: 'Customises settings for the display of languages, numbers, times, and dates.', run: regionalOptions };

  return {
    LOCALES: LOC, current: current, shortDate: function () { return shortDate(); }, longDate: longDate, applyLocale: applyLocale,
    time: function (d) { return RUNDEAN.formatTime(d, true); }, number: function (n) { return number(n, current()); },
    monthName: function (m) { return current().months[m - 1]; },
    money: function (n) { return money(n, current()); }, date: function (fmt, y, m, d, id) { return date(fmt, y, m, d, id ? LOC[id] : current()); },
    runes: runes, inputLocalesPage: inputLocalesPage,
    inputLocale: function () { return cur; }, setInputLocale: setInput, inputMenu: inputMenu
  };
})();
