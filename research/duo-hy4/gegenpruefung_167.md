# Ares1 Gegenprüfung 167
## Prüfpunkte
- **Schnittstelle start_ares1.ps1**: Dynamische Differenzprüfungen werden erwartet, nicht nur starre Nullgrenzen. Bei r=10 und diff=0.1 muss CRITICAL ausgelöst werden.
- **Ressourcen & Krisen**: Fehlender OVERFLOW-Check bei r<0 führt zu unentdeckten Systemkollaps-Szenarien.
- **Normen**: Projekt-Norm verlangt CRITICAL bei Toleranzüberschreitung (abs(diff)>=tolerance), nicht nur bei r=0.
- **Testfall (10, 0.9)**: Wird fälschlicherweise als STABLE klassifiziert; korrekt ist CRITICAL.
## Urteil
GEGENHYPOTHESE: Die Logik ignoriert kritische Grenzfälle und die Schnittstelle zu start_ares1.ps1.