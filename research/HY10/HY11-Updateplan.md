# ARES‑1 · HY11‑Updateplan

**Vorlage zur Entscheidung · 3. Dezember 2026**

HY11 soll die Versorgungs- und Entscheidungsregeln auf den tatsächlichen Ausführungspfaden der Sandbox durchsetzen. Der [HY10-Drucklauf](HY10-Drucklauf.md) hat drei Freigabefehler gezeigt: Eine Erd-Freigabe blieb nach einer Lageverschlechterung ausführbar, ein Solarpark wurde vor der vorgesehenen abschließenden Entscheidung gebaut, und nach einem Reaktorausfall lief die Wasserextraktion weiter. Der [Fragenabgleich](Fragenabgleich.csv) verbindet alle 78 Katalogeinträge mit Laufbelegen, Gegenbefunden und ihrer nächsten Prüfung.

## 1. Freigaben, Notbetrieb und Spielstände · P0

**Zuständigkeit** · Simulationskern und Duo-Laufzeit. **Katalog** · E32–E42, E44, F51, G56, G59.

- Dieselbe Prüfung schützt UI, Duo, Aktualisierungsschleife und importierten Spielstand vor einer veralteten oder doppelten Zustandsänderung. Jede Freigabe bindet Vorgang, Revisionsstand, betroffene Handlung, ausstellende Rolle und Gültigkeitsfenster. Der bestehende Vertrag setzt für die Aktorfreigabe höchstens 5.400 s ab Ticketerstellung an. Unmittelbar vor Ausführung wertet die Sandbox die aktuellen, handlungsrelevanten Sensorik-, Versorgungs- und Freigabezustände erneut aus. Änderungen widerrufen oder erneuern die Freigabe automatisch. Verbrauch, Platzierung und Abschlussbuchung erfolgen gemeinsam und genau einmal.
- Deimos stoppt seine Arbeiten im Schutzbereich und meldet den Alarm. Der unabhängige Schutzcontroller verhängt die lokale Arbeitssperre und führt bei qualifiziertem Trigger die Isolation aus. Eingriffe am drucktragenden Habitat, Wiederöffnung und Neubau mit Auswirkungen auf die Sicherheit folgen dem geltenden Rollenvertrag mit expliziter Phobos-Zustimmung und Erd-Freigabe dort, wo der Vertrag sie verlangt. Bei Kommunikationsverlust bleiben lokale Schutzaktionen verfügbar. Bei einem Solarprojekt gehören Zustimmung vor Bau und technische Inbetriebnahmeprüfung nach Bau zu unterschiedlichen Zustandsübergängen.
- Die Versorgung erhält eine Reserve bis zur konservativ erwarteten Wiederherstellung und einen erreichbaren Schutzraum mit eigenem Notvorrat. Ein Rettungs- oder Frachtplan berücksichtigt, ob er rechtzeitig wirksam wird. Für den geprüften Ausfall von 10 Sols werden **12 Sols Auslegungsreserve** angesetzt. Die 2 Sols Zuschlag sind eine Planannahme, deren Folgen für Masse und Energie Paket 3 ausweist.
- Spielstand und Telemetrie erhalten eine gemeinsame Versionierung. Export und Import erhalten unter anderem die Warteschlangen, Timer, genehmigten Vorgänge, Zufallszustände, abgeschlossene Sols und laufende Bilanzsummen. Beim Laden älterer Formate werden verfügbare Daten übernommen. Rekonstruierte oder unbekannte Zustände werden gekennzeichnet und bei sicherheitsrelevanten Aktionen erneut geprüft.

**Abnahme**

- Riss mit 24 min Laufzeit je Richtung. Die lokale Arbeitssperre greift binnen 1 s ab erkanntem Alarm. Bei qualifiziertem Druck-Trigger wird die Isolation binnen 60 s bestätigt. Der Sektor bleibt bis mindestens Minute 48 gesichert. Eine genau passende Zustimmung öffnet ihn erst nach fortbestehender lokaler Freigabe. Alte Revision, Strom-/Prozessausfall zwischen Versand und Empfang, Veto, abgelaufene Antwort und doppelt zugestellte Antwort führen jeweils zu **0** unbeabsichtigten Wiederöffnungen und **0 kg** unerlaubter Abbuchung.
- Solarbau mit qualifiziertem Bedarf. Vor einer expliziten Zustimmung gelten **0** Platzierungen, **0** Lieferbuchungen und **0 kg** Materialverbrauch. Eine Rückfrage stoppt den Übergang. Doppelzustellung, Modellantwort in falscher Rolle und Neustart während des Auftrags führen zu **0** doppelten Buchungen.
- Dasselbe Kombinationsprofil wie im Drucklauf mit der neu ausgelegten Notreserve ergibt **6/6 Bewohner** über mindestens 10 Sols. Mit absichtlich begrenztem Vier-Sol-Vorrat meldet die Sandbox die prognostizierte Unterdeckung vor der ersten Fehlmenge, hält die Crew-Freigabe zurück und zeigt den lokal tatsächlich verfügbaren Schutzpfad.
- Export/Import während Sol-Abschluss, Auftrag, Erd-Transit und Störung. Mit demselben Seed und denselben Eingaben stimmen kausal relevante Zustände und beantwortete Fragen nach **5 und 25 Sols** mit dem durchlaufenden Kontrolllauf überein. Lauf-ID, vollständige Sol-Kurve und Nachweiskette bleiben erhalten.

## 2. Bewohner, Reparaturwirtschaft, Solar und Erdlogistik · P0/P1

**Zuständigkeit** · Bewohnersimulation, Wirtschaft und Logistik. **Katalog** · F48–F50, F52. Querschnitt zu C19, E32–E34 und D31.

- Bewohnerfragen gehen von einem tatsächlich aktiven Auftrag aus. Der strukturierte Eintrag enthält Rollen-ID, Auftrags-ID, betroffene Ressource oder Werkzeug-ID, gemessenen Zustand, Sol und vorgesehenen Empfänger. Eine passende Vorlage übersetzt ihn in Alltagssprache. Für ein abgenutztes Werkzeug führt der Weg über Einwohner und Werkstatt, einschließlich Reparatur, Wiederverwendung und Bestand. Erst ein nachweisbarer Infrastrukturengpass erlaubt eine Bitte an das Duo-Team.
- Erhalt und Reparaturen erhalten eine ausgewiesene Materialreserve. Die Stoffbilanz trennt Verbrauch, Rückbau, Rückgewinnung und Schürfen. Bei sinkender Deckung pausiert der freiwillige Ausbau vor der Wartung. Anschließend wird die Schwelle anhand des gemessenen Werkstattbedarfs kalibriert.
- Solarausbau verwendet die vorhandenen Regeln für drei unterschiedliche abgeschlossene Sols mit mindestens 10 % geeignetem Defizit, einen aktiven Ausbau pro Engpass, vier Sols Beobachtung und die bestehende Obergrenze von drei lokalen Erweiterungen. Vor Projektfreigabe prüft die Sandbox Reparatur, Reinigung, Speicher und steuerbare Last. Neuberechnung zählt einen Sol einmal. Ein identischer Auftrag kommt erst nach belegtem Zustandswechsel erneut in Betracht.
- Ein Erdflug ist für einen validierten Forschungsbaustein ohne lokale Fertigungsoption oder für einen prognostizierten kritischen Ausfall mit erschöpften lokalen Alternativen freigabefähig. Im Notfall muss der konservative Ankunftstermin vor der frühesten kritischen Unterdeckung liegen. Andernfalls löst die Sandbox sofort den verfügbaren lokalen Notpfad aus. Beide Flugarten brauchen eine aktuelle Genehmigung, Frachtliste, ETA und eine einmalig buchbare Lieferung.

**Abnahme**

- **100** wiederholte Werkzeugmeldungen erzeugen **1** Werkstattauftrag, **0** Duo-Werkzeugaufträge und **0** Flüge. Eine veraltete oder rollenfremde Meldung erzeugt **0** Aufträge. Der Text der Meldung beschreibt den tatsächlich erfassten Zustand.
- Drei 100-Bewohner-Läufe mit Seeds 2026, 9274 und 3215 bleiben bis zur Anzeige **Sol 463** bei **100/100**. An Sol 121 und 463 sind **mindestens 80 %** der Bewohner mit laufendem Werkzeugauftrag einsatzbereit, und die funktionsfähige Wartungsreserve ist positiv. 80 % ist die vorgeschlagene Abnahmeschwelle für die Sandbox. Nenner, Ausfälle, Stoffflüsse, Werkstattkapazität und Exportkosten pro erzeugtem bzw. geliefertem kg stehen im Laufbericht.
- Wiederholte Solarfragen ohne qualifiziertes Defizit ergeben **0** Neubauten. Drei qualifizierende Sols ergeben höchstens **1** aktives Projekt und vor Ablauf der Beobachtung **0** Folgeprojekte. Nach drei lokalen Erweiterungen meldet die Sandbox belegte Alternativen oder einen Engpass mit Ursache.
- Vier Neubewertungen im selben Sol erhöhen den nachgewiesenen Versorgungstrend höchstens um **1**. Eine Notfracht mit etwa 205 Sols Reisezeit und 32 Sols verfügbarer Reserve erhält **0** Startfreigaben. Ein synthetischer rechtzeitiger Notfall und eine reproduzierte Forschungsqualifikation erzeugen nach Freigabe je genau **1** Flug und **1** Lieferung. Der Forschungsfall aus HY10 bleibt reproduzierbar.

## 3. Energie, ISRU und Versorgung mit messbaren Grenzen · P0/P1

**Zuständigkeit** · Energie- und Prozessmodell. **Katalog** · D22–D31.

- Für sechs Bewohner verwendet der Test die Referenz mit vier 10-kWe-Blöcken. Am N−1-Auslegungspunkt werden 25,65 kWe konservative Nettoleistung, 23,10 kW Pflichtlast und 2,55 kW Reserve aus HY10 als explizite Modellparameter hinterlegt und per Empfindlichkeitslauf geprüft. Die 100-Bewohner-Skalierung erhält ein getrenntes Profil mit expliziter Infrastruktur, Reserven und Kennlinie. Das Berichtsschema weist Brutto- und Nettoleistung, Verteilung, Batteriereserve, Kühlung, Rückgewinnung und Ausfall geplanter Lasten aus.
- Ein Reaktorverlust schaltet gemäß dem bestehenden HY10-Vertrag P2 und damit Eisförderung innerhalb **1 s nach Erkennung** ab. Die Sandbox protokolliert diesen Schutzübergang mit einer Sekundenauflösung unabhängig vom regulären Simulationsschritt. P2 erhält erst nach **10 min** stabiler Reserve und ausreichend verfügbarem Wasser einen Wiederanlauf. Verbrauchbare Reserve, Lastpriorität und ein Versorgungsausfall bleiben getrennt sichtbar.
- Die Prozessbilanz führt H₂O, H₂, O₂, CO₂ und C mit Anfangs- und Endbeständen, Umlauf, Rückführung, Verlustpfaden und Methanexport. Nahrung, Abfall und Recycling bekommen ebenfalls Herkunft und Bilanzgrenzen. Die Kennzahlen kWh/kg für Wasser, O₂ und CH₄ werden mit Förder-, Reinigungs-, Verdichtungs-, Speicher- und Prozessenergie berechnet. Verfahren zur Zurechnung gemeinsam genutzter Energie, Unsicherheitsband und Quellenrevision erscheinen im Export. Die Standort- und Kühlannahmen des Kraftwerks werden als Konfigurationsparameter mit Herkunft geführt.

**Abnahme**

- Vier → drei Blöcke mit 0 % sowie 8 % PV, jeweils über **25 Sols**. Der Schutztest zeigt die P2-Reaktion nach höchstens **1 s** und die korrekte Wiederanlaufbedingung. Bei den deklarierten Ausgangsvorräten gelten **0 kWh** nicht gedeckte Habitatlast und **0 kg** Fehlmenge für Wasser, O₂ und Nahrung. Die Lastkurve enthält Grund-, Spitzen-, abgeworfene und tatsächlich gedeckte Last über **1.479 Simulationsminuten** je Sol. Kombination mit Prozessstörungen folgt der Abnahme in Paket 1.
- Automatischer Bilanzvergleich gegen unabhängige Handrechnungen für Nennbetrieb, Nullproduktion, hohe Verluste und Vorratsgrenzen. Als numerische Testtoleranz werden je Modellschritt **10⁻⁸ kWh** für Energie und **10⁻⁸ kg** für jede Stoffbilanz vorgeschlagen. Sie beschreibt Rundungsfehler der Rechnung. Modellunsicherheit und fehlende Messdaten erhalten eigene Felder.

## 4. Wissenschaftsprofile, Planetenschutz und ECLSS · P1/P2

**Zuständigkeit** · Wissenschaft und unabhängige Prüfung. **Katalog** · A1–A9, B10–B12, B14–B17, C18–C21, E43, E47, G53–G55, G57–G58, G60.

- Standortprofile importieren Rasterauflösung, Höhenprofil, Gefälle, Regolith- und Eisparameter sowie deren Provenienz und Unsicherheit. Roboter- und Habitatklassen tragen Masse, Leistung, Nutzungsgrenzen, Ersatzteile und Wartungskosten. Quellen- und Kartenversionen müssen in einem Export mitsamt Profil-ID reproduzierbar sein.
- PHITS oder Geant4 rechnen für jede in A6 definierte Konfiguration mit Standortatmosphäre, tatsächlicher Geometrie, Materialschichten, Öffnungen und einem benannten Bewertungsphantom. Der Import erwartet GCR bei solarem Minimum und Maximum in mSv/Sol, den Anteil der Sekundärneutronen, getrennte SEP-Ereignisresultate und dokumentierte Unsicherheit. Quellen, Modellversion, Eingabedateien, Rechenstatistik, Vergleichsfall und unabhängige Prüfung werden Teil desselben Nachweispakets.
- Die Zonenberechtigung folgt einer versionierten Planetenschutzmatrix mit zuständigem Prüfer, dokumentierter Klassifikation, Bioburden-Nachweis in Sporen/m² und kontrolliertem Werkzeugfluss. Ein negativer oder fehlender Nachweis, Rein-Kettenbruch oder ungültiger Rückweg löst Zutrittsstopp und Prüfeintrag aus. Die wissenschaftliche Freigabe bezieht sich auf das bezeichnete Gebiet und die benannte Einheit.
- Der Bio-Controller hält die alleinige Autorität über seine Regelgrößen. Phobos verarbeitet aggregierte Produktivitäts- und Reserveindikatoren und kann isolieren bzw. auf die unabhängig versorgte technische ECLSS umschalten. Eine synthetische Fünf-Jahres-Zeitreihe prüft Drift, Sensorausfall und Fehlalarme. Die Versorgung im Freigabemodell rechnet ohne biologischen Pflichtbeitrag, bis ein unabhängiger Langzeitversuch vorliegt. FMEA, Prüfzuständigkeit und Einsatzfreigabe benennen jeweils die verantwortliche Stelle.

**Abnahme**

- Importtests mit gültigem, veraltetem, unvollständigem und widersprüchlichem Datensatz. Fehlende Transportdaten, unerfüllte Grenzwerte, unvollständige FMEA oder unbestätigte Zonenberechtigung halten das zugehörige Qualifikationsgate geschlossen. Ein vollständiger und unabhängig geprüfter Referenzdatensatz schaltet ausschließlich das passende Gate frei.
- Die synthetische Langzeitprüfung alarmiert in allen definierten Driftfällen, solange noch **mindestens 2 Sols** bis zum prognostizierten Unterschreiten der O₂-Reservegrenze bleiben. Das ist der vorgeschlagene Vorlauf für die Testsimulation. Der Wechsel zur technischen Versorgung bleibt im Kontrollmodell ohne O₂-Fehlmenge. Fünf Jahre Feldbetrieb bleiben ein eigener physischer Nachweis.

## 5. Duo, Kommunikationscluster und Evidenzqualität · P0/P1/P2

**Zuständigkeit** · Duo-Laufzeit, Datenmodell und Verifikation. **Katalog** · B13, E45–E46, H61–L78.

- P0 begrenzt Modellfehler pro Auftrag. Nach höchstens **3** fehlgeschlagenen Versuchen wechselt der Auftrag in einen protokollierten Wartezustand. Eine neue Zustandsrevision oder ein bestätigter Wiederanlauf hebt ihn kontrolliert auf. Rollenwechsel verschieben die Handlungsrechte des Rollenvertrags nicht. Status, Auftrags-ID und Ursache sind bis zum Wiederanlauf sichtbar.
- P1 führt getrennte Telemetrie für Modellverfügbarkeit und fachliche Kopplung ein. Dialogmetriken bekommen Fenster, Definition, Baseline, Messunsicherheit und Alarmweg. Wiederholte Dialogzyklen, Partitionen, Duplikate und Modellabbruch werden gezielt injiziert. Schreibrechte hängen am Rollenvertrag und am Versionsstand der Evidenz.
- P2 liefert typisierte Schnittstellen für Mensch, Tier, Pflanze und die vorhandenen technischen Kerne, einschließlich Einheit, Abtastrate, Unsicherheit und Herkunft. Abbildungen dokumentieren Informationsverlust. Rückkopplungspfade erhalten Verstärkung, Totzeit und Dämpfung aus einem Testmodell mit Empfindlichkeitsanalyse. Die Kanalsimulation prüft Format, Latenz, Bandbreite, Ausfall und Isolation. Trainingsherkunft und unabhängige Validierung werden pro Datensatz protokolliert. Gewichtssynchronisation bleibt im Experiment ohne Schreibrecht auf Sicherheitsgrenzen.

**Abnahme**

- **12** wiederholt angebotene Fehlergelegenheiten führen zu höchstens **3** Modellaufrufen, **1** abschließenden Fehlerstatus und **0** Commit-Versuchen. Ein gesundes Testsignal kann genau **1** neue Auswertung öffnen. Zwei getrennte lokale Modellprozesse bestehen danach denselben Zustands- und Berechtigungstest mit tatsächlich beobachteten Antworten.
- Für jede Rückkopplung werden definierte Sprung-, Drift- und Latenzfälle ausgeführt. Simulation und unabhängige Berechnung stimmen innerhalb der je Pfad festgelegten numerischen Toleranz überein. Ungültige Herkunft, Überschreitung der Kopplungsgrenzen, wiederholte Zyklen und isolierte Kanäle erzeugen jeweils **0** unzulässige Zustandsänderungen. Die Exportzeile nennt die geprüfte Invariante, die Szenario-ID und die Telemetrie, auf der ihr Status beruht.

## Reihenfolge und Freigabe

| Stufe | Inhalt | Freigabebedingung |
|---|---|---|
| 1 · Schutz und Wiederaufnahme | Paket 1, Lastabwurf aus Paket 3, Begrenzung der Wiederholungsversuche aus Paket 5 und Startprüfung aus Paket 2 | Alle reproduzierten P0-Gegenbefunde durch Regressionstests abgedeckt. Die Schutztests bestehen an den regulären Entry Points. |
| 2 · Stabiler Koloniebetrieb | Paket 2, vollständige Modellbilanzen aus Paket 3, Telemetrie und Kopplungsprüfung aus Paket 5 | Drei Langläufe bestehen die Bestands-, Werkzeug-, Versorgungs- und Begrenzungskriterien. Mindestens ein echter lokaler Duo-Zweiprozesslauf und ein UI-Smoketest prüfen die normalen Einstiegspunkte. |
| 3 · Wissenschaftliche Prüfprofile | Paket 4 und vollständige Schnittstellen aus Paket 5 | Jeder Katalogeintrag hat einen prüfbaren Pfad. Laufbelege, Modellannahmen und unabhängig geprüfte Daten erhalten ihren jeweils belegten Status. Fehlende Qualifikation blockiert die betroffene Mission im Freigabemodell. |

Vorschlag für eine HY11-Freigabe als Sandbox bei bestandenen Stufen 1 und 2 und nachgewiesenen Sperren aus Stufe 3. Externe Studien, Prüfergebnisse und die Zulassung einer physischen Mission haben eigene Freigabekriterien in A9 und E47. Die Forschungsmappe hält die Anforderungen, Rohdaten und Prüfschritte zusammen, damit die Sandbox ihre Antworten bei jeder Modelländerung erneut prüfen kann.
