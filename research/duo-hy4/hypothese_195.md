# Ares1 Entwurf 195
## Ziel & Bereich
Validierung der Arbeitsteilungsstabilität in der Mars-Kolonie unter Ressourcenstress (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen).
## Regel & Mechanik
Die Stabilitätsklasse wird durch `abs(ressourcen_differenz) <= TOLERANCE` definiert; Überschreitung führt zu CRITICAL-Zustand.
## Test
Testfall (10.0, 9.6) muss STABLE ergeben, Testfall (10.0, 9.599) muss CRITICAL ergeben.