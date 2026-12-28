# Ares1 Entwurf 165
## Ziel & Bereich
Validierung der Ressourcenstabilitätslogik für Ares1-Mars-Kolonie-Sandbox unter Berücksichtigung dynamischer Schnittstellen zu start_ares1.ps1.
## Regel & Mechanik
Kollaps nur bei r=0 UND diff<=0, OVERFLOW bei r<0 (unabhängig von diff), CRITICAL bei Toleranzüberschreitung (abs(diff)>=tolerance) bei r>=0 oder r=0 mit diff>0, STABLE sonst.
## Test
Testfall (10, 0.9) muss als STABLE klassifiziert werden, da abs(0.1) die Toleranzgrenze nicht überschreitet.