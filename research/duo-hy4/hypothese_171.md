# Ares1 Entwurf 171
## Ziel & Bereich
Validierung der Ressourcenstabilitätslogik für die Mars-Kolonie-Sandbox unter Berücksichtigung dynamischer Schnittstellen zu start_ares1.ps1.
## Regel & Mechanik
Der Systemzustand wird ausschließlich durch die Kombination aus Ressourcenlevel (r) und Differenz (diff) bestimmt: OVERFLOW bei r<0, CRITICAL nur bei r=0 mit diff>0, COLLAPSE nur bei r=0 mit diff<=0, STABLE in allen anderen Fällen.
## Test
Testfall (10, 0.9): Ressourcen=10, Differenz=0.1 -> Status: STABLE