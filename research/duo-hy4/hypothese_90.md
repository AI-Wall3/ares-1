# Ares1 Entwurf 90
## Ziel & Bereich
Validierung des Krisenmechanismus bei sf>1.0 im Ares1-Sandbox-Modell unter Berücksichtigung negativer Produktionswerte (P) als Defizit.
## Regel & Mechanik
Bei sf > 1.0 wird 'crisis_mode' aktiviert, was die Arbeitslast auf 75% reduziert und Ressourcenprioritäten umschaltet.
## Test
Testfall: P=-5.0, R=6.0 -> sf=2.75, crisis_mode=True, work_load=0.75