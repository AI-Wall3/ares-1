# ARES-1 HY10 · Fragenlauf der Sandbox

HY10 wertet während einer Missionssimulation 78 Katalogeinträge in der Reihenfolge des Anhangs aus. Der Katalog enthält 65 übermittelte Fragen und 13 gekennzeichnete Ableitungen aus den zusätzlichen wissenschaftlichen Anforderungen. Jede Ausgabe enthält Antwortstatus, Spezifikation, Evidenz und Restrisiko. Die Sandbox verknüpft ihren Bericht mit Lauf-ID, Seed und Simulationszeit. Der JSON-Export enthält die ausgewerteten Zustände und verfügbaren Ereignisfenster.

## Lokal starten

```powershell
Set-Location -LiteralPath '<projekt>'
python -B .\serve_hy10.py
```

Öffne [Mission Control](http://127.0.0.1:8090/), wähle **Referenzbesatzung · 6 Personen** und klicke **Mission starten**. Simulationszeit und angeklickte Störfälle bestimmen, welche Befunde vorliegen. **HY10-Fragen auswerten** erstellt den Bericht zum aktuellen Lauf. Im selben Bereich stehen der Markdown-Bericht und der JSON-Export zur Verfügung. Lokale Modelle sind für den Duo-Dialog zuschaltbar.

## Ergebnisse für Seed 2026

| Lauf | Belegt in der Sandbox | Teilbelegt | Weiterer Nachweis erforderlich |
|---|---:|---:|---:|
| [Referenz](Laufnachweise/Referenzlauf-seed2026.md) | 1 | 12 | 65 |
| [Störfall](Laufnachweise/Stoerfalllauf-seed2026.md) | 4 | 19 | 55 |
| [Werkstattprobe](Laufnachweise/Werkstattprobe-seed2026.md) | 0 | 8 | 70 |
| [Prozessausfall](Laufnachweise/Prozessausfall-seed2026.md) | 1 | 12 | 65 |
| [Duo-Modelllauf](Laufnachweise/Duo-Modelllauf-seed2026.md) | 0 | 9 | 69 |
| Je ID höchster erreichter Status über die fünf Läufe | 4 | 20 | 54 |

- **Strukturriss.** Das betroffene Segment wurde bei t+0 min isoliert. Phobos bestätigte den Vorfall bei t+6 min. Bei t+48 min blieb das Segment gesperrt. Die bei t+48 min gesendete Erdantwort traf nach weiteren 24 min ein. Drucktest und Phobos-Inspektion blieben Voraussetzung für die simulierte Wiederöffnung. [Rohdaten des Störfalllaufs](Laufnachweise/Stoerfalllauf-seed2026.json)
- **Reaktorausfall.** Drei Blöcke und gedrosselte Photovoltaik versorgten Habitat und Wasserextraktion im injizierten 25-Sol-Störfall. Die Sandbox verbuchte 227,16 kg Wasser, 0,00 kWh Habitat-Unterdeckung und 731,40 kWh unbediente zivile Last. Das Lastmanagement versorgt das Habitat vor der Wasserextraktion. [Rohdaten des Störfalllaufs](Laufnachweise/Stoerfalllauf-seed2026.json)
- **Bewohner.** In der gezielten Werkstattprobe wurde eine doppelt ausgelöste standardisierte Werkzeuganfrage einmal protokolliert. Ein Bewohner mit Werkstattrolle stellte das Werkzeug aus 6,00 kg Material her. In dieser Probe wurden 0 Solarprojekte und 0 Erdstarts ausgelöst. [Rohdaten der Werkstattprobe](Laufnachweise/Werkstattprobe-seed2026.json)
- **Bioreaktor und Prozesszüge.** Die simulierte Produktivität löste nach 54 Sols einen Alarm aus. Deimos erhielt eine Ablehnung. Der Bio-Controller isolierte den Reaktor. Beim separaten Ausfall beider Prozesszüge erfasste der Bericht Wasser-, Sauerstoff- und Nahrungslücken. [Störfalllauf](Laufnachweise/Stoerfalllauf-seed2026.json) · [Prozessausfall](Laufnachweise/Prozessausfall-seed2026.json)
- **Duo-Team.** Zwei lokale Ollama-Modelle führten einen Auditauftrag mit vier protokollierten Turns aus. Der Bericht weist diese Beobachtung H61 zu. Semantische Divergenz und Widerspruchsraten benötigen eigene Metriken. [Rohdaten des Duo-Modelllaufs](Laufnachweise/Duo-Modelllauf-seed2026.json)

## Prüfung und Geltungsbereich

Die Szenarioprüfung führt den Browsercode in einer Node-VM aus und prüft Bedienelemente, Exporte und Simulationsereignisse. Ein Loopback-HTTP-Test prüfte den lokalen Einstieg, die Auslieferung der freigegebenen Assets und den Gesundheitsendpunkt. Der separate Modelllauf nutzte den lokalen Ollama-Dienst. Alle fünf Exportpaare enthalten die 78 IDs in Katalogreihenfolge und weisen die 13 Ableitungen aus.

```powershell
node .\tests\test_ares1_hy10.cjs
node .\tests\test_ares1_hy10.cjs --ollama
```

Der Status „laufbelegt“ gilt für das beobachtete Verhalten des Simulationsmodells. Der rechnerische Strahlungsnachweis für die konkrete Habitatgeometrie, die Fünfjahresvalidierung der Algenkultur, die Hardwarequalifikation und die Missionsfreigabe erfordern externe Nachweise. Eine Sichtprüfung des Layouts im Browser wurde im Prüflauf nicht durchgeführt.
