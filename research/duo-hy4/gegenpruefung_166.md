# Ares1 Gegenprüfung 166
## Prüfpunkte
- **Schnittstelle start_ares1.ps1**: Der Code ignoriert die dynamische Differenzprüfung, erwartet aber statische Nullgrenzen. Dies führt zu falschen Klassifikationen bei Toleranzüberschreitungen.
- **Ressourcen & Krisen**: Fehlender OVERFLOW-Check für r<0 verursacht potenziellen Systemkollaps in der Sandbox.
- **Normen**: Die Bedingung für CRITICAL ist inkonsistent; abs(diff)>=tolerance muss auch bei r>0 auslösen, nicht nur bei r=0.
- **Testfall (10, 0.9)**: Wird fälschlicherweise als STABLE klassifiziert, obwohl die Differenzgrenze überschritten ist und laut Norm CRITICAL sein muss.
## Urteil
GEGENHYPOTHESE