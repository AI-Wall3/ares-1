# Ares1 Entwurf 241
## Ziel & Bereich
Validierung der 'Krisen-Schwellenkennzahl' in der Mars-Kolonie-Sandbox Ares1 unter Berücksichtigung dynamischer Arbeitsteilung und Ressourcenkompensation.
## Regel & Mechanik
Die Kennzahl berechnet den individuellen Ressourcenabfall pro Tick basierend auf aktiver Kompensationslogik. Crash wird nur erkannt, wenn alle Agenten gleichzeitig untergehen UND KEINER eine aktive Transfer-Operation ausgeführt hat. Die Simulation läuft über eine echte Zeit-Schleife, bei der jeder Tick die Ressourcenänderung und eventuelle Übertragungen explizit simuliert.
## Test
Szenario: 3 Agenten, Startressource 100, Verbrauch -5 pro Tick ohne Arbeitsteilung, -2 mit Teilung. Prüfen, ob Crash nach 20 Ticks bei fehlender Kompensation eintritt (Fehler) und nicht eintritt (Korrektur).