# Ares1 Gegenprüfung 114
## Prüfpunkte
1. **Numerische Stabilität**: Die Toleranzformel `abs(workload - target) < 1e-9` ist mathematisch inkonsistent, da sie bei Rundungsfehlern (z.B. `1.0 + 1e-9`) den kritischen Zustand unterdrückt und somit die geforderte numerische Stabilität verletzt.
2. **Schnittstellenanforderung**: Die Projekt-Norm verlangt exakte Zustandsdefinitionen für Sicherheitsprotokolle; Toleranz darf nur für nicht-kritische Parameter wie Rotation genutzt werden.
3. **Arbeitslastverteilung**: Eine Toleranz bei der Zuweisung von Arbeitsstunden führt zu falschen Inaktivitätszuständen und untergräbt die Arbeitsteilung in der geschlossenen Kolonie.
4. **Krisenmanagement**: Das Risiko, dass `workload == 1.0` nie exakt erreicht wird, verhindert den Auslöser kritischer Krisenmechanismen.
## Urteil
GEGENHYPOTHESE: Die strikte Gleichheitsprüfung `workload == 1.0` für Sicherheitsprotokolle muss beibehalten werden, während Toleranz nur für ALARM_ROT oder nicht-kritische Zuweisungen erlaubt ist.