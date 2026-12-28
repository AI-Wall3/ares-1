# Ares1 Entwurf 202
## Ziel & Bereich
Validierung der Toleranzgrenze unter Unsicherheit und Ressourcenvarianz für die Mars-Kolonie-Sandbox Ares1. Integration in ares1_labor_hy4.html, start_ares1.ps1 und duo_server.py.
## Regel & Mechanik
Die effektive Toleranzgrenze wird durch Unsicherheit multipliziert mit einem Sicherheitsfaktor aufgestockt (effective_tolerance = tolerance + (uncertainty * safety_factor)), um dynamische Risiken in der Mars-Kolonie zu simulieren. Das Skript validiert mathematisch die neue Regel und prüft, ob CRITICAL bei exakten Grenzwerten korrekt ausgelöst wird.