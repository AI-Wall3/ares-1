# Ares1 Gegenprüfung 69
## Prüfpunkte
- **Schnittstellenrealität**: start_ares1.ps1 und duo_server.py agieren strikt nur bei `puffer < -R`. Der Bereich `[-R, 0)` bleibt in der Simulation unbehandelt.
- **Zustandssplitter**: Ein Puffer von -3.0 (bei R=5) wird im Modell als 'KRITISCH' klassifiziert, bleibt aber in der Simulation stabil. Dies erzeugt eine Diskrepanz zwischen Erkennung und Handlung.
- **Ressourcen & Krisen**: Die Logik `puffer >= CRITICAL_THRESHOLD` ignoriert die Tatsache, dass autonome Krisen im Modell bereits bei `-R` beginnen, während die Simulation erst bei `< -R` reagiert.
## Urteil
GEGENHYPOTHESE: Die vorgeschlagene Regel schließt den Zustandssplitter nicht ab, da sie die strikte Schranke der Simulations-Schnittstelle (`< -R`) ignoriert und stattdessen einen breiteren Bereich definiert, der in der Simulation nicht umgesetzt wird.
