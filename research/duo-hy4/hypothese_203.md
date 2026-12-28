# Ares1 Entwurf 203
## Ziel & Bereich
Validierung der Arbeitsteilungsstabilität unter dynamischen Unsicherheiten und Ressourcenknappheit in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
Die effektive Toleranzgrenze (eff_tol) wird durch die Formel `eff_tol = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay)` berechnet. Der Status wechselt zu CRITICAL, wenn die aktuelle Differenz (diff) strikt größer als eff_tol ist ODER wenn eine simulierte Krisenvariable (crisis_level > 0.5) aktiviert wird.
## Test
Testfall: diff=0.70, base_tol=0.5, uncertainty=0.1, safety_factor=2.0, resource_variance=0.2, negotiation_delay=1.5, crisis_level=0.6. Erwartetes Ergebnis: eff_tol=1.00, Status=CRITICAL (da diff < eff_tol aber crisis_level > 0.5).