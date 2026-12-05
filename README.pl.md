[English](README.md) | [Polski](README.pl.md)

# Orze

Orze to niezależny edukacyjny projekt programistyczny. Pokazuje, jak wykonywać obliczenia kalendarzowe dotyczące okresów ważności orzeczeń psychologicznych kierowców w Polsce. Na podstawie daty urodzenia kierowcy i daty badania kalkulator przeglądarkowy wyświetla datę końca ważności wynikającą z przyjętego modelu w kolejności dzień, miesiąc, rok.

## Przeznaczenie i ograniczenia

Orze to pomocniczy kalkulator do celów edukacyjnych i informacyjnych w polskim kontekście. Nie odwzorowuje wymogów obowiązujących w innych krajach ani systemach prawnych. Nie udziela porad psychologicznych, medycznych ani prawnych, nie ma statusu urzędowego ani oficjalnej rekomendacji. Nie zastępuje obowiązujących przepisów, wiedzy specjalistycznej, niezależnych obliczeń ani indywidualnej oceny uprawnionego psychologa.

Każdy wynik sprawdź niezależnie inną odpowiednią i wiarygodną metodą obliczeń. Ponowne wykonanie obliczenia w Orze nie stanowi niezależnej weryfikacji. Nie traktuj wyników Orze jako rozstrzygających i nie wykorzystuj ich do ustalania ani wpisywania dat w oficjalnych orzeczeniach psychologicznych.

Poprawność obliczeń i ich zgodność z aktualnymi przepisami nie zostały niezależnie potwierdzone. Autor nie gwarantuje poprawności, kompletności, aktualności ani przydatności do określonego celu. W zakresie dopuszczalnym przez obowiązujące przepisy autor wyłącza odpowiedzialność za błędy, nieprawidłowe wyniki, poleganie na aplikacji i skutki jej użycia.

## Uruchomienie i obsługa

1. Otwórz plik [index.html](index.html) z lokalnej kopii repozytorium w przeglądarce z włączoną obsługą JavaScript. Obliczenia odbywają się lokalnie. Strona pobiera arkusz stylów Bootstrap przez internet.
2. Ustaw datę urodzenia i datę badania za pomocą pól wyboru daty przeglądarki lub pól tekstowych w formacie `RRRRMMDD`. Początkowa data badania to bieżąca data w strefie czasowej przeglądarki, a data urodzenia jest o 690 miesięcy kalendarzowych wcześniejsza. Pola wyboru przyjmują daty od `0001-01-01` do `275760-09-13` w granicach obsługiwanych przez przeglądarkę. Pola tekstowe przyjmują lata od 0001 do 9999 i pozostają puste po wybraniu późniejszego roku.
3. Kliknij **Licz**. Obie daty muszą być poprawne, a data badania nie może być wcześniejsza niż data urodzenia. Jeśli pojawi się komunikat, popraw wskazaną datę i kliknij ponownie **Licz**. Zmiana którejkolwiek daty usuwa poprzedni wynik.

## Zamierzone zasady ważności

Poniższe przykłady i zasady opisują model obliczeń, który Orze ma ilustrować.

Standardowy okres ważności wynosi **60 miesięcy kalendarzowych** od daty badania. Jeśli badanie odbyło się **przed 60. urodzinami kierowcy**, ważność kończy się w standardowym terminie albo w dniu, w którym kierowca osiąga wiek **62 lat i 6 miesięcy**, zależnie od tego, który termin przypada wcześniej. Ta reguła przejściowa skraca ważność orzeczenia tylko wtedy, gdy standardowy termin przypada po osiągnięciu tego wieku.

Jeśli badanie odbyło się **w dniu 60. urodzin lub później**, okres ważności wynosi **30 miesięcy kalendarzowych** od daty badania. Ograniczenie wynikające z reguły przejściowej dotyczy tylko badań przeprowadzonych przed tymi urodzinami.

Przy dodawaniu miesięcy kalendarzowych kalkulator zachowuje numer dnia, jeśli taki dzień istnieje w miesiącu docelowym. W przeciwnym razie wybiera ostatni dzień tego miesiąca. W tym modelu 60. urodziny osoby urodzonej 29 lutego przypadają 28 lutego, jeśli rok, w którym przypadają 60. urodziny, nie jest przestępny. Granica reguły przejściowej przypada 30 miesięcy po tak wyznaczonych 60. urodzinach. Kalkulator wyświetla dzień, miesiąc i rok końca ważności, który może wykraczać poza zakres pól wyboru daty.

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

## Implementacja i testy

Orze to statyczna strona w HTML, CSS i JavaScript, która działa bez budowania projektu i bez zaplecza serwerowego. Plik [js/expiry.js](js/expiry.js) obsługuje daty kalendarza gregoriańskiego i oblicza koniec ważności. Plik [js/script.js](js/script.js) łączy obliczenia z formularzem.

Testy obliczeń uruchomisz z katalogu repozytorium poleceniem `node --test test/expiry.test.cjs`.

## Licencja

Oryginalny kod i dokumentacja Orze są dostępne na [licencji MIT](LICENSE). Informacje o przeznaczeniu opisują cel kalkulatora i zakres jego przydatności. Zasady ponownego wykorzystania kodu i dokumentacji Orze określa licencja MIT.

Orze wczytuje [arkusz stylów Bootstrap 4.3.1](https://github.com/twbs/bootstrap/blob/v4.3.1/LICENSE) z zewnętrznego adresu. Bootstrap jest dostępny na licencji MIT.
