/* Citrouille Tarte 2000 - the Rundean calendar
   The civil calendar of Chron, introduced in 1 KE by the Curan Empire. Twelve months
   of 28-31 days and a seven day week, per the Weltenzyklopädie article.

   The month lengths happen to run the same as the calendar this machine's clock uses,
   so only the names and the weekday cycle differ.

   Weekday anchor: the Akasora page gives the third Ektosdag of Sithbruni as the 17th in
   2002, and the Kanland page independently gives the third Iliosdag of Sithgull as the
   17th of that year. Both resolve to the same cycle, which puts 1 Mithalbruni 2002 on
   Protadag. Everything else is counted from there. */

var RUNDEAN = (function () {

  var MONTHS = [
    { name: 'Mithalvan',   days: 31 },
    { name: 'Sithvan',     days: 28 },   /* 29 in a leap year */
    { name: 'Ungertre',    days: 31 },
    { name: 'Mithaltre',   days: 30 },
    { name: 'Sithtre',     days: 31 },
    { name: 'Ungerbruni',  days: 30 },
    { name: 'Mithalbruni', days: 31 },
    { name: 'Sithbruni',   days: 31 },
    { name: 'Ungergull',   days: 30 },
    { name: 'Mithalgull',  days: 31 },
    { name: 'Sithgull',    days: 30 },
    { name: 'Ungervan',    days: 31 }
  ];

  /* A week runs Protadag to Iliosdag, and its weekend is the last two days, Ektosdag and
     Iliosdag (the wiki's Rundean calendar article words it as weekends "at the beginning
     and end of a week", which the author says is not so). The short forms are the first
     two letters, the way the Windows month control abbreviates. */
  var WEEKDAYS = [
    { name: 'Protadag',  ab: 'Pr' },
    { name: 'Deftdag',   ab: 'De' },
    { name: 'Tritosdag', ab: 'Tr' },
    { name: 'Tetardag',  ab: 'Te' },
    { name: 'Pempdag',   ab: 'Pe' },
    { name: 'Ektosdag',  ab: 'Ek' },
    { name: 'Iliosdag',  ab: 'Il' }
  ];

  /* A leap year comes every four years, with the day added to Sithvan, except that a
     year divisible by 100 is a common year unless it is divisible by 400: the Aeon
     timeline's leap cycles are 4, 100 and 400, the wiki calls 2000 a century leap year,
     and the About page says the calendar is the real Gregorian one under other names. */
  function isLeap(year) { return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0); }

  function monthDays(month, year) {
    return (month === 2 && isLeap(year)) ? 29 : MONTHS[month - 1].days;
  }

  function monthName(month) { return MONTHS[month - 1].name; }

  /* days elapsed before 1 Mithalvan of this year, counting from year 1 */
  function daysBeforeYear(year) {
    var n = year - 1;
    return n * 365 + Math.floor(n / 4) - Math.floor(n / 100) + Math.floor(n / 400);
  }

  function dayNumber(year, month, day) {
    var n = daysBeforeYear(year);
    for (var m = 1; m < month; m++) n += monthDays(m, year);
    return n + day;
  }

  var ANCHOR = dayNumber(2002, 7, 1);      /* 1 Mithalbruni 2002 was a Protadag */

  /* 1 = Protadag ... 7 = Iliosdag */
  function weekday(year, month, day) {
    var diff = dayNumber(year, month, day) - ANCHOR;
    return ((diff % 7) + 7) % 7 + 1;
  }

  function weekdayName(year, month, day) { return WEEKDAYS[weekday(year, month, day) - 1].name; }

  /* Chron's own clock, the one the wiki (MediaWiki:AutoDate.js and the RundeanCalendar
     gadget) and the ChronProject calendar page keep: at the switch, 15 Nov 2026 12:44:00
     UTC in the real world, it read 2 Mithalbruni 2002 00:38:00.873 CUT, and since then
     one Chron year passes in 1900 real days. The Rundean months run the same lengths as
     the Gregorian ones, so a Date counted in CUT (Chron's UTC) gives the Rundean day and
     month directly. Date/Time Properties moves the machine's clock by an offset in Chron
     time, as setting the clock on a real machine moves it off the true time. The offset
     is remembered with the Control Panel settings (localStorage c2k.cpl.clock), so a time
     that was set keeps running on from there after the machine restarts. */
  var SWITCH_REAL = 1794746640000;
  var SWITCH_CHRON = 1025570280873;
  var RATE = 365 / 1900;
  var offset = 0;
  try {
    var kept = JSON.parse(localStorage.getItem('c2k.cpl.clock') || 'null');
    if (kept && typeof kept.offset === 'number' && isFinite(kept.offset)) offset = kept.offset;
  } catch (e) { }
  function keepOffset() {
    try { localStorage.setItem('c2k.cpl.clock', JSON.stringify({ offset: offset })); } catch (e) { }
  }

  function chronMs() { return SWITCH_CHRON + (Date.now() - SWITCH_REAL) * RATE + offset; }

  /* What Chron's clock read at a real instant (ms), as the wiki's RundeanCalendar gadget dates
     each edit: before 1 July 2026 it ran at the same speed towards June 2002, from then it
     stood almost still at 2 Mithalbruni 2002, and from the switch it runs again. */
  function chronAt(real) {
    if (real >= SWITCH_REAL) return SWITCH_CHRON + (real - SWITCH_REAL) * RATE;
    if (real >= 1782873600000) return 1025568000000 + (real - 1782873600000) * (365 / 1900000);
    return 1023840000000 + (real - 1773878400000) * RATE;
  }

  /* The time zone Date/Time Properties picks: its offset from CUT in minutes, and whether
     it keeps daylight saving time and the box to follow it is ticked. The wiki lists which
     zones keep a summer time but not when it starts or ends, so the rule here is the
     machine's own: from 02:00 standard time on the last Protadag of Ungertre to 02:00
     standard time on the last Protadag of Mithalgull, an hour ahead in between. */
  var zone = { offset: 0, dst: false };
  function setZone(offsetMinutes, dst) { zone.offset = offsetMinutes || 0; zone.dst = !!dst; }
  function lastProtadag(year, month) {
    var d = monthDays(month, year);
    while (weekday(year, month, d) !== 1) d--;
    return d;
  }
  /* whether daylight saving is in force at this standard local time (ms counted as CUT) */
  function inDst(std) {
    if (!zone.dst) return false;
    var y = new Date(std).getUTCFullYear();
    var from = Date.UTC(y, 2, lastProtadag(y, 3), 2), to = Date.UTC(y, 9, lastProtadag(y, 10), 2);
    return std >= from && std < to;
  }
  /* the machine's local time, in ms counted as if it were CUT */
  function localMs() {
    var std = chronMs() + zone.offset * 60000;
    return std + (inDst(std) ? 3600000 : 0);
  }

  /* A time on the machine's clock (local ms counted as if they were CUT) as a Date whose
     ordinary getters and setters (getHours and the rest) are its UTC ones. Its fields are
     then the machine's local time exactly, whatever time zone or summer time the host
     computer keeps, which a Date built from the fields in the host's zone is not: there a
     local time the host skips at its own clock change moves by an hour. */
  var FIELDS = ['FullYear', 'Month', 'Date', 'Day', 'Hours', 'Minutes', 'Seconds', 'Milliseconds'];
  function dateAt(ms) {
    var d = new Date(ms);
    FIELDS.forEach(function (f) {
      d['get' + f] = d['getUTC' + f];
      if (f !== 'Day') d['set' + f] = d['setUTC' + f];
    });
    d.getTimezoneOffset = function () { return 0; };
    return d;
  }

  /* The machine's time now, read through those getters, which is what every caller shows */
  function now() { return dateAt(localMs()); }

  /* Today's date on the machine, read live, so it turns over when the local day does */
  var TODAY = {
    get year() { return new Date(localMs()).getUTCFullYear(); },
    get month() { return new Date(localMs()).getUTCMonth() + 1; },
    get day() { return new Date(localMs()).getUTCDate(); }
  };

  function isToday(year, month, day) {
    var c = new Date(localMs());
    return year === c.getUTCFullYear() && month === c.getUTCMonth() + 1 && day === c.getUTCDate();
  }

  /* Setting the date or the time, in local time, moves the offset, and the clock runs on
     from there */
  function setDateTime(year, month, day, h, m, s) {
    var c = new Date(localMs());
    var want = Date.UTC(year, month - 1, day,
                        h == null ? c.getUTCHours() : h, m == null ? c.getUTCMinutes() : m,
                        s == null ? c.getUTCSeconds() : s, c.getUTCMilliseconds());
    offset += want - c.getTime();
    keepOffset();
  }
  function setTime(h, m, s) {
    var c = new Date(localMs());
    setDateTime(c.getUTCFullYear(), c.getUTCMonth() + 1, c.getUTCDate(), h, m, s);
  }

  function format(year, month, day) {
    return day + ' ' + monthName(month) + ' ' + year;
  }

  function formatLong(year, month, day) {
    return weekdayName(year, month, day) + ', ' + format(year, month, day);
  }

  /* The time style Regional Options sets, which every clock on the machine follows:
     the format, in Windows' letters (h and hh for the 12-hour clock, H and HH for the
     24-hour one, mm, ss, and tt for the half of the day), the separator between its
     parts, and the symbols for the two halves. In Chron morning is PM and afternoon is
     MM, the reverse of the pair this machine's clock was built with, so noon is where the
     label changes. */
  var style = { format: 'hh:mm:ss tt', sep: ':', am: 'PM', pm: 'MM' };
  function setTimeStyle(s) { Object.keys(s).forEach(function (k) { if (k in style) style[k] = s[k]; }); }
  function two(n) { return ('0' + n).slice(-2); }
  /* The time in the current style. Without seconds it is the tray's form: the seconds
     and the separator before them are dropped, as Windows drops them there. */
  function formatTime(date, seconds) {
    var f = style.format;
    if (!seconds) f = f.replace(/[^hHmst']*s+/, '');
    var h = date.getHours(), half = h >= 12 ? style.pm : style.am, out = '';
    for (var i = 0; i < f.length; ) {
      var ch = f.charAt(i), n = 1;
      while (f.charAt(i + n) === ch) n++;
      if (ch === "'") { var j = f.indexOf("'", i + 1); if (j < 0) j = f.length; out += f.slice(i + 1, j); i = j + 1; continue; }
      if (ch === 'h') out += n > 1 ? two(h % 12 || 12) : String(h % 12 || 12);
      else if (ch === 'H') out += n > 1 ? two(h) : String(h);
      else if (ch === 'm') out += n > 1 ? two(date.getMinutes()) : String(date.getMinutes());
      else if (ch === 's') out += n > 1 ? two(date.getSeconds()) : String(date.getSeconds());
      else if (ch === 't') out += n > 1 ? half : half.charAt(0);
      else if (ch === ':') out += style.sep;
      else out += f.slice(i, i + n);
      i += n;
    }
    return out.replace(/\s+$/, '');
  }
  /* reads a time typed in the current style, or in the 24-hour form; null if it is not one */
  function parseTime(s) {
    s = String(s || '').trim();
    var half = null, low = s.toLowerCase();
    [[style.am, 0], [style.pm, 12]].forEach(function (x) {
      if (x[0] && low.indexOf(x[0].toLowerCase()) >= 0) { half = x[1]; s = s.replace(new RegExp(x[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), ''); }
    });
    var parts = s.trim().split(style.sep && s.indexOf(style.sep) >= 0 ? style.sep : ':').map(function (x) { return x.trim(); });
    if (parts.length < 2 || parts.length > 3 || parts.some(function (x) { return !/^\d{1,2}$/.test(x); })) return null;
    var h = parseInt(parts[0], 10), m = parseInt(parts[1], 10), sec = parseInt(parts[2] || '0', 10);
    if (half !== null) { if (h < 1 || h > 12) return null; h = h % 12 + half; }
    if (h > 23 || m > 59 || sec > 59) return null;
    return { h: h, m: m, s: sec };
  }
  function clock(date) { return formatTime(date, false); }

  return {
    MONTHS: MONTHS, WEEKDAYS: WEEKDAYS, TODAY: TODAY,
    isLeap: isLeap, monthDays: monthDays, monthName: monthName,
    weekday: weekday, weekdayName: weekdayName, isToday: isToday,
    format: format, formatLong: formatLong, clock: clock, chronAt: chronAt, now: now, dateAt: dateAt, setTime: setTime,
    setDateTime: setDateTime, setZone: setZone, zone: zone,
    formatTime: formatTime, parseTime: parseTime, setTimeStyle: setTimeStyle, timeStyle: style
  };
})();
