# Alder & Linen · landing page

Samodzielna, lokalna strona produktowa inspirowana [pokazem Oakory około 09:49](https://www.youtube.com/watch?v=XXIlx_ei9ME&t=589s) w filmie Codesistency oraz [promptami 8–9](https://dub.sh/6-3-astra-prompts). Osobne repo od aplikacji mobilnej.

## Uruchomienie na Windows lub Linux

Rozpakuj ZIP, otwórz terminal w katalogu zawierającym package.json i uruchom:

~~~text
npm start
~~~

Otwórz **http://127.0.0.1:4209/**. Potrzebujesz Node.js, ale nie instalujesz żadnych zależności do podglądu: serwer używa tylko standardowej biblioteki Node. Nie słucha na zewnętrznym interfejsie. Możesz również otworzyć site/index.html bez serwera i zobaczyć landing, hotspoty i prezentację ekranów. Pełne demo Expo wymaga podglądu HTTP na porcie lokalnym.

Zacznij od punktów nad sofą, stolikiem i lampą. Po kliknięciu zobaczysz cenę demo, a **View details** otwiera kartę mebla. **Get the demo** otwiera podgląd Alder & Linen, a **Launch demo** uruchamia zbudowaną wersję oryginalnego Expo Web. Możesz przejść od Continue as guest przez dodanie mebla i checkout do potwierdzenia zamówienia. Ceny są przykładowe, nic nie zostaje kupione. Demo nie rejestruje kont ani nie wysyła danych; stan pozostaje w przeglądarce do resetu w Profile.

## Kod, testy i statyczny eksport

- HTML, CSS i zwykły JS w site/. Grafiki, fonty i build aplikacji są dołączone; bez CDN. Nie ma backendu.
- **npm run build** kopiuje site/ do dist/; nie pobiera pakietów. Expo Web pod /demo wymaga serwowania z korzenia hosta i reguły SPA: ścieżki bez rozszerzenia pod /demo wracają do /demo/index.html. Dołączony lokalny serwer już to robi.
- QA: **npm ci**, następnie **npx playwright install chromium**, **npm run build**, **npm test**. Opcjonalnie CHROMIUM_PATH pozwala wskazać własny Chromium. Tylko do testów i formatowania potrzeba zależności deweloperskich.
- [Raport i zrzuty](docs/QA.md), [źródła i licencje](docs/SOURCES.md).

Podgląd instalacji nie jest prawdziwym sklepem ani instalatorem. Aplikacji i strony nie opublikowano.

## Eksport do Cloudflare Pages

Wrzuć wyłącznie statyczną zawartość site/ lub czysto wygenerowanego dist/ (index.html na najwyższym poziomie archiwum). Dołączone _redirects przekierowuje /demo → /demo/ i podmienia wyłącznie znane trasy aplikacji, bez maskowania 404 zasobów. _headers ustawia między innymi noindex/nofollow i ochronę tego samego hosta. To strona do linkowania, nie prywatna strona zalogowanych użytkowników.


Pakiet repozytorium zachowuje kod, fonty, zasoby i testy; archiwalne nagrania i zrzuty QA są poza repo. Instrukcje pełnego lokalnego dema: [README główny](../README.md).
