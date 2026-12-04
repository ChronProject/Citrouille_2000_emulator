/* Citrouille Tarte 2000 - the in-world web
   The only pages are Citrouille Search's own. A page of the Chron web is added to the list
   below, or with WEB.add, as an address with a title, keywords and html; Citrouille Search
   (js/browser.js) opens it and finds it by those words. */

var WEB = (function () {

  var PAGE_CSS =
    '<style>' +
    'body{margin:0;padding:10px 14px;background:#fff;color:#000;' +
      'font-family:"Times New Roman",Times,serif;font-size:13px;line-height:1.45}' +
    'a{color:#0645ad;text-decoration:none}a:hover{text-decoration:underline}' +
    'h1{font-size:21px;font-weight:normal;border-bottom:1px solid #aaa;margin:0 0 8px;padding-bottom:3px}' +
    'h2{font-size:16px;font-weight:normal;border-bottom:1px solid #aaa;margin:14px 0 6px;padding-bottom:2px}' +
    'p{margin:0 0 9px}' +
    '.note{background:#fbfbdb;border:1px solid #d6d68a;padding:6px 8px;margin:0 0 10px;font-size:12px}' +
    '.infobox{float:right;width:210px;margin:0 0 8px 12px;border:1px solid #aaa;background:#f8f8f8;' +
      'font-size:11px;font-family:Tahoma,sans-serif}' +
    '.infobox th{background:#dcdcf0;text-align:center;padding:4px}' +
    '.infobox td{padding:3px 5px;vertical-align:top;border-top:1px solid #ddd}' +
    '.infobox td.k{width:38%;font-weight:bold}' +
    'table{border-collapse:collapse}' +
    '.stub{color:#666;font-style:italic;font-size:12px;border-top:1px solid #ddd;padding-top:8px;margin-top:14px}' +
    '.masthead{background:#7a1416;color:#fff;padding:7px 10px;font-family:Georgia,serif;font-size:20px;margin:-10px -14px 10px}' +
    '.byline{color:#666;font-size:11px;font-family:Tahoma,sans-serif;margin:0 0 10px}' +
    '</style>';

  /* ---- the search pages ---- */

  /* Citrouille Search's own pages are laid out as search engines were around 2000: white,
     Arial, a tabbed bar, a box and plain grey buttons */
  var SEARCH_CSS =
    '<style>' +
    'body{margin:0;padding:6px 8px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.3;color:#000;background:#fff}' +
    'a{color:#0000cc}' +
    'table{border-collapse:collapse}' +
    '.centre{text-align:center}' +
    '.small{font-size:11px}' +
    '.logo{font-family:"Times New Roman",Times,serif;font-size:36px;font-weight:bold;line-height:1.1}' +
    '.logo .a{color:#d85f00}.logo .b{color:#1a3399}' +
    '.logo img{vertical-align:-3px;margin-right:.25em;image-rendering:pixelated}' +
    /* three tabs of one width, so the middle one is in the middle */
    '.tabs{margin:14px auto 0;width:434px;table-layout:fixed}' +
    '.tabs td{width:142px;padding:2px 0;text-align:center;border-bottom:2px solid #3366cc;background:#fff}' +
    '.tabs td.on{background:#3366cc;color:#fff;font-weight:bold}' +
    '.tabs td.gap{padding:0;width:4px}' +
    'ul{margin:4px 0 12px;padding-left:22px}' +
    '.q{width:300px}' +
    '.bar{background:#e5ecf9;border-top:1px solid #3366cc;padding:3px 6px;margin:6px 0 10px;font-size:11px}' +
    '.top td{vertical-align:middle;padding-right:8px}' +
    '.r{margin:0 0 12px}.r .u{color:#008000;font-size:11px}' +
    '.foot{margin-top:22px;font-size:11px;color:#444}' +
    '</style>';

  function logo() {
    return '<img src="assets/icons/search-browser32.png" width="32" height="32" alt="">' +
      '<span class="a">Citrouille</span> <span class="b">Search</span>';
  }
  function tabs(at) {
    return '<table class="tabs"><tr>' + [['Web', HOME_URL], ['News', HOME_URL + '/news'], ['Directory', HOME_URL + '/directory']].map(function (t) {
      return t[0] === at ? '<td class="on">' + t[0] + '</td>' : '<td><a href="' + t[1] + '">' + t[0] + '</a></td>';
    }).join('<td class="gap"></td>') + '</tr></table>';
  }
  var HOME_URL = 'recherche.citrouille.com';
  var FOOT = '<div class="foot centre">&copy;2002 Citrouille Corporation</div>';

  function homeHtml() {
    return SEARCH_CSS +
      '<div class="centre" style="padding-top:26px">' +
      '<div class="logo">' + logo() + '</div>' +
      tabs('Web') +
      '<form data-search="1" style="margin:14px 0 0">' +
      '  <input class="q" name="q" autocomplete="off">' +
      '  <div style="margin-top:8px"><button type="submit">Search</button> ' +
      '  <button type="button" data-lucky="1">Surprise Me</button></div>' +
      '</form>' +
      '<div class="small" style="margin-top:20px">Searching 4,102,887 pages on the Citrouille network</div>' +
      '</div>' + FOOT;
  }

  /* the head of a results page: the logo and the box */
  function head(q) {
    return '<form data-search="1"><table class="top"><tr>' +
      /* the pumpkin is the way home; the name beside it is not a link, so never underlined */
      '<td class="logo" style="font-size:18px">' + logo().replace(/(<img[^>]*>)/, '<a href="' + HOME_URL + '">$1</a>') + '</td>' +
      '<td><input class="q" name="q" autocomplete="off" value="' + escapeHtml(q || '') + '"></td>' +
      '<td><button type="submit">Search</button></td>' +
      '</tr></table></form>';
  }

  /* News and Directory list what the web holds besides Citrouille Search itself */
  function others() {
    return Object.keys(pages).filter(function (u) { return u.indexOf(HOME_URL) !== 0; });
  }
  function listed(title, urls) {
    return SEARCH_CSS + head('') + '<div class="bar"><b>' + title + '</b></div>' + (urls.length ? '<ul>' + urls.map(function (u) {
      return '<li><a href="' + u + '">' + pages[u].title + '</a></li>';
    }).join('') + '</ul>' : '') + FOOT;
  }
  function newsHtml() { return listed('News', others().filter(function (u) { return /(^|[ ])news($|[ ])/i.test(pages[u].keywords || ''); })); }
  function directoryHtml() { return listed('Directory', others()); }

  /* the page Surprise Me goes to with nothing typed, if there is one */
  function anyPage() {
    var all = others().concat((window.WIBY || []).map(function (s) { return s[0]; }));
    return all[Math.floor(Math.random() * all.length)];
  }

  /* ---- pages ---- */

  var pages = {

    'recherche.citrouille.com': {
      title: 'Citrouille Search',
      keywords: 'search home citrouille',
      html: homeHtml
    },

    'recherche.citrouille.com/news': {
      title: 'News - Citrouille Search',
      keywords: 'news',
      html: newsHtml
    },

    'recherche.citrouille.com/directory': {
      title: 'Directory - Citrouille Search',
      keywords: 'directory',
      html: directoryHtml
    }

  };

  /* puts a page on the web */
  function add(url, page) { pages[url] = page; }

  /* ---- sites outside the machine's own pages ---- */

  /* WIBY (js/wiby-index.js, made by tools/build-wiby-index.py) is the list of real sites
     Wiby found; Citrouille Search searches it and shows each site in the browser itself */
  function bareSite(u) { return String(u).toLowerCase().replace(/^https?:[/][/](www[.])?/, '').replace(/[/]+$/, ''); }
  var siteMap = null, siteCount = -1;
  function site(address) {
    var all = window.WIBY || [];
    if (!siteMap || siteCount !== all.length) {
      siteMap = {};
      siteCount = all.length;
      all.forEach(function (s) { siteMap[bareSite(s[0])] = s; });
    }
    var key = bareSite(String(address).trim());
    if (key === 'wiby.me') return { url: 'https://wiby.me/', title: 'Wiby', extract: '' };
    var s = Object.prototype.hasOwnProperty.call(siteMap, key) ? siteMap[key] : null;
    return s ? { url: s[0], title: s[1], extract: s[2], size: s.length > 5 ? { min: s[3], tall: s[4], narrowTall: s[5] } : null } : null;
  }
  /* the sites holding every word, best first */
  /* a word without its accents, as tools/build-wiki-words.py folds it */
  function fold(s) {
    var special = { 'ø': 'o', 'æ': 'ae', 'œ': 'oe', 'ß': 'ss', 'đ': 'd', 'ł': 'l' };
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[øæœßđł]/g, function (c) { return special[c]; });
  }

  function siteHits(terms) {
    var out = [];
    (window.WIBY || []).forEach(function (s, i) {
      var title = fold(s[1]), all = fold(s[1] + ' ' + s[2] + ' ' + s[0]), score = 0;
      if (!terms.length || !terms.every(function (t) { return all.indexOf(t) >= 0; })) return;
      terms.forEach(function (t) { score += title.indexOf(t) >= 0 ? 2 : 1; });
      out.push({ url: s[0], title: s[1], extract: s[2], score: score, at: i });
    });
    return out.sort(function (a, b) { return b.score - a.score || a.at - b.at; });
  }

  function get(url) {
    url = normalise(url);
    var p = pages[url];
    if (!p) return null;
    return {
      url: url,
      title: p.title,
      html: (typeof p.html === 'function') ? p.html() : p.html
    };
  }

  function normalise(url) {
    return String(url || '')
      .trim()
      .replace(/^https?:\/\//i, '')
      .replace(/\/+$/, '');
  }

  function notFound(url) {
    return {
      url: url,
      title: 'Page not found',
      html: PAGE_CSS +
        '<h1>Citrouille Search cannot find this page</h1>' +
        '<p>No server was found at <b>' + escapeHtml(url) + '</b>.</p>' +
        '<p><a href="recherche.citrouille.com">Back to Citrouille Search</a></p>'
    };
  }

  /* what a page gives while the network connection is disabled */
  function offline(url) {
    return {
      url: url,
      title: 'The page cannot be displayed',
      html: PAGE_CSS +
        '<h1>The page cannot be displayed</h1>' +
        '<p>The page you are looking for cannot be reached, because this computer is not connected to the network.</p>' +
        '<p>Open <b>Network and Dial-up Connections</b> in Control Panel, enable your connection, and then click Refresh.</p>'
    };
  }

  /* what a missing page gives with friendly HTTP error messages off */
  function plainNotFound(url) {
    return { url: url, title: 'HTTP 404 - File not found', html: PAGE_CSS + '<h1>HTTP 404 - File not found</h1>' };
  }

  /* what Content Advisor shows in place of a site it never allows */
  function blocked(url) {
    return {
      url: url,
      title: 'Content Advisor',
      html: PAGE_CSS +
        '<h1>Content Advisor</h1>' +
        '<p>Content Advisor will not allow you to see this site.</p>' +
        '<p><button data-allow="1">Enter supervisor password...</button></p>'
    };
  }

  /* the page a search would put first, or nothing */
  function best(q) {
    var terms = fold(q).split(/\s+/).filter(Boolean), top = null, score = 0;
    Object.keys(pages).forEach(function (url) {
      if (url.indexOf('recherche.citrouille.com') === 0) return;
      var p = pages[url], hay = fold(p.title + ' ' + (p.keywords || '') + ' ' + url), n = 0;
      terms.forEach(function (t) { if (hay.indexOf(t) >= 0) n++; });
      if (n > score) { score = n; top = url; }
    });
    if (top) return top;
    var found = siteHits(terms);
    return found.length ? found[0].url : null;
  }

  /* every page the words find, best first: the machine's own, then the wiki's (wiki: what
     WIKI.search gave) and Wiby's sites by how well they match, the wiki's first among equals */
  function hits(q, wiki) {
    var terms = fold(q).split(/\s+/).filter(Boolean);
    var own = [];
    Object.keys(pages).forEach(function (url) {
      if (url.indexOf('recherche.citrouille.com') === 0) return;
      var p = pages[url];
      var hay = fold(p.title + ' ' + (p.keywords || '') + ' ' + url);
      var score = 0;
      terms.forEach(function (t) { if (hay.indexOf(t) >= 0) score++; });
      if (score) own.push({ url: url, title: p.title, score: score });
    });
    own.sort(function (a, b) { return b.score - a.score; });
    var home = window.WIKI && WIKI.front(q);
    if (home) own.unshift(home);
    var rest = (wiki || []).filter(function (h) { return !home || h.url !== home.url; }).map(function (h) {
      return { url: h.url, title: h.title + ' - ' + h.name, wiki: h,
               score: h.exact ? 1000 : h.byTitle ? terms.length * 2 : terms.length };
    }).concat(siteHits(terms)).map(function (h, i) { h.order = i; return h; });
    rest.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    return own.concat(rest);
  }

  /* ten results to a page; "&p=2" in q's address asks for the second */
  function search(q, page, wiki) {
    var terms = String(q).toLowerCase().split(/\s+/).filter(Boolean);
    var all = hits(q, wiki);

    var last = Math.max(1, Math.ceil(all.length / 10));
    page = Math.max(1, Math.min(last, page || 1));
    var from = (page - 1) * 10, shownHits = all.slice(from, from + 10);
    var body = SEARCH_CSS + head(q) +
      '<div class="bar">Searched the web for <b>' + escapeHtml(q) + '</b>. ' +
      (all.length ? 'Results <b>' + (from + 1) + '</b> - <b>' + (from + shownHits.length) + '</b> of <b>' + all.length + '</b>.' : 'No results.') + '</div>';

    if (!all.length) {
      body += '<p>Your search did not match any pages.</p>';
    }
    function extract(h) { return h.wiki ? h.wiki.extract : h.extract; }
    shownHits.forEach(function (h) {
      body += '<div class="r"><a href="' + escapeHtml(h.url) + '">' + escapeHtml(h.title) + '</a>' +
              (extract(h) ? '<div>' + escapeHtml(extract(h)) + '</div>' : '') +
              '<div class="u">' + escapeHtml(h.url) + '</div></div>';
    });
    function turn(n, label) {
      return '<a href="' + HOME_URL + '/search?q=' + encodeURIComponent(q) + '&amp;p=' + n + '">' + label + '</a>';
    }
    if (last > 1) {
      body += '<p class="centre">' + (page > 1 ? turn(page - 1, 'Previous') + ' &nbsp; ' : '') +
              'Page ' + page + ' of ' + last + (page < last ? ' &nbsp; ' + turn(page + 1, 'Next') : '') + '</p>';
    }
    body += FOOT;

    return { url: 'recherche.citrouille.com/search?q=' + encodeURIComponent(q), title: q + ' - Citrouille Search', html: body };
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* the icons real sites have turned out to have, by host, the newest two hundred */
  var KEY_ICONS = 'c2k.search.icons';
  function siteIcons() {
    try { return JSON.parse(localStorage.getItem(KEY_ICONS)) || {}; } catch (e) { return {}; }
  }
  function hostOf(url) { return String(url).replace(/^https?:[/][/]/i, '').split(/[/?#]/)[0].toLowerCase(); }
  function keepIcon(url, icon) {
    var all = siteIcons(), host = hostOf(url);
    if (all[host] === icon) return;
    delete all[host];
    all[host] = icon;
    var hosts = Object.keys(all);
    while (hosts.length > 200) delete all[hosts.shift()];
    try { localStorage.setItem(KEY_ICONS, JSON.stringify(all)); } catch (e) { }
  }

  function faviconFor(url) {
    if (window.WIKI && WIKI.match(url)) return WIKI.icon(url);
    if (url.indexOf('weltenzyklopadie') >= 0) return 'assets/browser/site-weltenzyklopaedie.png';
    if (url.indexOf('recherche.citrouille.com') === 0) return 'assets/ui/pumpkin16.png';
    /* a real site's own icon, once the browser has seen it load */
    var known = siteIcons()[hostOf(url)];
    if (known && /^(https?:|data:image\/)/.test(known)) return known;
    return 'assets/icons/file16.png';   /* a site with no icon of its own */
  }

  return {
    get: get, search: search, hits: hits, notFound: notFound, offline: offline, keepIcon: keepIcon,
    plainNotFound: plainNotFound, blocked: blocked, best: best, add: add, anyPage: anyPage, site: site,
    normalise: normalise, faviconFor: faviconFor,
    home: 'recherche.citrouille.com',
    get urls() { return Object.keys(pages); }
  };
})();
