[English](README.md) | [Polski](README.pl.md)

# Orze

Orze to kalkulator przeglądarkowy dla kierowców, którzy chcą ustalić datę końca ważności orzeczenia psychologicznego. Na podstawie daty urodzenia kierowcy i daty badania wyświetla datę końca ważności w kolejności dzień, miesiąc, rok.

## Uruchomienie i obsługa

1. Otwórz plik [index.html](index.html) z lokalnej kopii repozytorium w przeglądarce z włączoną obsługą JavaScript. Strona pobiera zewnętrzne biblioteki przez internet.
2. Ustaw datę urodzenia i datę badania za pomocą pól wyboru daty lub pól tekstowych w formacie `RRRRMMDD`. Sprawdź obie daty przed obliczeniem.
3. Kliknij **Licz**, aby wyświetlić datę końca ważności. Po zmianie którejkolwiek z dat kliknij ponownie.

## Zamierzone zasady ważności

Standardowy okres ważności wynosi **60 miesięcy kalendarzowych** od daty badania. Jeśli badanie odbyło się **przed 60. urodzinami kierowcy**, ważność kończy się w standardowym terminie albo w dniu, w którym kierowca osiąga wiek **62 lat i 6 miesięcy**, zależnie od tego, który termin przypada wcześniej. Ta reguła przejściowa skraca ważność orzeczenia tylko wtedy, gdy standardowy termin przypada po osiągnięciu tego wieku.

Jeśli badanie odbyło się **w dniu 60. urodzin lub później**, okres ważności wynosi **30 miesięcy kalendarzowych** od daty badania. Ograniczenie wynikające z reguły przejściowej dotyczy tylko badań przeprowadzonych przed tymi urodzinami.

| Dokładny wiek w dniu badania | Zamierzony okres ważności |
| --- | ---: |
| 25 lat | 60 miesięcy |
| 50 lat | 60 miesięcy |
| 57 lat i 6 miesięcy | 60 miesięcy |
| 58 lat | 54 miesiące |
| 59 lat | 42 miesiące |
| 59 lat i 6 miesięcy | 36 miesięcy |
| 60 lat | 30 miesięcy |
| 68 lat | 30 miesięcy |

Dla kierowcy urodzonego 15 stycznia 1964 r. i badanego 15 stycznia 2022 r. standardowy pięcioletni okres ważności zakończyłby się 15 stycznia 2027 r. Reguła przejściowa skraca ważność do 54 miesięcy, czyli do 15 lipca 2026 r.

## Implementacja i ograniczenia

Orze to statyczna strona w HTML, CSS i JavaScript. Działa w przeglądarce bez budowania projektu ani zaplecza serwerowego, pobiera Bootstrap 4.3.1 do stylowania i używa Moment.js do odczytu i obliczania dat. Adres biblioteki Moment.js nie określa jej wersji. Struktura strony znajduje się w pliku [index.html](index.html), style w pliku [css/style.css](css/style.css), a logika w pliku [js/script.js](js/script.js).

- Brakujące lub niespójne daty mogą dać pozornie wiarygodny termin. Po zmianie daty poprzedni wynik pozostaje widoczny do ponownego obliczenia.
- W dniu 60. urodzin obecny kalkulator nadal stosuje regułę przejściową. Wyświetlana data może odbiegać od zamierzonego wyniku zależnie od konwencji przyjętej dla osób urodzonych 29 lutego. Zasady dla końca miesiąca i 29 lutego wymagają doprecyzowania.
- Powyższe zasady opisują zamierzone działanie Orze. Zgodność z przepisami nie została niezależnie zweryfikowana.
