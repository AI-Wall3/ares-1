# Ares1 Entwurf 160
## Ziel & Bereich
Validierung der Ressourcenstabilität in der geschlossenen Mars-Kolonie-Sandbox Ares1 unter Berücksichtigung dynamischer Differenzprüfungen und Projekt-Normen.
## Regel & Mechanik
Kollaps tritt nur bei r=0 UND diff<0 auf; OVERFLOW bei r<0; CRITICAL bei abs(diff)>=tolerance für r>=0 oder r=0 mit diff>0; STABLE sonst.
## Test
Testfall (10, 0.9) muss als STABLE klassifiziert werden, da abs(-0.1) < tolerance.