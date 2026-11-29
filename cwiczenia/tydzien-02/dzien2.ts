import { transactions } from "../tydzien-1/dane";
import { groupBy } from "./groupBy";
import { last, pluck, uniqueById } from "./utils";

console.log(last(transactions))

console.log(groupBy(transactions, (t) => t.symbol))

console.log(pluck(transactions, "symbol"))

if(transactions[0]){
    console.log(uniqueById([transactions[0], transactions[0]]))
}
