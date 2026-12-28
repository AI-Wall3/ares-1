# Ares1 Entwurf 96
## Ziel & Bereich
Validierung der Systemstabilität in der Mars-Kolonie-Sandbox unter Bedingungen, die zum Ressourcenkollaps führen.
## Regel & Mechanik
Berechne sf=(R+P)/4.0; wenn sf < -1.0 setze Status='ALARM_ROT' und Work=0%; prüfe numerische Genauigkeit mit abs(sf - (-2.5)) < 1e-6.
## Test
Führe R=6.0, P=-5.0 durch und verifiziere im Log: sf=-2.5, Status=ALARM_ROT, Work=0%, Assertion=OK.