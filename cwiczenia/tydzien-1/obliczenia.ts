import Decimal from "decimal.js";
import type { Transaction, Currency } from "./typy";

export function formatSortedTransactions (transactions: Transaction[]): string[]{
    const sortedTransactions = [...transactions].sort((a,b) => a.executedAt.getTime() - b.executedAt.getTime())
    const resultArray: string[] = []
    const formattedType = {BUY: "KUPNO", SELL: "SPRZEDAZ"} as const;
    for(const transaction of sortedTransactions){
        const {executedAt, type, symbol, quantity, price, currency} = transaction
        const parts = new Intl.DateTimeFormat("pl-PL", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
          }).formatToParts(executedAt);

        const year = parts.find((p) => p.type === "year")?.value;
        const month = parts.find((p) => p.type === "month")?.value;
        const day = parts.find((p) => p.type === "day")?.value;
        const dateStr = `${year}-${month}-${day}`;

        const formattedPrice = new Intl.NumberFormat("pl-PL", { style: "currency", currency: currency }).format(price.toNumber())
        
        resultArray.push(`${dateStr} | ${formattedType[type]} | ${symbol} | ${quantity} szt. | ${formattedPrice}`);
    }
    return resultArray
}

export function getQuantityOfStocks(transactions: Transaction[]): {[symbol: string] : number}{
    let stockQuantity: {[symbol: string] : number} = {}
    
    for(const transaction of transactions){
        const {symbol} = transaction;
        if(stockQuantity[symbol] === undefined){
            stockQuantity[symbol] = 0;
        }
        if(transaction.type === "BUY"){
            stockQuantity[symbol] += transaction.quantity;
        } else if(transaction.type === "SELL"){
            stockQuantity[symbol] -= transaction.quantity;
        }
    }
    return stockQuantity
}

export function getSumOfEachCurrency(transactions: Transaction[]): Partial<Record<Currency, Decimal>> {
    let sumOfCurrencies: Partial<Record<Currency, Decimal>> = {}
    
    for(const transaction of transactions){
        const { currency, quantity, price, commission } = transaction;
        if(sumOfCurrencies[currency] === undefined){
            sumOfCurrencies[currency] = new Decimal("0");
        }
        if(transaction.type === "BUY"){
            const current = sumOfCurrencies[currency] ?? new Decimal("0");
            sumOfCurrencies[currency] = current.plus(commission.plus(price.times(quantity)))
        }
    }
    return sumOfCurrencies
}

export function getTransactionsInMonth(transactions: Transaction[], year: number, month: number): Transaction[]{
    return transactions.filter((transaction) => {
        const getMonth = transaction.executedAt.getMonth() + 1;
        const getYear = transaction.executedAt.getFullYear();
        return (getMonth === month && getYear === year)
    })
}

/** Average-cost method: BUY updates weighted avg; SELL reduces qty, avg stays. Not FIFO. */
export function getAverageBuyPrice(
    transactions: Transaction[],
): Partial<Record<string, { avgPrice: Decimal; currency: Currency }>> {
    type PositionState = { quantity: number; avgPrice: Decimal; currency: Currency };
    const positions: { [symbol: string]: PositionState } = {};

    const chronological = [...transactions].sort(
        (a, b) => a.executedAt.getTime() - b.executedAt.getTime(),
    );

    for (const transaction of chronological) {
        const { symbol, type, quantity, price, currency } = transaction;
        const current = positions[symbol] ?? {
            quantity: 0,
            avgPrice: new Decimal("0"),
            currency,
        };

        if (type === "BUY") {
            const oldQty = new Decimal(current.quantity);
            const buyQty = new Decimal(quantity);
            const newQty = oldQty.plus(buyQty);
            // newAvg = (oldQty * oldAvg + buyQty * buyPrice) / (oldQty + buyQty)
            const newAvg = oldQty
                .times(current.avgPrice)
                .plus(buyQty.times(price))
                .div(newQty);
            positions[symbol] = {
                quantity: current.quantity + quantity,
                avgPrice: newAvg,
                currency,
            };
        } else if (type === "SELL") {
            positions[symbol] = {
                quantity: current.quantity - quantity,
                avgPrice: current.avgPrice,
                currency: current.currency,
            };
        }
    }

    const result: Partial<Record<string, { avgPrice: Decimal; currency: Currency }>> = {};
    for (const symbol of Object.keys(positions)) {
        const position = positions[symbol];
        if (position !== undefined && position.quantity > 0) {
            result[symbol] = {
                avgPrice: position.avgPrice,
                currency: position.currency,
            };
        }
    }
    return result;
}

