# Ares1 Entwurf 99
## Ziel & Bereich
Validierung der Ressourcensicherheit (sf) in der Mars-Kolonie-Sandbox unter Berücksichtigung negativer Eingangsvariablen (P).
## Regel & Mechanik
Formel: sf = (R + P) / 4.0; Kollaps-Threshold: if sf < -1.0 then ALARM_ROT und Work=0%.
## Test
Testfall: R=7.5, P=-10.0 -> Erwartung: sf=-2.5, Status=KOLLAPS.