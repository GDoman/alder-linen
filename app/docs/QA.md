# Alder & Linen · weryfikacja 13.12.2026

### Zakres wykonany

- Node 24.24.0, npm 11.21.3, Expo SDK 58, React Native 0.88.2. Kontrola TypeScript strict bez błędów. Wersje zależności porównane z lokalnym wykazem Expo (expo install --check offline).
- **17/17** testów jednostkowych. Wyszukiwanie i sortowanie, górna granica ceny, całkowite centy i koszty dostawy, limity ilości, usuwanie ostatniego produktu, odrzucanie niepoprawnego stanu, idempotencja, anulowanie, ponowny zakup, przywracanie danych i reset.
- **8/8** scenariuszy Playwright, produkcyjny eksport Expo Web, Chromium 131.0.6778.0, emulacja mobilna z obsługą dotyku. Trzy pełne przebiegi na 320×640, 390×844, 430×932; mały ekran z emulacją prefers-reduced-motion. 36 zrzutów w previews/. Liczba scenariuszy obejmuje trzy warianty jednej głównej ścieżki, nie osiem urządzeń.
- Eksport Expo Web oraz osobne paczki Hermes i zasoby dla iOS i Androida. To walidacja bundlowania, **nie** dowód uruchomienia natywnego i nie gotowe APK ani IPA.

### Wypróbowane zachowania

1. Wejście jako gość, otwarcie Living Room, zapis sercem, otwarcie zielonego fotela, usunięcie/zapis, dodanie dwóch, restart, zmniejszenie i usunięcie ostatniej sztuki, kontrola Saved.
2. Profile → My orders → Buy again → Checkout → Studio pickup → Place order, kontrola sumy i pozycji, potwierdzenie, powrót do historii, rozwinięcie i anulowanie, ponowny restart. Oczekiwane #1028 występuje jeden raz.
3. Wyszukiwanie, filtry ceny i sortowania, brak dopasowań, reset, przewinięcie katalogu, powrót do tej samej pozycji po otwarciu lampy, otwarcie menu oraz Escape.
4. Dwie ścieżki logowania demonstracyjnego, wylogowanie, ustawienie redukcji ruchu, reset. Szybkie dodanie ze strony Browse, wycofanie przed złożeniem zamówienia i ponowna próba z dwuklikiem. Test podwójnego nacisku wykorzystuje mysz oraz niezależną kontrolę w reduktorze.
5. Przeciąganie nagłówka panelu wskaźnikiem, aktywne pole tekstowe przy ograniczonej wysokości 450 px i Enter. Długie zapytanie i symulacja +20% rozmiaru wyrenderowanego tekstu na szerokości 320 px. Nie zastępuje testu systemowej klawiatury, VoiceOver ani TalkBack.

### Przegląd wizualny i poprawki

Sprawdzone rzeczywiste zrzuty stron i paneli: m.in. onboarding, katalog, fotel, zapisane, koszyk, filtry, menu, profil, historia, finalizacja, potwierdzenie i anulowanie. Po pierwszym przebiegu usunięto nadmiarowy komunikat przykrywający przycisk finalizacji na małym ekranie. Powiększono pola trafienia serca i plusa, poprawiono odstępy przy nazwach kategorii, wycentrowano licznik w katalogu, uspójniono przeciąganie panelu na Web i usunięto duplikat trasy po ponownym zakupie. Ostatnie elementy są przewijalne; zdjęcia mają stałe proporcje, przycisk produktu i finalizacji jest poza przewijanym obszarem.

### Pozostaje na fizycznym telefonie

Host Linux nie miał emulatora Androida, ADB, urządzenia, KVM ani środowiska do kompilacji iOS. W aplikacji przewidziano Safe Area, natywne karty i systemowe efekty tam, gdzie wspiera je platforma, dotykową nawigację, systemową redukcję ruchu, haptykę oraz etykiety dostępności. Do ręcznego potwierdzenia: przycisk Wstecz Androida i gest iOS, pozycja przycisku nad paskiem kart i wycięciami, klawiatura ekranowa, działanie haptyki, przeciąganie palcem, VoiceOver/TalkBack, Dynamic Type, wygląd systemowego szkła na iOS i płynność na słabszym urządzeniu. Żaden test webowy nie jest opisany jako próba na fizycznym urządzeniu.

