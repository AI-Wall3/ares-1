# Ares1 Entwurf 239
## Ziel & Bereich
Validierung der Arbeitsteilung-Norm in Ares1 durch dynamische Simulation individueller Ressourcenabnahme und aktiver Kompensation pro Agent über eine Zeit-Schleife.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' berechnet `crash_detected` als `True`, wenn mindestens ein Agent nach einer definierten Simulationsdauer (z.B. 15 Ticks) unterhalb des Schwellenwerts liegt UND kein aktiver Kompensationsmechanismus existiert, wobei der Ressourcenabfall pro Tick nur bei fehlender Kompensation realisiert wird.
## Test
Simuliere zwei Agenten mit Startressource 20; prüfe nach 15 Ticks ohne aktive Kompensation auf Crash (Ressource < 0) und stelle sicher, dass `any(a.active_compensation)` im negativen Fall den Crash korrekt abbildet.