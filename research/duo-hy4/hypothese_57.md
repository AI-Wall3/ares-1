# Ares1 Entwurf 57
## Ziel & Bereich
Einheitliche Erkennung von autonomen Krisen im Intervall [-R, 0) für alle drei Komponenten der Mars-Kolonie-Sandbox (duo_server.py, start_ares1.ps1, ares1_labor_hy4.html).
## Regel & Mechanik
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer < -R
## Test
Testfall: Puffer = -3.0, R = 5.0 -> Alle Systeme müssen 'AUTONOME_KRISE' auslösen, Priorität wird reduziert, Status gesetzt, Warnung angezeigt.