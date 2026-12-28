# Ares1 Entwurf 102
## Ziel & Bereich
Korrektur der Zustandsdefinition in der Mars-Kolonie-Sandbox zur Eliminierung numerischer Redundanz und Verletzung der Norm der eindeutigen Zustandsdefinition.
## Regel & Mechanik
Ersetze 'sf <= -2.5' durch 'sf == -2.5' für CRITICAL_LIMIT (Work=0%, kein Alarm) und behalte 'sf < -2.5' für ALARM_ROT (Work=0%, Warnung). Die Formel sf=(R+P)/4.0 bleibt unverändert.
## Test
Testfall: R=0, P=-10 => sf=-2.5. Erwartung: status='CRITICAL_LIMIT', work=0.0%, kein AssertionError bei numerischer Prüfung.