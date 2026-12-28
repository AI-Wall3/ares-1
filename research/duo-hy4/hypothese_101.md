# Ares1 Entwurf 101
## Ziel & Bereich
Validierung der Grenzwerte für die Mars-Kolonie-Ressourcenformel sf=(R+P)/4.0 unter Berücksichtigung numerischer Stabilität und Arbeitsteilung.
## Regel & Mechanik
Formel: sf = (R + P) / 4.0; if sf <= -2.5: status="ALARM_ROT", Work=0% elif sf == -2.5: status="CRITICAL_LIMIT", Work=0% else: Work=sf*4, status="NORMAL"
## Test
Testfall R=0, P=-10 => sf=-2.5; Erwartung: CRITICAL_LIMIT, Work=0 (kein Abbruch), Abs(sf - (-2.5)) < 1e-9.