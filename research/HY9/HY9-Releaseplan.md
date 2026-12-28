# ARES‑1 HY9 Releaseplan

HY9 macht drei überprüfbare Überlebensfragen in derselben Mars-Sandbox sichtbar. Was versorgt die Kolonie ohne Nachschub, wer darf innerhalb der ersten 48 Minuten eines Vorfalls handeln und welche Daten müssten eine reale Inbetriebnahme erst belegen?

| Priorität | Liefergegenstand | Abnahme |
|---|---|---|
| P0 | Eigener lokaler Release neben HY8 mit Isometrie, Bewohnerökonomie und reproduzierbarem Start | Offline-Start, Speicherstand und Import, keine automatische Ausführung generierter Programme |
| P0 | Bilanzierte Lebenserhaltung mit endlichem Eis- und Nährstoffvorrat, vier Energieblöcken und priorisierten Lasten | Regelbetrieb, Staub und N‑1, weitere Ausfälle mit Versorgungslücken, Bilanzabschluss |
| P0 | Durchspielbarer Rissalarm mit Deimos, Phobos und Erd-Queue | Lokale Isolierung in derselben Simulationsminute, Rückmeldung frühestens nach dem Laufzeitbudget, doppelte und veraltete Nachrichten bleiben wirkungslos |
| P0 | Wiederöffnung in zwei separat laufenden Duo-Prozessen | Ausfall blockiert gemeinsame Freigabe. Gespeichertes Votum und bestätigte Buchung bleiben bei Wiederanlauf erhalten. Erneute Nachrichten lösen keine zweite Buchung aus. |
| P0 | Eisschutz, biologischer Regler, Strahlungsnachweis und Erdlogistik als prüfbare Regeln | Gebietszugriff nach Akteur und Nachweis. Driftalarm mit separater Reglerautorität. Belegtes Hindernis für menschliche Belegung. Keine Routine-Shuttles |
| P1 | Englisches Briefing mit reproduzierbarer Vorführung, Evidenzexport und portablem Paket | Drei Vergleichsläufe bis Sol 463, maschinenlesbare Szenarioergebnisse, Dateiintegrität |

Das Standardprofil startet mit 100 simulierten Bewohnern und Seed 2026. HY8 ist der Vergleichsstand. Langläufe nutzen die deterministische Agentenlogik. Eine optionale lokale Modellanbindung dient dem Duo-Dialog, während die autorisierten Übergänge im Missionscontroller festgelegt sind.

Missionsparameter sind explizite Modellannahmen. Externe Transportrechnung, instrumentelle Kalibrierung, reale Flugsicherung und missionsbezogene Planetenschutzfreigabe bilden eigenständige Nachweise. Die Releaseabnahme verzeichnet deren technischen Status und benennt die Grenze zwischen einer Sandbox-Demonstration und belastbaren Missionsdaten.