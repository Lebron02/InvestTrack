# InvestTrack — nauka pod praktyki

Repozytorium służy do **rozwoju umiejętności** przed praktykami / pracą juniorską. Nie jest gotowym produktem produkcyjnym — to świadoma ścieżka nauki oparta o jeden projekt przewodni.

## Po co to repo

Buduję aplikację **InvestTrack** (import transakcji z brokera XTB, portfel, kursy NBP, edukacyjne wyliczenie podatku w stylu PIT-38), a przy okazji uczę się stacku typowego w pracy:

- **TypeScript** (typy, narrowing, generyki, utility types),
- później **NestJS** + **PostgreSQL**,
- **Angular**,
- **SQL** i praca z Gitem jak w zespole (gałęzie, PR, konflikty).

Cel: rozumieć kod, który piszę, a nie tylko „żeby się kompilowało” — oraz mieć w portfolio spójny projekt domenowy zamiast luźnych snippetów.

## Stan na dziś

Trwa etap fundamentów: logika domenowa w czystym TypeScript w `cwiczenia/` (m.in. typy transakcji, `decimal.js`, narrowing, generyki, początek parsera CSV). Backend i frontend aplikacji pojawią się w kolejnych tygodniach planu.

## Struktura

| Folder | Zawartość |
|--------|-----------|
| `cwiczenia/` | Cotygodniowe ćwiczenia TS (nauka ręczna) |
| `dane-przyklad/` | Fikcyjne dane CSV do ćwiczeń (bez prawdziwych danych finansowych) |
| `notatki/` | Notatki własne ze zrozumienia tematów |
| `tygodnie/` | Plany tygodni nauki |
| `projekt/` | Docelowe miejsce aplikacji InvestTrack |

Szczegółowy plan 12 tygodni: [`00-PLAN-GLOWNY.md`](./00-PLAN-GLOWNY.md).

## Jak uruchomić ćwiczenia

```powershell
cd cwiczenia/tydzien-02   # lub tydzien-1
npm install
npx tsx plik.ts
npx tsc --noEmit
```

## Uwagi

- Wyliczenia podatkowe mają charakter **edukacyjny** i nie są poradą podatkową — reguły należy weryfikować na [podatki.gov.pl](https://www.podatki.gov.pl/).
- W repozytorium nie ma prawdziwych danych z rachunku maklerskiego — tylko przykłady z `dane-przyklad/`.

---

Autor: nauka własna pod praktyki (JS/React → TypeScript / Nest / Angular / SQL / Git).
