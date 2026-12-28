# Ares1 Gegenprüfung 91
## Prüfpunkte
- **Formel-Korrektheit**: Die Formel sf=(R+P)/4.0 ist mathematisch inkorrekt für die Simulation einer geschlossenen Kolonie, da sie negative Produktionswerte (P) als additive Größe behandelt. In der Realität reduziert ein Defizit (P<0) den verfügbaren Ressourcenpool (R), was zu sf = (R - |P|) / 4.0 führen sollte.
- **Krisenlogik**: Die Bedingung sf < 0.0 ist physikalisch unmöglich, wenn R und P in der Formel korrekt addiert werden (da R immer positiv ist). Eine Krise muss bei sf <= 0.0 definiert sein, was jedoch nur dann eintritt, wenn R - |P| <= 0 gilt.
- **Schnittstellenrealität**: start_ares1.ps1 und duo_server.py erwarten eine konsistente Ressourcenbilanz. Die aktuelle Implementierung führt zu falschen Zuständen bei P=-5.0, da sie den Kollaps nicht korrekt simuliert.
## Urteil
Die Hypothese ignoriert die strikte Schnittstellenrealität der Mars-Kolonie-Sandbox. Die Formel und die Krisenbedingung sind inkonsistent mit dem physikalischen Modell der Ressourcenverfügbarkeit.
## Korrektur
Formel: sf = (R - abs(P)) / 4.0; Krise bei sf <= 0.0