# Wytyczne nauki

Ten dokument opisuje **jak** się uczę. **Czego** się uczę, opisuje [00-PLAN-GLOWNY.md](00-PLAN-GLOWNY.md).

## Najważniejsze zasady

1. **Zrozumienie ponad tempo.** Temat niezrozumiany przenoszę na kolejny tydzień zamiast go odhaczać.
2. **Najpierw ręcznie, potem z AI.** Najpierw piszę kod sam, potem porównuję z AI. Nigdy odwrotnie.
3. **Nie wklejam kodu, którego nie umiem wytłumaczyć.** Dotyczy kodu z AI, Stack Overflow i dokumentacji.
4. **Wszystko ląduje w projekcie.** Teoria bez zastosowania w InvestTrack szybko ucieka.
5. **Powtarzam regularnie.** Krótko codziennie zamiast długo raz na tydzień.

---

## Pętla nauki jednego tematu

```mermaid
flowchart LR
    Teoria["1. Teoria i przyklad"] --> Reczne["2. Kod recznie bez AI"]
    Reczne --> Review["3. Review kodu przez AI"]
    Review --> ZAI["4. Ta sama funkcja z AI"]
    ZAI --> Porownanie["5. Porownanie i notatka"]
    Porownanie --> Projekt["6. Wdrozenie w InvestTrack"]
    Projekt --> Powtorka["7. Powtorka i fiszki"]
```

1. **Teoria i przykład.** Czytam dokumentację, potem proszę AI w trybie tutora o 2-3 przykłady i porównanie z JS/React.
2. **Kod ręcznie.** Wyłączony Cursor Tab, rozwiązuję ćwiczenia z planu tygodnia.
3. **Review.** AI ocenia mój kod, ale go nie przepisuje.
4. **Ta sama funkcja z AI.** Agent pisze to samo lub kolejny krok; czytam każdą linijkę.
5. **Porównanie.** Co AI zrobiło inaczej? Co jest lepsze i dlaczego? Krótka notatka w `notatki/`.
6. **Wdrożenie.** Temat trafia do InvestTrack (lub do ćwiczenia domenowego w etapie 1).
7. **Powtórka.** 3 fiszki dziennie w [fiszki.md](fiszki.md).

### Kiedy temat jest zaliczony

Wszystkie trzy warunki naraz:

- potrafię go wytłumaczyć bez notatek (na głos albo pisząc 3-5 zdań),
- potrafię napisać mały przykład ręcznie, bez podpowiedzi,
- potrafię wskazać, gdzie użyłem go w InvestTrack.

---

## Plan dnia (ok. 4h)

- **0:00-0:15 Powtórka.** Fiszki z poprzednich dni.
- **0:15-1:15 Teoria.** Dokumentacja i AI w trybie tutora. Na końcu tłumaczę temat własnymi słowami w notatce (technika Feynmana: tak, jakbym tłumaczył koledze).
- **1:15-2:45 Kodowanie ręczne.** Ćwiczenia z planu tygodnia, Cursor Tab wyłączony.
- **(przerwa 10-15 min)**
- **2:45-3:45 Kodowanie z AI.** Review mojego kodu, potem praca z agentem nad funkcją w projekcie.
- **3:45-4:00 Zamknięcie dnia.** Wpis w [dziennik.md](dziennik.md), 3 nowe fiszki, odhaczenie checkboxów, commit.

Co 50 minut robię 5-10 minut przerwy (wstać, napić się wody, nie scrollować telefonu).

## Rytm tygodnia

- **Poniedziałek-czwartek:** nowe tematy według pętli.
- **Piątek:** mini-sprint. Jedna funkcja w projekcie łącząca tematy tygodnia, na osobnej gałęzi, zakończona merge'em (od tygodnia 2: Pull Requestem).
- **Sobota (2-3h):** powtórka, quiz od AI, retrospektywa, wygenerowanie planu na kolejny tydzień skillem `nowy-tydzien`.
- **Niedziela:** wolne. Odpoczynek to część nauki, bo w czasie snu i przerwy mózg utrwala materiał.

---

## Praca z AI: cztery tryby

Do każdego trybu jest gotowy prompt. Kopiuję go i uzupełniam nawiasy kwadratowe.

### Tryb 1: TUTOR (tryb Ask w Cursorze)

Cel: zrozumieć temat. AI tłumaczy, nie pisze kodu za mnie.

```text
Tryb TUTOR. Temat: [np. generyki w TypeScript].
Znam JS i React. Wytłumacz temat:
1. jednym zdaniem, czym to jest i po co,
2. na 2-3 przykładach od prostego do trudniejszego, najlepiej z domeny InvestTrack (transakcje, kursy walut, portfel),
3. porównaj z tym, jak to wygląda w JS lub React,
4. podaj typowe błędy początkujących.
Na końcu zadaj mi 3 pytania sprawdzające i poczekaj na moje odpowiedzi.
```

### Tryb 2: RĘCZNY (piszę sam, AI tylko podpowiada)

Cel: nauczyć się pisać kod samodzielnie. Cursor Tab wyłączony (ikona w pasku statusu lub ustawienia Cursor Tab).

Gdy utknę na dłużej niż 20 minut, proszę o podpowiedź według drabinki. Zaczynam od poziomu 1 i idę wyżej dopiero, gdy niższy nie pomógł.

- **Poziom 1:** pytanie naprowadzające.
- **Poziom 2:** wskazówka koncepcyjna (jakiego mechanizmu użyć).
- **Poziom 3:** pseudokod lub szkic kroków.
- **Poziom 4:** fragment kodu (tylko ten jeden problematyczny kawałek).

```text
Tryb RĘCZNY. Rozwiązuję ćwiczenie: [opis ćwiczenia].
Mój kod: @[plik]
Problem: [co nie działa / czego nie wiem].
Daj mi podpowiedź na poziomie [1-4]. Nie pisz całego rozwiązania.
```

### Tryb 3: REVIEW (AI ocenia mój kod)

Cel: dowiedzieć się, co mogę zrobić lepiej, i zrozumieć dlaczego.

```text
Tryb REVIEW. Zrób code review pliku @[plik] jak senior developer dla juniora.
Nie przepisuj kodu. Wypisz uwagi w kolejności ważności:
- błędy (kod działa źle),
- problemy z typami i czytelnością,
- dobre praktyki, których nie znam.
Przy każdej uwadze wyjaśnij DLACZEGO i wskaż linię. Na końcu napisz, co zrobiłem dobrze.
```

Poprawki wprowadzam sam, ręcznie.

### Tryb 4: PAIR (agent pisze, ja prowadzę)

Cel: nauczyć się pracować z agentem tak jak na praktykach.

```text
Tryb PAIR. Zadanie: [opis funkcji].
Kontekst: @[pliki, które są potrzebne]
Ograniczenia: [np. bez nowych bibliotek, pieniądze jako Decimal].
Najpierw przedstaw plan w punktach i poczekaj na moją akceptację.
Potem wprowadzaj zmiany małymi krokami i po każdym kroku wyjaśnij, co zmieniłeś i dlaczego.
```

Zasady trybu PAIR:

- przy większych zadaniach używam **Plan Mode**,
- czytam każdy diff, zanim go zaakceptuję,
- jeśli czegoś nie rozumiem, pytam: "wyjaśnij linię X tak, jakbym był początkujący",
- po skończeniu zapisuję w notatce, czym rozwiązanie AI różni się od mojego.

### Quiz sobotni

```text
Zrób mi quiz z tematów tego tygodnia: @tygodnie/tydzien-[NN].md
10 pytań: 4 teoretyczne, 4 "co wypisze ten kod / gdzie jest błąd", 2 "napisz krótką funkcję".
Zadawaj po jednym pytaniu, czekaj na odpowiedź, oceniaj ją i tłumacz błędy.
Na końcu podaj wynik i listę tematów do powtórki.
```

### Higiena kontekstu i tokenów

- **Jeden czat = jeden temat.** Nowy temat to nowy czat. Długie czaty są droższe, a AI zaczyna "zapominać" początek. Nowy czat otwieram przyciskiem `+` (New Agent) w prawym górnym rogu panelu czatu lub skrótem `Ctrl+N`; do starych czatów wracam przez ikonę zegara (historia). Reguła mentora działa w każdym nowym czacie automatycznie.
- **@-mentions zamiast wklejania.** Wskazuję konkretne pliki (`@plik.ts`), a nie cały folder.
- **Podsumowanie przed zmianą czatu.** "Podsumuj w 5 punktach, co ustaliliśmy" i wklejam to do nowego czatu.
- **Dobór modelu.** Szybszy i tańszy model do prostych pytań, mocniejszy do planowania i trudnych błędów.

---

## Dziennik i fiszki

**Dziennik** ([dziennik.md](dziennik.md)) to 5 minut dziennie:

- co dziś zrobiłem,
- co zrozumiałem (1-2 zdania własnymi słowami),
- czego nie rozumiem (pytania na jutro),
- ocena dnia 1-5 (energia i zrozumienie).

**Fiszki** ([fiszki.md](fiszki.md) lub aplikacja [Anki](https://apps.ankiweb.net/)): 3 dziennie, w formie pytanie i odpowiedź. Dobra fiszka pyta o jedną rzecz i wymaga przypomnienia, a nie rozpoznania.

- Dobra: "Czym różni się `unknown` od `any`?"
- Słaba: "TypeScript - typy" (za ogólna).

---

## Gdy utknę

1. **Reguła 20 minut:** tyle walczę sam, potem tryb RĘCZNY z podpowiedzią poziomu 1.
2. **Gumowa kaczka:** opisuję problem na głos lub w notatce, krok po kroku. Często rozwiązanie wychodzi w trakcie.
3. **Upraszczam:** wycinam problem do najmniejszego przykładu, który nie działa.
4. **Czytam błąd dokładnie:** komunikat błędu i numer linii to najlepsza podpowiedź.
5. **Przerwa:** spacer albo kolejny dzień. Wracam ze świeżą głową.
6. **Zapisuję:** problem i rozwiązanie trafiają do dziennika, a często też jako fiszka.

---

## Bezpieczeństwo danych finansowych

- Prawdziwe eksporty z XTB trzymam tylko w `dane/` (w `.gitignore`).
- Do czatów z AI wklejam tylko zanonimizowane dane (zmienione kwoty, bez numeru konta, imienia, nazwiska).
- Hasła, klucze API i dane do bazy trzymam w `.env`, który nigdy nie trafia do repozytorium.
- Przed każdym commitem sprawdzam `git status` i `git diff --staged`.

---

## Git: konwencja pracy

- `main` zawsze działa.
- Każda funkcja to osobna gałąź: `feature/nazwa`, poprawka: `fix/nazwa`.
- Commity małe i opisowe. Od tygodnia 4 w formacie conventional commits, np. `feat(import): parsowanie pliku CSV`.
- Commit co najmniej raz dziennie, na koniec dnia.
