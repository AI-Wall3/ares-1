# Ares1 Gegenprüfung 142
## Prüfpunkte
1. **Schnittstelle start_ares1.ps1**: Der Parameter 'is_critical' wird im Hauptcode nicht explizit übergeben, was bei dynamischen Ressourcenabfragen zu falschen Klassifizierungen führt.
2. **Speicherüberlauf**: Bei negativen Werten (r <= 0) fehlt eine Prüfung auf Speicherüberlauf, was in der Mars-Sandbox einen Systemkollaps auslöst.
3. **Ressourcenlogik**: Die Regel 'Nur Mangel löst Kollaps' ignoriert den Fall, dass Überschüsse (> required) mathematisch CRITICAL sein müssten, wenn sie über der Toleranzgrenze liegen.
## Urteil
Die Logik ist inkonsistent mit den Arbeitsteilungs-Normen des duo_server.py und ignoriert kritische Grenzfälle.