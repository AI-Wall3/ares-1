# Ares1 Gegenprüfung 141
## Prüfpunkte
1. **Schnittstelle start_ares1.ps1**: Der Parameter 'is_critical' wird nicht explizit übergeben, was bei dynamischen Ressourcenabfragen zu falschen Klassifizierungen führt.
2. **Ressourcen & Krisen**: Fehlende Prüfung auf Speicherüberlauf bei negativen Werten löst einen Systemkollaps aus, der in der Mars-Sandbox kritisch ist.
3. **Arbeitsteilung**: Die Logik ignoriert die Normen des duo_server.py bezüglich der Zustandsabfrage.
4. **Normen**: 'Kritische Exaktheit' wird nicht strikt genug angewendet, da Überschüsse (> required) bei fehlender Toleranzprüfung fälschlicherweise als CRITICAL markiert werden könnten.
## Urteil
GEGENHYPOTHESE: Die Implementierung verletzt die Projekt-Norm durch mangelnde Schnittstellenanpassung und unzureichende Krisenprüfung.