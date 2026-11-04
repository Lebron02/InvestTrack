import { transactions } from "./dane";
import type { Transaction } from "./typy";
import type { TransactionType } from "./typy";

function filterBySymbol(transactions: Transaction[], symbol: string){
    let filteredArray = transactions.filter((transaction) => transaction.symbol === symbol)
    return filteredArray
}

function getByType(transactions: Transaction[], type: TransactionType){
    let filteredArray = transactions.filter((transaction) => transaction.type === type)
    return filteredArray
}

function heldQuantity(transactions: Transaction[], symbol: string): number{
    const  filteredArray = transactions.filter((transaction) => transaction.symbol === symbol)
    let stockQuantity: number = 0;
    for(let transaction of filteredArray){
        if(transaction.type === "BUY"){
            stockQuantity += transaction.quantity;
        }
        else if(transaction.type === "SELL"){
            stockQuantity -= transaction.quantity;
        }
    }
    return stockQuantity;
}


console.log(filterBySymbol(transactions, "AAPL.US"));
console.log(getByType(transactions, "BUY"));
console.log(heldQuantity(transactions, "AAPL.US"));