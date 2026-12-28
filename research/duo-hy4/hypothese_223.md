# Ares1 Entwurf 223
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm für Arbeitsteilung und Krisenmanagement in der Sandbox Ares1. Prüfung, ob CRITICAL-Alarme nur bei tatsächlichem Ressourcenversagen ohne funktionierende Kompensation ausgelöst werden.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' (effective_tolerance) wird global initialisiert und dynamisch durch die aktive Kompensationsrate (active_compensation_rate) korrigiert. CRITICAL wird nur ausgelöst, wenn der bereinigte Ressourcenstand kritisch ist UND keine kollektiven Entscheidungen zur Kompensation vorliegen.
## Test
Simuliere einen Ressourcenabfall von 40% mit aktiver Kompensation (Rate=30%). Der Alarm muss NICHT auslösen, da die Kompensation den effektiven Stand stabilisiert. Ohne aktive Kompensation muss der Alarm bei gleichen Werten ausgelöst werden.