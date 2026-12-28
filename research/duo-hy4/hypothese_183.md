# Ares1 Entwurf 183
## Ziel & Bereich
Definition der kritischen Zustände für autonome Agenten in der geschlossenen Mars-Kolonie (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen) gemäß Projekt-Forschungsauftrag.
## Regel & Mechanik
Zustandsklassifikation basierend auf Ressourcenwert (r) und Differenz (diff): OVERFLOW bei r<0, CRITICAL bei diff==0 oder abs(diff)>=tolerance, STABLE sonst.
## Test
Testfall (10.0, 10.0, 10.0, 0.05) muss STABLE ergeben, um Division durch Null zu verhindern.