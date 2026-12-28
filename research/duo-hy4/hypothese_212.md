# Ares1 Entwurf 212
## Ziel & Bereich
Validierung der 'Krisen-Schwellenkennzahl' in der Mars-Kolonie-Sandbox unter Berücksichtigung dynamischer Ressourcenabfälle und kollektiver Entscheidungsfindung.
## Regel & Mechanik
CRITICAL = (diff > max(base_tolerance * 0.7, critical_threshold)) AND (simulated_crash OR (NOT collective_decision_made AND diff > base_tolerance))
Der effektive Toleranzwert wird bei aktivem Crash dynamisch auf den kritischen Schwellenwert reduziert, um logische Kollaps-Szenarien zu vermeiden.
## Test
1. Initialisiere Ares1Model mit base_tolerance=0.3 und critical_threshold=0.15.
2. Setze simulated_crash=True und diff=0.45.
3. Verifiziere, dass calculate_critical() True zurückgibt und effective_tolerance auf 0.15 gesetzt wird.
4. Prüfe, ob der Print-Ausgang 'CRITICAL' anzeigt und keine NameError-Exception auftritt.