const OrzeExpiry = (() => {
  const maxPickerDate = { year: 275760, month: 9, day: 13 };
  const monthsTo60 = 720;
  const standardValidityMonths = 60;
  const validityMonthsFrom60 = 30;

  function daysInMonth(year, month) {
    if (month === 2) {
      const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
      return leapYear ? 29 : 28;
    }
    return [4, 6, 9, 11].includes(month) ? 30 : 31;
  }

  function compareDates(left, right) {
    return left.year - right.year || left.month - right.month || left.day - right.day;
  }

  function parsePickerDate(value) {
    const match = /^(\d{4,})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) {
      return null;
    }

    const [, yearText, monthText, dayText] = match;
    const year = Number(yearText);
    const month = Number(monthText);
    const day = Number(dayText);
    const date = { year, month, day };
    if (year < 1 || month < 1 || month > 12 || day < 1 ||
        day > daysInMonth(year, month) || compareDates(date, maxPickerDate) > 0) {
      return null;
    }
    return date;
  }

  function addCalendarMonths(date, months) {
    const targetMonth = date.month - 1 + months;
    const yearOffset = Math.floor(targetMonth / 12);
    const year = date.year + yearOffset;
    const month = targetMonth - yearOffset * 12 + 1;
    return { year, month, day: Math.min(date.day, daysInMonth(year, month)) };
  }

  function calculateExpiry(birth, examination) {
    const birthday = addCalendarMonths(birth, monthsTo60);
    if (compareDates(examination, birthday) < 0) {
      const standardExpiry = addCalendarMonths(examination, standardValidityMonths);
      const cap = addCalendarMonths(birthday, validityMonthsFrom60);
      return compareDates(standardExpiry, cap) < 0 ? standardExpiry : cap;
    }
    return addCalendarMonths(examination, validityMonthsFrom60);
  }

  return { addCalendarMonths, calculateExpiry, compareDates, parsePickerDate };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = OrzeExpiry;
}
