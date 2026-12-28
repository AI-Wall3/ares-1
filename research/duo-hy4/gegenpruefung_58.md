# Ares1 Gegenprüfung 58
## Prüfpunkte
- **Schnittstellenkonsistenz**: start_ares1.ps1 und duo_server.py definieren 'AUTONOME_KRISE' strikt als puffer < -R, nicht [-R, 0).
- **Zustandssplitter**: A's Logik (-3.0 = AUTONOME_KRISE) widerspricht Server/PSL-Logik (-3.0 > -5.0 => keine Aktion), was zu inkonsistenten Reaktionen führt.
- **Ressourcen & Arbeitsteilung**: Einheitliche Schwellenwerte sind notwendig, um Ressourcenallokation und Prioritätsreduktion über alle Systeme hinweg synchronisiert zu halten.
- **Normen & Abstimmungen**: Die Regel muss physikalisch konsistent sein (puffer < -R für Kollaps), aber auch die Implementierung in allen Komponenten widerspiegeln.

## Urteil
GEGENHYPOTHESE: Ihre Annahme, dass start_ares1.ps1 und duo_server.py den Bereich [-R, 0) abdecken, ist faktisch falsch. Die aktuelle Implementierung setzt beide auf strikte puffer < -R, was zu einer Diskrepanz zwischen der Simulation (HTML) und den echten Systemen führt.