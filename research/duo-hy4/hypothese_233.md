# Ares1 Entwurf 233
## Ziel & Bereich
Validierung der Arbeitsteilungs-Norm in der Mars-Kolonie-Sandbox durch Simulation von Ressourcenabfall über Zeitintervalle.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' berechnet den absoluten Abstand des minimalen Reserves zum Nullpunkt und prüft explizit auf Crash bei fehlender Kompensation innerhalb einer definierten Zeitspanne.
## Test
Simuliere T=0 bis T=100 in Schritten von 1; wenn Reserve < 10 ohne aktive Kompensation, muss True zurückgegeben werden.