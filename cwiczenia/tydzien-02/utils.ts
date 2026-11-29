import Decimal from "decimal.js";
import type { Transaction } from "../tydzien-1/typy";
import { transactions } from "../tydzien-1/dane";
import { isTransaction } from "./guards";

export function safeFindById(transactions: Transaction[], id: number): Transaction | undefined{
    return transactions.find((t) => t.id === id)
}

export function printTransactionPrice(id: number){
    const returnedValue = safeFindById(transactions, id)
    if(typeof returnedValue === "undefined"){
        return {error: `Nie znaleziono transaction o id ${id}`}
    } else {
        return returnedValue.price
    }
}

export function sumBuyValues(transactions: Transaction[]): Decimal{
    let sumOfBuys = new Decimal("0")

    for (const transaction of transactions){
        if(transaction.type === "BUY"){
            sumOfBuys = sumOfBuys.plus(transaction.commission.plus(transaction.price.times(transaction.quantity)))
        }
    }
    return sumOfBuys
}

type ParseResult = { ok: true; data: Transaction } | { ok: false; error: string }

export function parseTransaction(value: unknown): ParseResult{

    if(isTransaction(value)){
        return { ok: true, data: value }
    } else {
        return { ok: false, error: "To nie jest transaction" }
    }
}

export function last<T>(items: T[]): T | undefined {
    return items[items.length - 1]
}

export function pluck<T, K extends keyof T>(items: T[], key: K): T[K][]{
    return items.map((t) => t[key])
}

export function uniqueById<T extends { id: number }>(items: T[]): T[]{
    const uniqueArray: T[] = [];
    for(const item of items){
        if(!uniqueArray.find((t) => t.id === item.id)){
            uniqueArray.push(item)
        }
    }
    return uniqueArray
}