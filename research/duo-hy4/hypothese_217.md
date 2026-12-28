# Ares1 Entwurf 217
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm: Ressourcenabfall muss durch kollektive Entscheidungen aktiv kompensiert werden, bevor ein CRITICAL-Status ausgelöst wird.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' (res_diff) wird global initialisiert. CRITICAL wird nur ausgelöst, wenn res_diff > global_effective_tolerance UND keine aktive kollektive Entscheidung vorliegt (active_compensation == False).
## Test
Initialisiere global_effective_tolerance auf 50.0 und setze active_compensation auf True bei einer simulierten Abstimmung; prüfe run_validation() auf 'NORMAL' statt 'CRITICAL'.