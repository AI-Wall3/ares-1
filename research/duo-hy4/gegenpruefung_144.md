# Ares1 Gegenprüfung 144
## Prüfpunkte
1. **Schnittstelle start_ares1.ps1**: Der Parameter 'tolerance' wird im Hauptcode nicht korrekt übergeben, was bei Überschüssen (> required) zu falschen Klassifizierungen führt.
2. **Ressourcen & Normen**: Die Logik ignoriert die Projekt-Norm 'nur exakte Werte lösen Kollaps', da sie Überschüsse fälschlicherweise als CRITICAL markiert, wenn die Differenz > 1.0 ist.
3. **Krisen & Arbeitsteilung**: Fehlende Prüfung auf Speicherüberlauf bei negativen Werten löst in der Mars-Sandbox einen Systemkollaps aus und verletzt die Normen von duo_server.py.
## Urteil
GEGENHYPOTHESE: Die Implementierung ignoriert kritische Schnittstellen, Normen und Krisenschutzmechanismen.