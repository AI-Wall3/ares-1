# Ares1 Gegenprüfung 162
## Prüfpunkte
1. **Schnittstelle start_ares1.ps1**: Der Code ignoriert die dynamische Differenzprüfung, die von der PowerShell-Schnittstelle erwartet wird. Starre Nullgrenzen sind unzureichend.
2. **Ressourcen & Krisen**: Der Fall r=0 mit diff>0 (positiver Verlust bei leerem Lager) wird nicht als CRITICAL erkannt, obwohl er laut Projekt-Norm kritisch ist.
3. **Testfall (10, -0.1)**: abs(-0.1) == 0.1 überschreitet die Toleranzgrenze und muss CRITICAL sein, nicht STABLE.
4. **OVERFLOW-Logik**: Die Bedingung r<0 fehlt oder ist inkonsistent implementiert.
## Urteil
GEGENHYPOTHESE: Die Logik in modell_161.py ist inkonsistent mit den Projekt-Normen und der Schnittstelle zu start_ares1.ps1. Der Testfall (10, -0.1) muss CRITICAL sein, da die Differenzgrenze überschritten wurde.
## Korrekturen
Die Logik muss explizit abs(diff) >= tolerance prüfen, unabhängig vom Vorzeichen von diff, wenn r>=0.