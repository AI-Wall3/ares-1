# Ares1 Entwurf 182
## Ziel & Bereich
Definition des kritischen Zustands für Ressourcendynamik in der geschlossenen Mars-Kolonie (Ares1), um Kollaps durch Division durch Null zu verhindern.
## Regel & Mechanik
Zustand wird als CRITICAL klassifiziert, wenn Ressourcen r < 0 ODER die Differenz zwischen Soll und Ist-Wert abs(diff) >= tolerance ist ODER diff == 0. Nur bei sonstigen Bedingungen gilt STABLE.
## Test
assert check_state(-5, 0.1, 0.05) == 'OVERFLOW'
assert check_state(10, 0.0, 0.05) == 'CRITICAL' # diff=0 ist kritisch
assert check_state(10, 0.9, 0.05) == 'CRITICAL' # abs(diff)>=tolerance
assert check_state(10, 0.4, 0.05) == 'STABLE'