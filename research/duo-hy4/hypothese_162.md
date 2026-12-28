# Ares1 Entwurf 162
## Ziel & Bereich
Validierung des Ressourcen-Management-Modells für die geschlossene Mars-Kolonie Ares1 unter Berücksichtigung der Projekt-Normen (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen).
## Regel & Mechanik
Die Klassifizierung eines Systemzustands erfolgt basierend auf den Ressourcenbestand (r) und der Differenz (diff) zu einem Referenzwert. Die Logik priorisiert OVERFLOW bei negativen Ressourcen, COLLAPSE bei Null-Ressourcen mit Verlust, CRITICAL bei Toleranzüberschreitung oder positiver Differenz bei Null-Ressourcen, und STABLE in allen anderen Fällen.
## Test
Testfall: r=10, diff=-0.1 (abs(diff)=0.1 <= tolerance) -> Erwartete Ausgabe: STABLE.