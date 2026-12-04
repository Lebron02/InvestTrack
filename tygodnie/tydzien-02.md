# Tydzień 02: TypeScript średniozaawansowany + Git zdalny

**Daty:** pon 30.11.2026 - sob 05.12.2026
**Etap:** 1. Fundamenty i logika domenowa w czystym TS
**Przeniesione z poprzedniego tygodnia:**
- narrowing / `undefined` po `find` (słabo na quizie 7,65/10) — dzień 1,
- doprecyzowanie `type` vs `interface` (krótka powtórka w dniu 1),
- praca z gałęziami (cofanie zmian z feature) — **tylko w ramach** dnia 4 (Git zdalny / PR), bez osobnych dodatkowych ćwiczeń branchowania (zgodnie z retrospektywą).

## Cele tygodnia

Po tym tygodniu potrafię:

- [ ] bezpiecznie obsłużyć `unknown` i zawęzić typ (narrowing, type guard),
- [ ] napisać prostą funkcję generyczną i użyć `Partial` / `Pick` / `Omit` / `Record`,
- [ ] rozróżnić klasę od interfejsu w prostym modelu domeny i świadomie (nie) użyć `enum`,
- [ ] wypchnąć gałąź na GitHub, otworzyć Pull Request i rozwiązać prosty konflikt,
- [ ] sparsować CSV XTB do `Transaction[]` z raportem błędnych wierszy (kwoty jako `Decimal`).

## Przygotowanie (przed poniedziałkiem)

- [x] Konto na [GitHub](https://github.com/) (jeśli jeszcze nie).
- [x] Zainstaluj [GitHub CLI](https://cli.github.com/) albo przygotuj się na tworzenie PR w przeglądarce.
- [x] W `cwiczenia/` załóż folder `tydzien-02` (albo kontynuuj strukturę jak w `tydzien-1`) i skopiuj / podepnij `tsconfig` + `decimal.js` według potrzeby.
- [x] Przeczytaj ponownie [dane-przyklad/README.md](../dane-przyklad/README.md) — wiesz, które wiersze CSV są celowo złe.
- [ ] Powtórz fiszki: `find` → `undefined`, `Decimal` niemutowalny, `type` vs `interface`.

---

## Dzień 1 (poniedziałek): `unknown`, narrowing, type guards

### Teoria (1h)

- **Materiał:** [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html), [typeof type guards](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#typeof-type-guards), krótko [unknown](https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown) (w kontekście wartości z zewnątrz).
- **Kluczowe pojęcia:** narrowing, `unknown` vs `any`, type guard (`is`), discriminated union (zajawka przy `type`).

**Po co:** dane z CSV / API przychodzą jako „coś”. `any` wyłącza TS. `unknown` zmusza do sprawdzenia, zanim użyjesz pól — dokładnie problem z quizu (`t.price` gdy `t` może być `undefined`).

```ts
// Wynik find: Transaction | undefined — najpierw zawężasz
function logPrice(t: Transaction | undefined): void {
  if (t === undefined) {
    console.log("Brak transakcji");
    return;
  }
  // tu TS wie: t to Transaction
  console.log(t.price.toString());
}

// unknown: "nie wiem, co to jest, dopóki nie sprawdzisz"
function parseId(raw: unknown): number | undefined {
  if (typeof raw !== "string" && typeof raw !== "number") {
    return undefined;
  }
  const n = typeof raw === "string" ? Number(raw) : raw;
  return Number.isFinite(n) ? n : undefined;
}

// Type guard: funkcja, po której TS pamięta typ
function isBuy(
  t: Transaction,
): t is Transaction & { type: "BUY" } {
  return t.type === "BUY";
}
```

**Powtórka z tygodnia 1:** `type` = unie/aliasy (`Currency`); `interface` = kształt obiektu (`Transaction`). Oba mogą opisać obiekt — w projekcie trzymamy się umowy z dnia 3.

**Porównanie z JS/React:** w JS `if (t)` też chroni przed crashiem, ale dopiero w runtime. W TS to samo sprawdzenie **zmienia typ** w edytorze. W React: `user && <Profile user={user} />` to ten sam pomysł co narrowing.

**Pytania do samosprawdzenia:**
1. Czym `unknown` różni się od `any` przy odczycie `.price`?
2. Dlaczego `if (t)` zawęża `Transaction | undefined`, a przypisanie do zmiennej bez `if` już nie?
3. Po `typeof x === "string"` — jakiego typu jest `x` w środku bloku?

### Kodowanie ręczne (1,5h, Cursor Tab wyłączony)

Pracuj w `cwiczenia/tydzien-02/` (np. `dzien1.ts`). Możesz importować typy z `../tydzien-1/typy` albo skopiować potrzebne eksporty.

- [x] **Ćwiczenie 1:** funkcja `assertTransaction(value: unknown): asserts value is Transaction` **albo** `function isTransaction(value: unknown): value is Transaction` — sprawdź wymagane pola (bez pełnej walidacji Decimal na razie: wystarczy `typeof` / obecność kluczy). Przetestuj na obiekcie poprawnym i na `{ id: "x" }`.
- [x] **Ćwiczenie 2:** `safeFindById(transactions, id)` zwraca `Transaction | undefined`. Napisz `printTransactionPrice(id)`, które **nigdy** nie odwoła się do `.price` bez zawężenia; przy braku wypisz komunikat z id.
- [x] **Ćwiczenie 3:** `sumBuyValues(transactions): Decimal` — tylko `BUY`, użyj type guarda lub `t.type === "BUY"`. Dla danych z tygodnia 1 (USD łącznie kupna) porównaj z poprzednim `totalBuyCost` dla `"USD"` → `4873.41`.
- [x] **Ćwiczenie 4 (dla chętnych):** discriminated union `ParseResult = { ok: true; data: Transaction } | { ok: false; error: string }` i funkcja zwracająca ten typ.

### Kodowanie z AI (1h)

- [x] Tryb REVIEW na ćwiczeniach 1–3.
- [x] Tryb TUTOR: "Czym różni się `unknown` od `any` i kiedy użyć type guarda `is`?"
- [x] Notatka w `notatki/`: narrowing własnymi słowami + przykład z `find`.

### Zamknięcie dnia

- [x] Dziennik, 3 fiszki, commit.

---

## Dzień 2 (wtorek): generyki

### Teoria (1h)

- **Materiał:** [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) (do sekcji o constraints włącznie, bez skomplikowanych conditional types).
- **Kluczowe pojęcia:** parametr typu `<T>`, inferencja generyków, constraint `extends`.

```ts
// Jedna funkcja na wiele typów elementów tablicy
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const n = first([1, 2, 3]);           // number | undefined
const s = first(["AAPL.US", "CDR.PL"]); // string | undefined

// Constraint: T musi mieć symbol
function bySymbol<T extends { symbol: string }>(
  items: T[],
  symbol: string,
): T[] {
  return items.filter((i) => i.symbol === symbol);
}

// Działa dla Transaction i Instrument
bySymbol(transactions, "AAPL.US");
```

**Porównanie z JS/React:** w JS piszesz `function first(items) { return items[0]; }` bez typów. W React `useState<Transaction[]>` to generyk — ten sam mechanizm.

**Pytania do samosprawdzenia:**
1. Co oznacza `<T>` przy definicji funkcji?
2. Po co `T extends { symbol: string }` zamiast samego `T`?
3. Jaki typ ma `first<number>(["a"])` — czy to się skompiluje?

### Kodowanie ręczne (1,5h)

- [x] **Ćwiczenie 1:** `last<T>(items: T[]): T | undefined`.
- [x] **Ćwiczenie 2:** `groupBy<T, K extends string>(items: T[], keyFn: (item: T) => K): Record<K, T[]>` — uproszczona wersja; dla transakcji `keyFn: t => t.symbol` (możesz na start zwrócić `Partial<Record<string, T[]>>`, jeśli `Record<K, T[]>` za trudne).
- [x] **Ćwiczenie 3:** `pluck<T, K extends keyof T>(items: T[], key: K): T[K][]` — np. lista wszystkich `symbol` z transakcji. Oczekiwane: tablica stringów długości liczby transakcji.
- [x] **Ćwiczenie 4 (chętni):** `uniqueById<T extends { id: number }>(items: T[]): T[]` — pierwsze wystąpienie danego `id` wygrywa (przyda się przy CSV).

### Kodowanie z AI (1h)

- [x] REVIEW ćwiczeń.
- [x] PAIR: "Zrefaktoruj `groupBySymbol` z tygodnia 1 do wersji generycznej `groupBy`." Przeczytaj diff; zapisz, czy AI nie wstawiło `any`.
- [x] Notatka: generyki własnymi słowami (analogia do propsów generycznych / `useState<T>`).

### Zamknięcie dnia

- [x] Dziennik, 3 fiszki, commit.

---

## Dzień 3 (środa): utility types, klasy, `enum`, moduły

### Teoria (1h)

- **Materiał:** [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html) (`Partial`, `Required`, `Pick`, `Omit`, `Record`), [Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) (pola, konstruktor, `public`/`private` — bez dziedziczenia głębokiego), krótko [Enums](https://www.typescriptlang.org/docs/handbook/enums.html) — i dlaczego w wielu projektach woli się unie literałów.
- **Kluczowe pojęcia:** `Partial` / `Pick` / `Omit` / `Record`, klasa vs interfejs, string enum vs union.

```ts
// Już znasz Partial i Record z raportu portfela:
type Sums = Partial<Record<Currency, Decimal>>;

// Pick: tylko wybrane pola (np. do listy w UI)
type TransactionRow = Pick<Transaction, "id" | "symbol" | "type" | "executedAt">;

// Omit: wszystko oprócz (np. input bez id przy tworzeniu)
type NewTransaction = Omit<Transaction, "id">;

// Klasa: stan + zachowanie (zajawka pod NestJS serwisy)
class PortfolioPosition {
  constructor(
    readonly symbol: string,
    private quantity: number,
  ) {}

  applyBuy(qty: number): void {
    this.quantity += qty;
  }

  getQuantity(): number {
    return this.quantity;
  }
}

// W InvestTrack na razie zostajemy przy type Currency = "PLN" | ...
// enum Currency { PLN = "PLN", ... } też działa, ale generuje JS — unia jest lżejsza
```

**Porównanie z JS/React:** klasa ≈ jak w JS; w React częściej funkcje + hooki. `Partial<Props>` przy opcjonalnych propsach. `Omit` bywa przy `type ButtonProps = Omit<..., "onClick"> & { ... }`.

**Pytania do samosprawdzenia:**
1. Czym `Pick<Transaction, "symbol" | "price">` różni się od ręcznego `{ symbol: string; price: Decimal }` przy zmianie `Transaction`?
2. Po co `private` w klasie?
3. Dlaczego w tym kursie wolimy `type Currency = "..."` niż `enum`?

### Kodowanie ręczne (1,5h)

- [x] **Ćwiczenie 1:** zdefiniuj `type TransactionPreview = Pick<Transaction, "id" | "symbol" | "type" | "quantity">` i funkcję `toPreview(t: Transaction): TransactionPreview`.
- [x] **Ćwiczenie 2:** `type TransactionDraft = Omit<Transaction, "id" | "executedAt"> & { executedAt?: Date }` — obiekt draftu bez `id`; funkcja `withId(draft, id): Transaction` uzupełnia `id` i domyślną datę.
- [x] **Ćwiczenie 3:** klasa `CashBalance` z metodami `deposit(amount: Decimal)` i `withdraw(amount: Decimal)` (withdraw nie schodzi poniżej 0 — zwróć `boolean` sukcesu). Start: `new Decimal("1000")`; po `withdraw("100")` saldo `"900"`.
- [x] **Ćwiczenie 4:** przenieś helpery dnia 1–2 do `utils.ts` / `guards.ts` z `export`; zaimportuj w pliku dnia. Zero `any`.

### Kodowanie z AI (1h)

- [x] REVIEW klas i utility types.
- [x] TUTOR: "Kiedy klasa, a kiedy sam interfejs + funkcje?"
- [x] Notatka: `Pick`/`Omit` na przykładzie transakcji.

### Zamknięcie dnia

- [x] Dziennik, 3 fiszki, commit.

---

## Dzień 4 (czwartek): GitHub, remote, PR, konflikty

### Teoria (1h)

- **Materiał:** [Pro Git: 2.5 Praca ze zdalnym repozytorium](https://git-scm.com/book/pl/v2/Git-Basics-Working-with-Remotes), [GitHub: About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests), krótko [About merge conflicts](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts).
- **Kluczowe pojęcia:** `remote`, `origin`, `push` / `pull`, Pull Request, konflikt scalania.

**Gałęzie a „usunąć feature”** (z retrospektywy — bez osobnego bloku ćwiczeń):

| Cel | Typowe narzędzie |
|---|---|
| Wyrzucić **niezacommitowane** zmiany w pliku | `git restore plik` |
| Wyrzucić zmiany ze **staging** | `git restore --staged plik` |
| Usunąć **scaloną** gałąź (etykietę) | `git branch -d feature/...` |
| Cofnąć **commit już na main** | zwykle nowy commit odwracający (`revert`) — temat pogłębisz później; nie rób `reset --hard` na współdzielonym main |

```powershell
git remote -v
git remote add origin https://github.com/TWOJ_USER/Nauka-praktyki.git   # raz
git push -u origin main
git switch -c feature/demo-pr
# ... commit ...
git push -u origin feature/demo-pr
# PR: gh pr create   LUB GitHub → Pull requests → New
```

**Porównanie z JS/React:** remote ≈ „deploy / backup kodu w chmurze”; PR ≈ code review przed wciągnięciem do `main`, jak review PR w zespole frontowym.

**Pytania do samosprawdzenia:**
1. Czym `git push` różni się od `git commit`?
2. Po co PR, skoro można `merge` lokalnie?
3. Co znaczy konflikt i kto musi go rozstrzygnąć — Git czy Ty?

### Kodowanie ręczne (1,5h)

- [x] **Ćwiczenie 1:** utwórz repozytorium na GitHub (puste lub z README). Podłącz `origin`, wypchnij `main`. Nie commituej sekretów (`.env`); sprawdź `.gitignore`.
- [x] **Ćwiczenie 2:** gałąź `feature/tydzien-02-git`, mały commit (np. linia w `dziennik.md` albo `README` w `cwiczenia/tydzien-02`), `push`, otwórz PR do `main`, zmerge’uj (przez UI lub `gh pr merge`).
- [x] **Ćwiczenie 3 (konflikt):** na `main` zmień tę samą linię co na innej gałęzi `feature/conflict-demo`; zrób PR / merge lokalny i **ręcznie** rozwiąż konflikt (zostaw jedną sensowną wersję), commit.
- [x] **Ćwiczenie 4:** po merge usuń lokalną gałąź `git branch -d ...`. Zobacz `git log --oneline --graph --all`. (Opcjonalnie usuń zdalną: `git push origin --delete ...`.)

### Kodowanie z AI (1h)

- [x] Ask: wklej fragment konfliktu (bez sekretów) i poproś o wyjaśnienie znaczników `<<<<<<<` — **sam** wybierz finalną treść.
- [x] Przeczytaj docs Cursora o kontekście (@-mentions) — przygotowanie pod ścieżkę AI soboty / dnia.
- [x] Notatka: `push` / `pull` / PR własnymi słowami.

### Zamknięcie dnia

- [x] Dziennik, 3 fiszki, commit **i** `push` (jeśli remote gotowy).

---

## Dzień 5 (piątek): mini-sprint — parser CSV XTB

**Zadanie:** skrypt Node + TS, który czyta [dane-przyklad/xtb-przyklad.csv](../dane-przyklad/xtb-przyklad.csv), zwraca poprawne `Transaction[]` oraz **raport błędnych wierszy** (powód po polsku lub po angielsku w kodzie — komunikaty możesz po polsku w konsoli).

**Kryteria akceptacji:**

- [x] Wejście: ścieżka do CSV (na start możesz hardkodować ścieżkę względną do `dane-przyklad/xtb-przyklad.csv`).
- [x] Separator `;`, nagłówek pominięty.
- [x] Poprawne wiersze → `Transaction` z `Decimal` dla `price` i `commission`, `type` zmapowany `KUPNO`→`BUY`, `SPRZEDAZ`→`SELL`, `executedAt` jako `Date`.
- [x] Odrzucone wiersze zebrane w tablicy `{ lineNumber: number; reason: string }[]` (lub podobny kształt).
- [x] Obsłuż celowe błędy z pliku: brak ceny, zła data (miesiąc 13), duplikat `id`, nieznany typ (`PRZELEW`).
- [x] Liczba poprawnych transakcji: **8** (jak w ręcznym `dane.ts` z tygodnia 1).
- [x] `npx tsc --noEmit` bez błędów, zero `any`, kwoty tylko `Decimal`.
- [x] Kod w `cwiczenia/tydzien-02/` (np. `parse-xtb.ts`, ewentualnie `csv.ts` / `validate.ts`).

**Kroki:**

- [x] Gałąź `feature/parser-xtb-csv`.
- [x] Wersja ręczna (Tab wyłączony); drabinka podpowiedzi, gdy utkniesz.
- [x] REVIEW AI i poprawki.
- [x] PAIR (najpierw Plan Mode): "Dodaj podsumowanie importu: liczba OK / liczba błędów / lista powodów zliczona per reason." Zaakceptuj plan dopiero, gdy go rozumiesz.
- [x] Pull Request na GitHub → review (możesz poprosić AI o review diffu) → merge do `main`.
- [x] Usuń scaloną gałąź lokalnie (i opcjonalnie zdalnie).

**Uwagi:**

- Do czytania pliku w Node: `fs.readFileSync` / `fs.promises.readFile` + `@types/node` (już mogłeś mieć z tygodnia 1).
- Nie używaj jeszcze prawdziwego eksportu z `dane/` — tylko `dane-przyklad/`.
- Wyliczenia podatkowe nie wchodzą w ten sprint (tydzień 3+); oznaczenie edukacyjne zostaje w projekcie ogólnie.

## Ścieżka AI tygodnia

**Temat:** okno kontekstu, tokeny, @-mentions, kiedy nowy czat

- [x] Przeczytaj w [docs.cursor.com](https://docs.cursor.com/) fragmenty o kontekście czatu i @-mentions.
- [x] Przeczytaj w [01-WYTYCZNE.md](../01-WYTYCZNE.md) sekcję „Higiena kontekstu i tokenów”.
- [x] Ćwiczenie: w **nowym** czacie wklej 5-punktowe podsumowanie tygodnia 1 + `@typy.ts` z pytaniem o rozszerzenie modelu o dywidendę (bez wklejania całego folderu).
- [x] Notatka: kiedy zaczynam nowy czat i dlaczego @-mention jest lepszy niż wklejenie 500 linii.

---

## Sobota: powtórka i retrospektywa

- [ ] Quiz od AI (prompt w [01-WYTYCZNE.md](../01-WYTYCZNE.md)). Wynik: 8/10
- [ ] Powtórka fiszek z tygodni 1–2 (zwłaszcza narrowing i Git remote).
- [ ] learngitbranching: poziomy z remote / PR jeśli są w sekcji po „Wstępie” — według dostępnych poziomów; nie blokuj soboty, jeśli UI się zmienił.
- [ ] Odhacz checkboxy tygodnia 2 w [00-PLAN-GLOWNY.md](../00-PLAN-GLOWNY.md) i dopisz linijkę w „Postęp”.
- [ ] Retrospektywa (poniżej).
- [ ] Wygenerowanie planu tygodnia 3 skillem `nowy-tydzien`.
- [ ] Commit: `Plan tygodnia 03`.

### Retrospektywa

- **Co zrozumiałem dobrze:**
Dużo dało mi ćwiczenie z parsowaniem plików. Było to coś nowego. Reszta ok.
- **Co jest jeszcze niejasne (do przeniesienia):**
Chciałby przećwiczyć jeszcze Partial<Record<string, number>>
- **Tempo (za wolno / w sam raz / za szybko):**
W sam raz
- **Co zmienić w kolejnym tygodniu:**
Nic, git jest