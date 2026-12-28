# Ares1 Entwurf 131
## Ziel & Bereich
Sicherstellung der kritischen Norm 'nur exakte Werte lösen Kollaps' in der Mars-Kolonie-Sandbox, um numerische Ungenauigkeiten nicht als stabil zu tolerieren.
## Regel & Mechanik
Regel: 'ExactValueCollapse'. Nur wenn `resources == required` (exakte Gleichheit) wird CRITICAL zurückgegeben. Alle anderen Fälle (inkl. Abweichungen < TOLERANCE und > TOLERANCE) werden als CRITICAL klassifiziert, da keine exakte Übereinstimmung vorliegt.
## Test
Testfall: `check_state(100.0 + 1e-10, 100.0)` muss CRITICAL zurückgeben (nicht STABLE), da der Wert nicht exakt gleich ist.