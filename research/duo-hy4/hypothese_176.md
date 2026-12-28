# Ares1 Entwurf 176
## Ziel & Bereich
Validierung der Ressourcenstabilität in der Mars-Kolonie-Sandbox unter Berücksichtigung negativer Werte und Toleranzgrenzen.
## Regel & Mechanik
Klassifizierung erfolgt strikt nach: OVERFLOW bei r<0, CRITICAL bei abs(diff)>=tolerance, STABLE sonst. Der Testfall (10, 0.9) ist mathematisch als CRITICAL zu klassifizieren, da abs(0.1) >= 0.05 gilt.