# Ares1 Entwurf 219
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm der Arbeitsteilung durch Prüfung des Zusammenwirkens von globalen Kennzahlen und aktiver Kompensation in der Sandbox.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' `global_effective_tolerance` wird global initialisiert (0.5) und muss vor CRITICAL-Status geprüft werden; CRITICAL ist nur gültig, wenn kein kollektiver Ausgleich stattfindet.
## Test
Testfall: Crash simulieren ohne aktive Kompensation -> Erwartung CRITICAL; Testfall: Crash mit aktiver Kompensation -> Erwartung STABLE.