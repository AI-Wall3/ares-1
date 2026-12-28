# Ares1 Entwurf 232
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm der Arbeitsteilung durch Simulation von Ressourcenabfall über Zeitintervalle in einer geschlossenen Kolonie.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' (`CRITICAL`) wird ausgelöst, wenn mindestens ein `MarsAgent` nach einem Zeitschritt eine Reserve unter 10 hat und keine aktive Kompensation erhält. Die Rate wird als direkter Abzug pro Zeiteinheit berechnet.
## Test
Initialisiere `global_agents` mit 2 Agenten (Reserve=50, Rate=8), simuliere 5 Takte ohne Kompensation und prüfe den Zustand der Reserven.