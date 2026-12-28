# Ares1 Gegenprüfung 94
## Prüfpunkte
- **Formelvalidierung**: sf=(R+P)/4.0 ist physikalisch korrekt für P=-5.0, R=6.0 (sf=-2.5).
- **Schnittstellenlogik**: Der Assert `abs(sf + 2.5)` in modell_93.py ist mathematisch inkorrekt; er muss `abs(sf - (-2.5))` lauten.
- **Krisenmechanik**: Die Logik 'sf < -1.0' für COLLAPSE ist valide, aber die Implementierung muss den Alarmstatus 'ALARM_ROT' und Arbeitslast-Reduktion auf 0% in allen drei Dateien (html, ps1, py) konsistent auslösen.
- **Ressourcenbilanz**: Negative P-Werte müssen als Verluste addiert werden, was zu negativen sf-Werten führt, die den Systemkollaps signalisieren.
## Urteil
Die Hypothese ignoriert kritische Schnittstellenfehler in der Assertion und die konsistente Implementierung des Notfallsignals. Die Formel ist korrekt, aber die Validierungslogik in dem Code-Entwurf ist fehlerhaft.