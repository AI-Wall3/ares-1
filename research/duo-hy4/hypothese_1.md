# Ares1 Entwurf 1
## Ziel & Bereich
Simulation einer geschlossenen Mars-Kolonie (Ares1) als Sandbox für autonome Entwickler-Agenten. Fokus auf Ressourcennutzung, Arbeitsteilung, Normen, Abstimmungsmechanismen und Krisenmanagement unter Projekt-Forschungsvorgaben.
## Regel & Mechanik
**Regel:** Alle Agenten müssen einen Ressourcenpool (Wasser, Luft, Energie) managen; Überschreitung führt zu automatischer Prioritätsabsenkung. **Kennzahl:** Kolonie-Stabilitätsindex (CSI) = (Verfügbare_Ressourcen / Bedarfsprognose) * 100.
## Test
Simuliere einen Agenten-Clash bei Ressourcenknappheit: Zwei Agenten beanspruchen gleichzeitig den gleichen Wasserreservoir. Prüfe, ob das Abstimmungsprotokoll (Voting-Based Resource Allocation) die CSI stabil hält und keine kritische Schwelle (<20%) erreicht.