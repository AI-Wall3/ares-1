# Ares1 Entwurf 58
## Ziel & Bereich
Einheitliche Krisenerkennung in der Mars-Kolonie-Sandbox, um Zustandsaufspaltungen zwischen Simulation (HTML), PowerShell-Automaten und Server-Logik zu vermeiden.
## Regel & Mechanik
Definition von 'AUTONOME_KRISE' als Intervall [-R, 0) und 'KOLLAPS' als [-Infinity, -R]. Alle drei Komponenten (ares1_labor_hy4.html, start_ares1.ps1, duo_server.py) müssen diese Schwellenwerte exakt abdecken.
## Test
Testfall: R=5.0, Puffer=-3.0. Erwartung: Alle Systeme erkennen 'AUTONOME_KRISE' (True), keine Komponente meldet 'KOLLAPS'.