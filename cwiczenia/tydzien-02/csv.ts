import { readFileSync } from "node:fs";
import type { Currency, Transaction, TransactionType } from "../tydzien-1/typy";
import Decimal from "decimal.js";

type ImportError = { lineNumber: number; reason: string };

type ImportSummary = {
  okCount: number;
  errorCount: number;
  reasons: Partial<Record<string, number>>;
};

export function validateImport(
  path = "../../dane-przyklad/xtb-przyklad.csv",
): {
  transactions: Transaction[];
  errors: ImportError[];
  summary: ImportSummary;
} {
    const csv = readFileSync(path, "utf-8");
    const lines = csv.replace(/\r\n/g, "\n").trim().split("\n");
    const dataLines = lines.slice(1);

    const validTransactions : Transaction[] = []
    const unvalidRows: ImportError[] = [] 

    for(let i = 0; i < dataLines.length; i++){
        const line = dataLines[i];
        if(line){
            const cols = line.split(";")
            const getDate = cols[2]?.split(" ")[0]
            const getEachNumberFromDate = getDate?.split("-")
            const getMonth = getEachNumberFromDate?.[1];
           
            if(!(cols[1] === "KUPNO" || cols[1] === "SPRZEDAZ")){
                unvalidRows.push({lineNumber: i + 2, reason: "unvalidTransactionType"})
                continue;
            }

            if(cols[5] === "" || cols[5] === undefined){
                unvalidRows.push({lineNumber: i + 2, reason: "emptyPrice"})
                continue;
            }
            if(Number(getMonth) < 1 || Number(getMonth) > 12 || getMonth === undefined){
                unvalidRows.push({lineNumber: i + 2, reason: "unvalidDate"})
                continue;
            }
            
            if(!(cols[6] === "PLN" || cols[6] === "USD" || cols[6] === "EUR")){
                unvalidRows.push({lineNumber: i + 2, reason: "unvalidCurrency"})
                continue;
            }

            if(cols[2] === undefined){
                unvalidRows.push({lineNumber: i + 2, reason: "unvalidDate"})
                continue
            }

            if(cols[7] === undefined){
                unvalidRows.push({lineNumber: i + 2, reason: "unvalidComission"})
                continue
            }

            const id = Number(cols[0])
            const duplicatedId = validTransactions.find((t) => t.id === id)
            if(duplicatedId){
                unvalidRows.push({lineNumber: i + 2, reason: "dupliactedId"})
                continue;
            }
            
        
            const symbol = cols[3]
            if(symbol === undefined){
                continue;
            }

            const typ: TransactionType = cols[1] === "KUPNO" ? "BUY" : "SELL";
            const currency: Currency = cols[6];

            validTransactions.push({
                id, 
                type: typ,
                symbol,
                quantity: Number(cols[4]),
                price: new Decimal(cols[5]),
                currency,
                commission: new Decimal(cols[7]),
                executedAt: new Date(cols[2]),
            });

        }
    }

    const reasons: Partial<Record<string, number>> = {};
    for (const error of unvalidRows) {
      reasons[error.reason] = (reasons[error.reason] ?? 0) + 1;
    }

    const summary: ImportSummary = {
      okCount: validTransactions.length,
      errorCount: unvalidRows.length,
      reasons,
    };

    return {
      transactions: validTransactions,
      errors: unvalidRows,
      summary,
    };
}


const result = validateImport();
console.log(result.summary);
console.log(`OK: ${result.summary.okCount}, błędy: ${result.summary.errorCount}`);
