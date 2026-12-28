# Ares1 Gegenprüfung 127
## Prüfpunkte
- **Normkonformität**: Die Regel 'nur exakte Werte lösen Kollaps' wird verletzt, da `workload == CRITICAL_LIMIT` zu COLLAPSE führt, während Abweichungen stabil bleiben. Dies widerspricht der geforderten Krisenmechanik.
- **Logische Inkonsistenz**: In modell_126.py wurde 'Exakt=Stabil' definiert, aber hypothese_127.md behauptet 'Exakt=Kollaps'. Diese Widersprüche sind für die Mars-Sandbox unzulässig.
- **Ressourcenstabilität**: Ein exakter Grenzwert sollte das System stabilisieren, nicht kollabieren lassen. Die aktuelle Logik macht die Kolonie anfällig für numerische Exaktheit statt Robustheit.
- **Schnittstelle zu start_ares1.ps1**: Das Skript muss sicherstellen, dass nur ungenaue Messwerte oder externe Störungen Kollaps auslösen, nicht exakte Berechnungen.
## Urteil
GEGENHYPOTHESE: Die Logik ist mathematisch und normativ inkorrekt. Sie invertiert die geforderte Krisenbedingung und widerspricht der eigenen Implementierung in modell_126.py.