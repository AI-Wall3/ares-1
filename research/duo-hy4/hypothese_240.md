# Ares1 Entwurf 240
## Ziel & Bereich
Validierung der Krisen-Schwellenkennzahl in der Mars-Kolonie-Sandbox unter Berücksichtigung dynamischer Arbeitsteilung und Ressourcenkompensation.
## Regel & Mechanik
Die Kennzahl berechnet den Crash als Zustand, bei dem mindestens ein Agent negative Ressourcen hat UND keine aktive Kompensationslogik zwischen den Agenten stattfindet. Die Simulation läuft über eine echte Zeit-Schleife, in der jeder Tick die individuelle Ressourcenänderung und die aktiven Transfer-Logiken der Agenten berücksichtigt.
## Test
Test 1: Crash ohne Kompensation muss erkannt werden (alle Agenten passiv, kein Austausch).