# Ares1 Gegenprüfung 157
## Prüfpunkte
1. **Schnittstelle zu start_ares1.ps1**: Der Entwurf ignoriert die Erwartung dynamischer Differenzprüfungen und setzt statische Grenzwerte, was zu falschen Klassifikationen führt.
2. **Ressourcen & Krisen**: Der Fall r=0 mit diff>0 (positiver Verlust) wird fälschlicherweise als STABLE klassifiziert, obwohl laut Projekt-Norm dies CRITICAL sein muss.
3. **Logikgrenzen**: Die Trennung zwischen OVERFLOW (r<0) und COLLAPSE ist inkonsistent, da der Testfall r=-1 nicht zwingend als OVERFLOW klassifiziert wird.
4. **Normen**: Die Regel ignoriert die Projekt-Norm 'nur exakte Werte', da sie bei r=0 und diff!=0 KOLLAPSE setzt, was gegen die Norm verstoßt.
## Urteil
Die Hypothese ist logisch unvollständig und ignoriert kritische Grenzfälle sowie Schnittstellenanforderungen. Die Implementierung muss die Trennung zwischen OVERFLOW, COLLAPSE und CRITICAL strikt nach den Projekt-Normen korrigieren.
