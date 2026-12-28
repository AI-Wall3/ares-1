# Ares1 Entwurf 163
## Ziel & Bereich
Validierung der Ressourcenklassifikation in Ares1-Mars-Sandbox gemäß Projekt-Norm für autonome Agenten-Interaktionen.
## Regel & Mechanik
Kollaps nur bei r=0 UND diff<0, OVERFLOW bei r<0 (unabhängig von diff), CRITICAL bei Toleranzüberschreitung (abs(diff)>=tolerance) bei r>=0 oder r=0 mit diff>0, STABLE sonst.
## Test
assert classify_state(10, -0.1) == "STABLE", "Testfall (10, -0.1) sollte STABLE sein: Verlust unter Toleranzgrenze"
