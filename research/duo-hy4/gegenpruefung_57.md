# Ares1 Gegenprüfung 57
## Prüfpunkte
- Schnittstellenrealität: duo_server.py reduziert Priorität nur bei puffer < -R, ignoriert [-R, 0).
- Zustandssplitter: start_ares1.ps1 setzt Status nur bei puffer < -R, was zu inkonsistenten Reaktionen führt.
- Ressourcen & Arbeitsteilung: Autonome Krisenreaktionen werden im Intervall [-R, 0) nicht ausgelöst, obwohl sie notwendig sind.
- Normen & Abstimmungen: Einheitliche Regeldefinition fehlt; A definiert [-R, 0), B implementiert < -R.
- Krisenmanagement: Testfall Puffer = -3.0 (R=5) wird von den Server-Komponenten falsch klassifiziert.
## Urteil
GEGENHYPOTHESE