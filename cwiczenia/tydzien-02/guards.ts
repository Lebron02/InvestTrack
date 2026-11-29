import type { Transaction } from "../tydzien-1/typy";

export function isTransaction(value: unknown): value is Transaction {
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