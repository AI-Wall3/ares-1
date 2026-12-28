# Ares1 Entwurf 76
## Ziel & Bereich
Validierung der automatischen Aufgabenpriorisierung im Warnbereich [-R, CRITICAL_THRESHOLD) ohne Krisenaktivierung.
## Regel & Mechanik
Im Bereich [-5.0, -3.0) wird jede neue Aufgabe automatisch als 'Kritisch' markiert und sofort in den Warteschlangen-Algorithmus von duo_server.py eingepflegt, während die autonome Krise nur bei puffer < -R detektiert wird.
## Test
Testfall: Start-Puffer = -4.0, Aktion = +1.0 (Aufgabe abgeschlossen). Erwartung: Keine autonome Krise, Priorität umgeschaltet auf 'Kritisch'.