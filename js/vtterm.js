/* Citrouille Tarte 2000 - a text terminal

   The screen HyperTerminal draws: a grid of columns and rows of characters, each with an
   attribute, a cursor, and the lines that have scrolled off the top (the backscroll
   buffer). Whatever is written to it is read the way an ANSI or VT100 terminal reads it:
   printable characters go in at the cursor, which wraps at the right edge; the control
   characters carriage return, line feed, backspace, tab and bell do what they do on a
   terminal; and the escape sequences move the cursor (CSI A B C D E F G H f d, ESC D E M,
   ESC 7 and 8, CSI s and u), erase (CSI J, K, X), insert and delete lines and characters
   (CSI L, M, P, @), scroll (CSI S, T, and the region set by CSI r) and set the colours
   and styles (CSI m: bold, underline, reverse, the eight colours, bright colours). The
   modes CSI ? 7 h and l (wrap) and ? 25 h and l (the cursor shown) are kept; others are
   read and ignored, as are the character set choices and the operating system commands.
   A TTY terminal reads none of the escape sequences.

   A character's attribute is one number: foreground colour 0 to 8 (0 the default) in bits
   0 to 3, background colour 0 to 8 in bits 4 to 7, then bold (bit 8), underline (bit 9)
   and reverse (bit 10). Colour n there is ANSI colour n - 1. A row is { t: [characters],
   a: [attributes] }, so the page can draw a run of equal attributes as one piece. */

var VT = (function () {

  function blankRow(n, at) {
    var t = [], a = [];
    for (var i = 0; i < n; i++) { t.push(' '); a.push(at || 0); }
    return { t: t, a: a };
  }

  function Term(o) {
    o = o || {};
    this.cols = o.cols || 80;
    this.rows = o.rows || 24;
    this.max = o.backscroll == null ? 500 : o.backscroll;
    this.onBell = o.onBell || null;
    this.opt = { tty: false, wrap: true, appendLF: false, force7: false };
    this.reset();
  }
  var P = Term.prototype;

  P.reset = function () {
    this.grid = [];
    for (var i = 0; i < this.rows; i++) this.grid.push(blankRow(this.cols));
    this.sb = [];
    this.x = 0; this.y = 0; this.pend = false;
    this.top = 0; this.bot = this.rows - 1;
    this.at = 0;
    this.st = 0; this.par = '';
    this.saved = null;
    this.autoWrap = true;
    this.cursorOn = true;
  };

  /* what is shown: the backscroll lines and then the screen */
  P.lines = function () { return this.sb.concat(this.grid); };

  P.clearScreen = function () {
    for (var i = 0; i < this.rows; i++) this.grid[i] = blankRow(this.cols);
    this.x = 0; this.y = 0; this.pend = false;
  };
  P.clearBack = function () { this.sb = []; };
  P.setBackscroll = function (n) {
    this.max = n;
    while (this.sb.length > n) this.sb.shift();
  };

  /* ---------- moving and scrolling ---------- */
  P.scrollUp = function (n) {
    for (var k = 0; k < n; k++) {
      var gone = this.grid.splice(this.top, 1)[0];
      this.grid.splice(this.bot, 0, blankRow(this.cols));
      if (this.top === 0 && this.bot === this.rows - 1 && this.max > 0) {
        this.sb.push(gone);
        if (this.sb.length > this.max) this.sb.shift();
      }
    }
  };
  P.scrollDown = function (n) {
    for (var k = 0; k < n; k++) {
      this.grid.splice(this.bot, 1);
      this.grid.splice(this.top, 0, blankRow(this.cols));
    }
  };
  P.index = function () {
    if (this.y === this.bot) this.scrollUp(1);
    else if (this.y < this.rows - 1) this.y++;
  };
  P.reverseIndex = function () {
    if (this.y === this.top) this.scrollDown(1);
    else if (this.y > 0) this.y--;
  };
  P.moveTo = function (row, col) {
    this.y = Math.max(0, Math.min(this.rows - 1, row));
    this.x = Math.max(0, Math.min(this.cols - 1, col));
    this.pend = false;
  };

  P.put = function (ch) {
    var wrap = this.autoWrap && this.opt.wrap;
    if (this.pend) {
      this.pend = false;
      if (wrap) { this.x = 0; this.index(); }
    }
    var row = this.grid[this.y];
    row.t[this.x] = ch; row.a[this.x] = this.at;
    if (this.x >= this.cols - 1) { if (wrap) this.pend = true; }
    else this.x++;
  };

  /* ---------- erasing and inserting ---------- */
  P.eraseCells = function (y, from, to) {
    var row = this.grid[y];
    for (var i = Math.max(0, from); i <= Math.min(this.cols - 1, to); i++) { row.t[i] = ' '; row.a[i] = this.at & 0xF0; }
  };
  P.eraseDisplay = function (m) {
    var i;
    if (m === 0) { this.eraseCells(this.y, this.x, this.cols - 1); for (i = this.y + 1; i < this.rows; i++) this.eraseCells(i, 0, this.cols - 1); }
    else if (m === 1) { for (i = 0; i < this.y; i++) this.eraseCells(i, 0, this.cols - 1); this.eraseCells(this.y, 0, this.x); }
    else { for (i = 0; i < this.rows; i++) this.eraseCells(i, 0, this.cols - 1); }
  };
  P.eraseLine = function (m) {
    if (m === 0) this.eraseCells(this.y, this.x, this.cols - 1);
    else if (m === 1) this.eraseCells(this.y, 0, this.x);
    else this.eraseCells(this.y, 0, this.cols - 1);
  };
  P.insertLines = function (n) {
    if (this.y < this.top || this.y > this.bot) return;
    for (var k = 0; k < n; k++) { this.grid.splice(this.bot, 1); this.grid.splice(this.y, 0, blankRow(this.cols)); }
    this.x = 0; this.pend = false;
  };
  P.deleteLines = function (n) {
    if (this.y < this.top || this.y > this.bot) return;
    for (var k = 0; k < n; k++) { this.grid.splice(this.y, 1); this.grid.splice(this.bot, 0, blankRow(this.cols)); }
    this.x = 0; this.pend = false;
  };
  P.insertChars = function (n) {
    var row = this.grid[this.y];
    for (var k = 0; k < n; k++) { row.t.splice(this.x, 0, ' '); row.a.splice(this.x, 0, 0); row.t.pop(); row.a.pop(); }
  };
  P.deleteChars = function (n) {
    var row = this.grid[this.y];
    for (var k = 0; k < n; k++) { row.t.splice(this.x, 1); row.a.splice(this.x, 1); row.t.push(' '); row.a.push(0); }
  };

  /* ---------- the colours and styles ---------- */
  P.sgr = function (p) {
    if (!p.length) p = [0];
    for (var i = 0; i < p.length; i++) {
      var n = p[i];
      if (n === 0) this.at = 0;
      else if (n === 1) this.at |= 0x100;
      else if (n === 4) this.at |= 0x200;
      else if (n === 7) this.at |= 0x400;
      else if (n === 22) this.at &= ~0x100;
      else if (n === 24) this.at &= ~0x200;
      else if (n === 27) this.at &= ~0x400;
      else if (n >= 30 && n <= 37) this.at = (this.at & ~0xF) | (n - 29);
      else if (n === 39) this.at &= ~0xF;
      else if (n >= 40 && n <= 47) this.at = (this.at & ~0xF0) | ((n - 39) << 4);
      else if (n === 49) this.at &= ~0xF0;
      else if (n >= 90 && n <= 97) this.at = ((this.at & ~0xF) | (n - 89)) | 0x100;
      else if (n >= 100 && n <= 107) this.at = (this.at & ~0xF0) | ((n - 99) << 4);
    }
  };

  /* ---------- reading the sequences ---------- */
  P.csi = function (fin, par) {
    var priv = par.charAt(0) === '?';
    if (priv) par = par.slice(1);
    var raw = par.split(';'), p = raw.map(function (s) { return s === '' ? -1 : parseInt(s, 10) || 0; });
    function n1(d) { return p.length && p[0] > 0 ? p[0] : (d || 1); }
    switch (fin) {
      case 'A': this.moveTo(this.y - n1(), this.x); break;
      case 'B': this.moveTo(this.y + n1(), this.x); break;
      case 'C': this.moveTo(this.y, this.x + n1()); break;
      case 'D': this.moveTo(this.y, this.x - n1()); break;
      case 'E': this.moveTo(this.y + n1(), 0); break;
      case 'F': this.moveTo(this.y - n1(), 0); break;
      case 'G': this.moveTo(this.y, n1() - 1); break;
      case 'd': this.moveTo(n1() - 1, this.x); break;
      case 'H': case 'f': this.moveTo((p[0] > 0 ? p[0] : 1) - 1, (p.length > 1 && p[1] > 0 ? p[1] : 1) - 1); break;
      case 'J': this.eraseDisplay(p[0] > 0 ? p[0] : 0); break;
      case 'K': this.eraseLine(p[0] > 0 ? p[0] : 0); break;
      case 'L': this.insertLines(n1()); break;
      case 'M': this.deleteLines(n1()); break;
      case 'P': this.deleteChars(n1()); break;
      case '@': this.insertChars(n1()); break;
      case 'X': this.eraseCells(this.y, this.x, this.x + n1() - 1); break;
      case 'S': this.scrollUp(n1()); break;
      case 'T': this.scrollDown(n1()); break;
      case 'm': this.sgr(p.map(function (v) { return v < 0 ? 0 : v; })); break;
      case 'r':
        var t = (p[0] > 0 ? p[0] : 1) - 1, b = (p.length > 1 && p[1] > 0 ? p[1] : this.rows) - 1;
        if (t < b && b < this.rows) { this.top = t; this.bot = b; }
        this.moveTo(0, 0);
        break;
      case 's': this.saved = { x: this.x, y: this.y, at: this.at }; break;
      case 'u': if (this.saved) { this.moveTo(this.saved.y, this.saved.x); this.at = this.saved.at; } break;
      case 'h': case 'l':
        if (priv) {
          for (var i = 0; i < p.length; i++) {
            if (p[i] === 7) this.autoWrap = fin === 'h';
            if (p[i] === 25) this.cursorOn = fin === 'h';
          }
        }
        break;
      default: break;
    }
  };

  P.write = function (s) {
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i), c = s.charCodeAt(i);
      if (this.opt.force7) { c &= 0x7F; ch = String.fromCharCode(c); }
      var st = this.st;
      if (st === 0) {
        if (c === 27) { if (!this.opt.tty) this.st = 1; }
        else if (c === 13) { this.x = 0; this.pend = false; if (this.opt.appendLF) this.index(); }
        else if (c === 10 || c === 11 || c === 12) { this.pend = false; this.index(); }
        else if (c === 8) { if (this.x > 0) this.x--; this.pend = false; }
        else if (c === 9) { this.moveTo(this.y, Math.min(this.cols - 1, (Math.floor(this.x / 8) + 1) * 8)); }
        else if (c === 7) { if (this.onBell) this.onBell(); }
        else if (c >= 32 && c !== 127) this.put(ch);
      } else if (st === 1) {
        this.st = 0;
        if (ch === '[') { this.st = 2; this.par = ''; }
        else if (ch === ']') this.st = 3;
        else if (ch === '(' || ch === ')' || ch === '#') this.st = 4;
        else if (ch === 'c') { this.reset(); }
        else if (ch === 'D') this.index();
        else if (ch === 'E') { this.x = 0; this.index(); }
        else if (ch === 'M') this.reverseIndex();
        else if (ch === '7') this.saved = { x: this.x, y: this.y, at: this.at };
        else if (ch === '8') { if (this.saved) { this.moveTo(this.saved.y, this.saved.x); this.at = this.saved.at; } }
      } else if (st === 2) {
        if (c >= 0x40 && c <= 0x7E) { this.st = 0; this.csi(ch, this.par); }
        else if (c === 27) { this.st = 1; }
        else if (c >= 0x20 && c <= 0x3F) this.par += ch;
        else if (c < 0x20) { this.st = 0; }
      } else if (st === 3) {
        if (c === 7) this.st = 0;
        else if (c === 27) this.st = 5;
      } else if (st === 4) {
        this.st = 0;
      } else if (st === 5) {
        this.st = 0;
      }
    }
  };

  /* the plain text of the screen, for Copy and the checks */
  P.text = function () {
    return this.lines().map(function (r) { return r.t.join('').replace(/\s+$/, ''); }).join('\n').replace(/\n+$/, '');
  };

  return { Term: Term, blankRow: blankRow };
})();
