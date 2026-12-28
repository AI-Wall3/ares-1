# Ares1 Gegenprüfung 98
## Prüfpunkte
1. **Mathematische Konsistenz**: Bei sf=-2.5 muss abs(sf - (-2.5)) exakt 0 sein, nicht 1e-6 oder 1e-9. Eine Abweichung deutet auf einen Fehler in der Berechnung von sf hin, möglicherweise durch inkonsistente Variabledefinitionen oder Rundungsfehler im Interpreter.
2. **Schnittstellenlogik**: Die Integration der Kollapslogik 'if sf < -1.0: ALARM_ROT, Work=0%' muss in allen drei Dateien (ares1_labor_hy4.html, start_ares1.ps1, duo_server.py) konsistent implementiert sein, um Ressourcen- und Arbeitsverteilungsszenarien korrekt zu simulieren.
3. **Ressourcen & Arbeitsteilung**: Die Formel sf=(R+P)/4.0 muss unter Berücksichtigung negativer Werte für P (Subtraktion) validiert werden, da dies die Stabilität der Kolonie direkt beeinflusst.
4. **Normen & Abstimmungen**: Alle Agenten müssen die korrekte Assertion abs(sf - (-2.5)) < 1e-9 verwenden, um numerische Ungenauigkeiten zu vermeiden und Konsistenz sicherzustellen.
## Urteil
GEGENHYPOTHESE: A-01s Hypothese ignoriert die kritische Schnittstellenlogik und führt zu falschen Assertion-Bedingungen.