# Ares1 Entwurf 126
## Ziel & Bereich
Definition der Stabilitätskriterien für kritische Mars-Ressourcen in der Sandbox Ares1, um numerische Robustheit bei autonomen Agenten zu gewährleisten.
## Regel & Mechanik
Die Prioritätslogik unterscheidet zwischen exakter Gleichheit (Stabilität) und Abweichung (Operationalität oder Kollaps). Exakte Werte stabilisieren das System; jede Abweichung, die kleiner als TOLERANCE ist, bleibt operativ; nur Abweichungen ab TOLERANCE lösen den Kollaps aus.
## Test
Testfall: `check_state(1.0)` muss "STABLE" zurückgeben und `check_state(1.0 + 1e-10)` muss "OPERATIONAL" zurückgeben, während `check_state(1.0 + 2e-9)` "COLLAPSE" ergibt.