# ARES‑1 HY9 · Wissenschaftliche Grundlage

Stand 2. Dezember 2026. HY9 ist eine Mars-Sandbox für den Vergleich autonomer Betriebsentscheidungen. Die Referenzanlage versorgt sechs simulierte Personen. Das 100-Personen-Profil prüft die Software mit skalierten Kapazitäten und Vorräten. Die Zahlen unten beziehen sich auf das Sechs-Personen-Profil, sofern der Abschnitt nichts anderes angibt.

## 1 · Strahlung und Belegung

Die Kandidaten sind eine drucktragende Hülle unter mindestens 3 m Regolith oder eine drucktragende Hülle in einer Lava-Tube mit mindestens 5 m Basaltüberdeckung. Die Richtungsabhängigkeit zählt gerade an Eingängen, Luftschleusen, Fugen und Durchführungen. Der offen exponierte Standort ist ein Mess- und Rechenreferenzfall. Unter dünner Atmosphäre hängt die Strahlung am Boden von atmosphärischer Säulendichte, solarem Spektrum und der Erzeugung von Sekundärteilchen ab. Curiosity/RAD maß im frühen Oberflächenfenster rund 0,64 ± 0,12 mSv pro Erdentag Dosisäquivalent, entsprechend 0,657 ± 0,123 mSv pro HY9-Sol. Die veröffentlichte Detektorgröße und die mit einem Körperphantom berechnete effektive Dosis sind unterschiedliche Messgrößen. [Hassler et al., Science](https://doi.org/10.1126/science.1244797) · [Zhang & Guo, JGR Planets](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2021JE007157)

Für die Orientierung wurden die veröffentlichten Geant4/AtRIS-Profile der Abbildungen 10 und 11 für 753 Pa nach Tiefe interpoliert und von mSv pro Erdjahr auf mSv/Sol umgerechnet. Das publizierte Material hat 1,79 g/cm³ und besteht im Modell aus 50 % O, 40 % Si und 10 % Fe. Die beiden Analogtiefen ergeben sich aus der HY9-Flächenmasse dividiert durch diese Dichte. Das AtRIS-Modell beschreibt hier ein zusammenhängendes Medium. Höhlengeometrie, Materialzusammensetzung und Streuung an Tunnelöffnungen erfordern die standortspezifische Rechnung. Die getrennte Neutronendosis ist im publizierten Profil für 580 MV verfügbar. [Geant4/AtRIS-Referenzmodell](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2021JE007157) · [Zhang & Guo, CC BY 4.0, offene Abbildungsdaten](https://doi.org/10.5281/zenodo.5953666)

| Referenzfall im publizierten Modell | HY9-Flächenmasse | Analoge Tiefe | GCR solares Minimum (400 MV), mSv/Sol | GCR solares Maximum (1.000 MV), mSv/Sol | Sekundärneutronen bei 580 MV, mSv/Sol |
|---|---:|---:|---:|---:|---:|
| Offene Oberfläche | 0 g/cm² | 0,00 m | 0,690 | 0,355 | 0,324 |
| Flächenmassen-Analog zu 3 m Regolith bei 1.600 kg/m³ | 480 g/cm² | 2,68 m | 0,0796 | 0,0568 | 0,0658 |
| Flächenmassen-Analog zu 5 m Basalt bei 2.850 kg/m³ | 1.425 g/cm² | 7,96 m | 0,000193 | 0,000161 | 0,000170 |

Die Neutronenspalte gehört zu einem eigenen Spektrum und ist in dessen Gesamtdosis enthalten. Die Basaltdicke ist als geometrische Annahme separat dokumentiert. Ihre sehr niedrigen Referenzwerte gelten ausschließlich für das homogene Vergleichsmedium. Die CSV enthält die Werte vor Rundung, die Gesamtdosis bei 580 MV und den dortigen Neutronenanteil. Das Auswerteskript prüft die archivierte Datei vor dem Einlesen. [Abbildungsdaten und Lizenz](https://doi.org/10.5281/zenodo.5953666)

[Transportmatrix](transport-qualification.json) · [Benchmark-CSV](radiation-benchmark.csv) · [Reproduktionsskript](hy9_radiation_benchmark.py)

Für den nächsten Qualifikationslauf werden pro Konfiguration ein standort- und saisonabhängiges Atmosphärenprofil, eine vermessene 3D-Geometrie der Hülle und Umgebung sowie Dichte, Elementzusammensetzung und Wasseranteil benötigt. Ein versionierter Monte-Carlo-Lauf vergleicht solar schwaches und starkes GCR sowie mindestens ein historisch rekonstruiertes SEP-Spektrum als eigenes Ereignis. Ein Körperphantom erfasst Organenergiedeposition, Strahlungs- und Gewebewichtung nach der gewählten Dosimetriekonvention. Der Nachweis weist Gesamt- und Neutronendosis pro Sol separat aus, trennt Herkunft im Regolith, in der Atmosphäre und in Bauteilen, dokumentiert Statistik und Geometrieunsicherheit und wird mit einem Oberflächen-Detektormodell gegen RAD geprüft. Für SEP kommen Ereignisdosis, Spitzenrate und belegte Schutzzeit hinzu. HY9 sperrt menschliche Belegung in beiden Kandidaten. Der Budget- und Dosisschwellwert braucht eine missionsbezogene Festlegung über Transit, Oberfläche und EVA. [Geant4-Physikliste Shielding](https://geant4.web.cern.ch/documentation/pipelines/master/plg_html/PhysicsListGuide/reference_PL/Shielding.html) · [SEP-Ereignis vom 15. Februar 2022 am Mars](https://agupubs.onlinelibrary.wiley.com/doi/abs/10.1029/2024GL111775)

## 2 · Kommunikation und Autorität

Die Demo verwendet 24 Minuten Laufzeit pro Weg und einen persistenten lokalen Simulationszustand. Beim Roveralarm schließt Deimos im selben Schritt das Segment, stoppt den Rover und leitet um. Phobos prüft nach sechs simulierten Minuten. Die Revision erreicht Erde frühestens nach 30 Minuten. Eine sofort nach Eingang abgesendete Freigabe erreicht den Mars frühestens nach 54 Minuten. Nach 48 Minuten sind Segment und Arbeitsplanung daher weiterhin eingeschränkt. Bei kürzeren Fenstern ist die Untergrenze nach der lokalen Prüfung 6 + 2 × Einweglaufzeit. Netzunterbrechung wird als ausbleibende Freigabe abgebildet. [NASA NESC, Earth-to-Mars Communication Delay](https://ntrs.nasa.gov/api/citations/20220002905/downloads/NESC-RP-20-01589_NASA-TM-20220002905final.pdf#page=155) · [NASA, Communication Disruption and Delay](https://ntrs.nasa.gov/citations/20220013418)

| Aktion | Autorität in HY9 | Zulässigkeit |
|---|---|---|
| Rover anhalten, Segment isolieren, auf gesicherte Route umleiten | Deimos über lokalen Interlock | Sofort nach Rissmeldung |
| Segmentstatus und Evidenz unabhängig prüfen | Phobos | Eigener Protokollschritt und neue Fallrevision |
| Strukturelle Reparatur zulassen | Deimos-Stopp, Phobos-Prüfung, Erdschicht | Passende Fallkennung und Revision; früheste Zustellung muss erreicht sein |
| Segment wieder öffnen | Mars-Seite nach genehmigter Reparatur, Deimos und Phobos | Drucktest, Inspektionsbestätigung und Buchung von 30 kg Material |
| Vorhandene Werkzeuge disponieren, reparieren oder ersetzen | Zuständige Bewohner | Lokale Ausstattung, Zustandsprüfung und vorhandenes Material |
| Engpass untersuchen und Forschungsvorhaben bearbeiten | Deimos und Phobos, über geordnetes Duo-Verfahren | Aufgabenschlüssel, Status und Belege; Auftragszustand endet nach Abschluss |
| Erd-Fracht beantragen und starten | Lokale Prüfung, danach Erdschicht | Einmalig belegte Notversorgung oder freigegebenes Forschungsmodul. Beim Start wird die Berechtigung erneut geprüft |
| Dichte und Betriebszustand der Kultur regeln | Bio-Controller. Phobos beobachtet | Modell gibt Duo und Bewohnern Lesezugriff. Isolierung wird vom Regler nach Alarm ausgeführt |
| Sonderregion berühren oder menschlich belegtes Habitat freigeben | Für HY9 gesperrt | Standort- und missionsspezifische Nachweise stehen aus |

Die Missionskonsole führt Ereignisjournal, Revisionsbindung und Nachrichtenwarteschlange in einem Prozess. Der separate Prüflauf startet Deimos und Phobos mit getrennt gespeicherten Zuständen und fest hinterlegten öffentlichen Schlüsseln. Beide Rollen signieren denselben Wiederöffnungsauftrag mit Vorgang, Startzeit, Revision, Erdantwortzeit und Materialmenge. Deimos darf sofort isolieren und nach beiden Voten den gemeinsamen Zustand und 30 kg Material buchen. Phobos übernimmt die Wiederöffnung erst nach signierter Bestätigung von Deimos. Fehlt ein Votum, bleibt der Abschnitt isoliert. Nach Neustarts bleiben Votum und Entscheidung abrufbar. Doppelte Nachrichten verursachen keine Nachbuchung. [Duo-Prozessnachweis](duo-processes.json) · [Gray und Lamport, Consensus on Transaction Commit](https://www.microsoft.com/en-us/research/publication/consensus-on-transaction-commit/)

Der Prüflauf übergibt Nachrichten über lokale Prozesskommunikation und steuert die simulierte Missionszeit. Getrennte Hardware und reale Sensorik brauchen eigene Nachweise. Für die optionale Inferenz nutzt HY9 lokal vorhandene Modelle. Die Spezifikation sieht freigabepflichtige, versionierte Gewichtsupdates in planbaren Wartungsfenstern vor. Während eines Vorfalls bleiben Modellversionen fixiert. Der Missionscontroller trifft Schutzentscheidungen anhand der gemessenen Zustände und deterministischen Regeln. Föderiertes Training ist ein eigenständiges Forschungsthema.

## 3 · Wasser, Sauerstoff und ISRU

Das Laufzeitmodell bilanziert in jedem Zeitschritt Trinkwasser, Grau- und Frischwasser, Elektrolyse, Nahrung und Energie. Im vollständigen Referenz-Sol wurden 18,00 kg Wasser, 5,04 kg O₂ und 4,50 kg Nahrung entnommen. Der Anlagenloop erhielt 17,10 kg Grauwasser zurück. 0,90 kg wurden verworfen. Die Aufbereitung lieferte 28,883 kg, da vorhandener Grauwasserbestand mitgenutzt wurde. Aus 6,923 kg Elektrolysewasser wurden 6,149 kg O₂ und rechnerisch 0,774 kg H₂ bilanziert. Die Sandbox modelliert diese H₂-Menge als anfallenden Stoffstrom. Die Lagerung und Weiterverarbeitung sind offen. Die Nahrungsanlage lieferte 5,40 kg aus dem endlichen Betriebsstoffvorrat. Ein Anlagenparameter von 6 kWh/kg O₂ gilt im Laufzeitmodell für die Elektrolyse ohne Wasserbereitstellung. Die modellierten Wasserpfade rechnen 0,20 kWh/kg Aufbereitung bzw. 1,70 kWh/kg für vorbereitetes Eis vor einer standortspezifischen Qualifikation.

Die optionale Treibstoffanlage ist als reproduzierbare Stoffstromrechnung ausgeführt. Die fachliche Korrektur aus `CO₂ + 4 H₂ → CH₄ + 2 H₂O` ergibt stöchiometrisch **0,18324 kg H₂ pro kg CO₂**. Bei einer Charge mit 1 kg atmosphärischem CO₂ ergeben sich diese Modellmassen.

| Vorgang | kg pro Charge |
|---|---:|
| Frischwasserzufuhr | 0,89305 |
| Wasser in Elektrolyse / Sabatier-Kondensat / rückgeführtes Kondensat | 1,67081 / 0,81870 / 0,77776 |
| H₂ erzeugt / reagiert / separater ungenutzter H₂-Strom | 0,18697 / 0,18324 / 0,00374 |
| O₂ / verladbares CH₄ | 1,48383 / 0,36089 |
| Ausgeschleustes Kondensat / separater CH₄-Abgasstrom | 0,04093 / 0,00365 |
| C im verladenen Methan / C im Abgasstrom | 0,27019 / 0,00273 |
| C aus Atemkreis im Treibstoffpfad | 0,00000 |

Angesetzte Verluste pro Charge sind 2 % des erzeugten H₂ im Verlustrücklauf, 5 % des Kondensats im Abwasser und 1 % des erzeugten CH₄ im Abgasstrom. Die Stoffströme beschreiben Buchungspunkte. Behälter, Leckraten und Abgasbehandlung müssen für eine reale Anlage separat ausgelegt werden. Frischer Kohlenstoff kommt aus der Atmosphäre. Bestände und Reaktionspfade des Atemkreises erhalten keinen Treibstoffabzug. Die Bilanzgleichungen für H, C und O schließen rechnerisch bis 2,3 × 10⁻¹⁶ kg.

| Annahme Wassergewinnung und Aufbereitung | Gesamte Prozesskette je Charge | Ganze Charge bezogen auf O₂ | Ganze Charge bezogen auf CH₄ |
|---|---:|---:|---:|
| 1,70 kWh/kg H₂O aus vorbereitetem Eis | 12,441 kWh | 8,384 kWh/kg | 34,472 kWh/kg |
| 4,00 kWh/kg H₂O als Sensitivität | 14,495 kWh | 9,769 kWh/kg | 40,164 kWh/kg |

Die Prozesskette umfasst die Gewinnung und Aufbereitung des Frischwassers in der gewählten Annahme, Elektrolyse mit 52 kWh/kg erzeugtem H₂ und 1,2 kWh pro Charge für CO₂-Erfassung, Kompression und Reaktor-Nebenlast. Beide Produktquotienten beziehen sich auf denselben Stromverbrauch. Starttransienten, langfristige Lagerung, Verflüssigung und standortspezifischer Bergbau einschließlich Abraum gehören zur nächsten Auslegungsstufe. Insbesondere belegt das Mars-Express-Radar der Medusae Fossae Formation die Hypothese mächtigen Eisvorkommens unter einer mutmaßlich mehrere hundert Meter dicken trockenen Überdeckung. HY9 setzt deshalb ein zugängliches, vorbereitetes Eisdepot voraus. [Watters et al., MARSIS-Daten zur Medusae Fossae Formation](https://doi.org/10.1029/2023GL105490)

[Stoffstromrechnung](hy9_isru.py) · [ISRU-Ergebnisse](isru-sizing.json)

## 4 · Stromversorgung und Lastkurve

Die Studie zur ersten NASA-Marsoberflächenmission verwendet 40 kWe als Entwurfsgröße für eine Vier-Personen-Referenzstation. Eine weitere Konzeptstudie bilanziert 4 × 10 kWe für die Kernstromvariante. HY9 wählt sechs Personen, vier 10-kWe-Blöcke und 18 kW PV-Nennleistung plus 48 kWh Batteriespeicher. Standortabstand und Radiatoren bleiben externe Nachweise mit Reaktorschirm, Sichtlinie, Nettoleistung, Strahlungsflächen, Staub und redundanter Wärmeabfuhr. Die in einer NASA-Studie verwendeten Abstände von ungefähr 1 km zum ISRU-System und 2 km zum Habitat gehören zu deren Aufstellungsplan. HY9 gibt keinen generellen Abstandsgrenzwert vor. [NASA, Oberflächen-Energieanforderungen](https://ntrs.nasa.gov/api/citations/20170006519/downloads/20170006519.pdf?attachment=true#page=1) · [NASA, Vergleich Kernstrom und Solar](https://ntrs.nasa.gov/citations/20160002628) · [NASA, Aufstellungsplan](https://ntrs.nasa.gov/api/citations/20190032521/downloads/20190032521.pdf#page=4)

| Angeschlossene Last, 24 h 39 min | Spitzenleistung im Referenz-Sol | Bezogene Energie |
|---|---:|---:|
| Habitat und Lebenserhaltung | 14,00 kW | 345,10 kWh |
| Wasserrecycling | 0,23 kW | 5,78 kWh |
| Eisgewinnung bei Bedarf | an diesem Sol 0,00 kW | 0,00 kWh |
| O₂-Elektrolyse | 1,50 kW | 36,89 kWh |
| Nahrungsanlage | 5,48 kW | 135,00 kWh |
| Wartungsbetrieb | 6,00 kW | 147,90 kWh |
| Bagger im Fenster 09:20–13:05 des 24 h 39 min langen Sols | 12,00 kW | 45,00 kWh |
| Drucker im Fenster 13:05–16:45 des 24 h 39 min langen Sols | 12,00 kW | 44,00 kWh |

Im vollständigen Referenz-Sol lieferten die Blöcke 986,00 kWh und PV 141,24 kWh. Die Verbraucher bezogen 759,67 kWh. 367,57 kWh wurden abgeregelt. Die Grundlast in diesem Sol lag bei 27,21 kW, die Spitze bei 39,21 kW. Die Lastkurve erfasst Zeitintervalle von maximal fünf Minuten. [Zeitreihe als CSV](load-curve-6-crew.csv) · [Lastkurve als Grafik](load-curve-6-crew.png)

Bei N−1 verbleiben 30 kWe und im simulierten schweren Staubsturm 8 % der Normal-PV-Kurve. Der Dispatch priorisiert Habitat, Wasseraufbereitung und bedarfsabhängige Eisgewinnung, danach Elektrolyse und Nahrung, dann Wartungsbetrieb, Bagger und Drucker. Damit verlieren geplante Bau- und Wartungslasten zuerst Leistung. Nach diesen Lasten kann Energiemangel je nach Restleistung auch Produktionslinien treffen. Der 25-Sol-Test deckte alle in diesem Lauf angeforderten Rationen, einschließlich zeitweise reduzierter Rationen. Kritische Unterdeckung blieb 0 kWh. Abgeregelter ziviler Bedarf betrug rund 704 kWh. Mit zwei ausgefallenen Prozesslinien, einem Tankinhalt für höchstens vier Sols und zehn Sols vorgegebener Störung erreichte der Lauf bei Sol 6 die Abbruchbedingung durch den Verlust der sechs simulierten Bewohner.

## 5 · Planetenschutz

Die COSPAR-Politik verlangt missions- und raumfahrzeugbezogene Kategorien. IVa setzt unter anderem höchstens 300 lebensfähige Sporen je m² durchschnittliche Oberflächenbelastung, 300.000 kumulativ auf den relevanten Oberflächen und 500.000 für das Gesamtsystem einschließlich gekoppelter oder eingeschlossener Flächen an. Für Klasse IVc gilt bei Landung in einer Special Region eine Gesamtoberflächengrenze von 30 Sporen mit dem zugehörigen Qualifizierungsverfahren. Bei horizontalem oder vertikalem Zugang kommen 30 Sporen für das Gesamtsystem oder für direkt berührende Systeme mit Schutz vor Rekontamination infrage. Die Policy beschreibt dabei IVa-Ausgangssauberkeit, mindestens vier Größenordnungen Reduktion und Verifikation vor dem Reduktionsverfahren. Die separate Policy für bemannte Marsmissionen steht in Abschnitt 6.6. Quadratmetergrenzen, Oberflächensummen und missionsbezogene Grenzwerte gelten in ihrer jeweiligen Definition. Die Sandbox erzeugt keine Messwerte zur Sporenbelastung. [COSPAR Planetary Protection Policy, Abschnitte 6.4 und 6.6](https://cosparhq.cnes.fr/assets/uploads/2026/01/SRT_224_Editorial_PPP-Nov-2025.pdf#page=14)

| Gebiet bzw. Tätigkeit | Regolith-Bagger | Eisbohrer | Distanzrover | Nachweis bzw. Umgang mit Kontakt |
|---|---|---|---|---|
| Gesicherte Basis und kartierte Industriezonen | Regolithtransport | Fernerkundung vor Erstkontakt | Fernerkundung | Geländekarte, Auftragsidentität und Routenfreigabe |
| Unklassifiziertes Gebiet | Gesperrt | Gesperrt | Ausschließlich Fernerkundungsaufgabe | Abstand und Geofence für ein späteres physisches System |
| Abgetrenntes Eisanalog | Gesperrt | Ein simulierter Kontakt bei separatem Pfad und bestätigtem Nachweis | Im Kontaktgebiet gesperrt | Routen und Werkzeuge getrennt. Zustand nach Kontakt verriegelt. Rückkehr in sauberen Abschnitt blockiert |
| Special Region einschließlich unqualifiziertem Kontakt | Gesperrt | Gesperrt | Gesperrt | Klassifizierung, dokumentierte Bioburden-Prüfung und Schutz vor erneuter Kontamination wären separate Missionsfreigaben |

## 6 · Biologische Lebenserhaltung

Der Bio-Controller ist für Dichte und Stellgrößen eines eingeschlossenen Photobioreaktors zuständig. In HY9 ist die Kultur ein dimensionsloses Produktivitätsmodell ohne Organismusdaten. Deimos und Phobos dürfen die Reglergrenzen und die Algendichte nicht setzen. Phobos vergleicht die pro Sol erfasste relative Leistung mit der eingefrorenen Ausgangslinie. Bei drei aufeinanderfolgenden Werten unter 95 % wird ein Alarm gesetzt. Der Bio-Controller kann den Versuch anschließend halten und isolieren. Im gezeigten Empfindlichkeitsfall mit dem Faktor 0,999 pro Sol tritt der Alarm an Sol 54 des Versuchs auf. Nach 1.778 Sols, etwa fünf Erdenjahren, verbleiben unbehandelt 16,88 % relative Leistung. Das ist eine Störungshypothese. Eine reale Überwachung müsste Licht, Temperatur, Messdrift, CO₂- und Sauerstofffluss normalisieren und die Produktion durch unabhängige Messung plausibilisieren. Die physikalisch-chemische Sauerstoffversorgung trägt in HY9 100 % der planmäßigen O₂-Last.

## 7 · Stufen der Prüfung

Die deterministische Missionslogik trennt messbare Zustandsübergänge vom Duo-Dialog. Die begrenzte Zustandsraumanalyse für den Rissfall enumeriert alle 21 ganzzahligen Einweglaufzeiten von 4 bis 24 min. Je Laufzeit werden die frühestmögliche Antwort, 19 min zusätzliche Bearbeitungszeit und eine ausbleibende Antwort jeweils 90 min lang geprüft. Die 5.733 Zustandsprüfungen decken 137.592 Kombinationen aus Auftrags-ID, Drucktest, Inspektion und Materialbuchung ab. Der Test prüft außerdem Neustarts, vorgezogene Antwortzeiten in importierten Spielständen und wiederholte Anweisungen. In einem separaten Integrationstest liefen beide lokalen Modelle durch den Duo-Dialog. [Ausgeführte Prüfdaten](audit.json)

Der Befehl `node tests/test_ares1_hy9_duo.cjs` beendet und startet die beiden Prozesse während der Freigabe neu. Der Test verwirft verfrühte Erdantworten, Nachweise der falschen Rolle, alte Revisionen, fehlende Voten, unpassende Signaturen, doppelte Unterzeichner, unbestätigte Buchungen und wiedereingespielte Freigaben eines vorigen Vorfalls. Er prüft die verzögerte Weitergabe der bestätigten Wiederöffnung und eine einzige Buchung nach Neustart beider Rollen. Eine reale Vorläufermission braucht zusätzliche Nachweise mit getrennten Rechnern, Hardware-in-the-Loop, instrumentierten Fehlern, gleichzeitigen Ausfällen und Feldkommunikation unter der verantwortlichen Prüfstelle. [Duo-Prozessnachweis](duo-processes.json) · [NASA Systems Engineering Handbook, Technical Assessment](https://www.nasa.gov/reference/6-0-crosscutting-technical-management/)
