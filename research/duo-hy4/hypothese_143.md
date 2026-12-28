# Ares1 Entwurf 143
## Ziel & Bereich
Validierung der Ressourcenklassifizierung in der Mars-Kolonie-Sandbox gemäß Projekt-Norm: Nur Mangel (r <= 0) löst Kollaps aus, Überschuss ist stabil.
## Regel & Mechanik
Kollapszustand wird ausschließlich bei Ressourcenwert r <= 0 ausgelöst. Überschuss (> required) bleibt STABLE unabhängig von der Differenzgröße. Speicherüberlauf wird explizit bei negativen Werten geprüft.
## Test
assert r2.check_overflow() und assert r2.classify() == "COLLAPSE" für r = -5.0; assert r1.classify() == "STABLE" für r = 10.5, required = 10.