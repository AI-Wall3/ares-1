# ARES-1 HY10

Die [HY10-Sandbox](../../ares1_labor_hy10.html) erzeugt ihre eigenen Antworten aus dem Simulationslauf. Die [Laufprüfung](HY10-Laufpruefung.md) enthält den lokalen Startbefehl und die Ergebnisse von fünf Prüfläufen.

Architekturstand vom 2. Dezember 2026 für die Mars-Sandbox. Der Katalog umfasst 65 übermittelte Fragen und 13 gekennzeichnete Ableitungen aus den wissenschaftlichen Zusatzanforderungen.

- [HY10-Spezifikation](HY10-Spezifikation.md) mit 78 Antworten, Entscheidungskriterien, Quellen und Restrisiken.
- [Rechen- und Freigabenachweise](HY10-Nachweise.md) mit Standortdaten, Strahlungsanalogen, Stoffbilanzen, Entscheidungs- und Kontaminationsmatrizen, FMEA und Annahmenregister.
- [Maschinenlesbarer Rollenvertrag](Rollenvertrag.json) und [JSON Schema](Rollenvertrag.schema.json) mit 20 Aktionen.
- [Lastkurve](Lastkurve.csv), [MOLA-Profile](MOLA-Profile.json) und [Strahlungsanalog](Strahlungsanalog.csv) mit Recheneingaben oder Referenzwerten.
- [Prüflauf](HY10-Prueflauf.txt) und [Python-Referenzmodell](hy10_pruefen.py).

## Reproduzieren

Im HY10-Verzeichnis ausführen.

```powershell
python -B .\hy10_pruefen.py
Test-Json -LiteralPath .\Rollenvertrag.json -SchemaFile .\Rollenvertrag.schema.json
```

Das Python-Programm verwendet die Standardbibliothek und liest den bereits lokal archivierten, veröffentlichten Geant4-Datensatz über das belegte Auswerteskript im benachbarten HY9-Ordner. Der optionale Schalter `--archive` akzeptiert eine andere lokale Kopie desselben Datensatzes. Die Prüfroutine verifiziert die Archiv-Prüfsumme. Höhenprofile lassen sich mit `python -B .\hy10_mola.py` aus den gespeicherten Raster-Patches nachrechnen. `--refresh` ruft die veröffentlichten MOLA-Rohdaten ab und regeneriert die Profil-Datei.

Die Prüfung bezieht sich auf die dokumentierten Rechen- und Regelmodelle. A9, E46 und E47 legen die Nachweise für Geometrie, Hardware, Standort und Einsatzfreigabe fest.

