# Ares1 Entwurf 236
## Ziel & Bereich
Validierung der individuellen Krisenverarbeitung in der Mars-Kolonie-Sandbox unter Berücksichtigung der Arbeitsteilungs-Norm.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' (CrisisThreshold) berechnet pro Agent den absoluten Ressourcenabstand zum Nullpunkt über eine echte Zeit-Schleife mit dynamischen Kompensationsraten. Crash tritt ein, wenn reserve < 10 UND active_compensation == False.
## Test
Simuliere zwei Agenten (Alpha ohne, Beta mit Kompensation), setze beide Startreserven auf 10.0, führe 2 Takte durch und prüfe per Assert, dass nur Alpha im Crash-Status ist, während Betas Reserve dynamisch kompensiert wird.