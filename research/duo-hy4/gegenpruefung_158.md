# Ares1 Gegenprüfung 158
## Prüfpunkte
1. **Schnittstelle start_ares1.ps1**: Der Code ignoriert die Erwartung dynamischer Differenzprüfungen und implementiert statische Logik ohne Rückkopplungsschleife für Ressourcenflüsse.
2. **Ressourcen & Krisen**: Die Bedingung `r == 0 and diff > 0` als CRITICAL ist inkonsistent mit der Projekt-Norm, da ein positiver Diff-Wert bei Null-Ressourcen keinen Verlust darstellt, sondern einen Übertrag; nur `diff < 0` bei `r=0` löst Kollaps aus.
3. **Arbeitsteilung**: Die Trennung von OVERFLOW und COLLAPSE ist korrekt, aber die CRITICAL-Logik überlappt sich mit dem STABLE-Bereich für positive Differenzen unter Toleranz.
4. **Normen**: Die Regel "nur exakte Werte" wird falsch interpretiert; Projekt akzeptiert kleine Abweichungen (Toleranz), solange sie nicht den Kollaps bedrohen.
## Urteil
GEGENHYPOTHESE: Die Logik klassifiziert (10, 0.9) fälschlicherweise als CRITICAL, obwohl es STABLE sein muss, und ignoriert die dynamische Natur von start_ares1.ps1.