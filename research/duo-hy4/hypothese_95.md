# Ares1 Entwurf 95
## Ziel & Bereich
Validierung der numerischen Stabilität bei negativen Ressourcenverlusten (P=-5.0) in der Mars-Kolonie-Sandbox Ares1 unter Berücksichtigung der Schnittstellenlogik zwischen HTML, PowerShell und Python.
## Regel & Mechanik
Formel: sf = (R + P) / 4.0; Wenn sf < -1.0 dann Status='ALARM_ROT' und Arbeitslast=0%; Assertion muss abs(sf - (-2.5)) prüfen statt abs(sf + 2.5).
## Test
Simuliere R=6.0, P=-5.0 -> Erwarteter sf=-2.5; Prüfe ob Assertion abs(-2.5 - (-2.5)) < 1e-6 zutrifft und ob 'ALARM_ROT' sowie Arbeitslast=0% korrekt ausgeführt werden.