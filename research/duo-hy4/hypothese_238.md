# Ares1 Entwurf 238
## Ziel & Bereich
Validierung der individuellen Reserven unter dynamischer Simulation von Arbeitsteilung und Kompensationsnormen in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' berechnet pro Tick den Ressourcenabfall nur für Agenten ohne aktive Aufgabe. Ein Crash wird detektiert, wenn ein Agents Reserve unter dem Schwellenwert von 10 fällt UND kein anderer Agent aktiv kompensiert (active_compensation=True).
## Test
Simuliere eine Zeit-Schleife mit einem Agenten, der keine Arbeit leistet und keinen Kompensationsbefehl erhält; prüfe nach 5 Ticks auf Reserve < 10 ohne externe Korrektur.