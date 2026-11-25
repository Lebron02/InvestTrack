# Narrowing

1. Co to jest i po co (1-2 zdania).
Narrowing = zawężanie unii służy zawężaniu typów - jeśli istnieje możliwość, że wartość będzie STRING i NUMBER, a będziemy robić operacje na numberze to najpierw sprawdzamy typ wartości i dopiero w bezpieczny sposób dokonujemy operacji

2. Mój własny przykład kodu.
```
    function findInArray(transactions: Transaction[] | undefined, id: number): Transaction | undefined{
        if(typeof transactions === "undefined"){
            return undefined
        } else {
            return transactions.find((t) => t.id === id)
        }
    }
```
3. Porównanie z JS/React.
W JS if (t) też chroni w runtime, a w TS dodatkowo zmienia typ w edytorze / jak user && <Profile user={user} />.

4. Pułapki, na które trafiłem.
Trzeba uważać na różnicę pomiędzy [typeof x === undefined] oraz [x === "undefined"]

Prawidłowe: x === undefined albo typeof x === "undefined".