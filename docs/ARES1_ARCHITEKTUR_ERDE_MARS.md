# ARES-1 hy5 · Architektur-Metapher: Erde als Kontrollzentrum, Mars als Forschungsfeld

Stand: 2026-11-30 · Development in hy5 · hy4 bleibt unveränderte Baseline.

Diese Deutung der Experimentelle-Forschungsumgebung ist vom Nutzer bestätigt und dient als leitendes Architektur-Narrativ für die weitere Forschung.

## 1. DUO = Kontrollzentrum auf der Erde

- empfängt Lageberichte, Bedarfslagen und Postkasten-Anfragen
- delegiert, führt aus, prüft, vergibt neue Aufgaben
- greift nicht direkt in Privatgespräche ein, sondern arbeitet mit aggregierten Daten
- reagiert auf Rats-Direktiven über `DUO.inject`

## 2. Baumöglichkeiten = Nachschub / Blaupausen aus der Erde

- `worldbuilder`-Blöcke, `labmod_*.js`, `createDistrict`, `registerAsset`
- Das DUO schickt primär **Pläne, Software, Design und Freigaben**
- Materie bleibt lokal knapp:
  - Material, Werkzeuge und Reparaturen sind begrenzt
  - Starship-Lieferungen erfolgen alle 26 Sols
  - `scar` und `minR()` bestimmen den realen Engpass

## 3. Map-Erweiterung = Erkundung neuer Mars-Gebiete

- `expand_map`, `fitWorldToLayout`, `createDistrict`
- neue Zonen, Wege, Netze und Grafiken machen vorher unzugängliche Regionen nutzbar
- Kamera mit Pan/Zoom/Fit macht die Erweiterung sichtbar
- Grenze: `160×100` Felder

## 4. Bewohner = autonome lokale Intelligenzen

- sie reagieren auf Umwelt, Ressourcen, Werkzeuge, Infrastruktur, Normen und soziale Lage
- ihre Bedürfnisse entstehen vor Ort, nicht durch das DUO
- das DUO antwortet über Rollen-Postkästen und Experimentelle-Forschungsumgebung-Erweiterungen
- Kommunikation unter den Bewohnern bleibt lokal; nur aggregierte Daten gehen ins DUO

## 5. Forschungsreinrichtung

RQ1–RQ5 fragen genau das ab, was dieses Modell interessiert:

- RQ1: Wie gehen die Bewohner mit Umweltbedingungen um?
- RQ2: Wie beschaffen sie Ressourcen und bauen?
- RQ3: Wie verwalten sie ihre Infrastruktur?
- RQ4: Wie entstehen Normen und Arbeitsteilung?
- RQ5: Wie entwickelt sich das System selbst weiter?

Messbar wird das durch:

- Research-Samples und Findings
- DUO-Bonus und Deliveries
- LABDEV-Hash und Aktivierungen
- `EXPANSION.needs` / `/duo/expansion/needs`
- Seed-/Log-Exporte und CSV-Zeitreihen

## 6. Warum das Modell tragfähig ist

Die Stärke der Konstruktion ist, dass das DUO **nicht allmächtig** ist:

- Es darf planen, bauen und Grenzen verschieben.
- Die Kolonie muss aber mit den neuen Bedingungen real umgehen.
- Materielle Knappheit, Zeit, Werkzeugverschleiß und soziale Normen bleiben erhalten.
- Dadurch bleibt es echte Forschung und keine reine Welt-Editor-Spielerei.

## 7. Zuordnungstabelle

| Ebene | Realwelt-Analogie | Code / Mechanik |
|---|---|---|
| DUO-Team | Kontrollzentrum Erde | `duoTick`, `duoReport()`, `dSys()`, DST-Stages |
| Lagebericht | Telemetrie von Mars | `duoCtx()`, Tags `[sim]`/`[llm]`/`[erfunden]` |
| Postkästen | Offizielle Anfragekanäle | `BAU.mailbox`, `TOOL.mailbox`, `duoHarvest()`, `duoDeliver()` |
| Baumodule | Nachschub / Blaupausen | `worldbuilder`, `labmod_*.js`, `LABDEV` |
| Map-Erweiterung | Erkundung neuer Regionen | `expand_map`, `fitWorldToLayout`, `createDistrict` |
| Ressourcen | Lokales Material, kein Zauber | `S.o2/wa/fo/ma`, `scar`, Starship alle 26 Sols |
| Bewohner | Autonome Mars-KI-Agenten | `A[]`, `dec()`, PIANO, `ask()`, `social()` |
| Forschung | Wissenschaftliche Auswertung | `RESEARCH`, RQ1–RQ5, `researchSample()`, `researchEvaluate()` |

## 8. Offene Erweiterung

Wenn der neue Asset Generator von Codex fertig ist, sollte diese Metapher in der UI und in `LABDEV_SPEC.md` sichtbar bleiben:

- LABDEV-Karte: Hinweis „Neue Bezirke = erkundete Mars-Regionen“
- DUO-Panel: Hinweis „Kontrollzentrum Erde – sendet Pläne, keine Materie“
- Spec: Abschnitt 17 „Architektur-Metapher Erde/Mars“

Siehe auch:
- `ARES1_DUO_WERKZEUGE.md`
- `ARES1_KOMMUNIKATION_BEDUERFNISSE.md`
- `LABDEV_SPEC.md`
