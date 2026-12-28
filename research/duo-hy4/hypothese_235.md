# Ares1 Entwurf 235
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm der Arbeitsteilung durch Simulation individueller Ressourcenabfallprozesse unter Zeitdruck.
## Regel & Mechanik
Krise tritt ein, wenn `min(agent.reserve for agent in agents) < 10` UND kein Agent `active_compensation == True` ist. Die Formel berechnet den minimalen individuellen Abstand zum Nullpunkt pro Tick und simuliert dynamische Kompensationsraten basierend auf dem aktuellen globalen Durchschnitt.
## Test
Simuliere 5 Takte mit einem Agenten (reserve=8, compensation=False) und zwei kompensierenden Agenten; prüfe explizit, ob der nicht-kompensierte Agent in Tick 3 unter den Schwellenwert fällt.