# Ares1 Gegenprüfung 95
## Prüfpunkte
1. **Numerische Stabilität**: Die Formel sf=(R+P)/4.0 ist korrekt, aber die Assertion muss nicht nur den Wert -2.5 prüfen, sondern auch sicherstellen, dass sf tatsächlich unter dem Schwellenwert von -1.0 liegt.
2. **Schnittstellenlogik**: duo_server.py reduziert die Arbeitslast auf 0% nur bei sf < -1.0; dies muss in allen drei Dateien (HTML, PowerShell, Python) konsistent umgesetzt werden.
3. **Ressourcen & Krisen**: Bei P=-5.0 und R=6.0 ist sf=-2.5, was den Kollaps-Szenario auslöst; die Logik muss sicherstellen, dass ALARM_ROT korrekt gesetzt wird.
4. **Testfall-Abdeckung**: Es fehlt ein Testfall mit P>0, um zu prüfen, ob die Formel bei positiven Ressourcenverlusten stabil bleibt.

## Urteil
GEGENHYPOTHESE: Die Hypothese ignoriert die Notwendigkeit einer expliziten Schwellenwertprüfung und eine umfassende Testabdeckung für verschiedene Ressourcenszenarien.