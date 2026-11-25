import { transactions } from "./dane";
import type { Transaction, TransactionType } from "./typy";
import { groupBy } from "../tydzien-02/groupBy";

function filterBySymbol(transactions: Transaction[], symbol: string): Transaction[] {
    const filteredArray = transactions.filter((transaction) => transaction.symbol === symbol)
    return filteredArray
}

function getByType(transactions: Transaction[], type: TransactionType): Transaction[] {
    const filteredArray = transactions.filter((transaction) => transaction.type === type)
    return filteredArray
}

function heldQuantity(transactions: Transaction[], symbol: string): number{
    const  filteredArray = transactions.filter((transaction) => transaction.symbol === symbol)
    let stockQuantity: number = 0;
    for(const transaction of filteredArray){
        if(transaction.type === "BUY"){
            stockQuantity += transaction.quantity;
        }
        else if(transaction.type === "SELL"){
            stockQuantity -= transaction.quantity;
        }
    }
    return stockQuantity;
}

function groupBySymbol(transactions: Transaction[]) {
    return groupBy(transactions, (t) => t.symbol);
}

function groupByCurency(transactions: Transaction[]) {
    return groupBy(transactions, (t) => t.currency);
}

console.log(filterBySymbol(transactions, "AAPL.US"));
console.log(getByType(transactions, "BUY"));
console.log(heldQuantity(transactions, "AAPL.US"));
console.log(groupBySymbol(transactions));
console.log(groupByCurency(transactions));