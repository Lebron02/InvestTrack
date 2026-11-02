# Git: podstawy

## git diff vs git diff --staged

1. Co to jest i po co (1-2 zdania).
Git diff pozwala na śledzenie zmian plików, które są obecnie w working directory, a porównywane są z werjsami ze staging area.
Git diff --staged pozwala na śledzenie zmian plików, które są obcenie w staging area, porównywane są z ostatnim commitem.

2. Mój własny przykład kodu.
```
    # modyfikacja pliku
    git diff # pokaże zmianę względem staging area
    git add plik
    git diff # pokaże to co zmodyfikowałem teraz w pliku, względem wersji która była oryginalnie (-) pokazuje zmiany, które zostały dodane(ta wersja jest w staging area), lecz zostały nadpisane przez linijkę, która jest obecnie w naszej wersji w working directory
    git diff --staged # pokaże zmiany modyfikacji 
```
3. Porównanie z JS/React.
Formularz: dane, które zostały wysłane na serwer są wersją staged, możliwe jest jednak nadpisanie ich, modyfikując wartość w inpucie i wysyłając ją jeszcze raz

4. Pułapki, na które trafiłem.
Należy pamiętać, o różnych etapach: working directory a staging area mogą przechowywać zupełnie różne wersje plików.

5. Czym rozwiązanie AI różniło się od mojego (jeśli dotyczy).