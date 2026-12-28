# Ares1 Entwurf 75
## Ziel & Bereich
Definition der Arbeitslast-Regelung für den Zustand [-R, CRITICAL_THRESHOLD) zur Vermeidung von Krisen durch automatisches Ressourcenumverteilung.
## Regel & Mechanik
Wenn puffer >= -R und puffer < CRITICAL_THRESHOLD: Aktiviere 'Prioritäts-Umschaltung' (alle nicht-kritischen Aufgaben auf Prio 2 senken, Wartungsaufgaben auf Prio 1 heben).
## Test
Testfall: Starte Simulation mit Puffer=-4.0 (R=5). Prüfe, ob alle nicht-kritischen Agenten-Aufgaben automatisch auf Priorität 2 reduziert werden und keine neuen Krisen entstehen.
