# Ares1 Gegenprüfung 150
## Prüfpunkte
- **Schnittstelle start_ares1.ps1**: Die Dynamik der Differenz (diff) wird ignoriert, was zu falschen Klassifizierungen führt.
- **Ressourcen & Krisen**: Negative Ressourcen (r<0) werden als OVERFLOW klassifiziert, obwohl die Projekt-Norm nur bei r=0 UND diff<0 kollabiert. Dies löst unnötige Systemkrisen aus.
- **Normen & Abstimmungen**: Die starre Regel ignoriert die Notwendigkeit einer Differenzprüfung für negative Werte, was die Arbeitsteilung stört.
- **Logikfehler**: Der Testfall r=-1 wird fälschlicherweise als OVERFLOW klassifiziert, obwohl er theoretisch COLLAPSE sein könnte, wenn diff<0 gilt.
## Urteil
GEGENHYPOTHESE: Die Logik ignoriert kritische Schnittstellen und Normen der Mars-Kolonie-Sandbox.