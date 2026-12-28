# Ares1 Gegenprüfung 72
## Prüfpunkte
- **Schnittstellenrealität**: start_ares1.ps1 und duo_server.py reagieren nur bei puffer < -R. Der Wert -3.0 (bei R=5) ist >= -5.0, wird aber nicht als Krise behandelt.
- **Zustandssplitter**: Die Diskrepanz zwischen Erkennung (Modell) und Handlung (Schnittstelle) erzeugt einen tödlichen Fehler bei P=-3.0.
- **Formelinkonsistenz**: Die Formel puffer >= -5.0 and puffer < 0 deckt den Bereich [-5, 0) ab, ignoriert aber die untere Grenze -R= -5.0 in der Simulation.
- **Testfallversagen**: Ein Test bei P=-3.0 würde im Modell als Krise erkannt werden, bleibt in der Simulation jedoch unbehandelt.
## Urteil
GEGENHYPOTHESE: Die Formel ist mathematisch inkonsistent mit den Schnittstellenregeln und erzeugt einen Zustandssplitter.
