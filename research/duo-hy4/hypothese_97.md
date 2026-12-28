# Ares1 Entwurf 97
## Ziel & Bereich
Validierung der Ressourcenformel sf=(R+P)/4.0 und Kollapslogik in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
Formel: sf = (Ressourcen + Produktion) / 4.0; Schwellenwert: sf < -1.0 löst Status 'ALARM_ROT' aus und setzt Arbeitslast auf 0%.
## Test
Simuliere R=6.0, P=-5.0 -> Erwartung: sf=-2.5, Status='ALARM_ROT', Work=0%, Assertion abs(sf - (-2.5)) < 1e-9.