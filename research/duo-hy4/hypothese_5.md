# Ares1 Entwurf 5
## Ziel & Bereich
Verfeinerung der thermodynamischen Modellierung für die Mars-Kolonie-Sandbox unter Berücksichtigung des Ressourcenzerstörungs-Grenzfalls. Ziel ist es, den Übergang von einem stabilen Zustand zu einem Kollaps physikalisch korrekt abzubilden, anstatt ihn numerisch zu maskieren.

## Regel & Mechanik
Die Formel für die Effizienz (CSI) bleibt bestehen: `CSI(t) = 0.0 if R <= 0 else (R/D)*100*exp(-0.1*t)`. Der entscheidende Unterschied liegt in der Validierung: Bei `R <= 0` muss automatisch `kollaps_aktiv = True` gesetzt werden, ohne dass eine künstliche Unterdrückung (`max()`) vorliegt. Eine neue Kennzahl wird eingeführt: **Ressourcen-Stabilitätsindex (RSI)**, definiert als `RSI = CSI * (1 - kollaps_aktiv)`. Bei Kollaps ist RSI=0, bei Normalbetrieb entspricht RSI der CSI.

## Test
Erstelle einen Testfall in gegenrechnung_5.py mit `Ares1Model(R=0, D=100, t=10)`. Der Test muss prüfen: 1. `kollaps_aktiv == True`, 2. `CSI == 0.0`, 3. `RSI == 0.0`. Ein Assertion Failure bei fehlendem Kollaps-Trigger gilt als Abbruch.