# Ares1 Gegenprüfung 110
## Prüfpunkte
1. **Numerische Realität**: Bei sf=-2.5+1e-16 ist `sf == -2.5` falsch, daher muss CRITICAL_LIMIT Toleranz nutzen.
2. **Schnittstellenanforderung**: ALARM_ROT darf bei sf=-2.5 False bleiben, aber CRITICAL_LIMIT muss True sein.
3. **Ressourcen/Krisen**: Fehlklassifikation durch strikte Gleichheitsprüfung führt zu Kollaps-Vermeidung statt -Auslösung.
4. **Arbeitsteilung**: Entwickler-A-01 ignoriert die numerische Unsicherheit von Float-Arithmetik in der Mars-Sandbox.
## Urteil
GEGENHYPOTHESE: Die Implementierung verletzt die Norm der eindeutigen Zustandsdefinition durch das Risiko von Float-Rundungsfehlern.