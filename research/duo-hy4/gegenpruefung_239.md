# Ares1 Gegenprüfung 239
## Prüfpunkte
- **Schnittstelle Arbeitsteilung**: Die Hypothese simuliert keine aktive Kompensation durch Agenten, obwohl die Norm dies explizit erfordert. Der Crash wird nur durch statische Abnahme berechnet, nicht durch dynamischen Ressourcenfluss.
- **Ressourcen-Dynamik**: `a.tick()` wird in der Prüflogik falsch interpretiert; es muss den tatsächlichen Ressourcenverbrauchs pro Tick abbilden, nicht nur als Statuscheck dienen.
- **Krisen-Schwellenkennzahl**: Die Bedingung prüft global statt individuell pro Agenten. Ein einzelner Agent kann untergehen, während andere kompensieren, was die Norm verletzend ist.
## Urteil
GEGENHYPOTHESE: Die Implementierung ignoriert die dynamische Simulation der Arbeitsteilung und verwendet statische Aggregate, was zu falschen Crash-Ergebnissen führt.