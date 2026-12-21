# Alder & Linen · mobilny sklep z meblami

Demo React Native + TypeScript z Expo SDK 58 i Expo Routerem. Działa na danych lokalnych. Interfejs po angielsku, ceny w USD. **Bez OAuth, bez backendu, bez pobierania danych klientów i bez płatności.** Google, Apple i gość to trzy wejścia do tej samej lokalnej przestrzeni demonstracyjnej. Wylogowanie zachowuje koszyk i historię; **Profile → Reset demo** przywraca stan początkowy.

![Główny ekran na telefonie, podgląd Expo Web](docs/previews/390-home.png)

## Windows + telefon z Androidem

1. Rozpakuj projekt do krótkiej ścieżki, np. C:\dev\alderlinen. Otwórz PowerShell w katalogu z package.json. Użyj Node.js 24 LTS (24.3 lub nowsze 24.x wraz z npm). Instalacja paczek wymaga dostępu do npm. Nie instaluj globalnego expo-cli.
2. Uruchom:

~~~powershell
npm ci
npx expo start --go
~~~

3. W Expo Go **zgodnym z SDK 58** na Androidzie wybierz skanowanie kodu QR z terminala. Komputer i telefon powinny być w tej samej zaufanej sieci Wi-Fi; Metro nie publikuje projektu w sklepie. Jeśli aplikacja informuje o braku zgodności SDK, sprawdź wersję przez [expo.dev/go](https://expo.dev/go) albo skompiluj Androida lokalnie.
4. Wariant lokalny z Android Studio, Android SDK, JDK oraz uruchomionym emulatorem lub telefonem z autoryzowanym debugowaniem USB: **npx expo run:android**. Wygeneruje lokalny katalog android/ i build debug. Nie potrzebujesz Xcode do pracy z Androidem. Szczegóły: [konfiguracja Expo](https://docs.expo.dev/get-started/set-up-your-environment/), [kompilacja lokalna](https://docs.expo.dev/guides/local-app-development/).

Na iPhonie możliwy jest podgląd w zgodnym Expo Go (mogą być wymagane te same konta Expo w CLI i aplikacji). Zbudowanie własnego binarnego IPA lokalnie wymaga macOS/Xcode, nie jest częścią repo. Z Windows możesz też uruchomić **npm run web**. Własne buildy w chmurze nie są wymagane ani uruchamiane.

## Szybka ścieżka demonstracji

- **Continue as guest → Shop now → Moss Lounge Chair**, zaznacz serce, wybierz dwie sztuki. W koszyku sprawdź sumę $858 i darmową dostawę, potem usuń fotel. Zobacz, że nadal jest w Saved.
- **Profile → My orders → Buy again** pod zamówieniem #1027. Z pustego koszyka dostaniesz dwa produkty za $778. Wybierz Studio pickup i **Place order**. Po potwierdzeniu rozwiń zamówienie #1028; możesz je anulować. Buy again dodaje produkty do istniejącego koszyka, limit wynosi 9 sztuk jednego modelu.
- Wyszukaj „walnut”, użyj filtrów ceny i sortowania, obejrzyj kategorie w Browse. Zmień redukcję ruchu w Profile → Preferences. Dane, zdjęcia i fonty są lokalne. Zamówienia, zapisane rzeczy, preferencje i sesja trafiają do AsyncStorage na tym urządzeniu.
- Przed ewentualnym realnym wdrożeniem trzeba zastąpić fikcyjne logowanie, płatności, zamówienia, dostępność, warunki dostawy i identyfikatory aplikacji. To samodzielny prototyp, nie platforma sprzedażowa.

## Powtarzalna kontrola

~~~powershell
npm run check
npm test
npm run build:web
npx playwright install chromium
npm run e2e
npm run build:native
~~~

Playwright uruchamia lokalny serwer wyłącznie na 127.0.0.1:4199. Opcjonalnie można wskazać istniejącego Chromium przez zmienną CHROMIUM_PATH. Domyślne zrzuty trafiają do test-results/screens, a UPDATE_PREVIEWS=1 nadpisuje dokumentację. Ostatnie polecenie to **eksport JS/Hermes i zasobów** dla obu platform, nie kompilacja ani podpisany APK/IPA.

- [Wyniki, zakres weryfikacji i dalsze próby na urządzeniu](docs/QA.md)
- [Galeria ekranów](docs/previews/)
- [Założenia projektowe](docs/DESIGN.md)
- [Źródła, licencje i oryginalne skille](docs/SOURCES.md)


Nazwa publiczna: Alder & Linen; slug Expo: alderlinen. Zachowano już używane identyfikatory instalacji i klucz pamięci lokalnej, aby aktualizacja nie kasowała poprzedniego stanu.


Pakiet repozytorium zachowuje kod, fonty, zasoby i testy; archiwalne nagrania i zrzuty QA są poza repo. Instrukcje pełnego lokalnego dema: [README główny](../README.md).
