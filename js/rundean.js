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

  /* Chron's own clock, the one the wiki (MediaWiki:AutoDate.js and the RundeanCalendar
     gadget) and the ChronProject calendar page keep: at the switch, 15 Nov 2026 12:44:00
     UTC in the real world, it read 2 Mithalbruni 2002 00:38:00.873 CUT, and since then
     one Chron year passes in 1900 real days. The Rundean months run the same lengths as
     the Gregorian ones, so a Date counted in CUT (Chron's UTC) gives the Rundean day and
     month directly. Date/Time Properties moves the machine's clock by an offset in Chron
     time, as setting the clock on a real machine moves it off the true time. */
  var SWITCH_REAL = 1794746640000;
  var SWITCH_CHRON = 1025570280873;
  var RATE = 365 / 1900;
  var offset = 0;

  function chronMs() { return SWITCH_CHRON + (Date.now() - SWITCH_REAL) * RATE + offset; }

  /* The machine's time now, as a Date whose ordinary getters (getHours and the rest) read
     out CUT, which is what every caller here shows. */
  function now() {
    var c = new Date(chronMs());
    return new Date(c.getUTCFullYear(), c.getUTCMonth(), c.getUTCDate(),
                    c.getUTCHours(), c.getUTCMinutes(), c.getUTCSeconds(), c.getUTCMilliseconds());
  }

  /* Today's date on the machine, read live, so it turns over when Chron's day does */
  var TODAY = {
    get year() { return new Date(chronMs()).getUTCFullYear(); },
    get month() { return new Date(chronMs()).getUTCMonth() + 1; },
    get day() { return new Date(chronMs()).getUTCDate(); }
  };

  function isToday(year, month, day) {
    var c = new Date(chronMs());
    return year === c.getUTCFullYear() && month === c.getUTCMonth() + 1 && day === c.getUTCDate();
  }

  /* Setting the date or the time moves the offset, and the clock runs on from there */
  function setDateTime(year, month, day, h, m, s) {
    var c = new Date(chronMs());
    var want = Date.UTC(year, month - 1, day,
                        h == null ? c.getUTCHours() : h, m == null ? c.getUTCMinutes() : m,
                        s == null ? c.getUTCSeconds() : s, c.getUTCMilliseconds());
    offset += want - c.getTime();
  }
  function setTime(h, m, s) {
    var c = new Date(chronMs());
    setDateTime(c.getUTCFullYear(), c.getUTCMonth() + 1, c.getUTCDate(), h, m, s);
  }

  function format(year, month, day) {
    return day + ' ' + monthName(month) + ' ' + year;
  }

  function formatLong(year, month, day) {
    return weekdayName(year, month, day) + ', ' + format(year, month, day);
  }

  /* Morning is PM and afternoon is MM, the reverse of the pair this machine's clock
     uses, so noon is where the label changes. */
  function clock(date) {
    var h = date.getHours(), m = date.getMinutes();
    var half = h >= 12 ? 'MM' : 'PM';
    h = h % 12; if (h === 0) h = 12;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ' ' + half;
  }

  return {
    MONTHS: MONTHS, WEEKDAYS: WEEKDAYS, TODAY: TODAY,
    isLeap: isLeap, monthDays: monthDays, monthName: monthName,
    weekday: weekday, weekdayName: weekdayName, isToday: isToday,
    format: format, formatLong: formatLong, clock: clock, now: now, setTime: setTime,
    setDateTime: setDateTime
  };
})();
