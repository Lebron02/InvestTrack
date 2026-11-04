function calculateTransactionValue(quantity: number, price: number) : number{
    return quantity * price
}

function formatPLN(amount: number) : string {
    return new Intl.NumberFormat("pl-PL", {style:"currency", currency:"PLN"}).format(amount, )   
}

function sumAll01(values: number[]): number{
    let sum1: number = 0;
    for(let value of values){
        sum1 += value;
    }
    return sum1
}

function sumAll02(values: number[]){
    let sum2 = values.reduce((acc, current) => acc + current, 0);
    return sum2
}

function isProfitable(buyPrice: number, sellPrice: number, commission: number) : boolean{
    return sellPrice-buyPrice-commission > 0 
}

console.log(calculateTransactionValue(10, 234.4));
console.log(formatPLN(calculateTransactionValue(10, 234.4)));
console.log(sumAll01([1,2,3,4,5]));
console.log(sumAll02([1,2,3,4,5]));
console.log(isProfitable(1000, 1500, 10));



