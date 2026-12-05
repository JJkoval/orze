document.getElementById('dataBadania').valueAsDate = moment().toDate();
document.getElementById('dataUrodzenia').valueAsDate = moment().subtract(690, 'months').toDate(); //poprawiona data urodzin na 57i5
kopiujDateDoTekstu('dataUrodzenia');
kopiujDateDoTekstu('dataBadania');

function czyscWynik() {
  document.getElementById('dataDo').textContent = '';
  document.getElementById('bladDaty').textContent = '';
}

function przepiszDate(id) {
  czyscWynik();
  const pole = document.getElementById(id);
  const tekst = document.getElementById(id + '-txt').value;
  const data = moment.utc(tekst, 'YYYYMMDD', true);
  pole.value = '';
  if (data.isValid()) {
    pole.valueAsDate = data.toDate();
  }
}

function kopiujDateDoTekstu(id) {
  const pole = document.getElementById(id);
  const data = pole.value;
  document.getElementById(id + '-txt').value =
    !pole.validity.badInput && /^\d{4}-\d{2}-\d{2}$/.test(data) ? data.replace(/-/g, '') : '';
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
  const pole = document.getElementById(id);
  const data = pole.value && !pole.validity.badInput ? moment(pole.value) : null;
  if (data && data.isValid()) {
    return data;
  }

  const tekst = document.getElementById(id + '-txt').value;
  document.getElementById('bladDaty').textContent = tekst
    ? `Wpisz poprawną datę ${nazwa} w formacie RRRRMMDD.`
    : `Ustaw poprawną datę ${nazwa}.`;
  return null;
}

function dodaj(a, b) {
  var t=moment(a);
  return   t.add(b, 'months');
}

function liczOrzeczenie()
{
  czyscWynik();
  const dataUr = odczytajDate('dataUrodzenia', 'urodzenia');
  if (!dataUr) {
    return;
  }
  const dataBa = odczytajDate('dataBadania', 'badania');
  if (!dataBa) {
    return;
  }
  if (dataBa.isBefore(dataUr, 'day')) {
    document.getElementById('bladDaty').textContent =
      'Data badania nie może być wcześniejsza niż data urodzenia.';
    return;
  }

  var dataOrz;
  var data57i5 = dodaj(dataUr, 690); //ma być 57.5 czyli 690 miesięcy

  if (data57i5.isSameOrAfter(dataBa)){
    dataOrz = dodaj(dataBa, 60);
    }

  else if  (data57i5.isBefore(dataBa) && dodaj(dataUr, 720).isSameOrAfter(dataBa)){
    dataOrz = dodaj(dataUr, 750);
    }

  else {
    dataOrz = dodaj(dataBa, 30)
    }

document.getElementById("dataDo").textContent = dataOrz.format('DD.MM.YYYY');

}
