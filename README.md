# Alder & Linen

Portfolio demo. [Otwórz działające demo](https://alderlinen.domangaul.com/).

- `app/`: źródła aplikacji mobilnej, zależności przypięte w pliku lock.
- `web/`: źródła landingu i skrypty do podglądu / eksportu.

## Start

W `app/`: Node.js 24 LTS, `npm ci`, `npm run web` albo `npx expo start --go` z Expo Go zgodnym z SDK 58. Testy: `npm run check` i `npm test`.

## Landing z pełnym demem

W PowerShell w `app/`: `npm ci`, potem `$env:ALDER_WEB_BASE='/demo'; npm run build:web; Remove-Item Env:ALDER_WEB_BASE`. W Bash: `ALDER_WEB_BASE=/demo npm run build:web`. W `web/`: `node tools/attach-demo.mjs ../app/dist`, potem `npm start`. Podgląd: http://127.0.0.1:4209/.

## Materiały

Niezależna implementacja inspirowana pokazem Codesistency, nie kod autora pokazu ani jego zasoby. Opis pochodzenia i licencje zasobów w dokumentacji komponentów. Publikacja kodu nie nadaje dodatkowej licencji całemu projektowi. Produkty, zamówienia i przykładowe dane są fikcyjne. Repo nie zawiera kont, kluczy, danych użytkowników ani gotowych instalatorów.
