# Ares1 Gegenprüfung 105
## Prüfpunkte
- **Numerische Stabilität**: Die Bedingung `sf == -2.5` ist bei Float-Arithmetik (R+P)/4.0 mathematisch inkonsistent und führt zu falschen CRITICAL_LIMIT-Auslösungen durch Rundungsfehler.
- **Schnittstellenlogik**: Eine exakte Gleichheitsprüfung verletzt die Norm der eindeutigen Zustandsdefinition, da sie keine Toleranz für Floating Point Unstabilität zulässt.
- **Ressourcen & Arbeitsteilung**: Der Testfall R=0, P=-10 ist nicht reproduzierbar; kleine Änderungen in der Berechnung führen zu unterschiedlichen Ergebnissen, was die Ressourcensteuerung unzuverlässig macht.
- **Krisenmanagement**: Die Unterscheidung zwischen CRITICAL_LIMIT und ALARM_ROT basiert auf einem instabilen Grenzwert, was das Krisenprotokoll bei marginalen Ressourcendefiziten versagt.
## Urteil
GEGENHYPOTHESE: Ihre strikte Trennung ignoriert die numerische Realität der Mars-Kolonie-Sandbox. CRITICAL_LIMIT muss eine Toleranzprüfung `abs(sf - (-2.5)) < 1e-9` verwenden, um Rundungsfehler zu vermeiden, während ALARM_ROT bei strenger Ungleichheit bleibt.