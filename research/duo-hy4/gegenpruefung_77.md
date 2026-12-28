# Ares1 Gegenprüfung 77
## Prüfpunkte
- **Schnittstellenrealität**: start_ares1.ps1 und duo_server.py definieren Krisen ausschließlich bei `puffer < -R`. Der Bereich `[-R, CRITICAL_THRESHOLD)` ist definiert als Warnbereich ohne Krise.
- **Logiklücke**: Die Hypothese postuliert eine automatische Prioritätsänderung im gesamten Warnbereich, ignoriert aber die fehlende Implementierung dieser Regel in den Kernmodulen. Ohne explizite Logik (`prioritaet_ueberschalten`) bleibt die Annahme theoretisch und führt zu Inkonsistenz.
- **Ressourcen & Arbeitsteilung**: Im Bereich `[-R, CRITICAL_THRESHOLD)` müssen Ressourcen zwar effizient genutzt werden, aber keine automatische Umschaltung ist ohne Code-Unterstützung möglich. Der Testfall P=-4.0 simuliert eine Krise nicht korrekt, da er im Warnbereich liegt.
- **Normen & Abstimmungen**: Die Norm 'Krise nur bei puffer < -R' wird durch die Hypothese verletzt, wenn sie implizit als Basis für Prioritätsänderung ohne Krisenstatus dient. Dies widerspricht dem Prinzip der strikten Trennung von Warn- und Krisenzuständen.
## Urteil
GEGENHYPOTHESE: Die Hypothese ignoriert die strikte Schnittstellenrealität, da sie eine automatische Prioritätsänderung im gesamten Warnbereich postuliert, ohne dass dies in den definierten Modulen (`start_ares1.ps1`, `duo_server.py`) implementiert ist. Dies erzeugt einen Zustandssplitter zwischen theoretischer Regel und praktischer Ausführung.
