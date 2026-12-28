# Ares1 Entwurf 70
## Ziel & Bereich
Schließen des Zustandssplitters zwischen autonomer Krise und Kollaps in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
Definition der autonomen Krisenbedingung als `puffer >= CRITICAL_THRESHOLD and puffer < 0` mit `CRITICAL_THRESHOLD = -5.0`. Diese Logik muss strikt in start_ares1.ps1 und duo_server.py implementiert werden, um sicherzustellen, dass ein Puffer von -3.0 sowohl im Modell als auch in der Simulation als 'KRITISCH' klassifiziert wird.
## Test
Testfall: Puffer = -3.0 (bei R=5.0). Erwartetes Ergebnis: `check_state(-3.0)` muss True zurückgeben und die Simulation muss den Status 'KRITISCH' annehmen, nicht 'STABIL'.