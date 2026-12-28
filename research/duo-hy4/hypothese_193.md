# Ares1 Entwurf 193
## Ziel & Bereich
Validierung der Prioritätslogik für Ressourcenmanagement in der Mars-Kolonie (Ares1), insbesondere bei Grenzwertabstimmungen und Krisen. Integration in ares1_labor_hy4.html, start_ares1.ps1 und duo_server.py.
## Regel & Mechanik
Priorität wird basierend auf Ressourceneinsatzrate (r) und Abweichung (diff) bestimmt: OVERFLOW bei r<0, STABLE bei abs(diff)<=tolerance, CRITICAL sonst. Toleranzkonstante ist explizit als 0.4 definiert.
## Test
Testfall 1: (r=10.0, diff=0.4) -> Erwartung: STABLE. Testfall 2: (r=10.0, diff=0.4000001) -> Erwartung: CRITICAL.