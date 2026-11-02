# InvestTrack

Aplikacja do śledzenia inwestycji: import transakcji z XTB, portfel, wykresy i wyliczenie podatku do PIT-38.

Specyfikacja i etapy: [00-PLAN-GLOWNY.md](../00-PLAN-GLOWNY.md).

Planowana struktura:

- `api/`: backend NestJS + PostgreSQL (od tygodnia 5),
- `web/`: frontend Angular (od tygodnia 8).

W tygodniach 1-4 logika domenowa (parser CSV, kursy NBP, FIFO) powstaje w `cwiczenia/` w czystym TypeScript i trafia tutaj w tygodniu 6-7.

> Wyliczenia podatkowe mają charakter edukacyjny i nie są poradą podatkową. Zasady należy weryfikować na [podatki.gov.pl](https://www.podatki.gov.pl/).
