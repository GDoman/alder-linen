# Pochodzenie projektu

Alder & Linen (wcześniejsza nazwa robocza: Oakory) to samodzielna adaptacja aplikacji meblowej z [filmu Codesistency, 01:13–05:11](https://www.youtube.com/watch?v=XXIlx_ei9ME&t=73s) według [zestawu promptów 1–3](https://dub.sh/6-3-astra-prompts). Wykorzystano streszczenie transkrypcji, obserwacje kluczowych kadrów i referencji oraz własny projekt wykonawczy. Nie jest to kod autora ani rekonstrukcja klatka po klatce. Teksty, SKU, kwoty i oceny są wymyślone. Nie użyto kadrów filmu jako zasobów aplikacji.

## Cztery źródłowe skille jako wzorce projektowe

Zastosowano zasady wyodrębnione w analizie materiału; nie instalowano obcych skryptów ani konfiguracji. Linki do repo wskazują gałęzie główne, dokładne rewizje autora nie są znane.

1. [Impeccable](https://github.com/pbakaus/impeccable/blob/main/.agents/skills/impeccable/SKILL.md) · Apache-2.0. Najpierw zadanie kupującego: zdjęcie, nazwa, cena i jedna czytelna akcja. Oddzielny brief DESIGN.md.
2. [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md) · MIT. Wspólna paleta, typografia i zestaw kontrolek w src/ui.tsx, widoczny stan zaznaczenia, przewidywalne wyrównanie na wąskim ekranie.
3. [No AI Design Slop](https://github.com/MengTo/Skills/blob/main/agent-skills/ui/no-ai-design-slop/SKILL.md) · MIT. Przegląd rzeczywistych zrzutów, ograniczenie ozdobników, brak martwych przycisków i fikcyjnego sukcesu płatności.
4. [Animate Expo](https://github.com/emilkowalski/skills/blob/main/skills/animate-expo/SKILL.md) · MIT. Sprężynowe wejście panelu, przeciąganie, krótka reakcja nacisku, haptyka przy zmianach stanu, preferencja systemowa i lokalna dla redukcji ruchu. Podczas przeciągania wartości pozycji pochodzą z gestu, a nie z odtwarzania gotowego filmu.

## Zasoby

- Fotografie ilustracyjne powstały specjalnie do projektu za pomocą generatora obrazów OpenAI: spójny arkusz 3×3 podzielony na dziewięć plików 0–8.jpg oraz oddzielny kadr hero.jpg. Plik 9.jpg jest ujęciem tego samego fotela Fern z hero. Żadne z tych przedstawień nie jest dokumentacją realnego towaru. Bez stocków czy zewnętrznych serwisów graficznych w czasie pracy aplikacji.
- SVG oraz PNG symbolu Alder & Linen to projekt własny. Odniesienia do Google i Apple służą wyłącznie opisaniu symulacji logowania; znaki należą do ich właścicieli, bez afiliacji. Nie są to zatwierdzone integracje produkcyjne.
- [DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans), lokalnie z @expo-google-fonts/dm-sans, [SIL Open Font License](DM-Sans-OFL.txt).
- [Lucide](https://lucide.dev/) przez lucide-react-native, [licencje ISC/MIT](Lucide-LICENSE.txt). Na natywnych kartach systemowe symbole z [Expo Router Native Tabs](https://docs.expo.dev/router/advanced/native-tabs/), bez redystrybucji plików ikon Apple.
- Zależności i wersje podano w package.json i package-lock.json. Biblioteki zachowują własne licencje. Brak globalnie instalowanych skilli, kluczy API oraz adresów zewnętrznych systemów zamówień.

