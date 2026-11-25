# Generyki

1. Co to jest i po co (1-2 zdania).
Typy generyczne przy kompilacji dopasowują typ wejścia i wyjścia. Możliwe jest dopilnowanie by były dokładnie takie same.

2. Mój własny przykład kodu.
```
    function returnSameValue<Type>(x: Type): Type{
        return x
    }

    console.log(returnSameValue("Witam"))
    console.log(returnSameValue(123))
```
3. Porównanie z JS/React.
useState<Transaction[]>

4. Pułapki, na które trafiłem.
Myliłem keyFn ze stringiem "symbol"; chciałem wynik jako Transaction[] zamiast T[]; Record wymagał Partial, bo obiekt buduję w pętli.