# Plan główny: przygotowanie do praktyk (12 tygodni)

To jest dokument nadrzędny. Szczegółowe plany tygodni (`tygodnie/tydzien-NN.md`) powstają na jego podstawie przed rozpoczęciem każdego tygodnia. Zasady nauki opisuje [01-WYTYCZNE.md](01-WYTYCZNE.md).

## Cel

Po 12 tygodniach:

- swobodnie piszę w **TypeScript** i rozumiem typy, a nie tylko je "uciszam",
- potrafię zbudować REST API w **NestJS** z bazą **PostgreSQL** i logowaniem JWT,
- potrafię zbudować aplikację w **Angularze** (komponenty, routing, formularze, RxJS, signals),
- piszę i czytam zapytania **SQL** (JOIN, GROUP BY, indeksy, transakcje),
- pracuję w **Git** jak w zespole (gałęzie, Pull Requesty, konflikty, rebase),
- świadomie korzystam z **Cursora i Claude Code** (rules, skills, MCP, subagenci, zarządzanie kontekstem i tokenami),
- mam w portfolio kompletny projekt **InvestTrack**.

## Założenia

- Punkt startowy: JS i React dobrze, trochę backendu (Express), Git i SQL od zera.
- Czas: 12 tygodni, 5 dni nauki po ok. 4h, sobota na powtórkę, niedziela wolna.
- Nauka przez jeden projekt przewodni: każdy nowy temat od razu trafia do InvestTrack.
- Tempo jest elastyczne. Lepiej przenieść temat na kolejny tydzień niż "zaliczyć" go bez zrozumienia.

---

## Projekt przewodni: InvestTrack

Użytkownik zakłada konto, importuje historię transakcji z rachunku maklerskiego (XTB), a aplikacja pokazuje portfel, wykresy i wylicza podatek do PIT-38.

```mermaid
flowchart LR
    Plik["Eksport XTB CSV/XLSX"] --> Import["NestJS: modul importu"]
    Import --> Parser["Parser i walidacja"]
    Parser --> DB[("PostgreSQL")]
    NBP["API NBP: kursy walut"] --> Kursy["Modul kursow"]
    Kursy --> DB
    DB --> Podatek["Modul podatkowy FIFO"]
    DB --> Portfel["Modul portfela"]
    Podatek --> API["REST API + JWT"]
    Portfel --> API
    API --> Angular["Angular: dashboard, wykresy, PIT-38"]
```

### Encje (wersja bazowa)

- `users`: e-mail, hash hasła, data utworzenia.
- `broker_accounts`: konto u brokera (np. XTB), waluta konta, właściciel.
- `instruments`: ticker (np. `AAPL.US`), nazwa, waluta notowań, typ (akcja, ETF).
- `transactions`: typ (kupno/sprzedaż), ilość, cena, prowizja, waluta, data, identyfikator z pliku brokera (do wykrywania duplikatów).
- `dividends`: kwota brutto, podatek pobrany u źródła, waluta, data.
- `imports`: nazwa pliku, data, status, liczba wierszy poprawnych i odrzuconych.
- `exchange_rates`: waluta, data, kurs średni NBP.

### MVP (cel na tydzień 12)

- [ ] Rejestracja i logowanie, dane widoczne tylko dla właściciela.
- [ ] Import pliku CSV z XTB (później XLSX), walidacja, odrzucanie duplikatów, raport z importu.
- [ ] Lista transakcji z filtrowaniem i paginacją.
- [ ] Aktualne pozycje ze średnią ceną zakupu.
- [ ] Kursy NBP: kurs średni z ostatniego dnia roboczego przed transakcją, zapisywany w bazie jako cache.
- [ ] Podatek od zysków kapitałowych: dopasowanie sprzedaży do zakupów metodą FIFO, przychód i koszty (z prowizjami) przeliczone na PLN, stawka 19%, podsumowanie roczne w układzie PIT-38.
- [ ] Wykresy: wynik miesięczny, alokacja portfela (kołowy), wynik skumulowany w czasie.

### Rozszerzenia (jeśli zostanie czas)

- [ ] Dywidendy z rozliczeniem podatku pobranego u źródła.
- [ ] Odliczanie strat z lat poprzednich.
- [ ] Eksport podsumowania PIT do CSV lub PDF.
- [ ] Bieżące ceny instrumentów z zewnętrznego API.
- [ ] Obsługa drugiego brokera.

### Zasady domenowe

1. **Pieniądze nigdy jako `number`.** W bazie `numeric(18,4)`, w TypeScript biblioteka `decimal.js`. Powód: `0.1 + 0.2 === 0.30000000000000004`.
2. **Prawdziwe dane zostają na moim komputerze.** Eksporty z XTB trzymam w `dane/` (folder jest w `.gitignore`). Do repozytorium i do czatów z AI trafiają tylko zanonimizowane próbki, np. [dane-przyklad/xtb-przyklad.csv](dane-przyklad/xtb-przyklad.csv).
3. **Podatek liczę edukacyjnie.** Zasady weryfikuję na [podatki.gov.pl](https://www.podatki.gov.pl/). Aplikacja i README mają adnotację, że wynik nie jest poradą podatkową.

Podstawowe reguły podatkowe, które implementuję:

- przychód ze sprzedaży i koszt zakupu przelicza się na PLN po kursie średnim NBP z **ostatniego dnia roboczego przed** dniem transakcji,
- koszty obejmują cenę zakupu i prowizje,
- przy kilku zakupach tego samego instrumentu sprzedaż rozlicza się metodą **FIFO** (najpierw najstarsze),
- podatek to 19% dochodu (przychód minus koszty) za cały rok.

---

## Roadmapa

Każdy tydzień ma trzy ścieżki: **technologia**, **projekt** i **AI**. Checkboxy odhaczam w sobotę, po retrospektywie.

### Etap 1: Fundamenty i logika domenowa w czystym TS (tygodnie 1-4)

**Tydzień 1: Git + TypeScript podstawy**
- [ ] Git: `init`, `add`, `commit`, `status`, `log`, `diff`, `.gitignore`, `branch`, `merge`
- [ ] TS: typy proste, tablice, obiekty, `interface` vs `type`, funkcje, union, literal types, `tsconfig`
- [ ] Projekt: typy `Transaction`, `Instrument`, `Currency`; funkcje sumujące; problem `0.1 + 0.2` i `decimal.js`
- [ ] AI: konfiguracja Cursora, tryby Ask/Agent/Plan, wyłączanie Tab, reguła mentora

**Tydzień 2: TypeScript średniozaawansowany + Git zdalny**
- [ ] TS: generyki, `unknown` i narrowing, type guards, utility types (`Partial`, `Pick`, `Omit`, `Record`), klasy, `enum`, moduły
- [ ] Git: GitHub, `remote`, `push`/`pull`, Pull Requesty, konflikty
- [ ] Projekt: skrypt Node + TS parsujący CSV z XTB do typowanych transakcji, z raportem błędnych wierszy
- [ ] AI: okno kontekstu, tokeny, @-mentions, kiedy zaczynać nowy czat

**Tydzień 3: TypeScript asynchroniczny + SQL podstawy**
- [ ] TS: `async`/`await`, `fetch`, obsługa błędów, typowanie odpowiedzi API, pierwsze testy (Jest)
- [ ] SQL: instalacja PostgreSQL, `CREATE TABLE`, `SELECT`, `WHERE`, `ORDER BY`, `INSERT`/`UPDATE`/`DELETE`, typy (`numeric`, `date`)
- [ ] Projekt: kurs z API NBP z cofaniem się do poprzedniego dnia roboczego; prototyp FIFO z testami
- [ ] AI: Claude Code w terminalu, różnice względem Cursora

**Tydzień 4: SQL relacje + schemat bazy InvestTrack**
- [ ] SQL: klucze główne i obce, relacje 1:N, `JOIN`, `GROUP BY`, agregaty, `UNIQUE`, indeksy, transakcje, podstawy funkcji okna
- [ ] Git: `rebase` vs `merge`, `stash`, conventional commits
- [ ] Projekt: schemat bazy pisany ręcznie; zapytania: wynik per miesiąc, rok i instrument; wynik skumulowany
- [ ] AI: MCP (serwer Postgres) do odpytywania bazy przez AI

### Etap 2: Backend NestJS (tygodnie 5-7)

**Tydzień 5: NestJS podstawy**
- [ ] Dekoratory w TS, moduły, kontrolery, serwisy, Dependency Injection, CLI, routing, DTO + `class-validator`, pipes
- [ ] Projekt: moduły `instruments` i `transactions` na danych w pamięci
- [ ] AI: `AGENTS.md` i rules projektu, prompty do generowania endpointów

**Tydzień 6: NestJS + baza danych + import**
- [ ] TypeORM (potwierdzić z firmą, czy nie Prisma): encje, relacje, repozytoria, migracje, `.env`
- [ ] Projekt: upload pliku (Multer), parser z tygodnia 2 jako serwis, zapis importu w transakcji bazodanowej, obsługa XLSX
- [ ] AI: review kodu przez agenta, porównanie SQL generowanego przez ORM z ręcznym

**Tydzień 7: NestJS zaawansowany: auth, kursy, podatek**
- [ ] JWT, guards, dane per użytkownik
- [ ] Projekt: moduł kursów NBP (`HttpModule`, cache w `exchange_rates`), moduł podatkowy FIFO, endpoint PIT-38, testy przypadków brzegowych
- [ ] AI: subagenci (jeden pisze testy, drugi robi review), Plan Mode przy większych zmianach

### Etap 3: Frontend Angular (tygodnie 8-10)

**Tydzień 8: Angular podstawy**
- [ ] Standalone components, szablony, data binding, `@if`/`@for`, `input()`/`output()`, signals, serwisy i DI, pipes (`currency`, `date`, `percent`)
- [ ] Projekt: tabela pozycji i lista transakcji na danych testowych
- [ ] AI: własny skill do generowania komponentu według konwencji projektu

**Tydzień 9: Angular routing, formularze, HTTP**
- [ ] Router, guards, lazy loading, Reactive Forms z walidacją, `HttpClient`, interceptor JWT
- [ ] Projekt: logowanie i rejestracja, strona importu z raportem, ręczne dodanie transakcji, podłączenie do API
- [ ] AI: debugowanie z AI, przeglądarka w Cursorze

**Tydzień 10: RxJS, stan i wykresy**
- [ ] Observable, operatory (`map`, `switchMap`, `debounceTime`, `catchError`), signals vs RxJS, stan w serwisach, Angular Material, `ng2-charts`
- [ ] Projekt: dashboard z wykresami, strona PIT-38 z wyborem roku
- [ ] AI: hooki Cursora, dobór modelu do zadania i koszty

### Etap 4: Integracja i symulacja praktyk (tygodnie 11-12)

**Tydzień 11: Full-stack i jakość**
- [ ] Swagger, exception filters, interceptors, paginacja i filtrowanie, testy Angulara, ESLint/Prettier, Docker Compose
- [ ] Git: workflow zespołowy, code review, `bisect`, `reflog`
- [ ] Projekt: jedno rozszerzenie (np. dywidendy)
- [ ] AI: praca agenta na większym kodzie, refaktoryzacja z AI

**Tydzień 12: Symulacja pracy w zespole**
- [ ] Sprint: zadania jako issues, gałąź per funkcja, PR z opisem, review od AI (Bugbot), README, demo
- [ ] Powtórka całości i lista luk do uzupełnienia
- [ ] AI: własny workflow (rules + skills + MCP + subagenci) gotowy na praktyki

### Kamienie milowe

- [ ] **Koniec tygodnia 4:** parser CSV, kursy NBP i FIFO działają w czystym TS; schemat bazy gotowy; swobodna praca z Gitem.
- [ ] **Koniec tygodnia 7:** API z logowaniem, importem i podsumowaniem PIT-38.
- [ ] **Koniec tygodnia 10:** frontend z dashboardem i wykresami.
- [ ] **Koniec tygodnia 12:** kompletny InvestTrack jako projekt do portfolio.

---

## Postęp

Uzupełniam w każdą sobotę (data, tydzień, jedna linijka podsumowania).

- Tydzień 1 (2026-11): Git + TS podstawy, Decimal, raport portfela; quiz 7,65/10 — _ukończony_
- Tydzień 2 (2026-11/12): narrowing, generyki, utility types, GitHub/PR, parser CSV XTB; quiz 8/10 — _ukończony_
- Tydzień 3: _w toku_

---

## Materiały

Dokumentacje (zawsze pierwsze źródło):
- TypeScript: [typescriptlang.org/docs](https://www.typescriptlang.org/docs/) (szczególnie "The TypeScript Handbook")
- Angular: [angular.dev](https://angular.dev/) (oficjalny tutorial i "Essentials")
- NestJS: [docs.nestjs.com](https://docs.nestjs.com/)
- PostgreSQL: [postgresql.org/docs](https://www.postgresql.org/docs/) (rozdział "Tutorial")
- Git: książka [Pro Git](https://git-scm.com/book/pl/v2) (jest po polsku)
- RxJS: [rxjs.dev](https://rxjs.dev/)
- Cursor: [docs.cursor.com](https://docs.cursor.com/)
- Claude Code: [docs.claude.com](https://docs.claude.com/)

Interaktywne ćwiczenia:
- Git: [learngitbranching.js.org](https://learngitbranching.js.org/?locale=pl)
- SQL: [sqlbolt.com](https://sqlbolt.com/), [pgexercises.com](https://pgexercises.com/)
- TypeScript: [TypeScript Playground](https://www.typescriptlang.org/play), [type-challenges](https://github.com/type-challenges/type-challenges) (poziom "easy")

Domena:
- API kursów walut NBP: [api.nbp.pl](https://api.nbp.pl/)
- Podatki od inwestycji: [podatki.gov.pl](https://www.podatki.gov.pl/)
