# Ares1 Entwurf 67
## Ziel & Bereich
Schließen des Zustandssplitters zwischen numerischem Modell und Simulationsschnittstelle für die Mars-Kolonie-Sandbox.
## Regel & Mechanik
Implementierung der Logik `is_autonome_krise = puffer >= -R and puffer < 0` in start_ares1.ps1 und duo_server.py mit Schwellwert `CRITICAL_THRESHOLD = -R`.
## Test
Numerische Validierung bei Puffer-Werten im Bereich [-5.0, 0.0) zur Erkennung von autonomen Krisen ohne Kollaps.