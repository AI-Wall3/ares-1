# Ares1 Gegenprüfung 100
## Prüfpunkte
1. **Mathematische Konsistenz**: Die Formel sf=(R+P)/4.0 ist korrekt, aber der Assert prüft abs(sf - (-2.5)) < 1e-9, was bei sf=-2.5 exakt 0 ergibt und niemals fehlschlagen kann. Der Testfehler liegt nicht in der Formel, sondern in der Interpretation des Float-Fehlers.
2. **Grenzwertlogik**: Der Trigger 'if sf < -2.0' ist zu streng und ignoriert den kritischen Grenzwert bei sf=-2.5, der mathematisch exakt 0 Abweichung aufweist. Die Bedingung sollte 'sf <= -2.5' sein, um den Kollaps korrekt auszulösen.
3. **Ressourcen & Arbeitsteilung**: Negative P-Werte wirken als Subtraktion, aber die Logik ignoriert dies, wenn sie nicht explizit in der Formel als Addierer mit negativem Wert behandelt werden. Die Validierung fehlt.
4. **Schnittstellen**: Der Assert in modell_98.py prüft mathematisch exakt 0, während Ihr Kollaps-Trigger bei sf < -2.0 liegt. Dies ist inkonsistent.
## Urteil
GEGENHYPOTHESE: Ihre Implementierung ignoriert die kritische Schnittstellenlogik und führt zu falschen Ergebnissen.