/* Citrouille Tarte 2000 - the in-world web
   Every page below is placeholder text built only from names already visible in
   the Citrouille artwork. Replace the bodies with real Chron material; the
   browser needs nothing from you except a title, keywords and html. */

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

  /* ---- the search front page ---- */

  function homeHtml() {
    return PAGE_CSS +
      '<style>' +
      'body{font-family:Tahoma,sans-serif;text-align:center;padding-top:46px}' +
      '.logo{font-size:44px;font-weight:bold;letter-spacing:-1px;color:#333}' +
      '.logo b{color:#F07000}' +
      '.tag{color:#666;font-size:11px;margin:2px 0 20px}' +
      '.q{width:330px;padding:3px}' +
      '.links{margin-top:26px;font-size:11px}' +
      '.links a{margin:0 8px}' +
      '</style>' +
      '<div class="logo">Citrouille<b>Search</b></div>' +
      '<div class="tag">Searching 4,102,887 pages on the Citrouille network</div>' +
      '<form data-search="1">' +
      '  <input class="q" name="q" autocomplete="off">' +
      '  <div style="margin-top:10px"><button type="submit">Search</button></div>' +
      '</form>' +
      '<div class="links">' +
      '  <a href="kn.weltenzyklopadie.org/articles/Vokando_Buravetian_War">Weltenzyklop&auml;die</a>' +
      '  <a href="kbc.org">KBC News</a>' +
      '  <a href="concordofnations.org">Concord of Nations</a>' +
      '</div>';
  }

  /* ---- pages ---- */

  var pages = {

    'recherche.citrouille.com': {
      title: 'Citrouille Search',
      keywords: 'search home citrouille',
      html: homeHtml
    },

    'kn.weltenzyklopadie.org/articles/Vokando_Buravetian_War': {
      title: 'Vokando-Buravetian War - Weltenzyklopädie',
      keywords: 'vokando buravetia war sheria marutyan front',
      html: PAGE_CSS +
        '<div class="note">This article or section <b>is in the process of an expansion or major restructuring</b>. ' +
        'You are welcome to assist in its construction by editing it as well.</div>' +
        '<table class="infobox">' +
        '<tr><th colspan="2">Vokando-Buravetian War</th></tr>' +
        '<tr><td class="k">Date</td><td>17 Ungartorunt 1993 &ndash; present</td></tr>' +
        '<tr><td class="k">Location</td><td>Vokando, Buravetia, Sheria</td></tr>' +
        '<tr><td class="k">Status</td><td>Ongoing</td></tr>' +
        '</table>' +
        '<h1>Vokando-Buravetian War</h1>' +
        '<p>The <b>Vokando-Buravetian War</b> is an ongoing conflict between ' +
        '<a href="kn.weltenzyklopadie.org/articles/Buravetia">Buravetia</a> and Vokando. ' +
        'The occupation of <b>Sheria</b> and the status of the border districts remain the central disputes.</p>' +
        '<h2>Background</h2>' +
        '<p>Placeholder. Drop the real background section here.</p>' +
        '<h2>Course of the war</h2>' +
        '<p>Placeholder. See also ' +
        '<a href="kbc.org/news/1we2v54er">KBC coverage</a> and ' +
        '<a href="concordofnations.org/resolutions/3829">World Congress Resolution 3829</a>.</p>' +
        '<h2>See also</h2>' +
        '<p><a href="kn.weltenzyklopadie.org/articles/Pakrad_Marutyan">Pakrad Marutyan</a></p>' +
        '<div class="stub">This article is a stub in this reconstruction. Real text goes in js/web.js.</div>'
    },

    'kn.weltenzyklopadie.org/articles/Pakrad_Marutyan': {
      title: 'Pakrad Marutyan - Weltenzyklopädie',
      keywords: 'pakrad marutyan president buravetia',
      html: PAGE_CSS +
        '<h1>Pakrad Marutyan</h1>' +
        '<p><b>Pakrad Marutyan</b> is a Buravetian political figure associated with the ' +
        '<a href="kn.weltenzyklopadie.org/articles/Vokando_Buravetian_War">Vokando-Buravetian War</a> ' +
        'and with the occupation of Sheria.</p>' +
        '<div class="stub">Placeholder article.</div>'
    },

    'kn.weltenzyklopadie.org/articles/Buravetia': {
      title: 'Buravetia - Weltenzyklopädie',
      keywords: 'buravetia country',
      html: PAGE_CSS +
        '<h1>Buravetia</h1>' +
        '<p>Placeholder country article.</p>' +
        '<div class="stub">Placeholder article.</div>'
    },

    'kbc.org': {
      title: 'KBC News',
      keywords: 'kbc news',
      html: PAGE_CSS +
        '<div class="masthead">KBC News</div>' +
        '<p><a href="kbc.org/news/1we2v54er">Pakrad Marutyan denies genocide accusations, ' +
        'says occupation of Sheria is self-defence</a></p>' +
        '<p><a href="concordofnations.org/resolutions/3829">World Congress votes on Resolution 3829</a></p>'
    },

    'kbc.org/news/1we2v54er': {
      title: 'Marutyan denies genocide accusations - KBC News',
      keywords: 'marutyan genocide sheria kbc denial',
      html: PAGE_CSS +
        '<div class="masthead">KBC News</div>' +
        '<h1>Pakrad Marutyan denies genocide accusations, says occupation of Sheria is self-defence</h1>' +
        '<div class="byline">Placeholder dateline</div>' +
        '<p>Placeholder body copy. The headline is taken from the Citrouille artwork; ' +
        'the article text has not been written.</p>'
    },

    'concordofnations.org': {
      title: 'Concord of Nations',
      keywords: 'concord nations world congress',
      html: PAGE_CSS +
        '<h1>Concord of Nations</h1>' +
        '<p><a href="concordofnations.org/resolutions/3829">World Congress Resolution 3829</a></p>'
    },

    'concordofnations.org/resolutions/3829': {
      title: 'Resolution 3829 - Concord of Nations',
      keywords: 'resolution 3829 world congress vote',
      html: PAGE_CSS +
        '<h1>World Congress Resolution 3829</h1>' +
        '<p>Placeholder. The vote breakdown map exists in the Chron artwork and could be shown here.</p>'
    }
  };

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

  function search(q) {
    var terms = String(q).toLowerCase().split(/\s+/).filter(Boolean);
    var hits = [];
    Object.keys(pages).forEach(function (url) {
      if (url === 'recherche.citrouille.com') return;
      var p = pages[url];
      var hay = (p.title + ' ' + (p.keywords || '') + ' ' + url).toLowerCase();
      var score = 0;
      terms.forEach(function (t) { if (hay.indexOf(t) >= 0) score++; });
      if (score) hits.push({ url: url, title: p.title, score: score });
    });
    hits.sort(function (a, b) { return b.score - a.score; });

    var body = PAGE_CSS +
      '<style>body{font-family:Tahoma,sans-serif}' +
      '.r{margin:0 0 14px}.r a{font-size:14px}.r .u{color:#0a7a24;font-size:11px}</style>' +
      '<p style="color:#666;font-size:11px">' + hits.length +
      ' result' + (hits.length === 1 ? '' : 's') + ' for <b>' + escapeHtml(q) + '</b></p>';

    if (!hits.length) {
      body += '<p>Nothing matched. Try <i>Marutyan</i>, <i>Sheria</i> or <i>Vokando</i>.</p>';
    }
    hits.forEach(function (h) {
      body += '<div class="r"><a href="' + h.url + '">' + h.title + '</a>' +
              '<div class="u">' + h.url + '</div></div>';
    });

    return { url: 'recherche.citrouille.com/search?q=' + encodeURIComponent(q), title: q + ' - Citrouille Search', html: body };
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function faviconFor(url) {
    if (url.indexOf('weltenzyklopadie') >= 0) return 'assets/browser/tab-favicon.png';
    if (url.indexOf('kbc.org') >= 0) return 'assets/icons/good-mail.png';
    return 'assets/ui/pumpkin16.png';
  }

  return {
    get: get, search: search, notFound: notFound,
    normalise: normalise, faviconFor: faviconFor,
    home: 'recherche.citrouille.com',
    get urls() { return Object.keys(pages); }
  };
})();
