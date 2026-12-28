# ARES-1 hy5 · Kommunikation und Entstehung der Bewohner-Bedürfnisse

Stand: 2026-11-30 · hy4 bleibt byte-identische Baseline.

Wichtige Einordnung: **Das DUO spricht im Normalbetrieb nicht direkt zu einzelnen Bewohnern.** Es kommuniziert über den Lagebericht, die Postkästen der Rollen-Agenten und über Welt-/Experimentelle-Forschungsumgebung-Änderungen. Private Kolonisten-Gespräche sind bewusst vom DUO-Kontext ausgeschlossen.

## 1. Kommunikation vom Duo-Team in die Kolonie

- Kein direkter Duo→Bewohner-Kanal. `duoExcluded` schließt aus:
  - private Gesprächsinhalte
  - exakte Einzelkoordinaten
  - Zugangsdaten/Secrets
  - ungeprüfte Roh-LLM-Ausgaben

- Lagebericht als Hauptkommunikation an das DUO:
  - `duoReport()` / `duoFmt()` erzeugen einen strukturierten Bericht mit:
    - Versorgung: O₂, Wasser, Nahrung, Material, Engpass
    - Energie & Thermik: Strom, Solarfaktor, Staubsturm, ausgefallene Module
    - Betrieb & Logistik: Kolonisten, Werkzeugabdeckung, Post Baumeister/Werkzeugmeister, Duo-Aufgaben
    - Daten & Signal: Wissen, DUO-Bonus, Berichte, Ereignisse
    - Sicherheit: Ausfälle, Deduplizierung, Loop-Guard
  - Quellen-Tags: `[sim]` echte Simulation, `[llm]` Modellbeitrag, `[erfunden]` ungeprüfte Annahme

- Aggregierte Bewohner-Information statt Einzelgespräche:
  - `duoReport()` liefert Kolonisten je Rolle: Anzahl, Ø Energie/Gesundheit/Moral, Anzahl erschöpft/krank, Werkzeugabdeckung.

- DUO erhält Welt- und Bewohnerkontext:
  - `godContextForDuo()` liefert aktuelle Welt, Bewohner-Werte, Werkzeugkatalog.
  - `labdevContext()` liefert Tokens, Ressourcen, Population, Lessons, `EXPANSION.needs`, Forschungsauftrag RQ1–RQ5.

- DUO greift echte Anfragen aus Postkästen auf:
  - `duoHarvest()` liest `BAU.mailbox` und `TOOL.mailbox`.
  - Daraus werden Duo-Aufgaben in `DUO.inbox`.
  - Das DUO bekommt die operative Anfrage, nicht das Privatgespräch.

- Antwort des DUO geht zurück in die Postkästen:
  - `duoDeliver()` schreibt Ergebnisse als `EXECUTOR-01` in `BAU.mailbox` oder `TOOL.mailbox`.
  - Markierung mit `origin:"duo"` und Tag `DUO-<key>`.
  - Zusätzlich in `DUO.deliveries` und im DUO-HUD protokolliert.

- DUO verändert die Welt indirekt:
  - `worldbuilder`-Blöcke → `godParseAndApply()` → `godQueue()` → asynchrone Weltänderung.
  - `labmod_*.js` → `labdevIngest()` → Entwurf → nachts Aktivierung.
  - Das DUO „antwortet“ also durch neue Module, Zonen, Wege, Grafiken oder Infrastruktur.

- Rats-/Direktiv-Kanal:
  - Der User/Rat kann über `DUO.inject` eine Direktive in den nächsten DUO-Schritt geben.

- Fallback ohne Backend:
  - `dLocal()` erkennt Engpass, berechnet Reichweite, schlägt Ration/Schichtplan vor und fordert die nächste Aufgabe an.

## 2. Kommunikation unter den Bewohnern

- Gespräche entstehen räumlich:
  - `social()` alle 20 Sim-Minuten.
  - Bewohner im gleichen 4×4-Feld können ins Gespräch kommen.

- Gesprächsablauf:
  - `talk()` lässt einen Bewohner sprechen.
  - `say()` schreibt in `#comm`, in die Badge-Anzeige, in `a.hist`/`o.hist` und in `mem`.
  - Danach antwortet der andere Bewohner.

- Fragen werden klassifiziert:
  - `tool` – Werkzeug, Replikator, Kalibrierung, Ersatz, Defekt
  - `scar` – Knappheit, Mangel, Wasser, Sauerstoff, Nahrung, Strom, Vorrat
  - `help` – Hilfe, Unterstützung
  - `share` – Ration, Teilen, Fairness, Solidarität
  - `research` – Forschung, Wissen, Labor, Analyse
  - `status` – allgemeiner Austausch

- Typische Sätze:
  - „Wie läuft deine Schicht?“
  - „Gibt es Neuigkeiten aus dem Habitat?“
  - „Lass uns die Rationen fair teilen.“
  - „Forschung hilft uns langfristig.“
  - „Mein Werkzeug ist verschlissen – wer baut Werkzeug?“
  - „Wie sieht es mit Sauerstoff aus?“
  - „Brauchst du Hilfe?“
  - „Ja, meine Schicht läuft gut.“
  - „Alles ruhig im Habitat.“

- LLM oder Fallback:
  - Wenn Ollama aktiv ist, formuliert `talk()` individuelle Sätze.
  - Sonst greifen `askFallback()` und `answerFallback()`.

- Gespräche verändern Beziehungen:
  - `endC()` erhöht `P.rel` beider Bewohner.
  - Normen werden leicht angeglichen: Teilen `n.s`, Disziplin `n.d`, Forschung `n.r`.

- Gespräche verändern Verhalten:
  - Werkzeuganfrage, Hilfe, Credit-Teilen, Rollenwechsel bei Knappheit, Vorschlag an den Baumeister.

- Kommunkations-Log statt großer Sprechblasen:
  - Vollständige Dialoge stehen im unteren Kommunikations-Panel.
  - Wiederholte Standardfloskeln werden als `×N` gruppiert.
  - Roh-Log und CSV-Export bleiben vollständig.

- Vorschläge an den Baumeister via `postSuggestion()`:
  - „Mehr Grün im Gewächshaus wäre gut.“
  - „Die Wege zum Rat könnten beleuchtet werden.“
  - „Ein paar Solarmodule mehr würden helfen.“
  - „Der Rat braucht ein klareres Design.“
  - Diese Vorschläge werden über `postboxBridge()` zu LABDEV-Entwürfen.

## 3. Entstehung der Bewohner-Bedürfnisse

- Aus körperlichem Zustand:
  - Energie `a.e` sinkt durch Arbeit, Wachzeit `a.aw` steigt.
  - Bei Erschöpfung oder Nacht beginnt Ruhe/Schlaf.
  - Nach 72 h ohne Schlaf stirbt ein Bewohner.
  - Gesundheit sinkt bei O₂-, Nahrungs- oder Wassermangel.

- Aus Ressourcenlage:
  - O₂, Wasser, Nahrung und Material werden pro Sol verbraucht.
  - `minR()` / `scar` bestimmen den Engpass.
  - Bei `scar.v < 0.3` wechseln flexible Bewohner zur knappen Rolle.
  - Material-Engpass bremst Reparaturen und Werkzeugbau.

- Aus Werkzeugmangel:
  - `needT(a)` prüft passendes Werkzeug und Verschleiß.
  - Fehlt es, entsteht das Ziel „Werkzeug beschaffen“, eine Werkzeugmeister-Anfrage und ggf. Ersatzbau durch Smith für 6 kg Material.

- Aus Infrastruktur:
  - Ausgefallene Module halbieren die Leistung.
  - Reparatur kostet 30 kg Material.
  - `expansionColonyState()` berechnet `housing`, `food`, `water`, `power`, `tools`, `maintenance`, `social_space`.

- Aus Umweltbedingungen:
  - Staubsturm reduziert den Solarfaktor.
  - Strom wird knapper; Arbeit, Forschung und Moral reagieren darauf.

- Aus Normen und Kultur:
  - `n.s` Teilen/Solidarität → Hilfe und Credit-Teilen.
  - `n.d` Disziplin → Arbeit auch außerhalb der Kernschicht.
  - `n.r` Forschung → Wechsel in die Laborrolle.
  - Alle 5 Sol stimmt der Rat über Rationen und Forschungspriorität ab.

- Aus dem PIANO-Cognitive-Controller:
  - `modAA()` erkennt: kein Werkzeug, Modul ausgefallen, Arbeit läuft nicht an, Erschöpfung.
  - `modGG()` setzt Ziele: Werkzeug beschaffen, Versorgung sichern, Kollegen helfen, Rolle erfüllen.
  - `modSA()` erkennt: vertrauter Kollege, jemand braucht Hilfe.
  - `modMem()` überführt Gespräche in Langzeitgedächtnis.

- Aus dem LLM-Prompt der Bewohner:
  - Rolle/Job, Ressourcenbestand, Credits, letzte Erinnerungen, letzte Gespräche, PIANO-Ziel, Awareness, Soziallage, Langzeitgedächtnis, Uhrzeit, Energie, O₂, Nahrung, Strom, Werkzeugabdeckung, Wetter, Direktive.

- Bedürfnisse werden zu Handlungen:
  - `rest`, `work`, `assist`, `fetch`, `suggest`, `requestTool`, `social`.

- Bedürfnisse werden zu Forschung:
  - `expansionRefresh()` schickt den Bedarfsbericht an `/duo/expansion/needs`.
  - Der Server priorisiert die größten Defizite.
  - `ctx.needs` geht in LABDEV- und DUO-Prompts.
  - Daraus entstehen neue Module, Areale, Netze oder Grafiken.

## Kurzfassung

Die Bewohner äußern Bedürfnisse zuerst untereinander, dann als Werkzeuganfragen oder Baumeister-Vorschläge. Das DUO bekommt daraus einen bereinigten Lagebericht, keine Privatgespräche, und antwortet über Postkästen, Weltbau und LABDEV-Module. Die Bedürfnisse selbst entstehen aus Körperzustand, Ressourcen, Werkzeugen, Infrastruktur, Wetter, Normen und dem PIANO-Zielsystem.
