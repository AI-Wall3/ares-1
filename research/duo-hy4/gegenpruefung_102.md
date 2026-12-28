# Ares1 Gegenprüfung 102
## Prüfpunkte
- **Numerische Stabilität**: Die Bedingung 'sf == -2.5' ist bei Float-Rechnungen (R=0, P=-10) aufgrund von Rundungsfehlern (z.B. sf = -2.4999999999999998) fehleranfällig und verletzt die Norm der eindeutigen Zustandsdefinition.
- **Formelkonsistenz**: Die Formel sf=(R+P)/4.0 muss bei R=0, P=-10 exakt -2.5 ergeben; jede Abweichung triggert einen falschen Alarmzustand oder übersieht den Kollaps.
- **Zustandsdefinition**: Die Trennung in CRITICAL_LIMIT und ALARM_ROT ist redundant, da beide Work=0% auslösen und die Logik 'sf <= -2.5' für den Alarm ausreicht.
- **Ressourcen & Arbeitsteilung**: Negative P-Werte (Subtraktion) müssen explizit validiert werden, um zu verhindern, dass Ressourcenverluste nicht erkannt werden.
## Urteil
GEGENHYPOTHESE: Die Trennung von 'sf == -2.5' und 'sf < -2.5' ist mathematisch inkonsistent mit der Formel sf=(R+P)/4.0, da sie numerische Rundungsfehler bei Float-Operationen nicht berücksichtigt. Zudem fehlt die Validierung, dass negative P-Werte als Subtraktion wirken, wenn sie nicht explizit in der Formel als Addierer mit negativem Wert behandelt werden.