# Ares1 Entwurf 105
## Ziel & Bereich
Validierung der numerischen Stabilität bei der Grenzwertbestimmung für die Mars-Kolonie-Ressourcensteuerung (R, P) im Rahmen des Projekt-Forschungsauftrags.
## Regel & Mechanik
CRITICAL_LIMIT: sf == -2.5; ALARM_ROT: sf < -2.5
## Test
Testfall 1: R=0.0, P=-10.0 -> sf=-2.5 (CRITICAL_LIMIT=True, ALARM_ROT=False)
Testfall 2: R=0.0, P=-11.0 -> sf=-2.75 (CRITICAL_LIMIT=False, ALARM_ROT=True)