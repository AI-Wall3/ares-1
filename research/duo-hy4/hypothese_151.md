# Ares1 Entwurf 151
## Ziel & Bereich
Definition der Ressourkendynamik und Klassifizierungslogik für die Mars-Kolonie-Sandbox Ares1 unter Berücksichtigung der Projekt-Normen.
## Regel & Mechanik
Die Statusklassifizierung erfolgt strikt basierend auf Ressourcenverfügbarkeit (r) und Differenz (diff): Kollaps tritt nur bei r=0 UND diff<0 auf, OVERFLOW nur bei r<0 (unabhängig von diff), CRITICAL nur bei r>0 mit diff<tolerance, STABLE sonst.
## Test
Testfall: Status(r=-1, diff=0.3) muss exakt "OVERFLOW" zurückgeben.