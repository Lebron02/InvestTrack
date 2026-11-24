# Tydzień 01: Git + TypeScript podstawy

**Daty:** pon 26.10.2026 - sob 31.10.2026
**Etap:** 1. Fundamenty i logika domenowa w czystym TS
**Przeniesione z poprzedniego tygodnia:** brak (start)

## Cele tygodnia

Po tym tygodniu potrafię:

- [*] wyjaśnić, czym są working directory, staging area i repozytorium, i zrobić commit bez ściągawki,
- [*] utworzyć gałąź, zrobić na niej commity i scalić ją z `main`,
- [ ] uruchomić plik TypeScript i sprawdzić typy kompilatorem,
- [ ] typować zmienne, tablice, obiekty i funkcje,
- [ ] wyjaśnić różnicę między `interface` a `type` i używać union oraz literal types,
- [ ] wytłumaczyć, dlaczego pieniędzy nie liczy się na `number`, i użyć `decimal.js`,
- [ ] świadomie wybierać tryb pracy w Cursorze (Ask, Agent, Plan) i wyłączać Tab.

## Przygotowanie (przed poniedziałkiem, ok. 30 min)

- [*] Sprawdź wersje w terminalu (w Cursorze: `` Ctrl+` ``):

```powershell
node -v    # oczekiwane: v22 lub nowsze (wersja LTS)
npm -v
git --version
```

Brakuje czegoś? Node.js LTS pobierz z [nodejs.org](https://nodejs.org/), a Git z [git-scm.com](https://git-scm.com/download/win).

- [*] Wyłącz Cursor Tab (autouzupełnianie) na czas kodowania ręcznego: Cursor Settings, zakładka Tab, albo ikona w prawym dolnym rogu paska statusu. Sprawdź, jak go szybko włączać i wyłączać, bo będziesz to robić codziennie.
- [*] Załóż konto na [GitHub](https://github.com/) (przyda się w tygodniu 2).
- [*] Przeczytaj [01-WYTYCZNE.md](../01-WYTYCZNE.md) w całości.

---

## Dzień 1 (poniedziałek): Git od podstaw

### Teoria (1h)

- **Materiał:** książka [Pro Git](https://git-scm.com/book/pl/v2): rozdział 1.3 (podstawy Gita) oraz rozdział 2.2 (rejestrowanie zmian w repozytorium).
- **Kluczowe pojęcia:** repozytorium, commit, working directory, staging area, `HEAD`.

**Trzy miejsca, w których żyje plik:**

```mermaid
flowchart LR
    WD["Working directory: pliki na dysku"] -->|"git add"| SA["Staging area: poczekalnia"]
    SA -->|"git commit"| Repo["Repozytorium: historia"]
    Repo -->|"git restore / checkout"| WD
```

Analogia: **staging area to koszyk w sklepie internetowym**. Możesz zmienić 10 plików, ale do koszyka (`git add`) wkładasz tylko te, które mają trafić do jednego zamówienia (commita). Commit to złożone zamówienie: ma numer (hash), datę, autora i opis.

**Przykład z komentarzami:**

```powershell
git status                       # co się zmieniło? (czytaj ten wynik zawsze!)
git add 00-PLAN-GLOWNY.md        # włóż JEDEN plik do poczekalni
git status                       # zobacz: plik jest teraz "Changes to be committed"
git commit -m "Dodaj plan główny nauki"   # zapisz zawartość poczekalni w historii
git log --oneline                # historia w skrócie: hash + opis
git diff                         # czym różnią się pliki na dysku od poczekalni
git diff --staged                # co jest w poczekalni, a jeszcze nie w commicie
```

**Porównanie ze znanym światem:** commit przypomina "zapis gry". Możesz wrócić do każdego zapisu, a `.gitignore` mówi Gitowi, czego nigdy nie zapisywać, np. `node_modules` (tak jak w każdym projekcie React).

**Pytania do samosprawdzenia:**
1. Co się stanie, jeśli zmienię plik po `git add`, a przed `git commit`?
2. Po co jest staging area? Czy nie prościej commitować wszystkiego od razu?
3. Dlaczego `node_modules` i `.env` są w `.gitignore`?

### Kodowanie ręczne (1,5h)

- [*] **Ćwiczenie 1: konfiguracja.** Ustaw swoje dane i domyślną gałąź:

```powershell
git config --global user.name "Imię Nazwisko"
git config --global user.email "twoj@email.pl"
git config --global init.defaultBranch main
git config --global core.autocrlf true   # Windows: poprawne końce linii
git config --list                        # sprawdź wynik
```

- [*] **Ćwiczenie 2: nazwa gałęzi.** W folderze kursu wpisz `git branch --show-current`. Jeśli wynik to `master`, zmień nazwę: `git branch -m main`.
- [*] **Ćwiczenie 3: pierwszy commit krok po kroku.** Repozytorium ma już pliki, ale nie ma jeszcze żadnego commita. Wpisz `git status` i przeczytaj wynik. Dodaj **tylko** `00-PLAN-GLOWNY.md` i `01-WYTYCZNE.md`, znowu `git status`, zrób commit. Potem dodaj resztę plików osobnym commitem. Sprawdź `git log --oneline`: masz mieć 2 commity.
- [*] **Ćwiczenie 4: diff.** Dopisz coś w [dziennik.md](../dziennik.md). Wpisz `git diff`, potem `git add dziennik.md` i `git diff --staged`. Opisz w notatce, czym różnią się te dwie komendy. Zrób commit.
- [*] **Ćwiczenie 5: .gitignore.** Utwórz plik `dane/test.txt` z dowolną treścią. Czy `git status` go pokazuje? Otwórz [.gitignore](../.gitignore) i wyjaśnij, dlaczego nie. Usuń plik.
- [*] **Ćwiczenie 6: cofanie zmian.** Zepsuj coś w `fiszki.md` (np. usuń połowę pliku), potem przywróć go komendą `git restore fiszki.md`.
- [*] **Ćwiczenie 7:** [learngitbranching.js.org](https://learngitbranching.js.org/?locale=pl), sekcja "Wstęp", poziom 1.

### Kodowanie z AI (1h)

- [*] **Poznaj tryby Cursora** (przełącznik w oknie czatu):
  - **Ask:** tylko odpowiada i czyta pliki, niczego nie zmienia. Do nauki i pytań.
  - **Agent:** może edytować pliki i uruchamiać komendy. Do pracy nad kodem.
  - **Plan:** najpierw analizuje i proponuje plan do akceptacji, potem wykonuje. Do większych zadań.
- [*] Przeczytaj regułę [.cursor/rules/mentor.mdc](../.cursor/rules/mentor.mdc). To instrukcja, którą AI dostaje w każdym czacie w tym projekcie. Zastanów się, co dzięki niej zmienia się w odpowiedziach.
- [*] W trybie Ask użyj promptu TUTOR (z wytycznych) dla tematu "staging area w Git". Odpowiedz na 3 pytania kontrolne AI.
- [*] Zapytaj w trybie Ask: "Wyjaśnij każdą linię wyniku `git status`" i wklej swój wynik.

### Zamknięcie dnia

- [*] Dziennik, 3 fiszki (np. "Co robi `git add`?"), commit.

---

## Dzień 2 (wtorek): TypeScript, pierwsze typy

### Przygotowanie projektu ćwiczeń (15 min)

```powershell
cd cwiczenia
mkdir tydzien-01
cd tydzien-01
npm init -y                                  # tworzy package.json
npm install -D typescript tsx @types/node    # TS, uruchamiacz plików .ts, typy Node.js
npx tsc --init                               # tworzy tsconfig.json
```

Dwie komendy, których będziesz używać cały czas:

```powershell
npx tsx dzien2.ts        # URUCHOM plik (tsx nie sprawdza typów, tylko uruchamia!)
npx tsc --noEmit         # SPRAWDŹ typy w całym folderze, bez tworzenia plików .js
```

Ważne: `tsx` uruchomi kod nawet z błędami typów. Dlatego po każdym ćwiczeniu odpalaj `npx tsc --noEmit`. Edytor też podkreśla błędy na czerwono.

### Teoria (1h)

- **Materiał:** [TypeScript Handbook: The Basics](https://www.typescriptlang.org/docs/handbook/2/basic-types.html) i [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) (do sekcji "Object Types").
- **Kluczowe pojęcia:** typ, adnotacja typu, inferencja (wnioskowanie), błąd kompilacji, `any`.

**Po co TS? Przykład z JS:**

```js
// JavaScript: błąd wyjdzie dopiero u użytkownika
function addFee(amount, fee) {
  return amount + fee;
}
addFee("100", 5); // "1005" (sklejenie tekstu zamiast dodawania!)
```

```ts
// TypeScript: błąd widać w edytorze, zanim uruchomisz kod
function addFee(amount: number, fee: number): number {
  //                    ^ typ parametru        ^ typ zwracany
  return amount + fee;
}
addFee("100", 5); // Błąd: Argument of type 'string' is not assignable to parameter of type 'number'.
```

TypeScript to JavaScript z typami. Typy istnieją **tylko podczas pisania i kompilacji**; po kompilacji znikają i zostaje zwykły JS. TS nie chroni więc przed złymi danymi z zewnątrz (np. z pliku CSV). Tym zajmiemy się w tygodniu 2.

**Podstawowe typy:**

```ts
const symbol: string = "AAPL.US";
const quantity: number = 10;
const isEtf: boolean = false;

// Inferencja: TS sam wie, że to number. Nie musisz pisać typu.
const price = 234.4;

// Tablice: dwa równoważne zapisy
const prices: number[] = [234.4, 227.8];
const symbols: Array<string> = ["AAPL.US", "CDR.PL"];

// Parametr opcjonalny (?) i wartość domyślna
function describe(symbol: string, note?: string): string {
  // note ma typ: string | undefined
  return note ? `${symbol} (${note})` : symbol;
}

function calculateValue(quantity: number, price: number, commission = 0): number {
  return quantity * price + commission; // commission: number (wywnioskowane z = 0)
}

// void: funkcja nic nie zwraca
function logPrice(price: number): void {
  console.log(`Cena: ${price}`);
}
```

**`any` to wyłącznik TypeScriptu.** Z `any` możesz zrobić wszystko i TS nic nie sprawdzi. W tym kursie `any` jest zakazane.

**Porównanie z React:** typowanie parametrów funkcji to dokładnie to samo, co typowanie propsów komponentu: `function Price({ value }: { value: number })`.

**Pytania do samosprawdzenia:**
1. Czym różni się `tsx` od `tsc --noEmit`?
2. Kiedy warto pisać typ jawnie, a kiedy zostawić inferencję?
3. Dlaczego TS nie ochroni przed błędnymi danymi z pliku CSV?

### Kodowanie ręczne (1,5h), plik `cwiczenia/tydzien-01/dzien2.ts`

- [*] **Ćwiczenie 1:** `calculateTransactionValue(quantity, price)` zwraca wartość transakcji. Sprawdź: `(10, 234.4)` daje `2344`.
- [*] **Ćwiczenie 2:** `formatPLN(amount)` zwraca tekst w formacie `2 344,00 zł`. Podpowiedź: wyszukaj `Intl.NumberFormat` na MDN.
- [*] **Ćwiczenie 3:** `sumAll(values: number[])` napisz dwa razy: raz pętlą `for...of`, raz przez `reduce`.
- [*] **Ćwiczenie 4:** `isProfitable(buyPrice, sellPrice, commission)` zwraca `true`, jeśli sprzedaż po odjęciu prowizji daje zysk.
- [*] **Ćwiczenie 5 (czytanie błędów):** celowo zrób 3 błędy typów (zły typ argumentu, zły typ zwracany, brakujący argument). Przepisz komunikaty błędów do notatki i wyjaśnij każdy własnymi słowami.

### Kodowanie z AI (1h)

- [*] Tryb REVIEW na `dzien2.ts`.
- [*] Popraw kod ręcznie według uwag.
- [*] Tryb TUTOR: "Kiedy w TypeScript pisać typ zwracany funkcji jawnie, a kiedy nie? Podaj argumenty za i przeciw."

### Zamknięcie dnia

- [*] Dziennik, 3 fiszki, commit (`cwiczenia/tydzien-01`; `node_modules` nie powinno być w `git status`!).

---

## Dzień 3 (środa): typy obiektów i modelowanie domeny + gałęzie w Git

### Teoria (1h)

- **Materiał:** [Handbook: Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html) oraz w [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) sekcje "Union Types", "Type Aliases", "Interfaces", "Literal Types".
- **Kluczowe pojęcia:** `interface`, `type`, właściwość opcjonalna, `readonly`, union type, literal type.

**Model domeny InvestTrack:**

```ts
// Literal types + union: zmienna może mieć TYLKO jedną z tych wartości
type Currency = "PLN" | "USD" | "EUR";
type TransactionType = "BUY" | "SELL";

interface Instrument {
  readonly symbol: string;      // readonly: nie można zmienić po utworzeniu
  name: string;
  currency: Currency;
  kind: "STOCK" | "ETF";        // union można wpisać też bezpośrednio
}

interface Transaction {
  readonly id: number;
  type: TransactionType;
  symbol: string;
  quantity: number;
  price: number;
  currency: Currency;
  commission: number;
  executedAt: Date;
  note?: string;                // opcjonalne: może nie istnieć
}

const t: Transaction = {
  id: 1001,
  type: "BUY",
  symbol: "AAPL.US",
  quantity: 10,
  price: 234.4,
  currency: "USD",
  commission: 0,
  executedAt: new Date("2025-01-15T10:32:11"),
};

t.currency = "GBP"; // Błąd: Type '"GBP"' is not assignable to type 'Currency'.
t.id = 5;           // Błąd: Cannot assign to 'id' because it is a read-only property.
```

**`interface` czy `type`?**

- Oba opisują kształt obiektu i w 90% przypadków są wymienne.
- `type` potrafi więcej: union (`"BUY" | "SELL"`), aliasy typów prostych, kombinacje.
- `interface` można rozszerzać (`interface Etf extends Instrument`) i jest częściej używany w Angularze i NestJS.
- **Zasada w tym projekcie:** `interface` dla kształtu obiektów, `type` dla union i aliasów.

**Moduły:** `export` i `import` działają tak samo jak w React:

```ts
// typy.ts
export type Currency = "PLN" | "USD" | "EUR";

// dzien3.ts
import type { Currency } from "./typy";   // "import type": importujemy tylko typ
```

**Gałęzie w Git:** gałąź to tylko **ruchoma etykieta wskazująca commit**. Tworzenie gałęzi jest tanie i natychmiastowe.

```powershell
git switch -c feature/typy-domenowe   # utwórz gałąź i przełącz się na nią
# ...praca i commity...
git switch main                       # wróć na main
git merge feature/typy-domenowe       # wciągnij zmiany z gałęzi do main
git branch -d feature/typy-domenowe   # usuń scaloną gałąź (etykietę, nie commity!)
git log --oneline --graph --all       # zobacz historię jako graf
```

**Pytania do samosprawdzenia:**
1. Jaki błąd dostanę, przypisując `type: "KUPNO"` do pola typu `TransactionType`?
2. Czym różni się `note?: string` od `note: string | undefined`?
3. Co dokładnie usuwa `git branch -d`?

### Kodowanie ręczne (1,5h)

Pracuj na gałęzi: `git switch -c feature/typy-domenowe`.

- [*] **Ćwiczenie 1:** w `cwiczenia/tydzien-01/typy.ts` zdefiniuj i wyeksportuj `Currency`, `TransactionType`, `Instrument`, `Transaction` (bez podglądania przykładu powyżej, potem porównaj).
- [*] **Ćwiczenie 2:** w `dane.ts` utwórz tablicę `transactions: Transaction[]` z poprawnymi wierszami pliku [dane-przyklad/xtb-przyklad.csv](../dane-przyklad/xtb-przyklad.csv) (ręcznie przepisane; pomiń wiersze błędne i duplikat, rozpoznasz je).
- [*] **Ćwiczenie 3:** `filterBySymbol(transactions, symbol)` zwraca transakcje danego instrumentu.
- [*] **Ćwiczenie 4:** `getByType(transactions, type)` zwraca tylko kupna albo tylko sprzedaże. Parametr `type` ma typ `TransactionType`, nie `string`. Dlaczego to lepsze?
- [*] **Ćwiczenie 5:** `heldQuantity(transactions, symbol)`: kupno dodaje, sprzedaż odejmuje. Dla `AAPL.US` wynik to `3`.
- [*] **Ćwiczenie 6:** commit na gałęzi, merge do `main`, usuń gałąź, zobacz `git log --oneline --graph --all`.
- [*] **Ćwiczenie 7:** learngitbranching, sekcja "Wstęp", poziomy 2-3 (branch i merge).

### Kodowanie z AI (1h)

- [*] Tryb REVIEW na `typy.ts` i funkcjach z ćwiczeń 3-5.
- [*] Tryb PAIR (Agent): "Napisz funkcję `groupBySymbol(transactions)` zwracającą obiekt, w którym kluczem jest symbol, a wartością tablica transakcji." Przeczytaj diff i zapytaj o każdą linię, której nie rozumiesz. Zwróć uwagę na typ zwracany, bo to wstęp do `Record` z tygodnia 2.

### Zamknięcie dnia

- [*] Dziennik, 3 fiszki, commit.

---

## Dzień 4 (czwartek): pieniądze w kodzie, npm i tryb strict

### Teoria (1h)

- **Materiał:** [floating-point-gui.de](https://floating-point-gui.de/) (krótki, po angielsku), [dokumentacja decimal.js](https://mikemcl.github.io/decimal.js/), [Handbook: strictNullChecks](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#null-and-undefined).
- **Kluczowe pojęcia:** liczby zmiennoprzecinkowe, błąd zaokrąglenia, `Decimal`, `dependencies` vs `devDependencies`, `strict`.

**Problem:**

```ts
console.log(0.1 + 0.2);            // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3);    // false
console.log(1.15 * 100);           // 114.99999999999999
```

Komputer zapisuje liczby binarnie, a `0.1` w systemie dwójkowym ma nieskończone rozwinięcie (jak `1/3 = 0.333...` w dziesiętnym). Przy pojedynczym działaniu błąd jest malutki, ale przy setkach transakcji i przeliczeniach walut zaczyna się zgadzać "prawie", a podatek musi się zgadzać co do grosza.

**Rozwiązanie: `decimal.js`:**

```powershell
npm install decimal.js     # zwykła zależność (dependencies), bo potrzebna w działającej aplikacji
```

```ts
import Decimal from "decimal.js";

const a = new Decimal("0.1");      // tworzymy ze STRINGA, nie z liczby
const b = new Decimal("0.2");
console.log(a.plus(b).toString()); // "0.3"

const price = new Decimal("234.40");
const value = price.times(10);              // mnożenie
const withFee = value.plus("1.50");          // dodawanie (można podać string)
console.log(withFee.toFixed(2));             // "2345.90"

// Obiekty Decimal porównujemy metodami, nie operatorami
withFee.greaterThan(2000);   // true
withFee.equals("2345.9");    // true
```

Dlaczego ze stringa? `new Decimal(0.1)` dostaje już "zepsutą" liczbę z JS; `new Decimal("0.1")` dostaje dokładną wartość.

**npm w pigułce:** `package.json` to lista zależności projektu (jak w każdym projekcie React). `devDependencies` są potrzebne tylko przy tworzeniu kodu (TypeScript, tsx), a `dependencies` przy jego działaniu (decimal.js). `node_modules` odtwarza się komendą `npm install`, dlatego nie trafia do Gita.

**Tryb strict i `undefined`:**

```ts
const found = transactions.find((t) => t.id === 9999);
//    ^ typ: Transaction | undefined (find może nic nie znaleźć!)

console.log(found.price);
// Błąd: 'found' is possibly 'undefined'.

if (found) {
  console.log(found.price);  // OK: wewnątrz if TS wie, że found to Transaction
}
console.log(found?.price);   // OK: optional chaining, wynik: number | undefined
```

To jest **narrowing** (zawężanie typu); szerzej w tygodniu 2. Otwórz `tsconfig.json` i znajdź `"strict": true`. Ta jedna flaga włącza wszystkie ścisłe sprawdzenia; w pracy prawie zawsze jest włączona.

**Pytania do samosprawdzenia:**
1. Dlaczego `new Decimal(0.1)` to gorszy pomysł niż `new Decimal("0.1")`?
2. Dlaczego `decimal.js` jest w `dependencies`, a `typescript` w `devDependencies`?
3. Co zwraca `Array.find` i jak bezpiecznie użyć wyniku?

### Kodowanie ręczne (1,5h)

Gałąź: `feature/decimal`.

- [x] **Ćwiczenie 1:** w `dzien4.ts` odtwórz 3 przykłady błędów zaokrągleń i opisz je w notatce własnymi słowami.
- [x] **Ćwiczenie 2:** zmień w `typy.ts` pola `price` i `commission` na typ `Decimal`. `quantity` zostaje `number`. Popraw `dane.ts` i funkcje, które przestały się kompilować (`npx tsc --noEmit` pokaże, które).
- [x] **Ćwiczenie 3:** `transactionValue(t: Transaction): Decimal` zwraca `quantity × price + commission`.
- [x] **Ćwiczenie 4:** `totalBuyCost(transactions, currency)` zwraca sumę kosztów zakupów w danej walucie jako `Decimal`. Dla `"USD"` wynik to `4873.41`.
- [x] **Ćwiczenie 5:** `findTransaction(transactions, id)` zwraca `Transaction | undefined`. Napisz kod, który go używa i obsługuje brak wyniku komunikatem "Nie znaleziono transakcji o id ...".
- [x] **Ćwiczenie 6:** merge `feature/decimal` do `main`.

### Kodowanie z AI (1h)

- [x] Tryb REVIEW na funkcjach z `Decimal`.
- [x] Tryb TUTOR: "Jakie są sposoby przechowywania kwot pieniędzy w aplikacjach (Decimal, liczby całkowite w groszach, numeric w bazie)? Porównaj wady i zalety."
- [x] Wypróbuj **checkpointy** w Cursorze: poproś agenta o drobną zmianę w kopii pliku, a potem cofnij ją przyciskiem przywracania w czacie. Porównaj z cofaniem w Gicie (`git restore`).

### Zamknięcie dnia

- [x] Dziennik, 3 fiszki, commit.

---

## Dzień 5 (piątek): mini-sprint "Raport portfela"

**Zadanie:** skrypt `cwiczenia/tydzien-01/portfel.ts`, który na podstawie transakcji z `dane.ts` wypisuje w konsoli raport portfela.

**Kryteria akceptacji:**

- [x] Lista transakcji posortowana od najstarszej, w formacie: `2025-01-15 | KUPNO    | AAPL.US | 10 szt. | 234.40 USD`.
- [x] Ilość posiadana dla każdego instrumentu. Oczekiwane: `AAPL.US: 3`, `CDR.PL: 0`, `VWCE.DE: 5`, `MSFT.US: 3`.
- [x] Suma zainwestowana (kupna + prowizje) per waluta. Oczekiwane: `USD 4873.41`, `PLN 2430.00`, `EUR 1010.56`.
- [x] Funkcja `getTransactionsInMonth(transactions, year, month)`; w raporcie przykład dla marca 2025 (2 transakcje).
- [x] Kwoty sformatowane przez `Intl.NumberFormat` z właściwą walutą.
- [x] Kod podzielony na pliki: `typy.ts`, `dane.ts`, `obliczenia.ts`, `portfel.ts`.
- [x] `npx tsc --noEmit` bez błędów, zero `any`, kwoty wyłącznie jako `Decimal`.

**Kroki:**

- [x] Gałąź `feature/raport-portfela`.
- [x] Wersja ręczna (Cursor Tab wyłączony), z drabinką podpowiedzi, gdy utkniesz.
- [x] Tryb REVIEW i poprawki.
- [x] Tryb PAIR, najpierw w **Plan Mode**: "Dodaj do raportu średnią cenę zakupu dla każdego instrumentu". Zaakceptuj plan dopiero, gdy go rozumiesz. Uwaga: przy sprzedaży część zakupów "znika"; zobacz, jak AI to rozwiąże, i zapisz pytania. To wstęp do FIFO z tygodnia 3.
- [x] Merge do `main`, usuń gałąź.

## Ścieżka AI tygodnia: podstawy Cursora

- [x] Przeczytaj w [dokumentacji Cursora](https://docs.cursor.com/) strony o trybach czatu, regułach (Rules) i kontekście (@-mentions).
- [x] Rozumiem różnicę: Ask, Agent, Plan oraz Tab.
- [x] Dopisz do [.cursor/rules/mentor.mdc](../.cursor/rules/mentor.mdc) jedną własną preferencję (np. "w przykładach używaj angielskich nazw zmiennych i polskich komentarzy") i sprawdź w nowym czacie, czy AI ją stosuje.
- [x] Użyj @-mention pliku w pytaniu, np. `@typy.ts wyjaśnij, czy ten model pozwoli zapisać dywidendę`.

---

## Sobota: powtórka i retrospektywa

- [x] Quiz od AI (prompt w [01-WYTYCZNE.md](../01-WYTYCZNE.md)). Wynik: 8/10
- [x] Powtórka wszystkich fiszek z tygodnia.
- [x] learngitbranching: powtórz poziomy 1-3 bez podpowiedzi.
- [x] Odhacz checkboxy tygodnia 1 w [00-PLAN-GLOWNY.md](../00-PLAN-GLOWNY.md) i dopisz linijkę w sekcji "Postęp".
- [x] Wypełnij retrospektywę poniżej.
- [ ] Wygeneruj plan tygodnia 2: w nowym czacie (tryb Agent) napisz "użyj skilla nowy-tydzien" albo `/nowy-tydzien`.
- [x] Commit: `Plan tygodnia 02`.

### Retrospektywa

- **Co zrozumiałem dobrze:** Podstawy TS, współpraca z agentem
- **Co jest jeszcze niejasne (do przeniesienia):** Troszkę skomplikowany jest dla mnie koncept branchowania, pewnie będziemy rozwijać temat w kolejnych etapach. Nie wiem jak to dokładnie sformułować, ale chciałbym lepiej zrozumieć jak na przykład usunąć zmiany wprowadzone jako feature, ogólnie praca z branchami. Jeśli będziemy to głębiej ogarniać w kolejnych etapach to nie wprowadzaj jakichś dodatkowych cwiczeń.
- **Tempo (za wolno / w sam raz / za szybko):** Tempo w sam raz, zdecydowanie za mało czasu poświęcam projektowi. Muszę się poprawić.
- **Co zmienić w kolejnym tygodniu:** Nic, wszystko jest dobrze
