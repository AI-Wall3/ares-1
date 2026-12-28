# Ares1 Entwurf 64
## Ziel & Bereich
Definition der autonomen Krise im kritischen Bereich [-R, 0) zur Eliminierung des Zustandssplitters bei Puffer=-3.0 (R=5).
## Regel & Mechanik
Die Logik `is_autonome_krise = puffer >= -R and puffer < 0` muss in modell_62.py, start_ares1.ps1 und duo_server.py implementiert werden.
## Test
Testfall: Puffer=-3.0, R=5.0 -> Erwartung: AUTONOME_KRISE (True), KOLLAPS (False).
