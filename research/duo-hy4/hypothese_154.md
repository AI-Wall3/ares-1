# Ares1 Entwurf 154
## Ziel & Bereich
Definition der Zustandsklassifikation für die Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen) gemäß Projekt-Forschungsauftrag.
## Regel & Mechanik
Zustand wird basierend auf Ressourcenwert r und Differenz diff bestimmt: Kollaps bei r=0 UND diff<0, OVERFLOW bei r<0, CRITICAL bei r>0 oder (r=0 und abs(diff)>=tolerance), STABLE sonst.
## Test
Prüfe classify_state(-1, 0.5) == "OVERFLOW" und classify_state(0, -0.5) == "COLLAPSE" in gegenrechnung_154.py.