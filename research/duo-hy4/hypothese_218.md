# Ares1 Entwurf 218
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm der Arbeitsteilung unter Knappheitsszenarien durch Simulation kollektiver Entscheidungsprozesse.
## Regel & Mechanik
Die globale Variable `global_effective_tolerance` wird initiativ gesetzt; `run_validation()` prüft explizit die Existenz und Gültigkeit einer aktiven Kompensationsstrategie vor Statusänderung.
## Test
Ausführen von `duo_server.py` mit aktivierter Simulation, Verifizierung des CRITICAL-Status nur bei fehlender Kompensation durch logische Prüfung.