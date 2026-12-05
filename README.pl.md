[English](README.md) | [Polski](README.pl.md)

# Orze

Orze to niezależny edukacyjny projekt programistyczny. Pokazuje, jak wykonywać obliczenia kalendarzowe dotyczące okresów ważności orzeczeń psychologicznych kierowców w Polsce. Na podstawie daty urodzenia kierowcy i daty badania kalkulator przeglądarkowy wyświetla datę końca ważności wynikającą z przyjętego modelu w kolejności dzień, miesiąc, rok.

## Przeznaczenie i ograniczenia

Orze to pomocniczy kalkulator do celów edukacyjnych i informacyjnych w polskim kontekście. Nie odwzorowuje wymogów obowiązujących w innych krajach ani systemach prawnych. Nie udziela porad psychologicznych, medycznych ani prawnych, nie ma statusu urzędowego ani oficjalnej rekomendacji. Nie zastępuje obowiązujących przepisów, wiedzy specjalistycznej, niezależnych obliczeń ani indywidualnej oceny uprawnionego psychologa.

Każdy wynik sprawdź niezależnie inną odpowiednią i wiarygodną metodą obliczeń. Ponowne wykonanie obliczenia w Orze nie stanowi niezależnej weryfikacji. Nie traktuj wyników Orze jako rozstrzygających i nie wykorzystuj ich do ustalania ani wpisywania dat w oficjalnych orzeczeniach psychologicznych.

Poprawność obliczeń i ich zgodność z aktualnymi przepisami nie zostały niezależnie potwierdzone. Autor nie gwarantuje poprawności, kompletności, aktualności ani przydatności do określonego celu. W zakresie dopuszczalnym przez obowiązujące przepisy autor wyłącza odpowiedzialność za błędy, nieprawidłowe wyniki, poleganie na aplikacji i skutki jej użycia.

## Uruchomienie i obsługa

1. Otwórz plik [index.html](index.html) z lokalnej kopii repozytorium w przeglądarce z włączoną obsługą JavaScript. Strona pobiera zewnętrzne biblioteki przez internet.
2. Ustaw datę urodzenia i datę badania za pomocą pól wyboru daty lub pól tekstowych w formacie `RRRRMMDD`. Pola tekstowe pokazują daty domyślne i aktualizują się po zmianie dat w polach wyboru. Dla lat powyżej 9999 użyj pola wyboru daty. Odpowiadające mu pole tekstowe pozostanie puste. Sprawdź obie daty przed obliczeniem.
3. Kliknij **Licz**. Obie daty muszą być poprawne, a data badania nie może być wcześniejsza niż data urodzenia. Jeśli pojawi się komunikat, popraw wskazaną datę i kliknij ponownie **Licz**. Zmiana którejkolwiek daty usuwa poprzedni wynik.

## Zamierzone zasady ważności

Poniższe przykłady i zasady opisują model obliczeń, który Orze ma ilustrować.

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

- W dniu 60. urodzin obecny kalkulator nadal stosuje regułę przejściową. Wyświetlana data może odbiegać od zamierzonego wyniku zależnie od konwencji przyjętej dla osób urodzonych 29 lutego. Zasady dla końca miesiąca i 29 lutego wymagają doprecyzowania.

## Licencja

Oryginalny kod i dokumentacja Orze są dostępne na [licencji MIT](LICENSE). Informacje o przeznaczeniu opisują cel kalkulatora i zakres jego przydatności. Zasady ponownego wykorzystania kodu i dokumentacji Orze określa licencja MIT.

Orze wczytuje [arkusz stylów Bootstrap 4.3.1](https://github.com/twbs/bootstrap/blob/v4.3.1/LICENSE) oraz [Moment.js z wersjami językowymi](https://github.com/moment/moment/blob/develop/LICENSE) z zewnętrznych adresów. Biblioteki te podlegają własnym licencjom MIT.
