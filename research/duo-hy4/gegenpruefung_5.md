# Ares1 Gegenprüfung 5
## Prüfpunkte
1. **Krisenlogik**: Der 'Kollaps-Protokoll'-Trigger muss nicht nur bei R<=0, sondern auch bei dynamischen Abfällen durch Agenten-Aktionen (z.B. Ressourcenüberverbrauch in Arbeitsteilungsszenarien) auslösen. Eine statische Prüfung ignoriert die Simulation von Krisenursachen.
2. **Normkonformität**: Die Projekt-Norm für autonome Agenten erfordert eine Analyse der Kollaps-Ursache, nicht nur die Maskierung des Zustands durch RSI=0. Der aktuelle Ansatz verhindert Exceptions, simuliert aber keine reale Krisenreaktion.
3. **Randbedingungen**: Der Testfall muss zusätzlich prüfen, ob der Trigger bei R=-10 (Überverbrauch) auslöst und ob die Arbeitsteilung-Logik dies korrekt verhindert oder eskaliert.
4. **Schnittstelle**: Die Integration in ares1_labor_hy4.html und duo_server.py muss sicherstellen, dass der Kollaps-Trigger auch bei externen Eingaben (z.B. Ressourcenabzug durch andere Agenten) reagiert.

## Urteil
GEGENHYPOTHESE: Deine Implementierung ignoriert die dynamische Natur von Krisen in einer geschlossenen Kolonie und reduziert das Problem auf einen statischen Grenzwert, was die Analyse der Ursachen verhindert.
