/* Citrouille Tarte 2000 - what CD Player, Sound Recorder and Citrouille Media Player share

   The pictures on their transport buttons (assets/ui/media-glyphs.png, drawn by
   tools/build-media-art.py), and the few things all three do with sound: reading a wave file
   into samples, writing samples back out as a wave file, and telling the time the way
   their displays do. */

var MM = (function () {

  /* the order of the cells on the glyph sheet; the greyed copies are the row below */
  var GLYPHS = ['play', 'stop', 'pause', 'record', 'rewind', 'forward', 'previous', 'next',
                'back', 'skip', 'eject', 'speaker', 'muted', 'dot', 'mixer', 'spare'];

  function css() {
    if (document.getElementById('mm-css')) return;
    var s = document.createElement('style');
    s.id = 'mm-css';
    s.textContent =
      'button.w2k.mm-b > .mm-g{position:absolute;display:block;width:16px;height:16px;margin:0;' +
        'background:url(assets/ui/media-glyphs.png) no-repeat;background-position:calc(var(--gx) * -16px) 0}' +
      'button.w2k.mm-b:disabled > .mm-g{background-position:calc(var(--gx) * -16px) -16px}' +
      'button.w2k.mm-b{min-width:0;padding:0;position:relative;flex:0 0 auto}' +
      'button.w2k.mm-b:active:not(:disabled) > .mm-g{margin:1px 0 0 1px}' +
      'button.w2k.mm-b.mm-on{box-shadow:inset 1px 1px 0 var(--dark),inset -1px -1px 0 var(--hilite),' +
        'inset 2px 2px 0 var(--shadow),inset -2px -2px 0 var(--face)}';
    document.head.appendChild(s);
  }

  /* A button with a picture on it, w by h with both even so that the picture lands on whole
     pixels in the middle. title is its tooltip. */
  function button(name, title, fn, w, h) {
    css();
    var b = document.createElement('button');
    b.className = 'w2k mm-b';
    b.style.width = (w || 30) + 'px';
    b.style.height = (h || 24) + 'px';
    b.title = title || '';
    var g = document.createElement('span');
    g.className = 'mm-g';
    g.style.setProperty('--gx', String(GLYPHS.indexOf(name)));
    g.style.left = Math.floor(((w || 30) - 16) / 2) + 'px';
    g.style.top = Math.floor(((h || 24) - 16) / 2) + 'px';
    b.appendChild(g);
    b.setAttribute('data-glyph', name);
    b.onclick = fn;
    return b;
  }
  /* changes the picture a button wears */
  function setGlyph(b, name) {
    b.firstChild.style.setProperty('--gx', String(GLYPHS.indexOf(name)));
    b.setAttribute('data-glyph', name);
  }

  function two(n) { return (n < 10 ? '0' : '') + n; }
  /* 3.5 seconds as 00:03 */
  function clock(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    return two(Math.floor(sec / 60)) + ':' + two(sec % 60);
  }

  /* ---------- wave files ---------- */

  /* Reads a RIFF wave of plain PCM, 8 or 16 bit (or 32 bit float), into one Float32Array
     for each channel, -1 to 1. Anything else, such as a compressed wave, comes back null:
     the recorder can play it but not edit it. */
  function decode(buf) {
    var d = new DataView(buf), n = buf.byteLength;
    function tag(o) { return String.fromCharCode(d.getUint8(o), d.getUint8(o + 1), d.getUint8(o + 2), d.getUint8(o + 3)); }
    if (n < 44 || tag(0) !== 'RIFF' || tag(8) !== 'WAVE') return null;
    var o = 12, fmt = null, at = -1, len = 0;
    while (o + 8 <= n) {
      var id = tag(o), sz = d.getUint32(o + 4, true);
      if (id === 'fmt ') {
        fmt = { tag: d.getUint16(o + 8, true), ch: d.getUint16(o + 10, true), rate: d.getUint32(o + 12, true),
                bits: d.getUint16(o + 22, true) };
      } else if (id === 'data') { at = o + 8; len = Math.min(sz, n - at); break; }
      o += 8 + sz + (sz & 1);
    }
    if (!fmt || at < 0 || !fmt.ch || !fmt.rate) return null;
    var pcm = fmt.tag === 1 && (fmt.bits === 8 || fmt.bits === 16);
    var flt = fmt.tag === 3 && fmt.bits === 32;
    if (!pcm && !flt) return null;
    var bytes = fmt.bits / 8, frames = Math.floor(len / (bytes * fmt.ch)), chs = [], c, i;
    for (c = 0; c < fmt.ch; c++) chs.push(new Float32Array(frames));
    for (i = 0; i < frames; i++) {
      for (c = 0; c < fmt.ch; c++) {
        var p = at + (i * fmt.ch + c) * bytes;
        chs[c][i] = fmt.bits === 8 ? (d.getUint8(p) - 128) / 128
                  : fmt.bits === 16 ? d.getInt16(p, true) / 32768 : d.getFloat32(p, true);
      }
    }
    return { rate: fmt.rate, bits: flt ? 16 : fmt.bits, chs: chs };
  }

  /* writes channels of samples as a PCM wave file at 8 or 16 bits */
  function encode(chs, rate, bits) {
    var ch = chs.length, frames = ch ? chs[0].length : 0, bytes = bits / 8;
    var size = frames * ch * bytes, b = new Uint8Array(44 + size), d = new DataView(b.buffer);
    function str(o, t) { for (var i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i); }
    str(0, 'RIFF'); d.setUint32(4, 36 + size, true); str(8, 'WAVE'); str(12, 'fmt ');
    d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, ch, true);
    d.setUint32(24, rate, true); d.setUint32(28, rate * ch * bytes, true);
    d.setUint16(32, ch * bytes, true); d.setUint16(34, bits, true);
    str(36, 'data'); d.setUint32(40, size, true);
    for (var i = 0; i < frames; i++) {
      for (var c = 0; c < ch; c++) {
        var v = Math.max(-1, Math.min(1, chs[c][i])), p = 44 + (i * ch + c) * bytes;
        if (bits === 8) b[p] = Math.max(0, Math.min(255, Math.round(v * 127.5 + 127.5)));
        else d.setInt16(p, Math.max(-32768, Math.min(32767, Math.round(v * 32768))), true);
      }
    }
    return b;
  }

  function dataURL(bytes, type) {
    var s = '';
    for (var i = 0; i < bytes.length; i += 8192) {
      s += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(bytes.length, i + 8192)));
    }
    return 'data:' + (type || 'audio/wav') + ';base64,' + btoa(s);
  }

  /* a web address for some bytes, for an Audio element to play */
  function blobURL(bytes, type) {
    try { return URL.createObjectURL(new Blob([bytes], { type: type || 'audio/wav' })); }
    catch (e) { return dataURL(bytes, type); }
  }

  /* what is at an address, as bytes: cb gets null when it cannot be read, as a file the
     browser will not let a page read (a page opened from a file) cannot */
  /* Firefox answers this request for a sound it has already played with the partial-content
     reply (206) the player's own request was given. That reply is taken when it holds the
     whole file; when it holds a piece, the file is asked for once more by an address
     nothing is saved under. */
  function load(src, cb, again) {
    try {
      var x = new XMLHttpRequest();
      x.open('GET', again ? src + '?whole=' + Date.now() : src, true);
      x.responseType = 'arraybuffer';
      x.onload = function () {
        var r = x.response;
        if (r && (x.status === 200 || x.status === 0)) { cb(r); return; }
        if (r && x.status === 206) {
          var m = /bytes 0-\d+\/(\d+)/.exec(x.getResponseHeader('Content-Range') || '');
          if (m && r.byteLength === +m[1]) { cb(r); return; }
          if (!again) { load(src, cb, true); return; }
        }
        cb(null);
      };
      x.onerror = function () { cb(null); };
      x.send();
    } catch (e) { cb(null); }
  }

  /* the length in seconds a disk file's header gives, when it has one */
  function lengthOf(node) {
    var w = node && node.wave;
    if (!w) return 0;
    if (w.tag === 85) return w.kbps ? w.bytes * 8 / (w.kbps * 1000) : 0;
    var per = w.rate * w.channels * (w.bits / 8);
    return per ? w.bytes / per : 0;
  }

  return { GLYPHS: GLYPHS, css: css, button: button, setGlyph: setGlyph, clock: clock, two: two,
           decode: decode, encode: encode, dataURL: dataURL, blobURL: blobURL, load: load, lengthOf: lengthOf };
})();
