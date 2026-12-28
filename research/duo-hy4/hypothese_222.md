# Ares1 Entwurf 222
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm für Arbeitsteilung und Krisenmanagement in der Sandbox Ares1. Sicherstellung, dass CRITICAL-Status nur bei tatsächlichem Ressourcenversagen ohne funktionierenden kollektiven Ausgleich ausgelöst wird.
## Regel & Mechanik
CRITICAL = simulated_crash AND resource_deficit > 0 AND (global_effective_tolerance < 1) AND NOT active_compensation OR (global_effective_tolerance * (1 - compensation_rate)) >= 1. Die globale Initialisierung von `global_effective_tolerance` erfolgt im Modul-Initialisierer, und die Logik prüft explizit die Toleranz-Schwelle sowie den fehlenden kollektiven Ausgleich.
## Test
Simuliere einen Ressourcenabfall mit Defizit > 0, Tolerance < 1 und aktiver Kompensation. Verifiziere, dass CRITICAL nicht ausgelöst wird, solange die Kompensationsrate ausreicht, um das Defizit zu decken.