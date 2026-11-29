import Decimal from "decimal.js";
import type { Transaction } from "../tydzien-1/typy";
import { transactions } from "../tydzien-1/dane";
import { isTransaction } from "./guards";

type TransactionPreview = Pick<Transaction, "id" | "symbol" | "type" | "quantity">

function toPreview(t: Transaction): TransactionPreview{
    const { id, symbol, type, quantity} = t;
    return { id, symbol, type, quantity}
}

if(transactions[0]){
    console.log(toPreview(transactions[0]))
}

type TransactionDraft = Omit<Transaction, "id" | "executedAt"> & { executedAt?: Date }

function withId(draft: TransactionDraft, id: number): Transaction{
    return { ...draft, id, executedAt: draft.executedAt ?? new Date() }
}

if(transactions[0]){
    const { id, ...rest } = transactions[0]
    console.log(rest)
    console.log(withId(rest, 9999));
}

class CashBalance{
    private balance: Decimal = new Decimal("1000");
    deposit(amount: Decimal){
        this.balance = this.balance.plus(amount);
    }
    withdraw(amount: Decimal){
        if(this.balance.minus(amount).lessThan("0")){
            return false
        }
        this.balance = this.balance.minus(amount);
        return true
    }
    getBalance(): Decimal{
        return this.balance
    }

}

const szymekPortfel = new CashBalance();
console.log(szymekPortfel.getBalance())
console.log(szymekPortfel.withdraw(new Decimal("100")));
console.log(szymekPortfel.getBalance());

if(transactions[0]){
    console.log(isTransaction(transactions[0]))
}