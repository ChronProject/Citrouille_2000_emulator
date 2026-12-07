// Citrouille Search's relay: a Cloudflare Worker (see relay/README.md).
//
// The emulator's browser shows a real website in a frame. A page may not read the address of
// another site framed in it, so the address box could not follow links. The relay fetches the
// page and hands it on with two changes: its links lead back through the relay, and a short
// script tells the emulator the page's address, title and size, and where it is right-clicked.
// It also hands the emulator a picture, sound or video to be saved on its disk (/m/).
//
// What it will not do:
//   - show a page whose owner forbids framing (X-Frame-Options, CSP frame-ancestors);
// A page's own frames are asked for under /f/. Their parent is a sandboxed page with no origin
// to name, so they cannot be held to ALLOWED; they are sandboxed by their own headers instead.
//   - serve a page to anything but a frame inside the emulator, or a file to anything but the
//     emulator's own script (ALLOWED below), so it is no use as a general proxy or for passing
//     a copied page off as the real one;
//   - hand over a file to be saved that is not a picture, sound or video, or is over 3 MB;
//   - carry cookies either way, or send anything but a GET.

const ALLOWED = ['https://chronproject.github.io', 'http://localhost:*', 'http://127.0.0.1:*'];
const LIMIT = 3 * 1024 * 1024;                       // the largest page it will rewrite
const ORIGINS = new RegExp('^(' + ALLOWED.map(a => a.replace(/\./g, '\\.').replace('*', '\\d+')).join('|') + ')$');

const PRIVATE = /^(localhost|.*\.local|.*\.internal|127\.|10\.|0\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[)/i;

function reply(status, title, text) {
  const html = '<!DOCTYPE html><meta charset="utf-8"><title>' + title + '</title>' +
    '<body style="font:13px Arial,sans-serif;padding:12px;margin:0;background:#fff;color:#000">' +
    '<h3 style="margin:0 0 8px">' + title + '</h3><p>' + text + '</p>';
  return html;
}

function answer(status, body, type, nested) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': type || 'text/html; charset=utf-8',
      'Content-Security-Policy': nested ? 'sandbox allow-scripts allow-forms' : 'frame-ancestors ' + ALLOWED.join(' '),
      'Referrer-Policy': 'no-referrer',
      'Cache-Control': 'private, max-age=300',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}

// a page it cannot show: the emulator is told, and puts up its own error page in its place
function fail(status, kind, address, nested) {
  return answer(status, '<!DOCTYPE html><meta charset="utf-8"><meta name="c2k-fail" content="' + kind + '">' +
    '<title>The page cannot be displayed</title><body style="font:13px Arial,sans-serif;padding:12px;margin:0;background:#fff;color:#000">' +
    '<h3 style="margin:0">The page cannot be displayed</h3>' +
    '<script>parent.postMessage({ c2k: "fail", url: ' + JSON.stringify(address).replace(/</g, '\\u003c') + ' }, "*");</script>', null, nested);
}

// the script each page carries: it reports to the emulator and handles links within the page.
// A page that is not inside another is framed at its full size and scrolled by the emulator's
// own bars, so its own are never drawn (the wheel still works in it)
function reporter(address, nested) {
  const bars = nested ? '' : '<style>html{scrollbar-width:none!important}html::-webkit-scrollbar{display:none!important}</style>';
  return bars + '<script>(function () {' +
    'var url = ' + JSON.stringify(address).replace(/</g, '\\u003c') + ';' +
    'var held = 0, across = 0, room = 0, was = -1, kept = 0;' +
    /* where the contents of an element end: its elements and loose text, but not what a box
       of its own scrolls or clips, nor what is fixed to the window */
    'function ends(e, low) { for (var n = e.firstChild; n; n = n.nextSibling) {' +
    '  var r, s = null;' +
    '  if (n.nodeType === 1) { s = getComputedStyle(n); if (s.display === "none" || s.position === "fixed") continue; r = n.getBoundingClientRect(); }' +
    '  else if (n.nodeType === 3 && /\\S/.test(n.nodeValue)) { var g = document.createRange(); g.selectNode(n); r = g.getBoundingClientRect(); }' +
    '  else continue;' +
    '  if (r.height && r.width) low = Math.max(low, r.bottom + pageYOffset);' +
    '  if (s && s.overflowY === "visible") low = ends(n, low); }' +
    ' return low; }' +
    /* an app-like page fills the window and scrolls a box of its own, which would be a second
       bar inside the browser's: such a box is let out to its full length, with what holds it
       (not what is fixed to the window, which could then not be scrolled at all) */
    (nested ? 'function unfold() { }' :
      'function unfold() { var b = document.body; if (!b) return;' +
      ' var all = [b].concat([].slice.call(b.getElementsByTagName("*")));' +
      ' for (var i = 0; i < all.length; i++) { var e = all[i], n;' +
      '  if (e.scrollHeight <= e.clientHeight + 1 || e.clientHeight < innerHeight * 0.75 || e.clientWidth < innerWidth * 0.6) continue;' +
      '  if (e === document.scrollingElement || /^(TEXTAREA|SELECT)$/.test(e.tagName) || !/auto|scroll/.test(getComputedStyle(e).overflowY)) continue;' +
      '  for (n = e; n && getComputedStyle(n).position !== "fixed"; n = n.parentElement) { }' +
      '  if (n) continue;' +
      '  for (n = e; n; n = n.parentElement) { var p = getComputedStyle(n).position;' +
      '   n.style.setProperty("height", "auto", "important"); n.style.setProperty("max-height", "none", "important");' +
      '   n.style.setProperty("overflow", "visible", "important");' +
      '   if (p === "absolute") n.style.setProperty("bottom", "auto", "important"); } } }') +
    'function send(resized, tall, wider) { unfold(); var d = document.documentElement, b = document.body || d, s = getComputedStyle(b);' +
    ' var h = Math.max(b.scrollHeight, b.getBoundingClientRect().bottom);' +
    /* a body that fills the frame (old pages in quirks mode, or height: 100%) says how tall
       the frame is, not the page: a frame once too tall would never shrink */
    ' if (h >= innerHeight - 1 && b.tagName === "BODY") h = (ends(b, 0) + (parseInt(s.paddingBottom, 10) || 0)) || h;' +
    ' h += parseInt(s.marginBottom, 10) || 0;' +
    /* a height the watch found short is kept for as long as the page measures the same, or
       the next timed report would take it back and the end of the page would jump */
    ' h = Math.ceil(h); if (tall > h) { was = h; kept = tall; } if (h === was) h = kept;' +
    ' var l = document.querySelector("link[rel~=icon]"), icon = "";' +
    ' try { icon = l && l.href ? l.href : new URL("/favicon.ico", url).href; } catch (e) { }' +
    ' if (!held) { across = Math.ceil(Math.max(d.scrollWidth, b.scrollWidth)); room = d.clientWidth; }' +
    /* the watch has seen it run past the frame as it is now, whatever was last measured */
    ' if (wider) { across = Math.max(across, wider); room = Math.min(room, innerWidth); }' +
    ' parent.postMessage({ c2k: "page", url: url, title: document.title, icon: icon, resized: resized === true,' +
    /* a width only where the page runs wider than its own frame: the emulator's window may
       have narrowed by a scroll bar since */
    ' width: across > room + 1 ? across : 0, height: Math.ceil(h), held: held }, "*"); }' +
    /* what still runs past the frame (pictures that came late, margins not counted) is
       reported again. A page that grows with its frame would be given a longer one for ever,
       so it is left alone once the frame has grown twice and as much still runs past, or six
       times in all with anything still past (what runs past may grow in step, as with 110vh) */
    (nested ? '' :
      'var last = "", size = "", grew = 0, still = 0, chased = 0;' +
      'var watch = setInterval(function () { unfold(); var e = document.scrollingElement || document.documentElement;' +
      ' var over = e.scrollHeight - innerHeight, side = e.scrollWidth - innerWidth;' +
      ' if (over <= 1 && side <= 4) { last = ""; return; }' +
      ' var k = Math.max(0, over) + "," + Math.max(0, side), now = innerWidth + "," + innerHeight;' +
      ' if (k === last && now !== size) { if (++grew > 1) { clearInterval(watch); return; } }' +
      ' if (last && now !== size && document.readyState === "complete" && ++chased > 6) { clearInterval(watch); return; }' +
      ' if (k === last && now === size) { if (++still > 5) return; } else still = 0;' +
      ' last = k; size = now;' +
      ' send(false, over > 1 ? e.scrollHeight : 0, side > 4 ? e.scrollWidth : 0); }, 700);') +
    /* where the frame is held wider than the window, text still wraps at the window */
    'addEventListener("message", function (e) { if (e.source !== parent || !e.data || e.data.c2k !== "hold") return;' +
    ' held = +e.data.width || 0; document.documentElement.style.width = held ? held + "px" : ""; send(true); });' +
    'function first() { send(); }' +
    'addEventListener("DOMContentLoaded", first); addEventListener("load", first); setTimeout(first, 1200); setTimeout(first, 4000);' +
    /* the page reflows when the window is made wider or narrower: say how big it is now */
    'var wide = innerWidth, wait; addEventListener("resize", function () { if (innerWidth === wide) return; wide = innerWidth;' +
    ' clearTimeout(wait); wait = setTimeout(function () { send(true); }, 100); });' +
    /* the emulator cannot see a link being followed in here: say the page is being left */
    'addEventListener("pagehide", function () { parent.postMessage({ c2k: "leaving" }, "*"); });' +
    /* A script that sets location.href, or assigns or replaces the location, would take this
       frame to the real site, past the relay, and nothing would tell the emulator where it had
       gone. rewrite() has the scripts and handlers written into the page say __c2k.href = ...
       and __c2k.assign(...) instead, which go through the relay. A script the site serves as a
       file is not rewritten, and a browser will not let this page catch its moves (the
       Navigation API does not report a move to another origin from a sandboxed frame) */
    'function go(to) { var s = String(to);' +
    ' if (s.charAt(0) === "#") { location.hash = s; return; }' +
    ' var u; try { u = new URL(s, document.baseURI); } catch (x) { location.href = s; return; }' +
    ' location.href = /^https?:$/.test(u.protocol) ? location.origin + (location.pathname.indexOf("/f/") === 0 ? "/f/" : "/p/") + u.href : s; }' +
    'window.__c2k = { set href(v) { go(v); }, assign: go, replace: go };' +
    'addEventListener("click", function (e) {' +
    ' var a = e.target.closest && e.target.closest("a[data-c2k-anchor]"); if (!a) return; e.preventDefault();' +
    ' var n = a.getAttribute("data-c2k-anchor"), t = n && (document.getElementById(n) || document.getElementsByName(n)[0]);' +
    ' parent.postMessage({ c2k: "anchor", top: t ? Math.round(t.getBoundingClientRect().top + pageYOffset) : 0 }, "*"); }, true);' +
    /* the emulator puts up its own menu, unless the page has taken the right click for itself */
    'addEventListener("contextmenu", function (e) { if (e.defaultPrevented) return; e.preventDefault();' +
    ' var n = e.target, k = n.tagName, a = n.closest && n.closest("a[href], area[href]"), m = null;' +
    ' if (k === "IMG" || k === "INPUT" && n.type === "image") m = { kind: "picture", src: n.currentSrc || n.src };' +
    ' if (k === "VIDEO" || k === "AUDIO") m = { kind: k.toLowerCase(), src: n.currentSrc || n.src };' +
    ' parent.postMessage({ c2k: "menu", x: e.clientX, y: e.clientY, media: m,' +
    ' href: a && !a.hasAttribute("data-c2k-anchor") ? String(a.href) : "" }, "*"); });' +
    'addEventListener("mousedown", function () { parent.postMessage({ c2k: "down" }, "*"); }, true);' +
    /* a drop-down list: the host's own would show the host's pointer, so the emulator is
       asked to open the machine's, and says which was picked */
    'var list = null, via = null;' +
    'addEventListener("mousedown", function (e) { var s = e.target.closest && e.target.closest("select");' +
    ' if (!s || e.button || e.defaultPrevented || s.disabled || s.multiple || s.size > 1) return;' +
    ' e.preventDefault(); s.focus(); list = s; via = null; var r = s.getBoundingClientRect();' +
    ' parent.postMessage({ c2k: "list", x: r.left, y: r.top, w: r.width, h: r.height, at: s.selectedIndex,' +
    ' items: [].map.call(s.options, function (o) { var g = o.parentNode.tagName === "OPTGROUP" ? o.parentNode : null;' +
    '  return { text: o.label || o.text, off: o.disabled || !!(g && g.disabled), group: g ? g.label : "" }; }) }, "*"); });' +
    'addEventListener("message", function (e) { var d = e.data; if (e.source !== parent || !d || d.c2k !== "pick") return;' +
    ' if (via) { via.postMessage(d, "*"); return; }' +
    ' if (!list || !list.options[d.at] || list.selectedIndex === d.at) return; list.selectedIndex = d.at;' +
    ' list.dispatchEvent(new Event("input", { bubbles: true })); list.dispatchEvent(new Event("change", { bubbles: true })); });' +
    /* a link into another frame by its name: a sandboxed frame may only steer frames inside
       itself, so it asks upwards until the page that holds that frame is reached */
    'function named(n) { var f = document.querySelectorAll("iframe, frame");' +
    ' for (var i = 0; i < f.length; i++) if (f[i].name === n) return f[i]; return null; }' +
    'addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a[href], area[href]");' +
    ' if (!a || e.defaultPrevented || a.hasAttribute("data-c2k-anchor")) return;' +
    ' var b = document.querySelector("base[target]"), t = a.getAttribute("target") || (b && b.getAttribute("target")) || "";' +
    ' if (!t || t.charAt(0) === "_" || named(t)) return; e.preventDefault();' +
    ' parent.postMessage({ c2k: "open", name: t, href: String(a.href) }, "*"); });' +
    /* a middle click, or a click with Ctrl or Shift, would have the real browser open a tab or
       window of its own: the emulator is asked for one of its tabs instead. A link to a place
       on this page opens the page */
    'function aside(e) { var a = e.target.closest && e.target.closest("a[href], area[href]");' +
    ' if (!a || e.defaultPrevented) return;' +
    ' var to = a.hasAttribute("data-c2k-anchor") ? location.href : String(a.href);' +
    ' if (!/^https?:/i.test(to)) return; e.preventDefault(); e.stopImmediatePropagation();' +
    ' parent.postMessage({ c2k: "open", tab: true, href: to }, "*"); }' +
    'addEventListener("auxclick", function (e) { if (e.button === 1) aside(e); });' +
    'addEventListener("click", function (e) { if (e.ctrlKey || e.metaKey || e.shiftKey) aside(e); }, true);' +
    /* the emulator's pointers, handed down to this page and the frames inside it */
    'var pointers = "";' +
    'addEventListener("message", function (e) { var d = e.data; if (!d) return;' +
    ' var f = document.querySelectorAll("iframe, frame"), i;' +
    ' if (e.source === parent && d.c2k === "cursors") { pointers = String(d.css);' +
    '  var s = document.getElementById("c2k-pointers") || (document.head || document.documentElement).appendChild(document.createElement("style"));' +
    '  s.id = "c2k-pointers"; s.textContent = pointers;' +
    '  for (i = 0; i < f.length; i++) if (f[i].contentWindow) f[i].contentWindow.postMessage(d, "*"); }' +
    ' else if (d.c2k === "page" && pointers && e.source !== parent) e.source.postMessage({ c2k: "cursors", css: pointers }, "*"); });' +
    /* from a frame inside this page: passed on, a right click counted from where that frame is */
    'addEventListener("message", function (e) { var d = e.data;' +
    ' if (e.source === parent || !d || !/^(menu|down|open|list)$/.test(d.c2k)) return;' +
    ' if (d.c2k === "open" && named(d.name)) { if (/\\/[pf]\\/https?:/.test(d.href)) named(d.name).src = d.href.replace("/p/", "/f/"); return; }' +
    ' var f = document.querySelectorAll("iframe, frame");' +
    ' if (d.c2k === "list") { via = e.source; list = null; }' +
    ' for (var i = 0; i < f.length; i++) if ((d.c2k === "menu" || d.c2k === "list") && f[i].contentWindow === e.source) {' +
    '  var r = f[i].getBoundingClientRect(); d.x += r.left; d.y += r.top; }' +
    ' parent.postMessage(d, "*"); });' +
    '})();</script>';
}

function attribute(tag, name) {
  const m = new RegExp('\\s' + name + '\\s*=\\s*("([^"]*)"|\'([^\']*)\'|([^\\s>]+))', 'i').exec(tag);
  if (!m) return null;
  return { whole: m[0], value: (m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4]).replace(/&amp;/g, '&') };
}
function set(tag, name, value) {
  const at = attribute(tag, name);
  const written = ' ' + name + '="' + value.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"';
  return at ? tag.replace(at.whole, written) : tag.replace(/^<[a-z]+/i, '$&' + written);
}

// a page's own script that moves it by setting its location (window.location.href = '...',
// location = '...', location.assign('...'), location.replace('...')) is made to say
// __c2k.href = ... and __c2k.assign(...), which the reporter defines to go through the relay
const MOVES = /(?<![\w$.]|\b(?:var|let|const)\s+)(?:(?:window|self|document|top|parent)\s*\.\s*)?location(?:\s*\.\s*href)?(?=\s*=(?!=))/g;
const CALLS = /(?<![\w$.])(?:(?:window|self|document|top|parent)\s*\.\s*)?location\s*\.\s*(assign|replace)(?=\s*\()/g;
const moves = code => code.replace(MOVES, '__c2k.href').replace(CALLS, '__c2k.$1');

// links, frames, forms and refreshes lead back through the relay; everything else (pictures,
// style sheets, scripts) is fetched by the visitor's browser from the site itself. A script
// written into the page, and the handlers of its elements, are rewritten as above; one the
// site serves as a file is not
export function rewrite(html, address, relay, nested) {
  let base = address;
  const declared = /<base\b[^>]*>/i.exec(html);
  let into = '';
  if (declared) {
    const h = attribute(declared[0], 'href'), t = attribute(declared[0], 'target');
    if (h) { try { base = new URL(h.value, address).href; } catch { } }
    if (t && t.value.charAt(0) !== '_') into = t.value;     // the frame its links open in
    html = html.replace(/<base\b[^>]*>/gi, '');
  }
  // inside: the address is for a frame within a page, not for the emulator's own frame
  const through = (value, inside) => {
    try {
      const u = new URL(value.trim(), base);
      return /^https?:$/.test(u.protocol) ? relay + (inside ? '/f/' : '/p/') + u.href : null;
    } catch { return null; }
  };
  html = html.replace(/<(a|area|frame|iframe|form)\b[^>]*>/gi, (tag, name) => {
    const kind = name.toLowerCase();
    const attr = kind === 'form' ? 'action' : kind === 'a' || kind === 'area' ? 'href' : 'src';
    if (kind === 'form' && /\smethod\s*=\s*["']?post/i.test(tag)) return tag;
    let at = attribute(tag, attr);
    if (kind === 'form' && !at) at = { value: address };
    if (!at) return tag;
    if (/^\s*javascript:/i.test(at.value)) return set(tag, attr, moves(at.value));
    if (at.value.charAt(0) === '#') return set(set(tag, 'data-c2k-anchor', at.value.slice(1)), attr, '#');
    const target = (attribute(tag, 'target') || { value: into }).value;
    const to = through(at.value, nested || kind === 'frame' || kind === 'iframe' || (!!target && target.charAt(0) !== '_'));
    if (!to) return tag;
    let out = set(tag, attr, to);
    if (attribute(out, 'target') && /^(a|area|form)$/.test(kind)) {
      if (/^_(blank|top|parent|new)$/i.test(target)) out = set(out, 'target', '_self');
    }
    return out;
  });
  html = html.replace(/<meta\b[^>]*http-equiv\s*=\s*["']?(refresh|content-security-policy)[^>]*>/gi, (tag, kind) => {
    if (kind.toLowerCase() !== 'refresh') return '';
    const c = attribute(tag, 'content'), m = c && /^(\s*[\d.]+\s*;\s*url\s*=\s*)['"]?(.*?)['"]?\s*$/i.exec(c.value);
    const to = m && through(m[2], nested);
    return to ? set(tag, 'content', m[1] + to) : tag;
  });
  html = html.replace(/(\son[a-z]+\s*=\s*)("[^"]*"|'[^']*')/gi, (all, left, value) => left + moves(value));
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (all, tag, code) => {
    const type = attribute(' ' + tag, 'type');
    if (/\ssrc\s*=/i.test(tag) || (type && !/javascript|ecmascript|module/i.test(type.value))) return all;
    return '<script' + tag + '>' + moves(code) + '</script>';
  });
  const head = '<base href="' + escape(base) + (into ? '" target="' + escape(into) : '') + '">' + reporter(address, nested);
  return /<head\b[^>]*>/i.test(html) ? html.replace(/<head\b[^>]*>/i, '$&' + head) : head + html;
}

function allowed(target, env, here) {
  const local = env && env.ALLOW_PRIVATE;
  return /^https?:$/.test(target.protocol) && (local || (!PRIVATE.test(target.hostname) && target.hostname !== here.hostname));
}

const ask = (target, accept) => fetch(target.href, {
  redirect: 'follow',
  headers: { 'User-Agent': 'Mozilla/5.0 (compatible; CitrouilleSearchRelay)', 'Accept': accept || '*/*' }
});

const escape = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// a picture, sound, video or text file opened by itself: put in a page, so that it too
// reports to the emulator and can be right-clicked
async function alone(upstream, type, address, nested) {
  const kind = type.split('/')[0].toLowerCase();
  let name = address.split(/[?#]/)[0].split('/').pop();
  try { name = decodeURIComponent(name); } catch { }
  let body;
  if (kind === 'text') {
    const bytes = await upstream.arrayBuffer();
    if (bytes.byteLength > LIMIT) return null;
    const charset = (/charset\s*=\s*["']?([\w-]+)/i.exec(type) || [])[1];
    let text;
    try { text = new TextDecoder(charset || 'utf-8').decode(bytes); } catch { text = new TextDecoder('utf-8').decode(bytes); }
    body = '<body style="margin:8px;background:#fff;color:#000"><pre>' + escape(text) + '</pre>';
  } else {
    if (upstream.body) upstream.body.cancel();
    const src = 'src="' + escape(address) + '"';
    body = '<body style="margin:0;background:#fff">' + (kind === 'image' ? '<img ' + src + ' alt="">'
      : kind === 'audio' ? '<audio ' + src + ' controls autoplay></audio>' : '<video ' + src + ' controls autoplay></video>');
  }
  return '<!DOCTYPE html><meta charset="utf-8"><title>' + escape(name) + '</title>' + reporter(address, nested) + body;
}

// a file for the emulator to save: read by its script, so it says which page may read it
async function file(request, env, here) {
  const origin = request.headers.get('Origin') || '';
  const ours = ORIGINS.test(origin);
  const headers = ours ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin' } : {};
  const no = status => new Response(null, { status, headers });
  if (request.method !== 'GET' || !ours) return no(403);
  let target;
  try { target = new URL(request.url.slice(request.url.indexOf('/m/') + 3).replace(/^(https?):\/(?!\/)/, '$1://')); }
  catch { return no(400); }
  if (!allowed(target, env, here)) return no(403);
  let upstream, bytes;
  try { upstream = await ask(target, request.headers.get('Accept')); } catch { return no(502); }
  if (!upstream.ok) return no(502);
  const type = upstream.headers.get('Content-Type') || 'application/octet-stream';
  if (!/^(image|audio|video)\/|^application\/(ogg|octet-stream)/i.test(type)) return no(415);
  if (+upstream.headers.get('Content-Length') > LIMIT) return no(413);
  try { bytes = await upstream.arrayBuffer(); } catch { return no(502); }
  if (bytes.byteLength > LIMIT) return no(413);
  return new Response(bytes, { headers: Object.assign({
    'Content-Type': type, 'Content-Security-Policy': "default-src 'none'; sandbox", 'Referrer-Policy': 'no-referrer',
    'Cache-Control': 'private, max-age=300', 'X-Content-Type-Options': 'nosniff'
  }, headers) });
}

export default {
  async fetch(request, env) {
    const here = new URL(request.url);
    const relay = here.origin;
    if (here.pathname.indexOf('/m/') === 0) return file(request, env, here);
    const asked = /^\/(p|f)\//.exec(here.pathname);
    if (request.method !== 'GET' || !asked) return answer(404, reply(404, 'Citrouille Search relay', 'Nothing here.'));
    const nested = asked[1] === 'f', at = request.url.indexOf(asked[0]);
    const dest = request.headers.get('Sec-Fetch-Dest');
    if (dest !== 'iframe' && dest !== 'frame') return answer(403, reply(403, 'Not for browsing directly', 'This relay only serves the emulator\'s browser.'));
    let target;
    try { target = new URL(request.url.slice(at + 3).replace(/^(https?):\/(?!\/)/, '$1://')); }
    catch { return fail(400, 'address', request.url.slice(at + 3), nested); }
    if (!allowed(target, env, here)) {
      return fail(403, 'forbidden', target.href, nested);
    }
    let upstream;
    try {
      upstream = await ask(target, request.headers.get('Accept'));
    } catch {
      return fail(502, 'unreachable', target.href, nested);
    }
    const final = upstream.url || target.href;
    const frames = upstream.headers.get('X-Frame-Options') ||
      /frame-ancestors(?!\s+\*)/i.test(upstream.headers.get('Content-Security-Policy') || '');
    if (frames) {
      return fail(200, 'refused', final, nested);
    }
    const type = upstream.headers.get('Content-Type') || 'application/octet-stream';
    if (upstream.ok && /^(image|audio|video)\/|^text\/plain/i.test(type)) {
      const page = await alone(upstream, type, final, nested);
      return page === null ? fail(200, 'large', final, nested) : answer(upstream.status, page, null, nested);
    }
    if (!/^text\/html|application\/xhtml/i.test(type)) return answer(upstream.status, upstream.body, type, nested);
    const bytes = await upstream.arrayBuffer();
    if (bytes.byteLength > LIMIT) return fail(200, 'large', final, nested);
    // old pages are often not UTF-8: read each in the encoding it names, send it as UTF-8
    let charset = (/charset\s*=\s*["']?([\w-]+)/i.exec(type) || [])[1];
    if (!charset) charset = (/<meta[^>]+charset\s*=\s*["']?([\w-]+)/i.exec(new TextDecoder('latin1').decode(bytes.slice(0, 4096))) || [])[1];
    let text;
    try { text = new TextDecoder(charset || 'utf-8').decode(bytes); }
    catch { text = new TextDecoder('utf-8').decode(bytes); }
    return answer(upstream.status, rewrite(text, final, relay, nested), null, nested);
  }
};
