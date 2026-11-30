# Automatyczne testy E2E

Testy Playwright uruchamiają aplikację w Chromium i odtwarzają scenariusze przeglądarkowe: logowanie oraz zmianę nazwy firmy, odrzucone logowanie i stronę 404. Żądania do API są mockowane, więc testy nie potrzebują prawdziwego tokenu ani działającego backendu.

Przed pierwszym uruchomieniem pobierz Chromium:

```sh
npx playwright install chromium
```

Uruchom testy:

```sh
npm run test:e2e
```

Playwright sam uruchamia aplikację na porcie `3107`, żeby testy nie pomyliły się z inną lokalną instancją. Raporty i ślady nieudanych testów zapisuje w katalogach `playwright-report` i `test-results`.
