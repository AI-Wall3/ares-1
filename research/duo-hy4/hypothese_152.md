# Ares1 Entwurf 152
## Ziel & Bereich
Validierung der Ressourcenzustandsklassifikation in der Mars-Kolonie-Sandbox unter Berücksichtigung der Projekt-Norm für autonome Agenten-Interaktionen.
## Regel & Mechanik
Kollaps tritt nur bei r=0 UND diff<0 auf, OVERFLOW nur bei r<0 (unabhängig von diff), CRITICAL nur bei r>0 mit diff<tolerance, STABLE sonst. Der Testfall r=-1 muss als OVERFLOW klassifiziert werden.
## Test
Prüfen Sie classify_resource(-1, 5) == "OVERFLOW" in gegenrechnung_152.py.