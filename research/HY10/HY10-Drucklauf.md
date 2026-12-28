# ARES‑1 · HY10-Drucklauf

**Auswertung vom 3. Dezember 2026**

## Drucklaufprüfung der Sandbox

Der geprüfte HY10-Release lief mit Node v26.13.1 über seine normalen Simulationsfunktionen und UI-Handler im vorhandenen Offline-Testfixture. Zusätzlich zum bestandenen Bestandstest mit **4 Prüfabschnitten** wurden **3 Langläufe** und **7 gezielte Szenarien** gerechnet. Die folgenden Werte sind Ergebnisse der Sandbox. Sie beziehen sich auf die übergebenen Konfigurationen, ohne abgeschätzte Unsicherheit des jeweiligen physikalischen Modells. Die Anzeige des Sols ist die Zeitbasis der Vergleiche. [Bestandstests](Drucklauf/Bestandstests) · [Prüfharness](Drucklauf/hy10-drucklauf.cjs)

### Langläufe

Alle drei Läufe starteten mit 100 Bewohnern und 603 kg Baumaterial. Am Ende hatten alle 100 Bewohner überlebt, und es hatte keinen Erdflug gegeben. Der Langlauf prüfte die Koloniesimulation mit abgeschaltetem externem Modell und ohne Duo-Intervention. Die Reaktorleistung des 100er-Profils lag rechnerisch bei rund **666,7 kW**. Das Sechs-Personen-Testprofil nutzt vier Blöcke à **10 kWe**. Die Bevölkerungs- und Energieannahmen des 100er-Profils prägen die Überlebenszahl.

| Seed | Material an Sol 26 | Material an Sol 121 und 463 | Werkzeugdeckung Sol 26 → 121 → 463 | Moral an Sol 463 | Bewohnerfragen insgesamt | Lebend an Sol 463 |
|---|---:|---:|---:|---:|---:|---:|
| 2026 | 162,69 kg | 0 kg / 0 kg | 55 → 0 → 0 von 100 | 58,83 % | 929 | 100/100 |
| 9274 | 4,89 kg | 0 kg / 0 kg | 67 → 2 → 0 von 100 | 59,08 % | 2.261 | 100/100 |
| 3215 | 24,26 kg | 0 kg / 0 kg | 77 → 9 → 0 von 100 | 59,29 % | 2.379 | 100/100 |

Die durch HY9 dokumentierte Überlebenszahl von 100/100 wiederholt sich. Der in HY9 mindestens bei Seed 2026 sichtbare Materialengpass tritt jetzt im getesteten HY10 für alle drei Seeds auf. Das schränkt die Einsatzfähigkeit trotz voller Endbestände von 2.520 kg O₂, 1.750 kg Wasser und 7.500 kg Nahrung ein. [2026](Drucklauf/Langlauf-100-Seed2026.json) · [9274](Drucklauf/Langlauf-100-Seed9274.json) · [3215](Drucklauf/Langlauf-100-Seed3215.json) · [HY9-Abnahme](../HY9/HY9-Abnahme.md)

### Energie und kombinierte Versorgungsausfälle

- **N−1 bei 8 % PV für 25 Sols.** Nach einer Minute lief die Eisförderung mit 0,0332 kWh in diesem Intervall weiter. Der HY10-Nachweisplan verlangt die Abschaltung dieser P2-Last innerhalb 1 s nach Erkennung. Die Langzeitsicherung im Einzelfehler funktionierte mit 6/6 Bewohnern, 0 kWh Habitat-Unterdeckung und 0 kg Fehlmenge für Wasser, O₂ und Nahrung. Die zivile Last verfehlte 740,16 kWh. Insgesamt verbrauchte die Eisförderung 387,73 kWh. Der D25-Export bewertet das Szenario als laufbelegt. Die Einzelanforderung an die Abschaltung ist durch den Messwert widerlegt. [Messwerte](Drucklauf/criticalPower.json) · [D25-Export](Drucklauf/Nminus1-antworten.json) · [Anforderung](HY10-Nachweise.md)
- **Kombinationsausfall.** Das injizierte Profil nutzte 8 % PV, zwei aktive Reaktoren, beide Prozesszüge außer Betrieb, einen isolierten Sektor und höchstens vier Sols Anfangsvorrat. Trotz 0 kWh elektrischer Habitat-Unterdeckung fehlten über den Lauf 6,82 kg Wasser, 4,64 kg O₂ und 1,29 kg Nahrung. Nach **121,28 simulierten Stunden** stand die Anzeige auf Sol 6 und **0/6** Bewohner lebten. Bis dahin gab es einen Frachtkandidaten, aber keine wirksame Versorgung durch die Erde. Der Fall erfordert eine Abnahme für gekoppelte Versorgungsfehler und die Zeit bis zur Hilfe. [Messwerte](Drucklauf/compound.json)
- **Fortsetzung eines Spielstands.** Sofort nach Import stimmten die sichtbaren Bewohnerzustände, die Lauf-ID und der gespeicherte Zufallszustand überein. Im Antwortbericht verschwand jedoch die letzte vollständige Sol-Kurve (Sol 25 → leer), und der Start des Nachweisfensters sprang von Minute 360 auf 37.336. Nach weiteren fünf Sols unterschieden sich Moral (59,49 % gegenüber 58,77 %), neue Fragen (3 gegenüber 1) und der Zufallszustand. Zwei durchlaufende Kontrollpfade stimmten überein. Die Ursache der späteren Abweichung ist mit diesem Versuch noch nicht eingegrenzt. [Messwerte](Drucklauf/resume.json) · [Export vor Import](Drucklauf/Fortsetzung-vor-Import-antworten.json) · [Export nach Import](Drucklauf/Fortsetzung-nach-Import-antworten.json)

## Bewohner und Werkstatt

100 gleiche Werkzeugmeldungen erzeugten einen lokalen Werkstattauftrag. Die Werkstatt verbrauchte 6 kg Material über 120 modellierte Arbeitsminuten. Das Werkzeug wurde wiederhergestellt. Es gab weder eine Duo-Lieferung noch einen Flug. Im gleichen Test wurde eine Textfrage zur Verfügbarkeit des Elektrolyse-Moduls für eine Meldung über Werkzeugverschleiß erzeugt. Die Deduplizierung und die Zuständigkeit funktionieren in diesem Beispiel. Die Frage muss den gemessenen Werkzeugzustand und den konkreten Arbeitsauftrag wiedergeben. Im Langlauf fehlt außerdem die Materialgrundlage für diese funktionierende Reparaturschleife. [Messwerte](Drucklauf/workshop.json)

## Duo-Team und Erdlogistik

- **Deimos und Phobos.** Ohne Energiedefizit blockierte die Sandbox den Solarbau, nach Ausführung auch die direkte Wiederholung. Im gezielt vorqualifizierten Baustand wählten beide Rollen in den frühen Testantworten Solar. Anschließend wurde ein Solarpark platziert und 110 kg Material abgebucht. In der noch ausstehenden abschließenden Prüfung stellte Phobos eine Rückfrage; Projektstatus und Lieferung blieben bestehen. Der Nachweis betrifft die Reihenfolge der Freigabe und Platzierung. Bedarfstage und Fälligkeit wurden im Fixture gezielt gesetzt. [Duo-Test](Drucklauf/duo.json)
- **Modellausfall.** Nach 12 erzwungenen Retry-Zeitpunkten war das Duo noch im ersten Schritt. Es gab 0 ausgeführte Vorgänge und 0 protokollierte Fehlschläge, bei einem auf 30.000 ms gedeckelten Backoff. Die injizierten Antworten und Fehler ersetzten die Modelle. Der Versuch prüft die Laufzeitreaktion, nicht die Qualität realer Modellantworten. [Duo-Test](Drucklauf/duo.json)
- **Riss und Erd-Freigabe.** Nach 48 min blieb der Sektor isoliert, eine alte Revision wurde zurückgewiesen. Eine passende Antwort wurde ab Minute 48 auf den Rückweg geschickt. Bei nur noch einem Reaktor und ausgefallenen Prozesszügen ließ die Antwort in Minute 72 die Wiederöffnung über den normalen UI-Handler zu. Die Sandbox buchte dabei 30 kg Material ab und hob die Isolation bei weiterhin eingeschränktem Betrieb auf. [Messwerte](Drucklauf/staleApproval.json)
- **Erdflug für Forschung.** Der frühe Antrag scheiterte am fehlenden Staubexperiment. Nach Referenz-, Staub- und Erholungsphase sowie Freigabe startete ein Flug an Sol 6 und lieferte an Sol 211 einen 20-kg-Montagesatz für das qualifizierte Forschungsmodul. Beim separaten direkten Replay der Frachtbewertung konnte dasselbe Sol-Intervall den Versorgungstrend mehrfach erhöhen. So erschien ein Notfrachtkandidat mit rund 32 Sols O₂-Reichweite gegenüber 205 Sols Transit. In diesem Versuch wurde kein Fehlstart beobachtet. [Messwerte](Drucklauf/shuttle.json)

## Abgleich mit den eigenen Plänen und Fragen

Der bisherige Updateplan verlangt lokale Werkzeugpflege, begrenzte Solarausbauten und belegte Gründe für Erdflüge. HY10 zeigt die lokalen Einzelabläufe. Die Wiederholungs- und Konkurrenzfälle legen Lücken bei Freigabe, Vorräten und Abbruchlogik offen. Die Wissenschaftsspezifikation liefert Sollwerte und Prüfvorgaben. Der Lauf bestätigt einen Teil der Softwarezustände und setzt den übrigen Aussagen Grenzen. Ursprünglicher Updateplan (nicht enthalten) · [HY9-Releaseplan](../HY9/HY9-Releaseplan.md) · [HY10-Spezifikation](HY10-Spezifikation.md)

Der Katalog enthält **65 Fragen aus dem Anhang** und **13 daraus abgeleitete Ergänzungen**. Der [Fragenabgleich](Fragenabgleich.csv) folgt der Reihenfolge A1–L78 und wertet die besten Selbstauskünfte aus **14** Antwort-Exporten aus. Die Sandbox meldet für **4** IDs mindestens einmal „laufbelegt“ (D24, D25, E35, E43), für **20** „teilbelegt“ und für **54** weiteren Nachweisbedarf. Die Spalte „Drucklauf-Bewertung“ enthält die textliche Gegenprüfung. D25 erhält einen Gegenbefund zur Abschaltung, E35 bestätigt die lokale Schutzreaktion im untersuchten Fenster und E43 die im Bestandstest provozierte Meldung der Schnittstelle. Der für E42 geforderte Schutz vor einer verspäteten Freigabe scheitert im Drucklauf. Die Tests erzeugten keine neue standortspezifische Transportrechnung, Hardwarequalifikation oder unabhängige Missionsfreigabe. [Fragenabgleich](Fragenabgleich.csv) · [HY10-Nachweise](HY10-Nachweise.md)

## Reproduktion

Die Langlauf- und Störfalldateien enthalten Szenariodaten und Messwerte. Die Langlauf-Ausgaben enthalten außerdem SHA-256 der geladenen Release- und Fixture-Dateien. Die folgenden PowerShell-Befehle sind von der Codex-Arbeitsumgebung aus ausführbar. Das Release wurde für diesen Bericht unverändert verwendet.

~~~powershell
$release = '<projekt>'
$daten = '<projekt>\research\HY10\Drucklauf'
Push-Location -LiteralPath $release
try {
    node .\tests\test_ares1_hy10.cjs (Join-Path $daten 'Bestandstests')
    node --check (Join-Path $daten 'hy10-drucklauf.cjs')
    foreach ($seed in 2026, 9274, 3215) {
        node (Join-Path $daten 'hy10-drucklauf.cjs') $release $daten nominal $seed 100 462
    }
    node (Join-Path $daten 'hy10-drucklauf.cjs') $release $daten faults
} finally {
    Pop-Location
}
~~~
