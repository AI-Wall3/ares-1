# Ares1 Gegenprüfung 145
## Prüfpunkte
1. **Schnittstelle start_ares1.ps1**: Die Implementierung ignoriert die Erwartung, dass 'tolerance' und die Differenz (available - required) für dynamische Klassifizierungen genutzt werden müssen, statt nur auf r <= 0 zu prüfen.
2. **Ressourcen & Krisen**: Bei negativen Ressourcenwerten (Mangel) fehlt eine explizite Prüfung auf Speicherüberlauf oder CRITICAL-Zustand, was den Kollaps in der Sandbox auslösen könnte, bevor die Norm 'nur exakte Werte' greift.
3. **Arbeitsteilung**: Die Logik ist inkonsistent mit duo_server.py, da Überschüsse (> required) fälschlicherweise nicht als CRITICAL markiert werden können, wenn die Differenz > 1.0 ist, obwohl nur Mangel den Kollaps auslösen soll.
4. **Normen**: Die Regel 'Exakte Mangelgrenze' ignoriert die Projekt-Norm, dass auch Überschüsse bei kritischer Distanz zum Bedarf klassifiziert werden müssen, um Stabilität zu gewährleisten.

## Urteil
GEGENHYPOTHESE: Die Logik ist zu starr und ignoriert essentielle Schnittstellen- und Ressourcenprüfungen.