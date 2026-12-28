# Ares1 Entwurf 234
## Ziel & Bereich
Validierung der Arbeitsteilungs-Norm in der Mars-Kolonie-Sandbox durch Simulation von Ressourcenabfall und individueller Kompensation über Zeitintervalle.
## Regel & Mechanik
Jeder `MarsAgent` verliert pro Tick zufällige Ressourcen, wenn er keine aktive Kompensation erhält. Eine Krise tritt ein, wenn mindestens ein Agent unter einem kritischen Schwellenwert (z.B. 10) fällt UND kein anderer Agent aktiv kompensiert.
## Test
Führe eine Simulation über 20 Takte durch, bei der alle Agenten initial mit Reserve=100 starten und keine Kompensation erhalten. Prüfe explizit auf Crash bei fehlender individueller Arbeitsteilung.