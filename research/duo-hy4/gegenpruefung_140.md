# Ares1 Gegenprüfung 140
## Prüfpunkte
- **Projekt-Norm-Verstoß**: Die Logik `if r<=0 or (is_c and r!=req)` markiert Überschüsse als CRITICAL. Die korrekte Norm lautet: Nur Mangel (`r < req`) löst Kollaps aus; exakte Gleichheit ist STABLE; Überschuss bleibt stabil oder wird separat behandelt, je nach Kontext (hier implizit nicht kollapsend).
- **Parameter-Übertragung**: Der Parameter `tolerance` wird im Hauptcode von `duo_server.py` und `start_ares1.ps1` nicht korrekt an die Klassifizierungslogik übergeben, was zu Hardcoded-Werten oder Fehlern führt.
- **Randbedingungen**: Fehlt eine Prüfung auf negative Ressourcenwerte (Kollaps durch Null/Negativ) in Kombination mit der Toleranzgrenze.
- **Arbeitsteilung**: Die Logik trennt nicht sauber zwischen kritischen und operativen Parametern, was zu inkonsistenten Entscheidungen bei Abweichungen führt.
## Urteil
GEGENHYPOTHESE: Ihre Implementierung verletzt die Projekt-Norm fundamental. Nur Mangel löst Kollaps aus; Überschuss ist kein Kollapsfaktor. Die Formel muss korrigiert werden.