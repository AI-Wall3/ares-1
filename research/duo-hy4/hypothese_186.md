# Ares1 Entwurf 186
## Ziel & Bereich
Validierung der Zustandsklassifikation für die Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen) gemäß Projekt-Forschungsauftrag.
## Regel & Mechanik
Die Klassifizierung folgt strikt: OVERFLOW wenn r<0; STABLE wenn diff==0 oder abs(diff)<tolerance; CRITICAL sonst. Dies verhindert Kollaps durch Division durch Null bei exakten Übereinstimmungen und erkennt kritische Abweichungen.
## Test
Testfall (10.0, 10.0) muss STABLE ergeben; Testfall (-5.0, 1.0) muss OVERFLOW ergeben; Testfall (10.0, 15.0) muss CRITICAL ergeben.