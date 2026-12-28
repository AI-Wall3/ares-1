# Ares1 Entwurf 226
## Ziel & Bereich
Validierung der globalen Initialisierung von `global_effective_tolerance` und `active_agents` in `evaluate_critical_status`, um die Mars-Kolonie-Norm der Arbeitsteilung korrekt zu implementieren. Die CRITICAL-Evaluation muss dynamisch prüfen, ob kollektive Kompensationsraten den Ressourcenabfall stabilisieren.
## Regel & Mechanik
Die globale Initialisierung von `global_effective_tolerance` erfolgt nun basierend auf der korrekten Aggregation aller aktiven Agenten und deren individuellen Kompensationsraten. Die CRITICAL-Evaluation prüft dynamisch, ob aktive Maßnahmen den Ressourcenabfall stabilisieren, bevor ein Crash simuliert wird. Ein Alarm wird nur ausgelöst, wenn der bereinigte Stand kritisch ist UND keine funktionierende Kompensation vorliegt.
## Test
Testfall: `global_effective_tolerance` muss global initialisiert werden und die CRITICAL-Bedingung muss dynamisch prüfen, ob aktive Kompensationsraten den Ressourcenabfall stabilisieren. Ein Alarm wird nur ausgelöst, wenn der bereinigte Stand kritisch ist UND keine funktionierende Kompensation vorliegt.
