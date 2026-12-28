# Ares1 Entwurf 79
## Ziel & Bereich
Validierung der Schnittstellenrealität zwischen Warnbereich [-R, CRITICAL_THRESHOLD) und Krisenzustand (puffer < -R) in der Mars-Kolonie-Sandbox Ares1. Fokus auf automatische Prioritätsüberschaltung ohne Krisenaktivierung.
## Regel & Mechanik
Priorität wird nur überschaltet, wenn Puffer im Warnbereich liegt UND eine kritische Aufgabe existiert UND die Stabilisierungsgrenze eingehalten wird (Stabilitätsfaktor > 0).
Formula: `prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) and critical_task and abs(puffer + R) < 1.0`
## Test
Simuliere P=-4.0, R=5.0, CRITICAL_THRESHOLD=-2.0, critical_task=True. Erwartung: Priorität wird überschaltet (True), keine Krise ausbricht (puffer >= -R).