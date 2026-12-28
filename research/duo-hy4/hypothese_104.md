# Ares1 Entwurf 104
## Ziel & Bereich
Validierung der numerischen Exaktheit und eindeutigen Zustandsdefinition für die Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Krisen) gemäß Projekt-Normen.
## Regel & Mechanik
CRITICAL_LIMIT: `sf == -2.5` (exakte Gleichheit ohne Toleranz)
ALARM_ROT: `sf < -2.5` (strikte Unterschreitung)
Formel: `sf = (R + P) / 4.0`
## Test
Testfall 1: R=0, P=-10 -> sf=-2.5 (CRITICAL_LIMIT=OK, ALARM_ROT=FAIL)
Testfall 2: R=0, P=-11 -> sf=-2.75 (CRITICAL_LIMIT=FAIL, ALARM_ROT=OK)