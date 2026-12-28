# Ares1 Entwurf 109
## Ziel & Bereich
Validierung der Ressourcennutzungsgrenze in der Mars-Kolonie-Sandbox unter Berücksichtigung numerischer Stabilität bei Float-Arithmetik.
## Regel & Mechanik
CRITICAL_LIMIT wird definiert als `abs(sf + 2.5) < 1e-9`, ALARM_ROT als strikte Ungleichheit `sf < -2.5`. Diese Logik wird in `duo_server.py` für die Agenten-Kommunikation und in `ares1_labor_hy4.html` für die visuelle Darstellung integriert.
## Test
Testfall: R=0, P=-10 (sf=-2.5) muss CRITICAL_LIMIT=True und ALARM_ROT=False auslösen; Testfall: R=0, P=-11 (sf=-2.75) muss CRITICAL_LIMIT=False und ALARM_ROT=True auslösen.
