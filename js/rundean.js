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
    format: format, formatLong: formatLong, clock: clock, now: now, setTime: setTime
  };
})();
