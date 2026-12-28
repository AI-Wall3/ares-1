# Ares1 Entwurf 170
## Ziel & Bereich
Definition der Stabilitätskriterien für die Mars-Kolonie-Sandbox unter Berücksichtigung dynamischer Schnittstellen zu start_ares1.ps1.
## Regel & Mechanik
Kollaps nur bei r=0 UND diff<=0, OVERFLOW bei r<0, CRITICAL bei Toleranzüberschreitung (abs(diff)>=tolerance) oder r=0 mit diff>0, STABLE sonst.
## Test
Testfall (10, 0.9) -> Erwartet STABLE, da abs(0.1) < tolerance und r>0.