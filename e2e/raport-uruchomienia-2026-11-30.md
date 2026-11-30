# Raport z testów E2E — PostelionApp (`main`)

**Data uruchomienia:** 30 listopada 2026 r.  
**Polecenie:** `npm run test:e2e`  
**Wynik:** 2 z 3 testów zaliczone; 1 test niezaliczony. Całe uruchomienie trwało 2,5 min.

## Wyniki scenariuszy

| Scenariusz | Wynik | Szczegóły |
| --- | --- | --- |
| Odrzucone logowanie pokazuje komunikat o braku uprawnień | Zaliczone | Test zakończył się po 2,5 s. |
| Nieznana ścieżka pokazuje stronę 404 po zalogowaniu | Zaliczone | Test zakończył się po 2,6 s. |
| Logowanie otwiera pulpit i umożliwia zmianę nazwy firmy | Niepowodzenie | Test przekroczył limit 30 s podczas `locator.fill('Firma Demo')`. Playwright czekał na `#Home .NameCompany input`. |

## Szczegóły niepowodzenia

Asercja sprawdzająca wartość `Firma QA` poprzedzająca wywołanie `fill` przeszła. Przy następnym kroku Playwright nie mógł znaleźć pola `#Home .NameCompany input`, więc nie doszło do wpisania nowej nazwy ani sprawdzenia żądania zapisu do API.

Na podstawie samego logu nie da się ustalić, dlaczego pole nie było dostępne w chwili wywołania `fill`. Ślad nieudanego testu zapisano w:

```text
test-results/app-demonstracyjne-testy-p-475de-a-nazwy-firmy-trafia-do-API/trace.zip
```

Można go otworzyć poleceniem:

```sh
npx playwright show-trace test-results/app-demonstracyjne-testy-p-475de-a-nazwy-firmy-trafia-do-API/trace.zip
```

## Ostrzeżenia

Webpack Dev Server zgłosił ostrzeżenia o przestarzałych hookach `onAfterSetupMiddleware` i `onBeforeSetupMiddleware`. W tym uruchomieniu nie przeszkodziły one dwóm zaliczonym testom.
