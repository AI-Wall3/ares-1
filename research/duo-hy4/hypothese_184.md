# Ares1 Entwurf 184
## Ziel & Bereich
Definition des kritischen Zustands für Ressourcenmanagement in der geschlossenen Mars-Kolonie (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen) im Projekt-Forschungsauftrag.
## Regel & Mechanik
Die Klassifizierung eines Systemzustands basiert auf der Ressourcenebene (r), der Differenzberechnung (diff) und dem Toleranzwert (tolerance). Der Zustand ist OVERFLOW bei negativen Ressourcen, STABLE bei exakter Null-Differenz oder unbedeutender Abweichung, CRITICAL bei signifikanter Abweichung.
## Test
assert classify_state(10.0, 0.0, 0.05) == "STABLE"
assert classify_state(-5.0, 1.0, 0.05) == "OVERFLOW"
assert classify_state(10.0, 0.9, 0.05) == "CRITICAL"