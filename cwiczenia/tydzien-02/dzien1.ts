import Decimal from "decimal.js";
import type { Transaction } from "../tydzien-1/typy";
import { transactions } from "../tydzien-1/dane";

function isTransaction(value: unknown): value is Transaction {
    if(typeof value !== "object" || value === null){
       return false
    }

    if (!("id" in value)) return false;
    if (typeof value.id !== "number") return false;

    if (!("symbol" in value)) return false;
    if (typeof value.symbol !== "string") return false;

    if (!("quantity" in value)) return false;
    if (typeof value.quantity !== "number") return false;

    if (!("type" in value)) return false;
    if (!("executedAt" in value)) return false;
    if (!("price" in value)) return false;
    if (!("currency" in value)) return false;
    if (!("commission" in value)) return false;

    return true 
}

console.log(isTransaction(transactions[0]))
console.log(isTransaction({id: "x"}))

function safeFindById(transactions: Transaction[], id: number): Transaction | undefined{
    return transactions.find((t) => t.id === id)
}

function printTransactionPrice(id: number){
    const returnedValue = safeFindById(transactions, id)
    if(typeof returnedValue === "undefined"){
        return {error: `Nie znaleziono tranaction o id ${id}`}
    } else {
        return returnedValue.price
    }
}

console.log(printTransactionPrice(1001));
console.log(printTransactionPrice(9999));


function sumBuyValues(transactions: Transaction[]): Decimal{
    let sumOfBuys = new Decimal("0")

    for (const transaction of transactions){
        if(transaction.type === "BUY"){
            sumOfBuys = sumOfBuys.plus(transaction.commission.plus(transaction.price.times(transaction.quantity)))
        }
    }
    return sumOfBuys
}

const usdBuys = transactions.filter((t) => t.currency === "USD")
console.log(sumBuyValues(usdBuys))

type ParseResult = { ok: true; data: Transaction } | { ok: false; error: string }

function parseTransaction(value: unknown): ParseResult{

    if(isTransaction(value)){
        return { ok: true, data: value }
    } else {
        return { ok: false, error: "To nie jest transaction" }
    }
}

console.log(parseTransaction(transactions[0]))
