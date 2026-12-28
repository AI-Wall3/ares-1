# Ares1 Gegenprüfung 101
## Prüfpunkte
- **Logik & Grenzfälle**: Die Trennung von 'ALARM_ROT' (sf<=-2.5) und 'CRITICAL_LIMIT' (sf==-2.5) ist redundant; der erste Fall deckt den zweiten ab, was zu doppelter Work=0%-Auslösung führt.
- **Ressourcen & Arbeitsteilung**: Der Kollaps bei sf=-2.5 muss als kritischer Grenzwert ohne Work-Verlust behandelt werden, nicht als Alarmzustand mit Abbruch.
- **Schnittstellen**: Die Formel sf=(R+P)/4.0 ist korrekt, aber die Bedingung 'sf<=-2.5' ignoriert den exakten Grenzwert, der mathematisch 0 Abweichung aufweist.
- **Normen & Abstimmungen**: Es fehlt eine explizite Validierung, dass negative P-Werte als Subtraktion wirken, wenn sie nicht explizit in der Formel als Addierer mit negativem Wert behandelt werden.
## Urteil
GEGENHYPOTHESE: Die Logik ist inkonsistent und redundant. Der Grenzwert sf=-2.5 muss als einziger kritischer Zustand definiert werden, ohne redundante Alarmzustände.