/* Citrouille Tarte 2000 - Citrouille Search, the web browser

   Drawn after the browser windows of the artwork (Maps/Vokando-Buravetian fancy.png): a
   dark strip of tabs, a toolbar with Back, Forward, Refresh, the address and the menu
   button, and the page under it. The pictures are cut from that artwork by
   tools/build-browser-art.py. The pages are the in-world web of js/web.js; there is no
   other network. A page is put straight into the window, with its style sheet kept to it,
   so that it is drawn with the machine's own fonts, pointers and scroll bars.

   The page's own text is never translated; the program's menus, tips and boxes are. */

var Browser = (function () {

  var I = 'assets/icons/', ART = 'assets/browser/';
  var HOME = 'recherche.citrouille.com';
  var KEY_FAV = 'c2k.search.favourites', KEY_HIST = 'c2k.search.history';
  var count = 0, docs = 0, open_ = [];
  var SEP = String.fromCharCode(92);   /* the backslash of a path */

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  /* text from a page or an address, which stays as it is in every language */
  function raw(e, text) { LANG.raw(function () { e.textContent = text; }); }

  /* ---------- favourites and history ---------- */

  function list(key) {
    try { var v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function store(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { } }
  /* Real sites and the wiki are made for larger screens than this one, so at the Zoom menu's 100%
     they are drawn at four fifths: their frame is laid out that much bigger and drawn that much
     smaller, and they take themselves to be in a wider window. At 125% they are drawn full size.
     The browser's own pages are drawn for this screen. */
  var ZOOMS = [200, 175, 150, 125, 110, 100, 90, 75, 67, 50], KEY_ZOOM = 'c2k.search.pagezoom';
  function zoom() {
    var z;
    try { z = +localStorage.getItem(KEY_ZOOM); } catch (e) { }
    return ZOOMS.indexOf(z) >= 0 ? z : 100;
  }
  /* how large a page is drawn for the zoom chosen */
  function scale() { return zoom() * 8 / 1000; }
  /* sizes a frame to width and height on screen; the width its page is given is returned */
  function size(f, width, height) {
    var k = scale();
    f.style.transformOrigin = '0 0';
    f.style.transform = k === 1 ? '' : 'scale(' + k + ')';
    if (width !== null) f.style.width = typeof width === 'number' ? Math.round(width / k) + 'px' : 'calc(' + width + ' / ' + k + ')';
    if (height !== null) f.style.height = typeof height === 'number' ? Math.round(height / k) + 'px' : 'calc(' + height + ' / ' + k + ')';
  }
  var cursorData = {};      /* pointer pictures, by their addresses */
  /* the width a page is given in a window that wide */
  function inside(width) { return Math.round(width / scale()); }
  /* ---------- saving what a page holds ---------- */

  /* the kinds of file the machine's programs open, by what the server calls them */
  var MEDIA = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/bmp': 'bmp',
    'audio/mpeg': 'mp3', 'audio/mp3': 'mp3', 'audio/wav': 'wav', 'audio/x-wav': 'wav', 'audio/wave': 'wav', 'audio/ogg': 'ogg',
    'application/ogg': 'ogg', 'video/ogg': 'ogg', 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/mpeg': 'mpg', 'video/x-msvideo': 'avi' };
  var LINKED = /[.](png|jpe?g|gif|bmp|webp|svg|avif|ico|mp3|wav|ogg|mp4|webm|mpe?g|avi)([?#].*)?$/i;
  var SPACE = 'There is not enough free disk space.\n\nDelete one or more files to free disk space, and then try again.';

  function cannot(why) {
    APPS.dialog.error('Citrouille Search', why === 413 ? 'The file is too large.' : 'Citrouille Search cannot download this file.');
  }
  /* a server that can send a picture in several formats is asked for one the machine opens */
  var ACCEPT = 'image/png,image/jpeg,image/gif,image/bmp,audio/*,video/*,*/*;q=0.5';
  /* the file's bytes: asked of its own server, and where that will not let a page read them,
     of the relay */
  function download(url, done, failed) {
    function get(from, next) {
      fetch(from, { credentials: 'omit', referrerPolicy: 'no-referrer', headers: { Accept: ACCEPT } })
        .then(function (r) { if (!r.ok) throw r.status; return r.blob(); }).then(done, next);
    }
    get(url, function (why) {
      if (relay() && /^https?:/i.test(url)) get(relay() + '/m/' + url, failed); else failed(why);
    });
  }
  /* a picture of a kind the machine does not know, redrawn as one it does */
  function redrawn(blob, exact, done, failed) {
    var img = new Image(), at = URL.createObjectURL(blob);
    img.onload = function () {
      var c = document.createElement('canvas');
      c.width = img.naturalWidth || 300; c.height = img.naturalHeight || 150;
      var g = c.getContext('2d');
      g.drawImage(img, 0, 0, c.width, c.height);
      /* a PNG where the address says it was one, or where it shows through; else a JPEG */
      var dots = g.getImageData(0, 0, c.width, c.height).data, through = exact;
      for (var i = 3; i < dots.length && !through; i += 4) through = dots[i] < 255;
      URL.revokeObjectURL(at);
      var data = c.toDataURL(through ? 'image/png' : 'image/jpeg', 0.92);
      done(data, through ? 'png' : 'jpg', Math.round((data.length - data.indexOf(',') - 1) * 3 / 4));
    };
    img.onerror = function () { URL.revokeObjectURL(at); failed(); };
    img.src = at;
  }
  /* done(data: address, extension, bytes) */
  function readable(blob, url, done, failed) {
    var type = blob.type.split(';')[0].toLowerCase();
    var named = (LINKED.exec(url) || [])[1];
    named = named && named.toLowerCase().replace('jpeg', 'jpg').replace(/^mpeg$/, 'mpg');
    var ext = MEDIA[type];
    if (!ext && /^image[/]/.test(type)) return redrawn(blob, named === 'png' || named === 'gif', done, failed);
    if (!ext && (type === '' || type === 'application/octet-stream') && named) {
      Object.keys(MEDIA).some(function (m) { if (MEDIA[m] === named) { ext = named; type = m; } return !!ext; });
      if (ext) blob = new Blob([blob], { type: type });
    }
    if (!ext) return failed();
    var r = new FileReader();
    r.onload = function () { done(r.result, ext, blob.size); };
    r.onerror = function () { failed(); };
    r.readAsDataURL(blob);
  }
  function fileName(url) {
    var name = /^data:/i.test(url) ? '' : url.split(/[?#]/)[0].split('/').pop();
    try { name = decodeURIComponent(name); } catch (e) { }
    name = name.replace(/[.][A-Za-z0-9]{2,5}$/, '').replace(/[\x00-\x1f\\\/:*?"<>|]/g, '_').trim().slice(0, 60);
    return name || 'untitled';
  }
  /* writes the file; if the disk will not hold it, nothing is changed */
  function write(existing, full, data, ext, bytes) {
    var dir = FS.parentPath(full), name = full.split(SEP).pop(), kb = Math.max(1, Math.ceil(bytes / 1024));
    var kept = FS.keep(), f = existing, was;
    if (f) {
      was = { src: f.src, size: f.size, empty: f.empty };
      f.src = data; f.size = kb; delete f.empty;
    } else {
      f = FS.file(name, FS.extOf(name) || ext, kb);
      f.src = data;
      if (!FS.add(dir, f)) return;
    }
    if (kept && !FS.keep()) {
      if (was) { f.src = was.src; f.size = was.size; if (was.empty) f.empty = was.empty; }
      else FS.removeAt(dir + SEP + f.name);
      FS.keep();
      APPS.dialog.error('Save As', SPACE);
    }
    EXPLORERS.refreshAll();
  }
  function saveFile(url) {
    function got(data, ext, bytes) {
      var pictures = 'C:' + SEP + 'My Documents' + SEP + 'My Pictures';
      var isPicture = ['png', 'jpg', 'gif', 'bmp'].indexOf(ext) >= 0;
      APPS.fileDialog({
        mode: 'save', path: isPicture && FS.resolve(pictures) ? pictures : 'C:' + SEP + 'My Documents',
        name: fileName(url) + '.' + ext, exts: [ext], kind: FS.typeOf(FS.file('a.' + ext, ext)), defExt: ext,
        onPick: function (existing, full) { write(existing, full, data, ext, bytes); }
      });
    }
    download(url, function (blob) { readable(blob, url, got, cannot); }, cannot);
  }

  function inet() { return (window.CPANEL && CPANEL.S && CPANEL.S.inet) || {}; }
  function remember(url, title) {
    if (/^about:/.test(url) || inet().days === 0) return;
    var now = Date.now(), keep = (inet().days || 20) * 86400000;
    var h = list(KEY_HIST).filter(function (x) { return x.url !== url && (!x.at || now - x.at < keep); });
    h.unshift({ url: url, title: title, at: now });
    store(KEY_HIST, h.slice(0, 500));
  }
  function clearHistory() { store(KEY_HIST, []); }

  /* ---------- what Internet Options asks of the browser ---------- */

  function adv(label) { return !window.CPANEL || !CPANEL.inetAdv || CPANEL.inetAdv(label); }
  var MOST_LIKELY = ['Display results, and go to the most likely site', 'Just go to the most likely site'];

  /* Temporary Internet Files: each page that is fetched is also kept as a file in the
     folder Internet Options names, the newest fifty of them */
  function cacheDir() { return inet().cache || ['C:', 'Citrouille', 'Web', 'Temporary Internet Files'].join(SEP); }
  function cache(url, html) {
    var dir = cacheDir(), folder = FS.ensureFolder(dir);
    if (!folder) return;
    var name = url.replace(/[^A-Za-z0-9._ =-]/g, '_').slice(0, 60) + '.htm';
    folder.children = folder.children.filter(function (n) { return n.name !== name; });
    var f = FS.file(name, 'htm', Math.max(1, Math.ceil(html.length / 1024)), html);
    f.body = html;
    folder.children.push(f);
    var kept = folder.children.filter(function (n) { return /[.]htm$/.test(n.name); });
    if (kept.length > 50) folder.children.splice(folder.children.indexOf(kept[0]), 1);
    EXPLORERS.refreshAll();
  }
  function clearCache() {
    var folder = FS.resolve(cacheDir());
    if (!folder || !folder.children) return;
    folder.children = folder.children.filter(function (n) { return !/[.]htm$/.test(n.name); });
    EXPLORERS.refreshAll();
  }

  /* Content Advisor: the sites it never shows, unless the supervisor password is given,
     which lets a site through until the machine is switched off */
  var allowed = {};
  function hostOf(url) { return bare(url).split(/[\/?]/)[0].toLowerCase().replace(/^www[.]/, ''); }
  function blocked(url) {
    var o = inet(), host = hostOf(url);
    if (!o.advisor || allowed[host]) return false;
    return (o.blocked || []).some(function (h) { return host === h || host.slice(-h.length - 1) === '.' + h; });
  }

  /* ---------- the page for a server that does not answer ---------- */

  /* where Tarte Actualisation goes */
  var ACTUALISATION = 'actualisation.citrouille.com';
  /* the addresses no server answers: News and Directory are not written yet */
  var UNAVAILABLE = [ACTUALISATION, HOME + '/news', HOME + '/directory'];

  /* Worded as Internet Explorer 5 worded it, with Citrouille Search in place of Internet
     Explorer. The words are the browser's own, so unlike a page's they are translated */
  function errorPage() {
    var T = LANG.t;
    var tries = [
      'Click the Refresh button, or try again later.',
      'If you typed the page address in the Address bar, make sure that it is spelled correctly.',
      'To check your connection settings, click the Tools menu, and then click Internet Options. On the Connections tab, click Settings. The settings should match those provided by your local area network (LAN) administrator or Internet service provider (ISP).',
      'Some sites require 128-bit connection security. Click the Help menu and then click About Citrouille Search to determine what strength security you have installed.',
      'Click the Back button to try another link.'
    ].map(function (s) { return '<li>' + T(s) + '</li>'; }).join('');
    return {
      title: T('The page cannot be displayed'),
      html: '<style>body{margin:0;padding:10px 14px;background:#fff;color:#000;font-family:Verdana,sans-serif;font-size:13px;line-height:17px}' +
        'h1{font-size:16px;font-weight:bold;margin:0 0 10px}p{margin:0 0 10px}ul{margin:0 0 10px;padding-left:18px}li{margin:0 0 5px}</style>' +
        '<h1>' + T('The page cannot be displayed') + '</h1>' +
        '<p>' + T('The page you are looking for is currently unavailable. The Web site might be experiencing technical difficulties, or you may need to adjust your browser settings.') + '</p>' +
        '<p>' + T('Please try the following:') + '</p>' +
        '<ul>' + tries + '</ul>' +
        '<p>' + T('Cannot find server or DNS Error') + '<br>' + T('Citrouille Search') + '</p>'
    };
  }

  /* ---------- addresses ---------- */

  function bare(v) { return String(v || '').trim().replace(/^https?:\/\//i, '').replace(/\/+$/, ''); }
  /* the relay's address (js/relay-config.js), with which any real site can be visited */
  function relay() { return String(window.RELAY || '').replace(/\/+$/, ''); }
  /* a real site keeps its own http or https */
  function shown(url) { return /^(about|file|https?):/.test(url) || !url ? url : 'https://' + url; }
  /* what the Run box and the Address bar of the taskbar take for a Web address */
  function isAddress(v) {
    return /^(https?:\/\/|www\.)\S+$/i.test(String(v).trim()) || !!WEB.get(v) || /^about:blank$/i.test(String(v).trim());
  }
  /* what was typed in the address: a page's address, or words to search for */
  function resolveTyped(v) {
    v = String(v || '').trim();
    if (/^about:(history|favourites)$/i.test(v)) return v.toLowerCase();
    if (/^about:/i.test(v)) return 'about:blank';
    if (bare(v) === ACTUALISATION) return ACTUALISATION;
    /* Chron's wiki, under whichever address, reads as its Chron one */
    if (window.WIKI && WIKI.match(v)) return WIKI.canon(v);
    var real = WEB.site(v);
    if (real) return real.url;
    /* a search page's own address keeps its words and page number as written */
    if (bare(v).indexOf(HOME + '/search?') === 0) return bare(v);
    var b = bare(v).replace(/^www\./i, '');
    if (WEB.get(b)) return b;
    if (WEB.get(bare(v))) return bare(v);
    if (relay() && /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(:\d+)?([\/?#]\S*)?$/i.test(v)) return /^https?:/i.test(v) ? v : 'https://' + v;
    if (/\s/.test(v) || v.indexOf('.') < 0) {
      /* Search from the Address bar, on Internet Options' Advanced tab */
      if (adv('Do not search from the Address bar')) return bare(v);
      var best = WEB.best(v);
      if (best && MOST_LIKELY.some(function (m) { return adv(m); })) return best;
      return HOME + '/search?q=' + encodeURIComponent(v);
    }
    return bare(v);
  }
  function homePage() {
    var h = inet().home;
    return h === undefined ? HOME : /^about:/i.test(h) || !h ? 'about:blank' : bare(h);
  }

  /* the page at an address: { title, html, icon } */
  function pageAt(url) {
    if (url === 'about:blank') return { title: 'about:blank', html: '', icon: 'assets/ui/pumpkin16.png' };
    /* the browser's own History and Favourites pages, which it fills itself */
    var own = /^about:(history|favourites)$/.exec(url);
    if (own) return { title: LANG.t(own[1] === 'history' ? 'History' : 'Favourites'), html: '', own: own[1], icon: 'assets/ui/pumpkin16.png' };
    if (/^file:/.test(url)) {
      var path = url.replace(/^file:\/*/, ''), n = FS.resolve(path);
      if (n && n.type === 'file') {
        return { title: n.name, html: String(n.body || n.text || ''), icon: 'assets/ui/pumpkin16.png' };
      }
      var gone = WEB.notFound(path);
      return { title: gone.title, html: gone.html, icon: 'assets/ui/pumpkin16.png' };
    }
    if (window.NETLINK && !NETLINK.online()) {
      var no = WEB.offline(url);
      return { title: no.title, html: no.html, icon: 'assets/icons/file16.png' };
    }
    if (blocked(url)) {
      var stop = WEB.blocked(url);
      return { title: stop.title, html: stop.html, icon: 'assets/icons/file16.png', blocked: true };
    }
    if (UNAVAILABLE.indexOf(url) >= 0) {
      var gone5 = errorPage();
      return { title: gone5.title, html: gone5.html, icon: 'assets/icons/file16.png', failed: true };
    }
    /* its pages are asked for and put together by the browser itself (wikireader.js) */
    if (window.WIKI && WIKI.match(url)) return { title: WIKI.guess(url), html: '', icon: WIKI.icon(url), wiki: url };
    var real = /^https?:/.test(url) && (WEB.site(url) || (relay() ? { url: url, title: bare(url).split('/')[0], size: null } : null));
    if (real) return { title: real.title, html: '', icon: WEB.faviconFor(real.url), external: real.url, size: real.size };
    var p;
    var q = /^recherche\.citrouille\.com\/search\?q=([^&]*)(&p=(\d+))?$/.exec(url);
    if (q) {
      var words = q[1]; try { words = decodeURIComponent(q[1]); } catch (e) { }
      var n = +q[3] || 1, wiki = window.WIKI && WIKI.found(words);
      /* the wiki has to be asked before the results can be written */
      if (window.WIKI && (!wiki || unsummed(words, n, wiki).length)) {
        return { title: words + ' - Citrouille Search', html: '', icon: WEB.faviconFor(url), search: { words: words, page: n } };
      }
      p = WEB.search(words, n, wiki);
    }
    else p = WEB.get(url);
    if (!p) p = adv('Show friendly HTTP error messages') ? WEB.notFound(url) : WEB.plainNotFound(url);
    return { title: p.title, html: p.html, icon: WEB.faviconFor(url) };
  }

  /* the wiki's pages among one page of results that have no summary yet */
  function unsummed(words, n, wiki) {
    var all = WEB.hits(words, wiki);
    n = Math.max(1, Math.min(Math.ceil(all.length / 10), n));
    return all.slice((n - 1) * 10, n * 10).map(function (h) { return h.wiki; })
      .filter(function (h) { return h && h.extract === undefined; });
  }

  /* the tab's title and the address are drawn as the artwork draws them: Arial at 12
     pixels with no smoothing, so no colour fringes show round the letters */
  function chromeType(e) {
    var F = ACCESSORIES.fonts;
    F.ensureAlias();
    e.style.fontFamily = F.familiesAtPx(F.list.filter(function (f) { return f.name === 'Arial'; })[0], 12);
    e.style.fontSize = '12px';
    e.style.filter = 'url(#tl-alias)';
  }

  /* ---------- drawing a page ---------- */

  /* keeps a page's style sheet to its own page: body is the page's box, everything else
     is looked for inside it */
  function scoped(html, cls) {
    return String(html).replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style>([\s\S]*?)<\/style>/gi, function (m, css) {
        return '<style>' + css.replace(/([^{}]+)\{/g, function (x, sel) {
          return sel.split(',').map(function (s) {
            s = s.trim();
            return /^(body|html)\b/.test(s) ? '.' + cls + s.replace(/^(body|html)/, '') : '.' + cls + ' ' + s;
          }).join(',') + '{';
        }) + '</style>';
      });
  }
  /* Internet Options' Colours, Accessibility and the Advanced boxes, laid over a page's own
     style sheet */
  function ownStyle(cls) {
    var o = inet(), c = o.colours, acc = o.access || {}, d = '.' + cls, css = '';
    if (c || acc.colours) {
      c = c || { text: '#000000', back: '#ffffff', link: '#0000ee', visited: '#800080' };
      css += d + ',' + d + ' *{color:' + c.text + '!important;background-color:' + c.back + '!important}' +
             d + ' a,' + d + ' a *{color:' + c.link + '!important}' +
             d + ' a:visited{color:' + c.visited + '!important}';
    }
    if (adv('Underline links')) css += d + ' a{text-decoration:underline!important}';
    if (!adv('Show pictures')) css += d + ' img{visibility:hidden}';
    return css;
  }
  /* each piece of text is drawn by the machine's font of the size it asks for; Fonts picks
     the Web page and plain text fonts, and Accessibility can overrule the page's own */
  function machineFonts(doc) {
    var F = ACCESSORIES.fonts, o = inet(), acc = o.access || {};
    function face(name) { return F.list.filter(function (f) { return f.name === name; })[0] || F.list[0]; }
    var web = o.font || 'Times New Curan', plain = o.mono || 'Courier New';
    var all = [doc].concat(Array.prototype.slice.call(doc.querySelectorAll('*')));
    var want = all.map(function (e) {
      var cs = getComputedStyle(e), fam = cs.fontFamily.toLowerCase();
      var f = /courier|monospace/.test(fam) ? face(plain)
        : acc.faces ? face(web)
        : /georgia|giorgia/.test(fam) ? face('Giorgia')
        : /arial|helvetica/.test(fam) ? face('Arial')
        : /times|(^|, )serif/.test(fam) ? face(web) : face('Loxbury');
      var px = acc.sizes ? 13 : Math.round(parseFloat(cs.fontSize)) || 13;
      if (acc.sizes) e.style.fontSize = px + 'px';
      return F.familiesAtPx(f, px);
    });
    all.forEach(function (e, i) {
      if (e.nodeName === 'STYLE') return;
      e.style.fontFamily = want[i];
      F.aliasIfScalable(e, want[i]);
    });
  }

  /* ---------- the window ---------- */

  /* moved is a tab dragged out of another window, with where to put its own window */
  function open(url, moved) {
    var id = 'browser:' + (++count), ui = null;
    var win = WM.open({
      id: id, app: 'browser', title: 'Citrouille Search', icon: I + 'search-browser16.png',
      width: moved ? moved.width : 640, height: moved ? moved.height : 460, minWidth: 320, minHeight: 220,
      x: moved ? moved.x : undefined, y: moved ? moved.y : undefined,
      onClose: function (w) {
        if (w.browser) w.browser.dismiss();
        open_ = open_.filter(function (x) { return x !== w.browser; });
        if (!open_.length && inet().adv && adv('Empty Temporary Internet Files folder when browser is closed')) clearCache();
      },
      build: function (body, w) { ui = build(body, w); w.browser = ui; open_.push(ui); ui.newTab(url, moved); }
    });
    win.accel = function (e) { return ui.key(e); };
    return win;
  }

  function build(body, win) {
    injectCss();
    var tabs = [], cur = null;
    var root = el('div', 'cs-root', body);
    var strip = el('div', 'cs-strip', root);
    var tabBox = el('div', 'cs-tabs', strip);
    var plus = el('button', 'cs-new', strip);
    plus.setAttribute('data-tip', 'New Tab');
    var tool = el('div', 'cs-tool', root);
    function button(cls, tip, fn) {
      var b = el('button', 'cs-btn ' + cls, tool);
      b.setAttribute('data-tip', tip);
      b.onclick = fn;
      return b;
    }
    var bBack = button('cs-back', 'Back', function () { step(-1); });
    var bFwd = button('cs-fwd', 'Forward', function () { step(1); });
    button('cs-reload', 'Refresh', function () { reload(); });
    var bar = el('div', 'cs-bar', tool);
    var addr = el('input', 'cs-addr', bar);
    addr.spellcheck = false;
    chromeType(addr);
    addr.setAttribute('aria-label', 'Address');
    var drop = el('button', 'cs-drop', bar);
    var more = el('button', 'cs-more', tool);
    more.setAttribute('data-tip', 'Menu');
    var pages = el('div', 'cs-pages', root);

    /* ----- the tabs ----- */
    /* moved: a tab from another window, which keeps its Back and Forward list */
    function newTab(url, moved) {
      var t = { hist: [], at: -1, title: '' };
      t.tab = el('div', 'cs-tab', tabBox);
      el('span', 'cs-end cs-left', t.tab);
      var mid = el('span', 'cs-mid', t.tab);
      el('span', 'cs-spin', mid);           /* takes the icon's place while a page loads */
      t.icon = el('img', 'cs-icon', mid); t.icon.alt = '';
      t.name = el('span', 'cs-name', mid);
      chromeType(t.name);
      var x = el('button', 'cs-x', mid);
      x.setAttribute('data-tip', 'Close Tab');
      el('span', 'cs-end cs-right', t.tab);
      t.page = el('div', 'cs-page', pages);
      if (window.ResizeObserver) new ResizeObserver(function () { fit(t); }).observe(pages);
      t.page.tabIndex = -1;
      t.cls = 'cs-doc' + (++docs);
      t.doc = el('div', 'cs-doc ' + t.cls, t.page);
      x.onclick = function (e) { e.stopPropagation(); closeTab(t); };
      t.tab.onmousedown = function (e) {
        if (e.target === x) return;
        if (e.button === 1) { e.preventDefault(); closeTab(t); return; }
        show(t);
        if (e.button === 0) { e.preventDefault(); drag(t, e); }
      };
      t.tab.oncontextmenu = function (e) {
        e.preventDefault(); e.stopPropagation();
        menuAt(e, [
          { label: '&New Tab', action: function () { newTab(); } },
          { label: '&Close Tab', action: function () { closeTab(t); } },
          { label: 'Close &Other Tabs', disabled: tabs.length < 2, action: function () {
            tabs.slice().forEach(function (o) { if (o !== t) closeTab(o); });
          } },
          '-',
          { label: '&Refresh', action: function () { show(t); reload(); } }
        ]);
      };
      listen(t);
      tabs.push(t);
      show(t);
      if (moved) {
        t.hist = moved.hist.slice();
        t.at = moved.at;
        render(t);
        t.page.scrollTop = moved.scroll;
        chrome();
      } else go(url === undefined || url === null ? homePage() : url);
      return t;
    }

    function order(list) {
      tabs = list;
      list.forEach(function (o) { tabBox.appendChild(o.tab); });
    }
    /* puts a tab where the pointer is along the strip */
    function place(t, x) {
      var others = tabs.filter(function (o) { return o !== t; }), i = 0;
      others.forEach(function (o) {
        var b = o.tab.getBoundingClientRect();
        if (x > b.left + b.width / 2) i++;
      });
      if (tabs.indexOf(t) !== i) { others.splice(i, 0, t); order(others); }
    }
    /* is the pointer on this window's strip, with nothing in front of it there? */
    function onStrip(x, y) {
      var e = document.elementFromPoint(x, y);
      return !!e && strip.contains(e);
    }
    /* a tab dragged here from another window */
    function take(state, x) {
      WM.focus(win);
      place(newTab(null, state), x);
    }

    /* A tab slid along the strip changes places with the others. Let go on another browser
       window's strip, it moves into that window; let go anywhere else away from the strip,
       it gets a window of its own where it was dropped (a window's only tab stays). Escape
       puts it back. */
    function drag(t, down) {
      var was = tabs.slice(), moving = false, away = false;
      function target(e) {
        return open_.filter(function (u) { return u !== mine && u.onStrip(e.clientX, e.clientY); })[0];
      }
      function move(e) {
        if (!moving && Math.abs(e.clientX - down.clientX) < 5 && Math.abs(e.clientY - down.clientY) < 5) return;
        moving = true;
        var r = strip.getBoundingClientRect(), m = r.height * 0.7;
        away = e.clientY < r.top - m || e.clientY > r.bottom + m || e.clientX < r.left - m || e.clientX > r.right + m;
        var other = target(e);
        t.tab.classList.toggle('away', !!other || (away && tabs.length > 1));
        if (!away && !other) place(t, e.clientX);
      }
      function end() {
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
        window.removeEventListener('keydown', key, true);
        t.tab.classList.remove('away');
      }
      function up(e) {
        if (e.button !== 0) return;
        end();
        if (!moving || tabs.indexOf(t) < 0) return;
        var other = target(e);
        if (!other && (!away || tabs.length < 2)) return;
        var p = point(e.clientX, e.clientY), full = win.maximized;
        var state = { hist: t.hist, at: t.at, scroll: t.page.scrollTop, x: p.x - 80, y: p.y - 30,
                      width: full ? 640 : win.el.offsetWidth, height: full ? 460 : win.el.offsetHeight };
        closeTab(t);                       /* which closes the window it was the only tab of */
        if (other) other.take(state, e.clientX);
        else open(null, state);
      }
      function key(e) {
        if (e.key !== 'Escape') return;
        e.preventDefault(); e.stopPropagation();
        end();
        order(was.filter(function (o) { return tabs.indexOf(o) >= 0; }));
      }
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
      window.addEventListener('keydown', key, true);
    }
    function closeTab(t) {
      var i = tabs.indexOf(t);
      if (i < 0) return;
      if (tabs.length === 1) { WM.close(win); return; }
      tabs.splice(i, 1);
      t.tab.remove(); t.page.remove();
      if (cur === t) show(tabs[Math.min(i, tabs.length - 1)]);
    }
    function show(t) {
      if (closeList) closeList();
      cur = t;
      tabs.forEach(function (o) {
        o.tab.classList.toggle('on', o === t);
        o.page.style.display = o === t ? '' : 'none';
      });
      fit(t);
      chrome();
    }
    /* the address, the arrows and the window's title follow the tab in front */
    function chrome() {
      if (!cur) return;
      var url = cur.hist[cur.at] || 'about:blank';
      addr.value = url === 'about:blank' ? '' : shown(url);
      bBack.disabled = cur.at <= 0;
      bFwd.disabled = cur.at >= cur.hist.length - 1;
      WM.setTitle(win, cur.title || 'Citrouille Search', true);
    }

    /* ----- moving about ----- */
    /* while a page loads, its tab turns a ring and reads "Loading..." until the page has a
       title to give */
    function busy(t, on) {
      t.tab.classList.toggle('busy', on);
      if (on) raw(t.name, LANG.t('Loading...'));
    }
    function render(t, keepScroll, instead) {
      if (closeList) closeList();
      var url = t.hist[t.at], p = instead || pageAt(url), top = t.page.scrollTop;
      t.turn = (t.turn || 0) + 1;     /* an answer for a page since left is not put up */
      t.loading = false;
      busy(t, false);
      if (p.search) {                 /* like a wiki page: the old one stays up meanwhile */
        if (!t.doc.firstChild) t.title = p.title;
        busy(t, true);
        searchPage(t, url, p.search, keepScroll ? top : 0);
        return;
      }
      /* a wiki page is fetched first: the page being left stays up until it is ready */
      if (p.wiki) {
        win.el && win.el.setAttribute('data-url', url);
        if (!t.doc.firstChild) t.title = p.title;
        busy(t, true);
        t.icon.referrerPolicy = 'no-referrer';
        t.icon.src = p.icon;
        t.icon.classList.add('site');
        t.iconPage = '';
        wikiPage(t, url, keepScroll ? top : 0);
        return;
      }
      t.wikiSource = '';
      t.title = url === 'about:blank' ? '' : p.title;
      /* the last page's font must not stay on the box the next page's style sheet styles */
      t.doc.removeAttribute('style');
      LANG.raw(function () { t.doc.innerHTML = scoped(p.html, t.cls) + (p.html ? '<style>' + ownStyle(t.cls) + '</style>' : ''); });
      t.page.style.scrollBehavior = adv('Use smooth scrolling') ? 'smooth' : '';
      t.doc.querySelectorAll('button').forEach(function (b) { b.classList.add('w2k'); });
      t.doc.querySelectorAll('input').forEach(function (i) {
        if (!/^(checkbox|radio|submit|button)$/.test(i.type)) i.classList.add('w2k');
        i.addEventListener('keydown', function (e) {
          e.stopPropagation();
          if (e.key === 'Enter' && i.form) { e.preventDefault(); submit(t, i.form); }
        });
      });
      if (p.own) ownPage(t, p.own);
      else machineFonts(t.doc);
      t.doc.style.height = p.external ? '100%' : '';
      if (p.external) outside(t, p.external, p.size);
      else t.fit = null;
      t.page.scrollTop = keepScroll ? top : 0;
      t.icon.referrerPolicy = 'no-referrer';
      t.icon.src = p.icon;
      t.icon.classList.toggle('site', /^https?:/.test(p.icon));
      t.iconPage = '';
      if (p.external) pageIcon(t, url);
      if (window.NETLINK && NETLINK.online() && !/^(about|file):/.test(url)) {
        NETLINK.fetched(p.external ? 20000 : p.html.length);
        if (!p.blocked && !p.failed && !p.external) cache(url, p.html);
      }
      var ask = p.blocked && t.doc.querySelector('[data-allow]');
      if (ask) ask.onclick = function (e) { e.preventDefault(); e.stopPropagation(); supervisor(url); };
      if (url === 'about:blank') t.name.textContent = 'New Tab'; else raw(t.name, p.title);
      if (url === 'about:blank') t.tab.removeAttribute('data-tip'); else LANG.raw(function () { t.tab.setAttribute('data-tip', p.title); });
      if (p.external && t.doc.querySelector('iframe')) busy(t, true);
      win.el && win.el.setAttribute('data-url', url);
    }
    /* History lists the pages by when they were last seen, with a box to narrow them;
       Favourites lists the kept pages, to be renamed, moved or removed */
    function ownPage(t, kind) {
      var doc = t.doc, u = SHELL._ui, history = kind === 'history';
      doc.textContent = '';
      var wrap = el('div', 'cs-own', doc);
      el('div', 'cs-ownhead', wrap, history ? 'History' : 'Favourites');
      var bar = el('div', 'cs-ownbar', wrap), find = null;
      if (history) {
        el('span', null, bar, 'Search history:');
        find = u.field('', 'sh-grow');
        find.addEventListener('keydown', function (e) { e.stopPropagation(); });
        find.oninput = draw;
        bar.appendChild(find);
        bar.appendChild(u.button('Clear History', function () { clearHistory(); draw(); }));
      }
      var body = el('div', null, wrap);
      function row(x, buttons) {
        var r = el('div', 'cs-ownrow', body);
        var pic = el('img', 'cs-ownicon', r);
        pic.alt = '';
        pic.referrerPolicy = 'no-referrer';
        pic.src = WEB.faviconFor(x.url);
        var text = el('div', 'cs-owntext', r);
        var a = el('a', null, text);
        raw(a, x.title || shown(x.url));
        a.setAttribute('href', x.url);
        raw(el('div', 'cs-ownurl', text), shown(x.url));
        buttons.forEach(function (b) {
          var btn = u.button(b[0], b[1]);
          btn.disabled = !!b[2];
          r.appendChild(btn);
        });
      }
      function draw() {
        body.textContent = '';
        var items = list(history ? KEY_HIST : KEY_FAV);
        if (history) {
          var words = find.value.trim().toLowerCase();
          var midnight = new Date().setHours(0, 0, 0, 0), group = null;
          items.filter(function (x) { return !words || (x.title + ' ' + x.url).toLowerCase().indexOf(words) >= 0; }).forEach(function (x) {
            var when = x.at >= midnight ? 'Today' : x.at >= midnight - 86400000 ? 'Yesterday' : 'Older';
            if (when !== group) { group = when; el('div', 'cs-ownday', body, when); }
            row(x, [['Delete', function () { store(KEY_HIST, list(KEY_HIST).filter(function (y) { return y.url !== x.url; })); draw(); }]]);
          });
          if (!body.firstChild) el('p', null, body, 'No pages in your history.');
          return;
        }
        items.forEach(function (x, i) {
          function move(d) {
            var rows = list(KEY_FAV), m = rows.splice(i, 1)[0];
            rows.splice(i + d, 0, m);
            store(KEY_FAV, rows);
            draw();
          }
          row(x, [['Rename', function () { rename(x, draw); }], ['Move Up', function () { move(-1); }, i === 0],
                  ['Move Down', function () { move(1); }, i === items.length - 1],
                  ['Delete', function () { store(KEY_FAV, list(KEY_FAV).filter(function (y) { return y.url !== x.url; })); draw(); }]]);
        });
        if (!items.length) el('p', null, body, 'You have no favourites.');
      }
      draw();
    }
    function rename(x, then) {
      var u = SHELL._ui;
      u.box('cs-rename', 'Rename', I + 'search-browser16.png', 340, 110, function (d, w) {
        var name = u.field(x.title, 'sh-grow');
        d.appendChild(u.row(u.text('Name:'), name));
        function ok() {
          var rows = list(KEY_FAV);
          rows.forEach(function (y) { if (y.url === x.url) y.title = name.value.trim() || y.title; });
          store(KEY_FAV, rows);
          WM.close(w);
          then();
        }
        name.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok(); });
        d.appendChild(u.btnRow(u.button('OK', ok), u.button('Cancel', function () { WM.close(w); })));
        setTimeout(function () { name.focus(); name.select(); }, 0);
      });
    }

    /* Another site's scroll bar cannot be restyled, so it is never let appear. A page measured
       beforehand (tools/measure-sites.mjs) gets a frame as big as itself, which the machine's
       bar scrolls; one of a fixed width wider than the window is shrunk to fit it, as far as
       half size. A page not measured, such as one a link inside the frame led to, has its own
       upright bar pushed out of sight past the right edge, and scrolls with the wheel and the
       arrow keys. Only that bar's own width is pushed out, and nothing at the bottom, so no
       part of the page is hidden. */
    /* the room the real browser's own scroll bar takes, in the machine's pixels: none for a
       bar that floats over the page */
    function barWidth() {
      var f = document.createElement('iframe');
      f.style.cssText = 'position:absolute;left:-400px;top:0;width:100px;height:100px;border:0';
      document.body.appendChild(f);
      var doc = f.contentDocument, w = 0;
      if (doc && doc.body) {
        doc.body.style.cssText = 'margin:0;height:400px';
        w = Math.max(0, f.clientWidth - doc.documentElement.clientWidth);
      }
      f.remove();
      return w;
    }
    function fit(t) {
      var o = t.fit;
      if (!o || !t.page.clientWidth) return;
      var box = o.box, f = o.frame, s = box.style;
      if (o.size) {
        s.height = Math.ceil(o.size.tall * scale()) + 'px';   /* so the page's own bar is up before measuring */
        var view = t.page.clientWidth;
        /* a relayed page is let go only when the window itself changes width: a scroll bar
           coming or going, which holding it can cause, would let it go for ever */
        var span = o.relayed ? t.page.offsetWidth : view;
        if (o.view !== span) {
          o.view = span;
          if (o.measure) o.measure();
          /* a relayed page held wide is let go, to say its width at the new window's */
          else if (o.held) { hold(o, 0); o.size.min = 400; }
        }
        /* z is in the page's own pixels, wide and high in the screen's */
        var z = o.size, k = scale(), room = inside(view), wide = view, high = z.tall;
        /* a page is never scaled: one that will not go as narrow as the window keeps its
           width, and the window scrolls across it */
        if (z.min > room + 4) wide = Math.round(z.min * k);
        else if (room < 618) high = Math.round(z.narrowTall + (z.tall - z.narrowTall) * Math.max(0, room - 400) / 218);
        /* a size measured ahead of time gets some room to spare; one the page has just
           given is used as it is, or a long page would end in a blank stretch */
        if (!z.exact) high = Math.round(high * 1.03) + 24;
        /* at least the window's height, less the bar a wider page brings (not up yet, so
           clientHeight would still count its room, and a second bar would come with it) */
        high = Math.max(Math.ceil(high * k), t.page.offsetHeight - (wide > view ? 16 : 0));
        s.width = wide + 'px';
        s.height = high + 'px';
        size(f, wide, high);
        if (o.relayed && wide > view && o.held !== room) hold(o, room);
      } else {
        s.width = '100%';
        s.height = '100%';
        /* a frame that will say its own size starts at the window's width exactly; any other
           has its own bar pushed out of sight */
        size(f, o.relayed || o.own ? '100%' : 'calc(100% + ' + barWidth() * scale() + 'px)', '100%');
      }
    }

    /* As in any browser, text wraps at the window even where something wider makes the page
       scroll across: a relayed page in a frame held wide is told the window's width */
    function hold(o, width) {
      o.held = width;
      if (o.frame.contentWindow) o.frame.contentWindow.postMessage({ c2k: 'hold', width: width }, '*');
    }

    /* A real site is shown in a frame of its own, which may run its scripts but not leave
       the frame. A page served over https may not frame a plain http one, so that says so. */
    function outside(t, address, size) {
      var u, through = relay();
      try { u = new URL(address); } catch (e) { return; }
      if (!through && u.origin === location.origin) return;
      if (!through && location.protocol === 'https:' && u.protocol === 'http:') {
        LANG.raw(function () {
          t.doc.innerHTML = '<div style="padding:12px"><h3 style="margin:0 0 8px">The page cannot be displayed</h3>' +
            '<p>This site is only available over plain http, which this window cannot show.</p><p class="cs-real"></p></div>';
          t.doc.querySelector('.cs-real').textContent = address;
        });
        return;
      }
      var f = document.createElement('iframe');
      f.className = 'cs-frame';
      /* relayed pages all come from the relay, so none is given its origin: each is kept
         apart from the others */
      f.setAttribute('sandbox', through ? 'allow-scripts allow-forms' : 'allow-scripts allow-same-origin allow-forms');
      f.setAttribute('referrerpolicy', 'no-referrer');
      f.src = through ? through + '/p/' + address : address;
      var box = document.createElement('div');
      box.className = 'cs-box';
      box.appendChild(f);
      t.doc.appendChild(box);
      t.fit = { box: box, frame: f, size: size, loads: 0, relayed: !!through };
      f.addEventListener('mouseenter', function () { pointers(t); });
      /* a second load is a link followed inside the frame, to a page of a size not known */
      f.addEventListener('load', function () {
        if (t.fit && t.fit.frame === f) { busy(t, false); raw(t.name, t.title); }
        if (t.fit && t.fit.frame === f && !t.fit.relayed && ++t.fit.loads > 1 && t.fit.size) { t.fit.size = null; fit(t); t.page.scrollTop = 0; }
      });
      fit(t);
    }

    /* a page of search results, once the wiki has answered (or not) */
    function searchPage(t, url, asked, top) {
      var turn = t.turn, words = asked.words;
      t.loading = true;
      function put(wiki) {
        if (t.turn !== turn) return;
        var got = WEB.search(words, asked.page, wiki);
        render(t, false, { title: got.title, html: got.html, icon: WEB.faviconFor(url) });
        t.page.scrollTop = top;
        remember(url, got.title);
        if (cur === t) chrome();
      }
      WIKI.search(words, function (wiki) {
        if (t.turn !== turn) return;
        WIKI.describe(unsummed(words, asked.page, wiki), function () { put(wiki); });
      }, function () { put(); });
    }

    /* the wiki's pages: fetched, drawn out of sight in a frame holding the browser's own
       copy, then put in the old page's place */
    function wikiPage(t, url, top) {
      var turn = t.turn;
      t.loading = true;
      WIKI.load(url, function (got) {
        if (t.turn !== turn) return;
        if (got.goto) {                       /* a search that found its page, a random page */
          t.hist[t.at] = got.goto;
          render(t);
          if (cur === t) chrome();
          return;
        }
        var f = document.createElement('iframe'), box = document.createElement('div');
        f.className = 'cs-frame';
        size(f, t.page.clientWidth || '100%', null);
        box.className = 'cs-box';
        box.style.cssText = 'height:0;visibility:hidden';
        box.appendChild(f);
        f.addEventListener('load', function () {
          if (t.turn !== turn) { box.remove(); return; }
          if (!t.loading) return;
          t.loading = false;
          busy(t, false);
          while (t.doc.firstChild !== box) t.doc.removeChild(t.doc.firstChild);
          while (box.nextSibling) t.doc.removeChild(box.nextSibling);
          box.style.cssText = '';
          t.doc.removeAttribute('style');
          t.doc.style.height = '100%';
          t.page.scrollTop = 0;
          t.title = got.title;
          raw(t.name, got.title);
          LANG.raw(function () { t.tab.setAttribute('data-tip', got.title); });
          t.wikiSource = got.doc;
          remember(url, got.title);
          WEB.keepIcon(url, WIKI.icon(url));
          if (window.NETLINK && NETLINK.online()) NETLINK.fetched(got.doc.length);
          t.fit = { box: box, frame: f, size: null, own: true };
          fit(t);
          wikiShown(t, f, got, top);
          if (cur === t) chrome();
        });
        f.srcdoc = got.doc;
        t.doc.appendChild(box);
      }, function () {
        if (t.turn !== turn) return;
        var no = errorPage();
        render(t, false, { title: no.title, html: no.html, icon: 'assets/icons/file16.png', failed: true });
        if (cur === t) chrome();
      });
    }

    /* A page from the internet may not load pictures from the computer it is shown on, where the
       emulator may be running (Firefox refuses outright), so a pointer's address is replaced by
       the picture itself. Each is read once; the pointers are handed in again when it arrives. */
    function carried(cursor) {
      return cursor.replace(/url\("(?!data:)([^"]+)"\)/g, function (all, address) {
        if (cursorData[address] === undefined) readCursor(address);
        return cursorData[address] ? 'url("' + cursorData[address] + '")' : all;
      });
    }
    function readCursor(address) {
      cursorData[address] = '';                 /* on its way; stays so if it cannot be read */
      var x = new XMLHttpRequest();
      x.open('GET', address);
      x.responseType = 'blob';
      x.onload = function () {
        if (x.status !== 200 || !x.response) return;
        var r = new FileReader();
        r.onload = function () {
          cursorData[address] = r.result;
          if (cur) pointers(cur);
        };
        r.readAsDataURL(x.response);
      };
      try { x.send(); } catch (e) { }           /* from file:// there is nothing to ask */
    }

    /* A frame's page does not take the machine's pointers by itself. The ones in force (the
       scheme's, at the screen's scale) are read off the browser's own page and handed in:
       when the page arrives and whenever the pointer comes over it. */
    function pointerCss(t) {
      var a = el('a', '', t.doc), i = el('input', '', t.doc);
      a.href = '#';
      var arrow = getComputedStyle(t.page).cursor, hand = getComputedStyle(a).cursor, text = getComputedStyle(i).cursor;
      a.remove(); i.remove();
      if (!/^url/.test(arrow)) return '';       /* a scheme the machine draws itself */
      arrow = carried(arrow); hand = carried(hand); text = carried(text);
      return '*{cursor:' + arrow + ' !important}a[href],a[href] *,area[href],label[for],summary{cursor:' + hand + ' !important}' +
        'input,textarea{cursor:' + text + ' !important}input[type=button],input[type=submit],input[type=reset],' +
        'input[type=checkbox],input[type=radio],input[type=image],input[type=file]{cursor:' + arrow + ' !important}';
    }
    function pointers(t) {
      var o = t.fit;
      if (!o || cur !== t) return;
      if (o.relayed) { if (o.frame.contentWindow) o.frame.contentWindow.postMessage({ c2k: 'cursors', css: pointerCss(t) }, '*'); return; }
      var d = o.own && o.frame.contentDocument;
      if (!d || !d.head) return;
      var s = d.getElementById('c2k-pointers') || d.head.appendChild(d.createElement('style'));
      s.id = 'c2k-pointers';
      s.textContent = pointerCss(t);
    }

    /* sizes the frame to its page and takes its clicks, which do not reach the browser's own */
    function wikiShown(t, f, got, top) {
      var d = f.contentDocument, view = f.contentWindow;
      if (!d || !d.body || !t.fit || t.fit.frame !== f) return;
      function measure() {
        if (!t.fit || t.fit.frame !== f || !d.body) return;
        var page = inside(t.page.clientWidth), b = d.body, root = d.documentElement, held = f.style.width;
        /* laid out at the window's width, so text wraps there; what is still wider runs off */
        f.style.width = page + 'px';
        root.style.width = '';
        var w = root.scrollWidth;
        root.style.width = page + 'px';
        /* the height at the width the frame will have: the style sheets go by that */
        if (w > page + 4) f.style.width = w + 'px';
        var h = Math.ceil(Math.max(b.getBoundingClientRect().bottom, b.offsetTop + b.scrollHeight) +
          (parseFloat(view.getComputedStyle(b).marginBottom) || 0));
        f.style.width = held;
        var was = t.fit.size;
        var size = { min: w > page + 4 ? w : 400, tall: h, narrowTall: h, exact: true };
        if (was && was.tall === size.tall && was.min === size.min) return;
        t.fit.size = size;
        fit(t);
      }
      function anchor(name) {
        var e = name ? d.getElementById(name) : d.body;
        if (!e) return;
        t.page.scrollTop = name ? Math.round(e.getBoundingClientRect().top * scale()) : 0;
      }
      t.fit.measure = measure;                 /* asked again when the window's width changes */
      measure();
      pointers(t);
      f.addEventListener('mouseenter', function () { pointers(t); });
      d.addEventListener('load', measure, true);        /* each picture as it arrives */
      t.page.scrollTop = top;
      if (got.hash && !top) anchor(got.hash.replace(/ /g, '_'));
      function linkOf(e) { return e.target.closest ? e.target.closest('a[href]') : e.target.parentNode.closest('a[href]'); }
      function taken(e) {
        var a = linkOf(e);
        if (!a) return;
        e.preventDefault();
        var href = a.getAttribute('href');
        if (href.charAt(0) !== '#') follow(t, href, e.ctrlKey || e.button === 1);
        else { try { anchor(decodeURIComponent(href.slice(1))); } catch (x) { anchor(href.slice(1)); } }
      }
      d.addEventListener('click', taken);
      d.addEventListener('auxclick', function (e) { if (e.button === 1) taken(e); });
      d.addEventListener('mousedown', function (e) { pressed(t); if (e.button === 1) e.preventDefault(); });
      d.addEventListener('submit', function (e) { e.preventDefault(); go(WIKI.formAddress(e.target, e.submitter), t); });
      d.addEventListener('mousedown', function (e) {
        var s = e.target.closest && e.target.closest('select');
        if (!s || e.button || s.disabled || s.multiple || s.size > 1) return;
        e.preventDefault();
        var b = s.getBoundingClientRect();
        frameList(t, { x: b.left, y: b.top, w: b.width, h: b.height }, Array.prototype.map.call(s.options, function (o) {
          return { text: o.label || o.text, off: o.disabled, group: '' };
        }), s.selectedIndex, function (i) { s.selectedIndex = i; });
      });
      d.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        var r = f.getBoundingClientRect(), k = r.width / f.offsetWidth;   /* the zoom and the screen's scale */
        pageMenu(t, whatIs(e.target), { clientX: r.left + e.clientX * k, clientY: r.top + e.clientY * k });
      });
    }

    /* a right click in a relayed page. What it says it is on is the page's word: only web
       addresses are taken, and nothing is saved without the Save As box */
    function relayedMenu(t, data) {
      var f = t.fit.frame, r = f.getBoundingClientRect(), k = r.width / f.offsetWidth;
      var href = String(data.href || ''), m = data.media, media = null;
      if (href.indexOf(relay() + '/') === 0) href = href.slice(relay().length).replace(/^\/[pf]\//, '');
      if (!/^https?:[/][/]/i.test(href)) href = '';
      if (m && /^(picture|video|audio)$/.test(m.kind) && /^(https?:[/][/]|data:(image|audio|video)[/])/i.test(m.src)) {
        media = { kind: m.kind, src: String(m.src) };
      }
      t.page.focus();                 /* so that the keyboard is the menu's */
      pageMenu(t, { href: href, media: media }, { clientX: r.left + (+data.x || 0) * k, clientY: r.top + (+data.y || 0) * k });
    }

    /* A frame's own drop-down list is drawn by the computer the emulator runs on, with that
       computer's pointer, so the machine's list is opened in its place, as shell.js's combo()
       draws it. box is the field's, as the frame's page measures it; items [{ text, off,
       group }]; chosen gets the number of the one picked */
    var closeList = null;
    function frameList(t, box, items, at, chosen) {
      if (closeList) closeList();
      var f = t.fit.frame, r = f.getBoundingClientRect(), k = r.width / f.offsetWidth;
      var above = point(r.left + box.x * k, r.top + box.y * k);
      var below = point(r.left + (box.x + box.w) * k, r.top + (box.y + box.h) * k);
      var pop = el('div', 'sh-pop', document.getElementById('screen')), picked = null, group = '';
      LANG.raw(function () {            /* the page's own words: never translated */
        items.forEach(function (item, i) {
          if (item.group !== group) {
            group = item.group;
            if (group) el('div', 'sh-popopt sh-bold', pop).textContent = group;
          }
          var row = el('div', 'sh-popopt' + (i === at ? ' sel' : ''), pop);
          row.textContent = item.text || '\u00a0';
          if (group) row.style.paddingLeft = '12px';
          if (i === at) picked = row;
          if (item.off) { row.style.color = 'var(--shadow, #808080)'; row.onmousedown = function (e) { e.preventDefault(); }; return; }
          row.onmouseenter = function () {
            Array.prototype.forEach.call(pop.querySelectorAll('.sel'), function (x) { x.classList.remove('sel'); });
            row.classList.add('sel');
          };
          row.onmousedown = function (e) { e.preventDefault(); closeList(); chosen(i); };
        });
      });
      pop.style.left = above.x + 'px';
      pop.style.minWidth = Math.max(20, below.x - above.x - 2) + 'px';
      /* under the field, or over it where the screen has no room under */
      pop.style.top = (below.y + pop.offsetHeight > SCREEN.h && above.y > pop.offsetHeight ? above.y - pop.offsetHeight : below.y) + 'px';
      if (picked && picked.offsetTop + picked.offsetHeight > pop.clientHeight) pop.scrollTop = picked.offsetTop;
      function outside(e) { if (!pop.contains(SCROLLBARS.owner(e.target))) closeList(); }
      function close() {
        pop.remove();
        document.removeEventListener('mousedown', outside, true);
        t.page.removeEventListener('scroll', close);
        closeList = null;
      }
      closeList = pop._close = close;           /* Escape shuts it too (main.js) */
      document.addEventListener('mousedown', outside, true);
      t.page.addEventListener('scroll', close);
    }
    function relayedList(t, data) {
      var frame = t.fit.frame.contentWindow;
      if (!Array.isArray(data.items) || !data.items.length) return;
      var items = data.items.slice(0, 1000).map(function (i) {
        return { text: String(i && i.text || '').slice(0, 200), off: !!(i && i.off), group: String(i && i.group || '').slice(0, 200) };
      });
      frameList(t, { x: +data.x || 0, y: +data.y || 0, w: +data.w || 0, h: +data.h || 0 }, items, +data.at, function (i) {
        frame.postMessage({ c2k: 'pick', at: i }, '*');
      });
    }

    /* what a relayed page says of itself: a new address goes into the tab's list as a link
       followed, and the frame takes the page's size */
    function heard(source, data) {
      var t = tabs.filter(function (x) { return x.fit && x.fit.relayed && x.fit.frame.contentWindow === source; })[0];
      if (!t) return false;
      if (data.c2k === 'down') { if (cur === t && t.page.clientWidth) pressed(t); return true; }
      if (data.c2k === 'menu') { if (cur === t && t.page.clientWidth) relayedMenu(t, data); return true; }
      if (data.c2k === 'list') { if (cur === t && t.page.clientWidth) relayedList(t, data); return true; }
      /* a link middle clicked (or with Ctrl or Shift): a tab of this browser, behind this one */
      if (data.c2k === 'open' && data.tab) {
        var aside = String(data.href);
        if (aside.indexOf(relay() + '/') === 0) aside = aside.slice(relay().length).replace(/^\/[pf]\//, '');
        if (cur === t && t.page.clientWidth && /^https?:\/\/[^\s"<>]+$/i.test(aside)) follow(t, aside, true);
        return true;
      }
      if (t.loading) return true;
      /* a link to a frame that no page here has: it opens in the tab */
      if (data.c2k === 'open') {
        var to = /\/[pf]\/(https?:\/\/[^\s"<>]+)$/i.exec(String(data.href));
        if (to && String(data.href).indexOf(relay() + '/') === 0) go(to[1], t);
        return true;
      }               /* the page being left has nothing more to say */
      /* a link followed inside the frame: the next page is on its way */
      if (data.c2k === 'leaving') { busy(t, true); return true; }
      if (data.c2k === 'anchor') { t.page.scrollTop = Math.max(0, Math.round((+data.top || 0) * scale())); return true; }
      var url = String(data.url);
      if (!/^(page|fail)$/.test(data.c2k) || !/^https?:\/\/[^\s"<>]+$/i.test(url)) return true;
      /* a link from another site to the wiki: the relay may not show it, the browser can */
      var wiki = window.WIKI && WIKI.match(url);
      if (wiki) url = WIKI.canon(url);
      var title = String(data.title || '').slice(0, 120) || bare(url);
      var known = WEB.site(url);
      if (known) url = known.url;
      if (bare(t.hist[t.at]) !== bare(url)) {
        t.hist = t.hist.slice(0, t.at + 1);
        t.hist.push(url);
        t.at = t.hist.length - 1;
        t.page.scrollTop = 0;
      }
      /* the relay could not show it: the browser's own error page takes its place */
      if (wiki) { render(t); if (cur === t) chrome(); return true; }
      if (data.c2k === 'fail') {
        var no = errorPage();
        render(t, false, { title: no.title, html: no.html, icon: 'assets/icons/file16.png', failed: true });
        if (cur === t) chrome();
        return true;
      }
      raw(t.name, title);
      if (t.title !== title) {
        t.title = title;
        LANG.raw(function () { t.tab.setAttribute('data-tip', title); });
        remember(url, title);
      }
      pageIcon(t, url, typeof data.icon === 'string' && data.icon.length < 2000 ? data.icon : '');
      pointers(t);
      /* whether this page is holding its text to the window: word sent before it arrived, or to
         the page it replaced, never reached it, and is sent again */
      if (typeof data.held === 'number') t.fit.held = data.held;
      var w = Math.max(400, Math.min(2000, +data.width || 0)), h = Math.max(100, Math.min(30000, +data.height || 0));
      var view = inside(t.page.clientWidth), was = t.fit.size;
      /* after a change of width, a frame already held wide must not grow on its own width */
      if (data.resized && was && was.min > view + 4 && w > was.min) w = was.min;
      t.fit.size = { min: w > view + 4 ? w : 400, tall: h, narrowTall: h, exact: true };
      fit(t);
      if (cur === t) chrome();
      return true;
    }

    /* a real site's icon: the usual file at its root, and the one the page names where the
       relay says which; the named one wins if both load */
    function pageIcon(t, url, named) {
      if (t.iconPage !== url) {
        t.iconPage = url;
        t.iconRank = 0;
        t.iconAsked = [];
        t.icon.referrerPolicy = 'no-referrer';
        t.icon.src = WEB.faviconFor(url);
        t.icon.classList.toggle('site', !/^assets\//.test(t.icon.getAttribute('src')));
        try { siteIcon(t, url, new URL('/favicon.ico', url).href, 1); } catch (e) { }
      }
      if (named) siteIcon(t, url, named, 2);
    }

    /* puts an icon on the tab once it has loaded, and keeps it for the lists; one that does
       not load leaves the tab as it was */
    function siteIcon(t, page, icon, rank) {
      if (t.iconAsked.indexOf(icon) >= 0 || !/^(https?:|data:image\/)/i.test(icon)) return;
      t.iconAsked.push(icon);
      var im = new Image();
      im.referrerPolicy = 'no-referrer';
      im.onload = function () {
        /* some sites give a blank dot of a pixel or two for an icon (a drawing with no size
           of its own measures nothing, and is kept) */
        if (t.iconPage !== page || rank < t.iconRank || (im.naturalWidth > 0 && im.naturalWidth < 8)) return;
        t.iconRank = rank;
        t.icon.referrerPolicy = 'no-referrer';
        t.icon.src = icon;
        t.icon.classList.add('site');
        WEB.keepIcon(page, icon);
      };
      im.src = icon;
    }

    function go(url, t) {
      t = t || cur;
      if (t.hist[t.at] === url) { render(t, true); chrome(); return; }
      t.hist = t.hist.slice(0, t.at + 1);
      t.hist.push(url);
      t.at = t.hist.length - 1;
      render(t);
      if (!t.loading) remember(url, t.title);     /* a page still coming is remembered as it arrives */
      chrome();
    }
    function step(d) {
      var n = cur.at + d;
      if (n < 0 || n >= cur.hist.length) return;
      cur.at = n;
      render(cur);
      chrome();
    }
    function reload() { render(cur, true); chrome(); }
    function submit(t, form) {
      var q = form.querySelector('[name=q]');
      if (q && q.value.trim()) go(HOME + '/search?q=' + encodeURIComponent(q.value.trim()), t);
    }
    /* a link in a page, as it is written: a page of the web, or an anchor in this one */
    function follow(t, href, inNew) {
      if (!href || href.charAt(0) === '#') return;
      var url = resolveTyped(href);
      if (inNew) { var was = cur; newTab(url); show(was); } else go(url, t);
    }
    function listen(t) {
      t.doc.addEventListener('click', function (e) {
        var a = e.target.closest('a[href]');
        if (a) { e.preventDefault(); follow(t, a.getAttribute('href'), e.ctrlKey); return; }
        /* Surprise Me: the page the words find first, or any page when there are none */
        var lucky = e.target.closest('[data-lucky]');
        if (lucky) {
          e.preventDefault();
          var q = t.doc.querySelector('[name=q]'), words = q ? q.value.trim() : '';
          var to = words ? WEB.best(words) || HOME + '/search?q=' + encodeURIComponent(words) : WEB.anyPage();
          if (to) go(to, t);
          return;
        }
        var b = e.target.closest('button, input[type=submit]');
        if (b && b.form && b.type === 'submit') { e.preventDefault(); submit(t, b.form); }
      });
      t.doc.addEventListener('submit', function (e) { e.preventDefault(); submit(t, e.target); });
      t.doc.addEventListener('mousedown', function (e) { if (e.button === 1) e.preventDefault(); });
      t.doc.addEventListener('auxclick', function (e) {
        var a = e.target.closest('a[href]');
        if (a && e.button === 1) { e.preventDefault(); follow(t, a.getAttribute('href'), true); }
      });
      t.page.addEventListener('contextmenu', function (e) {
        if (e.target.closest('input')) return;
        e.preventDefault(); e.stopPropagation();
        pageMenu(t, whatIs(e.target), e);
      });
    }
    /* what a right click is on: a link, and a picture, sound or video */
    function whatIs(node) {
      if (!node.closest) node = node.parentNode;
      var a = node.closest('a[href]'), tag = String(node.tagName).toUpperCase();
      var kind = { IMG: 'picture', VIDEO: 'video', AUDIO: 'audio' }[tag];
      return { href: a ? a.getAttribute('href') : '', media: kind ? { kind: kind, src: node.currentSrc || node.src } : null };
    }
    /* a mouse button pressed inside a page's frame, which the machine does not hear: menus
       close and the window comes forward as for any other press */
    function pressed(t) {
      ['mousedown', 'mouseup'].forEach(function (type) { t.page.dispatchEvent(new MouseEvent(type, { bubbles: true })); });
    }
    function pageMenu(t, on, e) {
      var items = [], href = on.href, media = on.media;
      if (href) {
        items = [
          { label: '&Open', bold: true, action: function () { follow(t, href); } },
          { label: 'Open in New &Tab', action: function () { follow(t, href, true); } }
        ];
        if (LINKED.test(href) && !(window.WIKI && WIKI.match(href))) {
          items.push({ label: 'Save Tar&get As...', action: function () { saveFile(new URL(href, location.href).href); } });
        }
        items.push('-');
      }
      if (media && media.src) {
        items.push({ label: { picture: 'Save &Picture As...', video: 'Save Vi&deo As...', audio: 'Save A&udio As...' }[media.kind],
                     action: function () { saveFile(media.src); } }, '-');
      }
      menuAt(e, items.concat([
        { label: '&Back', disabled: t.at <= 0, action: function () { step(-1); } },
        { label: 'Fo&rward', disabled: t.at >= t.hist.length - 1, action: function () { step(1); } },
        { label: 'Re&fresh', action: reload },
        '-',
        { label: 'Add to F&avourites...', action: addFavourite },
        { label: '&View Source', action: viewSource }
      ]));
    }

    /* the supervisor password lets a blocked site through */
    function supervisor(url) {
      var u = SHELL._ui;
      u.box('cs-advisor', 'Content Advisor', I + 'search-browser16.png', 340, 130, function (d, w) {
        d.appendChild(u.text('Supervisor password:'));
        var pass = u.field('', 'sh-grow');
        pass.type = 'password';
        d.appendChild(pass);
        function ok() {
          var right = pass.value === (inet().adPass || '');
          WM.close(w);
          if (right) { allowed[hostOf(url)] = true; reload(); }
          else APPS.dialog.error('Content Advisor', 'The password you typed is incorrect.');
        }
        pass.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok(); });
        d.appendChild(u.btnRow(u.button('OK', ok), u.button('Cancel', function () { WM.close(w); })));
        setTimeout(function () { pass.focus(); }, 0);
      });
    }

    /* ----- the menus ----- */
    function point(x, y) {
      var r = document.getElementById('screen').getBoundingClientRect(), k = WM.screenScale();
      return { x: Math.round((x - r.left) / k), y: Math.round((y - r.top) / k) };
    }
    function menuAt(e, items) { var p = point(e.clientX, e.clientY); Menu.show(p.x, p.y, items); }
    function under(b, items) { var r = b.getBoundingClientRect(), p = point(r.left, r.bottom); Menu.show(p.x, p.y, items); }
    function pageItems(rows) {
      return rows.map(function (x) {
        return { label: x.title || shown(x.url), keep: true, icon: WEB.faviconFor(x.url), action: function () { go(x.url); } };
      });
    }
    function menu() {
      var fav = list(KEY_FAV), hist = list(KEY_HIST);
      return [
        { label: '&New Tab', action: function () { newTab(); } },
        { label: 'New &Window', action: function () { APPS.run('browser'); } },
        { label: '&Close Tab', action: function () { closeTab(cur); } },
        '-',
        { label: '&Home', ctx: 'cs', key: 'Alt+Home', action: function () { go(homePage()); } },
        { label: 'F&avourites', ctx: 'cs', items: [{ label: '&Add to Favourites...', action: addFavourite },
                                        { label: '&Remove from Favourites', disabled: !isFavourite(), action: removeFavourite },
                                        { label: '&Organise Favourites...', action: function () { go('about:favourites'); } }]
            .concat(fav.length ? ['-'].concat(pageItems(fav)) : []) },
        { label: 'H&istory', items: (hist.length ? pageItems(hist.slice(0, 12)).concat(['-']) : [])
            .concat([{ label: '&Show All History', action: function () { go('about:history'); } },
                     { label: '&Clear History', disabled: !hist.length, action: clearHistory }]) },
        '-',
        { label: '&Zoom', items: ZOOMS.map(function (z) {
          return { label: z + '%', keep: true, checked: zoom() === z, action: function () { zoomTo(z); } };
        }) },
        { label: 'View So&urce', action: viewSource },
        { label: 'Internet &Options...', action: function () { APPS.run('cpl-inet'); } },
        '-',
        { label: '&Help Topics', key: 'F1', action: function () { APPS.helpTopics('browser'); } },
        { label: 'A&bout Citrouille Search', action: function () {
          APPS.dialog.quiet('About Citrouille Search', 'Citrouille Search\nCitrouille Tarte 2000',
                            { icon: I + 'search-browser16.png', symbol: I + 'search-browser32.png' });
        } },
        { label: 'E&xit', action: function () { WM.close(win); } }
      ];
    }
    /* every window's pages are sized again */
    function zoomTo(z) {
      try { localStorage.setItem(KEY_ZOOM, z); } catch (e) { }
      open_.forEach(function (u) { u.rezoom(); });
    }
    function isFavourite() {
      var url = cur.hist[cur.at];
      return list(KEY_FAV).some(function (x) { return x.url === url; });
    }
    function removeFavourite() {
      var url = cur.hist[cur.at];
      store(KEY_FAV, list(KEY_FAV).filter(function (x) { return x.url !== url; }));
    }
    function addFavourite() {
      var url = cur.hist[cur.at], u = SHELL._ui;
      if (!url || url === 'about:blank') return;
      var title = cur.title;
      u.box('cs-fav', 'Add Favourite', I + 'search-browser16.png', 360, 130, function (d, w) {
        d.appendChild(u.text('Citrouille Search will add this page to your Favourites list.'));
        var name = u.field('', 'sh-grow');
        name.value = title;
        d.appendChild(u.row(u.text('Name:'), name));
        function ok() {
          var rows = list(KEY_FAV).filter(function (x) { return x.url !== url; });
          rows.push({ url: url, title: name.value.trim() || title });
          store(KEY_FAV, rows);
          WM.close(w);
        }
        name.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok(); });
        d.appendChild(u.btnRow(u.button('OK', ok), u.button('Cancel', function () { WM.close(w); })));
        setTimeout(function () { name.focus(); name.select(); }, 0);
      });
    }
    /* the page's HTML in Notepad, as a document that has not been saved */
    function viewSource() {
      var url = cur.hist[cur.at], at = pageAt(url), html = at.wiki ? cur.wikiSource : at.external ? '<!-- ' + url + ' is another computer\'s page; its source cannot be read from here. -->' : at.html;
      var name = (bare(url).split(/[\/?]/).filter(Boolean).pop() || 'page').replace(/[\\\/:*?"<>|]/g, '_') + '.htm';
      var f = FS.file(name, 'htm', 1, html);
      f.body = html;
      APPS.run('notepad', f, null);
    }

    /* ----- the toolbar ----- */
    plus.onclick = function () { newTab(); addr.focus(); };
    more.onclick = function () { under(more, menu()); };
    drop.onclick = function () {
      var rows = list(KEY_HIST).slice(0, 10);
      if (!rows.length) return;
      under(bar, rows.map(function (x) {
        return { label: shown(x.url), keep: true, icon: WEB.faviconFor(x.url), action: function () { go(x.url); } };
      }));
    };
    addr.addEventListener('focus', function () { setTimeout(function () { addr.select(); }, 0); });
    /* inline AutoComplete: the rest of an address been to before, selected after what is typed */
    addr.addEventListener('input', function (e) {
      if (!adv('Use inline AutoComplete') || !/^insert/.test(e.inputType || '')) return;
      var typed = addr.value, low = typed.toLowerCase();
      if (!typed || addr.selectionStart !== typed.length) return;
      var hit = list(KEY_HIST).map(function (x) { return x.url; }).filter(function (u) { return u.toLowerCase().indexOf(low) === 0; })[0];
      if (!hit) return;
      addr.value = typed + hit.slice(typed.length);
      addr.setSelectionRange(typed.length, addr.value.length);
    });
    addr.addEventListener('keydown', function (e) {
      e.stopPropagation();
      if (e.key === 'Enter' && addr.value.trim()) { go(resolveTyped(addr.value)); cur.page.focus(); }
      else if (e.key === 'Escape') { chrome(); addr.select(); }
    });

    function key(e) {
      if (e.altKey && e.key === 'ArrowLeft') { step(-1); return true; }
      if (e.altKey && e.key === 'ArrowRight') { step(1); return true; }
      if (e.altKey && e.key === 'Home') { go(homePage()); return true; }
      if (e.key === 'F5') { reload(); return true; }
      if (e.key === 'F6' || (e.altKey && (e.key === 'd' || e.key === 'D'))) { addr.focus(); addr.select(); return true; }
      if (e.key === 'F1') { APPS.helpTopics('browser'); return true; }
      return false;
    }

    var mine = {
      newTab: newTab, key: key, onStrip: onStrip, take: take, heard: heard,
      dismiss: function () { if (closeList) closeList(); },
      /* Internet Options has been applied: every tab is drawn again */
      redraw: function () { tabs.forEach(function (t) { render(t, true); }); chrome(); },
      rezoom: function () {
        tabs.forEach(function (t) {
          if (!t.fit) return;
          t.fit.view = null;                         /* measured and sized as for a new width */
          if (t.fit.relayed) { hold(t.fit, 0); if (t.fit.size) t.fit.size.min = 400; }
          fit(t);
        });
      },
      go: function (url) { go(url); },
      /* what the checks read */
      info: function () {
        return { url: cur.hist[cur.at], title: cur.title, tabs: tabs.length, at: tabs.indexOf(cur),
                 back: !bBack.disabled, forward: !bFwd.disabled, address: addr.value, doc: cur.doc,
                 order: tabs.map(function (t) { return t.hist[t.at]; }) };
      }
    };
    return mine;
  }

  function injectCss() {
    if (document.getElementById('cs-css')) return;
    var BEVEL = 'background-color:#c0c0c0;box-shadow:inset -1px -1px 0 #443a5c,inset 1px 1px 0 #c0c0c0,' +
      'inset -2px -2px 0 #808080,inset 2px 2px 0 #fff';
    var s = document.createElement('style');
    s.id = 'cs-css';
    function art(n) { return 'url(' + ART + n + '.png)'; }
    s.textContent =
      '.cs-root{position:absolute;inset:0;display:flex;flex-direction:column;background:#fff}' +
      '.cs-strip{flex:0 0 21px;display:flex;align-items:flex-start;padding:0 8px 0 6px;background:' + art('strip') + ' repeat-x;overflow:hidden}' +
      '.cs-tabs{flex:0 1 auto;display:flex;min-width:0}' +
      '.cs-tab{flex:0 1 164px;width:164px;min-width:44px;height:20px;margin-top:1px;display:flex;cursor:default;position:relative}' +
      /* neighbours stand a pixel apart: the sides they meet on are straight, and the clear
         part of each side lies over the other */
      '.cs-tab + .cs-tab{margin-left:-11px}' +
      '.cs-tab.on{z-index:1}' +
      '.cs-tab.away{opacity:.5}' +
      '.cs-end{flex:0 0 8px;height:20px}' +
      '.cs-mid{flex:1 1 auto;min-width:0;display:flex;align-items:center;height:20px;overflow:hidden}' +
      /* the tab in front is the toolbar come up into the strip; the others are greyed */
      '.cs-tab.on .cs-left{background:' + art('tab-left') + '}' +
      '.cs-tab.on .cs-right{background:' + art('tab-right') + '}' +
      '.cs-tab.on .cs-mid{background:' + art('tab-mid') + ' repeat-x}' +
      '.cs-tab:not(.on) .cs-left{background:' + art('tab-off-left') + '}' +
      '.cs-tab:not(.on) .cs-right{background:' + art('tab-off-right') + '}' +
      '.cs-tab:not(.on) .cs-mid{background:' + art('tab-off-mid') + ' repeat-x}' +
      '.cs-tab + .cs-tab.on .cs-left{background:' + art('tab-side-left') + '}' +
      '.cs-tab + .cs-tab:not(.on) .cs-left{background:' + art('tab-off-side-left') + '}' +
      '.cs-tab.on:not(:last-child) .cs-right{background:' + art('tab-side-right') + '}' +
      '.cs-tab:not(.on):not(:last-child) .cs-right{background:' + art('tab-off-side-right') + '}' +
      '.cs-icon{flex:0 0 auto;max-height:15px;margin:0 3px 0 1px}' +
      '.cs-icon.site{width:14px;height:14px}' +
      '.cs-spin{display:none;flex:0 0 16px;height:16px;margin:0 3px 0 1px;background:url(assets/browser/loading.gif)}' +
      '.cs-tab.busy .cs-spin{display:block}.cs-tab.busy .cs-icon{display:none}' +
      '.cs-own img.cs-ownicon{width:16px;height:16px;flex:0 0 16px}' +
      '.cs-name{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:14px}' +
      '.cs-x,.cs-new,.cs-more,.cs-drop,.cs-btn{border:0;padding:0;cursor:default;outline:0}' +
      '.cs-x{flex:0 0 9px;height:8px;margin:0 4px;background:' + art('close') + ' no-repeat}' +
      /* the cross is 9 pixels; it is pressed anywhere in the 15 round it, over the last tab's foot */
      '.cs-new{flex:0 0 15px;height:15px;margin:3px 0 0 -6px;position:relative;z-index:2;' +
        'background:' + art('new') + ' 3px 3px no-repeat}' +
      '.cs-tool{flex:0 0 31px;display:flex;align-items:flex-start;padding:9px 2px 0 4px;background:' + art('tool') + ' repeat-x}' +
      '.cs-btn{flex:0 0 18px;height:16px;margin-right:3px}' +
      '.cs-back{background:' + art('back') + '}.cs-back:disabled{background-image:' + art('back-dis') + '}' +
      '.cs-fwd{background:' + art('forward') + '}.cs-fwd:disabled{background-image:' + art('forward-dis') + '}' +
      '.cs-reload{background:' + art('reload') + ';margin-right:5px}' +
      '.cs-btn:active:not(:disabled){filter:brightness(.82)}' +
      /* the box's four sides drawn apart, so its corner pixels stay the toolbar's, as drawn */
      '.cs-bar{flex:1 1 auto;min-width:0;height:14px;margin:1px;display:flex;background:#fff;' +
        'box-shadow:0 -1px 0 #898e92,0 1px 0 #898e92,-1px 0 0 #898e92,1px 0 0 #898e92}' +
      '.cs-addr{flex:1 1 auto;min-width:0;height:14px;border:0;outline:0;padding:0 0 2px;margin:0;line-height:12px;' +
        'color:#626568;background:transparent}' +
      '.cs-addr:focus{color:#000}' +
      '.cs-drop{flex:0 0 16px;box-sizing:border-box;height:14px;border-left:1px solid #898e92!important;background:' + art('drop') + ' 0 -1px}' +
      '.cs-more{flex:0 0 16px;height:16px;margin-left:5px;background:' + art('more') + ' center no-repeat}' +
      '.cs-pages{flex:1 1 auto;min-height:0;position:relative}' +
      '.cs-page{position:absolute;inset:0;overflow:auto;background:#fff;outline:0}' +
      /* the page's scroll bar as the artwork's browser draws it: a plain grey track, buttons and
         thumb edged in a dark purple, and a dark line over the up arrow. The ::-webkit- rules are
         for Chrome and Edge, the .jsb ones for the bar js/scrollbars.js draws in Firefox, which
         drops a whole rule for one selector it does not know, so the two never share a rule */
      '.cs-page::-webkit-scrollbar-track{background:#808080}' +
      '.cs-page ~ .jsb{background:#808080}' +
      '.cs-page::-webkit-scrollbar-corner{background:#c0c0c0}' +
      '.cs-page ~ .jsb-corner{background:#c0c0c0}' +
      '.cs-page::-webkit-scrollbar-thumb{' + BEVEL + '}' +
      '.cs-page::-webkit-scrollbar-button:single-button{' + BEVEL + '}' +
      '.cs-page ~ .jsb .jsb-thumb,.cs-page ~ .jsb .jsb-btn{' + BEVEL + '}' +
      '.cs-page::-webkit-scrollbar-button:single-button:active{box-shadow:inset 0 0 0 1px #808080}' +
      '.cs-page ~ .jsb .jsb-btn.on{box-shadow:inset 0 0 0 1px #808080}' +
      '.cs-page::-webkit-scrollbar-button:single-button:vertical:decrement{height:17px;border-top:1px solid #404040}' +
      '.cs-page ~ .jsb .jsb-up{box-shadow:inset 0 1px 0 #404040,inset -1px -1px 0 #443a5c,inset 1px 1px 0 #c0c0c0,' +
        'inset -2px -2px 0 #808080,inset 2px 2px 0 #fff}' +
      '.cs-own{padding:8px 10px}' +
      '.cs-ownhead{font-weight:bold;background:#e5ecf9;border-top:1px solid #3366cc;padding:3px 6px;margin-bottom:8px}' +
      '.cs-ownbar{display:flex;align-items:center;gap:6px;margin-bottom:8px}' +
      '.cs-ownbar:empty{display:none}' +
      '.cs-ownday{font-weight:bold;border-bottom:1px solid #c0c0c0;margin:8px 0 4px}' +
      '.cs-ownrow{display:flex;align-items:center;gap:4px;margin-bottom:6px}' +
      '.cs-owntext{flex:1 1 auto;min-width:0;overflow:hidden;white-space:nowrap}' +
      '.cs-owntext a{color:#0000cc;text-decoration:underline}' +
      '.cs-ownurl{color:#008000;overflow:hidden;text-overflow:ellipsis}' +
      '.cs-ownrow button.w2k{min-width:0;padding-left:6px;padding-right:6px}' +
      '.cs-box{overflow:hidden}' +
      '.cs-frame{display:block;border:0;background:#fff}' +
      /* while the mouse is held down outside it, a frame lets the pointer through, so that
         dragging a window or a tab is not lost over it */
      '.cs-held .cs-frame{pointer-events:none}' +
      '.cs-doc{min-height:100%;box-sizing:border-box;color:#000;overflow-wrap:break-word;user-select:text;-webkit-user-select:text}' +
      '.cs-doc *{user-select:text;-webkit-user-select:text}';
    document.head.appendChild(s);
  }

  document.addEventListener('mousedown', function () { document.documentElement.classList.add('cs-held'); }, true);
  document.addEventListener('mouseup', function () { document.documentElement.classList.remove('cs-held'); }, true);
  /* a click inside a frame never reaches the page, but it does take the focus: bring that
     browser window forward */
  window.addEventListener('blur', function () {
    setTimeout(function () {
      var a = document.activeElement;
      if (!a || a.className !== 'cs-frame') return;
      WM.list.forEach(function (w) { if (w.browser && w.el.contains(a)) WM.focus(w); });
    }, 0);
  });

  /* a relayed page has no origin of its own, so it is known by its window */
  window.addEventListener('message', function (e) {
    if (!relay() || !e.data || typeof e.data !== 'object' || !e.data.c2k) return;
    open_.some(function (u) { return u.heard(e.source, e.data); });
  });

  /* ---------- the program ---------- */

  APPS.registry.browser = {
    label: 'Citrouille Search', icon: I + 'search-browser32.png', icon16: I + 'search-browser16.png', icon24: I + 'search-browser24.png',
    exe: 'search.exe', size: 92, dir: 'C:' + SEP + 'Program Files' + SEP + 'Citrouille Search', desktop: true, start: true, quick: true, group: '',
    comment: 'Finds and displays information and Web sites',
    run: function (node, path) {
      return open(node && path ? 'file:///' + path : undefined);
    }
  };
  FS.addType('htm', { icon: I + 'search-browser16.png', big: I + 'search-browser32.png', type: 'HTML Document', open: 'browser' });
  FS.addType('html', { icon: I + 'search-browser16.png', big: I + 'search-browser32.png', type: 'HTML Document', open: 'browser' });

  /* an address given to the Run box or the taskbar's Address bar */
  function visit(address) {
    var front = adv('Reuse windows for launching shortcuts') && WM.list.filter(function (x) { return x.browser; })
      .sort(function (a, b) { return b.el.style.zIndex - a.el.style.zIndex; })[0];
    var w = front || APPS.run('browser');
    if (front) { if (front.minimized) WM.restore(front); WM.focus(front); }
    if (w && w.browser) w.browser.go(resolveTyped(address));
    return w;
  }
  function redraw() { open_.forEach(function (u) { u.redraw(); }); }

  return { open: open, visit: visit, isAddress: isAddress, clearHistory: clearHistory, clearCache: clearCache, redraw: redraw, home: HOME };
})();
