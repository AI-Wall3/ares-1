# Ares1 Entwurf 216
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm: Aktive Kompensation von Ressourcenabfall durch kollektive Entscheidungen verhindert Krisenstatus.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' wird global initialisiert. CRITICAL wird nur ausgelöst, wenn ein plötzlicher Abfall (Simulated_Crash) die Toleranzgrenze überschreitet UND keine aktive Kompensation vorliegt.
## Test
Initialisiere global_effective_tolerance = 0.30 und active_compensation = False. Setze res_diff auf 0.45 bei Simulated_Crash=True. Erwartete Ausgabe: CRITICAL.