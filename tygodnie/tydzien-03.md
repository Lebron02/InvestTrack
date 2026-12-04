# Tydzień 03: TypeScript asynchroniczny + SQL podstawy

**Daty:** pon 08.12.2026 - sob 13.12.2026
**Etap:** 1. Fundamenty i logika domenowa w czystym TS
**Przeniesione z poprzedniego tygodnia:**
- `Partial<Record<string, number>>` (retrospektywa + podsumowanie importu CSV) — krótka powtórka w dniu 1,
- constraint generyków `T extends { … }` i inferencja zwrotu (`last` → `T | undefined`, nie `T[]`) — quiz 8/10, dzień 1,
- parser CSV z tygodnia 2 jako źródło transakcji do FIFO / kursów (bez przepisywania parsera od zera).

## Cele tygodnia

Po tym tygodniu potrafię:

- [ ] napisać funkcję `async` z `await`, `try/catch` i sensownym typowaniem odpowiedzi z API,
- [ ] pobrać kurs średni NBP (tabela A) dla waluty i daty, z cofaniem do poprzedniego dnia roboczego przy braku tabeli,
- [ ] napisać proste zapytania SQL (`CREATE TABLE`, `SELECT`/`WHERE`/`ORDER BY`, `INSERT`) z typem `numeric` na kwoty,
- [ ] napisać pierwszy test jednostkowy (Jest) dla logiki FIFO,
- [ ] policzyć edukacyjny wynik jednej sprzedaży FIFO na danych z `dane-przyklad` (kwoty jako `Decimal`).

## Przygotowanie (przed poniedziałkiem)

- [ ] Zainstaluj [PostgreSQL](https://www.postgresql.org/download/windows/) (albo Docker z oficjalnym obrazem `postgres`) i upewnij się, że działa lokalne połączenie (np. `psql` albo pgAdmin).
- [ ] W `cwiczenia/` załóż `tydzien-03` (skopiuj / podepnij `tsconfig`, `decimal.js`, `@types/node` jak w tygodniu 2).
- [ ] Przeczytaj [api.nbp.pl](https://api.nbp.pl/) (HTTPS, tabela A, parametr `?format=json`) — 10–15 min.
- [ ] Powtórz fiszki: `unknown` vs `any`, `push` vs `commit`, `Decimal`.
- [ ] Upewnij się, że masz działający parser z [cwiczenia/tydzien-02/csv.ts](../cwiczenia/tydzien-02/csv.ts) (8 OK / 4 błędy) — będziesz z niego korzystać.

---

## Dzień 1 (poniedziałek): `async`/`await`, Promise, powtórka generyków + `Partial`/`Record`

### Teoria (1h)

- **Materiał:** [MDN: async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function), [MDN: Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise), krótko [Handbook: More on Functions — async](https://www.typescriptlang.org/docs/handbook/2/functions.html) (w kontekście typów zwracanych).
- **Kluczowe pojęcia:** `Promise<T>`, `async`/`await`, `try`/`catch`, constraint `extends`, `Partial<Record<K, V>>`.

**Po co:** kurs NBP i później NestJS to I/O — bez `async` nie ruszysz `fetch`. `Partial<Record<…>>` już użyłeś w `summary.reasons` — dziś utrwalamy to świadomie.

```ts
// Promise = "wartość będzie później"
async function delayMs(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

// Zwracany typ: Promise<number>, nie number
async function portfolioValuePln(amountUsd: Decimal, rate: Decimal): Promise<Decimal> {
  await delayMs(10); // symulacja I/O
  return amountUsd.times(rate);
}

// Powtórka constraint (quiz): T musi mieć id
function idsOf<T extends { id: number }>(items: T[]): number[] {
  return items.map((i) => i.id);
}

// Powtórka Partial<Record> — licznik powodów błędów importu
function countReasons(
  errors: { reason: string }[],
): Partial<Record<string, number>> {
  const reasons: Partial<Record<string, number>> = {}; // obiekt {}, nie []
  for (const e of errors) {
    reasons[e.reason] = (reasons[e.reason] ?? 0) + 1;
  }
  return reasons;
}
```

**Porównanie z JS/React:** w JS też masz `async`/`await`. W React `useEffect` często woła `async` funkcję wewnątrz — ten sam mechanizm. `Partial<Record>` ≈ „obiekt-mapa kluczy na wartości, klucze mogą jeszcze nie istnieć”.

**Pytania do samosprawdzenia:**
1. Jaki typ ma wynik `async function f(): Promise<number>` — `number` czy `Promise<number>`?
2. Po co `T extends { id: number }` w `idsOf`?
3. Dlaczego `const reasons = []` to zły start pod licznik `reason → liczba`?

### Kodowanie ręczne (1,5h, Cursor Tab wyłączony)

Pracuj w `cwiczenia/tydzien-03/` (np. `dzien1.ts`).

- [ ] **Ćwiczenie 1:** `async function waitAndDouble(n: number): Promise<number>` — `await` sztucznego opóźnienia (np. 50 ms), zwróć `n * 2`. Uruchom i wypisz wynik.
- [ ] **Ćwiczenie 2:** `countByReason(errors)` → `Partial<Record<string, number>>`. Wejście: tablica jak z CSV (`emptyPrice`, `unvalidDate`, …). Oczekiwane dla 4 błędów z tygodnia 2: cztery klucze po `1` (albo `emptyPrice: 2` jeśli sam zbudujesz taki zestaw).
- [ ] **Ćwiczenie 3:** `pluckId<T extends { id: number }>(items: T[]): number[]`. Wywołaj na `Transaction[]` z parsera / `dane.ts`. Sprawdź w edytorze, że `pluckId(["a"])` **nie** przechodzi typów.
- [ ] **Ćwiczenie 4 (chętni):** opakuj synchroniczny parser CSV w `async function importTransactions(path: string)` zwracający `Promise<…>` (nawet jeśli w środku na razie synchroniczne `readFileSync` — ćwiczenie sygnatury).

### Kodowanie z AI (1h)

- [ ] Tryb REVIEW na ćwiczeniach 1–3.
- [ ] Tryb TUTOR: "Czym różni się `Promise<T>` od `T` i kiedy `await` jest wymagany?"
- [ ] Notatka w `notatki/`: `async`/`await` + jedno zdanie o `Partial<Record>`.

### Zamknięcie dnia

- [ ] Dziennik, 3 fiszki, commit.

---

## Dzień 2 (wtorek): `fetch`, błędy HTTP, typowanie odpowiedzi NBP

### Teoria (1h)

- **Materiał:** [MDN: fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch), [api.nbp.pl](https://api.nbp.pl/) (kurs jednej waluty z tabeli A po dacie), powtórka [narrowing / unknown](https://www.typescriptlang.org/docs/handbook/2/narrowing.html).
- **Kluczowe pojęcia:** `fetch`, `Response.ok`, status HTTP (404 = brak tabeli na dzień), `unknown` → type guard / walidacja JSON.

```ts
// Kurs średni USD z tabeli A na konkretną datę publikacji
// https://api.nbp.pl/api/exchangerates/rates/A/USD/2025-01-14/?format=json

type NbpRateResponse = {
  table: string;
  currency: string;
  code: string;
  rates: { no: string; effectiveDate: string; mid: number }[];
};

async function fetchUsdRate(date: string): Promise<Decimal> {
  const url =
    `https://api.nbp.pl/api/exchangerates/rates/A/USD/${date}/?format=json`;
  const res = await fetch(url);
  if (!res.ok) {
    // 404 — często "brak danych" (weekend / święto)
    throw new Error(`NBP HTTP ${res.status} for ${date}`);
  }
  const data: unknown = await res.json();
  // dalej: sprawdź kształt (type guard) zanim użyjesz .rates[0].mid
  // mid → new Decimal(...) — nigdy number w obliczeniach domenowych
  return new Decimal("0"); // placeholder — Ty uzupełnisz po guardzie
}
```

**Porównanie z JS/React:** `fetch` znasz z frontu; tu ten sam API w Node (globalny `fetch` w nowszym Node). Różnica: w InvestTrack **zawsze** traktujesz JSON jako `unknown`, nie ufasz kształtowi.

**Pytania do samosprawdzenia:**
1. Czy `await res.json()` od razu daje bezpieczny typ `NbpRateResponse`?
2. Co zwykle oznacza HTTP 404 z NBP przy zapytaniu o konkretną datę?
3. Dlaczego `mid` z JSON warto od razu owinąć w `Decimal`?

### Kodowanie ręczne (1,5h)

- [ ] **Ćwiczenie 1:** `isNbpRateResponse(value: unknown): value is NbpRateResponse` (wystarczy obecność `rates` + `rates[0].mid` jako number).
- [ ] **Ćwiczenie 2:** `fetchRate(code: "USD" | "EUR", date: string): Promise<Decimal>` — `fetch` + guard + `Decimal`. Przetestuj na dacie, która na pewno ma tabelę (dzień roboczy z przeszłości).
- [ ] **Ćwiczenie 3:** obsłuż `!res.ok` — wypisz status, nie crashuj całego procesu bez komunikatu (`try/catch` w `main`).
- [ ] **Ćwiczenie 4 (chętni):** zapisz wynik w prostym cache `Map<string, Decimal>` (klucz np. `"USD|2025-01-14"`).

### Kodowanie z AI (1h)

- [ ] REVIEW guarda i `fetchRate`.
- [ ] PAIR: "Dodaj logowanie: data żądania, status HTTP, mid." Plan najpierw.
- [ ] Notatka: `unknown` przy JSON + NBP 404.

### Zamknięcie dnia

- [ ] Dziennik, 3 fiszki, commit.

---

## Dzień 3 (środa): PostgreSQL — tabele, SELECT, numeric

### Teoria (1h)

- **Materiał:** [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html) (rozdziały o tworzeniu bazy / tabeli i prostym SELECT), [Numeric Types](https://www.postgresql.org/docs/current/datatype-numeric.html) (`numeric`).
- **Kluczowe pojęcia:** baza vs tabela, `CREATE TABLE`, `SELECT` / `WHERE` / `ORDER BY`, typ `numeric` (nie `float` na pieniądze).

```sql
-- Edukacyjny szkic pod InvestTrack (jeszcze bez pełnych FK z tygodnia 4)
CREATE TABLE exchange_rates (
  id          serial PRIMARY KEY,
  currency    char(3) NOT NULL,          -- USD, EUR, ...
  rate_date   date NOT NULL,             -- data publikacji tabeli NBP
  mid         numeric(18, 4) NOT NULL,   -- kurs średni
  UNIQUE (currency, rate_date)
);

-- Przykład odczytu
SELECT currency, rate_date, mid
FROM exchange_rates
WHERE currency = 'USD'
ORDER BY rate_date DESC;
```

**Porównanie z JS/React:** tabela ≈ tablica obiektów o wspólnym kształcie; `WHERE` ≈ `filter`; `ORDER BY` ≈ `sort`. Różnica: dane żyją poza procesem Node i przeżywają restart.

**Pytania do samosprawdzenia:**
1. Dlaczego na kurs / kwotę wolisz `numeric` niż `double precision`?
2. Co robi `UNIQUE (currency, rate_date)`?
3. Czym `ORDER BY rate_date DESC` różni się od sortowania w TS?

### Kodowanie ręczne (1,5h)

Ćwiczenia w `psql` / kliencie SQL; skrypty zapisz w `cwiczenia/tydzien-03/sql/` (np. `01-exchange-rates.sql`).

- [ ] **Ćwiczenie 1:** utwórz bazę (np. `investtrack_dev`) i tabelę `exchange_rates` jak wyżej.
- [ ] **Ćwiczenie 2:** `INSERT` 2–3 fikcyjne wiersze (USD/EUR, daty z `dane-przyklad` / dni robocze). `mid` jako `numeric`.
- [ ] **Ćwiczenie 3:** `SELECT` z `WHERE currency = 'USD'` oraz `ORDER BY rate_date`.
- [ ] **Ćwiczenie 4 (chętni):** druga tabela `instruments (symbol text PRIMARY KEY, name text, currency char(3))` + 3 inserty (`AAPL.US`, `CDR.PL`, `VWCE.DE`).

### Kodowanie z AI (1h)

- [ ] REVIEW Twojego SQL (czy nie ma `float` na pieniądzach).
- [ ] TUTOR: "Czym różni się `numeric` od `float`/`real`?"
- [ ] Notatka: SQL `SELECT`/`WHERE` własnymi słowami.

### Zamknięcie dnia

- [ ] Dziennik, 3 fiszki, commit (pliki `.sql` tak — bez haseł / connection stringów z hasłem).

---

## Dzień 4 (czwartek): SQL zapis zmian + pierwsze testy Jest + szkic FIFO

### Teoria (1h)

- **Materiał:** [PostgreSQL: INSERT](https://www.postgresql.org/docs/current/sql-insert.html) / [UPDATE](https://www.postgresql.org/docs/current/sql-update.html) / [DELETE](https://www.postgresql.org/docs/current/sql-delete.html); [Jest: Getting Started](https://jestjs.io/docs/getting-started) (albo [Jest + TS](https://jestjs.io/docs/getting-started#using-typescript)); FIFO opisany w [00-PLAN-GLOWNY.md](../00-PLAN-GLOWNY.md) (zasady domenowe — **edukacyjnie**, weryfikacja na [podatki.gov.pl](https://www.podatki.gov.pl/)).
- **Kluczowe pojęcia:** mutacja danych w SQL, test jednostkowy (`describe`/`it`/`expect`), FIFO = najpierw najstarsze zakupy.

```ts
// Szkic domenowy (edukacyjny) — sprzedaż zjada najstarsze BUY
// AAPL: BUY 10 @ 234.40 (2025-01-15), BUY 5 @ 227.80 (2025-03-10),
//       SELL 12 @ 211.25 (2025-05-12)
// FIFO: 10 szt. z pierwszego BUY + 2 szt. z drugiego BUY

type Lot = { quantity: number; unitPrice: Decimal; executedAt: Date };

function applySellFifo(
  buys: Lot[],
  sellQty: number,
): { cost: Decimal; remaining: Lot[] } {
  // Tyrę: zdejmuj quantity z buys[0], potem buys[1], ...
  // cost = suma (ilość_zlotu * unitPrice) — Decimal
  return { cost: new Decimal(0), remaining: buys }; // placeholder
}
```

**Porównanie z JS/React:** test Jest ≈ „mały skrypt, który sprawdza funkcję bez UI”. FIFO ≈ kolejka (jak kolejka zdarzeń) — pierwsze weszło, pierwsze wychodzi.

**Pytania do samosprawdzenia:**
1. Czym `UPDATE` różni się od `INSERT`?
2. Po co test, skoro „ręcznie widzę wynik w console.log”?
3. Przy SELL 12 i BUY 10+5 — ile sztuk schodzi z drugiego lota?

### Kodowanie ręczne (1,5h)

- [ ] **Ćwiczenie 1 (SQL):** `UPDATE` jednego `mid`, `DELETE` testowego wiersza; pokaż `SELECT` przed/po.
- [ ] **Ćwiczenie 2:** skonfiguruj Jest w `tydzien-03` (minimalnie: `npm i -D jest ts-jest @types/jest`, skrypt `"test": "jest"`). Jeden test dymny `expect(1+1).toBe(2)`.
- [ ] **Ćwiczenie 3:** zaimplementuj `applySellFifo` dla AAPL z danych przykładowych. Oczekiwany **koszt nabycia** sprzedanych 12 szt. (edukacyjnie):  
  `10 * 234.40 + 2 * 227.80 = 2344 + 455.6 = 2799.6` (jako `Decimal`, string `"2799.6"`).  
  Przychód ze sprzedaży: `12 * 211.25 = 2535` (na razie bez prowizji i bez przeliczenia NBP — to dopnie sprint).
- [ ] **Ćwiczenie 4:** test Jest: `expect(cost.toString()).toBe("2799.6")`.

### Kodowanie z AI (1h)

- [ ] REVIEW FIFO i testu (zero `any`, tylko `Decimal`).
- [ ] TUTOR: "FIFO na portfelu — przykłady brzegowe (SELL większy niż suma BUY)."
- [ ] Notatka: FIFO + adnotacja „edukacyjne / podatki.gov.pl”.

### Zamknięcie dnia

- [ ] Dziennik, 3 fiszki, commit.

---

## Dzień 5 (piątek): mini-sprint — kurs NBP (dzień roboczy wstecz) + FIFO z przeliczeniem

**Zadanie:** skrypt Node + TS, który dla wybranej sprzedaży (AAPL z przykładu) bierze kurs NBP **z ostatniego dnia roboczego przed** datą transakcji, liczy przychód i koszt w PLN (edukacyjnie) oraz przechodzi testy.

**Kryteria akceptacji:**

- [ ] Funkcja `previousBusinessDay(date: Date): Date` (cofnij o 1 dzień; pomiń sobotę/niedzielę; święta NBP na start możesz uprościć — tylko weekend).
- [ ] `getNbpMid(code, beforeDate): Promise<{ mid: Decimal; tableDate: string }>` — jeśli 404, cofaj dzień i próbuj ponownie (limit np. 7 prób), zgodnie z ideą „ostatni dzień roboczy **przed** transakcją”.
- [ ] FIFO kosztu nabycia dla SELL AAPL 12 szt. → koszt w walucie `"2799.6"` (jak dzień 4).
- [ ] Przeliczenie na PLN: `costPln = cost.times(midBuy?)` — **uproszczenie sprintu:** użyj kursu z dnia przed **sprzedażą** zarówno do przychodu, jak i do kosztu (pełne „kurs per transakcja zakupu/sprzedaży” oznacz jako zajawkę na później / tydzień 7). Oznacz w README/komentarzu, że to **edukacyjne**.
- [ ] Testy: FIFO cost `"2799.6"`; opcjonalnie mock `fetch` albo test `previousBusinessDay` (piątek → czwartek, poniedziałek → piątek).
- [ ] `npx tsc --noEmit` bez błędów, zero `any`, kwoty `Decimal`.
- [ ] Kod w `cwiczenia/tydzien-03/` (np. `nbp.ts`, `fifo.ts`, `sprint.ts`).

**Kroki:**

- [ ] Gałąź `feature/nbp-fifo-sprint`.
- [ ] Wersja ręczna (Tab wyłączony); drabinka podpowiedzi, gdy utkniesz.
- [ ] REVIEW AI i poprawki.
- [ ] PAIR (Plan Mode): "Dodaj raport: tableDate użytego kursu + costPln + revenuePln + incomePln (revenue - cost)." Zaakceptuj plan, gdy go rozumiesz.
- [ ] Pull Request → merge do `main`.
- [ ] Usuń scaloną gałąź lokalnie (i opcjonalnie zdalnie).

**Uwagi:**

- Tylko `dane-przyklad/`; bez prawdziwych eksportów z `dane/`.
- Reguły podatkowe: edukacyjne → [podatki.gov.pl](https://www.podatki.gov.pl/).
- NBP wyłącznie przez **HTTPS**.

## Ścieżka AI tygodnia

**Temat:** Claude Code w terminalu vs Cursor

- [ ] Przeczytaj wprowadzenie: [Claude Code docs](https://docs.claude.com/) (sekcja o CLI / quickstart — wg aktualnej dokumentacji).
- [ ] Zainstaluj / uruchom Claude Code lokalnie **albo** przeczytaj porównanie możliwości, jeśli instalacji nie dasz rady dziś — wtedy notatka wystarczy.
- [ ] Notatka w `notatki/`: 5 różnic Cursor vs Claude Code (gdzie wolisz który narzędzie).
- [ ] Ćwiczenie: to samo pytanie TUTOR o `fetch`+`unknown` zadaj w Cursorze i (jeśli masz) w Claude Code; porównaj styl odpowiedzi.

---

## Sobota: powtórka i retrospektywa

- [ ] Quiz od AI (prompt w [01-WYTYCZNE.md](../01-WYTYCZNE.md)). Wynik: __/10
- [ ] Powtórka fiszek (async, NBP 404, `numeric`, FIFO).
- [ ] Odhaczenie checkboxów tygodnia 3 w [00-PLAN-GLOWNY.md](../00-PLAN-GLOWNY.md) i dopisz linijkę w „Postęp”.
- [ ] Retrospektywa (poniżej).
- [ ] Wygenerowanie planu tygodnia 4 skillem `nowy-tydzien`.
- [ ] Commit: `Plan tygodnia 04`.

### Retrospektywa

- **Co zrozumiałem dobrze:**
- **Co jest jeszcze niejasne (do przeniesienia):**
- **Tempo (za wolno / w sam raz / za szybko):**
- **Co zmienić w kolejnym tygodniu:**
