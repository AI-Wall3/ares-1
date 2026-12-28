# Ares1 Gegenprüfung 230
## Prüfpunkte
1. **Globale Initialisierung**: `global_agents` wird nur im Test-Block initialisiert, nicht beim Start des Servers oder der Simulation. Dies verletzt die Norm der Arbeitsteilung, da Agentenobjekte global und persistent sein müssen.
2. **Dynamische Validierung**: Die CRITICAL-Bedingung prüft statisch auf Basis einer leeren Liste (`global_agents` ist leer bis zum Test), ohne den dynamischen Ressourcenfluss über Zeit zu simulieren.
3. **Ressourcen-Fluss**: Fehlende Simulation von `reserve` und `rate` über Zeit führt zu einem falschen Crash-Ergebnis bei fehlender kollektiver Kompensation.
4. **Schnittstelle**: Die Interaktion zwischen Agenten zur Entscheidungsfindung fehlt, was die 'Krisen-Schwellenkennzahl' theoretisch macht.
## Urteil
GEGENHYPOTHESE: Ihre Implementierung ignoriert weiterhin die Mars-Kolonie-Norm der Arbeitsteilung und simuliert keine echten Ressourcenflüsse. Die CRITICAL-Logik ist statisch falsch berechnet, weil sie auf einer nicht existierenden Struktur basiert.