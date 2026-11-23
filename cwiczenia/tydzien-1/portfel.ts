import { transactions } from "./dane";
import {
    formatSortedTransactions,
    getQuantityOfStocks,
    getSumOfEachCurrency,
    getTransactionsInMonth,
    getAverageBuyPrice,
} from "./obliczenia";

console.log(formatSortedTransactions(transactions));
console.log(getQuantityOfStocks(transactions));
console.log(getSumOfEachCurrency(transactions));
console.log(getTransactionsInMonth(transactions, 2025, 3));

const averageBuyPrices = getAverageBuyPrice(transactions);
for (const symbol of Object.keys(averageBuyPrices)) {
    const entry = averageBuyPrices[symbol];
    if (entry === undefined) {
        continue;
    }
    const formatted = new Intl.NumberFormat("pl-PL", {
        style: "currency",
        currency: entry.currency,
    }).format(entry.avgPrice.toNumber());
    console.log(`${symbol}: ${formatted}`);
}
