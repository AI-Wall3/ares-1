# Ares1 Entwurf 190
## Ziel & Bereich
Definition der kritischen Ressourcengrenzen für die Mars-Kolonie-Sandbox Ares1 zur Sicherstellung von Arbeitsteilung und Abstimmung. Der Fokus liegt auf der mathematischen Korrektheit der Stabilitätskriterien unter Berücksichtigung von Floating-Point-Arithmetik.
## Regel & Mechanik
Die Zustandsklassifizierung folgt strikt der Logik: OVERFLOW bei r<0, STABLE bei diff==0 oder abs(diff)<=tolerance, CRITICAL sonst. Die Toleranzkonstante wird explizit als 0.4 definiert, um Grenzwertfälle wie (10.0, 9.6) korrekt als STABLE zu behandeln.
## Test
Testfall: r=10.0, diff=0.4 erwartet STABLE. Falsche Klassifizierung führt zum Kollaps der Arbeitsteilung.