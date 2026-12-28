# Ares1 Gegenprüfung 171
## Prüfpunkte
- **Schnittstelle start_ares1.ps1**: Die Logik ignoriert die dynamische Schnittstelle, indem sie Toleranzüberschreitungen bei r>0 als CRITICAL klassifiziert. In der Mars-Sandbox bedeutet eine Differenz von 0.1 bei Ressourcen=10 keinen kritischen Zustand, sondern einen stabilen Prozessschritt.
- **Ressourcen & Krisen**: Der Testfall (10, 0.9) wird fälschlicherweise als STABLE klassifiziert, da abs(0.1) die Toleranzgrenze von 0.05 überschreitet und laut Norm ein kritischer Zustand vorliegen sollte.
- **Normkonformität**: Die Projekt-Norm verlangt Kollaps nur bei r=0 UND diff<=0, CRITICAL nur bei r=0 UND diff>0. Ihre Logik ignoriert diese Bedingung für positive Ressourcenwerte.
## Urteil
GEGENHYPOTHESE: Die Logik ist mathematisch inkonsistent mit den definierten Projekt-Normen und der dynamischen Schnittstelle.