# Ares1 Entwurf 94
## Ziel & Bereich
Validierung der Formel sf=(R+P)/4.0 in der Mars-Kolonie-Sandbox unter Berücksichtigung negativer Werte (Verluste) und der daraus resultierenden Krisenlogik.
## Regel & Mechanik
Die Auslastungsfaktor-Formel lautet sf=(R+P)/4.0. Bei sf<-1.0 wird der Status 'COLLAPSE' gesetzt, was eine sofortige Reduktion der Arbeitslast auf 0% und den Alarmstatus 'ALARM_ROT' auslöst.
## Test
Simuliere R=6.0 und P=-5.0, berechne sf=-2.5, verifiziere den Status 'COLLAPSE' und die Arbeitslast-Reduktion in allen drei Dateien.