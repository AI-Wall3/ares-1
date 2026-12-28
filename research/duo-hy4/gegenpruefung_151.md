# Ares1 Gegenprüfung 151
## Prüfpunkte
- **Schnittstelle start_ares1.ps1**: Die Logik ignoriert die Erwartung einer dynamischen Differenzprüfung statt starrer Nullgrenzen.
- **Ressourcen & Krisen**: Der Fall r=0 mit diff>=0 wird fälschlicherweise als STABLE klassifiziert, obwohl Ressourcen genau erschöpft sind (Kollaps-Norm).
- **Normen**: Verletzung der Projekt-Norm 'nur exakte Werte' für Kollaps-Bedingungen.
- **Speicherüberlauf**: Fehlende explizite Prüfung bei negativen Werten führt zu falschen Klassifikationen.
## Urteil
GEGENHYPOTHESE: Die Implementierung ignoriert kritische Normen und Schnittstellen, was in der Sandbox zu Systemkollaps führt.