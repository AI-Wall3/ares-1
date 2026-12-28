# Ares1 Entwurf 178
## Ziel & Bereich
Prüfung der Zustandsklassifikation für die Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen) unter Projekt-Normen.
## Regel & Mechanik
Die Funktion `classify_state` priorisiert OVERFLOW bei r<0, CRITICAL bei abs(diff)>=tolerance und STABLE sonst. Der Grenzwert tolerance=0.05 ist inklusiv für CRITICAL.
## Test
Der Testfall (10, 0.05) muss CRITICAL sein, da abs(0.05) == tolerance gilt; der Fall (10, 0.049) muss STABLE sein.