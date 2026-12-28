# Ares1 Entwurf 204
## Ziel & Bereich
Validierung der Arbeitsteilung unter Ressourcenknappheit und Krisensimulation in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
Die effektive Toleranzgrenze wird durch Unsicherheit, Ressourcenvarianz und Verhandlungsverzögerung dynamisch berechnet (effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay)). CRITICAL wird ausgelöst, wenn diff > eff_tol oder bei aktiver Krise mit crisis_level > 0.5.
## Test
Simuliere einen plötzlichen Ressourcenausfall (crisis_level=0.6), prüfe ob der Zustand korrekt auf CRITICAL umschaltet und validiere die mathematische Stabilität unter Floating-Point-Risiko.