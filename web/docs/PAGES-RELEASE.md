# Alder & Linen · kandydat do Cloudflare Pages

Projekt samodzielny, statyczny, bez PHP, API, Functions i połączenia z repozytorium. Przeznaczenie: https://alderlinen.domangaul.com/. Aplikacja Expo Web działa pod /demo; kompilacja natywna nie jest częścią wdrożenia.

- Plik do Direct Upload: Alder-Linen-Cloudflare-Pages.zip
- SHA-256: c48c10b4cf1980990595a6d0a1f578b6796fd8bda73827a822d6aaa0bf3a0ad9
- 71 plików, razem 6 257 227 B po rozpakowaniu; największy 2 493 737 B. Archiwum 3 017 547 B. Dużo poniżej limitów dashboardu: 1 000 plików i 25 MiB na plik. index.html na najwyższym poziomie.
- _redirects: /demo → /demo/ (308), dokładne ścieżki Expo znane Routerowi serwują shell /demo/ (200), bez maskowania 404 zasobów. _headers: X-Robots-Tag noindex, nofollow, nosniff, same-origin frame i CSP blokujące żądania do innych domen, formularze i osadzanie przez obcy host. HTML (w tym w aplikacji i 404) ma meta robots. Noindex nie jest ochroną dostępu.
- Geolokacja, mikrofon, kamera i płatności wyłączone. Przegląd paczki: bez map źródeł, metadanych Git, env, kluczy, raportów, testów, nagrań lub danych autora. Trzy zrzuty w części produktowej wykonane w przebudowanej aplikacji.

## Sprawdzone lokalnie

Chromium na 390 px w trybie dotyku i na 1440 px, nowa sesja bez konta. Landing → cena na hotspocie → CTA → podgląd → gość → produkt → koszyk → odbiór → potwierdzenie próbnego zamówienia. /demo/orders i /demo/product?id=reed przy bezpośrednim wejściu i odświeżeniu. Osobno próbne Google/Apple bez pytań o dane ani zewnętrznych żądań. Brak błędów w obu sesjach. HTTP, MIME zasobów i noindex zweryfikowane pod lokalnym serwerem odwzorowującym reguły Pages, a nie na żywej domenie.

## Do sprawdzenia na docelowym hostingu

- [Landing](https://alderlinen.domangaul.com/) i [podgląd aplikacji](https://alderlinen.domangaul.com/demo/), HTTPS, aktualna marka, noindex w odpowiedzi.
- Po przejściu gościa [bezpośrednio produkt Reed](https://alderlinen.domangaul.com/demo/product?id=reed) i [historia](https://alderlinen.domangaul.com/demo/orders), także przez odświeżenie. Bez sesji ochrona aplikacji może przenieść do ekranu powitania.
- [Brakujący zasób](https://alderlinen.domangaul.com/demo/_expo/static/js/web/missing.js) powinien zwrócić rzeczywiste 404, a wszystkie prawidłowe skrypty i grafiki nie mogą zwracać HTML.
