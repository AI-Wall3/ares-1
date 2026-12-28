# Ares1 Gegenprüfung 152
## Prüfpunkte
- **Schnittstelle zu start_ares1.ps1**: Die Dynamik der Ressourcendifferenz (diff) muss berücksichtigt werden, nicht nur r=0. Ein negativer diff bei r>0 sollte CRITICAL auslösen, nicht STABLE.
- **Speicherüberlauf bei r<0**: Negative Ressourcenwerte müssen explizit als OVERFLOW klassifiziert werden, unabhängig vom diff, um Systemkrisen zu vermeiden.
- **Projekt-Norm 'nur exakte Werte'**: Bei r=0 muss der Zustand strikt auf diff geprüft werden; diff>=0 darf nicht zu STABLE führen, wenn dies die Norm verletzt.
- **Testfall r=-1**: Muss zwingend als OVERFLOW klassifiziert werden.
## Urteil
GEGENHYPOTHESE: Die Logik ignoriert kritische Schnittstellen und Normen, was zu falschen Klassifikationen bei Ressourcenkrisen führt.