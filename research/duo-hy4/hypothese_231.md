# Ares1 Entwurf 231
## Ziel & Bereich
Validierung der Arbeitsteilungs-Norm in der Mars-Kolonie-Sandbox durch Simulation dynamischer Ressourcenflüsse und kollektiver Kompensationsmechanismen über Zeitintervalle.
## Regel & Mechanik
Die `MarsAgent`-Klasse muss explizite Parameter (`reserve`, `rate`) akzeptieren. Die Kennzahl `effective_tolerance` berechnet sich dynamisch als Summe von `(reserve * rate * (1 - time_factor))` für alle globalen Agentenobjekte, wobei `time_factor` auf Basis des aktuellen Zeitstamms limitiert wird. Ein CRITICAL-Zustand wird nur ausgelöst, wenn die aggregierte Toleranz unter einen Schwellenwert fällt UND keine aktive kollektive Kompensation vorliegt.
## Test
Ausführen von `simulate_resource_drift(5)` mit initialisierten `MarsAgent`-Objekten und Prüfung der Ausgabe auf korrekte Berechnung der dynamischen Toleranz sowie den Trigger des CRITICAL-Zustands bei fehlender Kompensation.
