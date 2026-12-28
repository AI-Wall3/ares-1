# Ares1 Entwurf 139
## Ziel & Bereich
Validierung der Ressourcenstabilität in der Mars-Kolonie-Sandbox Ares1 gemäß Projekt-Normen. Dient als Kernlogik für Arbeitsteilung und Krisenmanagement.
## Regel & Mechanik
Kritische Parameter (z.B. Lebenserhaltung) erfordern exakte Gleichheit (resource == required) für STABILITÄT; jede Abweichung (Mangel oder Überschuss) ist CRITICAL. Operative Parameter unterliegen Toleranzgrenzen, wo Abweichungen innerhalb des Limits STABLE bleiben.
## Test
assert classify_state(10, 10, True) == "STABLE"
assert classify_state(9, 10, True) == "CRITICAL"
assert classify_state(11, 10, True) == "CRITICAL"
assert classify_state(10.5, 10, False, tolerance=0.1) == "STABLE"
