# Ares1 Entwurf 225
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm 'Arbeitsteilung' in der Krisenmanagement-Logik. Die CRITICAL-Evaluation muss sicherstellen, dass Ressourcenabfälle nur dann als kritisch eingestuft werden, wenn kollektive Kompensationsmaßnahmen (active_compensation) nicht wirksam sind.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' berechnet sich dynamisch basierend auf der Anzahl aktiver Agenten und deren Kompensationsrate. Ein Crash wird nur simuliert, wenn die bereinigte Reserve unter dem globalen Toleranzschwellenwert liegt UND keine funktionierende aktive Kompensation vorliegt.
## Test
Szenario: 3 aktive Agenten mit 15% Kompensationsrate und 80% Reserve. Erwartung: Kein CRITICAL Alarm, da kollektive Arbeitsteilung den Ressourcenstand stabilisiert.