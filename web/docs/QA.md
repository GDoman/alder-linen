# Alder & Linen web: dowody lokalne · 13.12.2026

**Przeglądarka:** Chromium 131.0.6778.0, ustawienia dotyku i szerokości przez Playwright, Linux. Testowano z produkcyjnym eksportem własnym przez 127.0.0.1. Nie testowano na fizycznym iPhonie/Androidzie, w Safari/Firefox ani z czytnikiem ekranu.

## Co sprawdzono

- 14 zautomatyzowanych przebiegów. Główna ścieżka: 320×680, 390×844, 768×1024, 900×1000, 1024×800, 1440×1000; dodatkowy 640×375 w poziomie z tekstem większym o 22%. Kontrola braku bocznego overflow, przycisków przed przewinięciem i czytelności dymków po zmianie szerokości.
- Wszystkie trzy punkty są dostępne i pokazują prawidłowe ceny. Dymek nie zasłania innego punktu ani CTA w kontrolowanych widokach. Powtórny tap, zmiana mebla, tap poza dymkiem, zamknięcie przyciskiem, Escape i powrót fokusu. Na klawiaturze: skip link, przejście do dymku, karta szczegółowa blokuje przeniesienie fokusu do tła. Sprawdzone zwykłe kotwice bez JS.
- W osadzonym, rzeczywistym Expo Web przeszliśmy na emulatorach widoku 390 i 1440 px: Get the demo → Launch demo → guest → szybkie dodanie stolika → koszyk → odbiór → potwierdzenie zamówienia za $349. Escape obsługiwany także z wnętrza ramki. Jest to wyłącznie lokalny zakup próbny; nie ma wysyłki, kont ani płatności.
- Powiększenie, preferencja reduced motion, brak animacji w podglądzie aplikacji przy tej preferencji, lekkie przechylenie na desktopie i powrót po wyjściu wskaźnika. Automatyczny axe-core WCAG 2.0/2.1 A/AA sprawdzono na landingu i otwartej karcie produktu. To nie jest pełna certyfikacja dostępności.
- W testowanych ścieżkach brak błędów stron i żądań kończących się HTTP 4xx/5xx. Wszystkie używane zasoby zawarte w projekcie. Orientacja/rozmiar ekranu nie zmienia katalo­gowych danych.
- Po rzeczywistym przeglądzie zrzutów: wyrównano lampę na średnim ekranie, zmieniono kadr telefonu, zastąpiono strzałki emoji wektorami, poprawiono focus po zamknięciu karty, unikanie nałożenia dymka i miejsce na CTA w niskim widoku poziomym.

[Plansza desktop i telefon](Alder-Linen-Web.png) · [Pełna strona 1440 px](previews/1440-full.png) · [Pełna strona 390 px](previews/390-full.png) · [Panel interaktywnego demo](previews/390-embedded-app.png)

W katalogu przekazania również 9-sekundowe nagranie działania strony z rzeczywistej przeglądarki. Bez filmowania zewnętrznych usług.
