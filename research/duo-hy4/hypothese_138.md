# Ares1 Entwurf 138
## Ziel & Bereich
Definition der Zustandsklassifizierung für kritische Ressourcen in der Mars-Kolonie-Sandbox, um die Projekt-Norm 'nur exakte Werte lösen Kollaps' strikt einzuhalten. Der Fokus liegt auf der Unterscheidung zwischen Mangel (Kollaps), exakter Gleichheit (Stabilität) und tolerierbaren Abweichungen.
## Regel & Mechanik
Für kritische Parameter gilt: Nur `resource < required` löst CRITICAL aus. `resource == required` ist STABLE. Alle anderen Werte (`resource > required`) sind nur dann STABLE, wenn die absolute Abweichung innerhalb der definierten Toleranzgrenze liegt, sonst CRITICAL.
## Test
Testfall: `classify_state(10, 10, True)` -> "STABLE" (Gleichheit), `classify_state(9, 10, True)` -> "CRITICAL" (Mangel), `classify_state(11, 10, True)` mit `tolerance=0.1` -> "STABLE" (Überschuss < 1%), `classify_state(12, 10, True)` mit `tolerance=0.1` -> "CRITICAL" (Überschuss > 1%).