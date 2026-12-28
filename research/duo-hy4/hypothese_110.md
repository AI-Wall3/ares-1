# Ares1 Entwurf 110
## Ziel & Bereich
Validierung der Ressourcennutzung in der Mars-Kolonie-Sandbox unter Berücksichtigung numerischer Stabilität bei Float-Arithmetik.
## Regel & Mechanik
CRITICAL_LIMIT wird definiert als `abs(sf - (-2.5)) < 1e-9`, während ALARM_ROT strikt `sf < -2.5` bleibt, um Fehlklassifikationen durch Rundungsfehler zu vermeiden.
## Test
Testfall: sf = -2.5 + 1e-16 erwartet CRITICAL=True und ALARM=False; Implementierung in start_ares1.ps1 muss diese Logik exakt abbilden.