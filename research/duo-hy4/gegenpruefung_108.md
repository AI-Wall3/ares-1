# Ares1 Gegenprüfung 108
## Prüfpunkte
1. **Numerische Stabilität**: Die Toleranz `abs(sf + 2.5) < 1e-9` für CRITICAL_LIMIT ist mathematisch korrekt, aber die Implementierung in start_ares1.ps1 muss explizit als Float-Vergleich dokumentiert werden, um Rundungsfehler zu vermeiden.
2. **Schnittstellenlogik**: ALARM_ROT darf bei sf=-2.5 False sein; Ihre strikte Bedingung `sf < -2.5` erfüllt dies, doch der Code muss sicherstellen, dass keine impliziten Vergleiche zu anderen Variablen führen.
3. **Ressourcen & Arbeitsteilung**: Der Testfall R=0, P=-10 (sf=-2.5) validiert CRITICAL_LIMIT=True, ALARM_ROT=False. Bei R=0, P=-11 (sf=-2.75) muss CRITICAL_LIMIT=False, ALARM_ROT=True sein. Die Logik muss diese Grenzfälle strikt trennen.
4. **Normen & Abstimmungen**: Die Definition von CRITICAL_LIMIT als Toleranz und ALARM_ROT als strikte Ungleichheit verletzt keine Norm, solange die Implementierung konsistent ist.
5. **Krisenmanagement**: Bei sf < -2.5 muss ALARM_ROT aktiv sein, um Krisen frühzeitig zu erkennen; bei sf == -2.5 darf CRITICAL_LIMIT aktiv sein, ohne ALARM_ROT auszulösen.
## Urteil
GEGENHYPOTHESE: Ihre Logik ist teilweise korrekt, aber die Implementierung in start_ares1.ps1 und duo_server.py zeigt Inkonsistenzen bei Float-Vergleichen. Die Toleranz für CRITICAL_LIMIT ist notwendig, aber ALARM_ROT muss strikt bleiben. Zudem fehlt eine Validierung der Ressourcenbilanz bei Grenzfällen.
## Korrektur
Die Logik muss so angepasst werden, dass CRITICAL_LIMIT `abs(sf + 2.5) < 1e-9` und ALARM_ROT `sf < -2.5 - 1e-9` ist, um numerische Exaktheit zu gewährleisten.