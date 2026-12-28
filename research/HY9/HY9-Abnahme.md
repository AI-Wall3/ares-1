# ARES-1 HY9 · Releaseabnahme

Stand 2. Dezember 2026. Abgenommen wird das lokale, portable Simulationsrelease mit Missionskonsole, Vergleichsläufen und reproduzierbaren Forschungsdaten. Das Standardprofil beginnt mit 100 Bewohnern. Die Referenzstation nutzt sechs Personen, vier Stromblöcke zu je 10 kWe, 18 kW PV-Nennleistung und 48 kWh modellierten Batteriespeicher.

## Vergleich der Kolonieläufe

| Seed | HY8 am Laufende | HY9 am Laufende | Erdlieferungen in HY9 |
|---|---:|---:|---:|
| 2026 | 18 bei Sol 463 | 100 bei Sol 463 | 0 |
| 9274 | 23 bei Sol 463 | 100 bei Sol 463 | 0 |
| 3215 | 0 bei Sol 442 | 100 bei Sol 463 | 0 |

Jeder Lauf startete mit 100 Personen. Die Läufe nutzen die jeweilige deterministische Kolonielogik. HY9 bezieht vorgelagerte, endliche Eis- und Nährstoffvorräte ein. Es gab in den drei HY9-Läufen keine ungedeckte angeforderte Wasser-, Sauerstoff- oder Nahrungsmenge. Bei Seed 2026 ist das allgemeine Wartungsmaterial am Ende aufgebraucht. Die fortlaufende Messung des Materie- und Energieabschlusses ergab über alle Läufe maximale numerische Restfehler von etwa 8,0 × 10⁻¹³ kg und 5,7 × 10⁻¹⁴ kWh. Daten nach Seed [2026](campaign-2026.json), [9274](campaign-9274.json) und [3215](campaign-3215.json).

## Missionsszenarien und Bewohner

| Abnahme | Ergebnis |
|---|---|
| 25 Sols bei 8 % PV und Ausfall eines Energieblocks | 6/6 Personen. Rund 704 kWh nachrangige Last abgeworfen. Versorgung der tatsächlich angeforderten Rationen vollständig. Die Kolonie reduzierte Rationen zeitweise. Anzeige über die Bedienelemente 40 → 30 → 40 kWe. |
| Beide Prozesslinien abgeschaltet, Tankvorrat auf höchstens vier Sols begrenzt | 6,864 kg Wasser, 4,652 kg O₂ und 1,303 kg Nahrung ungedeckt. Bis Sol 6 fallen alle sechs simulierten Bewohner aus. |
| Rissalarm bei 24 Minuten einfacher Lichtlaufzeit | Deimos isoliert bei Minute 0. Phobos meldet bei Minute 6. Bei Minute 48 bleibt der Abschnitt isoliert. Mit sofortiger Bearbeitung auf der Erde trifft die Freigabe frühestens bei Minute 54 ein. In der klickbaren Vorführung sendet der Bediener die Erdantwort bei Minute 48, die Freigabe trifft bei Minute 72 ein. Öffnung nach zwei Prüfbestätigungen und Buchung von 30 kg Material. |
| Ablaufprüfung der Freigaben | 63 Zeitpläne für 21 einfache Signallaufzeiten, 5.733 Zustandsprüfungen, 137.592 geprüfte Nachweis-Kombinationen und 42 verworfene, zeitlich manipulierte Warteschlangen. Gültige Zwischenzustände wurden aus gespeicherten Zuständen wiederhergestellt. |
| Aufgaben der Bewohner | Standardfragen bleiben an die Aufgabe gebunden. Werkzeuge werden lokal versorgt. Doppelte PV-Anfragen werden zusammengeführt. Baukontingent und Forschungsevidenz begrenzen die Erweiterung. |
| Erdlogistik | Keine Routineflüge. Forschungsauftrag nach vollständiger Staubprobe mit Kontroll-Sols. Freigegebenes Kit startet an Sol 6, kommt an Sol 211 an und wird beim Einbau verbucht. Ein separater Notfalltest zeigt bei rund 33 Sols Reservereichweite eine Transferzeit von 205 Sols. Die Versorgungslücke vor der Ankunft ist im Ereignislog sichtbar. |
| Gebietsschutz und Bio-Regler | Sonderregionen bleiben gesperrt. Der simulierte Kontaktversuch am Eisanalog erfordert getrennte Routen und Nachweis. Die Rückfahrt in den sauberen Abschnitt wird nach Kontakt blockiert. Im Driftmodell meldet Phobos an Sol 54 sinkende Produktivität. Stellbefehle liegen beim Bio-Controller. |
| Duo-Freigabe in zwei Prozessen | Ausfall von Phobos blockiert den Commit. Voten überstehen Neustarts. Phobos übernimmt den Zustand erst mit der Buchungsbestätigung. Deimos bucht 30 kg genau einmal. Alte Freigaben greifen auch bei gleicher Revision des neuen Vorfalls nicht. |
| Duo mit lokalen Modellen | Vier echte Antworten von lokalen Qwen2.5-Coder-Modellen in zwei Größen. Der Lauf erreicht die vierte Stufe. Die Berechtigungen liegen beim Missionscontroller. |
| Übernahme eines HY8-Speicherstands | Vorhandener lokaler Seed-2026-Speicherstand importiert, in HY9 exportiert und erneut eingelesen. Der private Rohstand liegt außerhalb des Pakets. |

Vollständige Szenarioergebnisse und Zustandsübergänge enthält [audit.json](audit.json). Die Lastkurve liegt als [CSV](load-curve-6-crew.csv) und [Grafik](load-curve-6-crew.png) bei. Die Prozessnachweise und Dialogantworten stehen in [duo-processes.json](duo-processes.json) und [ollama-duo.json](ollama-duo.json). Die wissenschaftlichen Annahmen, die Entscheidungsmatrix und offenen Nachweise stehen in der [wissenschaftlichen Dokumentation](HY9-Wissenschaft.md).

## Prüfverfahren

Node.js 26.13.1 und Python 3.15.2 wurden am Entwicklungsrechner verwendet. Die JavaScript-Dateien wurden mit `node --check` geprüft. Der Befehl `node tests/test_ares1_hy9.cjs --evidence audit.json ares1_seed2026_sol164.json` bestand im Projekt 12 Prüfgruppen inklusive Altstandmigration. Die Suite durchläuft Missionsereignisse, Bedienelemente und JSON-Downloads in einer Node-VM. `node tests/test_ares1_hy9.cjs` läuft aus dem Release ohne den lokalen Altstand. `node tests/test_ares1_hy9.cjs --campaign 2026 campaign-2026.json` reproduziert den geführten Lauf. Die anderen Seeds lassen sich mit demselben Befehl einsetzen. `node tests/test_ares1_hy9_duo.cjs --evidence replay-duo.json` reproduziert den Mehrprozess-Nachweis.

Der lokale HTTP-Test prüft Einstieg, Gesundheitsendpunkt und alle freigegebenen Dateien anhand ihres Inhalts. Der ZIP-Test umfasst Prüfsummen, einen getrennt entpackten Start, beide Testsuiten aus dem Paket sowie die Reproduktion von ISRU-Bilanz, Lastkurve und Geant4-Referenztabelle. Der mitgelieferte `SHA256SUMS.txt` weist die Integrität der Release-Dateien nach. Verifiziert wurden programmatische Bedienabläufe. Die Sichtprüfung der Missionskonsole im Desktopbrowser steht aus, da der vorgesehene Viewer HTTPS voraussetzt.

## Freigabegrenzen

Die Missionskonsole emuliert Nachrichten und Autorität in einem Prozess. Der separate Prüflauf verteilt die Freigabe auf zwei Prozessinstanzen desselben Rechners. Die Ablaufprüfung ist auf das modellierte Zeit- und Zustandsfenster begrenzt. Reale Sensorik, unabhängige Rechner, Kommunikationsabbrüche im Feld und physische Wiederinbetriebnahme brauchen eigene Nachweise. Lieferflugzeit, technische Lasten, Vorräte und Ausfallprofile sind Szenarioannahmen.

Die publizierte Geant4-Referenztabelle erlaubt Zahlenvergleiche nach Flächenmasse. Standort, dreidimensionale Habitat- und Kavernengeometrie, solare Ereignisdosis sowie die getrennte Neutronendosis für beide solaren Grenzfälle erfordern separate Transportläufe. Das Release hält die Belegung für beide Habitatvarianten gesperrt. Der Bilanzrechner behandelt ISRU-Sizing, während Primär-ECLSS, Biologie und Bodenextraktion im Release vereinfacht modelliert sind. Es liegt keine reale Missions-, Reaktor-, Belegungs- oder Planetenschutzfreigabe vor.
