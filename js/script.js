function dopelnijZerami(liczba, dlugosc) {
  return String(liczba).padStart(dlugosc, '0');
}

function sformatujDatePola({ year, month, day }) {
  return `${dopelnijZerami(year, 4)}-${dopelnijZerami(month, 2)}-${dopelnijZerami(day, 2)}`;
}

function ustawDateDomyslna(id, data) {
  const wartosc = sformatujDatePola(data);
  document.getElementById(id).value = OrzeExpiry.parsePickerDate(wartosc) ? wartosc : '';
  kopiujDateDoTekstu(id);
}

function czyscWynik() {
  document.getElementById('dataDo').textContent = '';
  document.getElementById('bladDaty').textContent = '';
}

function przepiszDate(id) {
  czyscWynik();
  const pole = document.getElementById(id);
  const tekst = document.getElementById(id + '-txt').value;
  const fragmenty = /^(\d{4})(\d{2})(\d{2})$/.exec(tekst);
  const wartosc = fragmenty ? fragmenty.slice(1).join('-') : '';
  pole.value = OrzeExpiry.parsePickerDate(wartosc) ? wartosc : '';
}

function odczytajDatePola(id) {
  const pole = document.getElementById(id);
  return pole.validity.badInput ? null : OrzeExpiry.parsePickerDate(pole.value);
}

function kopiujDateDoTekstu(id) {
  const data = odczytajDatePola(id);
  document.getElementById(id + '-txt').value =
    data && data.year <= 9999 ? sformatujDatePola(data).replace(/-/g, '') : '';
}

function zmianaUr() {
  przepiszDate('dataUrodzenia');
}

function czyscUr() {
  kopiujDateDoTekstu('dataUrodzenia');
  czyscWynik();
}

function zmianaBa() {
  przepiszDate('dataBadania');
}

function czyscBa() {
  kopiujDateDoTekstu('dataBadania');
  czyscWynik();
}

function odczytajDate(id, nazwa) {
  const data = odczytajDatePola(id);
  if (data) {
    return data;
  }

  const tekst = document.getElementById(id + '-txt').value;
  document.getElementById('bladDaty').textContent = tekst
    ? `Wpisz poprawną datę ${nazwa} w formacie RRRRMMDD.`
    : `Ustaw poprawną datę ${nazwa}.`;
  return null;
}

function liczOrzeczenie() {
  czyscWynik();
  const dataUr = odczytajDate('dataUrodzenia', 'urodzenia');
  if (!dataUr) {
    return;
  }
  const dataBa = odczytajDate('dataBadania', 'badania');
  if (!dataBa) {
    return;
  }
  if (OrzeExpiry.compareDates(dataBa, dataUr) < 0) {
    document.getElementById('bladDaty').textContent =
      'Data badania nie może być wcześniejsza niż data urodzenia.';
    return;
  }

  const { year, month, day } = OrzeExpiry.calculateExpiry(dataUr, dataBa);
  document.getElementById('dataDo').textContent =
    `${dopelnijZerami(day, 2)}.${dopelnijZerami(month, 2)}.${dopelnijZerami(year, 4)}`;
}

const teraz = new Date();
const dzisiaj = { year: teraz.getFullYear(), month: teraz.getMonth() + 1, day: teraz.getDate() };
ustawDateDomyslna('dataBadania', dzisiaj);
ustawDateDomyslna('dataUrodzenia', OrzeExpiry.addCalendarMonths(dzisiaj, -690));
