# ARES-1

Browser-Simulation einer geschlossenen Mars-Kolonie mit autonomen Agenten, dazu ein eigenständiger Generator für isometrische Gebäude. Untersucht werden Ressourcen, Arbeitsteilung, Normen, Abstimmungen und Krisen. Zwei lokale Sprachmodelle können als Duo Pläne vorschlagen und gegenprüfen.

Aktueller Stand: **HY10** (Dezember 2026). Oberfläche und Dokumentation sind deutsch.

**English:** ARES-1 is a browser simulation of a closed Mars colony with autonomous agents. It includes a standalone isometric building sprite generator for browser games: one JavaScript file, no dependencies, 31 building and path types, PNG export. [Try it in your browser](https://ai-wall3.github.io/ares-1/asset_preview.html). The rest of the documentation is in German.

## Für Spieleentwickler: der Asset-Generator

[![Galerie des Asset-Generators mit Habitat, Gewächshaus, Solarfeld und weiteren Gebäuden](docs/images/asset-generator.png)](https://ai-wall3.github.io/ares-1/asset_preview.html)

**[Galerie im Browser öffnen](https://ai-wall3.github.io/ares-1/asset_preview.html)**, Gebäude einstellen, PNG laden. `mars_asset_generator.js` funktioniert ohne die Simulation. Einbau in ein eigenes Spiel: [docs/asset-generator.md](docs/asset-generator.md).

## Simulation starten

Zum Reinschauen: [Simulation im Browser](https://ai-wall3.github.io/ares-1/ares1_labor_hy10.html), ohne Sprachmodelle. Lokal:

Voraussetzung ist Python 3.10 oder neuer. Der Code nutzt nur die Standardbibliothek.

```
python serve_hy10.py
```

Danach http://127.0.0.1:8090/ öffnen. So läuft die Simulation ohne Sprachmodelle. **HY10-Fragen auswerten** erstellt aus dem laufenden Stand einen Bericht zu 78 Forschungsfragen.

Mit Duo und Labormodulen, unter Windows:

```powershell
.\start_ares1.ps1
```

Das Skript startet `duo_server.py` auf Port 8080. Es braucht Node.js für die Syntaxprüfung der Labormodule und [Ollama](https://ollama.com) mit zwei Modellen, voreingestellt sind `qwen2.5-coder:7b` und `qwen2.5-coder:1.5b`.

## Bekannte Fehler

Der [Drucklauf vom 3. Dezember 2026](research/HY10/HY10-Drucklauf.md) hat Fehler gezeigt, die in HY10 noch enthalten sind:

- Eine Freigabe der Erde bleibt gültig, auch wenn sich die Lage danach verschlechtert.
- Ein Solarpark wird gebaut, bevor die abschließende Prüfung entschieden ist.
- Nach einem Reaktorausfall läuft die Wasserextraktion weiter.
- In langen Läufen geht das Baumaterial aus, danach gibt es keine einsatzfähigen Werkzeuge mehr.
- Nach dem Laden eines gespeicherten Stands weicht der weitere Verlauf vom durchlaufenden Original ab.

Geplante Korrekturen: [HY11-Updateplan](research/HY10/HY11-Updateplan.md).

## Tests

```
node tests/test_ares1_hy10.cjs
node tests/test_ares1_hy9_duo.cjs
python -m unittest tests.test_duo_server -v
cd research/HY10 && python hy10_pruefen.py
```

## Sicherheit

- Beide Server binden nur an `127.0.0.1`. Nicht ins Netz stellen: Es gibt keine Anmeldung, und `duo_server.py` liefert den ganzen Projektordner aus.
- `-Run` beziehungsweise `--run` führt von Modellen erzeugten Python-Code lokal aus. Das AST-Gate davor ist keine Sicherheitsgrenze.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `mars_asset_generator.js`, `asset_preview.html`, `archetypen.json`, `blueprints/` | Asset-Generator |
| `mars_citizen_sprites.*` | Bewohner-Sprites |
| `ares1_labor_hy10.*` | Oberfläche und Simulation |
| `ares1_hy10_catalogue.js`, `ares1_hy10_questions.js` | Forschungsfragen und Auswertung |
| `ares1_hy9_mission.js` | Energie, Stoffbilanzen, Störfälle, Fracht |
| `ares1_hy9_duo_node.cjs` | Duo als getrennte Prozesse |
| `ares1_hy6_colony.js`, `ares1_hy7_map.js`, `ares1_labor_hy6.css`, `ares1_labor_hy9.css` | Von HY10 weiter genutzte Bausteine |
| `serve_hy10.py`, `duo_server.py` | Lokale Server |
| `docs/` | Generator, Architektur, Modulvertrag, Testberichte. Teils zu HY5 und HY6 geschrieben |
| `research/` | Forschungsunterlagen und Rohdaten |

## Forschungsunterlagen

- `research/HY10/`: [Spezifikation](research/HY10/HY10-Spezifikation.md), [Nachweise](research/HY10/HY10-Nachweise.md), Prüfläufe, Drucklauf mit Messdaten und Plan für HY11.
- `research/HY9/`: Abnahme, wissenschaftliche Grundlagen und Messdaten der Vorversion.
- `research/duo-hy4/`: Hypothesen, Gegenprüfungen, Modelle und Nachrechnungen aus dem Modelldialog, dazu `forschung_log.md` und `formeln.md`.
- `research/duo-hy5/`: spätere Duo-Runde und Labormodule.
- `research/laeufe/`: Export eines HY7-Laufs, Seed 2026, Sol 463.

**Einordnung:** Die Raten der Simulation sind Modellannahmen. Daraus folgt keine Aussage zur Eignung realer Habitate. Die Duo-Texte sind ungeprüfte Ausgaben von Sprachmodellen und keine Forschungsergebnisse. Einige der Duo-Skripte laufen nicht.

**Nachträglich geändert:**

- Vier Dateien in `duo-hy4` enthielten statt eines Beitrags nur eine Kopie der HY4-Seite und fehlen deshalb (`modell_1.py`, `modell_2.py`, `hypothese_3.md`, `gegenpruefung_3.md`). Dieselbe Kopie wurde aus den beiden Protokollen entfernt und `duo_context_digest.json` danach neu erzeugt.
- Lokale Pfade sind durch `<projekt>` und `<temp>` ersetzt.
- In `ares1_labor_hy10.*` wurden nach den Prüfläufen einige Begriffe angepasst, zum Beispiel „Inventar“ zu „Ressourcenbestand“. Prüfsummen in den Messdaten beziehen sich auf den Stand davor.
- **Fiktiver Auftrag:** Den Modellen wurde im Prompt ein erfundener Forschungsauftrag eines realen Raumfahrtunternehmens genannt, damit sie sachlich bleiben. Einen solchen Auftrag oder eine Verbindung zu dem Unternehmen gab es nie. Der Firmenname ist in den Rohdaten durch „Projekt“ ersetzt, zum Beispiel „Projekt-Norm“.

## Verwandte Arbeiten

- [Project Sid: Many-agent simulations toward AI civilization](https://arxiv.org/abs/2411.00114)
- [Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/abs/2304.03442)

## Lizenz

- **Code:** [Apache-2.0](LICENSE). Das gilt für alles, was unten nicht genannt ist, auch für den Asset-Generator.
- **Texte, Daten und Grafiken:** [CC BY 4.0](LICENSE-CC-BY-4.0.txt). Das gilt für `docs/`, `research/`, `README.md`, `mars_citizen_sprites.*`, `archetypen.json`, `sandbox-startlayout.json` und `blueprints/`.
- **Mit dem Generator erzeugte Bilder** darfst du frei verwenden, auch kommerziell und ohne Namensnennung.

Fremdes Material, nicht von den Projektlizenzen erfasst:

- `ares1_hy9_panorama.jpg`: Vera Rubin Ridge, NASA/JPL-Caltech/MSSS.
- `research/HY9/references/zhang-guo-zenodo-5953666.tar`: Strahlungsdaten von Zhang und Guo, [Zenodo 5953666](https://doi.org/10.5281/zenodo.5953666), CC BY 4.0.
- Höhendaten in `research/HY10/MOLA-Profile.json`: MGS MOLA, NASA Planetary Data System.

Sprites und Asset-Generator sind eigene Arbeiten des Projekts. Copyright 2026 AI-Wall3.
