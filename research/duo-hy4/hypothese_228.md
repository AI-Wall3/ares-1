# Ares1 Entwurf 228
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm der Arbeitsteilung durch korrekte globale Initialisierung von Toleranz und Agentenstatus in der Sandbox.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' berechnet sich als Summe aller Reservestände plus gewichtete aktive Kompensationsraten. Ein CRITICAL-Status wird nur ausgelöst, wenn die aggregierte Toleranz unterschritten ist UND kein aktiver Kompensationsmechanismus existiert.
## Test
Prüfung der globalen Variablen `global_effective_tolerance` auf exakten Wert 10.5 und Verneinung des CRITICAL-Status bei vorhandenem aktiven Agenten.