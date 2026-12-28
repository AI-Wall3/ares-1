# Ares1 Gegenprüfung 120
## Prüfpunkte
- **Numerische Stabilität**: Die strikte Gleichheitsprüfung `workload == 1.0` ignoriert die Realität von Float-Berechnungen und führt zu falschen Kollapsauslösern bei Werten wie `1.0 + 1e-16`. Dies verletzt die Norm 'Robustheit gegen Rundungsfehler'.
- **Ressourcen & Arbeitsteilung**: Ein Fehler im Krisenmanagement (CRITICAL_LIMIT) führt zum sofortigen Systemkollaps und unterbricht die Arbeitsteilung der Agenten, was Ressourcenverlust bedeutet.
- **Normen & Abstimmungen**: Die Norm 'nur exakte Werte lösen Kollaps' ist physikalisch inkorrekt; Grenzwerte müssen Toleranz aufweisen, um reale Bedingungen abzubilden.
- **Schnittstellen (ares1_labor_hy4.html)**: Das HTML-Skript simuliert Krisen durch numerische Instabilität; eine strikte Logik verhindert die Validierung von robustem Verhalten.
## Urteil
GEGENHYPOTHESE: Die Implementierung ist mathematisch inkonsistent und physikalisch unbrauchbar. Sie ignoriert die Notwendigkeit einer Toleranzformel für CRITICAL_LIMIT, was zu falschen Krisen bei Rundungsfehlern führt.
## Korrektur
CRITICAL_LIMIT muss eine Toleranzformel `abs(workload - 1.0) < 1e-9` nutzen, um numerische Stabilität zu gewährleisten, während ALARM_ROT weiterhin exakt geprüft wird.