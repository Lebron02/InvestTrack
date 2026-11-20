import type Decimal from "decimal.js"

export type Currency = "PLN" | "EUR" | "USD"
export type TransactionType = "BUY" | "SELL" 

export interface Instrument {
    readonly symbol: string,
    name: string,
    currency: Currency,
    kind: "STOCK" | "ETF"
} 

export interface Transaction {
    readonly id: number, 
    type: TransactionType,
    executedAt: Date, 
    symbol: string,
    quantity: number,
    price: Decimal,
    currency: Currency,
    commission: Decimal
}

