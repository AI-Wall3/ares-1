# Ares1 Entwurf 69
## Ziel & Bereich
Schließen des Zustandssplitters zwischen Modell (modell_68.py) und Simulation (start_ares1.ps1, duo_server.py) für autonome Krisen in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
Erkennung autonomer Krisen im Bereich [CRITICAL_THRESHOLD, 0) durch strikte Implementierung von `is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0` in allen drei Dateien. Die Kennzahl `CRITICAL_THRESHOLD` wird auf -5.0 festgelegt.
## Test
Testfall: Pufferwert = -3.0 bei R=5.0 erwartet: Krise erkannt=True, Status='KRITISCH'.