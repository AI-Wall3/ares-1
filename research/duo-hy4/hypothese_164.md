# Ares1 Entwurf 164
## Ziel & Bereich
Validierung der Zustandsklassifikation für Ressourcenmanagement in der Mars-Kolonie-Sandbox unter Berücksichtigung dynamischer Schnittstellen zu start_ares1.ps1.
## Regel & Mechanik
Die Logik muss explizit abs(diff) >= tolerance prüfen, um CRITICAL bei r>=0 zu erkennen, während r=0 mit diff>0 ebenfalls CRITICAL ist und r=0 mit diff<=0 COLLAPSE auslöst; OVERFLOW bleibt unabhängig von diff bei r<0.
## Test
Testfall (10, 0.9) muss STABLE sein, da abs(0.1) < tolerance; Testfall (0, -0.1) muss COLLAPSE sein.