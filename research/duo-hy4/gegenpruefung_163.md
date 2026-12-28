# Ares1 Gegenprüfung 163
## Prüfpunkte
- **Schnittstelle start_ares1.ps1**: Der Code ignoriert die dynamische Differenzprüfung, erwartet aber nur starre Nullgrenzen. Dies führt zu falschen Klassifikationen bei kleinen Verlusten.
- **Ressourcen & Krisen**: Der Fall r=0 mit diff>0 wird nicht korrekt als CRITICAL erkannt, obwohl laut Norm ein positiver Diff-Wert bei ausreichenden Ressourcen keinen kritischen Zustand darstellt, es sei denn, der Verlust ist signifikant. Der OVERFLOW-Fall bei r<0 fehlt komplett.
- **Normen & Abstimmungen**: Die Bedingung für CRITICAL basiert auf abs(diff)>=tolerance, ignoriert aber den Kontext von r=0 und diff>0 nicht korrekt. Der Testfall (10, -0.1) wird fälschlicherweise als STABLE klassifiziert.
- **Arbeitsteilung**: Die Logik trennt nicht explizit zwischen OVERFLOW, COLLAPSE, CRITICAL und STABLE basierend auf den spezifischen Projekt-Normen.
## Urteil
GEGENHYPOTHESE: Ihre Formel ignoriert die Schnittstelle zu start_ares1.ps1, da diese dynamische Differenzprüfungen erwartet und nicht nur starre Nullgrenzen. Zudem fehlt der kritische OVERFLOW-Check bei negativen Werten, was in der Mars-Sandbox einen Systemkollaps auslöst. Der Testfall (10, -0.1) wird fälschlicherweise als STABLE klassifiziert, da abs(-0.1) die Toleranzgrenze überschreitet und laut Projekt-Norm CRITICAL sein muss.