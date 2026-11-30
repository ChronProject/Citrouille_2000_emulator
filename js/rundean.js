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

  /* A week runs Protadag to Iliosdag, with a weekend day at each end of it rather than
     two together. The short forms are the first two letters, the way the Windows month
     control abbreviates. */
  var WEEKDAYS = [
    { name: 'Protadag',  ab: 'Pr' },
    { name: 'Deftdag',   ab: 'De' },
    { name: 'Tritosdag', ab: 'Tr' },
    { name: 'Tetardag',  ab: 'Te' },
    { name: 'Pempdag',   ab: 'Pe' },
    { name: 'Ektosdag',  ab: 'Ek' },
    { name: 'Iliosdag',  ab: 'Il' }
  ];

  /* The article says only that a leap year normally occurs every four years, with the
     day added to Sithvan; it gives no century exception, so none is applied here. */
  function isLeap(year) { return year % 4 === 0; }

  function monthDays(month, year) {
    return (month === 2 && isLeap(year)) ? 29 : MONTHS[month - 1].days;
  }

  function monthName(month) { return MONTHS[month - 1].name; }

  /* days elapsed before 1 Mithalvan of this year, counting from year 1 */
  function daysBeforeYear(year) {
    var n = year - 1;
    return n * 365 + Math.floor(n / 4);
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

  /* The date the machine is set to. The time of day still runs off the real clock;
     only the date is fixed. */
  var TODAY = { year: 2002, month: 7, day: 2 };

  function isToday(year, month, day) {
    return year === TODAY.year && month === TODAY.month && day === TODAY.day;
  }

  function format(year, month, day) {
    return day + ' ' + monthName(month) + ' ' + year;
  }

  function formatLong(year, month, day) {
    return weekdayName(year, month, day) + ', ' + format(year, month, day);
  }

  /* The time of day: the real clock, moved by however far Date/Time Properties has set
     the machine's clock forward or back. */
  var offset = 0;
  function now() { return new Date(Date.now() + offset); }
  function setTime(h, m, s) {
    var real = new Date(), want = new Date(real.getTime());
    want.setHours(h, m, s, 0);
    offset = want.getTime() - real.getTime();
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
    format: format, formatLong: formatLong, clock: clock, now: now, setTime: setTime,
    formatTime: formatTime, parseTime: parseTime, setTimeStyle: setTimeStyle, timeStyle: style
  };
})();
