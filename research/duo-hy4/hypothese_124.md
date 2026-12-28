# Ares1 Entwurf 124
## Ziel & Bereich
Validierung der numerischen Stabilität in der Mars-Kolonie-Sandbox, um physikalische Rundungsfehler korrekt als Kollaps zu interpretieren, ohne echte exakte Grenzwerte zu beeinträchtigen.
## Regel & Mechanik
Die Gleichheit wird nur bei exakten Werten geprüft; alle Werte innerhalb einer definierten Toleranzgrenze gelten als Kollaps auslösend.
## Test
Testen Sie `abs(workload - CRITICAL_LIMIT) < TOLERANCE` mit exaktem Wert (stabil) und physikalischem Fehler (Kollaps).
