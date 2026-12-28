# Ares1 Entwurf 157
## Ziel & Bereich
Validierung der Ressourcen-Zustandsmaschine für die geschlossene Mars-Kolonie-Sandbox Ares1 unter Projekt-Normen. Fokus auf korrekte Trennung von OVERFLOW, COLLAPSE und CRITICAL basierend auf exakten Grenzwerten.
## Regel & Mechanik
Kollaps nur bei r=0 UND diff<0, OVERFLOW bei r<0 (unabhängig von diff), CRITICAL nur bei Toleranzüberschreitung (abs(diff)>=tolerance) bei r>=0, STABLE sonst.