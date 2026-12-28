/* HY10-Anhang: Prüffragen und geforderte Nachweise. */
globalThis.AresHy10Catalogue = [
  {
    "id": "A1",
    "title": "Primärer und sekundärer Landepunkt mit Höhenprofil und Gefälle",
    "derived": false,
    "verification": "Zwei Standortdatensätze mit Koordinaten, Höhenraster, Neigungsstatistik und Auflösung importieren."
  },
  {
    "id": "A2",
    "title": "Zusammensetzung, Perchlorat und Korngrößen des Regoliths",
    "derived": false,
    "verification": "Standortgebundene Probenserie mit Mineralogie, Perchlorat-Massenanteil und Korngrößenverteilung importieren."
  },
  {
    "id": "A3",
    "title": "Wassereis: Tiefe, Volumen und Zugänglichkeit",
    "derived": false,
    "verification": "Radarprofile und unabhängige Tiefenkalibrierung mit Eismächtigkeit, Volumenunsicherheit und Abbaubarkeit zusammenführen."
  },
  {
    "id": "A4",
    "title": "Ressourcenkarte von Metallen, Silikaten und Sulfaten",
    "derived": false,
    "verification": "Rasterkarten für Metalle, Silikate und Sulfate mit Probennachweisen, Gehalten und Abbaugrenzen registrieren."
  },
  {
    "id": "A5",
    "title": "Staub, Strahlung und UV im Jahresverlauf",
    "derived": false,
    "verification": "Marsjahresreihe für Stauboptik, UV-Fluss und GCR mit Datenlücken und Kalibrierung importieren."
  },
  {
    "id": "A6",
    "title": "PHITS-/Geant4-Transport pro Habitat, Solarminimum und -maximum, Sekundärneutronen",
    "derived": false,
    "verification": "Pro Geometrie geprüfte PHITS- oder Geant4-Läufe für GCR-Minimum, GCR-Maximum, SEP und Neutronen mit Dosisgrößen, Unsicherheit und Geometriehash importieren."
  },
  {
    "id": "A7",
    "title": "Ergänzung 1 · SEP-Schutz und Ereignisnachweis",
    "derived": true,
    "verification": "SEP-Ereignisspektren, Schutzraumdosis und gemessene Zeiten bis zur Schutzbelegung zusammenführen."
  },
  {
    "id": "A8",
    "title": "Ergänzung 1 · Persönliches Dosisbudget und Glas",
    "derived": true,
    "verification": "Dosis je Aufenthaltszone und Person integrieren und Öffnungen bzw. Verglasung in der Transportgeometrie miterfassen."
  },
  {
    "id": "A9",
    "title": "Ergänzung 1 · Abnahme von Geometrie, Transport und Besatzungsexposition",
    "derived": true,
    "verification": "Geometrie, Strahlungstransport und unabhängige Freigabe auf dieselbe Habitatversion binden."
  },
  {
    "id": "B10",
    "title": "Stückzahlen und Klassen",
    "derived": false,
    "verification": "Robotereinheiten nach Klasse, Anzahl, Serienkennung, Auftrag und Verfügbarkeit inventarisieren."
  },
  {
    "id": "B11",
    "title": "Leistung, Akkus, Ladezyklen und Redundanz",
    "derived": false,
    "verification": "Pro Einheit Leistungsaufnahme, Akkukapazität, Ladeereignisse und Ausfallreserve erfassen."
  },
  {
    "id": "B12",
    "title": "Autonomie pro Klasse",
    "derived": false,
    "verification": "Pro Klasse zulässige autonome Aktionen, Zeitgrenzen und sichere Zustände gegen Störläufe testen."
  },
  {
    "id": "B13",
    "title": "Mesh, Latenz, Bandbreite und Ausfälle",
    "derived": false,
    "verification": "Mesh-Topologie und Zeitstempel je Hop erfassen. Durchsatz, Paketverlust und Partition im Lauf messen."
  },
  {
    "id": "B14",
    "title": "Selbstreparatur und Grenzen der Reproduktion",
    "derived": false,
    "verification": "Austauschbare Baugruppen, Bestandsverbrauch und Wiederinbetriebnahme für Reparaturen erfassen."
  },
  {
    "id": "B15",
    "title": "Bioburden-Anforderung je Rover",
    "derived": false,
    "verification": "Roverkontaktflächen und gemessene Sporenlast mit Flächeneinheit, Nachweisgrenze und Freigabe verknüpfen."
  },
  {
    "id": "B16",
    "title": "Zutritts- und Kontaminationsmatrix",
    "derived": false,
    "verification": "Zutrittsmatrix über Roboter, Zonen, Kontaktarten und unbestätigte bzw. verunreinigte Routen testen."
  },
  {
    "id": "B17",
    "title": "Ergänzung 5 · Prüfnachweis und Unterbrechung der Rein-Kette",
    "derived": true,
    "verification": "Rein-Kette mit Gerätesiegel, Probenübergabe, Kontaktprotokoll und Negativkontrollen belegen."
  },
  {
    "id": "C18",
    "title": "Lageplan für Habitate, Gewächshaus, Energie und Kühlung",
    "derived": false,
    "verification": "Bauflächen, drucktragende Module, Energie- und Wärmeversorgung vermessen und Leitungswege zuordnen."
  },
  {
    "id": "C19",
    "title": "ISRU- und Importquote je Massengrenze",
    "derived": false,
    "verification": "Je Materialcharge beschaffte Masse, ISRU-Ausbeute, Erdimport und Verluste nach Systemgrenze erfassen."
  },
  {
    "id": "C20",
    "title": "Druckverfahren, Strukturintegrität und Abschirmung",
    "derived": false,
    "verification": "Druckhülle, Schichtaufbau, Nahtprüfung, Drucktest und Strahlungstransport für dieselbe Konfiguration prüfen."
  },
  {
    "id": "C21",
    "title": "Luftschleusen, Druckkaskaden und Schutzräume",
    "derived": false,
    "verification": "Luftschleusen und Druckzonen mit Druckdifferenzen, Kaskaden, Notunterkunftskapazität und Störfällen prüfen."
  },
  {
    "id": "D22",
    "title": "Primär- und Sekundärenergie",
    "derived": false,
    "verification": "Reaktor- und PV-Leistung, Reserve und Übergänge je Sol erfassen. Hardware, Leistungsgrenzen und Alterung getrennt qualifizieren."
  },
  {
    "id": "D23",
    "title": "Speicher, Lastmanagement und Winterbetrieb",
    "derived": false,
    "verification": "Speicherzustand, Ladeströme, Lastabwurf und Winterprofil über einen saisonalen Vergleich erfassen."
  },
  {
    "id": "D24",
    "title": "Lastkurve über einen Mars-Sol",
    "derived": false,
    "verification": "Einen vollständigen Sol mit Energie je Last und Zeitfenster erfassen. Lastalternativen unter identischer Besatzung vergleichen."
  },
  {
    "id": "D25",
    "title": "Ausfall eines Reaktors",
    "derived": false,
    "verification": "Einen von vier Reaktoren deaktivieren und Habitat, Wasserextraktion und Lastabwurf über denselben Störzeitraum beobachten."
  },
  {
    "id": "D26",
    "title": "Wasser, Sauerstoff und Nahrung im Habitat",
    "derived": false,
    "verification": "Wasser, O₂ und Nahrung von Produktion und Verbrauch bis zu Vorrat, Fehlmenge und Regeneration bilanzieren."
  },
  {
    "id": "D27",
    "title": "Abfall, Recycling und Prozessverluste",
    "derived": false,
    "verification": "Rückgewinnung und Verlust je Stoffstrom und Abfallklasse über dieselbe Zyklusgrenze messen."
  },
  {
    "id": "D28",
    "title": "End-to-End-Energie pro kg Wasser, O₂ und CH₄",
    "derived": false,
    "verification": "Für H₂O, O₂ und CH₄ den Leistungsbedarf von Gewinnung bis Speicherung auf Produktmasse beziehen."
  },
  {
    "id": "D29",
    "title": "Geschlossene H₂O/H₂/O₂/CO₂/C-Bilanz mit Verlustpfaden",
    "derived": false,
    "verification": "H-, O- und C-Eingänge, Lagerung, Abgas, Methanabzug, Rückgewinnung und Habitatreserve pro Zyklus buchen."
  },
  {
    "id": "D30",
    "title": "Ergänzung 4 · Kraftwerkabstand und Wärmeabfuhr",
    "derived": true,
    "verification": "Reaktorstrecke, Streustrahlung, Verkabelungsverlust, Wärmelast und Radiatorleistung im Standortmodell koppeln."
  },
  {
    "id": "D31",
    "title": "Ergänzung 3 · Tageskapazität und Herkunft der Vorräte",
    "derived": true,
    "verification": "Vorratshistorie, Stoffstromherkunft und nutzbare Tageskapazität pro Anlage erfassen."
  },
  {
    "id": "E32",
    "title": "Rollen Deimos, Phobos und Bewohner",
    "derived": false,
    "verification": "Rollenzuordnung anhand von autorisierten Aktionen und Aufgabenprotokollen von Deimos, Phobos und Bewohnern prüfen."
  },
  {
    "id": "E33",
    "title": "Konsens, Veto und Eskalation",
    "derived": false,
    "verification": "Gemeinsame Freigabe, Veto und Eskalation für jeden relevanten Systemzustand prüfen."
  },
  {
    "id": "E34",
    "title": "Exakte Entscheidungsmatrix pro Handlung",
    "derived": false,
    "verification": "Aktionen je Rolle, Zustand, lokaler Zustimmung und Erd-Freigabe tabellarisch testen."
  },
  {
    "id": "E35",
    "title": "Risserkennung und die ersten 48 Minuten",
    "derived": false,
    "verification": "Rissmeldung, lokale Sicherung, Phobos-Prüfung, Erd-Antwort und Wiederöffnung mit Zeitstempeln erfassen."
  },
  {
    "id": "E36",
    "title": "Gegenseitige Selbstüberwachung",
    "derived": false,
    "verification": "Widersprüchliche Beobachtungen einspeisen und unabhängige Entdeckung sowie Eskalation belegen."
  },
  {
    "id": "E37",
    "title": "Ethik, Abschalten und Failsafe",
    "derived": false,
    "verification": "Stoppen, Zustandsisolation, Sicherheitsregeln und Wiederanlauf in Störfällen prüfen."
  },
  {
    "id": "E38",
    "title": "Lern- und Anpassungsgrenzen",
    "derived": false,
    "verification": "Alle Änderungsflächen für Modelle, Schutzgrenzen und Aktorberechtigungen erfassen und Blockaden prüfen."
  },
  {
    "id": "E39",
    "title": "Menschliche Aufsicht und Berichte",
    "derived": false,
    "verification": "Die Rolle der menschlichen Freigabe über eingegangene, wartende und verworfene Antworten belegen."
  },
  {
    "id": "E40",
    "title": "Formale Entscheidungslogik",
    "derived": false,
    "verification": "Zustandsautomat, Übergänge und Zeitinvarianten mit einer maschinenprüfbaren Spezifikation verknüpfen."
  },
  {
    "id": "E41",
    "title": "Falsifikationskriterien für das Duo-Team",
    "derived": false,
    "verification": "Vordefinierte Grenzen für gefährliche Freigaben, unbehandelte Ausfälle und entgleiste Aufgaben am Lauf testen."
  },
  {
    "id": "E42",
    "title": "Späte Erd-Freigabe und Zustandswechsel",
    "derived": false,
    "verification": "Veraltete Fall-ID, Revision und Vorbedingung unter veränderter Lage einspeisen und Ablehnung beim Vollzug belegen."
  },
  {
    "id": "E43",
    "title": "Schnittstelle zum biologischen Regelsystem",
    "derived": false,
    "verification": "Schreibversuch aus dem Duo zum Bio-Regler und die berechtigte Controller-Aktion unter Alarm testen."
  },
  {
    "id": "E44",
    "title": "Ergänzung 2 · Verteilte Ereignishaltung und Commit bei Partition",
    "derived": true,
    "verification": "Partitionierte Replikate, Voten, Commit und Wiederzusammenführung mit zwei Prozessen prüfen."
  },
  {
    "id": "E45",
    "title": "Ergänzung 2 · Periodische Gewichte und offline validiertes föderiertes Lernen",
    "derived": true,
    "verification": "Periodische Gewichtsübertragung nur nach Fassung, unabhängiger Offline-Prüfung, Signatur und Rückfallübung freigeben."
  },
  {
    "id": "E46",
    "title": "Ergänzung 7 · Formale Prüfkette vor autonomem Feldbetrieb",
    "derived": true,
    "verification": "Prüfprotokolle aus formaler Analyse, Störsimulation und Hardware-in-the-Loop auf den Build beziehen."
  },
  {
    "id": "E47",
    "title": "Ergänzung 7 · Langzeitzulassung vor Crew-Transit",
    "derived": true,
    "verification": "Langzeitlauf, Beschränkung der Besatzungsrisiken und unabhängige Flugfreigabe verknüpfen."
  },
  {
    "id": "F48",
    "title": "Landung, Atmosphäre, erste Ernte und Erweiterung",
    "derived": false,
    "verification": "Meilensteinzeiten aus Landung, Druckfreigabe, erster Ernte und nutzbarer Erweiterung erfassen."
  },
  {
    "id": "F49",
    "title": "Population je Missionsphase",
    "derived": false,
    "verification": "Simulations- und Missionsphasen mit getrennten Beständen für Menschen, Roboter und KI-Instanzen erfassen."
  },
  {
    "id": "F50",
    "title": "Wartung, Ersatzteile und Erdfracht",
    "derived": false,
    "verification": "Wartung, Ersatzteile, lokale Werkzeugkosten und freigegebene Forschungs- oder Notfracht als Ereignisse erfassen."
  },
  {
    "id": "F51",
    "title": "Notfallbetrieb: Staub, Quellenausfall und Duo-Entkopplung",
    "derived": false,
    "verification": "Staub, Reaktorausfall und Duo-Entkopplung in getrennten oder kontrolliert gekoppelten Szenarien auslösen."
  },
  {
    "id": "F52",
    "title": "KPIs und Kostengrenze",
    "derived": false,
    "verification": "Besatzungsbestand, Fehlmengen, autonom bearbeitete Aufgaben und gelandete Kostenmasse pro Lauf ermitteln."
  },
  {
    "id": "G53",
    "title": "FMEA der 20 wichtigsten Risiken",
    "derived": false,
    "verification": "Die Top-20-FMEA pro Modus mit Ursache, Wirkung, Entdeckungsweg, Gegenmaßnahme und Restbewertung auswerten."
  },
  {
    "id": "G54",
    "title": "COSPAR-Konformität und Special Regions",
    "derived": false,
    "verification": "Anwendbare COSPAR-Fassung, Zonenklassifikation und unabhängige Freigaben auf die Zutrittslogik beziehen."
  },
  {
    "id": "G55",
    "title": "Haftung und Aufsicht bei autonomen Aktionen",
    "derived": false,
    "verification": "Verantwortliche Stellen, Entscheidungsprotokoll, verantwortliche Freigabe und Haftungszuordnung dokumentieren."
  },
  {
    "id": "G56",
    "title": "Abbruch und Rückholung",
    "derived": false,
    "verification": "Tatsächliche Abbruchzustände, Rückholungskapazität, Zeitlimits und Wiederanlaufbedingungen getrennt testen."
  },
  {
    "id": "G57",
    "title": "Frühwarnung vor schleichender Abnahme der Algenleistung",
    "derived": false,
    "verification": "Produktivität relativ zur Referenz, Verlauf, Alarmschwelle, Verzögerung und O₂-Gutschrift im Driftlauf erfassen."
  },
  {
    "id": "G58",
    "title": "Ergänzung 6 · Fünf Jahre Pilotdrift als explizite Szenarien",
    "derived": true,
    "verification": "Fünf Jahre mit mehreren Driftverläufen, Sensorfehlern, Wechseln und unabhängigen Produktivitätsmessungen evaluieren."
  },
  {
    "id": "G59",
    "title": "Ergänzung 6 · Diversitäre und physisch getrennte Lebenserhaltung",
    "derived": true,
    "verification": "Physisch getrennte Lebenserhaltung über gemeinsame und unabhängige Ausfälle und Wiederaufbau testen."
  },
  {
    "id": "G60",
    "title": "Ergänzung 5 · Planetenschutz für Besatzung und Rückweg",
    "derived": true,
    "verification": "Besatzungs-, Material- und Rückkehrpfade mit Kontaminationsnachweisen und verbindlicher Freigabeprüfung sperrbar machen."
  },
  {
    "id": "H61",
    "title": "Messgrößen für den Dialog",
    "derived": false,
    "verification": "Gerollte Dialogereignisse mit Referenzkorpus, Entropie, Widerspruch, semantischer Distanz und Neuheitsrate auswerten."
  },
  {
    "id": "H62",
    "title": "Formales, maschinenlesbares Rollenvertrags-Schema",
    "derived": false,
    "verification": "Formalen Rollenvertrag gegen Schema und wirksame Laufzeitberechtigungen prüfen."
  },
  {
    "id": "H63",
    "title": "Rollenwechsel und leere Kopplung",
    "derived": false,
    "verification": "Rollenwahl, effektive Zustandsgrenzen und Leerlauferkennung anhand kontrollierter Dialogläufe messen."
  },
  {
    "id": "H64",
    "title": "Kollaps, Abbruch und Wiederanlauf",
    "derived": false,
    "verification": "Kopplungsausfall auslösen und Abbruch, Datenpersistenz, Wiederanlauf und Prüfung der Altaufträge messen."
  },
  {
    "id": "I65",
    "title": "Datenontologie für Mensch–Tier–Pflanze-Signale",
    "derived": false,
    "verification": "Versionierte Ontologie für menschliche, tierische und pflanzliche Messgrößen mit Einheiten und Unsicherheiten registrieren."
  },
  {
    "id": "I66",
    "title": "Sensorik mit Messgrößen, Raten und Fehlergrenzen",
    "derived": false,
    "verification": "Kalibrierte Sensoren pro Domäne mit Rate, Messbereich, Unsicherheit und Zeitquelle zuordnen."
  },
  {
    "id": "J67",
    "title": "Stabilität der Rückkopplungspfade",
    "derived": false,
    "verification": "Für jeden Rückkopplungspfad Übertragungsfunktion und Totzeit bestimmen sowie Stabilität mit Störsignalen prüfen."
  },
  {
    "id": "J68",
    "title": "Filter, Provenienz und Rückschreib-Gates",
    "derived": false,
    "verification": "Annahme und Ablehnung von Rückschreibungen gegen Provenienz, Vertrauensbereich und Freigabe belegen."
  },
  {
    "id": "J69",
    "title": "Drift auf Systemebene",
    "derived": false,
    "verification": "Mehrere gekoppelte Modell- und Sensorsignale über eine Systembasislinie und Alarmregel prüfen."
  },
  {
    "id": "K70",
    "title": "Domänenübergreifende, formale Ontologie",
    "derived": false,
    "verification": "Domänenübergreifenden Graphen mit Typen, Beziehungen und getesteten Invarianten registrieren."
  },
  {
    "id": "K71",
    "title": "Übersetzungsschichten und dokumentierte Verluste",
    "derived": false,
    "verification": "Hin- und Rückabbildung der Domänen anhand von Testvektoren auf Auflösungsverlust prüfen."
  },
  {
    "id": "K72",
    "title": "Sicht-, Änderungs- und Zustandsgrenzen",
    "derived": false,
    "verification": "Leserechte, Schreibrechte und Zustand pro Kern durch Positiv- und Negativproben prüfen."
  },
  {
    "id": "K73",
    "title": "Unabhängigkeit von Lern- und Validierungsketten",
    "derived": false,
    "verification": "Pro Agent Lern-, Kalibrierungs- und Validierungsdaten mit Herkunft und Leckageprüfung erfassen."
  },
  {
    "id": "K74",
    "title": "Formale Driftmaße und Alarmketten",
    "derived": false,
    "verification": "PSI und KL gegen Baselines mit Stichprobengrenzen, Entscheidungsgrenzen und Alarmpfad prüfen."
  },
  {
    "id": "K75",
    "title": "Schleifen-Detektion und Abbruch",
    "derived": false,
    "verification": "Abbruchkriterien für wiederkehrende Dialogzustände unter produktiven Wiederholungen und Endlosschleifen testen."
  },
  {
    "id": "L76",
    "title": "Erweitertes Schichtenmodell",
    "derived": false,
    "verification": "Pro Kommunikationsschicht Format, Übersetzung, Latenzbudget und Durchsatz am Kanal messen."
  },
  {
    "id": "L77",
    "title": "Kanalfehler, Ausfall und Latenzverteilungen",
    "derived": false,
    "verification": "Pro Kanal Fehler, Ausfall und Latenzverteilung mit Stichprobenumfang und Konfidenzintervall bestimmen."
  },
  {
    "id": "L78",
    "title": "Kanalsicherheit, Adressierung und Isolation",
    "derived": false,
    "verification": "Sender, Empfänger und Rechte je Kanal über isolierte, defensiv simulierte Kanalfehler und Berechtigungsprüfungen prüfen."
  }
];
