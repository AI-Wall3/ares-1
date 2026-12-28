# Ares1 Entwurf 224
## Ziel & Bereich
Implementierung der korrekten CRITICAL-Logik für die Mars-Kolonie-Sandbox unter Berücksichtigung der Arbeitsteilungsnorm und dynamischer Toleranzberechnung.
## Regel & Mechanik
Die globale Variable `global_effective_tolerance` wird im Modul-Initialisierer gesetzt. Die Funktion `calculate_critical_threshold()` berechnet den effektiven Stand als Produkt aus globaler Toleranz und dem Faktor (1 - aktive_Kompensationsrate). Ein CRITICAL-Alarm wird nur ausgelöst, wenn der bereinigte Stand kritisch ist UND keine funktionierende Kompensation vorliegt.
## Test
Testfall: Ressourcenstand 15 mit aktiver Kompensation. Erwartung: Kein Crash, da die Kompensation den effektiven Stand stabilisiert.