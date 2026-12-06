CREATE TABLE exchange_rates (
  id          serial PRIMARY KEY,
  currency    char(3) NOT NULL,          -- USD, EUR, ...
  rate_date   date NOT NULL,             -- data publikacji tabeli NBP
  mid         numeric(18, 4) NOT NULL,   -- kurs średni
  UNIQUE (currency, rate_date)
);

INSERT INTO exchange_rates (currency, rate_date, mid)
VALUES ('USD', '2026-12-04', 4.11);
INSERT INTO exchange_rates (currency, rate_date, mid)
VALUES ('EUR', '2026-12-04', 4.45);

SELECT * FROM exchange_rates WHERE currency='USD' ORDER BY rate_date; 

CREATE TABLE instruments (
  symbol text PRIMARY KEY,
  name text, 
  currency char(3)
);

INSERT INTO instruments (symbol, name, currency)
VALUES ('AAPL.US','Apple','USD');

INSERT INTO instruments (symbol, name, currency)
VALUES ('CDR.PL','CD Projekt','PLN');

INSERT INTO instruments (symbol, name, currency)
VALUES ('VWCE.DE','Vanguard FTSE All-World UCITS ETF (USD) Accumulating','EUR');

SELECT * FROM instruments