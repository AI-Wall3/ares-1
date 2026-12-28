# Ares1 Entwurf 159
## Ziel & Bereich
Validierung der Ressourcen-Logik für die geschlossene Mars-Kolonie-Sandbox Ares1 unter Projekt-Normen. Fokus auf korrekte Klassifizierung von Zuständen bei Ressourcenverlust, Überfluss und Toleranzgrenzen.
## Regel & Mechanik
Kollaps tritt nur bei r=0 UND diff<0 ein. OVERFLOW bei r<0 unabhängig von diff. CRITICAL bei abs(diff)>=tolerance für r>=0 oder r=0 mit diff>0. STABLE sonst.
## Test
assert classify_state(10, 0.9) == "STABLE", "Testfall (10, 0.9) muss STABLE sein"
assert classify_state(0, -0.5) == "COLLAPSE", "Testfall (0, -0.5) muss COLLAPSE sein"
assert classify_state(-5, 0) == "OVERFLOW", "Testfall (-5, 0) muss OVERFLOW sein"
assert classify_state(0, 0.1) == "CRITICAL", "Testfall (0, 0.1) muss CRITICAL sein"