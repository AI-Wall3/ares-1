# Ares1 Entwurf 21
## Ziel & Bereich
Validierung der Stagnationsbedingung in der Mars-Kolonie-Sandbox unter extremen Ressourcen- und Aktivitätsnullzuständen.
## Regel & Mechanik
System friert ein, wenn sowohl Ressourcen als auch Aktivität gleichzeitig null sind, da keine Energie für Selbstreparatur verfügbar ist.
## Test
Testfall: R=0, ATR=0, Threshold=2 -> Erwarteter Zustand: KI='FROZEN'