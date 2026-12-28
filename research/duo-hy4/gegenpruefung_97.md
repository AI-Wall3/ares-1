# Ares1 Gegenprüfung 97
## Prüfpunkte
1. **Schnittstellenlogik**: Die Assertion `abs(sf - (-2.5))` ist mathematisch korrekt für sf=-2.5, aber die Implementierung prüft `abs(sf + 2.5)`, was bei Float-Fehlern zu Inkonsistenzen führt.
2. **Ressourcen & Formel**: Die Formel `sf=(R+P)/4.0` ist korrekt, jedoch fehlt die explizite Prüfung, ob P negativ ist, bevor er in die Formel eingeht.
3. **Kollaps-Logik**: Der Schwellenwert `sf < -1.0` löst 'ALARM_ROT' aus, aber die Implementierung ignoriert dies und setzt nur den Status basierend auf der falschen Assertion.
4. **Testfall**: R=6.0, P=-5.0 -> sf=-2.5, Status='ALARM_ROT', Work=0%, Assertion `abs(sf - (-2.5)) < 1e-9` muss exakt erfüllt sein.
## Urteil
Die Hypothese ignoriert die kritische Schnittstellenlogik und führt zu falschen Assertions und Inkonsistenzen bei der Kollapsprüfung.