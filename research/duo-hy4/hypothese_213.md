# Ares1 Entwurf 213
## Ziel & Bereich
Validierung des 'Krisen-Schwellenkennzahl'-Mechanismus in der Mars-Kolonie-Sandbox unter Berücksichtigung adaptiver Risikobewertung und Kompensationsmechanismen bei Ressourcenknappheit.
## Regel & Mechanik
CRITICAL = (diff > effective_tolerance) AND simulated_crash, wobei effective_tolerance dynamisch durch Kompensationsfaktor (1.0 bei kollektiver Entscheidung, 0.5 sonst) basierend auf aktiven Krisenereignissen berechnet wird und nicht statisch reduziert ist.
## Test
Testfall: Simuliere Crash mit diff=0.45 und collective_decision_made=True; assert CRITICAL=False (da Kompensation Toleranz erhöht), um logischen Kollaps zu vermeiden.