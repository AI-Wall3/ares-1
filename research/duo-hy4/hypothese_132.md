# Ares1 Entwurf 132
## Ziel & Bereich
Ares1 Mars-Kolonie-Ressourcenmanagement mit Fokus auf Krisenresilienz bei numerischen Ungenauigkeiten. Wir müssen eine Logik definieren, die mathematische Exaktheit nicht absolut fordert, sondern einen Sicherheitspuffer etabliert, während kritische Parameter dennoch streng behandelt werden.
## Regel & Mechanik
Wir definieren die Kennzahl 'ResourceSafetyMargin'. Eine Ressource ist STABLE, wenn sie innerhalb von TOLERANCE liegt oder exakt übereinstimmt. Sie wird CRITICAL, nur wenn sie den Sicherheitspuffer (TOLERANCE + PUFFER) überschreitet. Exakte Übereinstimmung bleibt STABLE, keine Kollaps-Regel mehr.
## Test
Testfall: check_resource_state(100.0 + 2e-9, 100.0, True) muss 'STABLE' zurückgeben (da 2e-9 < TOLERANCE), und check_resource_state(100.0 + 5e-8, 100.0, True) muss 'CRITICAL' zurückgeben.
