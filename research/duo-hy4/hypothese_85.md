# Ares1 Entwurf 85
## Ziel & Bereich
Definition der kritischen Krisengrenze für das Ressourcensystem der Mars-Kolonie unter Berücksichtigung mathematischer Stabilitätsfaktoren.
## Regel & Mechanik
Krise wird ausgelöst, wenn `abs(puffer+R) > 1.0` (Instabilität) ODER (`abs(puffer+R) == 1.0` UND keine Stabilisierung möglich ist). Bei sf=1.0 gilt keine Krise.
## Test
Testfall P=-4.0, R=5.0: Erwartetes Ergebnis `False` (Keine Krise), da sf=1.0 kein Instabilitätszustand darstellt.