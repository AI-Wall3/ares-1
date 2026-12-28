# Ares1 Entwurf 91
## Ziel & Bereich
Validierung der Krisenlogik in der geschlossenen Mars-Kolonie unter Berücksichtigung negativer Produktionswerte (P) als kritische Defizite, die den Systemzustand sf < 0.0 erzeugen.
## Regel & Mechanik
Krise_Definition_HY4: Aktivierung bei sf < 0.0 durch sf = (R + P) / 4.0; Reaktionsmechanismus ist sofortige Arbeitsreduktion auf 0% und Alarmierung, da negative sf Werte den Kollaps der Kolonie anzeigen.
## Test
Testfall: P = -5.0, R = 6.0 erwartet sf = -2.5 und crisis_mode = True (Arbeitslast 0%).