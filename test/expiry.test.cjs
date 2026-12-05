const assert = require('node:assert/strict');
const test = require('node:test');
const {
  addCalendarMonths,
  calculateExpiry,
  compareDates,
  parsePickerDate,
} = require('../js/expiry.js');

function civilDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return { year, month, day };
}

const ordinaryBirth = '1964-01-15';
const leapDayBirth = '2040-02-29';

const expiryCases = [
  [ordinaryBirth, '1989-01-15', '1994-01-15'],
  [ordinaryBirth, '2014-01-15', '2019-01-15'],
  [ordinaryBirth, '2021-07-14', '2026-07-14'],
  [ordinaryBirth, '2021-07-15', '2026-07-15'],
  [ordinaryBirth, '2021-07-16', '2026-07-15'],
  [ordinaryBirth, '2022-01-15', '2026-07-15'],
  [ordinaryBirth, '2023-01-15', '2026-07-15'],
  [ordinaryBirth, '2023-07-15', '2026-07-15'],
  [ordinaryBirth, '2024-01-15', '2026-07-15'],
  [ordinaryBirth, '2032-01-15', '2034-07-15'],
  [leapDayBirth, '2097-08-29', '2102-08-28'],
  [leapDayBirth, '2100-02-27', '2102-08-28'],
  [leapDayBirth, '2100-02-28', '2102-08-28'],
  [leapDayBirth, '2100-03-01', '2102-09-01'],
  ['2000-02-29', '2059-12-31', '2062-08-29'],
  ['1960-06-15', '2024-08-31', '2027-02-28'],
  ['1990-01-15', '2019-02-28', '2024-02-28'],
  ['0001-01-01', '0001-01-01', '0006-01-01'],
  ['9999-12-31', '9999-12-31', '10004-12-31'],
  ['9999-12-31', '10000-01-01', '10005-01-01'],
  ['275760-09-13', '275760-09-13', '275765-09-13'],
];

for (const [birth, examination, expected] of expiryCases) {
  test(`birth ${birth}, examination ${examination} expires on ${expected}`, () => {
    assert.deepEqual(calculateExpiry(civilDate(birth), civilDate(examination)), civilDate(expected));
  });
}

for (const [date, months, expected] of [
  ['2024-01-31', 2, '2024-03-31'],
  ['2024-08-31', -690, '1967-02-28'],
]) {
  test(`adding ${months} months to ${date} gives ${expected}`, () => {
    assert.deepEqual(addCalendarMonths(civilDate(date), months), civilDate(expected));
  });
}

test('parses valid Gregorian dates across the picker range', () => {
  for (const value of ['0001-01-01', '2000-02-29', '10000-01-01', '275760-09-13']) {
    assert.deepEqual(parsePickerDate(value), civilDate(value), value);
  }
});

test('rejects missing, malformed, impossible and out-of-range picker dates', () => {
  for (const value of [
    '', '20240229', '2024-2-29', '2024-02-29\n', '2024-00-01', '2024-13-01',
    '2024-01-00', '2024-04-31', '2025-02-29', '2100-02-29', '0000-01-01',
    '275760-09-14', '275761-01-01',
  ]) {
    assert.equal(parsePickerDate(value), null, JSON.stringify(value));
  }
});

test('compares by calendar order across four- and five-digit years', () => {
  const earlier = civilDate('9999-12-31');
  const later = civilDate('10000-01-01');
  assert.ok(compareDates(earlier, later) < 0);
  assert.ok(compareDates(later, earlier) > 0);
  assert.equal(compareDates(later, civilDate('10000-01-01')), 0);
});
