/* Citrouille Tarte 2000 - the Control Panel settings that change how the machine behaves
   js/cpanel.js keeps the settings (localStorage c2k.cpl.*); this file makes them take
   effect: Display Properties' colour scheme, effects, screen area and colours. Each one
   does something only while its setting differs from the default, so a machine left at
   its defaults looks and behaves exactly as it did before any of this existed. */

var CPLFX = (function () {

  var ui = SHELL._ui, dialog = APPS.dialog;
  var ICON = 'assets/icons/';
  function S(key) { return CPANEL.S[key]; }
  function el(tag, cls, host) { return CPANEL.el(tag, cls, host); }
  function screenEl() { return document.getElementById('screen'); }

  /* ---------- colour schemes ---------- */

  /* Windows 2000's schemes, each its 29 system colours in the order Windows numbers
     them (COLOR_SCROLLBAR = 0 to COLOR_GRADIENTINACTIVECAPTION = 28), as RGB. The values
     are Windows' own, as the registry kept them under Control Panel\Appearance\Schemes;
     Windows Standard and Windows Classic are the machine's Tarte Standard and Tarte
     Classic. */
  var ORDER = ['scroll', 'desktop', 'title1', 'tinact', 'menu', 'window', 'frame', 'mtext', 'wtext', 'ttext',
               'aborder', 'iborder', 'appws', 'sel', 'seltext', 'face', 'shadow', 'gray', 'btext', 'ttextin',
               'hilite', 'dark', 'light', 'infotext', 'infobk', 'alt', 'hot', 'title2', 'tinact2'];
  var SCHEMES = {
    'Brick': 'e1e0d2 420000 800000 8d8961 c2bfa5 ffffff 000000 000000 000000 e1e0d2 c2bfa5 c2bfa5 e1e0d2 8d8961 ffffff c2bfa5 8d8961 8d8961 000000 e1e0d2 e1e0d2 000000 c2bfa5 800000 e1e0d2 c0c0c0 800000 b07440 c8b870',
    'Desert': 'eae6dd a28d68 008080 a28d68 d5ccbb ffffff 000000 000000 000000 ffffff d5ccbb d5ccbb a28d68 008080 ffffff d5ccbb a28d68 a28d68 000000 ffffff eae6dd 000000 d5ccbb 000000 ffffff c0c0c0 008080 84bdaa e8d080',
    'Eggplant': '90b0a8 400040 588078 90b0a8 90b0a8 ffffff 000000 000000 000000 ffffff 90b0a8 90b0a8 808080 588078 ffffff 90b0a8 588078 588078 000000 588078 c8d8d8 000000 90b0a8 800080 ffffff c0c0c0 588078 834b83 cbbdd2',
    'High Contrast #1': '000000 000000 0000ff 00ffff 000000 000000 ffffff ffffff ffff00 ffffff 0000ff 00ffff 000000 008000 ffffff 000000 808080 00ff00 ffffff 000000 c0c0c0 ffffff ffffff ffff00 000000 c0c0c0 800080 0000ff 00ffff',
    'High Contrast #2': '000000 000000 00ffff 0000ff 000000 000000 ffffff 00ff00 00ff00 000000 00ffff 0000ff ffffff 0000ff ffffff 000000 808080 00ff00 00ff00 ffffff c0c0c0 ffffff ffffff 000000 ffff00 c0c0c0 800080 00ffff 0000ff',
    'High Contrast Black': '000000 000000 800080 008000 000000 000000 ffffff ffffff ffffff ffffff ffff00 008000 000000 800080 ffffff 000000 808080 00ff00 ffffff ffffff c0c0c0 ffffff ffffff ffffff 000000 c0c0c0 800080 800080 008000',
    'High Contrast White': 'ffffff ffffff 000000 ffffff ffffff ffffff 000000 000000 000000 ffffff 808080 c0c0c0 808080 000000 ffffff ffffff 808080 00ff00 000000 000000 c0c0c0 000000 c0c0c0 000000 ffffff c0c0c0 000000 000000 ffffff',
    'Lilac': 'aea8d9 000000 5a4eb1 808080 aea8d9 ffffff 000000 000000 000000 ffffff aea8d9 aea8d9 5a4eb1 5a4eb1 ffffff aea8d9 5a4eb1 5a4eb1 000000 ffffff d8d5ec 000000 aea8d9 000000 ffffff c0c0c0 5a4eb1 b68fcb b8b4d0',
    'Maple': 'f2ecd7 000000 800000 c6a646 e6d8ae ffffff 000000 000000 000000 ffffff e6d8ae e6d8ae c6a646 c6a646 000000 e6d8ae c6a646 c6a646 000000 f2ecd7 f2ecd7 000000 e6d8ae 000000 ffffff c0c0c0 c6a646 c09c38 e0c888',
    'Marine (high colour)': 'c8e0d8 2c4e47 000080 489088 88c0b8 c8e0d8 000000 000000 000000 ffffff 88c0b8 88c0b8 4b8d84 000080 ffffff 88c0b8 489088 489088 000000 c0c0c0 c8e0d8 000000 88c0b8 000000 c8e0d8 c0c0c0 000080 18b4c0 78ccd8',
    'Plum (high colour)': 'd8d0c8 402840 484060 786058 a89890 d8d0c8 000000 000000 000000 ffffff a89890 a89890 74635a 008080 d8d0c8 a89890 786058 786058 000000 a89890 d8d0c8 000000 a89890 300058 d5ccc8 c0c0c0 484060 a084b8 a89878',
    'Pumpkin (large)': 'f5eacf 420042 d7a52f a0a0a4 ecd59d ffffff 000000 000000 000000 ffffff ecd59d ecd59d f5eacf 800080 ffffff ecd59d d7a52f d7a52f 000000 f5eacf f5eacf 000000 ecd59d 800080 ffffff c0c0c0 d7a52f e0cc88 d0cc90',
    'Rainy Day': 'c1ccd9 000000 4f657d 808080 8399b1 ffffff 000000 000000 000000 ffffff 8399b1 8399b1 808080 4f657d ffffff 8399b1 4f657d 4f657d 000000 c1ccd9 c1ccd9 000000 8399b1 000000 ffffff c0c0c0 4f657d 80b4d0 b0bcd0',
    'Red, White, and Blue (VGA)': 'c0c0c0 000042 800000 808080 c0c0c0 ffffff 000000 000000 000000 ffffff c0c0c0 c0c0c0 ffffff 800000 ffffff c0c0c0 808080 808080 000000 c0c0c0 ffffff 000000 c0c0c0 000080 ffffff c0c0c0 800000 0010a8 babec9',
    'Rose': 'cfafb7 808080 9f6070 a0a0a4 cfafb7 ffffff 000000 000000 000000 ffffff cfafb7 cfafb7 9f6070 9f6070 ffffff cfafb7 9f6070 9f6070 000000 7d7d7d e7d8dc 000000 cfafb7 000000 ffffff c0c0c0 9f6070 d8ccd0 d0d4d0',
    'Rose (large)': 'c0c0c0 808080 a06070 a0a0a4 d0b0b8 ffffff 000000 000000 000000 ffffff d0b0b8 d0b0b8 e8d8e0 a06070 ffffff d0b0b8 a06070 a06070 000000 7d7d7d e8d8e0 000000 d0b0b8 000000 ffffff c0c0c0 a06070 d8ccd0 d0d4d0',
    'Slate': 'cedce3 414141 558097 808080 9db9c8 ffffff 000000 000000 000000 ffffff 9db9c8 9db9c8 424242 558097 ffffff 9db9c8 558097 558097 000000 c0c0c0 cedce3 000000 9db9c8 000000 ffffff c0c0c0 558097 88b8d8 a0bcc8',
    'Spruce': 'd0e3d3 213f21 599764 808080 a2c8a9 ffffff 000000 000000 000000 ffffff a2c8a9 a2c8a9 d0e3d3 599764 ffffff a2c8a9 599764 599764 000000 d0e3d3 d0e3d3 000000 a2c8a9 000000 ffffff c0c0c0 599764 98c8e8 a8ccb0',
    'Storm (VGA)': 'c0c0c0 000000 800080 808080 c0c0c0 ffffff 000000 000000 000000 ffffff c0c0c0 c0c0c0 808080 800080 ffffff c0c0c0 808080 808080 000000 c0c0c0 ffffff 000000 c0c0c0 800080 ffffff c0c0c0 800080 388cb0 a8aca8',
    'Tarte Classic': 'c0c0c0 3a6ea5 000080 808080 c0c0c0 ffffff 000000 000000 000000 ffffff c0c0c0 c0c0c0 808080 000080 ffffff c0c0c0 808080 808080 000000 c0c0c0 ffffff 000000 c0c0c0 000000 ffffe1 c0c0c0 000080 1084d0 b5b5b5',
    /* Windows Standard with the artwork's caption colours: the darker blue the active
       caption starts from and the flat muted blue of an inactive one, its text white */
    'Tarte Standard': 'd4d0c8 3a6ea5 0b256b 6080b4 d4d0c8 ffffff 000000 000000 000000 ffffff d4d0c8 d4d0c8 808080 0a246a ffffff d4d0c8 808080 808080 000000 ffffff ffffff 404040 d4d0c8 000000 ffffe1 b5b5b5 000080 a6caf0 6080b4',
    'Teal (VGA)': 'c0c0c0 004040 008080 808080 c0c0c0 ffffff 000000 000000 000000 ffffff c0c0c0 c0c0c0 808080 008080 ffffff c0c0c0 808080 808080 000000 fffbf0 ffffff 000000 c0c0c0 000000 ffffff c0c0c0 008080 00ccd8 98c8b8',
    'Wheat': 'eeeed0 00401d 808000 bcbc41 dedea0 ffffff 000000 000000 000000 ffffff dedea0 dedea0 bcbc41 808000 ffffff dedea0 bcbc41 bcbc41 000000 ffffff eeeed0 000000 dedea0 000000 ffffff c0c0c0 808000 c8b048 b8b880'
  };
  var DEFAULT_SCHEME = 'Tarte Standard';
  /* the owner's own schemes, kept by Appearance's Save As... with their colours and sizes */
  function userScheme(name) { var d = S('display'), u = d && d.userSchemes || {}; return u[name] || null; }
  function schemeNames() {
    var d = S('display'), u = d && d.userSchemes || {};
    return Object.keys(METRICS).concat(Object.keys(u).filter(function (n) { return !METRICS[n]; })).sort();
  }
  /* a scheme's colours as { name: '#RRGGBB' }; a "(large)" or "(extra large)" one has its
     plain one's */
  function colours(name) {
    var own = userScheme(name);
    if (own) { var cc = {}; ORDER.forEach(function (k) { cc[k] = own.c[k] || '#000000'; }); return cc; }
    var list = (SCHEMES[name] || SCHEMES[String(name).replace(/ \((large|extra large)\)$/, '')] || SCHEMES[DEFAULT_SCHEME]).split(' '), c = {};
    ORDER.forEach(function (k, i) { c[k] = '#' + list[i]; });
    return c;
  }
  /* the colours a display setting gives: its scheme, with the colours set item by item
     over it */
  function effective(d) {
    var c = colours(d.scheme);
    var own = d.custom || {};
    Object.keys(own).forEach(function (k) { if (k in c) c[k] = own[k]; });
    return c;
  }
  function isDefaultLook(d) {
    return (d.scheme === DEFAULT_SCHEME || (!METRICS[d.scheme] && !userScheme(d.scheme))) && !Object.keys(d.custom || {}).length &&
           !Object.keys(d.metrics || {}).length;
  }

  /* The items Appearance lists, each with the colours its Colour button and its font's
     Colour button set; an item with neither has only a size, which the machine's pixel
     fonts and fixed sprites cannot change. */
  var ITEM_COLOURS = {
    '3D Objects': ['face', 'btext'], 'Active Title Bar': ['title1', 'ttext', 'title2'], 'Active Window Border': ['aborder'],
    'Application Background': ['appws'], 'Desktop': ['desktop'], 'Inactive Title Bar': ['tinact', 'ttextin', 'tinact2'],
    'Inactive Window Border': ['iborder'], 'Menu': ['menu', 'mtext'], 'Message Box': [null, 'wtext'],
    'Scrollbar': ['scroll'], 'Selected Items': ['sel', 'seltext'], 'ToolTip': ['infobk', 'infotext'],
    'Window': ['window', 'wtext']
  };

  /* The chrome's sprites as rows of letters for the colours they are drawn in, so that a
     scheme can redraw them: . clear, f face, l 3D light, h highlight, s shadow, d dark
     shadow, k text, w window, g grey text, a row ending at each -. They are the pictures in assets/ui, and the
     sunken edges' border-images in css/win2k.css, letter for pixel. */
  var SPRITES = {
    'check': '......k-.....kk-k...kkk-kk.kkk.-kkkkk..-.kkk...-..k....',
    'check-dis': '......g-.....gg-g...ggg-gg.ggg.-ggggg..-.ggg...-..g....',
    'radio': '....ssss....-..ssddddss..-.sddwwwwllh.-.sdwwwwwwlh.-sdwwwwwwwwlh-sdwwwwwwwwlh-sdwwwwwwwwlh-sdwwwwwwwwlh-.slwwwwwwlh.-.hllwwwwllh.-..hhllllhh..-....hhhh....',
    'radio-on': '....ssss....-..ssddddss..-.sddwwwwllh.-.sdwwwwwwlh.-sdwwwkkwwwlh-sdwwkkkkwwlh-sdwwkkkkwwlh-sdwwwkkwwwlh-.slwwwwwwlh.-.hllwwwwllh.-..hhllllhh..-....hhhh....',
    'btn-min': 'hhhhhhhhhhhhhhhd-hfffffffffffffsd-hfffffffffffffsd-hfffffffffffffsd-hfffffffffffffsd-hfffffffffffffsd-hfffffffffffffsd-hfffffffffffffsd-hfffffffffffffsd-hfffkkkkkkffffsd-hfffkkkkkkffffsd-hfffffffffffffsd-hssssssssssssssd-dddddddddddddddd',
    'btn-max': 'hhhhhhhhhhhhhhhd-hfffffffffffffsd-hfffffffffffffsd-hffkkkkkkkkkffsd-hffkkkkkkkkkffsd-hffkfffffffkffsd-hffkfffffffkffsd-hffkfffffffkffsd-hffkfffffffkffsd-hffkfffffffkffsd-hffkkkkkkkkkffsd-hfffffffffffffsd-hssssssssssssssd-dddddddddddddddd',
    'btn-max-disabled': 'hhhhhhhhhhhhhhhd-hfffffffffffffsd-hffgggggggggffsd-hffggggggggghfsd-hffghhhhhhhghfsd-hffghffffffghfsd-hffghffffffghfsd-hffghffffffghfsd-hffghffffffghfsd-hffghffffffghfsd-hffggggggggghfsd-hfffhhhhhhhhhfsd-hssssssssssssssd-dddddddddddddddd',
    'btn-restore': 'hhhhhhhhhhhhhhhd-hfffffffffffffsd-hfffffffffffffsd-hfffffkkkkkkffsd-hfffffkkkkkkffsd-hfffffkffffkffsd-hffkkkkkkkfkffsd-hffkkkkkkkfkffsd-hffkfffffkkkffsd-hffkfffffkffffsd-hffkkkkkkkffffsd-hfffffffffffffsd-hssssssssssssssd-dddddddddddddddd',
    'btn-close': 'hhhhhhhhhhhhhhhd-hfffffffffffffsd-hfffffffffffffsd-hfffkkffffkkffsd-hffffkkffkkfffsd-hfffffkkkkffffsd-hffffffkkfffffsd-hfffffkkkkffffsd-hffffkkffkkfffsd-hfffkkffffkkffsd-hfffffffffffffsd-hfffffffffffffsd-hssssssssssssssd-dddddddddddddddd',
    'sep': '.sh......-.sh......-.sh..hhs.-.sh..hhs.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..h.s.-.sh..sss.-.sh......',
    'sep2': '.sh....../.sh....../.sh..hhs./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..h.s./.sh..sss./.sh....../.sh......',
    'sunken-edge': 'sssss-sdddd-sd.lh-sdllh-sdhhh',
    'thin-sunken-edge': 'ddd-d.h-dhh'
  };
  /* the 1px rows the arrows of the scroll bars, drop-downs and spin boxes are built from */
  var ARROWS = {
    up: [7, 4, 'M3 0h1v1H3zM2 1h3v1H2zM1 2h5v1H1zM0 3h7v1H0z'],
    down: [7, 4, 'M0 0h7v1H0zM1 1h5v1H1zM2 2h3v1H2zM3 3h1v1H3z'],
    left: [4, 7, 'M3 0h1v7H3zM2 1h1v5H2zM1 2h1v3H1zM0 3h1v1H0z'],
    right: [4, 7, 'M0 0h1v7H0zM1 1h1v5H1zM2 2h1v3H2zM3 3h1v1H3z'],
    up5: [5, 3, 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v1H0z'],
    down5: [5, 3, 'M0 0h5v1H0zM1 1h3v1H1zM2 2h1v1H2z']
  };
  function svgUrl(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }
  function arrow(kind, fill) {
    var a = ARROWS[kind];
    return svgUrl("<svg xmlns='http://www.w3.org/2000/svg' width='" + a[0] + "' height='" + a[1] +
                  "' shape-rendering='crispEdges'><path d='" + a[2] + "' fill='" + fill + "'/></svg>");
  }
  /* a sprite redrawn in a scheme's colours, one rectangle per run of a colour in a row */
  function sprite(name, c) {
    var pal = { f: c.face, l: c.light, h: c.hilite, s: c.shadow, d: c.dark, k: c.btext, w: c.window, g: c.gray };
    if (name === 'check' || name === 'radio-on') pal.k = c.wtext;
    var rows = SPRITES[name].split('-'), w = rows[0].length, out = [];
    rows.forEach(function (r, y) {
      var x = 0;
      while (x < w) {
        var ch = r.charAt(x), x2 = x;
        while (x2 < w && r.charAt(x2) === ch) x2++;
        if (ch !== '.') out.push("<rect x='" + x + "' y='" + y + "' width='" + (x2 - x) + "' height='1' fill='" + pal[ch] + "'/>");
        x = x2;
      }
    });
    return svgUrl("<svg xmlns='http://www.w3.org/2000/svg' width='" + w + "' height='" + rows.length +
                  "' shape-rendering='crispEdges'>" + out.join('') + '</svg>');
  }

  /* ---------- Appearance: sizes and fonts ---------- */

  /* Each scheme's sizes and fonts, Windows' own as its registry kept them with the colours:
     border width, scroll bar size, caption button width and caption height, palette title
     width and height, menu width and height; then the caption, palette title, menu,
     status (tooltip and status bar), message box and icon fonts, each face, pixels, bold
     and italic (tah Loxbury, which is Tahoma, mss Citrouille Sans Serif, which is Microsoft
     Sans Serif, tnr Times New Curan, which is Times New Roman, sf Small Fonts). A "(large)"
     or "(extra large)" scheme has its plain one's colours. Tarte Standard's caption is the
     machine's own Citrouille Sans Serif. */
  var METRICS = {
    'Brick': '1-13-18-18-15-15-18-18:tah-12-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Desert': '1-13-18-18-15-15-18-18:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-1-0:mss-11-0-0:mss-11-0-0',
    'Eggplant': '1-16-19-19-17-17-18-18:tnr-15-1-0:tnr-13-1-0:tnr-13-0-0:tnr-13-0-0:tnr-13-0-0:mss-11-0-0',
    'High Contrast #1 (extra large)': '6-32-38-38-29-29-38-38:tah-31-1-0:tah-23-1-0:tah-31-0-0:tah-23-0-0:tah-31-0-0:tah-23-0-0',
    'High Contrast #1 (large)': '6-28-31-31-26-26-30-30:tah-24-1-0:tah-20-1-0:tah-24-0-0:tah-20-0-0:tah-24-0-0:tah-20-1-0',
    'High Contrast #1': '1-17-20-20-15-15-18-18:mss-11-1-0:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-1-0',
    'High Contrast #2 (extra large)': '6-32-38-38-28-28-38-38:tah-31-1-0:tah-23-0-0:tah-31-0-0:tah-23-0-0:tah-31-0-0:tah-23-0-0',
    'High Contrast #2 (large)': '6-28-31-31-26-26-30-30:tah-24-1-0:tah-20-1-0:tah-24-0-0:tah-20-0-0:tah-24-0-0:tah-20-1-0',
    'High Contrast #2': '1-17-20-20-15-15-18-18:mss-11-1-0:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-1-0',
    'High Contrast Black (extra large)': '6-32-37-37-28-28-38-38:tah-31-1-0:tah-23-0-0:tah-31-0-0:tah-23-0-0:tah-31-0-0:tah-23-0-0',
    'High Contrast Black (large)': '6-28-31-31-26-26-30-30:tah-24-1-0:tah-20-1-0:tah-24-0-0:tah-20-0-0:tah-24-0-0:tah-20-1-0',
    'High Contrast Black': '1-17-20-20-15-15-18-18:mss-11-1-0:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-1-0',
    'High Contrast White (extra large)': '6-30-38-38-28-28-38-38:tah-31-1-0:tah-23-0-0:tah-31-1-0:tah-23-0-0:tah-21-1-0:tah-23-1-0',
    'High Contrast White (large)': '7-26-31-31-24-24-27-27:tah-24-1-0:tah-19-1-0:tah-21-1-0:tah-19-0-0:tah-21-1-0:tah-20-1-0',
    'High Contrast White': '1-17-20-20-15-15-18-18:mss-11-1-0:mss-11-1-0:mss-11-1-0:mss-11-0-0:mss-11-1-0:mss-11-1-0',
    'Lilac (large)': '1-15-29-29-21-21-21-21:tah-23-1-0:tah-16-1-0:tah-16-0-0:tah-16-0-0:tah-17-0-0:tah-16-0-0',
    'Lilac': '1-15-22-22-16-16-18-18:tah-16-1-0:tah-11-1-0:tah-13-0-0:tah-11-0-0:tah-13-0-0:tah-11-0-0',
    'Maple': '1-13-18-18-15-15-18-18:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Marine (high colour)': '1-13-18-18-13-13-18-18:mss-11-1-0:sf-9-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Plum (high colour)': '1-16-18-18-15-15-18-18:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Pumpkin (large)': '1-21-26-26-22-22-22-22:mss-19-1-0:mss-16-1-0:mss-16-0-0:mss-13-0-0:mss-16-0-0:mss-16-0-0',
    'Rainy Day': '1-13-18-18-15-15-18-18:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Red, White, and Blue (VGA)': '1-13-19-19-17-17-18-18:tnr-15-1-0:tnr-13-1-0:tnr-13-0-0:tnr-13-0-0:tnr-13-0-0:mss-11-0-0',
    'Rose (large)': '2-17-28-28-21-21-22-22:tnr-23-0-0:tnr-16-1-0:mss-17-0-0:mss-16-0-0:mss-17-0-0:mss-17-0-0',
    'Rose': '1-15-23-23-17-17-18-18:tnr-19-0-0:tnr-13-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Slate': '1-13-18-18-15-15-18-18:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Spruce': '1-15-18-18-15-15-18-18:mss-12-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Storm (VGA)': '1-13-18-18-15-15-18-18:tah-11-1-0:mss-11-0-0:tah-11-0-0:tah-11-0-0:tah-11-0-0:tah-11-0-0',
    'Teal (VGA)': '1-13-18-18-15-15-18-18:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Wheat': '1-13-18-18-15-15-18-18:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Tarte Classic (extra large)': '1-21-24-24-18-18-21-21:tah-19-1-0:tah-13-1-0:tah-16-0-0:tah-13-0-0:tah-16-0-0:tah-16-0-0',
    'Tarte Classic (large)': '1-18-22-22-18-18-18-18:mss-16-1-0:mss-13-1-0:mss-13-0-0:mss-13-0-0:mss-13-0-0:mss-13-0-0',
    'Tarte Classic': '1-16-18-18-15-15-18-18:mss-11-1-0:mss-11-1-0:mss-11-0-0:mss-11-0-0:mss-11-0-0:mss-11-0-0',
    'Tarte Standard (extra large)': '1-21-24-24-18-18-21-21:tah-19-1-0:tah-13-1-0:tah-16-0-0:tah-13-0-0:tah-16-0-0:tah-16-0-0',
    'Tarte Standard (large)': '1-18-21-21-18-18-18-18:tah-16-1-0:tah-13-1-0:tah-13-0-0:tah-13-0-0:tah-13-0-0:tah-13-0-0',
    'Tarte Standard': '1-16-18-18-12-12-18-18:mss-11-1-0:tah-11-1-0:tah-11-0-0:tah-11-0-0:tah-11-0-0:tah-11-0-0'
  };
  var FACES = { tah: 'Loxbury', mss: 'Citrouille Sans Serif', tnr: 'Times New Curan', sf: 'Small Fonts' };
  /* the names the real fonts went by, which a look saved before the machine renamed them
     still holds */
  var OLD_FACES = { 'Tahoma': 'Loxbury', 'Microsoft Sans Serif': 'Citrouille Sans Serif', 'Times New Roman': 'Times New Curan' };
  function renamed(m) {
    Object.keys(m).forEach(function (k) {
      if (m[k] && typeof m[k] === 'object' && OLD_FACES[m[k].face]) m[k].face = OLD_FACES[m[k].face];
    });
    return m;
  }
  var ICON_DEFAULTS = { iconSize: 32, iconH: 43, iconV: 43 };
  function metricsOf(name) {
    if (userScheme(name)) return renamed(copyOf(userScheme(name).m));
    var s = (METRICS[name] || METRICS[DEFAULT_SCHEME]).split(':'), n = s[0].split('-').map(Number), m = {};
    ['border', 'scroll', 'capW', 'capH', 'smW', 'smH', 'menuW', 'menuH'].forEach(function (k, i) { m[k] = n[i]; });
    ['cap', 'sm', 'menu', 'status', 'msg', 'icon'].forEach(function (k, i) {
      var f = s[i + 1].split('-');
      m[k] = { face: FACES[f[0]], px: +f[1], bold: f[2] === '1', italic: f[3] === '1' };
    });
    Object.keys(ICON_DEFAULTS).forEach(function (k) { m[k] = ICON_DEFAULTS[k]; });
    return m;
  }
  /* a look's sizes and fonts: its scheme's, with those set item by item over them */
  function metrics(d) {
    var m = metricsOf(d.scheme), own = d.metrics || {};
    Object.keys(own).forEach(function (k) { if (k in m) m[k] = typeof own[k] === 'object' ? copyOf(own[k]) : own[k]; });
    return renamed(m);
  }
  function copyOf(o) { return JSON.parse(JSON.stringify(o)); }
  var M0 = metricsOf(DEFAULT_SCHEME);
  function sameFont(a, b) { return a.face === b.face && a.px === b.px && a.bold === b.bold && a.italic === b.italic; }

  /* The machine's type is pixel fonts: Loxbury (Tahoma) at every pixel size from 4 to 48,
     regular and bold, Taperlettre's (css/font-sizes.css), Citrouille Sans Serif bold at 11
     pixels for captions, and Citrouille Mono. The other fonts of the Fonts folder
     are drawn in their own pixel fonts (see familyOf); one the machine does not have is
     drawn in Loxbury, as Taperlettre draws it, and cunaric (italic) is the browser's slant. */
  var INSTALLED = { 'loxbury.ttf': 'Loxbury', 'citmono.ttf': 'Citrouille Mono', 'arial.ttf': 'Arial',
    'ariblk.ttf': 'Arial Black', 'verdana.ttf': 'Verdana', 'impact.ttf': 'Impact', 'cour.ttf': 'Courier New',
    'lucon.ttf': 'Lucida Console', 'times.ttf': 'Times New Curan', 'giorgia.ttf': 'Giorgia',
    'valdino.ttf': 'Valdino Linetype', 'l_10646.ttf': 'Lucida Sans Universal', 'citdings.ttf': 'Citdings',
    'citsans.ttf': 'Citrouille Sans Serif', 'comic.ttf': 'Comic Sans CT', 'trebuc.ttf': 'Trebuchet CT',
    'symbol.ttf': 'Symbol', 'webdings.ttf': 'Webdings', 'marlett.ttf': 'Marlett' };
  function installedFonts() {
    var dir = FS.resolve('C:\\Citrouille\\Fonts'), out = [];
    (dir && dir.children ? dir.children : []).forEach(function (c) {
      if (c.type !== 'file' || !/\.(ttf|fon|otf)$/i.test(c.name)) return;
      var n = INSTALLED[c.name.toLowerCase()] || c.name.replace(/\.[^.]*$/, '');
      if (out.indexOf(n) < 0) out.push(n);
    });
    return out.sort();
  }
  /* The faces the system's own schemes name (Citrouille Sans Serif, Times New Curan and Small
     Fonts) keep the look the machine has always drawn them in, Loxbury, so that every
     scheme looks as it did. Every other font of the Fonts folder is drawn in its own pixel
     font at the size set, the family Taperlettre uses ("Citrouille Verdana 16"), with the
     UI font behind it for what it lacks. */
  var SCHEME_FACES = ['Loxbury', 'Citrouille Mono', 'Citrouille Sans Serif', 'Times New Curan', 'Small Fonts'];
  function stockFont(name) {
    var fx = window.ACCESSORIES && ACCESSORIES.fonts;
    if (!fx || SCHEME_FACES.indexOf(name) >= 0 || installedFonts().indexOf(name) < 0) return null;
    return fx.list.filter(function (x) { return x.name === name; })[0] || null;
  }
  function familyOf(f) {
    if (f.face === 'Citrouille Sans Serif' && f.px === 11 && f.bold) return '"Citrouille Caption",var(--caption)';
    var stock = stockFont(f.face);
    if (stock) return ACCESSORIES.fonts.familiesAtPx(stock, f.px);
    var mono = f.face === 'Citrouille Mono', base = mono ? 'Citrouille Mono' : 'Citrouille UI', own = mono ? 12 : 11;
    var gen = mono ? 'monospace' : 'sans-serif';
    if (f.px === own) return '"' + base + '",' + gen;
    if (ACCESSORIES.fonts.hasPixelFont(f.px)) return '"' + base + ' ' + f.px + '","' + base + ' Scalable",' + gen;
    return '"' + base + ' Scalable",' + gen;
  }
  function lineOf(f) { var l = f.px + 3; return l + (l % 2); }
  function fontCss(f) {
    var fam = familyOf(f), cut = '';
    /* a size with no pixel font is the installed outline, cut to whole pixels by
       Taperlettre's alias filter */
    if (/^"[^"]* Scalable"/.test(fam)) { ACCESSORIES.fonts.ensureAlias(); cut = ';filter:url(#tl-alias)'; }
    return 'font-family:' + fam + ';font-size:' + f.px + 'px;font-weight:' + (f.bold ? 700 : 400) +
           ';font-style:' + (f.italic ? 'italic' : 'normal') + cut;
  }

  /* Windows drew the caption buttons' and the scroll arrows' glyphs from the Marlett font,
     at the size of the button. Here the default buttons' own pictures are drawn again at
     the size set: the 2-pixel bevel kept, and the glyph inside stretched to the room,
     pixel for pixel; an arrow is a triangle as wide as an odd number of pixels near half
     the button. */
  function buttonAt(name, w, h, c) {
    var rows = SPRITES[name].split('-'), W0 = rows[0].length, H0 = rows.length, out = [];
    var pal = { f: c.face, l: c.light, h: c.hilite, s: c.shadow, d: c.dark, k: c.btext, w: c.window, g: c.gray };
    function src(x, y) {
      /* the outer two rows and columns are the bevel; the inside is scaled */
      var sx = x < 2 ? x : x >= w - 2 ? W0 - (w - x) : 2 + Math.floor((x - 2) * (W0 - 4) / (w - 4));
      var sy = y < 2 ? y : y >= h - 2 ? H0 - (h - y) : 2 + Math.floor((y - 2) * (H0 - 4) / (h - 4));
      return rows[sy].charAt(sx);
    }
    for (var y = 0; y < h; y++) {
      var x = 0;
      while (x < w) {
        var ch = src(x, y), x2 = x;
        while (x2 < w && src(x2, y) === ch) x2++;
        if (ch !== '.') out.push("<rect x='" + x + "' y='" + y + "' width='" + (x2 - x) + "' height='1' fill='" + pal[ch] + "'/>");
        x = x2;
      }
    }
    return svgUrl("<svg xmlns='http://www.w3.org/2000/svg' width='" + w + "' height='" + h + "' shape-rendering='crispEdges'>" + out.join('') + '</svg>');
  }
  function triangle(dir, s, fill) {
    var aw = 2 * Math.max(1, Math.floor((s - 2) / 4)) + 1, ah = (aw + 1) / 2, d = '';
    for (var i = 0; i < ah; i++) {
      var len = dir === 'up' || dir === 'left' ? 2 * i + 1 : aw - 2 * i;
      var off = (aw - len) / 2;
      d += dir === 'up' || dir === 'down' ? 'M' + off + ' ' + i + 'h' + len + 'v1H' + off + 'z' : 'M' + i + ' ' + off + 'h1v' + len + 'H' + i + 'z';
    }
    var vw = dir === 'up' || dir === 'down' ? aw : ah, vh = dir === 'up' || dir === 'down' ? ah : aw;
    return { url: svgUrl("<svg xmlns='http://www.w3.org/2000/svg' width='" + vw + "' height='" + vh + "' shape-rendering='crispEdges'><path d='" + d + "' fill='" + fill + "'/></svg>"), w: vw, h: vh };
  }
  /* the rules that put a look's sizes and fonts on the screen, only those it changes */
  function metricsCss(m, c, large) {
    var out = [], v;
    if (m.capH !== M0.capH || m.capW !== M0.capW || !sameFont(m.cap, M0.cap)) {
      var bw = Math.max(8, m.capW - 2), bh = Math.max(6, m.capH - 4);
      out.push('.titlebar{height:' + m.capH + 'px;flex-basis:' + m.capH + 'px}',
               '.titlebar .ttext{' + fontCss(m.cap) + ';line-height:' + lineOf(m.cap) + 'px}',
               '.tbtn{width:' + bw + 'px;height:' + bh + 'px}',
               '.tbtns{margin-top:' + Math.max(1, Math.floor((m.capH - bh) / 2)) + 'px}',
               '.tbtn.min{background-image:' + buttonAt('btn-min', bw, bh, c) + '}',
               '.tbtn.max{background-image:' + buttonAt('btn-max', bw, bh, c) + '}',
               '.tbtn.max.dis{background-image:' + buttonAt('btn-max-disabled', bw, bh, c) + '}',
               '.tbtn.max.restore{background-image:' + buttonAt('btn-restore', bw, bh, c) + '}',
               '.tbtn.close{background-image:' + buttonAt('btn-close', bw, bh, c) + '}');
    }
    if (m.border !== M0.border) {
      v = 2 + m.border;
      ['.window', '.window.blur'].forEach(function (sel) {
        var ring = sel === '.window' ? 'var(--aborder)' : 'var(--iborder)';
        out.push(sel + '{padding:' + v + 'px;box-shadow:inset -1px -1px 0 var(--dark),inset 1px 1px 0 var(--light),' +
                 'inset -2px -2px 0 var(--shadow),inset 2px 2px 0 var(--hilite),inset 0 0 0 ' + v + 'px ' + ring + '}');
      });
    }
    if (m.scroll !== M0.scroll) {
      var s = m.scroll, up = triangle('up', s, c.btext), dn = triangle('down', s, c.btext), lt = triangle('left', s, c.btext), rt = triangle('right', s, c.btext);
      var vx = Math.floor((s - up.w) / 2), vy = Math.floor((s - up.h) / 2), hx = Math.floor((s - lt.w) / 2), hy = Math.floor((s - lt.h) / 2);
      out.push('*::-webkit-scrollbar{width:' + s + 'px;height:' + s + 'px}',
               '*::-webkit-scrollbar-button:single-button{width:' + s + 'px;height:' + s + 'px;background-position:' + vx + 'px ' + vy + 'px}',
               '*::-webkit-scrollbar-button:single-button:horizontal{background-position:' + hx + 'px ' + hy + 'px}',
               '*::-webkit-scrollbar-button:single-button:active{background-position:' + (vx + 1) + 'px ' + (vy + 1) + 'px}',
               '*::-webkit-scrollbar-button:single-button:horizontal:active{background-position:' + (hx + 1) + 'px ' + (hy + 1) + 'px}',
               '*::-webkit-scrollbar-button:single-button:vertical:decrement{background-image:' + up.url + '}',
               '*::-webkit-scrollbar-button:single-button:vertical:increment{background-image:' + dn.url + '}',
               '*::-webkit-scrollbar-button:single-button:horizontal:decrement{background-image:' + lt.url + '}',
               '*::-webkit-scrollbar-button:single-button:horizontal:increment{background-image:' + rt.url + '}');
    }
    if (m.menuH !== M0.menuH || !sameFont(m.menu, M0.menu)) {
      var mh = Math.max(m.menuH, lineOf(m.menu) + 4);
      out.push('.menubar{flex-basis:' + (mh + 1) + 'px}',
               '.menubar button,.mitem,.cp-amenu{' + fontCss(m.menu) + ';line-height:' + lineOf(m.menu) + 'px}',
               '.menu .mitem,.flyout .mitem{height:' + mh + 'px}');
    }
    if (!sameFont(m.status, M0.status)) out.push('#tip,.statusbar,.statusbar span{' + fontCss(m.status) + ';line-height:' + lineOf(m.status) + 'px}',
                                                 '.statusbar{flex-basis:' + (lineOf(m.status) + 6) + 'px}',
                                                 '.statusbar span{height:' + (lineOf(m.status) + 4) + 'px}');
    if (!sameFont(m.msg, M0.msg)) out.push('.dlg-msg,.cp-amsg{' + fontCss(m.msg) + ';line-height:' + lineOf(m.msg) + 'px}');
    if (!sameFont(m.icon, M0.icon)) out.push('.dicon .cap,.ex-list .ex-item span{' + fontCss(m.icon) + ';line-height:' + (lineOf(m.icon) - 2) + 'px}');
    var size = large ? 48 : m.iconSize;
    if (size !== 32 || m.iconH !== 43) {
      out.push('.dicon{width:' + (32 + m.iconH) + 'px}', '.dicon .cap{max-width:' + (30 + m.iconH) + 'px}',
               '.dicon .art{height:' + (size + 2) + 'px}');
    }
    return out.join('\n');
  }

  /* the items of Appearance and what each one's Size, Font and Colour 2 set, with the
     Size box's range */
  var ITEM_METRICS = {
    'Active Title Bar': { size: 'capH', font: 'cap', two: 'title2' }, 'Active Window Border': { size: 'border' },
    'Caption Buttons': { size: 'capW' }, 'Icon': { size: 'iconSize', font: 'icon' },
    'Icon Spacing (Horizontal)': { size: 'iconH' }, 'Icon Spacing (Vertical)': { size: 'iconV' },
    'Inactive Title Bar': { size: 'capH', font: 'cap', two: 'tinact2' }, 'Inactive Window Border': { size: 'border' },
    'Menu': { size: 'menuH', font: 'menu' }, 'Message Box': { font: 'msg' }, 'Palette Title': { size: 'smH', font: 'sm' },
    'Scrollbar': { size: 'scroll' }, 'Selected Items': { size: 'menuH', font: 'menu' }, 'ToolTip': { font: 'status' }
  };
  var RANGE = { capH: [8, 100], capW: [8, 100], border: [1, 15], iconSize: [16, 72], iconH: [0, 150], iconV: [0, 150],
                menuH: [8, 100], smH: [8, 100], scroll: [8, 100] };
  var PT = [6, 7, 8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36];
  function ptOf(px) { return Math.round(px * 72 / 96); }
  /* Appearance's two rows under Scheme: Item, Size, Colour 1 and Colour 2; Font, its Size,
     its Colour, B and I. Each is greyed when the item has no such thing. */
  function appearanceRows(p, v, changed, look) {
    var c = CPANEL.controls(v, changed), rows = el('div', 'cp-col cp-arows', p), wm;
    function m() { return metrics(v); }
    function setM(k, val) { v.metrics = v.metrics || {}; v.metrics[k] = val; changed(); look(); }
    function own(i) { var k = ITEM_COLOURS[v.item]; return k && k[i] ? k[i] : null; }
    function colour(key) {
      return colourButton(function () { return key() ? effective(v)[key()] : null; }, function (col) {
        v.custom = v.custom || {}; v.custom[key()] = col; changed(); look();
      });
    }
    function draw() {
      rows.innerHTML = '';
      var im = ITEM_METRICS[v.item] || {}, mm = m();
      var tmp = { n: im.size ? mm[im.size] : 0 };
      var size = CPANEL.controls(tmp, function () { setTimeout(sizeChanged, 0); }).spin('n', 0, 999, 28);
      if (im.size) size.field.value = mm[im.size];
      else { size.field.value = ''; size.field.disabled = true; size.querySelectorAll('button').forEach(function (b) { b.disabled = true; }); }
      function sizeChanged() {
        var r = RANGE[im.size], n = Math.max(r[0], Math.min(r[1], parseInt(size.field.value, 10) || mm[im.size]));
        if (!im.size) return;
        size.field.value = n; if (n !== m()[im.size]) setM(im.size, n);
      }
      size.field.addEventListener('change', sizeChanged);
      var col1 = colour(function () { return own(0); }), col2 = colour(function () { return im.two || null; });
      /* as in Windows 2000, each label sits above its control */
      function fld(label, ctl) { var f = el('div', 'cp-fld'); f.appendChild(ui.text(label)); f.appendChild(ctl); return f; }
      rows.appendChild(ui.row(fld('Item:', c.combo('item', CPANEL.ITEMS_D, 150, function () { draw(); })), fld('Size:', size),
                              fld('Colour 1:', col1), fld('Colour 2:', col2)));
      var f = im.font ? mm[im.font] : null, fonts = installedFonts();
      if (f && fonts.indexOf(f.face) < 0) fonts.push(f.face);
      var fc = ui.combo(fonts.map(function (n) { return { value: n, label: n }; }), f ? f.face : '', function (n) {
        var g = copyOf(m()[im.font]); g.face = n; setM(im.font, g);
      });
      fc.style.width = '150px';
      var sizes = PT.slice(); if (f && sizes.indexOf(ptOf(f.px)) < 0) sizes.push(ptOf(f.px));
      sizes.sort(function (a, b) { return a - b; });
      var fs = ui.combo(sizes.map(function (n) { return { value: String(n), label: String(n) }; }), f ? String(ptOf(f.px)) : '', function (n) {
        var g = copyOf(m()[im.font]); g.px = Math.round(parseFloat(n) * 96 / 72); setM(im.font, g);
      });
      fs.style.width = '40px';
      var col3 = colour(function () { return own(1); });
      function toggle(label, key) {
        var b = ui.button(label, function () {
          var g = copyOf(m()[im.font]); g[key] = !g[key]; setM(im.font, g); b.classList.toggle('on', g[key]);
        }, 'cp-fontbtn cp-font-' + key);
        b.classList.toggle('on', !!(f && f[key]));
        b.disabled = !f;
        return b;
      }
      if (!f) { fc.classList.add('dis'); fs.classList.add('dis'); }
      /* the buttons carry the initials of the words for Bold and Cunaric in the language of
         menus and dialogs, as localised Windows used its own letters there; Japanese
         Windows kept the English letters, so Akasoran has Kanish's B and C */
      var lb = LANG.id() === 'ak' ? 'B' : LANG.t('Bold').charAt(0).toUpperCase(), lc = LANG.id() === 'ak' ? 'C' : LANG.t('Cunaric').charAt(0).toUpperCase();
      var bi = ui.row(toggle(lb, 'bold'), toggle(lc, 'italic')); bi.classList.add('cp-bi');
      rows.appendChild(ui.row(fld('Font:', fc), fld('Size:', fs), fld('Colour:', col3), bi));
      [fc, fs].forEach(function (x) { if (!f) { x.style.pointerEvents = 'none'; x.style.color = 'var(--shadow)'; } });
    }
    draw();
    return { redraw: draw };
  }

  /* The style sheet a scheme writes: the system colours as the variables the chrome is
     drawn with, the few rules the variables do not reach, the sprites redrawn, and the
     colours the programs' own style sheets write out in full, found and replaced. None of
     it exists while the scheme is Tarte Standard with no colour of its own. */
  function schemeCss(c) {
    var v = { face: c.face, hilite: c.hilite, shadow: c.shadow, dark: c.dark, light: c.light, title1: c.title1,
              title2: c.title2, 'title-inactive': c.tinact, sel: c.sel, window: c.window, wtext: c.wtext,
              btext: c.btext, menu: c.menu, mtext: c.mtext, seltext: c.seltext, ttext: c.ttext, infobk: c.infobk,
              infotext: c.infotext, frame: c.frame, desktop: c.desktop, aborder: c.aborder, iborder: c.iborder,
              gray: c.gray, appws: c.appws, scroll: c.scroll };
    var css = [':root{' + Object.keys(v).map(function (k) { return '--' + k + ':' + v[k]; }).join(';') +
               ';--sunken-edge:' + sprite('sunken-edge', c) + ' 2;--thin-sunken-edge:' + sprite('thin-sunken-edge', c) + ' 1}'];
    var dither = 'repeating-conic-gradient(var(--hilite) 0% 25%,var(--scroll) 0% 50%) 0 0/2px 2px';
    css.push(
      '#screen{color:var(--btext)}',
      '.window.blur .titlebar{background:linear-gradient(90deg,' + c.tinact + ',' + c.tinact2 + ');color:' + c.ttextin + '}',
      '.window.blur{box-shadow:inset -1px -1px 0 var(--dark),inset 1px 1px 0 var(--light),inset -2px -2px 0 var(--shadow),' +
        'inset 2px 2px 0 var(--hilite),inset -3px -3px 0 var(--iborder),inset 3px 3px 0 var(--iborder)}',
      '#desktop,.dp-screen{background-color:var(--desktop)!important}',
      '.dicon .cap{background:var(--desktop)}',
      '.menu,.flyout,#startmenu{background-color:var(--menu)}',
      '.mitem,.menubar{color:var(--mtext)}',
      ':where(#screen) textarea,:where(#screen) input{color:var(--wtext)}',
      ':where(#screen) button{color:var(--btext)}',
      '.window textarea{background-color:var(--window)!important}',
      '*::-webkit-scrollbar-track,.jsb{background:' + dither + '}',
      '.tbtn.min{background-image:' + sprite('btn-min', c) + '}',
      '.tbtn.max{background-image:' + sprite('btn-max', c) + '}',
      '.tbtn.max.dis{background-image:' + sprite('btn-max-disabled', c) + '}',
      '.tbtn.max.restore{background-image:' + sprite('btn-restore', c) + '}',
      '.tbtn.close,.tr-head button{background-image:' + sprite('btn-close', c) + '}',
      '.tbsep{background-image:' + sprite('sep', c) + '}',
      '.tbsep.ql{background-image:' + sprite('sep2', c) + '}',
      '#screen input[type=checkbox]:checked{background-image:' + sprite('check', c) + '}',
      '#screen input[type=checkbox]:disabled:checked{background-image:' + sprite('check-dis', c) + '}',
      '#screen input[type=radio]{background-image:' + sprite('radio', c) + '}',
      '#screen input[type=radio]:checked{background-image:' + sprite('radio-on', c) + '}',
      '*::-webkit-scrollbar-button:single-button:vertical:decrement,.jsb-up{background-image:' + arrow('up', c.btext) + '}',
      '*::-webkit-scrollbar-button:single-button:vertical:increment,.jsb-down{background-image:' + arrow('down', c.btext) + '}',
      '*::-webkit-scrollbar-button:single-button:horizontal:decrement,.jsb-left{background-image:' + arrow('left', c.btext) + '}',
      '*::-webkit-scrollbar-button:single-button:horizontal:increment,.jsb-right{background-image:' + arrow('right', c.btext) + '}',
      '.sh-combo .sh-drop{background-image:' + arrow('down', c.btext) + '}',
      '.cp-arrows .cp-up{background-image:' + arrow('up5', c.btext) + '}',
      '.cp-arrows .cp-dn{background-image:' + arrow('down5', c.btext) + '}'
    );
    return css.join('\n') + '\n' + programCss(c);
  }

  /* The programs write their style sheets with the colours in full (#fff, #D4D0C8 and so
     on). Each declaration that uses one of the default scheme's system colours is written
     again, under the same selector and in the same order, with the scheme's colour for
     what that colour does there: white is a window's background but a bevel's highlight,
     black is text but a frame's line. */
  var RGB = { 'rgb(255, 255, 255)': 'white', 'rgb(0, 0, 0)': 'black', 'rgb(212, 208, 200)': 'face',
              'rgb(128, 128, 128)': 'grey', 'rgb(64, 64, 64)': 'dark', 'rgb(10, 36, 106)': 'sel' };
  function mapColour(kind, prop, value, sel, hasSelBg) {
    var bg = /^background/.test(prop), shade = /shadow|^border|^outline/.test(prop);
    if (kind === 'face') return 'var(--face)';
    if (kind === 'dark') return 'var(--dark)';
    if (kind === 'sel') return bg ? 'var(--sel)' : null;
    if (kind === 'white') {
      if (shade) return 'var(--hilite)';
      if (bg) return /gradient/.test(value) ? 'var(--hilite)' : 'var(--window)';
      if (prop === 'color' && hasSelBg) return 'var(--seltext)';
      return null;
    }
    if (kind === 'black') {
      if (prop === 'color') return 'var(--wtext)';
      if (/^border|^outline/.test(prop)) return 'var(--frame)';
      return null;
    }
    if (kind === 'grey') {
      if (shade) return 'var(--shadow)';
      if (bg) return /area|field|thumb/.test(sel) ? 'var(--appws)' : 'var(--shadow)';
      if (prop === 'color') return 'var(--gray)';
    }
    return null;
  }
  function programCss() {
    var out = [];
    Array.prototype.forEach.call(document.querySelectorAll('head style'), function (st) {
      if (st.id === 'c2k-scheme' || st.id === 'c2k-fx') return;
      var rules;
      try { rules = st.sheet.cssRules; } catch (e) { return; }
      Array.prototype.forEach.call(rules, function (r) {
        if (!r.style || !r.selectorText) return;
        var decls = [], s = r.style;
        var hasSelBg = /rgb\(10, 36, 106\)|var\(--sel\)/.test(s.getPropertyValue('background') + s.getPropertyValue('background-color'));
        for (var i = 0; i < s.length; i++) {
          var p = s[i], val = s.getPropertyValue(p), changed = false;
          var nv = val.replace(/rgb\(\d+, \d+, \d+\)/g, function (m) {
            var to = RGB[m] ? mapColour(RGB[m], p, val, r.selectorText, hasSelBg) : null;
            if (to) { changed = true; return to; }
            return m;
          });
          if (changed) decls.push(p + ':' + nv + (s.getPropertyPriority(p) ? '!important' : ''));
        }
        if (decls.length) out.push(r.selectorText + '{' + decls.join(';') + '}');
      });
    });
    return out.join('\n');
  }

  /* ---------- the programs' pictures and colours in a scheme ---------- */

  /* Windows put a toolbar's or a tool box's pictures through comctl32's CreateMappedBitmap,
     which swaps their black for the scheme's button text, #808080 for the shadow, #C0C0C0
     for the face and white for the highlight: Paint's tools, WordPad's toolbar and format
     bar (Taperlettre's here) and Help's buttons. Their pictures in assets/ui/glyphs are
     drawn in those four colours on a clear ground, so in a scheme the machine draws them
     again from these maps, as the sprites above are drawn. Explorer's Back, Forward and Up
     came from an image list Windows did not map, so they stay. */
  var GLYPHS = {
    'hp-hide': ['000000 808080 c0c0c0 ffffff', '................-................-.aaaaaaaaaaaaaa.-.abbbbbbbbbbbba.-.aaaaaaaaaaaaaa.-.accccaddddddda.-.accccaddadddda.-.accccadaadddda.-.accccaaaaaaada.-.accccadaadddda.-.accccaddadddda.-.accccaddddddda.-.aaaaaaaaaaaaaa.-................-................-................'],
    'hp-options': ['000000 ffffff 808080', '................-...aaaaaaa......-...abbbbbaa.....-...abbbbbaba....-...abbbbbaaaa...-...abccccbbba...-...abbbbbbbba...-...abccccccba...-...abbbbbbbba...-...abccccccba...-...abbbbbbbba...-...abccccccba...-...abbbbbbbba...-...abccccbbba...-...aaaaaaaaaa...-................'],
    'hp-show': ['000000 808080 c0c0c0 ffffff', '................-................-.aaaaaaaaaaaaaa.-.abbbbbbbbbbbba.-.aaaaaaaaaaaaaa.-.accccaddddddda.-.accccaddddadda.-.accccaddddaada.-.accccadaaaaaaa.-.accccaddddaada.-.accccaddddadda.-.accccaddddddda.-.aaaaaaaaaaaaaa.-................-................-................'],
    'tool-airbrush': ['000000 c0c0c0 808080 ffffff', '................-..a.a...........-.a.a.a..........-..a.a...........-........aa......-.......abba.....-......acccca....-......abbbba....-......abddba....-......abddba....-......abbbba....-......abbbba....-......abbbba....-......aaaaaa....-................-................'],
    'tool-brush': ['000000 804000 c0c0c0 0000ff', '................-............aa..-...........abba.-..........abba..-.........abba...-........abba....-.......acca.....-......accca.....-.....aaaca......-....addaa.......-...addda........-...adda.........-..adda..........-..aaa...........-................-................'],
    'tool-ellipse': ['000000', '................-................-................-.....aaaaaa.....-...aa......aa...-..a..........a..-.a............a.-.a............a.-.a............a.-..a..........a..-...aa......aa...-.....aaaaaa.....-................-................-................-................'],
    'tool-eraser': ['000000 ff80c0 ffffff', '................-................-................-......aaaaaaaa..-.....abbbbbbaa..-....abbbbbbaca..-...abbbbbbacca..-..aaaaaaaaccca..-..accccccacca...-..accccccaca....-..accccccaa.....-..aaaaaaaa......-................-................-................-................'],
    'tool-fill': ['000000 c0c0c0 ffffff 0000ff', '................-................-......a.........-.....aba........-....abcba.......-...abcccba......-..abcccccba.....-.abcccccccba....-..abcccccbadd...-...abcccba.ddd..-....abcba..ddd..-.....aba....d...-......a.........-................-................-................'],
    'tool-line': ['000000', '................-..a.............-...a............-....a...........-.....a..........-......a.........-.......a........-........a.......-.........a......-..........a.....-...........a....-............a...-.............a..-..............a.-................-................'],
    'tool-pencil': ['000000 ff80c0 ffff00 ffffff 404040', '................-...........aaa..-..........abbba.-.........acbba..-........accca...-.......accca....-......accca.....-.....accca......-....accca.......-...accca........-...adca.........-..adda..........-..aea...........-..aa............-................-................'],
    'tool-pick': ['000000 ffffff', '................-............aa..-...........aaaa.-..........aaaaa.-.........aaaaa..-........abaaa...-.......abba.....-......abba......-.....abba.......-....abba........-...abba.........-..abba..........-..aaa...........-.a..............-................-................'],
    'tool-rect': ['000000', '................-................-................-..aaaaaaaaaaaa..-..a..........a..-..a..........a..-..a..........a..-..a..........a..-..a..........a..-..a..........a..-..a..........a..-..a..........a..-..aaaaaaaaaaaa..-................-................-................'],
    'tool-zoom': ['000000 c0c0c0 ffffff', '................-....aaaa........-..aabccbaa......-..abccccba......-.abccccccba.....-.acccccccca.....-.acccccccca.....-.abccccccba.....-..abccccba......-..aabccbaa......-....aaaaaaa.....-.........aaa....-..........aaa...-...........aaa..-............aa..-................'],
    'tp-bold': ['000000', '................-................-................-................-.....aaaaaa.....-......aa..aa....-......aa..aa....-......aaaaa.....-......aa..aa....-......aa..aa....-.....aaaaaa.....-................-................-................-................-................'],
    'tp-bullets': ['000000', '................-................-................-..aa.aaaaaaaaa..-..aa............-................-................-..aa.aaaaaaaaa..-..aa............-................-................-..aa.aaaaaaaaa..-..aa............-................-................-................'],
    'tp-center': ['000000', '................-................-................-..aaaaaaaaaaaa..-................-....aaaaaaaa....-................-..aaaaaaaaaaaa..-................-....aaaaaaaa....-................-..aaaaaaaaaaaa..-................-................-................-................'],
    'tp-copy': ['000000 ffffff', '................-.aaaaaa.........-.abbbbaa........-.abaababa.......-.abbbbbba.......-.abaaaaaaaaa....-.abbbbabbbbaa...-.abaaaabaababa..-.abbbbabbbbbba..-.aaaaaabaaaaba..-......abbbbbba..-......abaaaaba..-......abbbbbba..-......aaaaaaaa..-................-................'],
    'tp-cunaric': ['000000', '................-................-................-................-.......aaaa.....-......aa..aa....-.....aa.........-.....aa.........-....aa..........-....aa...aa.....-.....aaaa.......-................-................-................-................-................'],
    'tp-cut': ['000000 000080', '................-...a.......a....-...a.......a....-....a.....a.....-....a.....a.....-.....a...a......-......a.a.......-.......a........-......b.b.......-....bbb.bbb.....-...b..b.b..b....-...b..b.b..b....-....bb...bb.....-................-................-................'],
    'tp-left': ['000000', '................-................-................-..aaaaaaaaaaaa..-................-..aaaaaaaa......-................-..aaaaaaaaaaaa..-................-..aaaaaaaa......-................-..aaaaaaaaaaaa..-................-................-................-................'],
    'tp-paste': ['000000 c0c0c0 804000 ffffff', '................-.....aaaa.......-..aaaabbaaaa....-..accaaaacca....-..acccccccca....-..accccaaaaaaa..-..accccadddddaa.-..accccadaaadada-..accccaddddddda-..accccadaaaaada-..accccaddddddda-..accccadaaaaada-..aaaaaaddddddda-.......aaaaaaaaa-................-................'],
    'tp-right': ['000000', '................-................-................-..aaaaaaaaaaaa..-................-......aaaaaaaa..-................-..aaaaaaaaaaaa..-................-......aaaaaaaa..-................-..aaaaaaaaaaaa..-................-................-................-................'],
    'tp-save': ['000000 000080 ffffff c0c0c0', '................-.aaaaaaaaaaaaaa.-.abbccccccccbba.-.abbccccccccbba.-.abbccccccccbba.-.abbccccccccbba.-.abbbbbbbbbbbba.-.abbbbbbbbbbbba.-.abbddddddddbba.-.abbddaaddddbba.-.abbddaaddddbba.-.abbddaaddddbba.-.abbddddddddbba.-.aaaaaaaaaaaaaa.-................-................'],
    'tp-underline': ['000000', '................-................-................-................-....aaa..aaa....-.....a....a.....-.....a....a.....-.....a....a.....-.....a....a.....-......aaaa......-................-....aaaaaaaa....-................-................-................-................'],
    'tp-undo': ['000000 000080', '................-................-....a...........-...aa...........-..abaaaaaa......-.abbbbbbbbaa....-..abaaaaaabba...-...aa.....abba..-....a......aba..-...........aba..-..........abba..-........aabba...-........abba....-........aaa.....-................-................']
  };
  var MAPPED = { '000000': 'btext', '808080': 'shadow', 'c0c0c0': 'face', 'ffffff': 'hilite' };
  function glyphUrl(name, c) {
    var g = GLYPHS[name], pal = g[0].split(' '), rows = g[1].split('-'), out = [];
    rows.forEach(function (r, y) {
      var x = 0;
      while (x < r.length) {
        var ch = r.charAt(x), x2 = x;
        while (x2 < r.length && r.charAt(x2) === ch) x2++;
        if (ch !== '.') {
          var hex = pal['abcdefghijklmnopqrstuvwxyz'.indexOf(ch)];
          out.push("<rect x='" + x + "' y='" + y + "' width='" + (x2 - x) + "' height='1' fill='" + (MAPPED[hex] ? c[MAPPED[hex]] : '#' + hex) + "'/>");
        }
        x = x2;
      }
    });
    return 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='" + rows[0].length +
      "' height='" + rows.length + "' shape-rendering='crispEdges'>" + out.join('') + '</svg>');
  }
  var GLYPH_RE = /assets\/ui\/glyphs\/((?:tool|tp|hp)-[a-z]+)\.png/;
  /* Colours a program set on an element itself, standing for system colours: the same
     rule as for their style sheets, written into the element's own style. Paint's colour
     boxes and pictures, whose colours are colours, are left alone. */
  var KEEP_OWN = '.pt-wrap,.cp-palette,.cp-palgrid,.cp-basic,.cc-wrap,canvas,#monitoroff,#standby,#saver';
  function remapOne(e, c) {
    if (e.nodeType !== 1) return;
    if (c) {
      if (e.tagName === 'IMG') {
        var src = e.getAttribute('src') || '', m = GLYPH_RE.exec(src);
        if (m && GLYPHS[m[1]]) { e.dataset.c2kSrc = src; e.setAttribute('src', glyphUrl(m[1], c)); }
      }
      var bg = e.style && e.style.backgroundImage, mb = bg && GLYPH_RE.exec(bg);
      if (mb && GLYPHS[mb[1]]) { e.dataset.c2kBg = bg; e.style.backgroundImage = 'url("' + glyphUrl(mb[1], c) + '")'; }
      if (e.style && e.style.length && !e.dataset.c2kStyle && !(e.closest && e.closest(KEEP_OWN))) {
        var s = e.style, changed = false, was = e.getAttribute('style');
        for (var i = 0; i < s.length; i++) {
          var p = s[i];
          if (!/^(background-color|color|border-.*-color|outline-color)$/.test(p)) continue;
          var v = s.getPropertyValue(p), kind = RGB[v], to = kind ? mapColour(kind, p, v, '', false) : null;
          if (to) { s.setProperty(p, to, s.getPropertyPriority(p)); changed = true; }
        }
        if (changed) e.dataset.c2kStyle = was;
      }
    } else {
      if (e.dataset.c2kSrc) { e.setAttribute('src', e.dataset.c2kSrc); delete e.dataset.c2kSrc; }
      if (e.dataset.c2kBg) { e.style.backgroundImage = e.dataset.c2kBg; delete e.dataset.c2kBg; }
      if (e.dataset.c2kStyle) { var keep = e.dataset.c2kStyle; delete e.dataset.c2kStyle; e.setAttribute('style', keep); }
    }
  }
  var picWatch = null, picColours = null;
  function remapAll(c) {
    picColours = c;
    var root = screenEl();
    remapOne(root, c);
    Array.prototype.forEach.call(root.querySelectorAll(c ? 'img, [style]' : '[data-c2k-src], [data-c2k-bg], [data-c2k-style]'), function (e) { remapOne(e, c); });
    if (c && !picWatch && window.MutationObserver) {
      picWatch = new MutationObserver(function (list) {
        if (!picColours) return;
        list.forEach(function (m) {
          if (m.type === 'attributes') {
            var e = m.target, v = e.getAttribute(m.attributeName) || '';
            if (/^data:/.test(v) || (m.attributeName === 'style' && e.dataset.c2kStyle)) {
              if (m.attributeName === 'style' && e.dataset.c2kBg && GLYPH_RE.test(e.style.backgroundImage)) { delete e.dataset.c2kBg; remapOne(e, picColours); }
              return;
            }
            if (m.attributeName === 'src') delete e.dataset.c2kSrc;
            remapOne(e, picColours);
          } else Array.prototype.forEach.call(m.addedNodes, function (n) {
            if (n.nodeType !== 1) return;
            remapOne(n, picColours);
            Array.prototype.forEach.call(n.querySelectorAll('img, [style]'), function (x) { remapOne(x, picColours); });
          });
        });
      });
      picWatch.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'style'] });
    }
    if (!c && picWatch) { picWatch.disconnect(); picWatch = null; }
  }

  var schemeEl = null, styleWatch = null;
  /* the look on the screen: Display Properties' own, or High Contrast's while
     Accessibility Options has it on */
  function currentLook() {
    var a = S('access');
    return a && a.hc ? { scheme: METRICS[a.hcScheme] ? a.hcScheme : 'High Contrast Black (large)', custom: {}, metrics: {} } : S('display');
  }
  function applyScheme() {
    var d = currentLook();
    if (isDefaultLook(d)) {
      if (picColours) remapAll(null);
      setTimeout(deskLayout, 0);
      if (schemeEl) { schemeEl.remove(); schemeEl = null; }
      if (styleWatch) { styleWatch.disconnect(); styleWatch = null; }
      return;
    }
    if (!schemeEl) { schemeEl = document.createElement('style'); schemeEl.id = 'c2k-scheme'; }
    schemeEl.textContent = schemeCss(effective(d)) + '\n' + metricsCss(metrics(d), effective(d), !!S('display').large);
    document.head.appendChild(schemeEl);
    deskLayout();
    if (picColours) remapAll(null);
    remapAll(effective(d));
    /* a program that opens for the first time brings its style sheet with it */
    if (!styleWatch && window.MutationObserver) {
      styleWatch = new MutationObserver(function (list) {
        var added = list.some(function (m) {
          return Array.prototype.some.call(m.addedNodes, function (n) { return n.tagName === 'STYLE' && n.id !== 'c2k-scheme' && n.id !== 'c2k-fx'; });
        });
        if (added && schemeEl) { schemeEl.textContent = schemeCss(effective(currentLook())) + '\n' + metricsCss(metrics(currentLook()), effective(currentLook()), !!S('display').large); document.head.appendChild(schemeEl); }
      });
      styleWatch.observe(document.head, { childList: true });
    }
  }

  /* The Appearance tab's preview shows the scheme being chosen before it is applied: its
     own copies of the colour variables, set on the preview alone. */
  function preview(box, d) {
    var props = ['--pv-desk', '--pv-tt', '--pv-i1', '--pv-i2', '--pv-it', '--pv-a1', '--pv-a2', '--face', '--hilite', '--shadow',
                 '--dark', '--light', '--sel', '--seltext', '--window', '--wtext', '--btext', '--mtext', '--menu', '--sunken-edge'];
    props.forEach(function (p) { box.style.removeProperty(p); });
    box.querySelectorAll('.cp-amenu, .cp-amsg, .cp-aw, .titlebar, .ttext').forEach(function (e) { e.removeAttribute('style'); });
    if (isDefaultLook(d)) return;
    var c = effective(d);
    var set = { '--pv-desk': c.desktop, '--pv-tt': c.ttext, '--pv-i1': c.tinact, '--pv-i2': c.tinact2, '--pv-it': c.ttextin,
                '--pv-a1': c.title1, '--pv-a2': c.title2, '--face': c.face, '--hilite': c.hilite, '--shadow': c.shadow,
                '--dark': c.dark, '--light': c.light, '--sel': c.sel, '--seltext': c.seltext, '--window': c.window,
                '--wtext': c.wtext, '--btext': c.btext, '--mtext': c.mtext, '--menu': c.menu };
    Object.keys(set).forEach(function (p) { box.style.setProperty(p, set[p]); });
    box.style.setProperty('--sunken-edge', sprite('sunken-edge', c) + ' 2');
    box.querySelectorAll('.cp-aw').forEach(function (e) { e.style.color = c.btext; });
    var m = box.querySelector('.cp-amenu'); if (m) { m.style.background = c.menu; m.style.color = c.mtext; }
    var t = box.querySelector('.cp-amsg'); if (t) t.style.color = c.wtext;
    var mm = metrics(d);
    box.querySelectorAll('.titlebar').forEach(function (tb) {
      tb.style.height = mm.capH + 'px';
      var tt = tb.querySelector('.ttext'); tt.style.cssText = fontCss(mm.cap) + ';line-height:' + lineOf(mm.cap) + 'px';
    });
    if (m) m.style.cssText += ';' + fontCss(mm.menu) + ';height:' + Math.max(mm.menuH, lineOf(mm.menu) + 4) + 'px';
    if (t) t.style.cssText += ';' + fontCss(mm.msg);
  }

  /* The Colour button's drop-down: the sixteen colours of the standard palette, and
     Other... for the rest */
  var PALETTE = ['#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080',
                 '#FFFFFF', '#C0C0C0', '#FF0000', '#FFFF00', '#00FF00', '#00FFFF', '#0000FF', '#FF00FF'];
  function colourButton(get, set) {
    var b = ui.button('', null);
    b.classList.add('cp-colbtn');
    var sw = el('i', 'cp-swatch');
    b.firstChild.textContent = '';
    b.firstChild.appendChild(sw);
    function show() { var v = get(); sw.style.background = v || 'transparent'; b.disabled = !v; }
    b.onclick = function () {
      var host = b.closest('.window');
      if (!host) return;
      var old = host.querySelector('.cp-palette');
      if (old) { old.remove(); return; }
      var p = el('div', 'cp-palette', host);
      var hr = host.getBoundingClientRect(), br = b.getBoundingClientRect(), k = WM.screenScale();
      p.style.left = Math.round((br.left - hr.left) / k) + 'px';
      p.style.top = Math.round((br.bottom - hr.top) / k) + 'px';
      var grid = el('div', 'cp-palgrid', p);
      PALETTE.forEach(function (c) {
        var cell = el('div', 'cp-palcell', grid);
        el('i', null, cell).style.background = c;
        cell.onmousedown = function (e) { e.preventDefault(); p.remove(); set(c); show(); };
      });
      p.appendChild(ui.button('Other...', function () { p.remove(); otherColour(function (c) { set(c); show(); }, get()); }));
      function away(e) {
        if (!p.isConnected) { document.removeEventListener('mousedown', away, true); return; }
        if (!p.contains(e.target) && e.target !== b && !b.contains(e.target)) { p.remove(); document.removeEventListener('mousedown', away, true); }
      }
      document.addEventListener('mousedown', away, true);
    };
    b.refresh = show;
    show();
    return b;
  }
  /* Other...: the system's Colour dialog, the one Paint's Edit Colours is */
  function otherColour(done, from) {
    ACCESSORIES.colourDialog({ id: 'cpcolour', title: 'Colour', icon: ICON + 'display16.png', colour: from || '#000000', onOK: done });
  }

  /* ---------- effects ---------- */

  /* Each effect is a class on the screen, set only when the effect differs from the
     default; css/win2k.css holds what the classes do. */
  function applyEffects(d) {
    d = d || S('display');
    var s = screenEl();
    s.classList.toggle('fx-notrans', !d.trans);
    s.classList.toggle('fx-scroll', !!d.trans && d.transKind === 'scroll');
    s.classList.toggle('fx-cues', !d.hideKeys);
    s.classList.toggle('fx-smooth', !!d.smooth);
    s.classList.toggle('fx-large', !!d.large);
    deskLayout();
  }
  /* the desktop's icon size and spacing: Use large icons' 48 pixels or the Icon size, and
     the Icon Spacing, of the look on the screen */
  var deskNow = '32 43 43';
  function deskLayout() {
    if (!SHELL.deskCells) return;
    var m = metrics(currentLook()), size = S('display').large ? 48 : m.iconSize;
    /* a larger icon font makes room for its two lines of label */
    var v = m.iconV + Math.max(0, 2 * (lineOf(m.icon) - 2 - 12)), key = size + ' ' + m.iconH + ' ' + v;
    if (key === deskNow) return;
    deskNow = key;
    SHELL.deskCells(size, m.iconH, v);
  }
  /* Show window contents while dragging, cleared: the window stays where it is and a
     frame the width of its border follows the pointer, drawn by inverting what is under
     it in a 50% pattern the way Windows drew it, until the button is let go */
  function outline() { return !S('display').drag; }
  var frameEl = null;
  function frame(x, y, w, h) {
    if (!frameEl) {
      frameEl = el('div', 'fx-frame', screenEl());
      ['t', 'b', 'l', 'r'].forEach(function (k) { el('i', 'fx-frame-' + k, frameEl); });
    }
    frameEl.style.left = x + 'px'; frameEl.style.top = y + 'px';
    frameEl.style.width = w + 'px'; frameEl.style.height = h + 'px';
  }
  function frameOff() { if (frameEl) { frameEl.remove(); frameEl = null; } }

  /* Change Icon... for My Computer, My Documents and the Recycle Bin on the desktop. The
     icons offered are the machine's own large icons. */
  var DESK_ICONS = [['mc', 'my-computer.png', 'My Computer'], ['docs', 'folder32.png', 'My Documents'],
                    ['binfull', 'recycle-full.png', 'Recycle Bin (full)'], ['binempty', 'recycle-empty.png', 'Recycle Bin (empty)']];
  var ICONS32 = ('my-computer folder32 recycle-full recycle-empty folder-open32 drive-hdd32 drive-cd32 drive-floppy32 file32 ' +
    'file-exe32 file-text32 file-doc32 file-image32 file-sound32 file-font32 file-sys32 file-chm32 file-explorer access32 ' +
    'addprinter32 addtask32 admintools32 appwiz32 calc32 cdinstall32 cmd32 compmgmt32 components32 comsvc32 connworld32 ' +
    'control32 display32 eventlog32 folderopt32 fonts32 hardware32 imgview32 inetconn32 inetopt32 joystick32 kbdelay32 ' +
    'kbrate32 keyboard32 lan32 mmsys32 mouse32 mousesnap32 mousespeed32 msg-error32 msg-info32 msg-question32 ' +
    'msg-warning32 multimedia32 netconn32 netwiz32 odbc32 paint32 perf32 power32 printer32 printers32 regional32 ' +
    'register32 scanner32 schedtasks32 search32 secpol32 services32 system32 taper32 tarte32 task32 taskmgr32 ' +
    'telephony32 timedate32 tour32 users32').split(' ');
  function deskKey(node) {
    if (!node) return null;
    if (node.app === 'my-computer') return 'mc';
    if (node.app === 'recycle-bin') return FS.recycleCount() ? 'binfull' : 'binempty';
    if (node.name === 'My Documents' && (node.type === 'folder' || node.virtual || node.app)) return 'docs';
    return null;
  }
  /* the icon the desktop draws for one of them, or null for its own */
  function deskIcon(node) {
    var k = deskKey(node), own = S('display').icons || {};
    return k && own[k] ? ICON + own[k] + '.png' : null;
  }
  function changeIcon(current, done) {
    var at = Math.max(0, ICONS32.indexOf(current));
    CPANEL.small('cpchgicon', 'Change Icon', ICON + 'display16.png', 340, 250, function (d) {
      d.appendChild(ui.text('File name:'));
      var f = ui.field('%SystemRoot%\\System\\shell32.dll'); f.readOnly = true; f.classList.add('sh-grow');
      var br = ui.button('Browse...', null); br.disabled = true;
      d.appendChild(ui.row(f, br));
      d.appendChild(ui.text('Current icon:'));
      var l = el('div', 'sh-list cp-iconpick', d);
      ICONS32.forEach(function (n, i) {
        var b = el('div', 'cp-ipick' + (i === at ? ' sel' : ''), l);
        var im = CPANEL.img(ICON + n + '.png', 'pxm'); b.appendChild(im);
        b.onmousedown = function () {
          l.querySelectorAll('.cp-ipick').forEach(function (x) { x.classList.remove('sel'); });
          b.classList.add('sel'); at = i;
        };
        b.ondblclick = function () { done(ICONS32[at]); WM.close(WM.find('cpchgicon')); };
      });
      setTimeout(function () { var s = l.querySelector('.sel'); if (s) l.scrollLeft = Math.max(0, s.offsetLeft - 4); }, 0);
    }, function () { done(ICONS32[at]); });
  }
  function iconList(host, v, changed) {
    v.icons = v.icons || {};
    var l = el('div', 'sh-list cp-icons', host);
    var picked = 0;
    function draw() {
      l.innerHTML = '';
      DESK_ICONS.forEach(function (x, i) {
        var b = el('div', 'cp-icon' + (i === picked ? ' sel' : ''), l);
        b.appendChild(CPANEL.img(ICON + (v.icons[x[0]] ? v.icons[x[0]] + '.png' : x[1]), 'pxm'));
        el('span', 'pxc', b).textContent = x[2];
        b.onmousedown = function () { picked = i; draw(); };
      });
    }
    draw();
    var change = ui.button('Change Icon...', function () {
      var k = DESK_ICONS[picked];
      changeIcon(v.icons[k[0]] || k[1].replace(/\.png$/, ''), function (n) {
        if (n === k[1].replace(/\.png$/, '')) delete v.icons[k[0]]; else v.icons[k[0]] = n;
        changed(); draw();
      });
    });
    var def = ui.button('Default Icon', function () { delete v.icons[DESK_ICONS[picked][0]]; changed(); draw(); });
    return [l, change, def];
  }

  /* ---------- screen area and colours ---------- */

  var AREAS = [['640', 640, 480], ['800', 800, 600], ['1024', 1024, 768]];
  function area(id) { for (var i = 0; i < AREAS.length; i++) if (AREAS[i][0] === id) return AREAS[i]; return AREAS[1]; }
  /* the screen's size, set on the screen and given to everything that places things on
     it; the size the machine was made at, 800x600, sets nothing */
  function applyArea(id) {
    var a = area(id), root = document.documentElement.style;
    SCREEN.w = a[1]; SCREEN.h = a[2];
    if (a[0] === '800') { root.removeProperty('--scr-w'); root.removeProperty('--scr-h'); }
    else { root.setProperty('--scr-w', a[1] + 'px'); root.setProperty('--scr-h', a[2] + 'px'); }
    window.dispatchEvent(new Event('resize'));
    if (SHELL.deskFit) SHELL.deskFit();
  }
  /* Colours: 256 Colours rounds each channel to the six levels of the colour cube,
     High Colour to Windows' 5-6-5 bits; True Colour, the default, leaves the screen
     alone. An SVG filter on the screen does the rounding, as a table from each of the
     256 levels a channel has to the level it becomes. */
  var depthSvg = null;
  function table(f) { var t = []; for (var v = 0; v < 256; v++) t.push((f(v) / 255).toFixed(4)); return t.join(' '); }
  /* At 256 colours Windows 2000 drew what it drew itself (fills, lines, text, icons) in
     the nearest colour it had, turned gradient captions off, drawing a caption in its
     first colour, and dithered the desktop's wallpaper, a picture with more colours than
     the palette. The machine rounds the whole screen to the colour cube of Windows'
     halftone palette, puts the captions in one colour, and draws the wallpaper on a layer
     of its own, dithered with an 8 by 8 ordered (Bayer) pattern before the rounding. */
  var BAYER = (function () {
    var m = [[0]];
    for (var n = 1; n < 8; n *= 2) {
      var r = [];
      for (var y = 0; y < n * 2; y++) { r.push([]); for (var x = 0; x < n * 2; x++) r[y].push(4 * m[y % n][x % n] + [0, 2, 3, 1][(y >= n ? 2 : 0) + (x >= n ? 1 : 0)]); }
      m = r;
    }
    return m;
  })();
  function bayerUrl() {
    var rects = [];
    BAYER.forEach(function (row, y) { row.forEach(function (v, x) {
      var g = Math.round((v + 0.5) / 64 * 255);
      rects.push("<rect x='" + x + "' y='" + y + "' width='1' height='1' fill='rgb(" + g + ',' + g + ',' + g + ")'/>");
    }); });
    return 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'>" + rects.join('') + '</svg>');
  }
  var wallEl = null, wallWatch = null;
  function ditherWall(on) {
    var d = document.getElementById('desktop');
    if (!on) {
      d.classList.remove('fx-256');
      if (wallEl) { wallEl.remove(); wallEl = null; }
      if (wallWatch) { wallWatch.disconnect(); wallWatch = null; }
      return;
    }
    if (!wallEl) { wallEl = document.createElement('div'); wallEl.className = 'fx-wall'; d.insertBefore(wallEl, d.firstChild); }
    /* the desktop's own picture, from its style sheet or the one Display Properties set,
       read with the desktop's picture turned back on for a moment */
    function copy() {
      d.classList.remove('fx-256');
      var cs = getComputedStyle(d);
      ['backgroundImage', 'backgroundRepeat', 'backgroundPosition', 'backgroundSize'].forEach(function (k) { wallEl.style[k] = cs[k]; });
      d.classList.add('fx-256');
    }
    copy();
    if (!wallWatch && window.MutationObserver) {
      wallWatch = new MutationObserver(copy);
      wallWatch.observe(d, { attributes: true, attributeFilter: ['style'] });
    }
  }
  function applyDepth(bits) {
    var s = screenEl();
    s.classList.toggle('fx-256', bits === '8');
    ditherWall(bits === '8');
    if (bits !== '8' && bits !== '16') { s.style.filter = ''; return; }
    if (!depthSvg) {
      depthSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      depthSvg.setAttribute('width', '0'); depthSvg.setAttribute('height', '0');
      depthSvg.style.position = 'absolute';
      document.body.appendChild(depthSvg);
    }
    var five = table(function (v) { var q = v >> 3; return (q << 3) | (q >> 2); });
    var six = table(function (v) { var q = v >> 2; return (q << 2) | (q >> 4); });
    var cube = table(function (v) { return Math.round(v / 51) * 51; });
    var r = bits === '8' ? cube : five, g = bits === '8' ? cube : six, b = r;
    depthSvg.innerHTML = '<filter id="c2k-depth" color-interpolation-filters="sRGB"><feComponentTransfer>' +
      '<feFuncR type="discrete" tableValues="' + r + '"/><feFuncG type="discrete" tableValues="' + g + '"/>' +
      '<feFuncB type="discrete" tableValues="' + b + '"/></feComponentTransfer></filter>' +
      /* the wallpaper's dither: the 8x8 pattern, tiled, moves each channel up or down by
         as much as half a step of the cube before the rounding */
      '<filter id="c2k-dither" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">' +
      '<feImage href="' + bayerUrl() + '" x="0" y="0" width="8" height="8" result="b"/><feTile in="b" result="t"/>' +
      '<feComposite in="SourceGraphic" in2="t" operator="arithmetic" k1="0" k2="1" k3="0.2" k4="-0.1"/>' +
      '<feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0 1"/>' +
      '<feComponentTransfer><feFuncR type="discrete" tableValues="' + cube + '"/><feFuncG type="discrete" tableValues="' + cube + '"/>' +
      '<feFuncB type="discrete" tableValues="' + cube + '"/></feComponentTransfer></filter>';
    s.style.filter = 'url(#c2k-depth)';
  }

  /* After a new screen area, Windows asks whether to keep it and puts the old one back
     by itself after 15 seconds, in case the monitor cannot show the new one. */
  function confirmArea(from, to, done) {
    applyArea(to);
    var left = 15, timer = null;
    var win = ui.box('cpmonitor', 'Monitor Settings', ICON + 'display16.png', 300, 124, function (d, w) {
      d.appendChild(ui.text('Your desktop has been reconfigured. Do you want to keep these settings?'));
      var count = ui.text('');
      d.appendChild(count);
      function tick() {
        count.textContent = 'Reverting in ' + left + ' seconds.';
        if (left-- <= 0) answer(false);
      }
      var yes = ui.button('Yes', function () { answer(true); });
      d.appendChild(ui.btnRow(yes, ui.button('No', function () { answer(false); })));
      w.defButton = yes;
      w.onClose = function () { if (timer) answer(false); };
      tick();
      timer = setInterval(tick, 1000);
    });
    function answer(keep) {
      clearInterval(timer); timer = null;
      if (win && win.el && win.el.isConnected) WM.close(win);
      if (!keep) applyArea(from);
      done(keep);
    }
    return win;
  }

  /* Display Properties' Apply: everything at once, then the screen area, which asks */
  function applyDisplay(before) {
    var d = S('display');
    applyScheme();
    applyEffects(d);
    applyDepth(d.bits);
    /* the desktop draws the icons Change Icon... picked */
    if (before && JSON.stringify(before.icons || {}) !== JSON.stringify(d.icons || {}) && SHELL.deskBuild) SHELL.deskBuild();
    if (before && before.area !== d.area) {
      confirmArea(before.area, d.area, function (keep) {
        if (keep) return;
        S('display').area = before.area;
        CPANEL.store('display');
      });
    }
  }

  /* at startup, once the desktop is up: the boot screen keeps the 800x600 it was drawn at */
  function atBoot() {
    var d = S('display');
    applyScheme();
    applyEffects(d);
    applyDepth(d.bits);
    if (d.area && d.area !== '800') applyArea(d.area);
    applyAccess();
    applyPower();
    applyPointer();
    applyCaret();
  }


  /* ---------- the keyboard: keys the machine delivers itself ---------- */

  /* StickyKeys, FilterKeys and a repeat rate of the machine's own hold a key back from the
     browser and deliver it themselves, later or with other modifiers. A key delivered that
     way is an event made in script, which a browser carries to the page's handlers but
     never acts on itself, so what a text box does with a key is done here: the character
     typed, Backspace and Delete, Enter in a text area, the caret keys, and the Ctrl
     letters of the edit commands. */
  var MODS = { Shift: 'shift', Control: 'ctrl', Alt: 'alt' };
  function editable(t) {
    if (!t || t.nodeType !== 1) return null;
    if (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && /^(text|password|search|url|email|tel|number|)$/i.test(t.type))) return t.readOnly || t.disabled ? null : t;
    return t.isContentEditable ? t : null;
  }
  function caretMove(t, key, shift, ctrl) {
    if (t.tagName !== 'INPUT' && t.tagName !== 'TEXTAREA') {
      var sel = window.getSelection();
      var dir = key === 'ArrowLeft' || key === 'ArrowUp' || key === 'Home' ? 'backward' : 'forward';
      var unit = key === 'Home' || key === 'End' ? 'lineboundary' : key === 'ArrowUp' || key === 'ArrowDown' ? 'line' : ctrl ? 'word' : 'character';
      if (sel.modify) sel.modify(shift ? 'extend' : 'move', dir, unit);
      return;
    }
    var v = t.value, a = t.selectionStart, b = t.selectionEnd, back = t.selectionDirection === 'backward';
    var at = back ? a : b, anchor = back ? b : a, to = at;
    var lineStart = v.lastIndexOf('\n', at - 1) + 1, lineEnd = v.indexOf('\n', at); if (lineEnd < 0) lineEnd = v.length;
    if (key === 'ArrowLeft') to = !shift && a !== b ? a : Math.max(0, at - 1);
    else if (key === 'ArrowRight') to = !shift && a !== b ? b : Math.min(v.length, at + 1);
    else if (key === 'Home') to = ctrl ? 0 : lineStart;
    else if (key === 'End') to = ctrl ? v.length : lineEnd;
    else if (key === 'ArrowUp' || key === 'ArrowDown') {
      if (t.tagName !== 'TEXTAREA') return;
      var col = at - lineStart;
      if (key === 'ArrowUp') {
        if (lineStart === 0) to = 0;
        else { var ps = v.lastIndexOf('\n', lineStart - 2) + 1; to = Math.min(ps + col, lineStart - 1); }
      } else {
        if (lineEnd === v.length) to = v.length;
        else { var ne = v.indexOf('\n', lineEnd + 1); if (ne < 0) ne = v.length; to = Math.min(lineEnd + 1 + col, ne); }
      }
    }
    if (shift) t.setSelectionRange(Math.min(anchor, to), Math.max(anchor, to), to < anchor ? 'backward' : 'forward');
    else t.setSelectionRange(to, to);
  }
  function act(t, o) {
    var ed = editable(t);
    if (!ed) return;
    var k = o.key;
    if (o.ctrl && !o.alt) {
      var cmd = { a: 'selectAll', c: 'copy', x: 'cut', z: 'undo', y: 'redo', v: 'paste' }[k.toLowerCase()];
      if (cmd) document.execCommand(cmd);
      else if (/^(Arrow|Home|End)/.test(k)) caretMove(ed, k, o.shift, true);
      return;
    }
    if (o.alt) return;
    if (k.length === 1) {
      var ch = o.latchShift && /^[a-z]$/i.test(k) ? (k === k.toLowerCase() ? k.toUpperCase() : k.toLowerCase()) : k;
      document.execCommand('insertText', false, ch);
    } else if (k === 'Backspace') document.execCommand('delete');
    else if (k === 'Delete') document.execCommand('forwardDelete');
    else if (k === 'Enter' && (ed.tagName === 'TEXTAREA' || ed.isContentEditable)) document.execCommand('insertText', false, '\n');
    else if (k === 'Tab' && ed.isContentEditable) document.execCommand('insertText', false, '\t');
    else if (/^(Arrow|Home|End)/.test(k)) caretMove(ed, k, o.shift, false);
  }
  /* hands a key to the page as if it had just been pressed, and does what a text box does
     with it unless a handler has taken it */
  function deliver(t, o, type) {
    if (!t || !t.isConnected) t = document.activeElement || document.body;
    var ev = new KeyboardEvent(type || 'keydown', { key: o.key, code: o.code, location: o.location, repeat: !!o.repeat,
      bubbles: true, cancelable: true, shiftKey: !!o.shift, ctrlKey: !!o.ctrl, altKey: !!o.alt, metaKey: !!o.meta });
    ev.c2kSynth = true;
    if (t.dispatchEvent(ev) && type !== 'keyup') act(t, o);
  }
  function keyOf(e) {
    return { key: e.key, code: e.code, location: e.location, shift: e.shiftKey, ctrl: e.ctrlKey, alt: e.altKey, meta: e.metaKey };
  }
  function swallow(e) { e.preventDefault(); e.stopImmediatePropagation(); }
  /* a key the machine may act on: a real one, and not one an input method is composing
     with, which is left to the input method */
  function realKey(e) { return (e.isTrusted || e.c2kReal) && !e.c2kSynth && !e.isComposing && e.keyCode !== 229; }

  /* ---------- Accessibility Options ---------- */

  function A() { return S('access'); }
  /* a feature turned on or off makes Windows' rising or falling sweep, if it is to */
  function sweep(on) {
    if (!A().beep) return;
    var f = [400, 550, 700, 850, 1000, 1150];
    SND.tone(on ? f : f.slice().reverse(), 35);
  }
  function setFeature(key, on) {
    var a = A();
    if (!!a[key] === !!on) return;
    a[key] = !!on;
    CPANEL.store('access');
    applyAccess();
  }
  var NAMES = { sticky: 'StickyKeys', filter: 'FilterKeys', toggle: 'ToggleKeys', hc: 'High Contrast', mkeys: 'MouseKeys' };
  var HOW = {
    sticky: 'The keyboard shortcut to turn on StickyKeys is to press the SHIFT key 5 times.',
    filter: 'The keyboard shortcut to turn on FilterKeys is to hold down the right SHIFT key for 8 seconds.',
    toggle: 'The keyboard shortcut to turn on ToggleKeys is to hold down the NUM LOCK key for 5 seconds.',
    hc: 'The keyboard shortcut to turn on High Contrast is to press left ALT, left SHIFT, and PRINT SCREEN at the same time.',
    mkeys: 'The keyboard shortcut to turn on MouseKeys is to press left ALT, left SHIFT, and NUM LOCK at the same time.'
  };
  var WHAT = {
    sticky: 'You are about to turn on StickyKeys. StickyKeys lets you press the SHIFT, CTRL, or ALT key by pressing one key at a time.',
    filter: 'You are about to turn on FilterKeys. FilterKeys makes your keyboard ignore brief or repeated keystrokes and slows down the repeat rate.',
    toggle: 'You are about to turn on ToggleKeys. ToggleKeys plays a tone when you press CAPS LOCK, NUM LOCK, or SCROLL LOCK.',
    hc: 'You are about to turn on High Contrast. High Contrast changes the colours and fonts on your screen to make them easier to read.',
    mkeys: 'You are about to turn on MouseKeys. MouseKeys lets you move the pointer with the numeric keypad.'
  };
  var KEEP = {
    sticky: 'To keep StickyKeys on, click OK. To cancel StickyKeys, click Cancel. To change the settings for StickyKeys, click Settings.',
    filter: 'To keep FilterKeys on, click OK. To cancel FilterKeys, click Cancel. To change the settings for FilterKeys, click Settings.',
    toggle: 'To keep ToggleKeys on, click OK. To cancel ToggleKeys, click Cancel. To change the settings for ToggleKeys, click Settings.',
    hc: 'To keep High Contrast on, click OK. To cancel High Contrast, click Cancel. To change the settings for High Contrast, click Settings.',
    mkeys: 'To keep MouseKeys on, click OK. To cancel MouseKeys, click Cancel. To change the settings for MouseKeys, click Settings.'
  };
  /* A feature's shortcut: off it goes at once, with the falling sweep; on, it asks first
     when the warning message is wanted, as Windows did */
  var SHORT = { sticky: 'skShort', filter: 'fkShort', toggle: 'tkShort', hc: 'hcShort', mkeys: 'mkShort' };
  function shortcut(key) {
    if (A()[SHORT[key]] === false) return;
    if (A()[key]) { setFeature(key, false); sweep(false); return; }
    if (!A().warn) { setFeature(key, true); sweep(true); return; }
    var id = 'acc-warn-' + key;
    if (WM.find(id)) return;
    sweep(true);
    ui.box(id, NAMES[key], ICON + 'access16.png', 380, 196, function (d, w) {
      var r = el('div', 'cp-lead', d);
      r.appendChild(CPANEL.img(ICON + 'access32.png'));
      var col = el('div', 'cp-col', r);
      col.appendChild(ui.text(WHAT[key]));
      col.appendChild(ui.text(HOW[key]));
      col.appendChild(ui.text(KEEP[key]));
      var ok = ui.button('OK', function () { setFeature(key, true); WM.close(w); });
      w.defButton = ok;
      d.appendChild(ui.btnRow(ok, ui.button('Cancel', function () { WM.close(w); }),
                              ui.button('Settings', function () { WM.close(w); setFeature(key, true); accSettings(key); })));
    });
  }


  /* ---------- Accessibility Options' Settings dialogs ---------- */

  /* Each feature's Settings, laid out and worded as Windows 2000's were. A dialog works on
     a copy of the settings; OK puts them in the Accessibility Options sheet when it is
     open, to be kept with its OK or Apply, or keeps them at once when it is not, as the
     warning box's Settings does. */
  function accDialog(id, title, w, h, keys, build, after) {
    var sheet = WM.find('cpl-access'), from = sheet && sheet.cp ? sheet.cp.v : A(), o = {};
    keys.forEach(function (k) { o[k] = from[k]; });
    return CPANEL.small(id, title, ICON + 'access16.png', w, h, function (d, win) {
      build(d, CPANEL.controls(o, function () { }), o, win);
    }, function () {
      var s = WM.find('cpl-access');
      if (s && s.cp) { keys.forEach(function (k) { s.cp.v[k] = o[k]; }); s.cp.changed(); }
      else { keys.forEach(function (k) { A()[k] = o[k]; }); CPANEL.store('access'); applyAccess(); }
      if (after) after(o);
    });
  }
  function shortcutGroup(d, c, words, key) {
    var g = CPANEL.group('Keyboard shortcut', d);
    g.appendChild(ui.text(words));
    g.appendChild(c.check('Use shortcut', key));
    return g;
  }
  var SECS = function (list) { return list.map(function (x) { return [x, x + ' seconds']; }); };
  function stickySettings() {
    accDialog('acc-set-sticky', 'Settings for StickyKeys', 340, 300, ['skShort', 'skLock', 'skTwo', 'skSound', 'skStatus'], function (d, c) {
      shortcutGroup(d, c, 'The shortcut for StickyKeys is: Press the SHIFT key five times.', 'skShort');
      var g = CPANEL.group('Options', d);
      g.appendChild(c.check('Press modifier key twice to lock', 'skLock'));
      g.appendChild(c.check('Turn StickyKeys off if two keys are pressed at once', 'skTwo'));
      var n = CPANEL.group('Notification', d);
      n.appendChild(c.check('Make sounds when modifier key is pressed', 'skSound'));
      n.appendChild(c.check('Show StickyKeys status on screen', 'skStatus'));
    });
  }
  function filterSettings() {
    accDialog('acc-set-filter', 'Settings for FilterKeys', 380, 360,
              ['fkShort', 'fkMode', 'fkBounce', 'fkRepeat', 'fkDelay', 'fkRate', 'fkWait', 'fkBeep', 'fkStatus'], function (d, c, o) {
      shortcutGroup(d, c, 'The shortcut for FilterKeys is: Hold down right SHIFT for eight seconds.', 'fkShort');
      var g = CPANEL.group('Filter options', d);
      var rs = c.radios('fkMode', [['bounce', 'Ignore repeated keystrokes'], ['slow', 'Ignore quick keystrokes and slow down the repeat rate']]);
      g.appendChild(ui.row(rs[0], CPANEL.spacer(), ui.button('Settings', function () { bounceSettings(o); })));
      g.appendChild(ui.row(rs[1], CPANEL.spacer(), ui.button('Settings', function () { slowSettings(o); })));
      g.appendChild(ui.text('Click and type here to test FilterKeys settings:'));
      var t = ui.field(''); t.c2kFilter = o; g.appendChild(t);
      var n = CPANEL.group('Notification', d);
      n.appendChild(c.check('Beep when keys pressed or accepted', 'fkBeep'));
      n.appendChild(c.check('Show FilterKey status on screen', 'fkStatus'));
    });
  }
  /* the two Advanced Settings for FilterKeys, on the FilterKeys dialog's own copy */
  function bounceSettings(o) {
    var p = { fkBounce: o.fkBounce };
    CPANEL.small('acc-set-bounce', 'Advanced Settings for FilterKeys', ICON + 'access16.png', 340, 170, function (d) {
      var c = CPANEL.controls(p, function () { });
      var g = CPANEL.group('BounceKeys', d);
      g.appendChild(ui.row(ui.text('Ignore keystrokes repeated faster than:'), c.combo('fkBounce', SECS(['0.50', '0.70', '1.00', '1.50', '2.00']), 110)));
      d.appendChild(ui.text('Test area:'));
      var t = ui.field(''); t.c2kFilter = { fkMode: 'bounce', fkBounce: p.fkBounce, fkBeep: o.fkBeep }; d.appendChild(t);
    }, function () { o.fkBounce = p.fkBounce; });
  }
  function slowSettings(o) {
    var p = { fkRepeat: o.fkRepeat, fkDelay: o.fkDelay, fkRate: o.fkRate, fkWait: o.fkWait };
    CPANEL.small('acc-set-slow', 'Advanced Settings for FilterKeys', ICON + 'access16.png', 360, 300, function (d) {
      var c = CPANEL.controls(p, function () { });
      var g = CPANEL.group('RepeatKeys', d);
      var rs = c.radios('fkRepeat', [['none', 'No keyboard repeat'], ['slow', 'Slow down keyboard repeat rates']]);
      g.appendChild(rs[0]); g.appendChild(rs[1]);
      g.appendChild(ui.row(ui.text('Repeat delay:'), CPANEL.spacer(), c.combo('fkDelay', SECS(['0.30', '0.50', '0.70', '1.00', '1.50', '2.00']), 110)));
      g.appendChild(ui.row(ui.text('Repeat rate:'), CPANEL.spacer(), c.combo('fkRate', SECS(['0.30', '0.50', '0.70', '1.00', '1.50', '2.00']), 110)));
      var s = CPANEL.group('SlowKeys', d);
      s.appendChild(ui.row(ui.text('Keys must be held down for:'), CPANEL.spacer(), c.combo('fkWait', SECS(['0.00', '0.30', '0.50', '0.70', '1.00', '1.40', '2.00']), 110)));
      d.appendChild(ui.text('Test area:'));
      var t = ui.field(''); t.c2kFilter = p; p.fkMode = 'slow'; p.fkBeep = o.fkBeep; d.appendChild(t);
    }, function () { o.fkRepeat = p.fkRepeat; o.fkDelay = p.fkDelay; o.fkRate = p.fkRate; o.fkWait = p.fkWait; });
  }
  function toggleSettings() {
    accDialog('acc-set-toggle', 'Settings for ToggleKeys', 340, 140, ['tkShort'], function (d, c) {
      shortcutGroup(d, c, 'The shortcut for ToggleKeys is: Hold down NUM LOCK for five seconds.', 'tkShort');
    });
  }
  function contrastSettings() {
    accDialog('acc-set-hc', 'Settings for High Contrast', 340, 236, ['hcShort', 'hcScheme'], function (d, c) {
      shortcutGroup(d, c, 'The shortcut for High Contrast is: Press left ALT+left SHIFT+PRINT SCREEN.', 'hcShort');
      var g = CPANEL.group('High Contrast appearance scheme', d);
      g.appendChild(ui.text('Your current appearance scheme is:'));
      g.appendChild(c.combo('hcScheme', schemeNames(), 260));
    });
  }
  function mouseKeysSettings() {
    accDialog('acc-set-mkeys', 'Settings for MouseKeys', 360, 330, ['mkShort', 'mkSpeed', 'mkAccel', 'mkCtrl', 'mkNum', 'mkStatus'], function (d, c) {
      shortcutGroup(d, c, 'The shortcut for MouseKeys is: Press left ALT+left SHIFT+NUM LOCK.', 'mkShort');
      var g = CPANEL.group('Pointer speed', d);
      g.appendChild(ui.row(ui.text('Top speed:'), CPANEL.spacer(), ui.text('Low'), c.slider('mkSpeed', 160, 0, 10), ui.text('High')));
      g.appendChild(ui.row(ui.text('Acceleration:'), CPANEL.spacer(), ui.text('Slow'), c.slider('mkAccel', 160, 0, 10), ui.text('Fast')));
      g.appendChild(c.check('Hold down Ctrl to speed up and Shift to slow down', 'mkCtrl'));
      var rs = c.radios('mkNum', [['on', 'On'], ['off', 'Off']]);
      d.appendChild(ui.row(ui.text('Use MouseKeys when NUM LOCK is:'), rs[0], rs[1]));
      d.appendChild(c.check('Show MouseKey status on screen', 'mkStatus'));
    });
  }
  function serialSettings() {
    accDialog('acc-set-serial', 'Settings for SerialKeys', 300, 150, ['serPort', 'serBaud'], function (d, c) {
      d.appendChild(ui.row(ui.text('Serial port:'), CPANEL.spacer(), c.combo('serPort', ['COM1', 'COM2'], 110)));
      d.appendChild(ui.row(ui.text('Baud rate:'), CPANEL.spacer(), c.combo('serBaud', ['300', '600', '1200', '2400', '4800', '9600', '19200'], 110)));
    });
  }
  var SETTINGS_OF = { sticky: stickySettings, filter: filterSettings, toggle: toggleSettings, hc: contrastSettings,
                      mkeys: mouseKeysSettings, sentry: function () { sentrySettings(); }, serial: serialSettings };
  function accSettings(key) { if (SETTINGS_OF[key]) SETTINGS_OF[key](); }

  /* The status on screen: an icon in the tray for each feature that shows one. StickyKeys'
     has a box for Shift above boxes for Ctrl and Alt, filled while that key is latched and
     dark while it is locked; FilterKeys' a stopwatch; MouseKeys' a mouse. */
  function trayAccess() {
    var a = A(), host = document.getElementById('tray');
    var want = { sticky: a.sticky && a.skStatus, filter: a.filter && a.fkStatus, mkeys: a.mkeys && a.mkStatus };
    ['sticky', 'filter', 'mkeys'].forEach(function (k) {
      var b = document.getElementById('trayacc-' + k);
      if (!want[k]) { if (b) b.remove(); return; }
      if (!b) {
        b = document.createElement('button');
        b.id = 'trayacc-' + k; b.className = 'trayacc trayacc-' + k;
        b.setAttribute('data-tip', NAMES[k]);
        if (k === 'sticky') ['s', 'c', 'a'].forEach(function (x) { el('i', 'sk-' + x, b); });
        b.ondblclick = function () { APPS.run('cpl-access'); };
        host.insertBefore(b, document.getElementById('traykn'));
      }
      if (k === 'sticky') {
        [['s', 'shift'], ['c', 'ctrl'], ['a', 'alt']].forEach(function (x) {
          var i = b.querySelector('.sk-' + x[0]);
          i.className = 'sk-' + x[0] + (latch[x[1]] === 2 ? ' locked' : latch[x[1]] ? ' on' : '');
        });
      }
    });
  }

  /* StickyKeys: Shift, Ctrl or Alt pressed and let go on its own stays down for the next
     key; pressed twice it locks until pressed a third time. Two of them held together
     turn StickyKeys off. */
  var latch = { shift: 0, ctrl: 0, alt: 0 }, held = {}, alone = {}, shifts = 0;
  function latched() { return latch.shift || latch.ctrl || latch.alt; }
  function stickyKeyup(m) {
    if (!alone[m]) return;
    latch[m] = (latch[m] + 1) % (A().skLock === false ? 2 : 3);
    if (A().skSound !== false) SND.tone([latch[m] ? (latch[m] === 2 ? 1400 : 1000) : 500], 40);
    trayAccess();
  }
  function releaseLatches() {
    var was = latched();
    Object.keys(latch).forEach(function (m) { if (latch[m] === 1) latch[m] = 0; });
    if (was) trayAccess();
  }

  /* A latched modifier holds for the next mouse click too, as in Windows: every mouse
     event of the click, from the press to the click itself, reads the modifier as held
     (MouseEvent's own shiftKey, ctrlKey and altKey report it, whoever asks), and the latch
     is let go once the button is up. */
  var CLICKS = { mousedown: 1, mouseup: 1, click: 1, dblclick: 1, contextmenu: 1, auxclick: 1 };
  ['shiftKey', 'ctrlKey', 'altKey'].forEach(function (prop) {
    var d = Object.getOwnPropertyDescriptor(MouseEvent.prototype, prop), m = { shiftKey: 'shift', ctrlKey: 'ctrl', altKey: 'alt' }[prop];
    if (!d || !d.get || !d.configurable) return;
    Object.defineProperty(MouseEvent.prototype, prop, { configurable: true, enumerable: d.enumerable, get: function () {
      var v = d.get.call(this);
      if (v || !CLICKS[this.type] || !(this.isTrusted || this.c2kReal)) return v;
      var a = S('access');
      return !!(a && a.sticky && latch[m]);
    } });
  });
  window.addEventListener('mouseup', function (e) {
    if (!(e.isTrusted || e.c2kReal) || !latched()) return;
    setTimeout(releaseLatches, 0);
  }, true);

  /* FilterKeys, with Windows' settings for it: a key must be held for a second before it
     counts, and keys held down do not repeat */
  var slow = {}, slowRep = {}, lastUp = {};
  function secs(v) { return Math.round(parseFloat(v || 0) * 1000); }
  /* the FilterKeys settings a key is filtered by: those of a test box in the Settings
     dialogs, which try them out before they are kept, or Accessibility Options' own while
     FilterKeys is on */
  function filterOf(t) {
    if (t && t.c2kFilter) return t.c2kFilter;
    return A().filter ? A() : null;
  }

  /* the held keys that open a shortcut by being held: right Shift for FilterKeys, Num Lock
     for ToggleKeys */
  var holds = {};
  function holdStart(code, ms, key) {
    if (holds[code]) return;
    holds[code] = setTimeout(function () { holds[code] = null; shortcut(key); }, ms);
  }
  function holdEnd(code) { clearTimeout(holds[code]); holds[code] = null; }

  window.addEventListener('keydown', function (e) {
    if (!realKey(e)) return;
    var a = A(), m = MODS[e.key];
    /* the shortcuts, which work whether or not the features are on */
    if (e.key === 'Shift' && !e.repeat) {
      if (e.code === 'ShiftRight') holdStart('ShiftRight', 8000, 'filter');
    } else if (e.key !== 'Shift') shifts = 0;
    if (e.key === 'NumLock' && !e.repeat) {
      if (e.altKey && e.shiftKey) { shortcut('mkeys'); swallow(e); return; }
      holdStart('NumLock', 5000, 'toggle');
    }
    if (e.key === 'PrintScreen' && e.altKey && e.shiftKey) { shortcut('hc'); swallow(e); return; }
    if (m) {
      if (!e.repeat) { held[m] = true; alone[m] = true; }
      Object.keys(held).forEach(function (k) { if (held[k] && k !== m) { alone[k] = false; alone[m] = false; } });
      /* two modifiers at once turn StickyKeys off */
      if (a.sticky && a.skTwo !== false && !e.repeat && Object.keys(held).filter(function (k) { return held[k]; }).length > 1) {
        setFeature('sticky', false); sweep(false); latch = { shift: 0, ctrl: 0, alt: 0 };
      }
      if (filterOf(e.target) && filterOf(e.target).fkMode !== 'bounce' && e.repeat) swallow(e);
      return;
    }
    Object.keys(held).forEach(function (k) { alone[k] = false; });
    var o = keyOf(e), t = e.target, f = filterOf(t);
    if (f && f.fkMode === 'bounce') {
      /* BounceKeys: a key pressed again sooner after it was let go than the time set */
      if (!e.repeat && lastUp[e.code] && Date.now() - lastUp[e.code] < secs(f.fkBounce)) { swallow(e); return; }
      if (f.fkBeep && !e.repeat) SND.tone([1000], 30);
    } else if (f) {
      /* SlowKeys and RepeatKeys: a key counts once it has been held for the time set, and
         then repeats at the slower rate set, or not at all */
      swallow(e);
      if (e.repeat || slow[e.code]) return;
      o.shift = o.shift || !!(a.sticky && latch.shift); o.ctrl = o.ctrl || !!(a.sticky && latch.ctrl); o.alt = o.alt || !!(a.sticky && latch.alt);
      o.latchShift = a.sticky && latch.shift && !e.shiftKey;
      var wait = secs(f.fkWait);
      if (f.fkBeep && wait) SND.tone([600], 30);
      slow[e.code] = setTimeout(function () {
        slow[e.code] = 'done';
        if (f.fkBeep) SND.tone([1000], 30);
        deliver(t, o);
        if (a.sticky) releaseLatches();
        if (f.fkRepeat === 'slow') {
          var rep = { key: o.key, code: o.code, location: o.location, shift: o.shift, ctrl: o.ctrl, alt: o.alt, repeat: true };
          slowRep[e.code] = setTimeout(function again() {
            deliver(t, rep);
            slowRep[e.code] = setTimeout(again, secs(f.fkRate));
          }, secs(f.fkDelay));
        }
      }, wait);
      return;
    }
    if (a.sticky && latched()) {
      swallow(e);
      o.shift = o.shift || !!latch.shift; o.ctrl = o.ctrl || !!latch.ctrl; o.alt = o.alt || !!latch.alt;
      o.latchShift = latch.shift && !e.shiftKey;
      if (!e.repeat) releaseLatches();
      deliver(t, o);
      return;
    }
    if (keyRepeat(e, o, t)) swallow(e);
  }, true);

  window.addEventListener('keyup', function (e) {
    if (!realKey(e)) return;
    var a = A(), m = MODS[e.key];
    if (e.key === 'Shift') {
      holdEnd('ShiftRight');
      if (alone.shift) { if (++shifts >= 5) { shifts = 0; if (!a.sticky) shortcut('sticky'); } }
      else shifts = 0;
    }
    if (e.key === 'NumLock') holdEnd('NumLock');
    if (e.key === 'PrintScreen' && e.altKey && e.shiftKey) shortcut('hc');
    /* ToggleKeys: a high tone for a lock turned on, a low one for off */
    if (a.toggle && (e.key === 'CapsLock' || e.key === 'NumLock' || e.key === 'ScrollLock')) {
      var on = e.getModifierState ? e.getModifierState(e.key) : true;
      SND.tone([on ? 1200 : 600], 120);
    }
    if (m) {
      held[m] = false;
      if (a.sticky) stickyKeyup(m);
      return;
    }
    keyRepeatUp(e);
    lastUp[e.code] = Date.now();
    if (slowRep[e.code]) { clearTimeout(slowRep[e.code]); delete slowRep[e.code]; }
    if (slow[e.code]) {
      /* a key let go before its time was up was too brief, and is ignored */
      if (slow[e.code] !== 'done') clearTimeout(slow[e.code]);
      delete slow[e.code];
    }
  }, true);
  window.addEventListener('blur', function () { held = {}; alone = {}; });

  /* SoundSentry: every system sound flashes the active caption bar, the active window or
     the whole screen, whichever its settings choose */
  var playSound = SND.play;
  SND.play = function (name) {
    var p = playSound.apply(SND, arguments);
    if (A().sentry) flash();
    return p;
  };
  function flash() {
    var kind = A().sentryKind || 'window', w = WM.focused, target = null;
    if (kind === 'none') return;
    if (kind === 'caption' && w) target = w.el.querySelector('.titlebar');
    else if (kind === 'window' && w) target = w.el;
    else target = screenEl();
    target.classList.add('fx-flash');
    setTimeout(function () { target.classList.remove('fx-flash'); }, 150);
  }
  function sentrySettings() {
    var o = { kind: A().sentryKind || 'window' };
    CPANEL.small('acc-sentry', 'Settings for SoundSentry', ICON + 'access16.png', 300, 150, function (d) {
      d.appendChild(ui.text('Choose the visual warning:'));
      var c = CPANEL.controls(o, function () { });
      d.appendChild(c.combo('kind', [['none', '[None]'], ['caption', 'Flash active caption bar'], ['window', 'Flash active window'],
                                     ['desktop', 'Flash desktop']], 240));
    }, function () {
      var win = WM.find('cpl-access');
      if (win && win.cp) { win.cp.v.sentryKind = o.kind; win.cp.changed(); }
      else { A().sentryKind = o.kind; CPANEL.store('access'); }
    });
  }

  /* Automatic reset: after the idle time with no key pressed or mouse moved, the features
     go off */
  var idleTimer = null;
  function idleReset() {
    clearTimeout(idleTimer);
    var a = A();
    if (!a.reset || !(a.sticky || a.filter || a.toggle || a.hc || a.mkeys || a.sentry)) return;
    idleTimer = setTimeout(function () {
      ['sticky', 'filter', 'toggle', 'hc', 'mkeys', 'sentry'].forEach(function (k) { A()[k] = false; });
      CPANEL.store('access');
      applyAccess();
      sweep(false);
    }, (parseInt(a.idle, 10) || 5) * 60000);
  }
  ['keydown', 'mousedown', 'mousemove', 'wheel'].forEach(function (t) {
    document.addEventListener(t, function () { if (A().reset) idleReset(); }, true);
  });

  /* everything Accessibility Options sets, after OK, Apply or a shortcut */
  function applyAccess() {
    var a = A();
    trayAccess();
    if (!a.sticky) latch = { shift: 0, ctrl: 0, alt: 0 };
    applyScheme();
    idleReset();
    if (window.CPLFX && CPLFX.applyPointer) CPLFX.applyPointer();
    if (window.CPLFX && CPLFX.applyCaret) CPLFX.applyCaret();
  }

  /* ---------- Keyboard: repeat delay and repeat rate ---------- */

  /* A browser repeats a held key at the rate the computer running it is set to. When
     Keyboard Properties sets another, the machine lets the first press through and makes
     the repeats itself: the delay is a quarter of a second for each step of the slider
     from Short (250 ms to 1 s), the rate from about 2.5 to 30 characters a second, as
     Windows' were. Keyboard Properties' test box follows the sliders before they are
     applied. */
  function repeatOf(t) {
    var k = (t && t.c2kRepeat) || S('keyboard');
    if (k.delay === 2 && k.rate === 31 && !(t && t.c2kRepeat)) return null;
    return { delay: (4 - k.delay) * 250, every: Math.round(1000 / (2.5 + k.rate * 27.5 / 31)) };
  }
  var repeating = {};
  function keyRepeat(e, o, t) {
    var r = repeatOf(t);
    if (!r) return false;
    if (e.repeat) return true;
    keyRepeatUp(e);
    var code = e.code, rep = { key: o.key, code: o.code, location: o.location, shift: o.shift, ctrl: o.ctrl, alt: o.alt, meta: o.meta, repeat: true };
    repeating[code] = setTimeout(function again() {
      deliver(t, rep);
      repeating[code] = setTimeout(again, r.every);
    }, r.delay);
    return false;
  }
  function keyRepeatUp(e) { if (repeating[e.code]) { clearTimeout(repeating[e.code]); delete repeating[e.code]; } }
  window.addEventListener('blur', function () { Object.keys(repeating).forEach(function (c) { clearTimeout(repeating[c]); }); repeating = {}; });

  /* ---------- Power Options ---------- */

  /* Turn off monitor: after the minutes set with no key pressed or mouse moved, the
     screen goes black, over the screen saver if one is on, until the next key or
     movement, which does nothing else. The default scheme, Home/Office Desk, turns it off
     after 20 minutes, as Windows 2000's did. */
  var monitorTimer = null, monitorEl = null;
  function P() { return S('power'); }
  function monitorMinutes() { return P().monitor || 0; }
  function monitorOff() {
    if (monitorEl) return;
    monitorEl = el('div', null, screenEl());
    monitorEl.id = 'monitoroff';
    var born = Date.now();
    function on(e) {
      if (Date.now() - born < 300) return;
      e.preventDefault(); e.stopImmediatePropagation();
      ['mousemove', 'mousedown', 'keydown', 'wheel'].forEach(function (t) { window.removeEventListener(t, on, true); });
      if (monitorEl) { monitorEl.remove(); monitorEl = null; }
      monitorIdle();
    }
    ['mousemove', 'mousedown', 'keydown', 'wheel'].forEach(function (t) { window.addEventListener(t, on, true); });
  }
  function monitorIdle() {
    clearTimeout(monitorTimer);
    var m = monitorMinutes();
    if (!m || monitorEl) return;
    monitorTimer = setTimeout(monitorOff, m * 60000);
  }
  ['mousemove', 'mousedown', 'keydown', 'wheel'].forEach(function (t) {
    document.addEventListener(t, function () { if (monitorMinutes()) monitorIdle(); }, true);
  });

  /* Always show icon on the taskbar: the plug in the tray. A click on it lists the power
     schemes to switch to, a double click opens Power Options, and its shortcut menu has
     Adjust Power Properties. */
  function POWER_SCHEMES() { return CPANEL.powerSchemes(); }
  function trayPower() {
    var b = document.getElementById('traypower');
    if (!P().icon) { if (b) b.remove(); return; }
    if (b) return;
    b = document.createElement('button');
    b.id = 'traypower';
    b.setAttribute('data-tip', 'AC power');
    var vol = document.getElementById('trayvol');
    vol.parentNode.insertBefore(b, vol);
    function at(e) { var r = screenEl().getBoundingClientRect(), k = WM.screenScale(); return { x: Math.round((e.clientX - r.left) / k), y: Math.round((e.clientY - r.top) / k) }; }
    var clickTimer = null;
    b.onclick = function (e) {
      var p = at(e);
      clearTimeout(clickTimer);
      clickTimer = setTimeout(function () {
        Menu.show(p.x, p.y - 4 - POWER_SCHEMES().length * 18, POWER_SCHEMES().map(function (s) {
          return { label: s[1], checked: P().scheme === s[0], action: function () {
            P().scheme = s[0]; P().monitor = s[2]; P().disks = s[3]; P().standby = s[4]; CPANEL.store('power'); applyPower();
          } };
        }));
      }, 250);
    };
    b.ondblclick = function () { clearTimeout(clickTimer); Menu.hide(); APPS.run('cpl-power'); };
    b.oncontextmenu = function (e) {
      e.preventDefault(); e.stopPropagation();
      var p = at(e);
      Menu.show(p.x, p.y - 26, [{ label: '&Adjust Power Properties', bold: true, action: function () { APPS.run('cpl-power'); } }]);
    };
  }
  /* Stand By, from the Shut Down dialog or after the scheme's System standby time with no
     key pressed or mouse moved: the screen goes dark and the machine waits, until a key is
     pressed or a mouse button clicked, which does nothing else. With Prompt for password
     when computer goes off standby ticked, it comes back locked, as Windows 2000 did. */
  var standbyEl = null, standbyTimer = null;
  function standby() {
    if (standbyEl) return;
    Menu.hide(); StartMenu.hide(); Tip.hide();
    standbyEl = el('div', null, screenEl());
    standbyEl.id = 'standby';
    var born = Date.now();
    function wake(e) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (Date.now() - born < 500) return;
      ['mousedown', 'keydown', 'mouseup', 'click', 'keyup'].forEach(function (t) { window.removeEventListener(t, wake, true); });
      standbyEl.remove(); standbyEl = null;
      if (P().password) lock(function () { standbyIdle(); });
      else standbyIdle();
    }
    setTimeout(function () {
      ['mousedown', 'keydown', 'mouseup', 'click', 'keyup'].forEach(function (t) { window.addEventListener(t, wake, true); });
    }, 0);
  }
  function standbyIdle() {
    clearTimeout(standbyTimer);
    var m = P().standby;
    if (!m || standbyEl) return;
    standbyTimer = setTimeout(standby, m * 60000);
  }
  ['mousemove', 'mousedown', 'keydown', 'wheel'].forEach(function (t) {
    document.addEventListener(t, function () { if (P().standby) standbyIdle(); }, true);
  });
  function applyPower() {
    monitorIdle();
    standbyIdle();
    trayPower();
  }

  /* ---------- Users and Passwords: logging on ---------- */

  /* With "Users must enter a user name and password" ticked, the machine starts on the
     logon desktop: the desktop colour with the Log On to Citrouille box, the owner's
     name filled in. His account has no password, so an empty one lets him in, and
     anything else gets Windows' Logon Message. With Ctrl-Alt-Delete required too, the
     Welcome box comes first. A browser keeps Ctrl+Alt+Delete for the computer running it,
     so Ctrl+Alt+End and a click on the box's prompt are taken for it as well. Nothing of
     the desktop shows, and nothing starts, until he is logged on. */
  /* ---------- the owner's password, Citrouille Security and Change Password ---------- */

  /* The owner's password is kept with Users and Passwords' settings, as a digest rather
     than as it was typed; none, the default, is the empty string. */
  function digest(p) {
    var h = 0x811c9dc5;
    for (var i = 0; i < p.length; i++) { h ^= p.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return 'f1:' + ('0000000' + h.toString(16)).slice(-8) + ':' + p.length;
  }
  function passwordIs(p) { var u = S('users'), pw = u && u.pw || ''; return pw ? digest(p) === pw : p === ''; }
  function nameIs(n) { return String(n).toLowerCase() === CPANEL.OWNER.toLowerCase(); }
  /* when this session logged on, written as Regional Options writes a date and a time */
  var session = { on: false, at: '' };
  function sessionStarts() {
    session.on = true;
    session.at = REGIONAL.shortDate() + ' ' + RUNDEAN.formatTime(RUNDEAN.now(), true);
  }
  /* a message box over the secure desktop, with its symbol, and what OK does */
  function secureMessage(title, words, symbol, ok) {
    var m = logonBox(title, 380);
    m.box.removeChild(m.box.querySelector('.lg-banner'));
    var r = el('div', 'cp-lead', m.body);
    r.appendChild(CPANEL.img(ICON + symbol + '32.png'));
    r.appendChild(ui.text(words));
    var b = ui.button('OK', function () { m.box.remove(); ok(); });
    m.body.appendChild(ui.btnRow(b));
    centre(m.box);
    setTimeout(function () { b.focus(); }, 0);
    return { go: function () { b.click(); }, cancel: b };
  }
  /* Ctrl+Alt+Delete while logged on, or Ctrl+Alt+End, which the browser lets through: the
     secure desktop with Citrouille Security, as Windows 2000's Windows Security */
  var SEC_KEYS = null;
  function security() {
    if (logonEl || !session.on) return;
    Menu.hide(); StartMenu.hide(); Tip.hide();
    logonEl = el('div', null, screenEl());
    logonEl.id = 'logon';
    var who = CPANEL.computerName() + '\\' + CPANEL.OWNER, current = null;
    function close(then) {
      window.removeEventListener('keydown', SEC_KEYS, true);
      logonEl.remove(); logonEl = null;
      if (then) setTimeout(then, 0);
    }
    function main() {
      logonEl.innerHTML = '';
      var d = logonBox('Citrouille Security', 410);
      var g = CPANEL.group('Logon Information', d.body);
      g.appendChild(ui.text('You are logged on as ' + who + '.'));
      g.appendChild(ui.text('Logon Date: ' + session.at));
      var t = ui.text('Use the Task Manager to close an application that is not responding.'); t.classList.add('pxc');
      d.body.appendChild(t);
      var lockB = ui.button('Lock Computer', function () { close(function () { lock(function () { }); }); });
      var grid = el('div', 'lg-grid', d.body);
      [lockB,
       ui.button('Log Off...', function () { close(function () { SHELL.confirmLogOff(); }); }),
       ui.button('Shut Down...', function () { close(function () { SHELL.shutdownDialog(); }); }),
       ui.button('Change Password...', change),
       ui.button('Task Manager', function () { close(function () { APPS.run('taskmgr'); }); }),
       ui.button('Cancel', function () { close(); })
      ].forEach(function (b) { grid.appendChild(b); });
      centre(d.box);
      current = { go: function () { lockB.click(); }, cancel: grid.lastChild };
      setTimeout(function () { lockB.focus(); }, 0);
    }
    function change() {
      logonEl.innerHTML = '';
      var d = logonBox('Change Password', 430);
      var name = ui.field(CPANEL.OWNER), old = ui.field(''), p1 = ui.field(''), p2 = ui.field('');
      old.type = p1.type = p2.type = 'password';
      var to = ui.combo([{ value: 'here', label: CPANEL.computerName() + ' (this computer)' }], 'here');
      [['User name:', name], ['Log on to:', to], ['Old Password:', old], ['New Password:', p1], ['Confirm New Password:', p2]].forEach(function (x) {
        var row = ui.row(ui.text(x[0]), x[1]); row.firstChild.style.width = '128px'; x[1].style.width = '212px';
        d.body.appendChild(row);
      });
      function back(field) { return function () { current = d; field.value = ''; if (field === old) { p1.value = p2.value = ''; } field.focus(); }; }
      function go() {
        if (!nameIs(name.value) || !passwordIs(old.value)) {
          current = secureMessage('Change Password', 'The user name or old password is incorrect. Letters in passwords must be typed using the correct case.', 'msg-error', back(old));
          return;
        }
        if (p1.value !== p2.value) {
          current = secureMessage('Change Password', 'The passwords you typed do not match. Type the same password in both text boxes.', 'msg-error', back(p1));
          return;
        }
        var u = S('users');
        u.pw = p1.value ? digest(p1.value) : '';
        CPANEL.store('users');
        current = secureMessage('Change Password', 'Your password has been changed.', 'msg-info', main);
      }
      var ok = ui.button('OK', go), cancel = ui.button('Cancel', main);
      var btns = ui.btnRow(ok, cancel); btns.style.justifyContent = 'flex-end';
      d.body.appendChild(btns);
      d.go = go; d.cancel = cancel; current = d;
      centre(d.box);
      setTimeout(function () { old.focus(); }, 0);
    }
    SEC_KEYS = function (e) {
      if (!logonEl) return;
      e.stopPropagation();
      if (e.key === 'Enter' && !(e.target && e.target.tagName === 'BUTTON')) { e.preventDefault(); current.go(); }
      else if (e.key === 'Escape') { e.preventDefault(); current.cancel.click(); }
    };
    window.addEventListener('keydown', SEC_KEYS, true);
    main();
  }
  window.addEventListener('keydown', function (e) {
    if (!(e.ctrlKey && e.altKey && (e.key === 'Delete' || e.key === 'End')) || logonEl || standbyEl) return;
    if (!session.on) return;
    e.preventDefault(); e.stopImmediatePropagation();
    security();
  }, true);

  var logonEl = null;
  var LOCK_KEYS = null;
  /* Computer Locked, and Unlock Computer after Ctrl-Alt-Delete (or Ctrl+Alt+End, or a click
     on the box), as Windows 2000 showed after standby with a password asked for; the
     owner's empty password unlocks it */
  function lock(done) {
    if (logonEl) return;
    logonEl = el('div', null, screenEl());
    logonEl.id = 'logon';
    var who = CPANEL.computerName() + '\\' + CPANEL.OWNER, step = 'locked', current = null;
    function end() { window.removeEventListener('keydown', LOCK_KEYS, true); logonEl.remove(); logonEl = null; done(); }
    function locked() {
      logonEl.innerHTML = '';
      var d = logonBox('Computer Locked', 400);
      var r = el('div', 'cp-lead lg-press', d.body);
      r.appendChild(CPANEL.img(ICON + 'key16.png'));
      var col = el('div', 'cp-col', r);
      col.appendChild(ui.text('This computer is in use and has been locked.'));
      col.appendChild(ui.text('Only ' + who + ' or an administrator can unlock this computer.'));
      d.body.appendChild(ui.text('Press Ctrl-Alt-Delete to unlock this computer.'));
      d.box.onclick = unlock;
      centre(d.box);
      step = 'locked';
    }
    function unlock() {
      logonEl.innerHTML = '';
      var d = logonBox('Unlock Computer', 400);
      var r = el('div', 'cp-lead', d.body);
      r.appendChild(CPANEL.img(ICON + 'key16.png'));
      r.appendChild(ui.text('This computer is in use and has been locked. Only ' + who + ' or an administrator can unlock this computer.'));
      var name = ui.field(CPANEL.OWNER), pass = ui.field('');
      pass.type = 'password';
      [['User name:', name], ['Password:', pass]].forEach(function (x) {
        var row = ui.row(ui.text(x[0]), x[1]); row.firstChild.style.width = '80px'; x[1].classList.add('sh-grow');
        d.body.appendChild(row);
      });
      function go() {
        if (nameIs(name.value) && passwordIs(pass.value)) { end(); return; }
        step = 'message';
        current = secureMessage('Unlock Computer', nameIs(name.value) ?
          'The password is incorrect. Please retype your password. Letters in passwords must be typed using the correct case.' :
          'The computer is locked. Only ' + who + ' or an administrator can unlock this computer.', 'msg-error',
          function () { step = 'unlock'; current = d; pass.value = ''; pass.focus(); });
      }
      var ok = ui.button('OK', go), cancel = ui.button('Cancel', locked);
      d.body.appendChild(ui.btnRow(ok, cancel));
      d.go = go; d.cancel = cancel; current = d;
      centre(d.box);
      step = 'unlock';
      setTimeout(function () { pass.focus(); }, 0);
    }
    LOCK_KEYS = function (e) {
      if (!logonEl) return;
      e.stopPropagation();
      var cad = e.ctrlKey && e.altKey && (e.key === 'Delete' || e.key === 'End');
      if (step === 'locked') { e.preventDefault(); if (cad) unlock(); return; }
      if (e.key === 'Enter') { e.preventDefault(); current.go(); }
      else if (e.key === 'Escape') { e.preventDefault(); current.cancel.click(); }
    };
    window.addEventListener('keydown', LOCK_KEYS, true);
    locked();
  }
  function logonBox(title, w) {
    var b = el('div', 'window lg-box', logonEl);
    b.style.width = w + 'px';
    var t = el('div', 'titlebar', b);
    el('span', 'ttext', t).textContent = title;
    var banner = el('div', 'lg-banner', b);
    var logo = el('img', 'wl-logo', banner); logo.src = 'assets/ui/welcome-banner.png'; logo.alt = '';
    var body = el('div', 'lg-body', b);
    return { box: b, body: body };
  }
  function centre(b) {
    b.style.left = Math.floor((SCREEN.w - b.offsetWidth) / 2) + 'px';
    b.style.top = Math.floor((SCREEN.h - b.offsetHeight) / 2) + 'px';
  }
  /* The session ends: Windows' Please wait... box says Saving your settings... for a
     moment over the logon desktop, and then the logon goes as at startup, which with no
     logon asked for logs straight back on; then() starts the new session. */
  function loggedOff(then) {
    session.on = false;
    logonEl = el('div', null, screenEl());
    logonEl.id = 'logon';
    var d = logonBox('Please wait...', 400);
    d.body.appendChild(ui.text('Saving your settings...'));
    centre(d.box);
    setTimeout(function () { logonEl.remove(); logonEl = null; logon(then); }, 1200);
  }
  function logon(then) {
    function done() { sessionStarts(); then(); }
    var u = S('users');
    if (!u || !u.must) { done(); return; }
    logonEl = el('div', null, screenEl());
    logonEl.id = 'logon';
    var keys = null;
    function clear() { logonEl.innerHTML = ''; }
    function finish() {
      window.removeEventListener('keydown', keys, true);
      logonEl.remove(); logonEl = null;
      done();
    }
    function welcome() {
      clear();
      var d = logonBox('Welcome to Citrouille', 400);
      var r = el('div', 'cp-lead lg-press', d.body);
      r.appendChild(CPANEL.img(ICON + 'keyboard32.png'));
      var p = ui.text('Press Ctrl-Alt-Delete to begin.');
      r.appendChild(p);
      d.body.appendChild(ui.text('Requiring users to press Ctrl-Alt-Delete before logging on helps keep your password secure.'));
      r.onclick = logOn;
      centre(d.box);
      step = 'welcome';
    }
    function logOn() {
      clear();
      var d = logonBox('Log On to Citrouille', 400);
      var name = ui.field(CPANEL.OWNER), pass = ui.field('');
      pass.type = 'password';
      [['User name:', name], ['Password:', pass]].forEach(function (x) {
        var row = ui.row(ui.text(x[0]), x[1]); row.firstChild.style.width = '80px'; x[1].classList.add('sh-grow');
        d.body.appendChild(row);
      });
      var ok = ui.button('OK', go);
      var cancel = ui.button('Cancel', function () { if (u.ctrlAltDel) welcome(); else { pass.value = ''; pass.focus(); } });
      var off = ui.button('Shutdown...', function () { window.removeEventListener('keydown', keys, true); if (SHELL.shutdown) SHELL.shutdown(); });
      d.body.appendChild(ui.btnRow(ok, cancel, off));
      centre(d.box);
      step = 'logon';
      setTimeout(function () { pass.focus(); }, 0);
      function go() {
        if (nameIs(name.value) && passwordIs(pass.value)) { finish(); return; }
        message();
      }
      d.go = go; d.cancel = cancel;
      current = d;
      function message() {
        step = 'message';
        var m = logonBox('Logon Message', 380);
        m.box.removeChild(m.box.querySelector('.lg-banner'));
        var r = el('div', 'cp-lead', m.body);
        r.appendChild(CPANEL.img(ICON + 'msg-error32.png'));
        r.appendChild(ui.text('The system could not log you on. Make sure your User name and domain are correct, then type your password again. Letters in passwords must be typed using the correct case.'));
        var b = ui.button('OK', function () { m.box.remove(); step = 'logon'; current = d; pass.value = ''; pass.focus(); });
        m.body.appendChild(ui.btnRow(b));
        centre(m.box);
        current = { go: function () { b.click(); }, cancel: b };
        setTimeout(function () { b.focus(); }, 0);
      }
    }
    var step = null, current = null;
    keys = function (e) {
      if (!logonEl) return;
      e.stopPropagation();
      var cad = e.ctrlKey && e.altKey && (e.key === 'Delete' || e.key === 'End');
      if (step === 'welcome') { e.preventDefault(); if (cad) logOn(); return; }
      if (e.key === 'Enter') { e.preventDefault(); current.go(); }
      else if (e.key === 'Escape') { e.preventDefault(); current.cancel.click(); }
    };
    window.addEventListener('keydown', keys, true);
    if (u.ctrlAltDel) welcome(); else logOn();
  }

  /* ---------- Mouse: pointer schemes ---------- */

  /* Each scheme is a folder of the pointers in assets/cursors, made by
     tools/build-cursors.ps1, and a style sheet that points the screen's cursor rules at
     it. The rules are the ones css/win2k.css has, with their hotspots, for each of the 1x,
     2x and 3x pointers. A pointer the scheme draws bigger has its hotspot as much further
     in; one that would pass the 128 pixels a browser allows is drawn at the largest whole
     scale that fits, as the build script does. */
  var CURSORS = {   /* name: width, height, hotspot x, y, the keyword a browser falls back on */
    arrow: [12, 21, 0, 0, 'default'], text: [7, 16, 3, 8, 'text'], wait: [10, 16, 5, 8, 'wait'],
    'size-ns': [9, 16, 4, 8, 'ns-resize'], 'size-ew': [17, 9, 8, 4, 'ew-resize'], 'size-nwse': [17, 17, 8, 8, 'nwse-resize'],
    'size-nesw': [17, 17, 8, 8, 'nesw-resize'], move: [15, 15, 7, 7, 'move'], hand: [17, 22, 5, 0, 'pointer'],
    no: [20, 20, 9, 9, 'no-drop'], help: [22, 19, 0, 0, 'help'], working: [22, 21, 0, 0, 'progress'],
    cross: [26, 26, 13, 13, 'crosshair'], pen: [24, 24, 1, 1, 'default'], up: [9, 19, 4, 0, 'default']
  };
  var NOT_HELD = ':not(.busy):not(.tracking-move):not(.tracking-size)';
  var CURSOR_RULES = [
    ['#screen,#screen *', 'arrow'],
    ['#screen input,#screen textarea,#screen .ex-path', 'text'],
    ['#boot,#screen.busy,#screen.busy *', 'wait'],
    ['#screen .r-n,#screen .r-s', 'size-ns'], ['#screen .r-e,#screen .r-w', 'size-ew'],
    ['#screen .r-nw,#screen .r-se', 'size-nwse'], ['#screen .r-ne,#screen .r-sw', 'size-nesw'],
    ['#screen.tracking-move,#screen.tracking-move *', 'move'], ['#screen.tracking-size,#screen.tracking-size *', 'size-nwse'],
    ['#screen' + NOT_HELD + ' .hp-link,#screen' + NOT_HELD + ' .wl-link,#screen' + NOT_HELD + ' .cs-doc a[href],#screen' + NOT_HELD + '.fo-single .ex-item:hover,' +
     '#screen' + NOT_HELD + '.fo-single .ex-item:hover *,#screen' + NOT_HELD + '.fo-single .dicon:hover,' +
     '#screen' + NOT_HELD + '.fo-single .dicon:hover *,#screen .mg-clip', 'hand'],
    ['#screen.nodrop,#screen.nodrop *', 'no', '!important']
  ];
  var POINTER_SCHEMES = { large: 2, xlarge: 3, inverted: 1, black: 1 };
  /* a pointer scheme the owner saved is the system scheme it was saved from */
  function baseScheme(s) {
    if (!/^u:/.test(s || '')) return s;
    var m = S('mouse'), u = m && m.userSchemes || {};
    return u[s.slice(2)] || 'standard';
  }
  function pScheme() { return baseScheme(S('mouse').scheme); }
  function cursorDir(scheme, shadow) {
    scheme = baseScheme(scheme);
    if (!POINTER_SCHEMES[scheme]) return shadow ? 'assets/cursors/shadow/' : 'assets/cursors/';
    return 'assets/cursors/' + scheme + (shadow ? '-shadow' : '') + '/';
  }
  function cursorCss(scheme, shadow) {
    var k = POINTER_SCHEMES[scheme] || 1, dir = cursorDir(scheme, shadow), pad = shadow ? 2 : 0, out = [];
    /* Inverted: the browser shows no pointer, and each rule names the pointer the machine
       is to draw instead */
    if (scheme === 'inverted') {
      CURSOR_RULES.forEach(function (r) {
        out.push(r[0] + '{cursor:none' + (r[2] ? ' ' + r[2] : '') + ';--c2k-cur:' + r[1] + '}');
      });
      return out.join('\n');
    }
    [1, 2, 3].forEach(function (s) {
      var pre = s === 1 ? '' : '.cur' + s + ' ';
      CURSOR_RULES.forEach(function (r) {
        var c = CURSORS[r[1]], f = Math.min(k * s, Math.floor(128 / Math.max(c[0] + pad, c[1] + pad)));
        var sel = r[0].split(',').map(function (x) { return pre + x; }).join(',');
        out.push(sel + '{cursor:url(' + dir + r[1] + (s === 1 ? '' : '@' + s + 'x') + '.png) ' + c[2] * f + ' ' + c[3] * f +
                 ',' + c[4] + (r[2] ? ' ' + r[2] : '') + '}');
      });
    });
    return out.join('\n');
  }
  var cursorEl = null;
  function applyCursors() {
    var m = S('mouse');
    var ms = pScheme();
    if (ms !== 'inverted') invertedOff();
    if (!POINTER_SCHEMES[ms] && !m.shadow) { if (cursorEl) { cursorEl.remove(); cursorEl = null; } return; }
    if (!cursorEl) { cursorEl = document.createElement('style'); cursorEl.id = 'c2k-cursors'; }
    cursorEl.textContent = cursorCss(ms, m.shadow);
    document.head.appendChild(cursorEl);
  }

  /* ---------- Mouse: speed, acceleration, Snap To and MouseKeys ---------- */

  /* A page cannot move the computer's pointer or change how fast it goes. When the
     pointer speed or acceleration is not the default, or Snap To or MouseKeys is on, the
     machine draws its own: a click on the screen takes the pointer (the Pointer Lock API),
     the mouse's movements are read, sped up as Windows sped them, and the pointer is drawn
     where they lead, and every press, release and movement is handed to the screen there.
     Escape, or anything else that frees the pointer, gives the computer's own pointer back
     until the next click. With the defaults none of this happens. */
  var SPEED = [0, 1 / 32, 1 / 16, 1 / 8, 2 / 8, 3 / 8, 4 / 8, 5 / 8, 6 / 8, 7 / 8, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5];
  /* Windows' acceleration: a movement longer than the first threshold counts double, and
     with the higher setting one longer than the second counts four times */
  var ACCEL = { none: [0, 0, 0], low: [1, 7, 0], medium: [1, 6, 10], high: [2, 4, 6] };
  function drawnWanted() {
    var m = S('mouse'), a = S('access');
    return m.speed !== 10 || m.accel !== 'medium' || !!m.snap || !!(a && a.mkeys);
  }
  var ptr = { x: 400, y: 300, el: null, over: null, buttons: 0, lastReal: null };
  function locked() { return document.pointerLockElement === screenEl(); }
  function curStep() { var r = document.documentElement.classList; return r.contains('cur3') ? 3 : r.contains('cur2') ? 2 : 1; }
  function clientOf() {
    var r = screenEl().getBoundingClientRect(), k = WM.screenScale();
    return { x: r.left + (ptr.x + 0.5) * k, y: r.top + (ptr.y + 0.5) * k };
  }
  function drawPointer() {
    if (pScheme() === 'inverted') { pointerOff(); invertedAt(ptr.x, ptr.y, targetAt()); return; }
    if (!ptr.el) {
      ptr.el = el('img', 'fx-pointer', screenEl());
      ptr.el.alt = '';
      ptr.el.onload = drawPointer;
    }
    var c = clientOf(), t = document.elementFromPoint(c.x, c.y);
    var cur = t ? getComputedStyle(t).cursor : '';
    var m = /url\("?([^")]+)"?\)\s*(\d+)\s+(\d+)/.exec(cur || ''), s = curStep();
    if (m) {
      if (ptr.el.getAttribute('src') !== m[1]) ptr.el.src = m[1];
      ptr.el.style.left = (ptr.x - Math.round(m[2] / s)) + 'px';
      ptr.el.style.top = (ptr.y - Math.round(m[3] / s)) + 'px';
      ptr.el.style.width = ptr.el.naturalWidth ? ptr.el.naturalWidth / s + 'px' : '';
    }
  }
  function pointerOff() { if (ptr.el) { ptr.el.remove(); ptr.el = null; } }

  /* Windows Inverted, as its own pointer files have it: the outline black, the body the
     screen under it inverted. Its outline and body are two pictures, the body white and
     drawn with mix-blend-mode: difference, which inverts what is under it; the pointer
     follows the mouse, the browser's own hidden by the scheme's cursor:none. */
  var inv = null;
  function invertedAt(x, y, t) {
    var kind = t && t.nodeType === 1 ? getComputedStyle(t).getPropertyValue('--c2k-cur').trim() : '';
    if (!kind || !CURSORS[kind]) { invertedOff(); return; }
    if (!inv) {
      inv = el('div', 'fx-inv', screenEl());
      inv.edge = el('img', 'fx-inv-edge', inv); inv.body = el('img', 'fx-inv-body', inv);
      inv.edge.alt = inv.body.alt = '';
    }
    var dir = cursorDir('inverted', S('mouse').shadow);
    if (inv.kind !== kind || inv.dir !== dir) {
      inv.edge.src = dir + kind + '-edge.png'; inv.body.src = dir + kind + '-body.png';
      inv.kind = kind; inv.dir = dir;
    }
    var c = CURSORS[kind];
    inv.style.left = (x - c[2]) + 'px'; inv.style.top = (y - c[3]) + 'px';
  }
  function invertedOff() { if (inv) { inv.remove(); inv = null; } }
  window.addEventListener('mousemove', function (e) {
    if (pScheme() !== 'inverted' || !e.isTrusted || locked()) return;
    if (!e.target.closest || !e.target.closest('#screen')) { invertedOff(); return; }
    var r = screenEl().getBoundingClientRect(), k = WM.screenScale();
    invertedAt(Math.floor((e.clientX - r.left) / k), Math.floor((e.clientY - r.top) / k), e.target);
  }, true);
  document.addEventListener('mouseleave', invertedOff);
  document.documentElement.addEventListener('mouseleave', invertedOff);
  function fire(type, t, o) {
    var c = clientOf();
    var ev = WM.mouseEvent(type, { bubbles: type !== 'mouseenter' && type !== 'mouseleave', cancelable: true, view: window,
      clientX: c.x, clientY: c.y, screenX: c.x, screenY: c.y, button: o && o.button || 0, buttons: ptr.buttons,
      detail: o && o.detail || 0, ctrlKey: !!(o && o.ctrlKey), shiftKey: !!(o && o.shiftKey), altKey: !!(o && o.altKey),
      relatedTarget: o && o.related || null });
    ev.c2kReal = true;
    t.dispatchEvent(ev);
    return ev;
  }
  /* the pointer arrives somewhere: over and out, enter and leave, as a browser would send */
  function hover(t, o) {
    var was = ptr.over;
    if (t === was) return;
    if (was && was.isConnected) {
      fire('mouseout', was, { related: t });
      for (var a = was; a && a.nodeType === 1 && !(t && a.contains(t)); a = a.parentNode) fire('mouseleave', a, { related: t });
    }
    if (t) {
      fire('mouseover', t, { related: was });
      var chain = [];
      for (var b = t; b && b.nodeType === 1 && !(was && was.isConnected && b.contains(was)); b = b.parentNode) chain.unshift(b);
      chain.forEach(function (x) { fire('mouseenter', x, { related: was }); });
    }
    ptr.over = t;
  }
  function targetAt() {
    var c = clientOf();
    if (ptr.el) ptr.el.style.display = 'none';
    var t = document.elementFromPoint(c.x, c.y) || screenEl();
    if (ptr.el) ptr.el.style.display = '';
    return t;
  }
  /* The pointer is kept to a fraction of a pixel and shown on the nearest whole one. A slow
     pointer goes less than a pixel for a small movement of the mouse, and Windows kept that
     remainder and added the next movement to it, so a slow hand still moves the pointer.
     Rounding each movement away instead left it standing until the mouse moved fast. */
  function moveTo(x, y, o) {
    ptr.fx = Math.max(0, Math.min(SCREEN.w - 1, x));
    ptr.fy = Math.max(0, Math.min(SCREEN.h - 1, y));
    ptr.x = Math.round(ptr.fx);
    ptr.y = Math.round(ptr.fy);
    var t = targetAt();
    hover(t, o);
    fire('mousemove', t, o);
    drawPointer();
  }
  /* a movement from where the pointer is, its fraction included, unless something has put
     it on a whole pixel since (a click that takes the pointer, Snap To) */
  function moveBy(dx, dy, o) {
    var x = ptr.fx != null && Math.round(ptr.fx) === ptr.x ? ptr.fx : ptr.x;
    var y = ptr.fy != null && Math.round(ptr.fy) === ptr.y ? ptr.fy : ptr.y;
    moveTo(x + dx, y + dy, o);
  }
  function accelerate(d) {
    var a = ACCEL[S('mouse').accel] || ACCEL.medium, n = Math.abs(d);
    if (a[0] >= 1 && n > a[1]) d *= 2;
    if (a[0] >= 2 && n > a[2]) d *= 2;
    return d * (SPEED[S('mouse').speed] || 1);
  }
  var down = null, clickAt = null;
  function press(button, e) {
    var t = targetAt();
    ptr.buttons |= button === 2 ? 2 : 1;
    down = t;
    var ev = fire('mousedown', t, { button: button, ctrlKey: e && e.ctrlKey, shiftKey: e && e.shiftKey, altKey: e && e.altKey, detail: 1 });
    /* what a press does by itself: a control takes the focus */
    if (!ev.defaultPrevented && button === 0) {
      var f = t.closest && t.closest('input,textarea,button,select,[tabindex],[contenteditable]');
      if (f && f.focus) f.focus();
    }
  }
  function release(button, e) {
    var t = targetAt(), mods = { button: button, ctrlKey: e && e.ctrlKey, shiftKey: e && e.shiftKey, altKey: e && e.altKey, detail: 1 };
    ptr.buttons &= button === 2 ? ~2 : ~1;
    fire('mouseup', t, mods);
    if (button === 2) fire('contextmenu', t, mods);
    else {
      var c = t;
      while (c && down && !c.contains(down)) c = c.parentNode;
      if (c && c.dispatchEvent) fire('click', c, mods);
    }
    down = null;
  }
  var EVENTS = ['mousedown', 'mouseup', 'click', 'dblclick', 'auxclick', 'contextmenu', 'mousemove', 'wheel',
                'mouseover', 'mouseout', 'mouseenter', 'mouseleave'];
  EVENTS.forEach(function (type) {
    window.addEventListener(type, function (e) {
      if (!e.isTrusted) return;
      if (!locked()) {
        if (type === 'mousemove') ptr.lastReal = e;
        /* a click on the screen takes the pointer, when the machine is to draw its own */
        if (type === 'mousedown' && drawnWanted() && e.target.closest && e.target.closest('#screen')) {
          var r = screenEl().getBoundingClientRect(), k = WM.screenScale();
          ptr.x = Math.round((e.clientX - r.left) / k); ptr.y = Math.round((e.clientY - r.top) / k);
          try { var p = screenEl().requestPointerLock(); if (p && p.catch) p.catch(function () { }); } catch (x) { }
        }
        return;
      }
      e.stopImmediatePropagation();
      if (type !== 'wheel') e.preventDefault();
      if (type === 'mousemove') moveBy(accelerate(e.movementX / WM.screenScale()), accelerate(e.movementY / WM.screenScale()), e);
      else if (type === 'mousedown' && (e.button === 0 || e.button === 2)) press(e.button, e);
      else if (type === 'mouseup' && (e.button === 0 || e.button === 2)) release(e.button, e);
      else if (type === 'wheel') {
        /* the pane under the drawn pointer scrolls */
        for (var s = targetAt(); s && s !== document.body; s = s.parentNode) {
          if (s.scrollHeight > s.clientHeight && /auto|scroll/.test(getComputedStyle(s).overflowY)) { s.scrollTop += e.deltaY; break; }
        }
        e.preventDefault();
      }
    }, true);
  });
  document.addEventListener('pointerlockchange', function () {
    if (locked()) { screenEl().classList.add('fx-drawn'); moveTo(ptr.x, ptr.y); }
    else { screenEl().classList.remove('fx-drawn'); pointerOff(); hover(null); ptr.buttons = 0; }
  });

  /* Snap To: a dialog box that opens brings the pointer to its default button */
  if (window.MutationObserver) new MutationObserver(function (list) {
    if (!S('mouse').snap || !locked()) return;
    list.forEach(function (m) {
      Array.prototype.forEach.call(m.addedNodes, function (n) {
        if (!n.classList || !n.classList.contains('window')) return;
        setTimeout(function () {
          var w = WM.list.filter(function (x) { return x.el === n; })[0], b = w && WM.defaultButton(w);
          if (!b) return;
          var r = b.getBoundingClientRect(), sr = screenEl().getBoundingClientRect(), k = WM.screenScale();
          moveTo((r.left + r.width / 2 - sr.left) / k, (r.top + r.height / 2 - sr.top) / k);
        }, 0);
      });
    });
  }).observe(document.getElementById('windows'), { childList: true });

  /* MouseKeys: with Num Lock on, the numeric keypad moves the pointer, 5 clicks, + double
     clicks, / and - choose the left or the right button for them, 0 holds the button down
     and . lets it go. Held, a direction speeds up from one pixel a step to ten. */
  var MK = { Numpad1: [-1, 1], Numpad2: [0, 1], Numpad3: [1, 1], Numpad4: [-1, 0], Numpad6: [1, 0], Numpad7: [-1, -1],
             Numpad8: [0, -1], Numpad9: [1, -1] };
  var mkButton = 0, mkHeld = 0;
  window.addEventListener('keydown', function (e) {
    var a = S('access');
    if (!a || !a.mkeys || !realKey(e) || !/^Numpad/.test(e.code)) return;
    if (e.getModifierState && e.getModifierState('NumLock') !== (a.mkNum !== 'off')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (!locked()) {
      if (ptr.lastReal) { var r = screenEl().getBoundingClientRect(), k = WM.screenScale(); ptr.x = Math.round((ptr.lastReal.clientX - r.left) / k); ptr.y = Math.round((ptr.lastReal.clientY - r.top) / k); }
      try { var p = screenEl().requestPointerLock(); if (p && p.catch) p.catch(function () { }); } catch (x) { }
    }
    var d = MK[e.code];
    if (d) {
      /* the top speed is 2 to 22 pixels a step, reached faster the higher the acceleration;
         Ctrl goes at the top speed at once and Shift a pixel at a time, if they are to */
      var top = 2 + (a.mkSpeed == null ? 5 : a.mkSpeed) * 2, step = 0.2 + (a.mkAccel == null ? 5 : a.mkAccel) * 0.18;
      mkHeld = e.repeat ? Math.min(top, mkHeld + step) : 1;
      var n = Math.round(mkHeld);
      if (a.mkCtrl !== false && e.ctrlKey) n = top;
      if (a.mkCtrl !== false && e.shiftKey) n = 1;
      moveTo(ptr.x + d[0] * n, ptr.y + d[1] * n);
      return;
    }
    if (e.repeat) return;
    if (e.code === 'NumpadDivide') mkButton = 0;
    else if (e.code === 'NumpadSubtract') mkButton = 2;
    else if (e.code === 'Numpad5') { press(mkButton); release(mkButton); }
    else if (e.code === 'NumpadAdd') { press(mkButton); release(mkButton); press(mkButton); release(mkButton); }
    else if (e.code === 'Numpad0') press(mkButton);
    else if (e.code === 'NumpadDecimal') release(mkButton);
  }, true);

  function applyPointer() {
    applyCursors();
    if (!drawnWanted() && locked()) document.exitPointerLock();
  }

  /* ---------- the text caret: blink rate and width ---------- */

  /* A browser blinks its own caret at the rate of the computer it runs on. When Keyboard's
     Cursor blink rate, or Accessibility Options' blink rate or width, is not the default,
     the machine hides the browser's caret in its text boxes and text areas (caret-color)
     and draws its own: a bar of the width set, the height of the line, inverting what is
     under it as Windows' caret does, at the place a copy of the box with the same type
     and padding puts the character after the caret. The slider's None leaves it on;
     otherwise it is on and off for 1.2 seconds less a tenth for each step, as Keyboard
     Properties' sample is. While text is selected there is no caret, as in Windows.
     Taperlettre's page, edited as formatted text, has its caret placed from the
     selection's own rectangle instead: the collapsed range's, or, on an empty line, the
     line's. */
  function caretWanted() {
    var k = S('keyboard'), a = S('access');
    return (k && k.blink !== 6) || (a && (a.blink !== 5 || a.width !== 1));
  }
  function caretPeriod() {
    var k = S('keyboard'), a = S('access');
    var b = a && a.blink !== 5 ? a.blink : k.blink;
    return b ? 1200 - b * 100 : 0;
  }
  var caret = { el: null, timer: null, box: null };
  function caretBox(t) {
    if (t && t.isContentEditable && t.closest && t.closest('#screen')) return t;
    return t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && /^(text|password|search|url|email|tel|number|)$/i.test(t.type))) &&
           t.closest && t.closest('#screen') ? t : null;
  }
  /* the caret of formatted text: where the selection's collapsed range is */
  function richPlace(box) {
    var sel = window.getSelection();
    if (!sel.rangeCount || !sel.isCollapsed || !box.contains(sel.anchorNode)) return null;
    var r = sel.getRangeAt(0), rect = r.getClientRects()[0];
    if (!rect || !rect.height) {
      var n = sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentNode;
      if (n.childNodes[sel.anchorOffset] && n.childNodes[sel.anchorOffset].nodeType === 1) n = n.childNodes[sel.anchorOffset];
      var nr = n.getBoundingClientRect(), lh = parseFloat(getComputedStyle(n).lineHeight);
      rect = { left: nr.left + parseFloat(getComputedStyle(n).paddingLeft || 0), top: nr.top, height: lh || nr.height };
    }
    var k = WM.screenScale(), sr = screenEl().getBoundingClientRect(), br = box.getBoundingClientRect();
    var x = (rect.left - sr.left) / k, y = (rect.top - sr.top) / k, h = rect.height / k;
    var page = box.closest('.tl-page') || box, pr = page.getBoundingClientRect();
    var inside = rect.top >= pr.top - 1 && rect.top + rect.height <= pr.bottom + 1 && rect.left >= br.left - 1 && rect.left <= pr.right;
    return { x: Math.round(x), y: Math.round(y), h: Math.round(h), shown: inside };
  }
  /* where the caret of an input or a text area is, in the screen's pixels */
  function caretPlace(box) {
    var cs = getComputedStyle(box), m = document.createElement('div'), area = box.tagName === 'TEXTAREA';
    ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'wordSpacing', 'lineHeight', 'textIndent',
     'textTransform', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth',
     'borderBottomWidth', 'borderLeftWidth', 'boxSizing', 'textAlign', 'tabSize'].forEach(function (k) { m.style[k] = cs[k]; });
    m.style.borderStyle = 'solid'; m.style.borderColor = 'transparent';
    m.style.position = 'absolute'; m.style.visibility = 'hidden'; m.style.left = '0'; m.style.top = '0';
    m.style.width = box.offsetWidth + 'px';
    m.style.whiteSpace = area ? (cs.whiteSpace === 'pre' ? 'pre' : 'pre-wrap') : 'pre';
    m.style.overflowWrap = area && cs.whiteSpace !== 'pre' ? 'break-word' : 'normal';
    var v = box.type === 'password' ? new Array(box.value.length + 1).join('●') : box.value;
    var at = box.selectionEnd;
    m.appendChild(document.createTextNode(v.slice(0, at)));
    var mark = document.createElement('span');
    mark.textContent = '​';
    m.appendChild(mark);
    screenEl().appendChild(m);
    var k = WM.screenScale(), sr = screenEl().getBoundingClientRect(), br = box.getBoundingClientRect();
    var mr = m.getBoundingClientRect(), r = mark.getBoundingClientRect();
    var x = (br.left - sr.left) / k + (r.left - mr.left) / k - box.scrollLeft;
    var y = (br.top - sr.top) / k + (r.top - mr.top) / k - box.scrollTop;
    var h = parseInt(cs.lineHeight, 10) || Math.round(r.height / k);
    m.remove();
    /* clipped to the box's inside, as a real caret is */
    var inL = (br.left - sr.left) / k + parseInt(cs.borderLeftWidth, 10), inR = inL + box.clientWidth;
    var inT = (br.top - sr.top) / k + parseInt(cs.borderTopWidth, 10), inB = inT + box.clientHeight;
    return { x: Math.round(x), y: Math.round(y), h: h, shown: x >= inL - 1 && x <= inR && y >= inT - 1 && y + h <= inB + 1 };
  }
  function caretDraw() {
    var box = caretBox(document.activeElement);
    var rich = box && box.isContentEditable;
    if (!caretWanted() || !box || (!rich && (box.selectionStart !== box.selectionEnd || box.disabled))) { caretHide(); return; }
    var p = rich ? richPlace(box) : caretPlace(box), a = S('access');
    if (!p) { caretHide(); return; }
    if (!caret.el) caret.el = el('div', 'fx-caretbar', screenEl());
    caret.box = box;
    caret.el.style.left = p.x + 'px'; caret.el.style.top = p.y + 'px';
    caret.el.style.height = p.h + 'px'; caret.el.style.width = (a && a.width || 1) + 'px';
    caret.el.style.display = p.shown ? '' : 'none';
    caret.el.style.visibility = '';
    clearInterval(caret.timer);
    var per = caretPeriod();
    if (per) caret.timer = setInterval(function () {
      if (!caret.el) return;
      caret.el.style.visibility = caret.el.style.visibility ? '' : 'hidden';
    }, per);
  }
  function caretHide() { clearInterval(caret.timer); if (caret.el) { caret.el.remove(); caret.el = null; } caret.box = null; }
  function caretSoon() { if (caretWanted()) setTimeout(caretDraw, 0); }
  ['selectionchange', 'input', 'keydown', 'keyup', 'mouseup', 'focusin', 'focusout'].forEach(function (t) {
    document.addEventListener(t, caretSoon, true);
  });
  document.addEventListener('scroll', caretSoon, true);
  function applyCaret() {
    screenEl().classList.toggle('fx-caret', !!caretWanted());
    if (caretWanted()) caretDraw(); else caretHide();
  }

  return {
    schemeNames: schemeNames, colours: colours, userScheme: userScheme, metrics: metrics, appearanceRows: appearanceRows, installedFonts: installedFonts, effective: effective, isDefaultLook: isDefaultLook, ITEM_COLOURS: ITEM_COLOURS,
    applyScheme: applyScheme, preview: preview, colourButton: colourButton, applyEffects: applyEffects,
    outline: outline, frame: frame, frameOff: frameOff, deskIcon: deskIcon, iconList: iconList,
    applyAccess: applyAccess, shortcut: shortcut, sentrySettings: sentrySettings, deliver: deliver, accSettings: accSettings,
    latch: function () { return latch; }, applyPower: applyPower, monitorOff: monitorOff, standby: standby, lock: lock, security: security, passwordIs: passwordIs, loggedOff: loggedOff,
    session: function () { return { on: session.on, at: session.at }; }, monitorMinutes: monitorMinutes, logon: logon,
    applyPointer: applyPointer, cursorDir: cursorDir, cursorBase: baseScheme, cursorCss: cursorCss, pointerAt: function () { return { x: ptr.x, y: ptr.y }; },
    moveTo: moveTo, moveBy: moveBy, drawnWanted: drawnWanted, invertedAt: invertedAt, applyCaret: applyCaret, caretWanted: caretWanted,
    caretAt: function () { var b = caretBox(document.activeElement); return b ? (b.isContentEditable ? richPlace(b) : caretPlace(b)) : null; },
    AREAS: AREAS, area: area, applyArea: applyArea, applyDepth: applyDepth, applyDisplay: applyDisplay, atBoot: atBoot
  };
})();
