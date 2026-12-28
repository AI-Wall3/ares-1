# Ares1 Entwurf 61
## Ziel & Bereich
Validierung der Schnittstellenrealität zwischen modell_60.py, start_ares1.ps1 und duo_server.py für die Erkennung autonomer Krisen in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
Die Bedingung für eine autonome Krise wird strikt als `puffer < -R` definiert, während Kollaps bei `puffer <= -R` eintritt. Dies eliminiert den vorherigen Splitter und deckt kritische Zustände wie Puffer=-3.0 korrekt ab.
## Test
Testfall: Puffer = -3.0, R = 5.0. Erwartung: `is_autonome_krise = True`, `is_kollaps = False`. Der Test muss in gegenrechnung_61.py validiert werden.