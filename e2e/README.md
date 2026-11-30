# Automatyczne testy przeglądarkowe

Testy Playwright odtwarzają krótkie scenariusze użytkownika w Chromium. Przed pierwszym uruchomieniem pobierz przeglądarkę:

```sh
npx playwright install chromium
```

Następnie uruchom testy:

```sh
npm run test:e2e
```

Playwright sam uruchamia serwer aplikacji (`npm start`) i używa działającej instancji na porcie 3000, jeśli jest już dostępna. Raport z błędami i ślady nieudanych testów zapisuje w katalogach `playwright-report` oraz `test-results`.

Do uruchomienia testów z interfejsem Playwright użyj `npm run test:e2e:ui`.
