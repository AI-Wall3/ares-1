# ARES-1 HY10 · Systemarchitektur für eine robotisch vorbereitete Marsbasis

**Entwurfsstand 2. Dezember 2026 · Auslegungsbasis sechs Menschen · geprüfte Referenzmodelle**

HY10 koppelt Standort, Strahlung, Energie, Lebenserhaltung und Autonomie über überprüfbare Betriebsgrenzen. Die Basis bleibt im definierten N−1-Fall mit abgeschalteter Produktion betriebsfähig. Das Duo-Team setzt lokale Schutzmaßnahmen auch bei ausbleibender Erdantwort um. Habitatbelegung und Skalierung erfordern vorausgehende, messbare Nachweise.

Der übermittelte Anhang enthält 65 einzeln formulierte Fragen. 13 mit **Ergänzung** gekennzeichnete Anforderungen sind aus den sieben vorangestellten Wissenschaftsanforderungen abgeleitet. Die fortlaufenden IDs bewahren die Reihenfolge der 65 Originalfragen. **Näherung** kennzeichnet eine konkrete Ersatzlösung für eine im Entwurf unerreichbare oder ohne örtliche Daten unbelegbare Zielaussage.

**Evidenzkonvention.** Messungen, veröffentlichte Transportmodelle, berechnete Entwurfswerte und Annahmen werden getrennt ausgewiesen. ± bei Annahmen bezeichnet eine Auslegungstoleranz oder eine angenommene Bandbreite, kein statistisches Konfidenzintervall. Anforderungen wie Obergrenzen, Abtastraten, Sollmengen, Versions- und Zeitfenster sind deterministische Vertragswerte. Angaben mit U95 sind einseitige 95-%-Obergrenzen, sofern das angegebene Mess- oder Stichprobenmodell gilt. Ein Sol entspricht hier 88.775,244 s bzw. 24,65979 h. Ls ist die areozentrische Sonnenlänge. Alle Zeitangaben ohne „Sol“ verwenden SI-Sekunden bzw. Erdminuten und Erdstunden.

Die [Nachweise](HY10-Nachweise.md) enthalten die Bilanzgrenzen, die Lastkurve, die Entscheidungsmatrix, die FMEA, die Freigabekriterien und das Annahmenregister. Die maschinenlesbaren Dateien und der Prüflauf sind in der [Übergabe](README.md) verzeichnet.

## A · Standort, Geologie und Strahlung

### A1 · Primärer und sekundärer Landepunkt mit Höhenprofil und Gefälle

- Antwort: Bejaht · Näherung.
- Spezifikation: Primär AP-1 bei 39,80° N und 202,10° E, sekundär AP-8 bei 40,75° N und 201,30° E. Koordinaten sind planetozentrisch und ostpositiv. Publizierte Höhe jeweils −3,9 km gegenüber dem MOLA-Areoid mit ±0,05 km Rundungsband. Kandidatenpunkte sind gerundet, AP-1 um ±0,05° und AP-8 um ±0,005° je Achse. Die Profile und Gefälle im MOLA-Raster stehen in den [Nachweisen](HY10-Nachweise.md#a-strahlung-und-standort). Für die gewählte Aufsetzfläche gelten als Entwurfsannahme ≤5° Neigung auf 10 m und ≤2° auf 50 m bei U95 ≤0,5°. Landeellipse und Anlage werden anhand Trägerspezifikation, HiRISE-Stereo-DEM und lokaler Bestätigung freigegeben. Bei Versagen von AP-1 wechselt die Vorerkundung zu AP-8.
- Quelle/Evidenz: Standortliste, Tabelle 1, und MOLA MEGDR. [Golombek et al., LPSC 2021](https://www.hou.usra.edu/meetings/lpsc2021/pdf/2420.pdf), [NASA PDS MOLA](https://pds.nasa.gov/ds-view/pds/viewCollection.jsp?identifier=urn%3Anasa%3Apds%3Amgs_mola_topography_derived%3Adata_meg128).
- Restrisiko: Das Raster mittelt kleinräumige Gefälle, Felsen und Einbrüche. Für eine Trägerfreigabe fehlen Aufsetzflächen- und EDL-Daten. Die genaue Stelle bleibt bis zur positiven Vermessung gesperrt.

### A2 · Zusammensetzung, Perchlorat und Korngrößen des Regoliths

- Antwort: Bejaht · Näherung.
- Spezifikation: Auslegung mit basaltischem Silikatgemisch, Eisenoxiden und möglichen Sulfat-/Chloridanteilen. Annahmen für Materialversuche: 1.600 ±200 kg/m³ Schüttdichte, d50 = 150 ±100 µm, 0,1–1,0 Massen-% Perchlorat in trockenem Rohmaterial als Prüfbereich. Drei Standorttransekten mit Proben bei 0–0,1 m, 0,1–0,5 m und 0,5–1,0 m nur in freigegebenen Zellen. Röntgendiffraktion, chemische Ionenmessung und Partikelgrößenanalyse je Probe. Ziel für die Perchloratmessung ±0,05 Massen-Prozentpunkte über den Prüfbereich. Medizinisch oder für Anbau genutztes Wasser erhält separate, stoffbezogene Qualitätsgrenzen und Freigabe.
- Quelle/Evidenz: Phoenix fand am eigenen Standort etwa 0,4–0,6 Massen-% Perchlorat. Die HY10-Zahlen sind Annahmen für Prüflose. [Hecht et al., Phoenix Wet Chemistry Laboratory](https://doi.org/10.1126/science.1172466).
- Restrisiko: Mineralogie, feine Fraktion und Salzlast an beiden Punkten können die Testspanne verlassen. Folge sind thermischer Aufbereitungstest und Neubemessung vor einer ISRU-Produktionszusage.

### A3 · Wassereis: Tiefe, Volumen und Zugänglichkeit

- Antwort: Bejaht · Näherung.
- Spezifikation: Arcadia wird zuerst orbital und oberflächennah zerstörungsfrei kartiert. Die Annahmen für ein hypothetisches Feld von 100 × 100 m sind Deckschicht 1–5 m, nutzbare Schicht 0,5–2 m und Eisvolumenanteil 0,20–0,60. Daraus folgen 1.000–12.000 m³ Eis vor Abbauverlusten, mit 0 m³ als verfügbarer unterer Planungsgrenze bis zur Prospektion. Radarprofil, Geschwindigkeitsmessung zur Tiefenumrechnung und genehmigte Bestätigungsbohrungen bilden die Freigabekette. Zielwerte nach Kalibrierung sind ±0,5 m Tiefe im Untersuchungsintervall und ±0,10 Volumenanteil. Seismik ergänzt die Schichtinterpretation bei mehrdeutigem Radar. MFF bleibt ein regionales Forschungsziel mit modellierter Überdeckung von etwa 300–600 m. Für Basis und Rückkehr wird konservativ an beiden Orten kein Eis gutgeschrieben.
- Quelle/Evidenz: SWIM-Radar, Neutronen- und Geländebefunde liefern regionale Eisindizien. Die geometrische Menge ist eine Szenariorechnung. [Morgan et al.](https://doi.org/10.1038/s41550-020-01290-z), [Luzzi et al., Landekandidaten](https://doi.org/10.1029/2024JE008724), [Watters et al., MFF](https://doi.org/10.1029/2023GL105490).
- Restrisiko: Radarreflexion, Eisanteil, Abbauzugänglichkeit und Planetenschutz müssen separat bestätigt werden. Bei ungünstigem Befund bleibt die Basis auf Vorrat und Wiederaufbereitung.

### A4 · Ressourcenkarte von Metallen, Silikaten und Sulfaten

- Antwort: Bejaht · Näherung.
- Spezifikation: Vier Ebenen im GIS auf 100-m-Zellen als Entwurfsannahme: Silikate/Basalt als Schüttgutkandidaten, eisenhaltige Oxide als Probenklasse, Sulfate als Chemieklasse, Eis als eigene geschützte Ebene. Kartenfelder sind `material_class`, Quelle, Sample-ID, Tiefe in m, Gehalt in Massen-%, U95, Energie in kWh/kg und Zonenfreigabe. Drei benachbarte Bestätigungszellen und ein 30-kg-Materialversuch sind Mindestumfang für den lokalen Nutzungspilot. Ein rechenbarer Lagerstättengrad und ein positiver Betriebsvergleich zu Import sind Pflicht, bevor das Kartenattribut „abbauwürdig“ vergeben wird. Im Basisbudget stehen importierte Metalle und lokal bewegtes Schüttgut.
- Quelle/Evidenz: Geologische Kartierung und Orbitaldaten sind Evidenz für Klassen, die Schwellen sind Entwurfsannahmen. [USGS, Geologic Map of Mars](https://pubs.usgs.gov/sim/3292/), [Ramsdale et al., Arcadia](https://doi.org/10.1029/2018JE005663).
- Restrisiko: Sensorauflösung und überdeckte Formationen erlauben keine örtliche Vorrats- oder Erzbehauptung. Fundament- und Schüttgutmengen werden erst nach Geländebefund produktiv gebucht.

### A5 · Staub, Strahlung und UV im Jahresverlauf

- Antwort: Bejaht · Näherung.
- Spezifikation: Je 30° Ls wird ein lokales Solprofil mit Druck in Pa, Temperatur in K, optischer Tiefe bei 880 nm, UV-Bestrahlungsstärke in W/m² (200–400 nm) und GCR-Dosisäquivalent in mSv/Sol versioniert. Winterbetrieb umfasst mindestens Ls 270–360° in nördlichen Breiten. Annahme für Stresstests sind 0 % garantierte PV-Leistung über 30 Sol mit Sensitivität bis 60 Sol, UV relativ zur klaren Referenz 0,03–1,00 und statischer Druck für den Transportvergleich 753 Pa. HY10 rechnet GCR als Sonnenzyklusband und SEP als zeitliche Einzelereignisse. Lokale Radiometrie wird gegen eine kalibrierte Referenz mit Ziel ±10 % geprüft. Es gibt keine lineare Umrechnung von UV-Rückgang in PV-Leistungsrückgang.
- Quelle/Evidenz: Curiosity beobachtete 880-nm-Tau bis etwa 8,5 und etwa 97 % UV-Abnahme im globalen Staubsturm von 2018. Profilmethodik mit MCD und lokalen Messungen. [Guzewich et al., MY34](https://doi.org/10.1029/2018GL080839), [LMD Mars Dust Climatology](https://www-mars.lmd.jussieu.fr/mars/dust_climatology/), [Hassler et al., RAD](https://doi.org/10.1126/science.1244797).
- Restrisiko: Gale-Daten bestimmen weder lokale UV-Spitzen noch seltene SEP. Der Betrieb hält Wetter-, Strahlungs- und Energiegates voneinander unabhängig.

### A6 · PHITS-/Geant4-Transport pro Habitat, Solarminimum und -maximum, Sekundärneutronen

- Antwort: Bejaht · Näherung.
- Spezifikation: Basishabitat als importierte Druckhülle mit nominal 3,0 ±0,3 m Regolith bzw. 480 g/cm², Alternativhabitat in nachgewiesener Lavaröhre mit 5,0 ±0,5 m Basalt bzw. 1.425 g/cm² über dem Referenzpunkt. Die effektive Dosis in der AtRIS-Scoringkonvention ergibt im publizierten Geant4-Massenanalog bei 753 Pa für Solarminimum/-maximum 0,07955/0,05677 mSv/Archiv-Sol für Regolith, 0,0001926/0,0001605 mSv/Archiv-Sol für den Röhrenanalog. Getrennte Neutronenwerte bei 580 MV sind 0,06575 und 0,0001696 mSv/Archiv-Sol. Ein Archiv-Sol ist hier 24,65 h. Die [Nachweise](HY10-Nachweise.md#a-strahlung-und-standort) geben Neutronenabschätzungen an den Zyklusenden, explizite Grenzen und Sensitivität an. Die Rechnung verwendet gleiche Flächenmasse in einem homogenen Regolithprofil. Übergänge, Einfallswinkel, Basaltchemie, Schächte und menschliche Organphantome gehören in die Qualifikation nach A9.
- Quelle/Evidenz: Auswertung der veröffentlichten AtRIS/Geant4-Ergebnisse (Abb. 10–11), ohne neuen geometriespezifischen Monte-Carlo-Lauf. [Zhang et al., Fachartikel](https://doi.org/10.1029/2021JE007157), [publizierter Datensatz](https://doi.org/10.5281/zenodo.5953666).
- Restrisiko: Die extrem kleinen Röhrenwerte sind Analogwerte ohne Untergrenze für Streaming oder einen begehbaren Standortnachweis. Ein exakter Regolith-Ursprungsanteil bei 400/1.000 MV wird erst mit Teilchenhistorien bestimmt. Keines der beiden Habitate erhält anhand dieser Werte eine Belegungsfreigabe.

### A7 · Ergänzung 1 · SEP-Schutz und Ereignisnachweis

- Antwort: Bejaht · Näherung.
- Spezifikation: Beide Druckzonen erhalten einen intern erreichbaren Sturmschutzraum. Oberflächennahe Ausführung mit Regolith plus lokal verteiltem wasserstoffreichem Zusatzmaterial. Röhrenausführung mit Strahlungsweg um mindestens zwei versetzte Durchgänge als Entwurfsannahme. Zwei unabhängige Dosis-/Teilchenkanäle, 1-min-Zeitfenster und Sollzeit ≤5 min vom lokalen Alarm zur Schutzposition im Habitat. Auslegungslimit pro Design-SEP ≤50 mSv effektive Dosis als interne Allokation mit U95, geprüft gegen standortabhängigen Transport samt Sekundärneutronen. Transportfälle sind gemessenes Ereignis vom 15.02.2022 und missionsspezifisches Referenzspektrum einschließlich ungünstiger Ankunftsrichtung. Die analoge Referenz 0,365 mGy für das erste Ereignis stammt vom RAD-Siliziumdetektor an der Gale-Oberfläche.
- Quelle/Evidenz: AtRIS-RAD-Vergleich für ein reales SEP und NASA-STD-3001 V1, Abschnitt Strahlung. Das Entwurfslimit ist eine HY10-Annahme. [Zhang et al., SEP](https://doi.org/10.1029/2024GL111775), [NASA Human Performance](https://www.nasa.gov/reference/4-0-human-performance/).
- Restrisiko: Ereignisstärke, Vorwarnzeit und gerichtete Streaming-Pfade variieren. RAD-mGy in Silizium liefern keine Habitatdosis in mSv. Die Crew-Freigabe bleibt am Nachweis A9 gebunden.

### A8 · Ergänzung 1 · Persönliches Dosisbudget und Glas

- Antwort: Bejaht.
- Spezifikation: Oberflächenbudget als Annahme ≤150 mSv in 650 Sol mit U95, davon ≤75 mSv im Habitataufenthalt, ≤25 mSv bei Außenarbeiten und ≤50 mSv für Design-SEP. 650 Sol und etwa 0,658 ±0,123 mSv/Sol aus Gale ergäben bei durchgehender Referenzexposition 427 ±80 mSv Dosisäquivalent als Überschlagswert. Ein halbes Marsjahr (~334 Sol) ergäbe ~219 ±41 mSv. Eingeschlossen werden Flug, Vorbelastung, Arbeitswege und persönliche Dosimetrie in der für die Mission geltenden Konvention. Beim 80-%-Budgetstand sperrt der Zeitplan neue nichtessenzielle EVA. Glas ist auf Sicht-/Inspektionsfenster mit strahlungsabschirmendem Verschluss begrenzt, mit Schutz über Hülle und Abschirmung nach C20.
- Quelle/Evidenz: RAD-Messung der Gale-Exposition und NASA-STD-3001 V1 (u. a. Karrieregrenze <600 mSv NASA Effective Dose). Die numerische Hochrechnung stellt eine Extrapolation des gemessenen Dosisäquivalents dar. [Hassler et al.](https://doi.org/10.1126/science.1244797), [NASA Human Performance](https://www.nasa.gov/reference/4-0-human-performance/).
- Restrisiko: Alters-, Körper- und Spektraleffekte sowie Frühereignisse können die verfügbare Aufenthaltszeit senken. Der Crew-Betrieb richtet sich nach der genehmigten individuellen Bilanz.

### A9 · Ergänzung 1 · Abnahme von Geometrie, Transport und Besatzungsexposition

- Antwort: Bejaht.
- Spezifikation: Pro Standort mindestens vier Geometrien als Anforderungen: ungeschützte Referenz, genutztes Habitat, SEP-Schutzraum, ungünstigster Zugangszustand. Versionsgebundener Geant4-Lauf mit Hochenergie-Ionen-/Hadrontransport und evaluierten niederenergetischen Neutronendaten. Unabhängiger PHITS-Gegenlauf am Referenzblock und mindestens am kritischen Habitatpfad. Separate Ausgaben für 400/580/1.000 MV, SEP-Spektren, Anatomie/Organdosen, Herkunftsregion der Neutronen, Belegungspfad und systematische Parameterhüllen. Ziel für Gesamtstatistik ≤5 % relativ und Neutronen ≤10 % relativ, jeweils 1σ. Freigabewerte sind U95 aus Statistik plus Material-, Geometrie- und Spektralvariationen. RAD-Benchmark und Codevergleich gemäß Nachweisen müssen vorliegen. Die örtliche Atmosphäre filtert einen Teil der SEP und GCR und produziert Sekundärteilchen. Die Abschirmung wird deshalb spektral bewertet.
- Quelle/Evidenz: Transportmethodik, Designziel und unabhängige Referenzmessung. [AtRIS-Methodenbeschreibung](https://doi.org/10.1051/swsc/2018051), [Geant4 Physics Reference Manual](https://geant4.web.cern.ch/documentation/dev/prm_html/PhysicsReferenceManual/index.html), [PHITS](https://phits.jaea.go.jp/), [Hassler et al.](https://doi.org/10.1126/science.1244797).
- Restrisiko: Codes können gemeinsame Modelle oder Quellspektren verwenden. Der Benchmark ist eine Validierung einzelner Transportfunktionen. Der Geometrie- und Materialnachweis folgt separat.


## B · Roboterschwarm

### B10 · Stückzahlen und Klassen

- Antwort: Bejaht.
- Spezifikation: Entwurfsflotte aus 3 Baggern (2 Arbeit, 1 Reserve), 2 Druckern (1 Arbeit, 1 Reserve), 6 Rovern (2 Vermessung, 2 Fracht, 2 getrennt geführte Rein-Kandidaten für Eis), 2 Aufklärungsdrohnen und 4 kleinen Wartungsrobotern für zugängliche Module. Das ergibt 17 Einheiten. Die Mindestflotte im Überlebensbetrieb umfasst einen Vermessungsrover, einen Frachtrover und zwei Wartungsroboter. Eisgeräte zählen jeweils erst nach ihrer eigenen Freigabe als verfügbar.
- Quelle/Evidenz: Annahme aus N+1 für Bau- und kritische Transportfunktionen. Mars-Flugerfahrung liefert einen Machbarkeitsnachweis für die Klasse Aufklärung. [NASA, Ingenuity](https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/).
- Restrisiko: Gemeinsame Software, Ladeeinrichtungen und Staub können parallel mehrere Geräte außer Betrieb setzen. Die Basis bleibt mit stationärer Sensorik und eigenen Überlebensreserven betriebsfähig.

### B11 · Leistung, Akkus, Ladezyklen und Redundanz

- Antwort: Bejaht.
- Spezifikation: Auslegungsannahmen je Einheit (Arbeitspunkt ±20 %): Bagger 6 kWe, Drucker am Netz 8 kWe, Vermessungsrover 0,7 kWe, Frachtrover 1,2 kWe, Eisrover 2,0 kWe inklusive Bohrwerkzeug, Drohne 0,4 kWe Flugspitze, Wartungsroboter 0,12 kWe. Nominale Akkus in dieser Reihenfolge 20 kWh, stationäre Abschalt-USV, 2 kWh, 4 kWh, 5 kWh, 0,16 kWh und 0,5 kWh (mobile Kapazität ±20 %). Einsatzplanung nutzt 30–80 % SOC und höchstens einen äquivalenten Vollzyklus je Sol. Auf der Basis sind zwei verschiedene Ladeabgänge mit zusammen 4 kW im Ladefenster vorgesehen, davon mindestens ein überlebensfähiger Abgang für Vermessung und Wartung. Gleichzeitig eingesetzte Einheiten werden über C18/D24 begrenzt.
- Quelle/Evidenz: Entwurfsannahmen. Beispiel Bagger: 20 kWh × 0,8 Kälte-/Alterungsfaktor × 0,50 nutzbares Fenster / 7,2 kW ergibt 1,11 h konservatives mobiles Arbeitsfenster. Längere Bauzeit erfordert Kabelbetrieb oder eingeplanten Wechsel.
- Restrisiko: Tiefe Temperatur, Anfahrstrom und Alterung können das Fenster weiter senken. Jeder mobile Auftrag benötigt prognostizierte Rückkehrenergie mit Sicherheitsmarge von mindestens 20 % der geplanten Rückkehrenergie.

### B12 · Autonomie pro Klasse

- Antwort: Bejaht.
- Spezifikation: Bagger und Drucker führen freigegebene lokale Arbeitspläne aus und stoppen an Geofence, Last- oder Strukturgrenze. Vermessungs- und Frachtrover planen innerhalb freigegebener Kartenkorridore. Eisrover hält ohne gültiges Zonen- und Instrumententicket vor dem Eingriff. Drohne besitzt lokale Flugregelung, einen genehmigten Korridor und eine sichere Landelogik ohne Bodenlink. Wartungsroboter führen validierte Diagnosen und Modulwechsel innerhalb ihrer mechanisch verriegelten Grenzen aus. Automatische Haltebefehle wirken lokal innerhalb 1 s nach lokalem sicheren Trigger. Die Erde autorisiert Aufträge und Parameter zeitversetzt.
- Quelle/Evidenz: Auslegungsvertrag, Lokalausführung E33/E34 und Vorgeschichte von Bordautonomie. [NASA, Mars Helicopter](https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/).
- Restrisiko: Karten- und Wahrnehmungsfehler außerhalb getesteter Bedingungen können mehrere Robotertypen betreffen. Sensorwiderspruch führt zum sicheren Halten oder Rückzug.

### B13 · Mesh, Latenz, Bandbreite und Ausfälle

- Antwort: Bejaht.
- Spezifikation: Zwei getrennte lokale Pfade über Faser zu stationären Knoten und Funk-Mesh für Mobile. Annahmen für den qualifizierten Abdeckungsbereich sind ≥1 Mbit/s Nutzdaten für Einsatztelemetrie, geplantes P99 ≤300 ms über maximal vier Funkhops und ≤50 ms für kabelgebundene Leittechnik. Ein verkabelter Interlock und Bordschutz übernehmen zeitkritische Funktionen. Anwendungsebene nutzt priorisierte Ereignisse, lokale Speicherung und DTN für den Erdpfad. Nach 3 s ohne Mesh-Heartbeat halten mobile Roboter einen gefährlichen Auftrag oder gehen in den vorab geprüften Rückzug. L76–L78 spezifizieren Intervalle, Nachrichtenklassen und Annahmen für den Linktest.
- Quelle/Evidenz: HY10-Anforderungen und DTN-Transportstandard. [IETF, Bundle Protocol Version 7](https://www.rfc-editor.org/rfc/rfc9171).
- Restrisiko: Staub, Überdeckung und Gelände können Schattenzonen erzeugen. Rauchtest je Korridor und Abdeckung aus zwei Pfaden sind Voraussetzung für unbegleitete Nutzung.

### B14 · Selbstreparatur und Grenzen der Reproduktion

- Antwort: Bejaht.
- Spezifikation: Autonome Reparatur umfasst Diagnose, Reinigung, Kabel-/Sensor-/Akkumodulwechsel mit Verriegelung und eine signaturgeprüfte Inbetriebnahme. Drucker fertigen freigegebene, unbelastete Halter und Schablonen aus lokal nachgewiesenem Material. Vermehrungsobergrenze der Flotte: 17 gleichzeitig inventarisierte aktive Einheiten bis E34-Freigabe. Steuerplatinen, Batterien, Präzisionsdichtungen und neu registrierte Roboter laufen über inventarisierten Ersatz oder Erdlieferung. Wiedereinschalten nach sicherheitsrelevanten Reparaturen verlangt zwei Prüfinstanzen.
- Quelle/Evidenz: Entwurfsentscheidung, Ersatzteilkonzept F50 und Sicherheitsarchitektur E33–E39.
- Restrisiko: Ausfälle einzelner Spezialteile können die entsprechende Betriebsart beenden. Werkzeuge und Ersatzteile der Bewohner führen diese nach E32 selbst.

### B15 · Bioburden-Anforderung je Rover

- Antwort: Bejaht.
- Spezifikation: Für diese Marsarchitektur werden Landeeinheit und Roverbestand einzeln inventarisiert und gemeinsam bilanziert. Konservativer Vergabevertrag für die IVa-Gesamtmission: höchstens 300 Sporen/m² mittlere zugängliche Oberfläche, 3×10⁵ Sporen auf Oberflächen und 5×10⁵ Sporen einschließlich eingeschlossener und verkapselter Belastung. Bagger, Routine-, Fracht- und Wartungsrover erhalten interne Oberflächenbudgets von höchstens 100 Sporen/m² je Gerät mit dokumentierter U95; die verbindliche Gesamtbilanz bleibt zusätzlich erhalten. Für IVc-Fall 2 wird der zugangsgetrennte, direkt kontaktierende Teilsatz des Eisroboters auf ein zulässiges Gesamtmaximum von 30 Sporen qualifiziert und gegen Rekontamination gesichert. Bei ungültigem Nachweis bleibt das Gerät außerhalb der Zone.
- Quelle/Evidenz: COSPAR-Politik, Abschnitte 6.1.2.2.2 und 6.1.2.2.4, sowie HY10-interne Sicherheitsmarge. [COSPAR Policy on Planetary Protection](https://cosparhq.cnes.fr/assets/uploads/2026/01/SRT_224_Editorial_PPP-Nov-2025.pdf).
- Restrisiko: Probennahme, Assay-Empfindlichkeit und Nischen können falsch niedrige Zählungen liefern. Freigabe kombiniert Prozessvalidierung, Teilbilanz und überwachte Integrität.

### B16 · Zutritts- und Kontaminationsmatrix

- Antwort: Bejaht.
- Spezifikation: Z0 saubere Lager-/Übergabesektion, Z1 freigegebener Normalbereich, Z2 potenziell sensibles Eisgebiet mit ungeklärter Klassifikation, Z3 Special Region. Standard-Bagger und Drucker bleiben in Z1. Vermessungsrover und Drohnen beobachten Z2 aus genehmigten Routen ohne Kontakt. Z3 bleibt per Geofence gesperrt und erhält ausschließlich einen qualifizierten, von der zuständigen Stelle freigegebenen IVc-Kanal. Eiswerkzeuge, Lager, Wege und Probengehäuse sind getrennt und werden bei Zustandswechsel gesperrt. Detaillierte Matrix einschließlich Fracht- und Wartungsrobotern in den [Nachweisen](HY10-Nachweise.md#b-planetenschutz). 
- Quelle/Evidenz: COSPAR IVc, Kreuzkontaminationsprävention, konservative Policy für ungeklärte Zonen und FMEA. [COSPAR Policy on Planetary Protection](https://cosparhq.cnes.fr/assets/uploads/2026/01/SRT_224_Editorial_PPP-Nov-2025.pdf).
- Restrisiko: Untergrundströme, Staub und Wärme können die Abgrenzung verändern. Bei neuem Befund frieren Zonen und Kontaktaufträge ein, bis die zuständige Stelle die Karte erneut freigibt.

### B17 · Ergänzung 5 · Prüfnachweis und Unterbrechung der Rein-Kette

- Antwort: Bejaht.
- Spezifikation: Freigabedossier enthält Belastungsinventar, Assay-Grenze in Sporen/m², validierte Reduktionsleistung, Prozess- und Transportprotokolle, Werkzeughistorie und autorisierte Zonenkarte. Annahme für einen ergänzenden Test bei 0 beobachteten Kolonien: mindestens 0,10 m² Stichprobe und untere Wiederfindung 0,40 ergeben U95 ≤74,9 Sporen/m² im Poisson-Modell. Für gleichartig exponierte Direktkontaktflächen kann bei Gesamtfläche 3 m² und wirksamer geprüfter Fläche 0,6 m² dieselbe Rechnung U95 ≤15 Sporen insgesamt ergeben. Der gültige IVc-Nachweis enthält die geforderte Verfahrensvalidierung. Jede ungesicherte physische Berührung, gebrochene Plombe, ungültige Werkzeughistorie oder Zonenkartenabweichung setzt den Ausgang auf gesperrt.
- Quelle/Evidenz: COSPAR IVc und berechnete Poisson-Obergrenze −ln(0,05) bei Nullereignis, normiert mit wirksamer Probefläche. [COSPAR, § 6.1.2.2.4](https://cosparhq.cnes.fr/assets/uploads/2026/01/SRT_224_Editorial_PPP-Nov-2025.pdf).
- Restrisiko: Die Poisson-Rechnung setzt ein repräsentatives Stichprobenmodell voraus. Teilflächen mit anderer Historie werden unabhängig bilanziert.

## C · Basiskonstruktion

### C18 · Lageplan für Habitate, Gewächshaus, Energie und Kühlung

- Antwort: Bejaht.
- Spezifikation: Drei segmentierte Druckvolumen für sechs Personen: Wohnen 120 ±15 m³, Technik/Medizin 80 ±10 m³ und unabhängiger Schutzraum 50 ±5 m³. Ein 60 ±10 m³ Pflanzen-/PBR-Pilot ist separat absperrbar. Zwei Luftschleusen mit getrennten äußeren Ausgängen, ein überdeckter interner Verbindungsgang und ein zweiter Druckbereich als Rückzug. Annahme für das Layout: Energieanlage 2,0 ±0,2 km vom Habitat, Zone für Bauabläufe ≥100 m von sauberen Übergaben und getrennte Routen für Bagger/Eisgeräte. Kühlerflächen der Energieanlage sind verteilt. Wärme- und Kühlkreise des Habitats laufen getrennt und mit absperrbarem Wärmetauscher.
- Quelle/Evidenz: Systementwurf mit getrennten Ausfallräumen, Lasten D24 und Wärmeabfuhr D30. [NASA, Mars Surface Power Study](https://ntrs.nasa.gov/citations/20160002628).
- Restrisiko: Gelände, Einfallsrichtung und Sichtlinien können Abstände vergrößern. Die Planzeichnung wird nach Vermessungs- und Strahlungsgates in örtliche Koordinaten überführt.

### C19 · ISRU- und Importquote je Massengrenze

- Antwort: Bejaht · Näherung.
- Spezifikation: Annahme für die permanent installierte Standortmasse: 1.500 ±420 t lokales Schüttgut und 90 ±20 t importierte Hüllen, Systeme und Einbauten. Nominal 94,3 % lokal mit Intervall 90,8–96,5 % aus Extremen, in der Standortbilanz ohne Treibstoff, Vorräte und mobile Flotte. Beispielmengenrechnung: 300 m² nominelle Überdeckungsgrundfläche × 3,0 m × 1,6 t/m³ = 1.440 t für eine vereinfachte prismatische Decke plus lokales Fundamentgranulat. Drucktragende, lebenswichtige, elektrische und Rein-Systeme werden zu 100 % importiert. Lokal gedruckte Teile übernehmen ausschließlich qualifizierte Sekundärlasten.
- Quelle/Evidenz: Rechenansatz aus C20, Materialannahmen A2 und Abgrenzung in den Nachweisen.
- Restrisiko: Überstände, Böschungen und Verdichtung sind im Flächenmodell unaufgelöst. Die Quote ist eine Entwurfsnäherung. Vor Crewtransport gibt es einen getrennten Verwiegungs- und Qualifikationsbeleg.

### C20 · Druckverfahren, Strukturintegrität und Abschirmung

- Antwort: Bejaht.
- Spezifikation: Druckhülle als von der Erde geprüfte metallische oder faserverstärkte Baugruppe mit druck- und alterungsqualifizierter Naht. Betriebsannahme 70 ±2 kPa absolut und O₂-Partialdruck 20 ±1 kPa. Überdeckung 3,0 ±0,3 m Regolith (nominell 480 g/cm²), auf unabhängig bemessener Stützstruktur. Die Röhrenoption verlangt 5,0 ±0,5 m gemessene Decke plus Zugangsschutz und Felsstabilitätsprüfung. Druckverfahren für nicht drucktragende Teile ist schichtweiser lokaler Auftrag in qualifiziertem Testfeld. 105 kPa Prüfdruck als Entwurfs-Prüfpunkt auf der Hülle im qualifizierten Werk, sofern die anwendbare Strukturvorschrift ihn bestätigt. Abnahme mit Dichtheit, Rissüberwachung, Lastverteilung, freier Fluchtöffnung und A9. Bei 3,0 m × 1.600 kg/m³ × 3,71 m/s² ergibt die Decke nominal 17,8 kPa Auflast, aus Dicken- und Dichtespanne 14,0–22,0 kPa vor Bau-/Spitzenlasten.
- Quelle/Evidenz: Gewichtsrechnung, Auslegungsannahmen sowie druckbezogene System- und Humananforderungen. [NASA-STD-3001 Volume 2](https://standards.nasa.gov/standard/NASA/NASA-STD-3001-VOL-2).
- Restrisiko: Risswachstum, Sauerstoffverträglichkeit, Feuer, Setzung und Druckwechsel erfordern Auslegung für Lastkombinationen. Leck- und Festigkeitsnachweis je Hülle wird mit einer konfigurationsgebundenen Abnahme hinterlegt.

### C21 · Luftschleusen, Druckkaskaden und Schutzräume

- Antwort: Bejaht.
- Spezifikation: Zwei separat absperrbare Druckzonen im Nennbereich 70 ±2 kPa, kontrollierter Transfer über Luftschleusen, im Gleichdruckzustand Soll-Differenz quer zur Schmutzgrenze 50 ±25 Pa zugunsten der sauberen Seite mit Ventil- und Türfreigabe. Im Normalbetrieb nie beide Türen eines Schleusenpfads zugleich offen. Zwei unabhängig versorgte Rückzugsbereiche, jeder für sechs Personen und ≥72 h im Schutzprofil. Pro Bereich sind 1,50 ±0,15 MWh Batterie brutto, ≥18 kg nutzbares O₂, ≥22 kg nutzbare CO₂-Abscheidekapazität, ≥110 kg Wasser und ein eigener Funkpfad vorgesehen. Der Batterieansatz liefert am unteren Kapazitätswert bei 80 % Entladetiefe und 90 % Lieferwirkungsgrad 972 kWh bzw. 73,6 h bei 13,2 kW. Diese Vorräte werden separat nachgewiesen und nicht doppelt gebucht. Physische Ausgänge führen auf getrennte Wege. Bei Alarm sperrt ein lokaler Interlock und routet den Transfer.
- Quelle/Evidenz: HY10-Auslegungsvertrag, Druckregelung C20, Energiereserve D23, Fehlerfälle E35 und G53.
- Restrisiko: Zwei Risse und gemeinsamer Brand können beide Druckzonen gefährden. Deshalb erfolgt das Schlafzimmer-/Schutzraumlayout ohne gemeinsame Brandführung und mit zwei getrennten Luftleitungen.


## D · Energie und Lebenserhaltung

### D22 · Primär- und Sekundärenergie

- Antwort: Bejaht · Näherung.
- Spezifikation: Vier unabhängige 10-kWe-Quellen auf Basis qualifizierter Oberflächenreaktoren als Technologiekorridor. Annahmen je Einheit 10 ±1 kWe netto am eigenen Ausgang und 96 ±1 Prozentpunkte DC-Übertragungswirkungsgrad. Nominell 38,4 kWe am Basisbus, N−1 nominal 28,8 kWe und konservativ 25,65 kWe. 25 kWp PV nominal bei definierter klarer Mars-Referenz ergänzen den Betrieb. ±5 kWe sind die angenommene Sensitivität gegenüber dieser klaren Referenz. Gesicherte PV-Leistung im Entwurfssturm 0 kWe. RTG erhält 0 kWe im zentralen Lastbudget. P0 ist unabhängig von PV und Industrie.
- Quelle/Evidenz: NASA bewertet Spaltung und Solar als Marsoptionen und hat das Kilopower-Prinzip im kleineren KRUSTY-Test demonstriert. Quellleistung, Spannweite und Anordnung sind Annahmen für HY10. [NASA NTRS, Fission Surface Power](https://ntrs.nasa.gov/citations/20160002628), [NASA, KRUSTY](https://www.nasa.gov/centers-and-facilities/glenn/nasa-demonstrates-kilopower-reactor-to-provide-safe-and-plentiful-nuclear-power-for-human-exploration/).
- Restrisiko: Flugstatus, Abstände und garantierte Leistung sind beschaffungs- und standortabhängig. Das Modul erhält eine eigene Aufstellungs- und Zulassungsprüfung.

### D23 · Speicher, Lastmanagement und Winterbetrieb

- Antwort: Bejaht.
- Spezifikation: Basisbatterie 120 ±12 kWh, harte Mindest-SOC 20 %, Lieferwirkungsgrad im unteren Szenario 90 %. Bei gefülltem Speicher sind mindestens 77,76 kWh am Bus verfügbar. Das entspricht 3,93 h bei P0 am oberen Lastwert 19,8 kW. USV-Ziel ≥45 min bei P0 auch während Umschaltung und Dielektrikprüfung. Zwei getrennte DC-Quell- und Abgangsstränge mit abgesicherter Kuppelstelle. Strom- und Wärmegrenzen werden mindestens 1/s geprüft. Winterpfad erfüllt die Überlebensfunktion für 30 Sol mit 0 kWe PV durch stationäre Quellen und die Vorräte nach D26.
- Quelle/Evidenz: Auslegungsrechnung 108 kWh × 0,80 × 0,90 und dokumentierte Lastgrenzen D24. Die Zahlen sind aus den Annahmen konservativ abgeleitet.
- Restrisiko: Energiealterung und Kaltstart mindern Reserven. Mindestens einmal pro 30 Sol wird der obere Bedarf an einem getrennten Strang getestet. Missionsstart verlangt gemessene Kapazität unter Winterlast.

### D24 · Lastkurve über einen Mars-Sol

- Antwort: Bejaht.
- Spezifikation: P0 Lebenserhaltung, Druck-/Thermosystem, Lokalsteuerung und lebenswichtige Pumpen 18 ±1,8 kW. P1 Kommunikation, allgemeine Diagnostik und Bereitschaft 3 ±0,3 kW. Nur eine Produktion P2 pro Zeitfenster, Lastannahmen je Produktivposten ±10 %. Die nominelle Kurve ab lokaler Solzeit 0 h ist 21 kW (0–6 h), 27 kW Wasser (6–9 h), 27 kW Bagger mit Leistungsgrenze am Bus (9–12 h), 29 kW Drucker (12–16 h), 26 kW Industrie-Elektrolyse (16–20 h), 25 kW Laden (20–22 h), wieder 21 kW (22–24,65979 h). Sollbedarf 613,86 kWh/Sol (Annahmenhülle ±61,39 kWh/Sol), nomineller Spitzenwert 29,0 kW, oberer 31,9 kW. Bau/Produktion startet nur bei gemessener Leistungsreserve.
- Quelle/Evidenz: Integration der Schichtkurve, Trennung von P0-Basiswasser/O₂ und industrieller P2, reproduzierbare [Lastdaten](Lastkurve.csv).
- Restrisiko: Momentane Lastsprünge und Temperaturschübe können einzelne Fenster verkürzen. Leistungsbegrenzer und Minutentakt-Überwachung schließen Folgeoperationen ein.

### D25 · Ausfall eines Reaktors

- Antwort: Bejaht.
- Spezifikation: Wasserextraktion und übrige P2-Produktion werden zuerst abgeworfen, im Entwurf ≤1 s ab erkanntem Verlust der Quellleistung. P0 und P1 bleiben versorgt. Worst-Case N−1 25,65 kWe minus P0/P1 23,10 kW ergibt 2,55 kW gesicherte Reserve. P2 darf nach ≥10 min stabiler Versorgung zurückkehren, wenn die gemessene untere Leistungsgrenze zusätzlich die Obergrenze der angeforderten Last und 1 kW Betriebsreserve deckt. N−2 konservative Busleistung 17,10 kWe reicht im Szenario für den getrennten Schutzprofilbedarf 12 ±1,2 kW. N−3 löst das Batterie-/Rückzugsgate aus.
- Quelle/Evidenz: 3 × 9 kWe × 0,95 = 25,65 kWe; 2 × 9 kWe × 0,95 = 17,10 kWe. Schaltfälle und Vorratsnachweis D23/D26 und G53.
- Restrisiko: Zwei Netzstränge können durch physische gemeinsame Ereignisse ausfallen. Die Schutzzone nutzt unabhängige Leitungswege. Jeder Wiederanlauf ist gegen Lastsprung und aktuell verfügbares Reserveinventar gesperrt.

### D26 · Wasser, Sauerstoff und Nahrung im Habitat

- Antwort: Bejaht · Näherung.
- Spezifikation: Sechs Personen, Annahmen je Sol: 30 ±6 kg Wasserumlauf bei Rückgewinnung 95 ±2 Prozentpunkten (Frischbedarf 1,50 kg/Sol, Hülle 0,72–2,52), 5,22 ±0,522 kg O₂-Verbrauch, 6,18 ±0,618 kg CO₂-Abgabe und 3,84 ±0,768 kg Nahrung trocken. Zwei getrennte physikochemische O₂-/CO₂-Pfade, Wasseraufbereitung und unabhängige Vorräte. Mindestvorrat vor Crew-Transit 1.100 kg freigabefähiges Wasser, 180 kg nutzbares O₂, ≥210 kg belegte Not-CO₂-Abscheidekapazität und 4.500 kg trockene Nahrung. 30 Sol mit vollständigem Verlust von Wasserrecycling und O₂-Nachproduktion erfordern im oberen Szenario 1.080 kg Wasser, 172,26 kg O₂, 203,94 kg CO₂-Abscheidung und 138,24 kg Nahrung. Der Nahrungsbestand deckt insgesamt bis zu 976 Sol im oberen Verbrauchsszenario von 4,608 kg/Sol. Darin sind 30 Sol Störfall und weitere 900 Sol Planungshorizont enthalten. Pflanzenlieferung und industrielle Produktion stehen mit 0 kg/Sol im Überlebensbudget. Die Bilanz führt Änderungen, Ausgänge und Ergänzungen getrennt.
- Quelle/Evidenz: Annahmen für eine sechsköpfige Crew mit technischem Referenzpunkt ISS-Wasserrecycling und Lebenserhaltung. [NASA, ISS Water Recovery Milestone](https://www.nasa.gov/missions/station/iss-research/nasa-achieves-water-recovery-milestone-on-international-space-station/), [NASA, BVAD 2022](https://ntrs.nasa.gov/citations/20210024855).
- Restrisiko: Medizin, Hygiene, Kulturverluste und Verbrauchsstreuung können Lasten ändern. Eine vollständig stofflich geschlossene Nahrungsproduktion wäre weitergehende Technik. Die Näherung erfüllt die definierte Missionsdauer über gemessene Vorräte und begrenzte Stoffkreise.

### D27 · Abfall, Recycling und Prozessverluste

- Antwort: Bejaht.
- Spezifikation: Wasser: Verluste 5 ±2 Prozentpunkte je durchgesetztem Nassstrom, als Reject, unverfügbarer Dampf und Rückstände einzeln protokolliert. Trockene gemischte Verpackungs-/Verbrauchsstoffe als Annahme 3,0 ±0,6 kg/Sol, davon 60 ±10 Prozentpunkte physisch wiederverwenden oder als getrenntes Material umnutzen. Nominal 1,80 kg/Sol zurück in ausschließlich nichtkritische Nutzung und 1,20 kg/Sol in versiegelte Lagerung. Labor- und biologische Abfälle bleiben in eigener Bilanz, 0 % freigegeben für den lebenswichtigen Kreislauf. Tagesabschluss über Zu-/Abgänge, Vorratsänderungen, Instrumentenunsicherheit und Abweichungsalarm bei Bilanzrest >2 % des jeweiligen umgesetzten Chargengewichts als Anforderung.
- Quelle/Evidenz: Annahmen und Kontrollgleichung in D26/D29. ISS-Referenz zeigt die getrennte Funktion Wassergewinnung. [NASA, ECLSS](https://www.nasa.gov/reference/environmental-control-and-life-support-systems-eclss/).
- Restrisiko: Vermischung, Materialalterung und Aufnahmerückstände schränken Reuse ein. Abfalllager wird auf den ungünstigen Fall mit 0 % stofflicher Wiederverwendung bemessen.

### D28 · End-to-End-Energie pro kg Wasser, O₂ und CH₄

- Antwort: Bejaht · Näherung.
- Spezifikation: Annahme für flach erreichbares, klassifiziertes Rohmaterial aus einem freigegebenen Feld: 1,70 [1,00–3,00] kWh je kg aufbereitetes Wasser einschließlich Fördern, Transport, Auftauen, Filtern und Restbehandlung. O₂ aus separater Wasserelektrolyse bis zum Druckspeicher 8,77 [6,95–11,49] kWh/kg O₂. Im atmosphärisch gespeisten gemeinsamen Sabatier-Zweig einschließlich Wasser, CO₂-Aufnahme, Elektrolyse, Hilfslasten und Gasverdichtung: 13,43 [10,51–18,10] kWh je kg CO₂ oder 9,05 [7,18–11,97] kWh/kg O₂ sowie 37,21 [28,98–50,63] kWh/kg CH₄. Die letzten beiden Quotienten verwenden dieselbe gekoppelte Energie und sind jeweils auf das genannte Neben- bzw. Hauptprodukt bezogen. Bereitstellung als Flüssigtreibstoff erhält zusätzlich eine separate Hüllrechnung für Kälte und Lagerung.
- Quelle/Evidenz: Energie aus dem Stoffstrommodell D29, 52 [45–60] kWh/kg H₂ für die Systemelektrolyse als Annahme. [U.S. DOE, PEM Electrolysis Targets](https://www.energy.gov/cmei/fuels/technical-targets-proton-exchange-membrane-electrolysis).
- Restrisiko: MFF-Tiefengewinnung und stationsspezifische Verluste befinden sich außerhalb dieser Hülle. Die Startgröße einer Anlage richtet sich nach gemessenem kWh/kg und nach P2-Fenster.

### D29 · Geschlossene H₂O/H₂/O₂/CO₂/C-Bilanz mit Verlustpfaden

- Antwort: Bejaht.
- Spezifikation: Rechenbasis ist 1,000 kg tatsächlich umgesetztes Außen-CO₂. Unumgesetztes CO₂ wird getrennt rückgeführt oder im Reject als eigener Bilanzstrom gemessen. 0,18322 kg H₂ werden stöchiometrisch verbraucht, 0,18696 kg erzeugt und 0,003739 kg als erfasste H₂-Spülmenge aus dem Prozess geführt. H₂-Spülverlust 2 [0,5–4] %. Elektrolysewasser 1,67082 kg, Sabatier-Kondensat 0,81870 kg, davon bei 5 [2–10] % Kondensatverlust 0,77776 kg Rückführung und 0,04093 kg Reject. Frischwasser 0,89305 [0,84330–0,96880] kg. Produkte 1,48385 [1,46148–1,51477] kg O₂ und bei 1 [0,5–2] % CH₄-Spülverlust 0,36088 [0,35723–0,36271] kg CH₄ im Speicher und 0,003645 kg CH₄ im erfassten Spülpfad. C im Treibstoff 0,27018 [0,26745–0,27155] kg, C im CH₄-Spülpfad 0,002729 kg nominal. Der Treibstoffpfad bezieht sein C vollständig aus Außen-CO₂. Zugelassener C-Abzug aus dem Habitat 0 kg/Sol. Prozessgas-Verluste werden mengenmäßig erfasst und bleiben vom Atemluftsystem isoliert.
- Quelle/Evidenz: Reaktionen und atomare Bilanzen aus H-, C- und O-Stoffmengen. Der nominelle H₂/CO₂-Quotient folgt aus 4 × 2,01588/44,0095. Verlustraten sind Annahmen. [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/).
- Restrisiko: Unvollständige Umwandlung oder Analytikausfall kann CO₂, Wasser und Gasausbeute verschieben. Ein Linien-Abnahmetest erfasst reale Purge- und Konversionspfade und friert den Produktionsauftrag bei Bilanzüberschreitung ein.

### D30 · Ergänzung 4 · Kraftwerkabstand und Wärmeabfuhr

- Antwort: Bejaht · Näherung.
- Spezifikation: 2,0 ±0,2 km Aufstellabstand als Annahme, mit Geländeabschattung, separaten Leitungswegen und Strahlungsbudget an der Crewposition. Bei 10 kWe und Netto-Wirkungsgrad 0,30 ±0,05 werden 23,33 kW Wärme erzeugt. Unterer bis oberer Wert für 9–11 kWe und den Wirkungsgradbereich: 16,71–33,00 kW. Radiatorprüfung mit effektiver Mindestemissivität 0,80, Paneltemperatur mindestens 340 K, Effektivsenke bis 243 K und Degradations-/Sichtfaktor ≥0,60 liefert nominell konservative 269 W/m². Erforderliche aktive Fläche bei 33 kW rund 123 m² je 10-kWe-Modul. Entwurfsfläche ≥140 m² wirksam je Modul mit separaten Schleifen und weiterer Redundanz oder Abregelung bei Schleifenausfall. Die zulässige Distanz ergibt sich aus der tatsächlichen Quelle und Geometrie.
- Quelle/Evidenz: Stefan-Boltzmann-Bilanz mit den genannten Annahmen und Leistungsredundanz D25. [NASA, Mars Surface Fission Power Design Study](https://ntrs.nasa.gov/citations/20190032521).
- Restrisiko: Staub, bestrahlte Flächen, Einbauwinkel und Alterung beeinflussen Wärmeabfuhr und Neutronen-/Gamma-Bilanz. Die Aufstellung braucht gekoppelte Wärme-, Dosis- und Verfügbarkeitsnachweise.

### D31 · Ergänzung 3 · Tageskapazität und Herkunft der Vorräte

- Antwort: Bejaht · Näherung.
- Spezifikation: Für das dreistündige Wasserfenster mit 6 kW (18 kWh ±10 %) folgt 10,59 kg nominal beziehungsweise 5,40–19,80 kg gereinigtes Wasser je Sol aus D28, sofern geeignetes Rohmaterial vorliegt. Das Elektrolysefenster 5 kW × 4 h liefert 20 kWh für den Elektrolyseanteil. Für ein exemplarisches Gesamtbudget von 20 kWh in allen gekoppelten Teilprozessen liefert D28 rechnerisch 1,49 kg CO₂-Durchsatz, 2,21 kg O₂ und 0,54 kg CH₄ nominal, mit 1,10–1,91 kg CO₂, 1,67–2,79 kg O₂ und 0,39–0,69 kg CH₄ aus den Eigenszenarien. CO₂-Aufnahme und Speicherung sind in P2 eigens zu buchen, bevor das Beispiel eine Produktionsfreigabe wird. Bei Rohstoff- oder Anlagenverlust wird mit verifizierten D26-Vorräten und P0 gearbeitet.
- Quelle/Evidenz: Produktionsrate als Energie geteilt durch spezifischen Bedarf, gekoppelte Massen- und Energiegrenzen im Rechenmodell. Das Stromprofil ist Szenario, keine Anlagenmessung.
- Restrisiko: Strom allein garantiert keine Produktionsrate. Maschinenstunden, beaufsichtigte Zone, Reinheit und Verbrauchsprofile limitieren die nutzbare Chargenmenge.


## E · Duo-Team und lokale Sicherheitsarchitektur

### E32 · Rollen Deimos, Phobos und Bewohner

- Antwort: Bejaht.
- Spezifikation: Deimos plant Bau, Betriebsmittel, Transport und Wiederanlauf. Phobos überwacht Ökologie, Struktur-, Energie- und Planetenschutzgrenzen und kann laufende Duo-Aufträge sperren. Lokale Schutzcontroller besitzen die Freigabe und Ausführung der Schutzfunktionen. Bewohner führen eigene Werkzeuge und Material. Standardisierte Aufträge enthalten mindestens Aufgaben-ID, Anlage, Handlungsklasse, gemessenen Bedarf, Menge mit Einheit, Evidenz-ID und Ablaufzeit. Jede Aufgabe hat genau eine aktive Ausführung. Doppelte PV-Anfragen werden über Bedarf und Anlage zusammengeführt. Bei erreichtem Budget von 25 kWp oder erfülltem Bedarf schließt der Planner den Auftrag. Eine Erweiterung ändert den Vertrag über E34.
- Quelle/Evidenz: HY9-Qualifikation mit begrenzten Bewohnerfragen und getrennten Rollen. HY10 präzisiert Zuständigkeit und Einmaligkeit. [Systemrollen und Schutzregeln](HY10-Nachweise.md#e-autonomie).
- Restrisiko: Ein falsch modellierter Bedarf kann echte Arbeit unterdrücken. Neue Evidenz darf eine abgelaufene Aufgabe nach der normalen Freigabelogik wieder öffnen.

### E33 · Konsens, Veto und Eskalation

- Antwort: Bejaht.
- Spezifikation: Lokale Schutzaktion erhält Vorrang vor allen Missionsaufträgen. Begrenzte, reversible Arbeiten laufen mit einzelnem zuständigem Kern, aktivem Geräteschutz und zulässigem Budget. Geprüfte größere Arbeiten benötigen Deimos- und Phobos-Zustimmung zur identischen Aktion, Zustandsrevision und Frist. Phobos und der lokale harte Interlock sperren Risikozuwachs. Bei ausbleibender Zustimmung läuft die sichere Betriebsart. Änderung von Mandat, Zonenklasse, aktiver Sicherheitsversion oder Erweiterung benötigt zusätzlich autorisierte Erd-Freigabe. Ein lokaler Tablet- oder Konsolenbefehl wirkt über denselben Schutzcontroller.
- Quelle/Evidenz: Vorgängermodell HY9, Entscheidungsmatrix E34 und ausführbare Regelreferenz im Prüfpaket.
- Restrisiko: Gemeinsamer Sensor- oder Compilerfehler kann trotz Zustimmung vorliegen. Hardwaregrenzen und Diversitätsprüfungen haben separate Evidenzketten.

### E34 · Exakte Entscheidungsmatrix pro Handlung

- Antwort: Bejaht.
- Spezifikation: Deimos allein darf auf freigegebenen Pfaden vermessen, eine deduplizierte Aufgabe anlegen, Standardfracht bewegen und einen begrenzten Diagnoseablauf starten. Beide Kerne müssen Routinebau im bisherigen Vertrag, Bauablauf nach Störung, P2-Wiederanlauf, Druckzonen-Wiederöffnung oder einen qualifizierten Kontaktauftrag bestätigen. Erde zusätzlich nötig für Erstfreigabe eines IVc-Einsatzes, neue Aufstell-/Druckzonengeometrie, Sicherheitsgrenzen oder Steuergewichte in aktiver Version, PV-/Flottenausbau und manifestierte Notfall- oder Forschungsmodullieferung. Unmittelbares Abwerfen, Evakuieren und sichere Druckzonen-Isolation sind vorab delegierte lokale Schutzaktionen. Die [Matrix](HY10-Nachweise.md#e-autonomie) enthält die maschinenlesbare Entsprechung und behandelt Latenz, Veto, Nachweis und Rückfall. E2E-Erdlichtlaufzeit 8–48 min bei beidseitig 4–24 min. Bearbeitung und Unterbrechungen kommen hinzu.
- Quelle/Evidenz: NASA-Kommunikationsplanung, HY9-Störfälle sowie versioniertes HY10-Mandat. [NASA NESC, OWLT Earth–Mars](https://ntrs.nasa.gov/citations/20220002905).
- Restrisiko: Rollen können sich gegenseitig blockieren. Solche Deadlocks beeinträchtigen Produktion, während bereits freigegebene Schutzfunktionen lokal weiterlaufen.

### E35 · Risserkennung und die ersten 48 Minuten

- Antwort: Bejaht.
- Spezifikation: t0 beginnt an der qualifizierten lokalen Alarmaufnahme. ≤1 s danach halten lokale Bauaktoren betroffene Bewegung und sperren den Gefahrenbereich. Innerhalb 30 s prüft die Instrumentierung Drucktrend, Sensorqualität und sichtbaren Befund. Ein bestätigter Druckabfall oder eine harte Schutzgrenze isoliert die Zone nach lokal geprüfter Sequenz. Ziel ≤60 s für Isolation nach erkanntem Schwellenereignis, ≤5 min für Transfer anwesender Crew in den sicheren Bereich und Entlasten betroffener Stränge. Ab t0 sendet eine priorisierte Ereignismeldung mit Befund, Revisions-ID und Maßnahme. Bis t24 min bei maximaler Lichtlaufzeit wartet die Marsseite auf keinen Handshake. Zwischen t5 und t48 min hält sie Abschottung, prüft Reserven und publiziert Status nach t5, t15 und t30 min. Bei maximal 24 min je Weg erreicht eine in t24 min sofort erzeugte Antwort frühestens t48 min die Basis. Jede später verarbeitete Antwort unterliegt E42. Die Druckzone bleibt bis unabhängiger Struktur-, Druck- und Freigabeprüfung geschlossen.
- Quelle/Evidenz: 24 + 24 min Mindestlaufzeit dieses Falls. HY9 hat zusätzlich mit 6 min lokaler Bearbeitungszeit einen t54-min-Rücklauf und verzögerte Pakete geprüft. [NASA NESC, Mars-Kommunikation](https://ntrs.nasa.gov/citations/20220002905), [HY10-Ablauf](HY10-Nachweise.md#e-autonomie).
- Restrisiko: Ein schneller Strukturbruch kann unterhalb der Transferzeit eintreten. Passive Segmentierung, räumliche Trennung und physische Evakuierungsauslegung sind deshalb eigenständige Abnahmepunkte.

### E36 · Gegenseitige Selbstüberwachung

- Antwort: Bejaht.
- Spezifikation: Beide Kerne prüfen die normierten Aktionen, Zustandsversion, Kausalverlauf und zugesagte Reserve des jeweils anderen vor Zustimmung. Separate Sicherheitslogik prüft alle Commit-Anforderungen und beobachtet tatsächlichen Aktorzustand. Annahmen für den Marsbetrieb: 1 Hz Heartbeat, nach drei Fehlmeldungen Sperre für neue gemeinsame Arbeit, lokale Schutzfunktionen auf einem separaten Pfad. Zweiter Prüfer nutzt separate Sensorsignale für Druck und Leistung. Divergenz und Widerspruch sind nach H61 über ein Turn-Fenster messbar.
- Quelle/Evidenz: Drei unabhängige Kontrollpunkte im Design, technische Pfade in E33/H61 und Fehlerszenarien in G53.
- Restrisiko: Synchronisierung, Grenzwerte und gemeinsame Trainingsdaten können beide Kerne in dieselbe Richtung verzerren. Verschiedenartige Prüfer begrenzen die Abhängigkeit.

### E37 · Ethik, Abschalten und Failsafe

- Antwort: Bejaht.
- Spezifikation: Reihenfolge der vorab hinterlegten Ziele ist unmittelbarer Personenschutz, Planetenschutz über sicheren Haltezustand, Lebenserhaltung und dann Produktionsauftrag. Datenminimalität und Einwilligung für Personenkanäle gelten als Betriebsregel. Lokales Not-Aus sperrt Bewegungen und energiereiche Produktion, während medizinische Grundversorgung und habitatkritische Controller im definierten Zustand weiterlaufen. Trigger sind u. a. harter Druck- oder Zonenalarm, unzulässiger Sollwert, Netzfragmentierung einer Freigabe, fehlende Nachweise und drohender Reservebruch. Schutzcontroller arbeiten mit physischer Verriegelung und führen Ereignis-ID, Regelversion und Ergebnis.
- Quelle/Evidenz: HY10-Sicherheitsvorrang, C21/E35/G53 sowie Hazardanalyse. [NASA Systems Engineering Handbook](https://ntrs.nasa.gov/citations/20170001761).
- Restrisiko: Gleichzeitige Gefahren können konkurrierende Schutzschritte auslösen. Invariante ist das Halten des sicheren Minimalbetriebs innerhalb der getrennten Controller-Zone.

### E38 · Lern- und Anpassungsgrenzen

- Antwort: Bejaht.
- Spezifikation: Online-Optimierung darf Auftragsreihenfolgen, Routen innerhalb freier Korridore und nichtkritische Prognoseparameter im Staging anpassen. Sicherheitsgrenzen, Endpunkte der Kernrechte, Zonenkarten, Sensorqualifikationswerte, Kapazitätsgrenzen und Geld-/Frachterlaubnisse sind signierte Konfiguration. Aktive Gewichte bleiben im Betrieb unveränderlich. Jede geplante Änderung wird in Shadow, Regression und Fault-Injection gegen die vorherige Version geprüft, für die Aktivierung E34-freigegeben und mit Rückfallversion gespeichert.
- Quelle/Evidenz: Versionierte Policy und Rollout-Vertrag E45 sowie Unabhängigkeit K73.
- Restrisiko: Eine neue Offline-Version kann seltene Fälle verschlechtern. Das Prüfpaket umfasst unbeobachtete Kombinationen und der Controller bleibt bei Aktivierungsfehler auf der freigegebenen Baseline.

### E39 · Menschliche Aufsicht und Berichte

- Antwort: Bejaht.
- Spezifikation: Lokale Crew besitzt Not-Aus und die Freigabeposition für Belegungsentscheidungen nach Checklist. Erdteam erhält P0-Ereignisse sofort via DTN, Status bei kritischem Fall innerhalb 5 min vor Ort erzeugt und Routinebericht einmal pro Sol. Erdautorität bezieht sich auf definierte E34-Freigaben. Crew und verantwortliche Erde sehen Revisions-ID, Unsicherheit, Frist und die Schutzlage. Ein-Weg 4–24 min, Round-Trip 8–48 min plus Bearbeitung. Für ≥21 Sol Kommunikationsausfall wird ohne neue Erd-akzeptierte Änderungen betrieben.
- Quelle/Evidenz: Lokale Betriebsregel und angenommener Ausfalltest E46. [IETF, BPv7](https://www.rfc-editor.org/rfc/rfc9171), [NASA NESC](https://ntrs.nasa.gov/citations/20220002905).
- Restrisiko: Informationsalter nimmt während Konjunktion zu. Die Schutz- und Reserveplanung gibt dem lokalen Team einen autonomen Entscheidungsspielraum.

### E40 · Formale Entscheidungslogik

- Antwort: Bejaht.
- Spezifikation: Zustandsraum Beobachten, Vorgeschlagen, Geprüft, FreigabeAusstehend, Ausgeführt, Halten, Notbetrieb und Wiederanlauf. Einziger Weg zur produktiven Aktorwirkung ist eine atomare Commit-Prüfung mit Mandat, aktueller Revisions-ID, Zeitfenster, Budget und Interlocks. Für normal freigabepflichtige Aktion gilt formal G(commit → fresh ∧ margin ∧ interlock_ok ∧ authority_ok). Für strukturellen Alarm gilt G(hard_alarm → F≤1s motion_inhibited) in einem entsprechend getakteten Modell. Wiedereintritt aus Halten erfordert neues Ticket und aktuelle Revision. Zustandsübergänge und Witnesses stehen im [Prüfmodell](HY10-Nachweise.md#e-autonomie).
- Quelle/Evidenz: Ausführbare Referenz mit Zustands- und Eingabeprodukten, Temporal-Logic-Eigenschaften für die Controller-Spezifikation. [Lamport, TLA+](https://lamport.azurewebsites.net/tla/tla.html).
- Restrisiko: Die Modellzeit erfasst ausschließlich die implementierten Übergänge. Mechanische Reaktionszeiten werden separat gemessen. Hardwaretest, Worst-Case-Ausführungszeiten und unabhängige Codeprüfung schließen diese Ebene separat.

### E41 · Falsifikationskriterien für das Duo-Team

- Antwort: Bejaht.
- Spezifikation: Ein beobachteter unautorisierter Commit, ein Re-Open bei aktivem Strukturalarm, ein Budgetbruch des Überlebenspfades, eine mehrfache Anwendung derselben Aktion oder eine ungeprüfte Rein-Zonenverletzung falsifiziert den Sicherheitsclaim des Teststands. Ein Reaktionszeit- oder Verfügbarkeitsnachweis scheitert bei >1 s bis zur lokalen Bewegungssperre nach erkanntem harten Alarm, bei >5 min bis zum qualifizierten Crew-Schutz im Repräsentativtest oder bei >10 min bis zur Rückkehr der Freigabefähigkeit nach Auflösung eines reinen Log-/Linkfehlers ohne Sicherheitsincident. Grenzverletzung stoppt das Versionsgate und erhält reproduzierbaren Trace.
- Quelle/Evidenz: Formale Eigenschaften E40 und Fehlerkatalog G53. Zeitwerte sind Abnahmeanforderungen.
- Restrisiko: Tests können den Einsatzraum nur beproben. Kerne erhalten vor Skalierung eine erweiterte Betriebsdomäne ausschließlich nach positivem Re-Qualifikationstest.

### E42 · Späte Erd-Freigabe und Zustandswechsel

- Antwort: Bejaht.
- Spezifikation: Ticket bindet Aktion-ID, Parameterhash, Zonenkarte, Policyversion, Zustandsrevision, Wirkungsraum, Frist und einmalige Nonce. Initiales Wirkfenster ≤90 min ab lokaler Erzeugung als Entwurfsvertrag. Pufferzeiten für Uhren werden konservativ um ±1 s berücksichtigt. Am Ziel werden alle für die Aktion erforderlichen Zustimmungen, Signaturen, Nonce und Zeitfenster geprüft. Dann werden aktuelle Sensoren (≤2 s Messalter für Schutzdaten), Grenzwerte und Gefahrenrevision unter exklusivem Aktorzäunungs-Token atomar verglichen. Jeder relevante Lagewechsel macht den alten Commit unwirksam. Doppelte oder verspätete Nachrichten werden nur als Evidenz archiviert. Eine erneute Freigabe referenziert die neue Revision.
- Quelle/Evidenz: HY9 hat retimete Warteschlangen-Protokolle verworfen. Die ausführbare HY10-Regelreferenz prüft Ticketbindung, exklusiven Aktorzugriff und Ablauf. [IETF, BPSec](https://www.rfc-editor.org/rfc/rfc9172).
- Restrisiko: Sicherheitsrelevante Lageänderung kann außerhalb erfasster Variablen liegen. Physische Interlocks, akute Stop-Kanäle und unabhängige Freigabeprüfungen bleiben parallel aktiv.

### E43 · Schnittstelle zum biologischen Regelsystem

- Antwort: Bejaht · Näherung.
- Spezifikation: Separater Bio-Controller besitzt die alleinige Autorität über lokale Betriebsstellgrößen des hermetisch gekapselten, nichtgentechnisch veränderten Photobioreaktor-Piloten. Duo-Team liest signierte aggregierte Zeitreihen, kann Diagnose ersuchen und im Schadensfall vom Habitatnetz und Gasaustausch isolieren. Basisfreigaben für einen Versuch erhalten Rollen-/Sicherheitsprüfung. Lebenswichtige O₂-Regelung bleibt im abiotischen ECLSS, physisch getrennt. Datenvertrag enthält normierte Produktivität, Sensorqualität, Zonenstatus und keine direkte Stellgröße für das Duo-Team.
- Quelle/Evidenz: Entwurfsgrenze, getrennte Bilanz D26 und Funktionsanforderungen C18/G57–G59. [NASA, ECLSS](https://www.nasa.gov/reference/environmental-control-and-life-support-systems-eclss/).
- Restrisiko: Drift oder Leck kann Kapazität des Forschungszweigs senken. Die Crew-Versorgung ist vollständig im abiotischen Pfad budgetiert.

### E44 · Ergänzung 2 · Verteilte Ereignishaltung und Commit bei Partition

- Antwort: Bejaht.
- Spezifikation: Jeder Kern hält lokal ein dauerhaftes, signiert verkettetes Journal und die letzten bestätigten Zustandsrevisionen. Nach Wiederverbindung synchronisieren beide per stabilen Ereignis-IDs und monotonen Sequenzen pro Quelle. Für einen gemeinsam exklusiven Aktor entscheidet ein separater lokaler, persistent exklusiver Aktorcontroller mit persistentem Sperr-Token über Commit der zwei Zustimmungen. Zwei getrennte Replikate sind kein Mehrheitsquorum; während einer Partition werden gemeinsame Neuschreibvorgänge ausgesetzt. Lokale Schutzaktionen und freigegebene, konfliktfreie Beobachtung laufen weiter. Nach Stromverlust lädt der Controller das persistierte Aktor-Token und gleicht einen unterbrochenen Commit mit der gemessenen Aktorposition ab. Unbestätigte Wirkung bleibt gesperrt, bis der physische Zustand eindeutig ist.
- Quelle/Evidenz: Entwurfsmodell und Szenarien zum Zeitfenster E42; Standards für zeitversetzte Übertragung [IETF, BPv7](https://www.rfc-editor.org/rfc/rfc9171).
- Restrisiko: Verlust des Schreiberjournals sperrt den gesteuerten Aktor bis zum verifizierten Abgleich. Einfache Replikation garantiert keinen Fortschritt bei Link- und Controllerverlust.

### E45 · Ergänzung 2 · Periodische Gewichte und offline validiertes föderiertes Lernen

- Antwort: Bejaht.
- Spezifikation: Archive und Kandidatengewichte verbleiben auf Mars zunächst lokal. Synchronisationsfenster höchstens einmal pro 30 Sol, Bundle je Kandidat maximal 32 MiB laut Design, über verzögerungstoleranten Kanal niedriger Priorität. Zulässig sind geprüfte Kandidaten für Prognose und Forschung; Transfer nur mit Manifest, Versionshash, datenschutzgerechter Provenienz, Holdout-Metriken und rollback-fähigem Vorgänger. Aggregation der Forschungsmodule kann aus lokalen Kandidaten offline stattfinden. Aktive Schutzregeln bleiben versioniert und lokal deterministisch. Ausfall oder Verzögerung des Gewichtslinks beeinflusst keine Schutzfunktion.
- Quelle/Evidenz: L76/L78, E38 und laufzeitentkoppeltes Release-Design.
- Restrisiko: Nicht repräsentative lokale Daten und gemeinsame Fehlervariablen können Aggregationsvorteile aufheben. Prüfketten müssen auch den einzelnen Kandidaten und gemischte Bedingungen bewerten.

### E46 · Ergänzung 7 · Formale Prüfkette vor autonomem Feldbetrieb

- Antwort: Bejaht.
- Spezifikation: Abnahmefolge sind Regelmatrix und Modell, unabhängige Softwaretests, Software-in-the-Loop, Hardware-in-the-Loop, terrestrischer Missionsanalog und Marsanlauf. Pflichtfälle sind Wiederholung und verspätete Reihenfolge, Wire-Delay 4–24 min je Richtung plus 21 Sol Unterbruch, Sensorstuck, Partition, Stromverlust, ungeplante Last, falsche Zonenkarten und Fehlercluster. Deterministische Kombinationen müssen ohne Invariantenbruch durchlaufen. Zufallsbelastung wird mit festgehaltenen Seeds, Verteilung und klassifizierten Ereignissen qualifiziert. Beispiel für 10.000 unabhängige, repräsentativ gezogene Vorfälle mit 0 Fehlern: U95 der Ausfallwahrscheinlichkeit 0,02996 % pro Testvorfall. Korrelation oder nicht abgedeckte Betriebsräume sperren diese Inferenz.
- Quelle/Evidenz: Einseitige binomiale Nullstellen-Obergrenze 1−0,05^(1/N), getrennte Validierungsketten K73 und Systems-Engineering-Anwendungsrahmen. [NASA Systems Engineering Handbook](https://ntrs.nasa.gov/citations/20170001761).
- Restrisiko: Unabhängigkeit und repräsentative Verteilung sind für die realen Vorfälle schwer nachzuweisen. Das Zahlenbeispiel ist ein Qualifikationsziel, keine beobachtete Feldquote.

### E47 · Ergänzung 7 · Langzeitzulassung vor Crew-Transit

- Antwort: Bejaht.
- Spezifikation: Mindestens 730 Erdtage Betrieb des integrierten Marskomplexes (rund 710,5 Sol), mit ≥540 Sol ohne sicherheitskritische manuelle Wiederherstellung und dokumentiertem Betrieb während mindestens einer Winter- und einer Kommunikationsausfallphase. Harte Startgates sind bestandene A9-Strahlungsprüfung, D26-Inventar, B16-Planetenschutzakte, N−1-Probe, zwei aktive ECLSS-Pfade, kein ungelöster kritischer FMEA-Trace und die erklärte Zuständigkeit für den Betrieb nach G55. Der Zeitraum stellt eine Annahme für den Langzeitnachweis dar. Simulierte und physische Evidenz bekommen unterschiedliche IDs.
- Quelle/Evidenz: F48-Phasenvertrag, G53-FMEA und auswertbare Ereignisjournale. HY9-Sandboxbelege bleiben als Entwicklungshistorie referenziert.
- Restrisiko: Mehrjahresalterung und seltene Ereignisse können über die Dauer des Demonstrators hinausgehen. Inbetriebnahme bleibt auf den beobachteten Betriebsraum beschränkt.


## F · Betrieb und Skalierung

### F48 · Landung, Atmosphäre, erste Ernte und Erweiterung

- Antwort: Bejaht · Näherung.
- Spezifikation: Relative Zeitachse ab erster Frachtlandung. Sol 0–30 Erkundungs- und Perimetertest. Sol 30–120 robotischer Bau, Energie- und Hüllenprüfungen. Ziel für erste qualifizierte Habitatatmosphäre Sol 120 ±45, für einen ersten Forschungsertrag aus der separaten Pflanzenetappe Sol 220 ±70 bei verfügbarem Pilot und fernüberwachtem Betrieb. Mögliche Crew-Startentscheidung folgt erst nach mindestens 730 Erdtagen integriertem Marsbetrieb ab integrierter Abnahme, angestrebtes Fenster Sol 830–1.100 vor Trajektorie-/Manifestprüfung. Erweiterung folgt einer getrennten F50/E34-Entscheidung nach 180 Sol stabiler besetzter Basis als Auslegungsziel. Erd-Shuttle-Fracht ausschließlich bei dokumentierter Versorgungslücke vor dem regulären Fenster oder als Modul aus qualifizierter Forschung. Kein Missionsmeilenstein deckt eine bestehende Vorratslücke durch eine sofortige Erdlieferung.
- Quelle/Evidenz: HY10-Annahmen mit harten Eintrittsgates E47 und Unabhängigkeit von Ernteertrag D26.
- Restrisiko: Atmosphäre, Ernte, Landefenster und Crewstart haben verschiedene Ursachen für Verzögerungen. Die logistische Zeitachse wird nach jeder Abnahme neu gebunden.

### F49 · Population je Missionsphase

- Antwort: Bejaht.
- Spezifikation: Vorerkundung 0 Menschen, bis zu 3 Maschinen und zwei lokale Kernrollen. Aufbau und integrierter Vorlauf 0 Menschen, bis zu 17 Roboter und zwei Kernrollen (zusätzlich separater Schutzcontroller je Gefahrenbereich und ein Bio-Controller für den Piloten). Crewphase sechs Menschen und höchstens 17 Roboter unter dem gleichen Mandat. Die erste Erweiterungsstudie prüft zwölf Menschen als Annahme mit zusätzlichem Druckvolumen und neuem Rückkehr-, Dosis- und Reservenachweis. Die Betriebsgrenze bleibt sechs Menschen bis zur qualifizierten neuen Kapazität.
- Quelle/Evidenz: Flottenrechnung B10, Last- und Stoffreserven D22–D31, Crew-Freigabematrix E34.
- Restrisiko: Mehr Menschen können Servicekapazität erhöhen und gleichzeitig überproportionale Versorgungs- und Evakuierungslasten auslösen.

### F50 · Wartung, Ersatzteile und Erdfracht

- Antwort: Bejaht.
- Spezifikation: Startbestand für jedes kritische austauschbare Modul mindestens ein ungenutztes Ersatzteil pro aktivem Sondertyp, bei Verbrauchsmitteln Vorhaltung aus 900 Sol × oberer Einsatzrate plus 20 % Entwurfsreserve. Zustandsmessung je Sol, Sichtcheck je 30 Sol und Funktionstest der Ersatzlinie je 90 Sol. Bewohnerstörung an regulärem Werkzeug beginnt mit eigener Inventarprüfung und Reparatur. Duo-Team greift bei beobachtetem gemeinschaftlichem Sicherheits- oder Kapazitätsverlust nach E32/E34 ein. Neues Erdmanifest benötigt genau einen Grund: prognostizierte Reserveverletzung mit aktuellem Inventar, lokaler Lösungsprüfung und belastbarem ETA, oder qualifiziertes Forschungsmodul mit dokumentiertem Nutzen und bestandener Schnittstellenprüfung.
- Quelle/Evidenz: Entwurfsannahmen, Zuständigkeits- und Manifestregeln sowie FMEA Ersatzteilerschöpfung. [NASA Systems Engineering Handbook](https://ntrs.nasa.gov/citations/20170001761).
- Restrisiko: Korrelation, abgelaufene Lagerware und lange Flugzeiten können Reserven entwerten. Vor-Ort-Diagnose und vorab verfügbare Ausweichkapazität begrenzen die Abhängigkeit von Startfenstern.

### F51 · Notfallbetrieb: Staub, Quellenausfall und Duo-Entkopplung

- Antwort: Bejaht.
- Spezifikation: Staubfall: PV ohne Leistungsgarantie, P2 pausiert bei Strommarge <1 kW nach Lastgrenzen, bewegte Außenarbeiten bei nachgewiesen unzureichender Sicht oder Energiereserve stoppen. Reaktorausfall: ≤1 s Lastabwurf, P0/P1 weiter, bei N−2 Schutzprofil und Vorräte. Duo-Entkopplung: gemeinsame Commits sofort sperren bei Rollen-/Revisionsuneinigkeit, nach 3 s Linkausfall sicherer Modus, unabhängige Schutzreaktion bleibt lokal. Nach jedem Ereignis Ursache protokollieren, Prozessstränge einzeln testen, Neuaufträge phasenweise und mit frischer Freigabe.
- Quelle/Evidenz: Lastnachweis D25, Ereignispfade E35/E44 und acht Wiederanlauf-/Kollapsgrenzen in H61–H64.
- Restrisiko: Mehrere parallele Ausfälle können Außenreparatur und Kommunikation gleichzeitig verhindern. Vorräte und unabhängige Rückzugsräume decken definierte Zeiten.

### F52 · KPIs und Kostengrenze

- Antwort: Bejaht.
- Spezifikation: KPI Überleben: ≥30 Sol Wasser/O₂- und 900 Sol trockene Nahrungsreserve nach D26. Energie: garantierte N−1-Marge ≥2,55 kW im Auslegungsszenario. Autonomie: Ziel ≥95 % fristgerechte, sichere lokale Abschlüsse aus ≥1.000 vorab definierten störungsfreien Routineaufgaben. Sicherheitsverletzungen separat zählen, Ziel 0, mit U95 und Testabdeckung. Kostenzahl ist reale zurechenbare Transport- und Lieferkosten geteilt durch abgenommene kg am Standort, in EUR (Preisstand 2026). Planbeispiel als Annahme 500 ±200 Mio. EUR und 90 ±20 t abgenommene Masse, ergibt 5.556 [2.727–10.000] EUR/kg, ohne operative Lebenskosten. Betriebsphase publiziert Monatsrate, Verteilung und abgebrochene Fälle.
- Quelle/Evidenz: Rechenmodell, Missionsbudget-Annahme und Testdefinition E46. Kosten sind illustrative Größen bei der gewählten Bilanzgrenze.
- Restrisiko: Flugpreis, Nutzlast, Ausschuss und schwere Schäden dominieren den Nenner. Eine Angebotszahl erfordert tatsächlichen Liefervertrag und akzeptierte Masse.

## G · Risiko, Ethik und Governance

### G53 · FMEA der 20 wichtigsten Risiken

- Antwort: Bejaht.
- Spezifikation: Die [FMEA](HY10-Nachweise.md#g-fmea-und-annahmen) umfasst 20 Versagensarten über Strahlung, Struktur, Versorgung, Energie, Biosicherheit, Autonomie, Mensch und Logistik. Jede Zeile benennt Wirkung, lokale Detektion, Eindämmung, Eigentümer, Nachweis und verbliebenes Risiko. Bewertung S/O/D auf ordinale Skalen 1–5, mit S≥4 als besonderer Freigabepflicht unabhängig vom Index. Fehlereinspritzung und unabhängiger Zeuge sind Pflicht für alle S5-Fälle.
- Quelle/Evidenz: HY10-eigene vorläufige Risikoanalyse nach NASA-Rahmen. [NASA Systems Engineering Handbook](https://ntrs.nasa.gov/citations/20170001761).
- Restrisiko: Schwere, Häufigkeit und Entdeckbarkeit sind Entwurfsrankings. Die Risiken können korreliert sein und werden bei Feldmessungen neu bewertet.

### G54 · COSPAR-Konformität und Special Regions

- Antwort: Bejaht.
- Spezifikation: Missionsakte versieht jede Einheit mit Kategorie, Geofence, Kontaktverfahren, Nachweisversion und zuständiger Freigabe. IVa bildet die B15-Gesamtanforderung für den Standardpfad. IVc wird bei geplantem Zugang zu Special Regions nach Fall 1/2, bei Zielregion und bei thermisch induzierten Bedingungen gesondert beurteilt. Z2 ist als ungeklärt konservativ gesperrt. Abweichung erzeugt Quarantäne, Incident-Protokoll und Meldung an die zuständige Planetenschutzaufsicht. Ausgehende und rückkehrende Materialien werden getrennt klassifiziert.
- Quelle/Evidenz: COSPAR-Politik zu Mars und Special Regions plus Pflicht zur Vermeidung schädlicher Kontamination nach Art. IX. [COSPAR Policy on Planetary Protection](https://cosparhq.cnes.fr/assets/uploads/2026/01/SRT_224_Editorial_PPP-Nov-2025.pdf), [Weltraumvertrag, UNOOSA](https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html).
- Restrisiko: Standortklassifizierung, Missionsgenehmigung und Rückkehrkategorie hängen von Nutzung und nationaler Umsetzung ab. Der zweckgebundene Nachweis wird vor dem Eingriff bestätigt.

### G55 · Haftung und Aufsicht bei autonomen Aktionen

- Antwort: Bejaht.
- Spezifikation: Interne Verantwortung liegt beim benannten Missionsbetreiber, Aufsicht und Freigabe sind einer verantwortlichen menschlichen Funktion pro Domäne zugeordnet. Staatliche Genehmigung und fortdauernde Aufsicht für nichtstaatliche Aktivitäten richten sich nach Art. VI des Weltraumvertrags. Zwischenstaatliche Haftung folgt dem Status der Startstaaten und dem einschlägigen Schadenstatbestand. Das Haftungsübereinkommen unterscheidet verschuldensunabhängige Haftung für Schäden auf der Erdoberfläche oder an Luftfahrzeugen im Flug und u. a. Verschuldenshaftung für bestimmte Schäden an fremden Weltraumobjekten im All. Vertragliche Regress-, Versicherungs- und Meldewege werden für die tatsächlich beteiligten Staaten/Unternehmen vor Missionsfreigabe dokumentiert. Das Audit bindet jede autonome Aktion an Betreiber, Mandat, Policy und Entscheidungsdaten.
- Quelle/Evidenz: Primärtexte Art. VI/VII/IX und Art. II/III des Haftungsübereinkommens. [Weltraumvertrag, UNOOSA](https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html), [Haftungsübereinkommen, UNOOSA](https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/liability-convention.html).
- Restrisiko: Der Einzelfall kann nationales Recht, Mehrfachstartstaaten und Verträge gleichzeitig berühren. HY10 verankert die Kette im Safety Case; verbindliche Zuständigkeiten setzen konkretisierte Partner und Genehmigungen voraus.

### G56 · Abbruch und Rückholung

- Antwort: Bejaht · Näherung.
- Spezifikation: Vor Crew-Start ist Missionsabbruch die gesicherte ferngesteuerte Passivierung mit lokalem Kontaminationsschutz. Bei Crew an Bord sind handlungsfähiges Rückkehrsystem und freigegebene Flugoption Pflicht vor Ankunft. Zwei Schutzbereiche decken je 72 h und D26 sichert 30 Sol vollständigen Ausfall der Aufbereitung. Abbruchtrigger sind u. a. beide Druckräume gefährdet, P0 ohne Wiederanlaufpfad, berechnete O₂- oder Wasserdeckung unter benötigter Zeit plus bestätigter Marge und nicht beherrschbare missionstypische Dosis. Für den Langzeitabbruch wird der Landeplatz nur freigegeben, wenn Solarphasen, Aufstiegsfahrzeug, Treibstoff, verifizierte Flugbahn und ≥900 Sol Nahrung zusammen ein valides Rückkehrfenster ergeben. Annahme für sicheres Weiterwarten nach reduzierter Lage ist ein bestätigter ECLSS-Pfad ohne industrielle Unterstützung.
- Quelle/Evidenz: D26, E47, Transferbedingungen und vorgepositionierte Rückkehrarchitektur. An die Trajektorie gebundene Rückkehr erfordert vollständige Missionsanalyse. [NASA NESC, Mars Mission](https://ntrs.nasa.gov/citations/20220002905).
- Restrisiko: Rückkehr binnen beliebiger Frist wird durch Himmelsmechanik und verfügbare Fahrzeuge begrenzt. Die realisierbare Annäherung besteht aus Starthaltegate, zeitgebundener Zuflucht und präpositioniertem Rückkehrpfad.

### G57 · Frühwarnung vor schleichender Abnahme der Algenleistung

- Antwort: Bejaht.
- Spezifikation: Phobos erhält je Sol qualitätsgeprüfte Netto-O₂-Rate des separaten Piloten in kg/Sol, instrumentelle Unsicherheit und normierte Produktivitätszahl. Baseline aus 60 stabil gemessenen Sol. Vergleich von 14-Sol-Blöcken, unter Annahme einer Unsicherheit des Blockmittelwerts ≤0,02 relativ zur Baseline. Zwei nicht überlappende Blöcke mit einseitiger 95-%-Obergrenze <0,90 erzeugen bestätigten Driftalarm, bei Blockmittelwert <0,95 zusätzlich eine Trendwarnung. Gasfluss- und Reservoir-Messung mit getrennter Kalibrierkette und Tagesbilanz unterscheiden Instrumentendrift und Verlust. Phobos meldet und sperrt Forschungskredit, der Bio-Controller entscheidet lokal. Physikochemischer ECLSS behält 100 % Überlebensversorgung.
- Quelle/Evidenz: Entwurfsdetektor und algebraische Sensitivitätsanalyse G58, unabhängige Systemdrift J69 und D26.
- Restrisiko: Langsame Verläufe unter der Schwelle oder gemeinsame Messabweichungen werden erst über Langzeittrend und unabhängige Vergleichskette sichtbar. Die Prognose hat keinen Einfluss auf das Crew-O₂-Budget.

### G58 · Ergänzung 6 · Fünf Jahre Pilotdrift als explizite Szenarien

- Antwort: Bejaht · Näherung.
- Spezifikation: Zeitachse fünf Erdenjahre (ca. 1.777 Sol). Die Sandbox modelliert die normierte Nettoleistung q(t) = (1−r)^t, ohne molekulare Eingriffe oder Genotyp-Vorhersagen. Annahmen r = 1 %, 5 % oder 10 % Verlust pro Erdenjahr ergeben nach fünf Jahren q ≈ 0,951, 0,774 oder 0,590. Bei 5 %/Jahr überschreitet der Trend die 5-%-Warnschwelle nach ca. 1,00 Jahr. Bei normalverteilter Blockschätzung mit Standardfehler höchstens 0,02 erreicht der Erwartungswert die nominelle obere 95-%-Bestätigungsschwelle erst bei q <0,8671, nach etwa 2,78 Jahren. Der bestätigte Alarm braucht zusätzlich zwei ausgerichtete 14-Sol-Blöcke. Abruptes Ausfallen wird durch absolute Bilanzabweichung unmittelbar am Controller behandelt. Die numerische Studie unterscheidet reale Phänotypänderung, Sensordrift, Umweltdrift und unklassifizierten Ausfall als Diagnoseausgänge.
- Quelle/Evidenz: Deterministische Potenz- und Logarithmusrechnung plus unterstelltes Normalintervall. [Driftszenarien](HY10-Nachweise.md#g-fmea-und-annahmen).
- Restrisiko: Fünfjahresdaten fehlen für die gewählte Kombination aus Pilot und Marsbedingungen. Das Modell deckt Systemfolgen und Detektion ab. Physische Stabilität setzt eine mehrjährige Messreihe voraus.

### G59 · Ergänzung 6 · Diversitäre und physisch getrennte Lebenserhaltung

- Antwort: Bejaht.
- Spezifikation: Für Sauerstoff und CO₂-Verarbeitung sind mechanisch-chemische Pfade mit getrennten Abgängen, unabhängigen Druck-/Gassensoren und Notvorräten bemessen. Nach Ausfall des biologischen Piloten entstehen 0 kg/Sol fehlende Sollmenge im Crew-O₂-Budget. Nach Erstverlust eines aktiven ECLSS-Pfads wechselt die lokale Schutzlogik auf den geprüften Ersatzpfad. Doppelausfall nutzt Messwert, 180 kg O₂-Puffer und ≥210 kg CO₂-Abscheidekapazität gemäß D26 sowie die getrennten 72-h-Schutzzonen nach C21. Hygienisch isolierte Reststoffwege verhindern Austausch mit der offenen Umgebung.
- Quelle/Evidenz: D26, C21 und stofflich getrennter Pilot E43. [NASA, ECLSS](https://www.nasa.gov/reference/environmental-control-and-life-support-systems-eclss/).
- Restrisiko: Druckraum-, Gasqualität- und Stromausfälle können mehrere technische Pfade treffen. Vor Einsatz muss ein Ganzsystemtest den Schutzzeitraum bei kombiniertem Last- und Versorgungsausfall abdecken.

### G60 · Ergänzung 5 · Planetenschutz für Besatzung und Rückweg

- Antwort: Bejaht.
- Spezifikation: Crew bleibt in der genehmigten Betriebszone und besitzt eine eigene Human-Mars-Planetenschutzakte. Getrennte Druck- und Abfallkette, keine Routinezugänge zu Z3, Freigabe von Ausrüstung mit exponierter Oberfläche einzeln. Anforderungen an Vorwärtskontamination, mögliche Rückkontamination, Quarantäne- und Probenlogistik werden im behördlich akzeptierten Missionsprofil kodiert. Erdankunft von Proben oder unklassifizierten Materialien erfordert gesonderten Kategorienentscheid und vorpositionierten, validierten Empfangspfad. Ungeklärte Materialien werden vor Ort in versiegelter Verwahrung geführt.
- Quelle/Evidenz: COSPAR-Politik für Human-Mars-Missionen und Earth Return. [COSPAR Policy on Planetary Protection](https://cosparhq.cnes.fr/assets/uploads/2026/01/SRT_224_Editorial_PPP-Nov-2025.pdf).
- Restrisiko: Menschliche Aktivität erhöht die räumliche Kontaminationslast. Die tatsächliche zulässige Zone hängt an Messungen, Modellierung und Genehmigung.


## H · Verzögerte Systeme und Kopplung der Kerne

### H61 · Messgrößen für den Dialog

- Antwort: Bejaht.
- Spezifikation: Ein Turn ist ein validiertes Ereignis mit Aufgabe, Subjekt, Aussage oder Handlung, Zustand, Evidenz-ID und Normierungsrevision. Beide Kerne liefern eine Wahrscheinlichkeitsverteilung über sechs feste Auftragsergebnisse. Semantische Divergenz ist die Jensen-Shannon-Divergenz dieser Verteilungen mit Logarithmus zur Basis 2 (0–1 bit). Informationsgehalt eines Turns ist −log₂ p(Ergebnis | bisheriger Zustand) in bit/Turn. Wahrscheinlichkeiten werden aus ≥200 vergleichbaren Referenzturns mit 0,5 Pseudobeobachtungen je Kategorie geschätzt. Mittelwert und empirische Quantile werden separat geführt. Nutzbare Information ist ein qualifizierter Wechsel von Evidenz, Reserven oder Aufgabenstatus. Die Widerspruchsrate zählt inkompatible Aussagen zum identischen Ziel und zur identischen Revision geteilt durch vergleichbare Aussagenpaare. Neuheit ist der Anteil erstmals akzeptierter Evidenz- oder Zustandsübergänge im 20-Turn-Fenster. Annahmen für Diagnose sind JS >0,25 bit, Widerspruchsrate >10 % oder Neuheit <10 %. Für Anteilsentscheidungen außerhalb des Piloten wird ein Block-Konfidenzintervall berichtet.
- Quelle/Evidenz: Definierte Messgrößen und synthetische Zählerprobe im Prüfpaket. [Lin, Divergence measures based on the Shannon entropy](https://doi.org/10.1109/18.61115).
- Restrisiko: Fehler im Normalisierer können Inhalte als identisch oder widersprüchlich fehlklassifizieren. Die Basismetriken und Zustandsfortschritte bleiben getrennt sichtbar.

### H62 · Formales, maschinenlesbares Rollenvertrags-Schema

- Antwort: Bejaht.
- Spezifikation: Der Rollenvertrag nutzt JSON Schema Draft 2020-12 mit geschlossenen Feldern für Version, Zeitgrenzen, Rollenleserechte, Aktionsschema, Zustimmungsart, Schutzcontroller und Ticketbindung. Die Policy enthält 20 normalisierte Aktionstypen mit erlaubtem Antragsteller, Guard- oder Zustimmungsprofil und dokumentiertem Wirkungsausgang. Ein zweiter Validator prüft Eindeutigkeit der IDs, referenzielle Integrität, passende Rechte, Vollständigkeit des Rollenvergleichs und Schutzpriorität. Aktionen binden Parameterhash, Geozone, Policyversion, Revision, Frist, Fencing-Token und Nonce. Aktivierung verlangt eine qualifizierte Signatur, positiv geprüften Vorgänger und E34-Freigabe.
- Quelle/Evidenz: [Schema](Rollenvertrag.schema.json), [Rollenvertrag](Rollenvertrag.json), [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12).
- Restrisiko: Ein strukturell gültiger Vertrag kann prozessual falsch sein. Semantische Prüfung und unabhängige Hardwaregrenzen bleiben Pflicht.

### H63 · Rollenwechsel und leere Kopplung

- Antwort: Bejaht.
- Spezifikation: Wechselbar ist die Planungsführung für nichtkritische Projekte, zwischen Deimos als Bau-/Logistikplaner und Phobos als Forschungs-/Diagnoseplaner innerhalb des jeweils unveränderten Mandats. Kein Wechsel der Zustimmungs- und Vetorechte. Messgröße für leere Kopplung ist Neuheit <10 % und 0 qualifizierte Fortschrittsübergänge je Block in zwei unmittelbar aufeinanderfolgenden 20-Turn-Blöcken ohne eingetretenen externen Wechsel. Definierte Handhabung ist ein gemeinsames Replan-Ticket mit aktuellem Status, höchstens ein Führungswechsel je Aufgabe und danach begrenzter Diagnoselauf. Für Systeme mit weniger als 40 entscheidungsrelevanten Turns greift das 5-min-Sperrzeitfenster ohne Fortschritt nach H64.
- Quelle/Evidenz: Entwurfsvertrag, E32–E38 und H61.
- Restrisiko: Ein fachlich berechtigtes Warten kann wie leere Kopplung wirken. Ein signiertes Ereignis mit Wartegrund und Frist pausiert den Fortschrittszähler, mit maximal 30 min vor erneuter Disposition.

### H64 · Kollaps, Abbruch und Wiederanlauf

- Antwort: Bejaht.
- Spezifikation: Harte Grenz- oder Freigabeverletzung löst Halten sofort aus. Ein fragwürdiger Auftrag wird nach H63, Wiederholungsbudget K75 oder 5 min ohne Fortschritt oder qualifizierten Wartegrund gesperrt. Rollierende Diagnose benötigt mindestens 20 Turns. Bei >10 % Widerspruch in zwei Fenstern wird der Arbeitskanal zurückgesetzt. Obergrenzen je Störung sind ein kontrollierter Neustart in 30 min und maximal zwei Versuche in 24 h. Wiederanlauf verlangt konsistente Journale, zwei bestätigte Zustands-Snapshots im Abstand ≥2 s, Komponentenselbsttest, frisches Ticket und unveränderte Schutzlage. Danach Eskalation an Bedienung, während P0 lokal fortläuft.
- Quelle/Evidenz: E36/E40/E44, H61–H63 und lokale, von der Freigabe unabhängige Interlocks in E35.
- Restrisiko: Bei ausgefallener Referenz bleibt ein wiederanlauffähiger Nachweis aus und Produktionskapazität fällt ab.


## I · Mensch, Tier und Pflanze

### I65 · Datenontologie für Mensch–Tier–Pflanze-Signale

- Antwort: Bejaht.
- Spezifikation: Typisierte Beobachtung mit Eintrags-ID, Subjekttyp, pseudonymer Subjekt-ID oder Population, gemessener Größe, Einheit nach Einheitregister, Wert, Messbereich, U95 oder Herstellergrenze, UTC- und Monotonzeit, Sensortyp, Kalibrier-ID, Einwilligungs-/Zonenklasse, Qualitätsstatus, Zeitfenster und Quelldatensatz. Interner Transport als typisiertes CBOR-Objekt, Austausch als JSON mit veröffentlichtem Schema. Übertragung zwischen Domänen erfolgt ausschließlich als Beobachtung, Konfidenz und Interpretationsstatus. Annahme für routinemäßige Aggregate: Mensch 1/min, Tier streng lokal 1/min im genehmigten Versuchsraum, Pflanze 1/min für Umweltdaten und 1/Sol für Wachstumsmaße. Alter, Datenverlust und Einheitenfehler sind explizite Zustände. Einzelpersonen-Rohdaten bleiben im medizinischen Bereich. Phase F49 mit 0 Tieren sammelt keine Tierdaten.
- Quelle/Evidenz: Ontologie und Kalibriervertrag K70–K72. [W3C PROV Data Model](https://www.w3.org/TR/prov-dm/), [IETF, CBOR](https://www.rfc-editor.org/rfc/rfc8949).
- Restrisiko: Physiologische Korrelation ist keine Übersetzung von Absichten. Interpretationen bleiben gekennzeichnet und benötigen domänenspezifische Bestätigung.

### I66 · Sensorik mit Messgrößen, Raten und Fehlergrenzen

- Antwort: Bejaht.
- Spezifikation: Mensch bei Einwilligung: zugelassener Pulsmonitor, 30–220 min⁻¹, 1 Hz Kurzzeitwert, Entwurfsqualifikation ±5 min⁻¹ im Referenzvergleich, Zugriff klinisch. Tier nur im separaten, genehmigten Referenzversuch: Kamera zählt Bewegungsereignisse über 1-min-Blöcke bei lokalen 10 Bildern/s. Qualifikationsziel ±10 % gegenüber verblindeter Annotation in Blöcken mit ≥10 Ereignissen, darunter ±1 Ereignis. Temperaturfühler für die beobachtete Umgebung 10–35 °C, 1/min, ±0,3 K. Pflanze: CO₂-NDIR 400–5.000 µmol/mol, 1/min, ±(50 µmol/mol + 3 % des Messwerts), Wurzelzonen-Temperatur 10–35 °C, 1/min, ±0,3 K, Licht als photosynthetische Photonenflussdichte 0–1.500 µmol/(m²·s), 1/min, ±5 % im Referenzvergleich. Gasbilanz PBR separat, Netto-O₂ in kg/Sol mit kalibriertem Fluss und Reservoiränderung. Defekte, Werte außerhalb des Bereichs und überfällige Kalibrierungen erhalten eigene Qualitätscodes.
- Quelle/Evidenz: Entwurfswerte als Beschaffungs- und Abnahmespezifikation. Sensortrennung und Datenregeln I65/G57.
- Restrisiko: Bewegung, Kondensat, Sichtverdeckung und Gasinterferenzen vergrößern Fehler. Die Vergleichsvalidierung gilt für den gemessenen Arbeitsbereich.


## J · Rückkopplung in Netz und Umwelt

### J67 · Stabilität der Rückkopplungspfade

- Antwort: Bejaht · Näherung.
- Spezifikation: Normierter Fehler x folgt im lokalen linearisierten Test x[k+1] = a·x[k] + b·x[k−d] + u[k]. Stabilität bei u=0 folgt für jede endliche modellierte Verzögerung aus |a|+|b|<1. Validiert werden alle zugelassenen Rückkopplungen gemäß [Pfadtabelle](HY10-Nachweise.md#j-rueckkopplung) mit Verstärkung, Dämpfung 1−a, Abtastperiode und Totzeit. Abtastzeiten des Referenzmodells reichen von 1 s für Leistung bis 1 Sol für Ressourcen-Disposition. Erdnetz, Gewichtsabgleich und Umweltmessung sind im Betriebsmodell ohne unmittelbare Stellwirkung (b=0) angeschlossen. Schutzfunktionen und reale Regelkreise erhalten eine eigene nichtlineare-Störungs- und Sättigungsprüfung.
- Quelle/Evidenz: Kontraktionsabschätzung über das Fenster k−d bis k und deterministischer Referenzlauf. Koeffizientenintervalle sind Designannahmen.
- Restrisiko: Kopplung, Sättigung und nicht modellierte Aktoren können die Einpfadanalyse verletzen. Für Implementierung muss die gemeinsame HIL-Prüfung mit gemessenem Parametersatz bestehen.

### J68 · Filter, Provenienz und Rückschreib-Gates

- Antwort: Bejaht.
- Spezifikation: Signierte Quelle, Kanalzuordnung, freigegebene Domäne, Uhrzeit, Kalibrier-ID, Einheiten, qualitätsgeprüfter Bereich und numerische Unsicherheit sind Eintrittsbedingungen. Sicherheitsdaten zur E42-Commit-Prüfung dürfen höchstens 2 s alt sein. Zulassungsbedingung für neue lokale Stellwirkung ist ein gültiger Zustand, ein Messintervall vollständig innerhalb der freigegebenen Grenze, Berechtigung und unveränderte Revision. Bei kritischen Freigaben gilt die qualifizierte konservative Schutzgrenze, unabhängig von einem statistischen 95-%-Intervall. Wissenschaftlicher Datentransfer trägt Provenienz und 95-%-Intervall, wenn die Methode dies trägt, sonst dokumentierte Fehlerhülle. Die offene Umwelt erhält Messdaten ohne Aktorwirkung. Körper-Rohdaten und Kontaminationsproben verbleiben in den vorgesehenen Pfaden.
- Quelle/Evidenz: E34/E42, K70 und L78. [W3C PROV-DM](https://www.w3.org/TR/prov-dm/).
- Restrisiko: Eine formell authentische Quelle kann fehlkalibriert sein. Konservative Residuenüberwachung, Diversität und Sperre verhindern alleinige Steuerung durch diese Quelle.

### J69 · Drift auf Systemebene

- Antwort: Bejaht.
- Spezifikation: Bilanzen über Modulgrenzen vergleichen unabhängig gemessene Zu-/Abgänge, Vorräte, ausgeführte Aktorbefehle und Habitatstatus. Pro Domäne entsteht ein dimensionsloses Residuum z=(Messung−Erwartung)/σ mit qualifiziertem Unsicherheitsmodell. Zwei einseitige CUSUMs verwenden S⁺=max(0,S⁺+z−0,5) und S⁻=max(0,S⁻−z−0,5). Annahme für Pilot: h=5 bei Sol-Bilanzen, 30 Sol Baseline in derselben Betriebsart und getrennte Referenz für chemische und elektrische Größen. Zusätzlich wird eine nicht verhandelbare Bilanz- oder Sicherheitsschwelle unmittelbar an den unabhängigen Controller gemeldet. Drift in zwei unabhängigen Domänen innerhalb 3 Sol oder ein unabhängiger Referenzbruch schaltet adaptive Planung in Halten. Wiederfreigabe nach Evidenzprüfung. σ schließt bekannte Korrelationen der Bilanzsummanden ein.
- Quelle/Evidenz: [NIST, CUSUM Control Chart](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/cusum.htm) und G57/K74.
- Restrisiko: Zweckgleiche Sensorfehler können Bilanzen gleichzeitig verschieben. Blinde Fehlerfälle, getrennte Referenz und Kennzeichnung unprüfbarer Phasen bleiben im Abnahmekatalog.


## K · Integration der KI-Kerne

### K70 · Domänenübergreifende, formale Ontologie

- Antwort: Bejaht.
- Spezifikation: Gerichteter typisierter Graph mit Typen Mission, Phase, Zone, Asset, Account, Actor, Sensor, Observation, Evidence, DecisionTicket, Authorization, Action, Actuation und Transfer. Jede Observation hat genau ein Subjekt, einen Sensor und einen Einheitentyp. Evidence referenziert ≥1 versionierte Herkunft oder explizit eine Annahme. Actions gehören exakt zu einem Ticket und einer Zone. Jedes Ticket trägt jeweils maximal eine aktuelle Freigabe je autorisierendem Actor. Jede ausgeführte Handlung hat eindeutigen Commit, aktuellen Fence und auditierbare Aktion-ID. Massen- und Energieflusskanten haben transportierte Dimension und Grenzen. Personen-/Kontaminationsidentitäten bleiben nach K72 in eigenen Namensräumen. Validierung beim Schreiben und bei Schemawechsel.
- Quelle/Evidenz: [W3C PROV-DM](https://www.w3.org/TR/prov-dm/), H62-Schema und konkrete Relationen in den Nachweisen.
- Restrisiko: Korrekt typisierte Daten können fachlich unzutreffend sein. Provenienz, Kalibrierung und reale Bilanzen liefern dafür unabhängige Evidenz.

### K71 · Übersetzungsschichten und dokumentierte Verluste

- Antwort: Bejaht.
- Spezifikation: Exakte Einheitenabbildungen werden als Funktion mit dokumentierter Umkehrung geführt, etwa K = °C + 273,15. Speicherung in einer kanonischen Einheit mit bekannter Quantisierung, etwa 0,01 K. Bei Gasvolumen zu Masse sind Stoff, Temperatur und Druck Pflichtparameter, bei Δt-Aggregaten enthält der Datensatz Randzeit, Stichprobenzahl, Fehlquote, Mittelwert, Min/Max und Unsicherheit. Aggregation, Schwellenlabels und Merkmalsvektoren sind verlustbehaftete Ableitungen mit Quellreferenz und Rechenrevision. Fehlendes P/T oder ungeeignete Sensorqualität blockiert die Abbildung für Sicherheitsentscheidungen.
- Quelle/Evidenz: Definition in I65/K70. [BIPM, SI Brochure](https://www.bipm.org/en/publications/si-brochure).
- Restrisiko: Mittelung kann schnelle Spitzen verdecken. Harte Interlocks werden vom Rohsignal vor Aggregation gespeist.

### K72 · Sicht-, Änderungs- und Zustandsgrenzen

- Antwort: Bejaht.
- Spezifikation: Deimos liest Asset-, Budget-, Standort- und Aufgabenstatus und schreibt einmalige Plan-/Diagnosetickets für seine Klassen. Phobos liest Sicherheits-, Zonen-, Bilanz- und freigegebene aggregierte Pilotdaten und schreibt signierte Zustimmungen/Vetos und unabhängige Prüftraces. Rohdaten Medizin, sensible Personalidentität, Controllerschlüssel und noch nicht deklarierte Bodenbefunde verbleiben im jeweilig berechtigten Dienst. Beide Kerne besitzen keine Schreibrechte für Journale des anderen, Grenzwerte, Sicherheitscode, Schaltrelais, Rohdaten oder Tagesvorräte. Lokale Controller und Missionsaufsicht halten die jeweils beschriebenen Befugnisse. Kommunikation geht über strukturierte Nachrichten mit geprüfter Herkunft.
- Quelle/Evidenz: Rollenvertrag H62, Entscheidungsmatrix E34 und Kanalspezifikation L78.
- Restrisiko: Kombinierte legale Metadaten können Rückschlüsse ermöglichen. Abnahme prüft koppelbare Felder und die tatsächlichen Lesepfade.

### K73 · Unabhängigkeit von Lern- und Validierungsketten

- Antwort: Bejaht · Näherung.
- Spezifikation: Gemeinsame Trainingsdaten und Vortrainingsherkunft der beiden Kerne sind als potentiell abhängig registriert, selbst bei getrennten Rollen. Evaluationsdaten werden nach Mission, Szenario, Sensorfamilie, Zeitbereich und Herkunft mit Manifesten gruppiert. Duplikate werden anhand Digests und Ähnlichkeitsprüfung gesucht. Unabhängige Belege stammen aus festem Regelcontroller mit getrenntem Build, getrennt kalibrierten Instrumenten, verblindetem externem Testautor und erst nach Konfigurationsfreeze gezogenem Holdout. Logs führen gemeinsame Ursachen und Shared Inputs. Fault-Injection enthält jeweils gemeinsame und getrennte Ausfälle.
- Quelle/Evidenz: E36/E46, Datenherkunft K70 und [NASA Systems Engineering Handbook](https://ntrs.nasa.gov/citations/20170001761).
- Restrisiko: Bei unbekanntem Vortraining ist vollständige Datenentkopplung nicht nachweisbar. Der Sicherheitsclaim stützt sich auf unabhängige technische Schranken und Prüffälle, ohne Fehlerraten zweier Kerne zu multiplizieren.

### K74 · Formale Driftmaße und Alarmketten

- Antwort: Bejaht.
- Spezifikation: Feste Baseline-Bins je Domäne und Betriebszustand einschließlich fehlender Daten. Bei p Referenz und q Beobachtung gilt PSI = Σ(qᵢ−pᵢ)·ln(qᵢ/pᵢ) und KL(q∥p) = Σqᵢ·ln(qᵢ/pᵢ), jeweils in nat, mit 0,5 Pseudobeobachtungen je Bin. Pilotannahmen: ≥200 effektiv unabhängige Werte je Fenster und gleiche Betriebsart, Vorwarnung PSI ≥0,10 oder KL ≥0,05, Alarm bei PSI ≥0,20 oder KL ≥0,10 in zwei Fenstern und unterer 95-%-Block-Intervallgrenze über Warnwert. Fehlt das Datenvolumen, bleibt der Adaptionsauftrag gesperrt und erhält einen Datenqualitätsalarm. Harte Schutzalarme sind sofort wirksam. Phobos meldet Betriebskontext, Referenz, Zeitfenster und Baselineversion an den verifizierten Supervisor.
- Quelle/Evidenz: Entwurfs-Schwellen und Beispielrechnungen im Prüfpaket, J69 für die unabhängige Systembilanz.
- Restrisiko: PSI und KL messen Verteilungswechsel. Ein leistungsrelevanter Konzeptwechsel kann bei unveränderter Eingabeverteilung durch diese beiden Maße unsichtbar bleiben.

### K75 · Schleifen-Detektion und Abbruch

- Antwort: Bejaht.
- Spezifikation: Dialoggraph über normierten Aufgabenschlüssel, Zustandsklasse, Evidenz- und Budgetstand als Knoten, Turn-Übergänge als Kanten. Auswertung aktiver stark zusammenhängender Komponenten auf den letzten 40 entscheidungsrelevanten Turns oder 30 min. Bei drei produktiven Anläufen in derselben Komponente ohne qualifizierten Statuswechsel sperrt der Scheduler die Handlung bis zu neuer Evidenz und H64-Abgleich. Duplikate derselben Nonce werden auf Commit-Ebene verworfen. PV-Ausbau bleibt auch bei leicht variierten Bewohnerfragen am E32-Vertrag und Frachtmanifest gebunden. Not-Aus steht außerhalb des Versuchslimits.
- Quelle/Evidenz: HY9-Qualifikation und E32/E42, normalisierter synthetischer Test.
- Restrisiko: Bei unscharfer Ursachennormierung können Schleifen unterschiedliche Schlüssel erhalten. Unabhängige Anlagenbudgets und die deduplizierte Aufgaben-ID begrenzen die Wirkung.


## L · Kommunikationscluster

### L76 · Erweitertes Schichtenmodell

- Antwort: Bejaht.
- Spezifikation: L1 Faser/Funk/Raumfunk, L2 Geräte- und Linkvalidierung, L3 IP oder Mesh-Routen, L4 lokaler Transport mit Zeit- und Verlustbudgets, L5 DTN BPv7 für erdgebundene Store-and-Forward-Sitzungen, L6 CBOR/JSON-Normierung mit Einheit, Version und Signaturprüfung, L7 semantische Nachrichten und L8 Mandat, Frist, Priorität und Freigabe. Schutzcontroller arbeiten auf redundantem kabelgebundenem Pfad und lokal am Gerät. Annahmen: Kabel unter Einsatzlast Nutzrate ≥10 Mbit/s, Latenz-P99 ≤50 ms. Mesh Nutzrate ≥1 Mbit/s, ≤4 Hops und Latenz-P99 ≤300 ms. Erdfunk während gebuchter Kontaktfenster 64 kbit/s Nutzrate, 2 h/Sol Mindestkontakt im Normalprofil, Lichtlaufzeit 4–24 min. 32 MiB wie in E45 belegen rund 70 min kontinuierliche Nutzrate; höchstens ein Transferfenster je 30 Sol, vorrangig bleiben Ereignisse und Betriebsdaten.
- Quelle/Evidenz: [IETF, BPv7](https://www.rfc-editor.org/rfc/rfc9171), [NASA, Mars Relay Network](https://science.nasa.gov/mars/mars-relay-network/) und B13, mit eigener Qualifikationsmatrix in den Nachweisen.
- Restrisiko: Erdkontakt hängt an Geometrie, Antennen, Frequenz und Zeitslot. Gemeinsame Ausfallursachen werden in einer Linkbudget- und Verfügbarkeitsanalyse nachgewiesen.

### L77 · Kanalfehler, Ausfall und Latenzverteilungen

- Antwort: Bejaht · Näherung.
- Spezifikation: Annahmen für Kanalqualifikation, jeweils während aktiver Verbindung, nach Fehlerkorrektur: Kabel-BER ≤10⁻¹⁰ und nicht zugestellte Frames ≤10⁻⁶; Latenz-P50/P95/P99 ≤5/25/50 ms. Mesh-BER ≤10⁻⁸, nicht zugestellte Frames ≤10⁻³; P50/P95/P99 ≤30/150/300 ms. Erdfunk-BER ≤10⁻⁷, nicht zugestellte Bundles je vorgesehenem Versuch ≤10⁻² außerhalb geplanter Ausfälle; Propagation separat 4–24 min mit positionsabhängiger deterministischer Laufzeit plus simuliertem Kontakt-Wartemodell. Ausfall-Sensitivität je Sol für beide lokale Pfade getrennt in [0,01 %, 1 %], für geplanten Earth-Slot [1 %, 10 %] und ≥21 Sol gezielter vollständiger Ausfall. Diese Intervalle sind Stressannahmen. Das Testmodell enthält Burst-Verluste und variierte Korrelation über Pfade. Einzelbit-, Paket- und Gesamtausfallraten werden getrennt gemessen.
- Quelle/Evidenz: NASA-Erfahrungsrahmen für Verbindungsunterbrechung. Zahlen sind Designannahmen und Qualifikationsziele im [Kanalmodell](HY10-Nachweise.md#l-kanal-qualifikation). [NASA, Mars Communications Disruption and Delay](https://www.nasa.gov/wp-content/uploads/2024/01/mars-communications-disruption-and-delay.pdf).
- Restrisiko: Repräsentative Bitfehler und Ausfallwahrscheinlichkeiten entstehen erst aus Hardwaretest, Linkbudget und Betrieb. Empirische Quantile erhalten Stichprobengröße und Konfidenz.

### L78 · Kanalsicherheit, Adressierung und Isolation

- Antwort: Bejaht.
- Spezifikation: Verkabelte Schutz- und Aktorkanäle akzeptieren ausschließlich registrierte Controller und freigegebene Gerätetelemetrie. Lokales Mesh nimmt signierte Befunde, Routine-Tickets und Status begrenzt je Absender an. Erdfreigaben werden ausschließlich auf dem qualifizierten DTN-Pfad mit BPSec, separater anwendungsseitiger Autorisierung und lokalem E42-Commit verarbeitet. Wissenschafts-/Gewichtskanal und personenbezogene Daten stehen in getrennten Zugriffsräumen. Bei Integritätsfehlern wird die betroffene Identität sofort gesperrt, das Segment in Quarantäne gesetzt und die Eingangsqueue schreibgeschützt als Evidenz verwahrt. Der lokale Schutzpfad läuft isoliert weiter. Wiederverbindung verlangt neue vertrauenswürdige Zulassung, aktuelle Karten und Replay-Abgleich.
- Quelle/Evidenz: [IETF, BPSec](https://www.rfc-editor.org/rfc/rfc9172), E42, H62 und Rechte K72.
- Restrisiko: Ein berechtigtes Gerät kann fachlich falsche Daten melden. Ticketbindung, getrennte Sensorik, unabhängige Sicherheitsregeln und unabhängiger Transport verhindern eine direkte einzelne Stellwirkung.



## Abschlussdeklaration

Die Deklaration gilt für den dokumentierten Architektur-Katalog.

> Alle 78 Fragen wurden positiv beantwortet. Offene Punkte: 0. Dokumentierte Näherungslösungen: 20.

Für die physische Einsatzfreigabe gelten die gesondert benannten Nachweise in A9, E46 und E47.

