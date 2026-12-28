# Ares1 Gegenprüfung 149
## Prüfpunkte
- **Schnittstelle start_ares1.ps1**: Die Dynamik der Klassifizierung basiert auf 'r', 'diff' und 'tolerance', nicht nur auf starren Nullgrenzen. Negative Werte müssen explizit als OVERFLOW klassifiziert werden, unabhängig von diff.
- **Ressourcen & Krisen**: Der Testfall r=-1 muss als OVERFLOW klassifiziert werden, da negative Ressourcen immer kritisch sind und keinen Toleranzwert haben. Der Testfall r=0 mit diff<0 muss als COLLAPSE klassifiziert werden.
- **Normen & Arbeitsteilung**: Die Projekt-Norm 'nur exakte Werte' für r=0 wird ignoriert, wenn die Logik negative Ressourcen fälschlicherweise als OVERFLOW statt COLLAPSE markiert. Der Speicherüberlauf-Check bei negativen Werten fehlt in der Implementierung.
- **Krisenmanagement**: Die aktuelle Logik führt zu einem falschen COLLAPSE-Testfall für r<0, was einen Systemkollaps in der Mars-Sandbox auslöst.
## Urteil
GEGENHYPOTHESE: Ihre Logik ignoriert die Projekt-Norm 'nur exakte Werte' und überläuft negative Ressourcen fälschlicherweise als OVERFLOW statt COLLAPSE. Zudem fehlt der kritische Speicherüberlauf-Check bei negativen Werten, was zu einem Systemkollaps in der Mars-Sandbox führt. Die Korrektur lautet: Kollaps tritt nur bei r=0 UND diff<0 auf, OVERFLOW nur bei r<0 UND diff>=0 (oder explizit r<0), CRITICAL nur bei r>0 und diff<tolerance, STABLE sonst.
