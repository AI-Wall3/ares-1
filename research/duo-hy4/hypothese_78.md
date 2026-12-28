# Ares1 Entwurf 78
## Ziel & Bereich
Validierung der automatischen Ressourcenallokation im Warnbereich [-R, CRITICAL_THRESHOLD) gemäß Projekt-Normen für geschlossene Kolonien.
## Regel & Mechanik
Im Zustand [-R, CRITICAL_THRESHOLD) wird automatisch die Ressource auf die Aufgabe mit höchster Priorität umgelenkt; keine Krise ausbrechen.
## Test
Simuliere P=-4.0 (im Warnbereich) mit kritischer Aufgabe: Erwartung ist Krise=False und RessourcenUmlenkung=True.