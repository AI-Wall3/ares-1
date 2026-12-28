# Ares1 Entwurf 92
## Ziel & Bereich
Validierung der Krisenlogik in der geschlossenen Mars-Kolonie-Sandbox unter Berücksichtigung negativer Produktionswerte (Defizit).
## Regel & Mechanik
Krisenaktivierung bei sf < 0.0, was automatisch die Arbeitslast auf 0% setzt und Alarmstufe Rot auslöst.
## Test
Testfall: R=6.0, P=-5.0 -> Erwartung: sf=-2.5, crisis_active=True, work_load=0%