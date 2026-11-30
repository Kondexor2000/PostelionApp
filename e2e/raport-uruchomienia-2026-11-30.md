# Raport z demonstracyjnych testów przeglądarkowych

**Data uruchomienia:** 30 listopada 2026 r.  
**Polecenie:** `npm run test:e2e`  
**Wynik:** 0 z 2 testów zaliczonych; oba testy zakończyły się niepowodzeniem.

## Podsumowanie

Playwright uruchomił aplikację i otworzył ją w Chromium. Tytuł strony głównej został odczytany poprawnie, a trasa nieistniejącej strony wyświetliła komunikat 404. Testy nie przeszły z powodu problemu z widocznością pustej strony głównej oraz błędu kompilacji, który wyświetlił nakładkę nad aplikacją i przechwycił kliknięcie.

## Wyniki

| Scenariusz | Wynik | Szczegóły |
| --- | --- | --- |
| Otwarcie strony głównej | Niepowodzenie | Tytuł `Postelion Studio` był poprawny, ale `#Home` nie był widoczny. Komponent strony głównej renderuje pusty `<div id="Home">`, który nie ma widocznej zawartości ani wysokości. |
| Powrót ze strony 404 na stronę główną | Niepowodzenie | Trasa 404 i komunikat błędu zostały wyświetlone. Kliknięcie linku powrotnego zostało przechwycone przez nakładkę serwera deweloperskiego, więc test przekroczył limit 30 sekund. |

## Przyczyna blokująca test przeglądarkowy

Nakładka serwera zgłosiła błąd ESLint w `src/lib/Classes.js`, w wierszu 31:

```text
Expected an assignment or function call and instead saw an expression (no-unused-expressions)
```

Wskazany jest warunek trójargumentowy użyty jako instrukcja. Dopóki błąd kompilacji pozostaje, nakładka może zasłaniać elementy strony i uniemożliwiać interakcje w przeglądarce.

## Zalecane dalsze kroki

1. Poprawić kod w `src/lib/Classes.js`, aby kompilator nie wyświetlał nakładki błędu.
2. Uzupełnić stronę główną o widoczną treść albo zmienić asercję testu na sprawdzenie, że element `#Home` istnieje w DOM. Dla testu zachowania użytkownika lepsza będzie widoczna treść.
3. Ponownie uruchomić `npm run test:e2e` po usunięciu błędu kompilacji.

## Ostrzeżenia

Podczas uruchomienia pojawiły się ostrzeżenia o przestarzałych hookach serwera Webpack Dev Server. Nie były one bezpośrednią przyczyną niepowodzenia testów.
