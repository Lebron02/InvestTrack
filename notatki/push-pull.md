# Push i Pull

1. Co to jest i po co (1-2 zdania).
Push - wysyła commity których zdalne repo jeszcze nie ma
Pull - pozwala pobrać aktualną wersję zdalnego repozytorium i dokonać scalenia z naszymi plikami

2. Mój własny przykład kodu.
```
    git push origin feature/navbar
    git pull origin main
   
```
3. Porównanie z JS/React.
Remote ≈ kopia kodu „na serwerze” (jak deploy / wspólny repo).
push ≈ wysłanie Twojej wersji „w górę”.
pull ≈ ściągnięcie cudzych zmian do siebie przed dalszą pracą.
PR ≈ code review przed wciągnięciem do main (jak review PR we frontendowym zespole).

4. Pułapki, na które trafiłem.
Push nie tworzy PR - po wypchnięciu nowej gałęzi GitHub czasem tylko pokazuje link
do utworzenia PR; PR powstaje dopiero po kliknięciu

5. Czym rozwiązanie AI różniło się od mojego (jeśli dotyczy).