import { transactions } from "../tydzien-1/dane";
import Decimal from "decimal.js";
import type { Transaction } from "../tydzien-1/typy";

type Lot = {quantity: number, unitPrice: Decimal, executedAt: Date}

export function applySellFifo(symbol: string, soldQuantity: number): {cost: Decimal, remaining: Lot[]}{
    let leftToSell = soldQuantity;
    let cost = new Decimal("0");
    const lotArray: Lot[] = new Array();
    const filteredTransactions: Transaction[] = transactions.filter((t) => t.symbol === symbol && t.type === "BUY")
    const sortedTransactions: Transaction[] = filteredTransactions.sort((a, b) => {
        return a.executedAt.getTime() - b.executedAt.getTime()
    })
    for(const transaction of sortedTransactions){
        const lot: Lot = {quantity: transaction.quantity, unitPrice: transaction.price, executedAt: transaction.executedAt}
        lotArray.push(lot)
    }
    while(leftToSell > 0 && lotArray.length > 0){
        const oldestLot = lotArray[0];
        let take = 0;
        if(oldestLot){
            take = Math.min(oldestLot.quantity, leftToSell)
            cost = cost.plus(oldestLot.unitPrice.times(take))
            if(oldestLot.quantity <= leftToSell){
                leftToSell -= oldestLot.quantity;
                lotArray.shift();
            } else {
                oldestLot.quantity -= leftToSell
                leftToSell = 0
            }  
        }
    }

    return ({cost, remaining: lotArray}) 
}

function main(){
    const cost = applySellFifo("AAPL.US", 12)
    console.log(cost)
}

main();

