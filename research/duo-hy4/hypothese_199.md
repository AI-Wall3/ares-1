# Ares1 Entwurf 199
## Ziel & Bereich
Validierung der Arbeitsteilungsstabilität in der Mars-Kolonie unter Berücksichtigung von Unsicherheitsmargen bei Ressourcenverteilung und Abstimmungen.
## Regel & Mechanik
Die Stabilitätsprüfung berechnet die effektive Toleranzgrenze als Summe aus definierter Toleranz (TOLERANCE) und Unsicherheitsmarge (UNCERTAINTY). Ein Zustand ist nur dann CRITICAL, wenn die absolute Differenz zwischen zwei Werten strikt größer als diese effektive Grenze ist.
## Test
Testfall: Werte 10.0 und 9.598 mit TOLERANCE=0.4 und UNCERTAINTY=0.01. Erwartetes Ergebnis: STABLE, da die Differenz (0.402) kleiner oder gleich der effektiven Grenze (0.41) ist.
