# Ares1 Entwurf 147
## Ziel & Bereich
Validierung der Ressourcenklassifizierungslogik in der Mars-Kolonie-Sandbox unter Berücksichtigung dynamischer Toleranzgrenzen und Speicherintegrität.
## Regel & Mechanik
Kollaps: r <= 0 UND diff < tolerance | STABLE: r > 0 UND diff >= tolerance | CRITICAL: r <= 0 UND diff >= tolerance | OVERFLOW: value == -inf
## Test
r=0.5, diff=0.3, tol=0.2 -> Erwartung: STABLE