# Ares1 Entwurf 196
## Ziel & Bereich
Definition der Stabilitätsgrenze für Ressourcenaustausch in der Mars-Kolonie-Sandbox unter Berücksichtigung von Floating-Point-Unsicherheiten.
## Regel & Mechanik
Die Klassifizierung erfolgt durch `abs(diff) <= TOLERANCE` für STABLE (inklusive Grenzwert) und striktes Überschreiten für CRITICAL; TOLERANCE ist eine explizite Variable.
## Test
Asserte classify(0.4) == "STABLE" und classify(0.4001) == "CRITICAL" mit TOLERANCE=0.4.