/* Citrouille Tarte 2000 - the font viewer
   What opens when a font in the Fonts folder is double clicked, as fontview.exe did in
   Windows 2000: a window titled with the typeface and its kind, its name, file size,
   version and copyright at the top beside Done and Print, and under them the sample, the
   alphabet in both cases and the figures, and the pangram at 12, 18, 24, 36, 48, 60 and
   72 points. Each line is drawn in the machine's pixel font for its size, through the same
   family list Taperlettre uses (ACCESSORIES.fonts.familiesAt), so a size with no pixel
   font of its own falls to the scalable outline. The sample has a vertical scroll bar when
   it is taller than the window. */

(function () {

  var ICON = 'assets/icons/';
  var ui = SHELL._ui;

  /* What each of the machine's fonts calls itself: the typeface name the Fonts folder
     shows, the version string and the copyright line, keyed by the file's name. The
     fonts that were Microsoft's carry Citrouille Corporation where its name stood. */
  var CO = 'Citrouille Corporation';
  var META = {
    'loxbury.ttf': ['Loxbury', 'Version 2.30', '\u00A9 1999 ' + CO + '. All Rights Reserved.'],
    'citmono.ttf': ['Citrouille Mono', 'Version 1.00', '\u00A9 2000 ' + CO + '. All Rights Reserved.'],
    'arial.ttf': ['Arial', 'Version 2.82', '\u00A9 2000 ' + CO + '. All Rights Reserved.'],
    'ariblk.ttf': ['Arial Black', 'Version 2.35', '\u00A9 1996 ' + CO + '. All Rights Reserved.'],
    'verdana.ttf': ['Verdana', 'Version 2.35', '\u00A9 1996 ' + CO + '. All Rights Reserved.'],
    'impact.ttf': ['Impact', 'Version 2.35', '\u00A9 1991 ' + CO + '. All Rights Reserved.'],
    'cour.ttf': ['Courier New', 'Version 2.82', '\u00A9 2000 ' + CO + '. All Rights Reserved.'],
    'lucon.ttf': ['Lucida Console', 'Version 2.00', '\u00A9 1996 ' + CO + '. All Rights Reserved.'],
    'times.ttf': ['Times New Curan', 'Version 2.82', '\u00A9 2000 ' + CO + '. All Rights Reserved.'],
    'giorgia.ttf': ['Giorgia', 'Version 2.35', '\u00A9 1996 ' + CO + '. All Rights Reserved.'],
    'valdino.ttf': ['Valdino Linetype', 'Version 2.00', '\u00A9 1996 ' + CO + '. All Rights Reserved.'],
    'l_10646.ttf': ['Lucida Sans Universal', 'Version 2.00', '\u00A9 1998 ' + CO + '. All Rights Reserved.'],
    'citdings.ttf': ['Citdings', 'Version 1.55', '\u00A9 1992-1999 ' + CO + '. All Rights Reserved.'],
    'citsans.ttf': ['Citrouille Sans Serif', 'Version 1.01', '\u00A9 1996 ' + CO + '. All Rights Reserved.'],
    'comic.ttf': ['Comic Sans CT', 'Version 2.00', '\u00A9 1995 ' + CO + '. All Rights Reserved.'],
    'trebuc.ttf': ['Trebuchet CT', 'Version 1.22', '\u00A9 1996 ' + CO + '. All Rights Reserved.'],
    'symbol.ttf': ['Symbol', 'Version 2.20', '\u00A9 1995 ' + CO + '. All Rights Reserved.'],
    'webdings.ttf': ['Webdings', 'Version 1.03', '\u00A9 1997 ' + CO + '. All Rights Reserved.'],
    'marlett.ttf': ['Marlett', 'Version 1.20', '\u00A9 1995 ' + CO + '. All Rights Reserved.']
  };
  var KINDS = { ttf: 'TrueType', otf: 'OpenType', fon: 'Raster' };
  var SIZES = [12, 18, 24, 36, 48, 60, 72];
  var CHARS = ['abcdefghijklmnopqrstuvwxyz', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '1234567890.:,;(*!?\')'];
  var PANGRAM = 'The quick brown fox jumps over the lazy dog. 1234567890';
  var CHARS_PT = 18;

  /* a copy of a font file is still that font: "Copy of arial.ttf", "arial (2).ttf" */
  function keyOf(node) {
    return String(node.name).toLowerCase().replace(/^copy of /, '').replace(/ \(\d+\)(?=\.[^.]*$)/, '');
  }
  function fontOf(key) {
    var list = ACCESSORIES.fonts.list;
    for (var i = 0; i < list.length; i++) if (list[i].file === key) return list[i];
    return null;
  }
  function evenLine(px) { var l = px + 6; return l + (l % 2); }

  function css() {
    if (document.getElementById('fv-css')) return;
    var s = document.createElement('style');
    s.id = 'fv-css';
    s.textContent =
      '.fv-wrap{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--face)}' +
      '.fv-head{flex:0 0 auto;display:flex;gap:8px;padding:8px}' +
      '.fv-info{flex:1 1 auto;min-width:0;line-height:14px;white-space:nowrap;overflow:hidden}' +
      '.fv-btns{flex:0 0 auto;display:flex;flex-direction:column;gap:6px}' +
      '.fv-sample{flex:1 1 auto;min-height:0;margin:0 2px 2px;background:#fff;overflow-x:hidden;overflow-y:auto;' +
        'border:2px solid transparent;border-image:var(--sunken-edge);padding:4px 0}' +
      '.fv-line{display:flex;align-items:baseline;white-space:nowrap;overflow:hidden;color:#000}' +
      '.fv-pt{flex:0 0 28px;text-align:right;padding-right:6px;font:11px/14px "Citrouille UI",sans-serif}' +
      '.fv-chars .fv-pt{visibility:hidden}';
    document.head.appendChild(s);
  }

  function put(el, s) { if (window.LANG) LANG.put(el, s); else el.textContent = s; }
  function line(cls, label, text, fam, px) {
    var d = document.createElement('div');
    d.className = 'fv-line ' + cls;
    var pt = document.createElement('span');
    pt.className = 'fv-pt';
    pt.textContent = label;
    var t = document.createElement('span');
    t.className = 'fv-txt';
    put(t, text);
    t.style.fontFamily = fam;
    ACCESSORIES.fonts.aliasIfScalable(t, fam);
    t.style.fontSize = px + 'px';
    t.style.lineHeight = evenLine(px) + 'px';
    d.appendChild(pt);
    d.appendChild(t);
    return d;
  }

  function fontView(node, path) {
    var key = node ? keyOf(node) : '', meta = META[key], font = meta && fontOf(key);
    if (!node || !meta || !font) {
      APPS.dialog.error('Error', 'The file ' + (path || (node && node.name) || '') + ' is not a valid font file.');
      return null;
    }
    var ext = String(node.name).split('.').pop().toLowerCase();
    var kind = KINDS[ext] || 'TrueType';
    css();
    var fx = ACCESSORIES.fonts;
    return WM.open({
      id: 'fontview:' + String(path || node.name).toLowerCase(),
      app: 'fontview',
      title: meta[0] + ' (' + kind + ')',
      icon: ICON + 'fonts16.png',
      width: 480, height: 460, minWidth: 330, minHeight: 200,
      build: function (body, win) {
        var wrap = document.createElement('div');
        wrap.className = 'fv-wrap';
        var head = document.createElement('div'); head.className = 'fv-head';
        var info = document.createElement('div'); info.className = 'fv-info';
        function row(label, value) {
          var r = document.createElement('div');
          r.appendChild(document.createTextNode(label ? label + ' ' : ''));
          var v = document.createElement('span');
          put(v, value);
          r.appendChild(v);
          info.appendChild(r);
        }
        row('Typeface name:', meta[0]);
        row('File size:', (node.size || 0) + ' KB');
        row('', meta[1]);
        row('', meta[2]);
        head.appendChild(info);
        var btns = document.createElement('div'); btns.className = 'fv-btns';
        btns.appendChild(ui.button('Done', function () { WM.close(win); }));
        btns.appendChild(ui.button('Print', function () { APPS.noPrinter('Font Viewer'); }));
        head.appendChild(btns);
        var sample = document.createElement('div'); sample.className = 'fv-sample';
        var cpx = fx.ptToPx(CHARS_PT);
        CHARS.forEach(function (c) { sample.appendChild(line('fv-chars', '', c, fx.familiesAt(font, CHARS_PT), cpx)); });
        SIZES.forEach(function (pt) {
          sample.appendChild(line('fv-size', String(pt), PANGRAM, fx.familiesAt(font, pt), fx.ptToPx(pt)));
        });
        wrap.appendChild(head);
        wrap.appendChild(sample);
        body.appendChild(wrap);
        win.defButton = btns.firstChild;
        win.fv = { font: font, meta: meta, sample: sample };
      }
    });
  }

  APPS.registry.fontview = {
    label: 'Font Viewer',
    icon: ICON + 'fonts32.png', icon16: ICON + 'fonts16.png',
    exe: 'fontview.exe', size: 68, dir: 'C:\\Citrouille\\System',
    comment: 'Displays fonts',
    run: function (node, path) { return fontView(node, path); }
  };
  APPS.fontView = fontView;
})();
