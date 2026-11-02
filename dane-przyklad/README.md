# Dane przykładowe

Fikcyjne, zanonimizowane dane do ćwiczeń. Można je commitować i wklejać do czatów z AI.

## xtb-przyklad.csv

Uproszczony format **wzorowany** na eksporcie z XTB: separator `;`, kropka dziesiętna, waluta instrumentu w osobnej kolumnie. Prawdziwy eksport z XTB (xStation, raporty: pozycje zamknięte i operacje gotówkowe, plik XLSX) ma inne kolumny. Dopasowanie parsera do prawdziwego formatu to zadanie z tygodnia 6.

Plik celowo zawiera błędy do ćwiczeń z walidacji (tydzień 2):

- wiersz bez ceny,
- wiersz z nieistniejącą datą (13. miesiąc),
- zduplikowany wiersz (to samo `id`),
- nieznany typ operacji (`PRZELEW`).

Sprzedaż `AAPL.US` (12 szt.) obejmuje dwa zakupy (10 + 5 szt.), co przyda się do ćwiczenia metody FIFO w tygodniu 3.
