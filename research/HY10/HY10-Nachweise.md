# ARES-1 HY10 · Rechen- und Freigabenachweise

Stand 2. Dezember 2026. Zuordnung zum [Fragenkatalog](HY10-Spezifikation.md). Die CSV-Dateien verwenden den Dezimalpunkt. Die Rechenblätter beziehen sich auf die dokumentierten Systemgrenzen und Annahmen.

## A Strahlung und Standort

### Standort und Umwelt

Das Skript [hy10_mola.py](hy10_mola.py) dekodiert das signed-16-bit-MEGDR-Höhenraster mit 128 Pixeln je Grad über zwei dokumentierte HTTP-Bytebereiche. [MOLA-Profile.json](MOLA-Profile.json) enthält je 21 × 21 Höhenzellen, Rasterkoordinaten und SHA-256 der abgerufenen Bereiche. Das Skript berechnet daraus Höhenprofile und zentral differenziertes Gefälle. Das MOLA-Areoid ist die Höhenreferenz. Die Rasterkalibrierung entspricht hier der sphärischen Näherung im Skript. In den beiden Fenstern betragen die Abstände 355,8 bzw. 350,8 m in Ost-West-Richtung und 463,1 m in Nord-Süd-Richtung. Die vertikale Quantisierung ist ±0,5 m. Ihr Beitrag bei zentraler Differenz beträgt höchstens rund 0,11° und umfasst weder geodätischen noch Auflösungsfehler. [MOLA PDS, Rasterlabel](https://pds-geosciences.wustl.edu/mgs/mgs-m-mola-5-megdr-l3-v1/mgsl_300x/meg128/megt44n180hb.lbl), [Golombek et al., AP-Kandidaten](https://www.hou.usra.edu/meetings/lpsc2021/pdf/2420.pdf).

| Standort | Rasterzentrum N/O | Süd / Zentrum / Nord, ±10 Rasterzellen | West / Zentrum / Ost, ±10 Rasterzellen | Min–Max im Fenster | Höchstes Rastergefälle |
|---|---|---|---|---|---:|
| AP-1 | 39,80078125° / 202,09765625° | −3.915 / −3.921 / −3.925 m | −3.924 / −3.921 / −3.920 m | −3.937 bis −3.913 m | 0,788° |
| AP-8 | 40,74609375° / 201,30078125° | −3.918 / −3.937 / −3.944 m | −3.942 / −3.937 / −3.934 m | −3.945 bis −3.915 m | 0,782° |

| Saison, nordhemisphärisch | τ bei 880 nm, angenommener Betriebsraum | UV relativ zum lokalen klaren Solprofil | Designanwendung |
|---|---:|---:|---|
| Ls 0–90° | 0,15–0,65 | 0,40–1,00 | saisonale Leistungsmessung |
| Ls 90–180° | 0,20–0,80 | 0,30–1,00 | Außenarbeitsfenster auf Beobachtung |
| Ls 180–270° | 0,30–2,00, Störfall bis 8,5 | 0,03–1,00 | längerer kombinierter Staub-/Quellenausfall |
| Ls 270–360° | 0,25–1,50, Störfall bis 8,5 | 0,03–1,00 | Winter- und Kaltstartqualifikation |

Diese τ- und UV-Bereiche sind Lastfälle, keine lokalen Klimanormalwerte. Geometrische Licht- und UV-Profile werden im jeweiligen 30°-Ls-Bin aus Ort, Atmosphäre und lokaler Radiometrie gebildet. Für synthetische Variation wird ein gemeinsamer Druckraum 600–950 Pa um die 753-Pa-Referenz verwendet. GCR variiert mit Modulation und atmosphärischer Säule getrennt von Staub. Einzelne SEP belasten den ungünstigsten Aufenthaltsweg in jeder Saison. [LMD Mars Dust Climatology](https://www-mars.lmd.jussieu.fr/mars/dust_climatology/), [Guzewich et al., Mars Year 34](https://doi.org/10.1029/2018GL080839).

### Transportwerte und Sensitivität

Geant4/AtRIS-Referenzläufe für eine trockene Regolithsäule bei 753 Pa. Die Dicke wird auf die Flächenmasse 0,1 × ρ × d in g/cm² abgebildet. Die überdeckten Werte sind Massenanaloga im trockenen Regolithmodell. Ein Stein- oder Schachtdesign benötigt eine eigene Geometrie und Zusammensetzung. Die archivierten HY9-Abtastwerte nutzen 24,65 h/Sol. Gegenüber HY10 sind es rund 0,040 % weniger. Die Tabelle gibt die Archivwerte wieder. [Numerische Auswertung](Strahlungsanalog.csv). [Zhang et al., Transport](https://doi.org/10.1029/2021JE007157), [Zenodo-Originaldaten](https://doi.org/10.5281/zenodo.5953666), [HY9-Extraktion](../HY9/radiation-benchmark.csv).

| Konfiguration | Nominale Flächenmasse und Dicken-/Dichtehülle | GCR gesamt 400 / 580 / 1.000 MV, mSv/Archiv-Sol | Neutronen bei 580 MV, mSv/Archiv-Sol | Geschätzte Neutronen bei 400 / 1.000 MV, mSv/Archiv-Sol |
|---|---|---|---:|---|
| Freie Oberfläche | 0 g/cm² | 0,689541 / 0,551769 / 0,354940 | 0,323734 | 0,404568 / 0,208251 |
| Regolith über Druckhülle | 480 [378–594] g/cm² | 0,079554 / 0,071946 / 0,056773 | 0,065754 | 0,072707 / 0,051886 |
| Lavaröhren-Massenanalog | 1.425 [1.215–1.650] g/cm² | 0,00019259 / 0,00018292 / 0,00016053 | 0,00016961 | 0,00017858 / 0,00014885 |

Dokumentierte Näherung für Endpunkte: N(Φ) = D(Φ) × N(580)/D(580). Der bandbegrenzte Komponentenwert liegt für dieselbe Modellgeometrie zwischen 0 und D(Φ), weil Neutronen Teil des gesamten Scorings sind. Dieses breite Band ist eine bedingte Komponentenschranke, kein Konfidenzintervall eines Missionslaufs. Auch der archivierte Neutronenkanal umfasst die gesamte im Modell entstehende Komponente. Die Teilmenge aus Regolith wird mit den Geant4-/PHITS-Teilchenhistorien getrennt ermittelt. Die molekulare Zusammensetzung, insbesondere Bodenwasser, beeinflusst die Neutronenproduktion und Moderation separat. [Sekundärneutronen und Regolithwasser, Röstel et al.](https://doi.org/10.1029/2019JE006246).

Ein reines Mischszenario mit 0–2 % ungeschütztem Anteil f setzt Dmix = (1−f)·Düberdeckt + f·DOberfläche. Bei Solarminimum ergeben sich am oberen Ende ungefähr 0,09175 mSv/Archiv-Sol für die Regolithvariante und 0,01398 mSv/Archiv-Sol für die Röhrenvariante. Die Rechnung zeigt die Empfindlichkeit des Röhrenwerts gegenüber ungesicherten Zugängen. Winkelabhängiger Transport, Rückstreuung und Sekundärproduktion in Schächten werden in der Mischrechnung zusammengefasst und sind für die Abnahme separat zu lösen. Für die kumulative Aufenthaltszeit wird später nach Innenraum, Gang, Luftschleuse, Schutzraum und Außenflächen gewichtet.

| Qualifikationsschritt | Abgabe und Bestehensregel |
|---|---|
| Geometrie und Material | Georeferenzierte CAD-/Voxel-Geometrie inklusive Wand, Spalt, Öffnung, Zugangs- und Türzuständen. Dichte, Wasserstoffgehalt, Porosität und Materialkarte mit Proben-ID und Unsicherheit. |
| Quellterm | GCR 400/580/1.000 MV, gemessener SEP-Referenzfall und missionsspezifischer SEP-Fall. Transport mit geänderter Atmosphärensäule und ungünstigem Winkel. Hinterlegung vollständiger Spektren und Normalisierung. |
| Dosimetrie | Spektren nach Teilchentyp und Produktionsvolumen, Energieabsorption im Detektor, Organ- und Ganzkörpergrößen in ausdrücklich benannter Konvention. Modell für Referenzkörper und reale Verweilzeiten. Für getrennte Neutronenherkunft wird die Geburtsregion gespeichert, mit disjunkten Zählklassen für dieselbe Dosisdeposition. |
| Reproduzierbarkeit | Eingabedecks, CAD-Hash, Code- und Bibliotheksversion, Seeds, Gewichte, Auswertung und Unsicherheitsband gemeinsam archiviert. Monte-Carlo-Ziel 1σ ≤5 % gesamt/≤10 % Neutronen je entscheidendem Modus. |
| Gegenprüfung | RAD-Geometrie und -Messgröße im gleichen Referenzzeitraum. Saisonprofil, Gesamtwert und Neutronenspektrum mit gemeinsamen bzw. unabhängigen Unsicherheiten dokumentieren. Geant4/PHITS am Block und kritischen Zugang. Entwurfsgrenze höchstens 20 % Abweichung im vereinbarten integralen Bereich, ansonsten Auflösung des Modellunterschieds. Unterhalb eines vorab festgelegten numerischen Scoring-Floors wird absolut gegen die Unsicherheitsgrenze geprüft. |
| Freigabe | U95 für Habitat/SEP/EVA gegen A7–A9, einschließlich systematischer Hüllen und offener bzw. geschlossener Türen. Flug-, Vorbelastungs- und Oberflächendosis getrennt und in der anwendbaren NASA-Konvention bilanziert. Ersatzpfad ist zusätzliche Abschirmung oder Standort-/Geometriewechsel vor Crew-Transit. |

Gemessene Gale-Referenz: 0,64 ±0,12 mSv Dosisäquivalent pro 24 h, umgerechnet 0,658 ±0,123 mSv/Sol. Aus derselben Umrechnung folgen etwa 220 ±41 mSv in 334 Sol sowie 427 ±80 mSv in 650 Sol. Unsicherheit in der Extrapolation beruht auf derselben Referenzbandbreite. Änderungen von Standort und Sonnenaktivität werden über die Transportfälle abgedeckt. Im SEP-Vergleich sind 0,365 mGy für das RAD-Siliziumsignal vom 15. Februar 2022 ein Detektorwert. Menschenbezogene NASA Effective Dose, ICRP Effective Dose und Detektordosis bleiben unterschiedliche Größen. [Hassler et al., Gale RAD](https://doi.org/10.1126/science.1244797), [Zhang et al., SEP](https://doi.org/10.1029/2024GL111775), [NASA-STD-3001, Strahlungsanforderungen](https://www.nasa.gov/reference/4-0-human-performance/).

## B Planetenschutz

### Zutrittsmatrix und Beweiskette

Z0 bezeichnet den sauberen inneren Lager-/Übergabepfad, Z1 freigegebene Normalarbeit, Z2 ungeklärtes Eisumfeld und Z3 klassifizierte Special Region. Eine Beobachtung gilt nur aus genehmigter kontaktfreier Position oder Flugroute ohne Ablage oder Rückführung eines Geräts. Karten- und Thermikprüfung sind vor jedem Zone- oder Kontaktwechsel erforderlich. Neu entstandene Bedingungen, beispielsweise örtliches Erwärmen und Staubumlagerung, werden als neuer Bewertungsfall geführt. Die Betriebszone der Crew ist Bestandteil einer gesonderten Freigabe.

| Einheit | Z0 | Z1 | Z2 | Z3 | Depot und Rückweg |
|---|---|---|---|---|---|
| Bagger, Drucker | Gesperrt | Baukorridor und schmutziges Depot | Gesperrt | Gesperrt | Inventarisierte Werkzeuge bleiben im Baupfad |
| Vermessungsrover | Nur Übergabe am getrennten Interface | Freigegebene Routen | Lediglich kontaktfreie Beobachtung vom Rand | Gesperrt | Eigenes Routine-Depot |
| Frachtrover | Getrenntes Dock, Innenzugang gesperrt | Freigabe auf stabilen Routen | Gesperrt | Gesperrt | Versiegelte Fracht an Einwegübergabe |
| Eisrover mit Bohrer | Dedizierter Zugang und Rein-Depot | Abgetrennter Rein-Korridor | Kontakt erst nach Klassifizierung und Freigabe | Ausschließlich aktiver IVc-Fall und gültiges Ticket | Separat versiegeltes Werkzeug-/Probenhandling |
| Drohne | Gesperrt | Autorisierter Korridor mit Landepunkten in Z1 | Nur genehmigter kontaktfreier Überflug | Gesperrt | Verlorenes Gerät löst Zonen- und Recovery-Stopp aus |
| Wartungsroboter Standard | Übergabe ohne Eintritt | Bau- und Wartungsbereich | Gesperrt | Gesperrt | Keine Rückkehr über Rein-Dock |
| Wartungswerkzeug Rein-Pfad | Dedizierte eigene Identität | Nur Rein-Korridor | Gemäß Freigabe des Eisgeräts ohne Kontakt | Separat in IVc-Akte qualifiziert, sonst gesperrt | Bauwerkzeuge haben keine gemeinsame Schnittfläche |
| Crew / Crew-Werkzeug | Eigener qualifizierter Binnenpfad | Gemäß Human-Mars-Akte | Gesperrt bis gesonderter Autorisierung | Kein Routinezugang | Luft-, Transport- und Abfallkette getrennt |

Die IVa-Grenzen werden über die Landeeinheit bilanziert. IVc-Fall 1 verlangt eine Obergrenze von 30 Sporen am gesamten Landesystem für Landung innerhalb einer Special Region. Bei Zugang aus einer anderen Region folgt je nach Akte eine Umsetzung auf Systemebene oder für die direkt kontaktierenden Subsysteme mit Schutz gegen Rekontamination. Bei der Reduktionsvariante sind IVa-Ausgangsniveau, mindestens vier Größenordnungen validierte Reduktion gemäß anwendbarer Fallregel und dokumentierte Ausgangsbelastung Bestandteil der Prüfung. Die Routineobergrenze von 100 Sporen/m² ist ein strengeres internes Gerätebudget für zugängliche Flächen. Drohnen und Geräte mit nur separatem Reinpfad erhalten dasselbe Routinebudget, soweit der zugewiesene Zielbereich keine weitergehende Anforderung auslöst. [COSPAR Policy on Planetary Protection, §§ 6.1.2.2.2 und 6.1.2.2.4](https://cosparhq.cnes.fr/assets/uploads/2026/01/SRT_224_Editorial_PPP-Nov-2025.pdf).

Für die Plausibilitätsrechnung mit null Beobachtungen ist die Poisson-Obergrenze λ₉₅ = −ln(0,05) = 2,99573 erwartete Nachweise. Durch 0,10 m² × 0,40 Wiederfindung geteilt entstehen 74,8934 Sporen/m². Bei 0,60 m² effektiv geprüfter Fläche, 3 m² homogener Grundgesamtheit unter sonst gleichen Annahmen ergibt die Obergrenze 14,9787 Sporen für diese Flächenklasse. Beobachtungen, unterschiedliche Flächenhistorien, verfügbare Probefläche und verdeckte Komponenten bekommen eigene Zeilen. Der Assay bestätigt einen Teil der dokumentierten Beweiskette. Für jede Übergabe werden Werkzeug-ID, Plombenstatus, Zonenkarte und Transportzustand erfasst. Eine Unterbrechung führt zu isoliertem Halten und neuer Qualifikation vor Öffnung.

## C Konstruktion und Massen

| Installierte Masse | Nominal | Entwurfshülle | Systemgrenze |
|---|---:|---:|---|
| Lokales Schüttgut | 1.500 t | 1.080–1.920 t | 1.440 t nominale Überdeckung bei 300 m² plus lokalem Fundamentgranulat. Keine Gutschrift lokal produzierter Druckhüllen. |
| Importiert | 90 t | 70–110 t | Stationäre Druckhüllen, Module und installierte Systeme. Treibstoff, Nachschub, mobile Flotte und Transporter separat. |
| Lokalanteil installiert | 94,34 % | 90,76–96,48 % | Gemeinsamer Nenner lokaler und importierter installierter Masse. |

Die Regolithabdeckung wird von einer eigenen Laststruktur getragen. Der Basisüberschlag verwendet 3,71 m/s². Der Prüfbereich der Auflast beträgt 14,02–22,04 kPa und muss um lokale Lastspitzen, Bauzustände und Alterung ergänzt werden. Massenquote, statische Last und Strahlung erhalten jeweils einen eigenen Nachweis.

## D Energie und Stoffströme

### Elektrische Solbilanz

Eine Zeile in [Lastkurve.csv](Lastkurve.csv) beschreibt eine Sollphase in Ortsstunden seit Solbeginn. Durchgehende Basislast ergibt 517,86 kWh/Sol. Die geplante Produktivarbeit addiert 96,00 kWh/Sol, gesamt 613,86 kWh/Sol. P0 allein benötigt nominell 443,88 kWh/Sol. Das Vollprofil braucht nominell maximal 29,0 kW und im Bemessungsband maximal 31,9 kW. Leistungsspitzen der einzelnen Maschinen werden vom Bus begrenzt oder mit einem eigenen Energiepuffer abgefangen. Ein nominaler Vergleich mit PV wird zusätzlich zum konservativen 0-kW-PV-Stresstest gefahren. PV-Wetter- und Leistungsabweichungen erhalten eine separate Sensitivität vom nominellen Leistungspunkt.

| Ereignis | Konservative Busleistung | Obergrenze Pflichtlast | Reaktion | Reserve bei dieser Pflichtlast |
|---|---:|---:|---|---:|
| Vier Stationärquellen | 34,20 kWe | 31,90 kW im Vollprofil | Produktionsfenster einzeln, mind. 1 kW zusätzliche Betriebsmarge für Start | 2,30 kW |
| Eine Stationärquelle verloren | 25,65 kWe | 23,10 kW P0/P1 | Innerhalb 1 s ab erkanntem Ausfall P2 abwerfen, Wasserextraktion stoppt zuerst mit der übrigen Produktion | 2,55 kW |
| Zwei Stationärquellen verloren | 17,10 kWe | 13,20 kW Schutzprofil | P2 und nichtessenzielle P1/P0-Anteile abwerfen, geschützte Minimalanlage und Vorräte | 3,90 kW |
| Drei Stationärquellen verloren | 8,55 kWe | 13,20 kW Schutzprofil | Umschaltung auf Puffer, gesicherte Diagnose und zeitgebundener Rückzug | −4,65 kW vor Speicher |
| Alle Quellen verloren | 0 kWe | 13,20 kW Schutzprofil | Puffer überbrückt, anschließend qualifizierte Rückzugskapazität | −13,20 kW vor Speicher |

Störfallreserve setzt Detektion, funktionierende Schutzschaltung, Brennstoff-/Quellenkapazität und getrennte Verteilung voraus. ≥72 h pro Rückzugsbereich sind ein eigener C21-Nachweis. Die zentrale Batterie liefert in der niedersten Auslegung mindestens 77,76 kWh am Bus. Jeder der beiden Schutzbereiche erhält separat 1,50 ±0,15 MWh brutto. Mit 80 % Entladetiefe und 90 % Lieferwirkungsgrad bleiben mindestens 972 kWh, gegenüber 950,4 kWh für 72 h bei 13,2 kW. Das obere Stoffbudget für 72 h beträgt 105,12 kg Wasser, 16,77 kg O₂ und 19,85 kg CO₂-Abscheidung. Die separat zu qualifizierenden Nutzmengen sind 110 kg, 18 kg und 22 kg. Für 30 Sol beträgt der obere zentrale CO₂-Abscheidebedarf 203,94 kg bei ≥210 kg unabhängiger qualifizierter Abscheidekapazität. E47 lässt eine Crew erst nach beiden Nachweisen zu.

Für die Kraftwerkskühlung ergeben εσ(T⁴Panel−T⁴Senke) × 0,60 mit 0,80, 340 K und 243 K etwa 268,82 W/m². 33 kW erfordern 122,8 m² freie wirksame Fläche. 140 m² entsprechen rund 37,63 kW unter denselben Annahmen. Aussetzende Pumpkreise, Wärmeabfuhr am Habitat und scharfe lokale Staubstreuung gehen separat in die Qualifikation. Die Temperatur ist eine effektive Strahlungssenke der Montagegeometrie.

### ISRU-Bilanz je kg Außen-CO₂

Elektrolyse: 2H₂O → 2H₂ + O₂. Sabatier: CO₂ + 4H₂ → CH₄ + 2H₂O. Der theoretisch benötigte H₂-Satz ist 0,183222 kg je kg umgesetztes CO₂. Bei der angenommenen Purge von 2 % des erzeugten H₂ liefert die Elektrolyse 0,186961 kg H₂. Bei unvollständiger Konversion wird der experimentell beobachtete CO₂-Purge separat gemessen. In diesem Modell definiert 1 kg den tatsächlich umgesetzten CO₂-Durchsatz.

| Grenze des gemeinsamen Prozesses | Nominalstrom in kg je kg CO₂ | Bedeutung |
|---|---:|---|
| Außen-CO₂ | 1,000000 | Zufuhr und alleinige C-Quelle |
| Frischwasser | 0,893051 | Zufuhr nach Rückführung |
| H₂ erzeugt | 0,186961 | Interner Strom, darin 0,003739 H₂ im erfassten Purge |
| Elektrolysewasser | 1,670816 | Interner Strom |
| Sabatier-Kondensat | 0,818700 | Interner Strom, davon 0,777765 wieder in die Elektrolyse |
| Wasser im Reject | 0,040935 | Prozessausgang |
| O₂ am Druckspeicher | 1,483854 | Prozessausgang |
| CH₄ am Druckspeicher | 0,360877 | Prozessausgang |
| CH₄ im erfassten Purge | 0,003645 | Prozessausgang |
| C im CH₄-Produkt | 0,270182 | Bereits im Produkt enthalten |
| C im CH₄-Purge | 0,002729 | Bereits im Verluststrom enthalten |

Der Massenausgang ist O₂ + CH₄ im Speicher und im Purge + H₂-Purge + Wasser-Reject. Die Summe entspricht 1 kg CO₂ plus Frischwasser. Das Rechenmodell schließt zusätzlich jedes Element H, O und C separat in allen Ecken des Annahmenraums. Habitat, Sauerstoffersatz und Außentreibstoff haben getrennte, instrumentierte Reservoirgrenzen. Bei messtechnischem Bilanzrest wird der Auftragsdurchsatz gestoppt. Berücksichtigt werden 0,5–4 % H₂-Purge, 2–10 % Kondensatverlust und 0,5–2 % CH₄-Purge. Aus Außen-CO₂ von 1 kg werden etwa 0,272911 kg C eingespeist. Für Atem-CO₂ mit 6,18 kg/Sol beträgt der Habitat-C-Strom nominal 1,6866 kg/Sol. Bei 3,84 kg Trockenration/Sol und angenommenem C-Anteil 0,50 ±0,05 beträgt die C-Zufuhr 1,92 kg/Sol nominal. Rund 0,2334 kg C/Sol verbleiben im modellierten nominalen Sammelterm aus festen Abgängen und Bestandsänderung. Dieser Bilanzrest ist eine Bilanzposition, kein gemessener Körper- oder Abfallfluss. Reale Ein- und Ausgänge werden über dieselbe Bilanz mit gemessenen Inventaren abgeglichen. Freigegebener C-Abzug aus dem Habitat für Treibstoff 0 kg/Sol.

| Arbeitsanteil | Nominal | Bereich der Annahme |
|---|---:|---:|
| Wasserausbeute nach Aufbereitung | 1,70 kWh/kg H₂O | 1,00–3,00 kWh/kg H₂O |
| Elektrolyse einschließlich eigener Hilfstechnik | 52 kWh/kg erzeugtem H₂ | 45–60 kWh/kg H₂ |
| CO₂-Aufnahme und Sabatier-Hilfslasten | 1,20 kWh/kg CO₂ | 0,80–2,00 kWh/kg CO₂ |
| O₂-Drucklagerung | 0,30 kWh/kg O₂ | 0,15–0,55 kWh/kg O₂ |
| CH₄-Drucklagerung | 1,50 kWh/kg CH₄ | 1,00–2,50 kWh/kg CH₄ |
| Zusätzlicher Flüssigpfad O₂, Sensitivität | 0,60 kWh/kg O₂ | 0,35–1,30 kWh/kg O₂ |
| Zusätzlicher Flüssigpfad CH₄, Sensitivität | 1,40 kWh/kg CH₄ | 0,80–3,00 kWh/kg CH₄ |

Gemeinsamer Energiebedarf für eine Charge = (Frischwasser × kWh/kg H₂O) + (H₂ erzeugt × kWh/kg H₂) + CO₂-Hilfslast + beide Druck-Lagerungsaufwände. Bei anderem Rohmaterial oder tiefer MFF-Erschließung ist eine neue Standortbilanz erforderlich. Die optionalen Flüssigwerte umfassen den modellierten Transfer und die Umwandlung. Missionslange Boil-off- bzw. Null-Boil-off-Last folgt aus eigener Taktrate und Tankauslegung. Wasser- und Sauerstoffauslegung für die Crew enthält keinen Bedarf für Industriebetrieb. [U.S. DOE PEM Electrolysis Targets](https://www.energy.gov/cmei/fuels/technical-targets-proton-exchange-membrane-electrolysis), [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/), [NASA BVAD](https://ntrs.nasa.gov/citations/20210024855).


## E Autonomie

### Befugnisse und Laufzeit

Alle Zeit-, Mengen- und Schwellenwerte in den folgenden Tabellen sind Entwurfsgrenzen. Der Rollenvertrag speichert die technischen Aktionstypen, das berechtigte Antragspaar, die notwendige Zustimmung und die aktionsspezifischen Prüfergebnisse. Schutzentscheidungen werden am unabhängigen lokalen Controller verankert. Sobald eine Schutzlage eintritt, sperrt dieser Controller betroffene Missionsaktionen.

| Funktion | Aktionstyp | Antrag | Zustimmung | Zusätzliche Bedingung |
|---|---|---|---|---|
| Vermessen | survey | Deimos | Deimos | Freigegebener kontaktfreier Korridor |
| Bewohnerauftrag anlegen | create_task | Deimos | Deimos | Valider fachlicher Bedarf, aktive Aufgabe eindeutig |
| Routinefracht | routine_freight | Deimos | Deimos | Freigegebene Route, Fracht, Empfänger und Depot |
| Begrenzte Diagnose | diagnose | Deimos | Deimos | Lokaler Diagnoseraum, keine Änderung von Schutzparametern |
| Bau im Mandat | routine_build | Deimos | Deimos und Phobos | Vorgeprüftes Design, Zonen- und Kapazitätsbudget |
| Bau nach Störung fortsetzen | resume_build | Deimos | Deimos und Phobos | Frische Revision, zuständige Prüfung und geordnete Wiederaufnahme |
| P2 einschalten | restart_p2 | Deimos | Deimos und Phobos | Bus 10 min qualifiziert stabil, Pflichtlast plus Reserve gedeckt |
| Druckzone wieder öffnen | reopen_zone | Deimos | Deimos und Phobos | Unabhängiger Struktur-, Druck- und Freigabenachweis |
| Qualifizierter Kontaktauftrag | qualified_contact | Deimos | Deimos und Phobos | Freigegebener Fall, gültige Bioburden-Akte, geräte- und kontaktgenaue Zuteilung. IVc-Einsatz vorab von Erde autorisiert. |
| IVc-Einsatz aktivieren | ivc_entry | Phobos | Deimos, Phobos und Erd-Missionsautorität | Positive Planetenschutzakte für benannten Fall und identisches Missionsmandat |
| Neue Zonen-/Aufstellgeometrie | new_zone_geometry | Deimos | Deimos, Phobos und Erd-Missionsautorität | Aktualisierte Karten, vollständig neu bewertete Grenzfälle |
| Sicherheitsgrenzen versionieren | change_safety_limits | Phobos | Deimos, Phobos und Erd-Missionsautorität | Separat qualifizierter Controller-Build, signierter Rückfall |
| Kandidatengewichte aktivieren | activate_weights | Phobos | Deimos, Phobos und Erd-Missionsautorität | E38/E45, Ergebnis gegen getrennte Evidenzkette geprüft |
| PV-Budget erhöhen | expand_pv | Deimos | Deimos, Phobos und Erd-Missionsautorität | Belegtes strukturelles Defizit und gültiges Erweiterungsmandat |
| Flotte erweitern | expand_fleet | Deimos | Deimos, Phobos und Erd-Missionsautorität | Nachweis von Arbeitsbedarf, Energie, Ersatzteilen und Zonenfreigabe |
| Notfracht manifestieren | manifest_emergency | Deimos | Deimos, Phobos und Erd-Missionsautorität | Projizierte reale Versorgungslücke und erreichbarer Ankunftstermin gegen unabhängige Rückzugsoption |
| Forschungsmodul manifestieren | manifest_research | Deimos | Deimos, Phobos und Erd-Missionsautorität | Konfigurations-ID, qualifiziertes Forschungsergebnis und Schnittstellenabnahme |
| Last abwerfen | shed_load | Schutzcontroller | Lokaler qualifizierter Trigger | Priorisierte Lastliste, Erhalt sicherer Versorgung |
| Evakuierung auslösen | evacuate | Schutzcontroller | Lokaler qualifizierter Trigger | Vorgeprüfter Zufluchtspfad, lokale Crew-Meldung |
| Zone sichern | isolate_zone | Schutzcontroller | Lokaler qualifizierter Trigger | Geprüfte Sequenz für die betroffene Druckzone |

Für Duo-Aktionen binden Zustimmungen genau dieselben Parameter, Revisionen, Karte, Policy und Frist. Die gültige Freigabe und der aktuelle Messwert lösen die erneute Prüfung unter einer einzigen Aktorvergabe aus. Das Wirkfenster beträgt höchstens 5.400 s ab lokaler Ticketerstellung. Bei einer qualifizierten Uhrabweichung bis 1 s öffnet das Fenster konservativ um 1 s später und schließt 1 s früher. Größere oder unbekannte Uhrabweichung sperrt diesen Pfad. Ein Zustands- oder Kartenwechsel, ein Veto, fehlende oder überalterte Messungen, eine verbrauchte Nonce und ein ungültiger Fence verweigern den Commit. Ein Commit protokolliert die einmalige Aktorvergabe. Folgt auf die Vergabe ein Stromverlust vor der dokumentierten Rückmeldung, wird der Istzustand am Gerät ermittelt. Ein zweifelhafter Zustand hält den Aktor bis zum Abgleich. Bei wiederholten Schutzmeldungen gilt der sichere Zielzustand fort. Eine Schutzmeldung wartet auf keine Zustimmung der Missionskerne.

| Zeitpunkt seit qualifiziertem Rissalarm | Marsbasis | Erde bei 24 min je Richtung |
|---|---|---|
| t0 bis t+1 s | Bewegung gehemmt, Bereich gegen neue Arbeit gesperrt, Meldung in sicherer Prioritätsqueue | Signal läuft |
| t+30 s | Plausibilitätsprüfung mit unabhängigen Druck-/Strukturquellen | Signal läuft |
| Bis 60 s ab qualifiziertem Druck-Trigger | Isolationssequenz lokal, Zustand bestätigt, abweichender Zustand eskaliert sofort | Signal läuft |
| Bis t+5 min | Schutzraumwechsel im repräsentativen Crew-Test, Versorgung bestätigt und Status erzeugt | Signal läuft |
| t+15 und t+30 min | Isolierung halten, Messung und sichere Reserven erneut melden | Erste Meldung frühestens t+24 min verfügbar |
| Frühestens t+48 min | Sofort nach Eintreffen Signatur, Frist, Revision, Sensoralter, Mandat und Interlocks prüfen | Hypothetische unverzügliche Antwort ab t+24 min |
| Ausfallversuch ≥21 Sol | Lokale Schutz- und Vorratspfade laufen. Freigabepflichtige Änderung aussetzen. | Meldungen kommen im späteren Kontaktfenster aus Store-and-Forward. |

Die Zeitangaben beginnen mit lokal erkannten Alarmen und geben Abnahmegrenzen für die Reaktion an. Detektorlatenz vor t0, Zeit bis zur tatsächlichen Druckänderung, Erdreaktion und Netzwerkqueue haben separate Messpunkte.

| Übergang | Zulässige Auslöser | Ausgeschlossener Effekt |
|---|---|---|
| Beobachten → Vorgeschlagen | Neue normierte Aufgabe mit Evidenz und definiertem Wirkungsraum | Aktorwirkung |
| Vorgeschlagen → Geprüft | Die aktuelle Planung referenziert einen vollständigen Nachweis | Aktorwirkung |
| Geprüft → FreigabeAusstehend | Aktion erfordert noch Zustimmungen | Früher Aktorstart |
| Geprüft/FreigabeAusstehend → Ausgeführt | Lokaler Commit akzeptiert Befugnis und alle aktuellen Guards | Ausführung alter Version oder Wiederholung |
| Beliebiger Zustand → Halten/Notbetrieb | Schutzalarm, Verbindungs-/Zustandsproblem, Veto oder ungültiger Nachweis | Weitere betroffene Missionsarbeit |
| Halten → Wiederanlauf → Beobachten | Definierte Freigaben und Wiederanlaufprüfung H64 | Fortsetzen eines alten, abgelaufenen Tickets |

Zeitinvariante E35 ist Halten binnen 1 s ab erkanntem hartem Alarm. Weitere Invarianten gelten für Einzelwirkung, Zonen-/Budgetgrenzen, Abwesenheit ungeprüfter Öffnung und den autoritätsfreien lokalen Schutzpfad. Unter gesunden Verbindungen und unabhängig bestätigter Messlage kann ein neues Ticket freigabefähig werden. Bei fehlender Verbindung hat Halten Vorrang. Prototypische Vorgängernachweise sind im [HY9-Abnahmebericht](../HY9/HY9-Abnahme.md) und in der [HY9-Transportqualifikation](../HY9/transport-qualification.json) dokumentiert. Die HY10-Referenz bildet Proof Obligations und Tests ab. Die Prüfung am Aktor bildet mechanische Zeit, elektrische Isolierung und Controller-WCET ab.

## F Betrieb und Logistik

Die Nutzung ist an aufeinander folgende, überprüfbare Betriebszustände gebunden. Landung erfordert EDL-Streckenfreigabe und eine gegen Höhenprofil und Radar geprüfte Zone. Site-Betrieb benötigt lokale Energie, Lagebild, Planetenschutz, Frachtentnahme und unabhängige Kommunikationspfade. Druckbetrieb benötigt eine strukturelle Prüfung, sichere Dosisparameter und C21. Erster Pflanzenversuch benötigt qualifizierten separaten Pilot, stabile Basis und Entsorgungsweg. Die Crew-Freigabe erfordert alle E47-Bedingungen, einen unabhängigen Rückkehr- und Reservepfad sowie ein erreichbares Transferfenster. Kontinuierliche lokale Arbeit hält sich an den erprobten Betriebsbereich.

Die Baseline enthält keine turnusmäßige Shuttle-Ankunft im Habitat-Loop. Auftragsprüfung für Notfracht vergleicht Zeit zur belegten Reserveunterschreitung, verbleibende Reichweite lokaler Reparatur/Rückzug, Transitzeit und nächste sichere Ankunft. Ein ungünstiger Transit führt zu Schutz- und Abbruchentscheidungen vor Ort. Ein Forschungsmanifest bindet das veröffentlichte Ergebnis, die qualifizierte Modulrevision, Masse, benötigte Ressourcen, Empfänger und Anschlussversuch. Beide Fälle werden von der Erde freigegeben und vollständig verfolgt. Mars-Erd-Lichtlaufzeit wird separat vom physischen Transport gerechnet.

Der Kostenindikator in F52 nutzt tatsächlich eingeplante Kosten im dokumentierten Lieferzeitraum und wiegt am qualifizierten Mars-Übergabepunkt. Die Kosten einer nicht zugestellten Nutzlast werden innerhalb desselben Zeitraums in den Zähler aufgenommen. Der Vergleich zwischen Missionsphasen verwendet identische Abgrenzung. Crewstunden zählen nicht als automatische Betriebsstunden. Erwartete Mindestumschaltung und gesehene Schutzfälle werden getrennt berichtet.

## G FMEA und Annahmen

### Zwanzig Fehlermöglichkeiten

S (Schwere) 1 geringe Betriebsabweichung, 2 Einzelauftrag, 3 Kapazitäts- oder Missionsverlust, 4 schwere Schädigung bzw. Schutzbereichsverlust, 5 potenzieller Verlust von Crew, irreversibler Umweltschaden oder Totalverlust. O (relatives Auftreten) und D (Erschwernis der Entdeckung) sind ordinale Annahmen 1 günstig bis 5 ungünstig. Die Werte sind dimensionslose Workshop-Scores, keine gemessenen Wahrscheinlichkeiten. S≥4 bekommt ein eigenes Sperrgate, unabhängig vom Produkt S×O×D. S/O/D bezeichnen den Zustand vor den in der Tabelle zu qualifizierenden Maßnahmen.

| ID | Fehlermodus | S/O/D | Verantwortlich | Nachweis und Rückfall | Restrisiko |
|---|---|---|---|---|---|
| R01 | Unmodellierter Strahlungspfad durch Tür, Schacht oder Deckenspalt | 5/3/4 | Phobos + Dosimetrie | A9, volle Geometrie, Dosimetervergleich, Zugang schließen | Systematische Material-/Winkelabweichung |
| R02 | Extremer SEP während EVA | 5/2/4 | Crew + Phobos | Warnzeit- und Rückkehrprobe, Schutzraumdosis, EVA sperren | Ereignis mit kurzer Vorwarnung |
| R03 | Lokales Gefälle oder geringe Tragfähigkeit in EDL-Zone | 5/2/3 | EDL + Deimos | Höhenkarte, Gefälle und Belastung am vollständigen Zielkorridor qualifizieren | Mikrotopografie und jahreszeitliche Änderung |
| R04 | Strukturriss und schneller Druckverlust | 5/2/3 | Struktur + Schutzcontroller | Doppelte Messung, C21/E35, Leck- und Transferprobe, Zone halten | Kaskadierender lokaler Bruch |
| R05 | Gemeinsamer Ausfall des primären ECLSS und O₂-Nachschubs | 5/2/4 | ECLSS + Crew | Unabhängige O₂-/CO₂-Reserve auf 30 Sol, Dual-Ausfallprobe | Gleichzeitiger Druck- oder Gebindeverlust |
| R06 | Kreuzkontamination beim Werkzeugtransfer | 5/2/4 | Planetenschutz + Phobos | Identitäts- und Übergabeprobe, getrennte Depots, kontaminierte Kette isolieren | Undokumentierte Staubübertragung |
| R07 | Staubsturm und Ausfall einer Stationärquelle | 4/3/2 | Energie + Schutzcontroller | N−1 mit PV=0 unter Maximallast und Policy-Trace, P2 aus | Gemeinsame Störung am Bus |
| R08 | Kühlschleife oder radiative Senke unter Last unzureichend | 5/2/3 | Energie + Thermik | Thermische Hülle und Ausfall einer Schleife vermessen, abregeln | Belags-/Schattenänderung |
| R09 | Interner Batteriefühler oder Reserven-BMS defekt | 5/2/3 | Energie + Crew | Unter Last validierte Kapazität, getrennte Rückzugsspeicher, betroffenen Strang trennen | Alterung mit lokalem Hotspot |
| R10 | Wasserquelle liefert zu wenig oder störende Beimengungen | 4/3/4 | ISRU + Phobos | Passende Kartierung und Probenfreigabe, Stresstest, H₂O-Reserve schützen | Räumliche Heterogenität |
| R11 | Wasserstoff-/Methan- oder Sauerstoffleck | 5/2/3 | ISRU + Schutzcontroller | Getrennte Drucklager, geprüfte Gasdetektion, Absperrprobe, Produktion trennen | Unbeobachteter Leckpfad |
| R12 | PBR-Produktivitätsabfall oder gemeinsamer Messdrift | 3/3/4 | Bio-Controller + Phobos | Unabhängige Referenz, langfristige Trends, Pilot isolieren, Crew-ECLSS separat | Ursache des Phänotyps bleibt mehrdeutig |
| R13 | Beide Kerne teilen fehlerhaft kalibriertes Signal | 5/2/4 | Verifikation + Phobos | Diverser Referenzpfad und Test mit gemeinsamer falscher Datenquelle | Gemeinsames physisches Umfeld |
| R14 | Alte Erd-Freigabe oder Doppelbuchung einer Wirkung | 5/2/3 | Aktorcontroller + Verifikation | Revisions-Fencing, Replay-Tests, HIL mit unterbrochener Bestätigung | Unerfasste Lagevariable |
| R15 | Partition verhindert gemeinsame Zustimmung oder aktualisiert Karten ungleich | 4/3/2 | Kommunikation + Betrieb | Split-Brain-/Recovery-Probe, keine neue gemeinsame Wirkung, Hold | Kapazitätsverlust während Partition |
| R16 | Endlose PV-/Planungsanforderung verbraucht Zeit oder Material | 3/3/2 | Deimos + Phobos | Aufgaben-ID, Bedarfs- und Anlagenlimit, Wiederholungstest, Quarantäne des Auftrags | Langsam variierende Varianten |
| R17 | Im Einsatz verlorener oder bewegungsunfähiger Rover | 4/3/2 | Robotik + Planetenschutz | Sichere Stopplage, räumliches Tracking, Gerät isolieren und Recovery freigeben | Verlust in unzugänglichem Gelände |
| R18 | Falsche Einheiten oder unerlaubter Datenpfad | 4/2/3 | Datenaufsicht + Verifikation | Typ-/Einheitenprüfung, zulässige Rollen, korrupte Quelle sperren | Fachlich plausibler Falschwert |
| R19 | Ersatzteile oder Druckgas erreichen Reservezeitpunkt nicht | 5/2/3 | Logistik + Crew | Lieferzeit- und Doppelbedarf-Test, lokale Reserve, rechtzeitige Abbruchentscheidung | Mehrere lange Reparaturen |
| R20 | Rückkehrfahrzeug, Transferfenster oder Rückkehrkette fällt aus | 5/2/4 | Missionsleitung + Crew | G56 vor Transit und vor Belegung, Rückkehr-/Shelter-Probe, Transit sperren | Nicht wiederholbarer realer Flugzustand |

### Annahmenregister

Jede Freigabe bindet die hierzu benutzte Annahmenversion. Ein Beobachtungswert außerhalb der Hülle löst den zugehörigen Wechsel aus. Unbekannte oder nicht geprüfte Werte haben für den physischen Einsatz den Status gesperrt.

| Priorität | Annahme mit Hülle | Entscheidungswechsel | Kleinste unabhängige Prüfung und Verantwortliche |
|---|---|---|---|
| Kritisch | Abschirmungsgeometrie verhält sich wenigstens im durch A9 vollständig zu modellierenden Material- und Zugangsraum | U95 überschreitet Habitat-, EVA- oder SEP-Budget, Zugang sperren und Geometrie nacharbeiten | Direkter Vergleich der kritischen beiden Öffnungen in zwei Transportketten vor Modellierung der übrigen Betriebspfade. A9, Dosimetrie. |
| Kritisch | AP-1/AP-8 erfüllen lokale EDL-/Tragfähigkeit im hochauflösenden Prüfbereich | Unverträgliches Gefälle, Stein-/Tragprofil oder nicht klassifizierte Zonen, umplanen oder wechseln | HiRISE-Stereodaten und davon unabhängige radar-/in-situ-Belege am Polygon. A1–A3, EDL. |
| Kritisch | Drei Quellen liefern ≥25,65 kWe konservativ, während P0/P1 ≤23,10 kW brauchen | Margin <2,55 kW im N−1-Abnahmepunkt, Pflichtbetrieb neu bemessen und kein Crew-Go | Unabhängige Leistungsmessung bei Quellenabwurf und sonnenloser Testlast. D22–D25, Energie. |
| Kritisch | Geschützte Vorräte erhalten 30 Sol und beide Rückzugsräume ≥72 h innerhalb qualifizierter Lasten | Energie, CO₂-Aufnahme oder O₂ unterschreitet Belegungsgrenze, Crew-Gate fällt | Bezogene Inventurmessung und kumulative Kapazitätsprüfung jedes getrennten Reservepfads. C21/D26, ECLSS. |
| Kritisch | Zonen und Rein-Kette sind über den Betrieb unverändert bzw. unabhängig überprüft | Eintritt in neue/überwärmte Zone oder Kettenbruch, Kontakt und Rückführung sperren | Querkontakt- und unplausible Zonenrevision im Instrumenten-/Dokumententest. B16/G60, Planetenschutz. |
| Mittel | Wasseraufbereitung für flache, qualifizierte Quelle liegt im Modellband 1–3 kWh/kg | Wirtschaftlichkeits- und Lastziel verfehlt, Durchsatz reduzieren, Produktionsquelle wechseln | Gemessene Masse und Gesamtaufnahme an einer repräsentativen Charge. D28, ISRU. |
| Mittel | Lokale Verriegelung reagiert in ≤1 s ab erkanntem Alarm | Produktions-/Belegungsfreigabe für Gefahrzustand sperren | Unabhängige Zeitstempel an Signaleingang und physischem Aktor. E35, Verifikation. |
| Mittel | Routine-Verbindungsfenster sind ≥2 h/Sol bei ≥64 kbit/s Nutzrate | Synchronisationsumfang reduzieren oder verschieben. Schutzpfade lokal. | Beginn/Ende und tatsächlich empfangene Nutzdaten einer Relay-Probe messen. L76, Kommunikation. |
| Niedrig | PBR-Produktivität kann über konservative Trendhüllen bewertet werden, Crew-Kredit 0 kg O₂/Sol | Pilot pausiert, Abnahme des Basis-ECLSS bleibt an seinen eigenen Nachweisen gebunden | Unabhängige Gasreferenz mit dokumentiertem Bias und falschem Trend. G57, Forschung. |
| Niedrig | Verschiedene Planungsrollen und Ersatzteilverfügbarkeit reduzieren Wartezeit | Planungsführung neu zuteilen, keine zusätzlichen Rechte vergeben | Replay mit echten Journalen und Inventurdifferenzen. H63/F50, Betrieb. |

Die empfindlichste frühe Annahme für die Crew-Geometrie ist die geringe Durchlässigkeit der Öffnungen. Schon das 2-%-Mischszenario in A hebt die Röhrenanalogie bei Solarminimum von rund 0,00019 auf 0,01398 mSv/Archiv-Sol. Die georeferenzierte Abdeckung der Schacht- und Türgeometrie sollte deshalb vor Festlegung der Röhrenvariante geprüft werden. Der Habitatpfad mit Regolith bleibt die erste Planungsvariante.

### Mehrjähriger geschlossener PBR-Pilot

q ist ein ausschließlich beobachteter, dimensionsloser Produktivitätsfaktor nach Normierung auf die qualifizierte Pilot-Baseline. Eine Driftkurve q(t) = (1−r)^t mit t in Erdjahren modelliert Betriebsleistung statt der Ursache. Dies deckt energetischen Alterungseffekt, veränderte Kultur und kalibrierungsbedingte Abnahme als getrennt untersuchbare Hypothesen ab. Für G57 wird q pro Sol aus zwei physikalisch getrennten Messwegen bilanziert, in nicht überlappenden 14-Sol-Blöcken gegen eine 60-Sol-Baseline geprüft und mit einer unabhängigen Messreferenz abgeglichen. Ein negativer Trend ist zunächst ein Anlagenbefund. Eine genetische Ursache erfordert einen getrennten Befund. Erfolgreicher Betrieb braucht keine genetische Veränderung.

| Szenario | Annahme | q nach 5 Erdjahren | Operative Folge |
|---|---|---:|---|
| Stabil | r=0 pro Erdjahr | 1,00000 | Normale Beobachtung |
| Langsam | r=0,01 pro Erdjahr | 0,95099 | Konservatives Trend- und Restleistungsbudget |
| Deutlich | r=0,05 pro Erdjahr | 0,77378 | Die obere 95-%-Grenze unterschreitet 0,90 bei einer angenommenen Standardunsicherheit von 0,02 nach rund 2,78 Erdjahren. Die Bestätigung braucht zwei ausgerichtete 14-Sol-Blöcke |
| Stark | r=0,10 pro Erdjahr | 0,59049 | Qualifizierte Leistungsgrenze früh überschritten, Pilot pausiert |
| Sprung | Gemeldeter q-Sprung um −0,20 dimensionslos, mit/ohne korrespondierende unabhängige Messung | Hängt vom Zeitpunkt ab | Anlagenstörung und Sensorfehler trennen, lokaler Pilot in Halten |

Für die einseitige 95-%-Grenze der unterstellten Normalverteilung gilt q + 1,64485 × 0,02 < 0,90. Die Punktwertgrenze liegt bei q < 0,8671. G57 verlangt zwei aufeinanderfolgende, nicht überlappende Zeitblöcke unter diesem Grenzwert. Blockmittelwerte unter 0,95 erzeugen vorab eine Trendwarnung. Crew-Kredit bleibt in allen Fällen 0 kg O₂/Sol. Wird die PBR-Kapsel getrennt, bleiben die stofflichen und elektrischen Grenzen des Lebenspfads gleich. Die Tabelle enthält modellierte Szenarien mit angenommenen Raten.

## H Kopplungsmetriken

Ein Turn gehört mit Aktion-ID, Zustand, Evidenzstand sowie zuvor ausgehandelten Rollen zur Kausalkette. Für H61 werden Kategoriehäufigkeiten pᵢ aus derselben Turn-Taxonomie je Kern bestimmt. Informationsgehalt eines beobachteten Symbols ist −log₂(pᵢ) bit und dessen empirischer Erwartungswert die Entropie. Der Entropiegewinn gegenüber dem vorhergehenden Fenster ersetzt keinen Fortschrittsnachweis. Ein freigaberelevanter Widerspruch zählt je Paar widersprechender normierter Claims einmal. Abfragefenster, fehlende Nachricht und qualifizierter externer Wechsel werden separat gespeichert. Ein Qualifikationsbeispiel mit zehn Planungsereignissen je Kategorie bei zwei gleich häufigen Kategorien ergibt 1 bit/Turn. 2 widersprüchliche unter 20 Vergleichsturns ergeben 10 % im beobachteten Fenster. Jenseits der Interventionsschwelle wird H64 angewendet. Seltene Kategorien können die beobachtete Entropie bei kleinen Fenstern unterschätzen. Der Referenzpfad zeigt Rohzahlen und korrigiert keine kleine Stichprobe verdeckt.

## I Beobachtungsnotation

Jedes Signal trägt Messgröße, Einheit, Person-/Tier-/Pflanzentyp, Untergrenze, Obergrenze, Unsicherheitskonvention, Georeferenz soweit berechtigt, fehlende Daten, Kalibrierung, Provenienz und Zeitbezug. Nominale Konventionen aus I66 werden im Abnahmeversuch auf einen unabhängig gemessenen Referenzstandard abgebildet. Der Vergleich prüft fehlende Beobachtung bei Störfall, Übertragungsgrenze und das vollständige Entfernen unzulässiger Rohfelder am Domänenübergang. Tier-Sensorik ist ausschließlich eine definierte Referenzsituation im genehmigten Versuch. Menschliche Übersetzung und Betriebsentscheidungen behalten den jeweils autorisierten Interpretationseigner.

## J Rueckkopplung

Die Tabelle bildet die freigegebenen Pfade im lokalen Referenzmodell ab. Die dimensionslosen Intervalle sind Entwurfsannahmen am Arbeitsbereich, kein Regler-Tuning an physischer Hardware. d ist ganzzahlig, die Verzögerung ist d·T. Der Endpunkt der normierten Fehlerrückführung ist der jeweilige lokale, qualifizierte Controller.

| Lokaler Pfad | T | d | a | b | 1−a | Max. Betragssumme |
|---|---:|---:|---:|---:|---:|---:|
| Elektrisch, Busabweichung → zulässige Lastregelung | 1 s | 0–1 | 0,45–0,60 | −0,25…−0,10 | 0,40–0,55 | 0,85 |
| Druck/ECLSS, lokale Messabweichung → kontrollierte Last | 5 s | 0–2 | 0,50–0,70 | −0,15…−0,05 | 0,30–0,50 | 0,85 |
| Lager, Bestandsabweichung → Pumpen-/Lagerdisposition | 60 s | 0–2 | 0,60–0,75 | −0,20…−0,05 | 0,25–0,40 | 0,95 |
| Robotik, Routenabweichung → zulässige Bewegung | 5 s | 0–1 | 0,40–0,60 | −0,25…−0,10 | 0,40–0,60 | 0,85 |
| PBR-Pilot, gekapselte Betriebsabweichung → Bio-Controller | 60 s | 0–2 | 0,45–0,65 | −0,20…−0,05 | 0,35–0,55 | 0,85 |
| Auftragsplanung, Arbeitsrückstand → lokal zulässige Disposition | 60 s | 0–4 | 0,40–0,65 | −0,20…−0,05 | 0,35–0,60 | 0,85 |
| Ressourcenplanung, Inventarabweichung → nächste Sol-Disposition | 1 Sol | 0–2 | 0,60–0,75 | −0,15…−0,05 | 0,25–0,40 | 0,90 |
| Bericht, Erde, Gewichtskandidaten, Umwelt-/Personenbeobachtung | Je Kanal | Ohne Rückwirkungsfrist | Entfällt | 0 | Entfällt | Keine automatische Stellwirkung |

Für M[k]=max(|x[k]|,…,|x[k−d]|) gilt im homogenen Fall |x[k+1]|≤c·M[k] mit c=|a|+|b|. Innerhalb d+1 Schritten wird das Fenster vollständig durch neue, beschränkte Werte ersetzt. Bei unbekannter Zeit oder Messquelle hat die Produktion einen lokalen Haltezustand. Für ein gekoppeltes Modell in einem gemeinsamen Zeitraster liefert die komponentenweise maximale Summe aller absoluten Koeffizienten über Sensor- und Zeitkanten eine hinreichende Schranke. Widerspruch von Sensoren und saturierte Aktoren sind separate nichtlineare Testfälle. Jede Domänenübersetzung prüft J68. Erd-Freigabe und Gewichtsänderung sind asynchrone Eingaben zu einer neuen Version und gehen erneut durch E42.

## K Graph und Prüfketten

| Kanten | Kardinalität / Invariante | Übersetzung |
|---|---|---|
| Mission → Phase → Zone | Eine operative Missionsphase pro Policy-Namespace, eindeutige Version der Karte | Nur fachlich freigegebene Version |
| Asset → Sensor, Observation → Asset/Subject und Sensor | Genau ein Beobachtungszeitraum, ein berechtigter Ursprung und eine Einheit | Bei Konvertierung Fassung und Quantisierung mitgeben |
| Evidence → Observation oder Annahme | Mindestens ein nachvollziehbarer Bezug und Mess-/Annahmeklasse | Aggregat bleibt mit Quellen verknüpft |
| DecisionTicket → Action → Zone | Genau eine normierte Aktion pro Ticket und wirksamer Zielraum | Hash bindet Parameter, Kartenrevision und Ziel |
| Authorization → DecisionTicket und Actor | Höchstens eine gültige Zustimmung je erforderlicher Rolle und Revision | Identität und signierter Ursprung, keine Umdeutung von Scope |
| Actuation → DecisionTicket, Asset und Controller | Genau eine akzeptierte Nonce und dokumentierter Aktorzustand | Ergebnis nach Stellwirkung erfasst |
| Transfer → Reservoir/Interface | Dimensionsgleiche Zu-/Abgänge, Zeitfenster und Hülle je Kante | Konvertierung mit dokumentierter Standardisierung |

K73 trennt Vertreterrollen und Testevidenz. Beim Replay werden gefrorene Rollen-Builds, Testgenerator, zugrunde liegende Quellen, Szenariogruppen und Konfigurationsdigest erfasst. Evidenz, die denselben Sensor, dieselbe physische Probe oder denselben Modellursprung teilt, bleibt als gemeinsame Ursache gekennzeichnet. Bei Pflanzen, Menschen und Planetenschutz endet Rohzugriff an der eigenen Domänengrenze. Große Freiheitsgrade des Missionsmodells ändern den schmalen Commit-Pfad nicht.

Für feste Bins und bereits normierte Häufigkeiten p=(0,50; 0,50) und q=(0,75; 0,25) ergeben sich PSI = 0,27465 nat und KL(q∥p) = 0,13081 nat. Die Punktwerte liegen über beiden Alarmgrenzen aus K74. Der Alarm setzt zusätzlich gültige Stichproben, Konfidenzgrenze und zwei Fenster voraus. In J69 erreichen fünf Sol-Residuen von jeweils +1,5 das positive CUSUM-Limit h=5. Ein einzelner Domänenbefund liefert zunächst einen Driftalarm.

Der synthetische K75-Prüffall verwendet zwei wiederkehrende Statusklassen mit festem Aufgaben-, Evidenz- und Budgetstand. Beim dritten Anlauf im Zyklus folgt Halten. Ein qualifizierter Fortschrittsübergang eröffnet einen neuen Bezugszustand. Die Prüfung deckt diesen elementaren Zyklus ab. Der Feldtest ergänzt verzweigte Dialoggraphen, mehrere konkurrierende Aufgaben und absichtliche Statusumbenennung.

## L Kanal-Qualifikation

Kabel führt Controller-Telemetrie und rechtzeitige Schutzkommandos zwischen zulässigen Endpunkten. Mesh führt Routinekoordination und Zustandskopien. Erde führt DTN-Bundles und Freigabe. Wissenschaft, Wartung und personenbezogene Signale haben getrennte Herkunft und Zielberechtigung. Prioritäten für Bundles sind Schutzlage, Betriebsstatus, Wissenschaft und Kandidatengewichte in absteigender Reihenfolge. Speicherbegrenzung und Einhaltung der Frist werden am Empfänger überprüft. Erde-Laufzeiten in E34 beschreiben geometrische Propagation. Meteorologie, Solarereignis, unterbrochene Slots und Standzeit im Store ergänzen die Verteilung.

| Kanal | Referenz für die Qualifikation | Ausfallbehandlung |
|---|---|---|
| Kabel | L76/L77 bei qualifizierter Last, Redundanz bei getrennten physischen Routen, BER und Framezustellung separat, synchronisierte Endpunkte für Latenz | Schutzcontroller lokal, Neu-Commit nur in gültiger Topologie |
| Mesh | Nutzdatenrate und Quantile für jeden von 1–4 Hops, Last- und Funkstörfälle, Abbruch einzelner Pfade und wechselnde Konnektivität | Eingeschränkte Routine, kritische Aktorarbeit in Halten |
| Erde | Orts-/zeitgebundenes Kontaktfenster, 4–24 min Propagation je Weg, Paketverlust je gebuchtem Versuch, plus Slot-Wartezeit bis zum nächsten verfügbaren Kontakt | Aufgabe läuft lokal sicher weiter, kein Produktiv-Commit auf überaltertes Bundle |
| Kandidatengewichte | Cap von 32 MiB, bei 64 kbit/s 4.194,304 s bzw. 69,905 min kontinuierliche Nutzrate vor Unterbrechungen | Fragmentierungs-/Wiederaufnahmeprüfung, niedrige Priorität und keine Abhängigkeit des Schutzpfades |

Ein Bitfehlerlimit von 10⁻¹⁰ hat bei null Fehlern ein unabhängiges 95-%-Minimum von rund 3,0×10¹⁰ beobachteten Bits für eine obere Grenze auf diesem Niveau. Bei 10 Mbit/s dauert das rund 50 min mit voller Nutzrate. Bursttests, Replays gefälschter oder verspäteter Zustände und Einzel-/Mehrfach-Pfadausfälle prüfen eigenständig. Analog zum E46-Verfahren braucht ein Fehlende-Frame-Limit von 10⁻⁶ bei null Fehlern etwa 3,0×10⁶ unabhängig gezogene Frames oder einen äquivalent begründeten Versuchsaufbau. Numerische Vorgaben aus L77 besitzen kein Feldintervall, bevor das Linkbudget und repräsentative Stichproben vorliegen. Berechtigung und Missbrauchserkennung erfolgen an den vorgesehenen lokalen Grenzstellen, der in L78 definierte Schutzbetrieb bleibt isoliert.


