import { transactions } from "../tydzien-1/dane";
import { isTransaction } from "./guards";
import { parseTransaction, printTransactionPrice, sumBuyValues } from "./utils";

console.log(isTransaction(transactions[0]))
console.log(isTransaction({id: "x"}))

console.log(printTransactionPrice(1001));
console.log(printTransactionPrice(9999));

const usdBuys = transactions.filter((t) => t.currency === "USD")
console.log(sumBuyValues(usdBuys))

console.log(parseTransaction(transactions[0]))
