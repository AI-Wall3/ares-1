# Ares1 Entwurf 237
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm 'Arbeitsteilung' durch Simulation von Ressourcenabfall und Kompensationsbedarf unter Zeitdruck.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' (CS) berechnet sich pro Agent als `min(0, reserve - 10)` nur wenn kein aktiver Kompensationsbeitrag (`active_compensation`) vorliegt. Ein Crash tritt ein, wenn mindestens ein Agent CS > 0 aufweist.
## Test
Simuliere 50 Takte mit drei Agents (Startreserve 50), wobei Agent 1 und 2 arbeiten ohne Kompensation (Reserve -2/Takt) und Agent 3 kompensiert (+1/Takt). Prüfe nach 25 Takten, ob Agent 1/2 unter Schwellenwert fallen.