# Ares1 Entwurf 215
## Ziel & Bereich
Validierung der aktiven Kompensation in der geschlossenen Mars-Kolonie unter Simulated_Crash-Bedingungen gemäß Projekt-Normen.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' wird durch global_effective_tolerance initialisiert und validiert nur, wenn kollektive Entscheidungen den Ressourcenabfall kompensieren (active_compensation > 0), sonst CRITICAL.