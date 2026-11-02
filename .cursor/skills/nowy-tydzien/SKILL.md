---
name: nowy-tydzien
description: Generuje szczegółowy plan kolejnego tygodnia nauki (tygodnie/tydzien-NN.md) na podstawie planu głównego, wytycznych, szablonu i retrospektywy poprzedniego tygodnia. Używaj, gdy użytkownik prosi o plan na nowy/następny/kolejny tydzień, wspomina o skillu nowy-tydzien albo kończy sobotnią retrospektywę.
---

# Generowanie planu tygodnia

## Kroki

Skopiuj listę i odhaczaj postęp:

```
- [ ] 1. Ustal numer tygodnia
- [ ] 2. Przeczytaj źródła
- [ ] 3. Przeanalizuj poprzedni tydzień
- [ ] 4. Dopytaj użytkownika (jeśli trzeba)
- [ ] 5. Wygeneruj plik tygodnia
- [ ] 6. Zaktualizuj plan główny
- [ ] 7. Podsumuj
```

**1. Numer tygodnia.** Wylistuj `tygodnie/`. Nowy numer NN = najwyższy istniejący + 1 (format dwucyfrowy: `02`, `10`). Jeśli NN > 12, zaproponuj tydzień powtórkowy albo rozszerzenia z planu głównego.

**2. Źródła (przeczytaj wszystkie):**
- `00-PLAN-GLOWNY.md`: sekcja tygodnia NN (technologia, projekt, AI), MVP, zasady domenowe, materiały.
- `01-WYTYCZNE.md`: pętla nauki, plan dnia, tryby AI.
- `szablony/TYDZIEN.md`: struktura pliku wynikowego (zachowaj ją).
- `tygodnie/tydzien-(NN-1).md`: niezaliczone checkboxy i retrospektywa.
- `dziennik.md`: ostatnie wpisy (oceny dni, pytania "czego nie rozumiem").

**3. Analiza poprzedniego tygodnia:**
- Niezaliczone tematy i ćwiczenia trafiają do "Przeniesione z poprzedniego tygodnia" i do planu dni 1-2.
- Tempo "za szybko" albo niskie oceny w dzienniku: zmniejsz zakres nowego materiału. Przesuń najmniej pilne tematy na kolejny tydzień i odnotuj to w planie głównym.
- Tempo "za wolno": dodaj ćwiczenia "dla chętnych", nie dokładaj nowych tematów z przyszłych tygodni.
- Pytania z dziennika bez odpowiedzi: wpleć je w teorię odpowiedniego dnia.

**4. Dopytanie.** Jeśli retrospektywa jest pusta, zapytaj krótko (AskQuestion): jak oceniasz tempo i który temat był najtrudniejszy. Nie zadawaj więcej niż 2 pytań.

**5. Plik `tygodnie/tydzien-NN.md`** według szablonu. Wymagania:
- Daty: od poniedziałku po bieżącej dacie do soboty.
- Dni 1-4: nowe tematy według pętli nauki; dzień 5: mini-sprint w InvestTrack; sekcja ścieżki AI; sobota z retrospektywą.
- Maks. 3 nowe pojęcia na dzień, ok. 4h pracy na dzień.
- Każdy dzień ma teorię z **konkretnymi linkami** do dokumentacji, **przykład kodu z komentarzami** przy ważnych liniach, porównanie z JS/React i 2-3 pytania do samosprawdzenia.
- Ćwiczenia ręczne: od łatwego do trudnego, z oczekiwanym wynikiem (np. konkretna liczba dla danych z `dane-przyklad/`), **bez rozwiązań**.
- Mini-sprint: kryteria akceptacji jako checkboxy, osobna gałąź, od tygodnia 2 Pull Request.
- Przykłady i ćwiczenia z domeny InvestTrack; kwoty jako `Decimal`, zero `any`.
- Nie używaj tematów z przyszłych tygodni bez oznaczenia "zajawka".
- Ścieżki względne do plików w repo zaczynaj od `../` (plik leży w `tygodnie/`).

**6. Plan główny.** W `00-PLAN-GLOWNY.md` w sekcji "Postęp" ustaw tydzień NN jako `_w toku_`. Jeśli przesunąłeś tematy, zaktualizuj roadmapę tak, żeby tematy nie zginęły.

**7. Podsumowanie dla użytkownika (3-5 zdań):** temat tygodnia, co przeniesiono i dlaczego, co jest najważniejszym celem, przypomnienie o commicie `Plan tygodnia NN`.

## Zasady merytoryczne

- Weryfikuj aktualność API (Angular: standalone components, signals, `@if`/`@for`; NestJS: aktualna dokumentacja). W razie wątpliwości sprawdź oficjalną dokumentację.
- Reguły podatkowe oznaczaj jako edukacyjne, z odesłaniem do podatki.gov.pl.
- Dane do ćwiczeń: tylko `dane-przyklad/`. Jeśli potrzebne są nowe przykładowe dane, dopisz je tam (zanonimizowane, fikcyjne).
