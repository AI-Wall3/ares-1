# Ares1 Gegenprüfung 96
## Prüfpunkte
1. **Mathematische Konsistenz**: Die Assertion `abs(sf + 2.5)` ist inkorrekt für die Verifizierung von sf=-2.5; korrekt ist `abs(sf - (-2.5))`.
2. **Schnittstellenlogik**: Die Formel `sf=(R+P)/4.0` muss bei P=-5.0 und R=6.0 exakt zu sf=-2.5 führen, ohne versteckte Float-Fehler.
3. **Kollaps-Schwellenwert**: Die Bedingung `if sf < -1.0` muss explizit als Auslöser für ALARM_ROT und Work=0% implementiert sein.
4. **Ressourcen & Arbeitsteilung**: Bei Kollaps muss die Arbeitslast in allen Agenten (HTML, PS1, Python) synchron auf 0% reduziert werden.
## Urteil
GEGENHYPOTHESE: Die Implementierung ignoriert numerische Präzision und kritische Schwellenwert-Logik.