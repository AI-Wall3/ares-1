# Ares1 Entwurf 221
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm für Arbeitsteilung und Krisenmanagement in der Sandbox Ares1 unter Berücksichtigung dynamischer Kompensationsmechanismen.
## Regel & Mechanik
CRITICAL-Status wird nur ausgelöst, wenn ein simulierter Ressourcenabfall (Crash) vorliegt UND keine aktive kollektive Kompensation stattfindet, wobei die Toleranzschwelle durch die Kompensationsrate dynamisch reduziert wird.
## Test
Testfall: Crash mit aktiver Kompensation führt zu NORMAL-Status; Testfall: Crash ohne Kompensation führt zu CRITICAL-Status.