# Ares1 Entwurf 4
## Ziel & Bereich
Stabilisierung der geschlossenen Mars-Kolonie durch korrekte Handhabung des Ressourcenzerstörungs-Grenzfalls (R=0) in der CSI-Formel.
## Regel & Mechanik
Die Formel CSI(t) = max(0.0, (R/D)*100 * exp(-0.1*t)) muss für R <= 0 explizit 0.0 zurückgeben, um Division durch Null und Infinitum-Werte zu vermeiden. Die Validierungsschranke ändert sich von `0 < R` zu `R >= 0`, wobei R=0 einen definierten Zustand 'Kollaps' darstellt.
## Test
Ausführen von gegenrechnung_4.py mit R=0, D=20, t=10. Erwartetes Ergebnis: CSI=0.0 und keine Exceptions oder Infinitum-Werte.