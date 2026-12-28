# Ares1 Entwurf 192
## Ziel & Bereich
Validierung der Arbeitsteilungs-Logik für Ares1-Mars-Kolonie-Sandbox unter Projekt-Normen, Fokus auf Ressourcenstabilität und Grenzwertbehandlung.
## Regel & Mechanik
Prioritätshierarchie: OVERFLOW (r<0) > STABLE (abs(diff)<=TOLERANCE) > CRITICAL. Toleranzkonstante explizit als TOLERANCE=0.4 definieren, keine Floating-Point-Epsilon-Korrekturen anwenden.
## Test
Testfall (10.0, 9.6): diff=0.4, erwartet STABLE da abs(0.4)<=0.4; Testfall (-5.0, 0.0): erwartet OVERFLOW.