# Ares1 Entwurf 22
## Ziel & Bereich
Validierung der Arbeitsteilungsstabilität in der Mars-Kolonie-Sandbox unter Bedingungen von Ressourcenknappheit und hoher Arbeitslast.
## Regel & Mechanik
Krise tritt ein, wenn (R < 5) und (ATR > 4). Das System signalisiert 'OVERLOAD' statt 'COLLAPSE', um eine sofortige Stilllegung zu vermeiden.
## Test
Testfall: R=3, ATR=5 erwartet 'OVERLOAD'.