import { transactions } from "../tydzien-1/dane";
import { groupBy } from "./groupBy";

function last<T>(items: T[]): T | undefined {
    return items[items.length - 1]
}

console.log(last(transactions))

console.log(groupBy(transactions, (t) => t.symbol))

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][]{
    return items.map((t) => t[key])
}

console.log(pluck(transactions, "symbol"))

function uniqueById<T extends { id: number }>(items: T[]): T[]{
    const uniqueArray: T[] = [];
    for(const item of items){
        if(!uniqueArray.find((t) => t.id === item.id)){
            uniqueArray.push(item)
        }
    }
    return uniqueArray
}

if(transactions[0]){
    console.log(uniqueById([transactions[0], transactions[0]]))
}
