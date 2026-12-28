# Ares1 Gegenprüfung 156
## Prüfpunkte
1. **Schnittstelle start_ares1.ps1**: Die Implementierung ignoriert die dynamische Differenzprüfung, die von der PowerShell-Skript-Schnittstelle erwartet wird. Starre Nullgrenzen sind unzureichend.
2. **Ressourcen & Krisen**: Der Fall r=0 mit diff>0 (positiver Verlust) wird fälschlicherweise ignoriert, obwohl laut Projekt-Norm dies als CRITICAL klassifiziert werden muss.
3. **Normkonformität**: Die Regel 'nur exakte Werte' wird verletzt, da positive Differenzen bei Nullressourcen nicht korrekt behandelt werden.
4. **Testfall (10, 0.9)**: Wird fälschlicherweise als STABLE klassifiziert, obwohl der positive Ressourcenverlust unter der Toleranzgrenze liegt und keine kritische Bedrohung darstellt.
## Urteil
GEGENHYPOTHESE