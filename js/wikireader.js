/* Chron's two wikis, the Weltenzyklopädie and the Weltwörterbuch, in Citrouille Search.

   Neither may be framed by other sites, but each one's public service (api.php) answers any
   page. So the browser asks that for what it needs and puts the page together itself, in the
   wiki's own skin (Nostalgia) with the wiki's own style sheets. Addresses read
   kn.weltenzyklopadie.org/articles/<title> and kn.weltworterbuch.org/articles/<title> here.
   Reading only: nothing is sent to a wiki but requests for pages. */
var WIKI = (function () {
  var PICTURES = 'https://static.miraheze.org/weltenzyklopadiewiki/thumb/';
  var DICTIONARY = 'https://static.wikitide.net/weltworterbuchwiki/thumb/';
  function styles(site, lists) {
    return lists.map(function (m) { return site + '/w/load.php?lang=en&modules=' + m + '&only=styles&skin=nostalgia'; });
  }
  var readers = [
    reader({
      site: 'https://weltenzyklopadie.miraheze.org',            /* where the wiki really is */
      home: 'kn.weltenzyklopadie.org',                          /* where it is in Chron */
      name: 'Weltenzyklopädie',
      extract: 'Site of Endless Learning',
      icon: PICTURES + encodeURI('1/1d/Weltenzyklopädie_icon.png/16px-Weltenzyklopädie_icon.png'),
      logo: PICTURES + encodeURI('7/74/Weltenzyklopädie_logo.png/135px-Weltenzyklopädie_logo.png'),
      styles: styles('https://weltenzyklopadie.miraheze.org', [
        'ext.cite.styles%7Cext.nostalgia%7Cext.slideshow.css%7Cmediawiki.widgets.styles%7Coojs-ui-core.icons%2Cstyles%7Coojs-ui.styles.indicators',
        'site.styles']),
      spaces: { 'weltenzyklopädie': 4, 'library': 3002, 'sandbox': 3006 },
      content: [0, 3002, 3004]                                  /* articles, Library, Portal */
    }),
    reader({
      site: 'https://weltworterbuch.miraheze.org',
      home: 'kn.weltworterbuch.org',
      name: 'Weltwörterbuch',
      extract: 'A collaborative project to produce a completely free multilingual dictionary.',
      icon: DICTIONARY + encodeURI('2/20/Weltwörterbuch_Icon.png/16px-Weltwörterbuch_Icon.png'),
      logo: DICTIONARY + encodeURI('7/7c/Weltwörterbuch_Logo.png/135px-Weltwörterbuch_Logo.png'),
      styles: styles('https://weltworterbuch.miraheze.org', [
        'ext.nostalgia%7Cmediawiki.widgets.styles%7Coojs-ui-core.icons%2Cstyles%7Coojs-ui.styles.indicators',
        'ext.gadget.LanguagesAndScripts', 'site.styles']),
      spaces: { 'weltwörterbuch': 4, 'appendix': 3000, 'reconstruction': 3002 },
      content: [0, 3000, 3002],                                 /* entries, Appendix, Reconstruction */
      caseSensitive: true,                                      /* "dog" and "Dog" are two pages */
      categoriesAtFoot: true                                    /* its MediaWiki:Common.js moves them there */
    })
  ];

  /* The wikis' own search takes a word with accents and the same word without for two. These
     are the spellings words may be looked up under: as typed, without accents, and with those
     the wikis use (js/wiki-words.js) */
  function spellings(words) {
    var known = window.WIKI_WORDS || {};
    var parts = String(words).split(/([^A-Za-zÀ-ɏ]+)/);       /* words, and what is between them */
    var all = [String(words), unaccented(words)];
    for (var n = 0; n < 4; n++) {
      all.push(parts.map(function (part) {
        var plain = unaccented(part).toLowerCase();
        var found = known.hasOwnProperty(plain) ? known[plain] : null;
        return found ? found[Math.min(n, found.length - 1)] : part;
      }).join(''));
    }
    var seen = {};
    return all.filter(function (x) {
      var key = x.toLowerCase();
      if (seen[key]) return false;
      return (seen[key] = true);
    }).slice(0, 4);
  }
  function unaccented(s) {
    return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  /* each in turn, then whatever follows */
  function each(list, one, then) {
    var i = 0;
    (function next() { if (i < list.length) one(list[i++], next); else then(); })();
  }

  /* the wiki an address is one of, if any */
  function of(url) { return readers.filter(function (r) { return r.match(url); })[0]; }

  function reader(w) {
  var SITE = w.site, HOME = w.home, BASE = HOME + '/articles/', NAME = w.name, MAIN = 'HomePage';
  var ICON = w.icon, LOGO = w.logo, STYLES = w.styles;
  var SPECIALS = [['AllPages', 'All pages'], ['Categories', 'Categories'], ['NewPages', 'New pages'],
                  ['Random', 'Random page'], ['RecentChanges', 'Recent changes'], ['Search', 'Search']];
  var OURS = new RegExp('^(https?:\\/\\/)?(' + [HOME, SITE.slice(8)].join('|').replace(/\./g, '\\.') + ')(?=[\\/?#]|$)', 'i');

  function match(url) { return OURS.test(String(url || '').trim()); }

  function decode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function underscored(title) { return String(title).replace(/ /g, '_'); }
  function spaced(title) { return String(title).replace(/_/g, ' '); }

  /* { title (with spaces), query: {..}, hash } of any of the wiki's addresses, old or new */
  function parts(url) {
    var rest = String(url).trim().replace(OURS, ''), hash = '', query = {}, title = '', at;
    at = rest.indexOf('#');
    if (at >= 0) { hash = decode(rest.slice(at + 1)); rest = rest.slice(0, at); }
    at = rest.indexOf('?');
    if (at >= 0) {
      rest.slice(at + 1).split('&').forEach(function (pair) {
        var eq = pair.indexOf('='), k = eq < 0 ? pair : pair.slice(0, eq);
        if (k) query[decode(k)] = eq < 0 ? '' : decode(pair.slice(eq + 1).replace(/\+/g, ' '));
      });
      rest = rest.slice(0, at);
    }
    var m = /^\/(?:articles|wiki)\/(.*)$/.exec(rest);
    if (m) title = decode(m[1]);
    else if (!/^\/(w\/index\.php)?$|^$/.test(rest)) title = decode(rest.slice(1));
    if (query.title) { title = query.title; delete query.title; }
    if (!title && query.search !== undefined) title = 'Special:Search';
    return { title: spaced(title || MAIN), query: query, hash: hash };
  }

  function address(title, query, hash) {
    var url = BASE + underscored(title).replace(/[%?#\s]/g, function (c) { return encodeURIComponent(c); });
    var q = Object.keys(query || {}).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(query[k]); });
    return url + (q.length ? '?' + q.join('&') : '') + (hash ? '#' + underscored(hash) : '');
  }
  /* the one way each page's address is written */
  function canon(url) {
    var p = parts(url);
    return address(p.title, p.query, p.hash);
  }
  function link(title, text, query, cls) {
    return '<a href="https://' + esc(address(title, query)) + '"' + (cls ? ' class="' + cls + '"' : '') +
      ' title="' + esc(title) + '">' + esc(text === undefined ? title : text) + '</a>';
  }

  /* ---------- asking the wiki ---------- */

  function ask(params, done, failed) {
    var q = ['format=json', 'formatversion=2', 'origin=*'];
    Object.keys(params).forEach(function (k) { q.push(k + '=' + encodeURIComponent(params[k])); });
    var x = new XMLHttpRequest();
    x.open('GET', SITE + '/w/api.php?' + q.join('&'));
    x.timeout = 60000;              /* a large article can take the wiki a while */
    x.onload = function () {
      var r = null;
      try { r = JSON.parse(x.responseText); } catch (e) { }
      if (x.status === 200 && r) done(r); else failed();
    };
    x.onerror = x.ontimeout = failed;
    x.send();
  }

  /* The wiki dates everything by Chron's calendar (its gadget MediaWiki:Gadget-RundeanCalendar.js):
     "HH:MM, D Month YYYY" in lists, "D Month YYYY, at HH:MM" at the foot of a page */
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function dated(iso) {
    var d = new Date(RUNDEAN.chronAt(Date.parse(iso)));
    return { day: d.getUTCDate() + ' ' + RUNDEAN.MONTHS[d.getUTCMonth()].name + ' ' + d.getUTCFullYear(),
             time: two(d.getUTCHours()) + ':' + two(d.getUTCMinutes()) };
  }
  function when(iso) { var d = dated(iso); return d.time + ', ' + d.day; }

  /* the places a page leaves for today's date and time, which its script MediaWiki:AutoDate.js
     fills in: the same text is asked of the wiki here, as the page runs no scripts */
  function clocks(out, done) {
    var d = new Date(RUNDEAN.chronAt(Date.now()));
    var day = '{{weekday|' + (d.getUTCDay() || 7) + '}}, ' + d.getUTCDate() + ' {{month|' + (d.getUTCMonth() + 1) + '}} ' + d.getUTCFullYear();
    var says = { date: day, main: "Today is <i>" + day + ".</i>", weeknumber: String(d.getUTCDay() || 7),
                 time: day + ' ' + two(d.getUTCHours()) + ':' + two(d.getUTCMinutes()) + ':' + two(d.getUTCSeconds()) + ' CUT' };
    var ids = Object.keys(says).filter(function (k) { return out.body.indexOf('id="timeline-' + k + '"') >= 0; });
    (function next() {
      var k = ids.shift();
      if (!k) return done(out);
      ask({ action: 'parse', text: says[k], contentmodel: 'wikitext', prop: 'text', disablelimitreport: 1 }, function (r) {
        var got = new DOMParser().parseFromString(tidy(r.parse.text), 'text/html');
        var line = got.querySelector('p') || got.body;
        var page = new DOMParser().parseFromString(out.body, 'text/html');
        var at = page.getElementById('timeline-' + k);
        if (at) { at.innerHTML = line.innerHTML.trim(); out.body = page.body.innerHTML; }
        next();
      }, next);
    })();
  }

  /* the wiki's namespaces: the skin colours a page by its number */
  var NAMESPACES = { 'talk': 1, 'user': 2, 'file': 6, 'mediawiki': 8, 'template': 10,
                     'help': 12, 'category': 14, 'module': 828, 'special': -1 };
  Object.keys(w.spaces).forEach(function (k) { NAMESPACES[k] = w.spaces[k]; });
  function space(title) {
    var m = /^([^:]+):/.exec(title);
    if (!m) return { n: 0, name: '', talk: false };
    var name = m[1].toLowerCase(), talk = / talk$/.test(name) && NAMESPACES.hasOwnProperty(name.slice(0, -5));
    if (talk) return { n: NAMESPACES[name.slice(0, -5)] + 1, name: m[1].slice(0, -5), talk: true };
    if (!NAMESPACES.hasOwnProperty(name)) return { n: 0, name: '', talk: false };
    return { n: NAMESPACES[name], name: m[1], talk: name === 'talk' };
  }
  function talkPage(title) {
    var s = space(title);
    if (s.talk || s.n < 0) return '';
    return s.name ? s.name + ' talk:' + title.slice(s.name.length + 1) : 'Talk:' + title;
  }

  /* ---------- what the wiki sends, made safe and pointed at the new addresses ---------- */

  function tidy(html) {
    var doc = new DOMParser().parseFromString('<!DOCTYPE html><body>' + html, 'text/html');
    var drop = doc.querySelectorAll('script, iframe, frame, object, embed, base, meta, form[method="post" i], .mw-editsection');
    Array.prototype.forEach.call(drop, function (e) { e.remove(); });
    Array.prototype.forEach.call(doc.body.querySelectorAll('*'), function (e) {
      Array.prototype.slice.call(e.attributes).forEach(function (a) {
        if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) e.removeAttribute(a.name);
      });
    });
    Array.prototype.forEach.call(doc.body.querySelectorAll('a[href], area[href]'), function (a) {
      var href = a.getAttribute('href');
      if (href.charAt(0) === '#') return;
      var to;
      try { to = new URL(href, SITE + '/wiki/'); } catch (e) { return; }
      /* a link to one of the wiki's own pages takes the page's Chron address */
      var wiki = of(to.href);
      if (wiki && /^\/(wiki\/|w\/index\.php|$)/.test(to.pathname)) a.setAttribute('href', 'https://' + wiki.canon(to.href));
      else a.setAttribute('href', to.href);
    });
    return doc.body.innerHTML;
  }

  /* ---------- the pages the wiki makes itself ---------- */

  function bullets(rows) { return rows.length ? '<ul>' + rows.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>' : ''; }
  function nothing() { return '<p>There are no results.</p>'; }
  function field(name, value) {
    return '<form method="get" action="' + SITE + '/wiki/Special:Search"><input type="text" name="' + name + '" size="40" value="' +
      esc(value) + '"> <input type="submit" name="go" value="Go"> <input type="submit" name="fulltext" value="Search"></form>';
  }
  function change(x) {
    return when(x.timestamp) + ' . . ' + link(x.title) + (x.newlen !== undefined ? ' . . (' + x.newlen + ' bytes)' : '') +
      ' . . ' + esc(x.user || '') + (x.comment ? ' <i>(' + esc(x.comment) + ')</i>' : '');
  }

  function special(name, sub, p, done, failed) {
    var q = p.query, key = name.toLowerCase();
    function say(title, body) { done({ title: title, body: body, special: true }); }
    if (key === 'search') {
      var words = (q.search || '').trim();
      if (!words) return say('Search', field('search', ''));
      var results = function () {
        var hits = [], have = {};
        each(spellings(words), function (spelt, next) {
          ask({ action: 'query', list: 'search', srsearch: spelt, srlimit: 20, srprop: 'snippet|size' }, function (r) {
            ((r.query && r.query.search) || []).forEach(function (x) {
              if (!have.hasOwnProperty(x.title)) { have[x.title] = true; hits.push(x); }
            });
            next();
          }, failed);
        }, function () {
          var rows = hits.slice(0, 20).map(function (x) {
            /* the snippet is the wiki's own, with the words marked: only the marks stay */
            var s = esc(x.snippet.replace(/<span class="searchmatch">/g, '\u0001').replace(/<\/span>/g, '\u0002')
              .replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, '&')
              .replace(/&lt;/g, '<').replace(/&gt;/g, '>')).replace(/\u0001/g, '<b>').replace(/\u0002/g, '</b>');
            return link(x.title) + '<br><small>' + s + '</small>';
          });
          say('Search results', field('search', words) + (rows.length ? bullets(rows) : nothing()));
        });
      };
      if (q.fulltext !== undefined) return results();
      /* Go: straight to a page of that name, if there is one */
      return ask({ action: 'query', titles: spellings(words).join('|'), redirects: 1 }, function (r) {
        var page = ((r.query && r.query.pages) || []).filter(function (p) { return !p.missing && !p.invalid; })[0];
        if (page) done({ goto: address(page.title) });
        else results();
      }, failed);
    }
    if (key === 'random') {
      return ask({ action: 'query', list: 'random', rnnamespace: 0, rnlimit: 1 }, function (r) {
        done({ goto: address(r.query.random[0].title) });
      }, failed);
    }
    if (key === 'recentchanges' || key === 'newpages') {
      var news = key === 'newpages';
      var params = { action: 'query', list: 'recentchanges', rclimit: 100, rcprop: 'title|timestamp|user|comment|sizes' };
      if (news) { params.rctype = 'new'; params.rcnamespace = 0; }
      return ask(params, function (r) {
        var rows = r.query.recentchanges.map(change);
        say(news ? 'New pages' : 'Recent changes', rows.length ? bullets(rows) : nothing());
      }, failed);
    }
    if (key === 'allpages') {
      var all = { action: 'query', list: 'allpages', aplimit: 200 };
      if (q.from) all.apfrom = q.from;
      return ask(all, function (r) {
        var more = r['continue'] && r['continue'].apcontinue;
        say('All pages', bullets(r.query.allpages.map(function (x) { return link(x.title); })) +
          (more ? '<p>' + link('Special:AllPages', 'Next page (' + spaced(more) + ')', { from: more }) + '</p>' : ''));
      }, failed);
    }
    if (key === 'categories') {
      return ask({ action: 'query', list: 'allcategories', aclimit: 500, acprop: 'size' }, function (r) {
        say('Categories', bullets(r.query.allcategories.map(function (x) {
          return link('Category:' + x.category, x.category) + ' (' + x.size + ')';
        })));
      }, failed);
    }
    if (key === 'whatlinkshere' && sub) {
      return ask({ action: 'query', list: 'backlinks', bltitle: sub, bllimit: 200 }, function (r) {
        var rows = r.query.backlinks.map(function (x) { return link(x.title); });
        say('Pages that link to "' + sub + '"', '<p>' + link(sub, '← ' + sub) + '</p>' + (rows.length ? bullets(rows) : nothing()));
      }, failed);
    }
    if (key === 'specialpages') {
      return say('Special pages', bullets(SPECIALS.map(function (s) { return link('Special:' + s[0], s[1]); })));
    }
    say(name, '<p>This page cannot be opened. The ' + NAME + ' is shown here for reading only.</p>');
  }

  function noText(title) {
    return '<div class="noarticletext"><p>There is currently no text in this page. You can ' +
      link('Special:Search', 'search for this page title', { search: title, fulltext: '1' }) + ' in other pages.</p></div>';
  }

  function source(title, done, failed) {
    ask({ action: 'query', titles: title, prop: 'revisions', rvprop: 'content', rvslots: 'main' }, function (r) {
      var page = r.query.pages[0], rev = page.revisions && page.revisions[0];
      done({
        title: 'View source for ' + page.title, page: page.title,
        body: rev ? '<p>' + link(page.title, '← ' + page.title) + '</p><textarea readonly rows="25" cols="80" ' +
          'style="width:100%;box-sizing:border-box">' + esc(rev.slots.main.content) + '</textarea>' : noText(page.title)
      });
    }, failed);
  }

  function history(title, done, failed) {
    ask({ action: 'query', titles: title, prop: 'revisions', rvprop: 'timestamp|user|comment|size', rvlimit: 100 }, function (r) {
      var page = r.query.pages[0];
      var rows = (page.revisions || []).map(function (x) {
        return when(x.timestamp) + ' . . ' + esc(x.user || '') + ' . . (' + x.size + ' bytes)' +
          (x.comment ? ' <i>(' + esc(x.comment) + ')</i>' : '');
      });
      done({ title: 'Revision history of "' + page.title + '"', page: page.title,
             body: '<p>' + link(page.title, '← ' + page.title) + '</p>' + (rows.length ? bullets(rows) : noText(page.title)) });
    }, failed);
  }

  /* the pages in a category, or the picture a file page is about */
  function extras(title, done, failed) {
    if (/^Category:/i.test(title)) {
      return ask({ action: 'query', list: 'categorymembers', cmtitle: title, cmlimit: 500, cmprop: 'title|type' }, function (r) {
        var by = { subcat: [], page: [], file: [] };
        r.query.categorymembers.forEach(function (x) {
          by[x.type].push(link(x.title, x.type === 'subcat' ? x.title.replace(/^Category:/, '') : x.title));
        });
        var name = title.replace(/^Category:/i, '');
        done((by.subcat.length ? '<h2>Subcategories</h2>' + bullets(by.subcat) : '') +
          (by.page.length ? '<h2>Pages in category "' + esc(name) + '"</h2>' + bullets(by.page) : '') +
          (by.file.length ? '<h2>Media in category "' + esc(name) + '"</h2>' + bullets(by.file) : ''));
      }, failed);
    }
    if (/^(File|Image):/i.test(title)) {
      return ask({ action: 'query', titles: title, prop: 'imageinfo', iiprop: 'url|size', iiurlwidth: 580 }, function (r) {
        var page = r.query.pages[0], i = page.imageinfo && page.imageinfo[0];
        done(i ? '<div class="fullImageLink"><a href="' + esc(i.url) + '"><img src="' + esc(i.thumburl || i.url) +
          '" alt="' + esc(page.title) + '" style="max-width:100%;height:auto"></a></div><p>' +
          i.width + ' × ' + i.height + ' pixels</p>' : '');
      }, failed);
    }
    done('');
  }

  function article(title, p, done, failed) {
    var params = { action: 'parse', page: title, prop: 'text|displaytitle|categories', redirects: 1, disableeditsection: 1 };
    ask(params, function (r) {
      var got = r.parse, name = got ? got.title : title;
      if (!got && r.error && r.error.code === 'invalidtitle') {
        return done({ title: 'Bad title', body: '<p>The requested page title is invalid.</p>', special: true });
      }
      if (!got && !(r.error && r.error.code === 'missingtitle')) return failed();
      extras(name, function (more) {
        var out = {
          title: name, page: name, missing: !got,
          heading: got && got.displaytitle,
          body: (got ? tidy(got.text) : (more ? '' : noText(name))) + more,
          categories: got ? got.categories.filter(function (c) { return !c.hidden; }).map(function (c) { return spaced(c.category); }) : [],
          hidden: got ? got.categories.filter(function (c) { return c.hidden; }).map(function (c) { return spaced(c.category); }) : [],
          from: got && got.redirects && got.redirects.length ? got.redirects[0].from : ''
        };
        /* when it was last edited, and whether anything is on its discussion page */
        var talk = talkPage(name);
        ask({ action: 'query', titles: talk || name, prop: 'info' }, function (q) {
          if (talk) out.noTalk = !!q.query.pages[0].missing;
          ask({ action: 'query', titles: name, prop: 'revisions', rvprop: 'timestamp' }, function (r2) {
            var page = r2.query.pages[0];
            out.edited = page.revisions && page.revisions[0].timestamp;
            clocks(out, done);
          }, function () { clocks(out, done); });
        }, function () { clocks(out, done); });
      }, failed);
    }, failed);
  }

  /* ---------- the skin ---------- */

  function document_(v) {
    var page = v.page, talk = page ? talkPage(page) : '';
    var views = page ? [
      '<strong>' + link(page, 'View source', { action: 'edit' }) + '</strong>',
      talk ? link(talk, 'Discuss this page', v.noTalk ? { redlink: '1' } : null, v.noTalk ? 'new' : '') : '',
      link(page, 'Page history', { action: 'history' })
    ].filter(Boolean) : [];
    var top = [link(MAIN), link('Special:RecentChanges', 'Recent changes')].concat(views, [
      link('Special:UserLogin', 'Log in')
    ]);
    var picker = '<form id="specialpages" method="get" action="' + SITE + '/w/index.php"><select name="title">' +
      '<option value="Special:SpecialPages">Special pages</option>' +
      SPECIALS.map(function (s) { return '<option value="Special:' + s[0] + '">' + s[1] + '</option>'; }).join('') +
      '</select><input type="submit" value="Go"></form>';
    function category(c) { return link('Category:' + c, c); }
    var normal = v.categories && v.categories.length
      ? '<div id="mw-normal-catlinks" class="mw-normal-catlinks">' + link('Special:Categories', 'Categories') + ': ' +
        bullets(v.categories.map(category)) + '</div>' : '';
    var hidden = v.hidden && v.hidden.length
      ? '<div id="mw-hidden-catlinks" class="mw-hidden-catlinks mw-hidden-cats-hidden">Hidden categories: ' +
        bullets(v.hidden.map(category)) + '</div>' : '';
    var cats = normal || hidden ? '<div id="catlinks" class="catlinks">' + normal + hidden + '</div>' : '';
    var at = page || (v.special ? 'Special:' + v.title : v.title), ns = space(at);
    var named = underscored(at).replace(/[^\w\u0080-\uffff-]/g, '_');
    var bottom = views.concat(page ? [link('Special:WhatLinksHere/' + page, 'What links here')] : []);
    return '<!DOCTYPE html><html class="client-nojs skin-theme-clientpref-day skin-theme-clientpref-thumb-standard" lang="en" dir="ltr">' +
      '<head><meta charset="utf-8">' +
      /* nothing in the page may run, load a frame or send a form of its own */
      '<meta http-equiv="Content-Security-Policy" content="script-src \'none\'; object-src \'none\'; frame-src \'none\'; form-action \'none\'">' +
      '<meta name="referrer" content="no-referrer">' +
      '<base href="' + SITE + '/wiki/">' +
      STYLES.map(function (s) { return '<link rel="stylesheet" href="' + s.replace(/&/g, '&amp;') + '">'; }).join('') +
      '<style>html{overflow:hidden;background:#fff}body{margin:0;padding:8px}' +
      /* the infobox sits at the side, as on a desktop screen */
      '@media(min-width:480px){.mw-parser-output .infobox{float:right;clear:right;margin-left:1em;width:22em}}' +
      '</style></head>' +
      '<body class="mediawiki ltr sitedir-ltr mw-hide-empty-elt ns-' + ns.n + (ns.n < 0 ? ' ns-special' : ns.talk ? ' ns-talk' : ' ns-subject') +
      ' page-' + esc(named) + ' rootpage-' + esc(named) + ' skin-nostalgia action-view">' +
      '<div id="content"><div id="top">' +
      '<div id="logo"><a href="https://' + BASE + MAIN + '"><img style="float:right" src="' + LOGO + '" alt="[HomePage]"></a></div>' +
      '<h1 class="pagetitle">' + (v.heading ? tidy(v.heading) : esc(v.title)) + '</h1>' +
      '<p class="subtitle"></p><div id="mw-content-subtitle">' +
      (v.from ? '<span class="mw-redirectedfrom">(Redirected from ' + esc(v.from) + ')</span>' : '') + '</div>' +
      '<div id="topbar">' + top.join(' |\n') + ' |\n' + picker + '<br>' +
      '<div id="siteNotice"></div>' +      /* empty, but the skin draws its border: the line under the links */
      (page ? link(page, 'Printable version') + ' | ' : '') + link(NAME + ':General disclaimer', 'Disclaimers') + ' | ' +
      '<a href="https://meta.miraheze.org/wiki/Special:MyLanguage/Privacy_Policy">Privacy policy</a>' + (w.categoriesAtFoot ? '' : cats) +
      '<br clear="all"></div><hr></div>' +
      '<div id="article"><div id="mw-content-text" class="mw-body-content">' + v.body + '</div>' +
      (page && !v.missing ? '<div class="printfooter">Retrieved from "<a href="https://' + esc(address(page)) + '">https://' +
        esc(address(page)) + '</a>"</div>' : '') +
      (w.categoriesAtFoot && cats ? '<hr>' + cats : '') +
      '</div><br clear="all"><div id="footer"><hr>' + bottom.join(' | \n') + '<br><br><br>' +
      (v.edited ? ' This page was last edited on ' + dated(v.edited).day + ', at ' + dated(v.edited).time + '.' : '') +
      ' Content is available under All Rights Reserved unless otherwise noted.<br>' +
      link(MAIN) + ' | ' + link(NAME + ':About', 'About ' + NAME) + ' | ' +
      '<form id="searchform" class="inline" method="get" action="' + SITE + '/wiki/Special:Search">' +
      '<input type="text" id="searchInput" name="search" size="19"> <input type="submit" name="go" value="Go">&#160;' +
      '<input type="submit" name="fulltext" value="Search"></form></div></body></html>';
  }

  /* Fetches the page at one of the wiki's addresses. done gets { title, doc } (a whole HTML
     document) or { goto: address } where the page leads elsewhere; failed if the wiki does
     not answer. */
  function load(url, done, failed) {
    var p = parts(url), title = p.title;
    function finish(v) {
      if (v.goto) return done(v);
      done({ title: v.title + ' - ' + NAME, doc: document_(v), hash: p.hash });
    }
    try {
      var m = /^Special:([^\/]*)\/?(.*)$/i.exec(title);
      if (m) special(m[1], m[2], p, finish, failed);
      else if (p.query.action === 'edit') source(title, finish, failed);
      else if (p.query.action === 'history') history(title, finish, failed);
      else article(title, p, finish, failed);
    } catch (e) { failed(); }
  }

  /* ---------- for Citrouille Search ---------- */

  /* the wiki itself, for words that are its name or address, with or without the umlaut */
  function plain(words) { return String(words).toLowerCase().replace(/ä|ae/g, 'a').replace(/ö|oe/g, 'o'); }
  function front(words) {
    var typed = plain(words).replace(/^(https?:\/\/)?(kn\.|www\.)?|\.org\/?$|\s+/g, '');
    return typed.length >= 5 && plain(NAME).indexOf(typed) === 0
      ? { url: address(MAIN), title: NAME, extract: w.extract, name: NAME } : null;
  }

  var searched = {};        /* what has been looked up already, by the words */
  function found(words) { return searched.hasOwnProperty(words) ? searched[words] : null; }

  /* the pages of its content holding the words: done gets [{ url, title, name, exact,
     byTitle }], a page of that very name first, then those with the words in their titles,
     then in their text */
  function search(words, done, failed) {
    if (found(words)) return done(found(words));
    var out = [], have = {};
    function take(title, how) {
      if (have.hasOwnProperty(title)) return;
      have[title] = true;
      out.push({ url: address(title), title: title, name: NAME, exact: how === 'exact', byTitle: how !== 'text' });
    }
    /* a redirect that matches stands for the page it leads to */
    function list(spelt, what, then) {
      ask({ action: 'query', generator: 'search', gsrsearch: spelt, gsrwhat: what, gsrnamespace: w.content.join('|'), gsrlimit: 50, redirects: 1 },
          function (r) {
        var q = r.query || {}, at = {};
        (q.redirects || []).forEach(function (x) { if (x.index) at[x.to] = x.index; });
        (q.pages || []).filter(function (p) { return !p.missing && w.content.indexOf(p.ns) >= 0; })
          .sort(function (a, b) { return (a.index || at[a.title]) - (b.index || at[b.title]); })
          .forEach(function (p) { take(p.title, what); });
        then();
      }, failed);
    }
    var names = [], spelt = spellings(words);
    spelt.forEach(function (x) {
      var name = x.replace(/[|#<>\[\]{}]/g, ' ');
      (w.caseSensitive ? [name, name.toLowerCase(), name.charAt(0).toUpperCase() + name.slice(1)] : [name]).forEach(function (n) {
        if (names.indexOf(n) < 0) names.push(n);
      });
    });
    ask({ action: 'query', titles: names.join('|'), redirects: 1 }, function (r) {
      ((r.query && r.query.pages) || []).forEach(function (page) {
        if (!page.missing && !page.invalid && !page.interwiki) take(page.title, 'exact');
      });
      var asks = [];
      ['title', 'text'].forEach(function (what) { spelt.forEach(function (x) { asks.push([x, what]); }); });
      each(asks, function (a, next) { list(a[0], a[1], next); }, function () { searched[words] = out; done(out); });
    }, failed);
  }

  /* gives each hit its page's opening words, as .extract */
  function describe(hits, done) {
    var want = hits.filter(function (h) { return h.extract === undefined; });
    if (!want.length) return done();
    ask({ action: 'query', titles: want.map(function (h) { return h.title; }).join('|'), prop: 'extracts|pageprops',
          exintro: 1, explaintext: 1, exsentences: 2, exlimit: 'max', redirects: 1 }, function (r) {
      var q = r.query || {}, to = {}, by = {};
      (q.redirects || []).forEach(function (x) { to[x.from] = x.to; });
      (q.pages || []).forEach(function (p) { by[p.title] = p; });
      want.forEach(function (h) {
        var p = by[to[h.title] || h.title] || {};
        var text = String(p.extract || (p.pageprops && p.pageprops.description) || '').replace(/\s+/g, ' ').trim();
        h.extract = text.length > 160 ? text.slice(0, 160).replace(/\s+\S*$/, '') + '...' : text;
      });
      done();
    }, done);
  }

  /* where a form in one of the wiki's pages leads */
  function formAddress(form, button) {
    var get = function (n) { var e = form.querySelector('[name="' + n + '"]'); return e ? e.value : ''; };
    if (form.id === 'specialpages') return address(get('title'));
    var q = { search: get('search') };
    if (button && button.name === 'fulltext') q.fulltext = '1';
    return address('Special:Search', q);
  }

  /* the title to show while a page is on its way */
  function guess(url) { return parts(url).title + ' - ' + NAME; }

  return { match: match, canon: canon, load: load, guess: guess, formAddress: formAddress,
           front: front, search: search, found: found, describe: describe,
           icon: ICON, name: NAME };
  }

  /* ---------- both of them, for Citrouille Search ---------- */

  /* one list from each wiki's: those of that very name first, then of the words in titles,
     then in text, the wikis taking turns */
  function merged(lists) {
    var out = [], longest = Math.max.apply(null, lists.map(function (l) { return l.length; }));
    for (var i = 0; i < longest; i++) lists.forEach(function (l) { if (l[i]) out.push(l[i]); });
    function rank(h) { return h.exact ? 0 : h.byTitle ? 1 : 2; }
    return [0, 1, 2].reduce(function (all, n) { return all.concat(out.filter(function (h) { return rank(h) === n; })); }, []);
  }
  function found(words) {
    var lists = readers.map(function (r) { return r.found(words); });
    return lists.every(Boolean) ? merged(lists) : null;
  }
  /* a wiki that does not answer is left out; failed only if neither does */
  function search(words, done, failed) {
    var lists = [], left = readers.length, answered = 0;
    function one() {
      if (--left) return;
      if (answered) done(merged(lists.filter(Boolean))); else failed();
    }
    readers.forEach(function (r, i) {
      r.search(words, function (hits) { lists[i] = hits; answered++; one(); }, one);
    });
  }
  function describe(hits, done) {
    var left = readers.length;
    readers.forEach(function (r) {
      r.describe(hits.filter(function (h) { return r.match(h.url); }), function () { if (!--left) done(); });
    });
  }

  return {
    match: function (url) { return !!of(url); },
    canon: function (url) { return of(url).canon(url); },
    load: function (url, done, failed) { of(url).load(url, done, failed); },
    guess: function (url) { return of(url).guess(url); },
    icon: function (url) { return (of(url) || readers[0]).icon; },
    /* a form in one of their pages sends to the wiki it is on */
    formAddress: function (form, button) { return (of(form.action) || readers[0]).formAddress(form, button); },
    front: function (words) { return readers.map(function (r) { return r.front(words); }).filter(Boolean)[0] || null; },
    search: search, found: found, describe: describe
  };
})();
