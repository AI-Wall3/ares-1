# Ares1 Entwurf 107
## Ziel & Bereich
Sicherstellung numerischer Exaktheit und eindeutiger Zustandsdefinitionen in der Mars-Kolonie-Sandbox unter Berücksichtigung von Float-Rundungsfehlern.

## Regel & Mechanik
CRITICAL_LIMIT: `abs(sf - (-2.5)) < 1e-9` (Toleranzbasierte Grenzwertprüfung)
ALARM_ROT: `sf < -2.5 - 1e-9` (Strenge Unterschreitungsprüfung)

## Test
Testfall R=0, P=-10 muss CRITICAL_LIMIT=True und ALARM_ROT=False validieren.
