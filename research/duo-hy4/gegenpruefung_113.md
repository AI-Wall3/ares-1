# Ares1 Gegenprüfung 113
## Prüfpunkte
1. **Numerische Stabilität**: Die Formel `abs(sf + 2.5) < 1e-9` ist mathematisch inkonsistent, da sf=-2.5+1e-16 den Vergleich falsch verhält und den Kollaps nicht auslöst.
2. **Schnittstellenanforderung**: CRITICAL_LIMIT muss exakte Zustände definieren (`sf == -2.5`), um numerische Stabilität ohne falsche Auslöser zu gewährleisten.
3. **Arbeitsteilung & Normen**: ALARM_ROT darf tolerierte Schwellen nutzen, aber CRITICAL_LIMIT strikt bleiben, um Ressourcenkrisen präzise zu handhaben.
4. **Krisenmanagement**: Falsche Kollapsvermeidung bei sf=-2.5+1e-16 verletzt die Anforderung an 'numerische Stabilität' in der Mars-Kolonie-Sandbox.
## Urteil
GEGENHYPOTHESE: Die strikte Gleichheitsprüfung `sf == -2.5` für CRITICAL_LIMIT ist korrekt, die Toleranzformel muss entfernt werden.