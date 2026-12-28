# Ares1 Entwurf 130
## Ziel & Bereich
Validierung der Ressourcenallokation in der Mars-Kolonie-Sandbox unter Berücksichtigung von Floating-Point-Fehler und exakten Grenzwerten gemäß Projekt-Normen.
## Regel & Mechanik
Definieren wir die Regel 'ExactThresholdCollapse' mit der Formel: `if resources == required_threshold: CRITICAL; elif abs(resources - required_threshold) >= TOLERANCE: OPERATIONAL; else: STABLE`. Der Test validiert nun exakte Gleichheit als kritisch und jede Abweichung unterhalb von TOLERANCE als Stabilität.
## Test
Testfall 100.0+1e-10 gegen 100.0 muss mathematisch korrekt als STABLE zurückgegeben werden, da die Differenz kleiner als TOLERANCE ist.