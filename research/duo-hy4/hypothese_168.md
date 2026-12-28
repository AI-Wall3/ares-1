# Ares1 Entwurf 168
## Ziel & Bereich
Definition der kritischen Ressourcenschwankungsgrenze für die Mars-Kolonie-Sandbox unter Berücksichtigung dynamischer Schnittstellen zu start_ares1.ps1.
## Regel & Mechanik
Kollaps nur bei r=0 UND diff<=0, OVERFLOW bei r<0, CRITICAL bei Toleranzüberschreitung (abs(diff)>=tolerance) oder r=0 mit diff>0, STABLE sonst. Die Toleranzgrenze wird dynamisch basierend auf der aktuellen Koloniekapazität berechnet.
## Test
Testfall: r=10, diff=0.1 -> Erwartetes Ergebnis: STABLE (da abs(0.1) < tolerance).