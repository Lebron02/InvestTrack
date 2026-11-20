import Decimal from "decimal.js";
import type { Transaction, Currency } from "./typy";
import { transactions } from "./dane";

function transactionValue(transaction: Transaction): Decimal{
    const { quantity, price, commission } = transaction;
    return commission.plus(price.times(quantity));
}

if(transactions[0]){
    console.log(transactionValue(transactions[0]))
}

function totalBuyCost(transactions: Transaction[], currency: Currency) : Decimal{
    const filteredArray = transactions.filter((t) => t.currency === currency && t.type === "BUY")
    let sumOfTransactions = new Decimal("0");
    for(const transaction of filteredArray){
        sumOfTransactions = sumOfTransactions.plus(transactionValue(transaction))
    }
    return sumOfTransactions
}

console.log(totalBuyCost(transactions, "USD"))

function findTransaction(transactions: Transaction[], id: number): Transaction | undefined {
    return transactions.find((trans) => trans.id === id)
}

const transactionWithOurId = findTransaction(transactions, 67)
if(!transactionWithOurId){
    console.log("Nie znaleziono transakcji o id ...")
} else {
    console.log(transactionWithOurId)
}
