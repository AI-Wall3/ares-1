# ARES-1 hy5 · Update 0002 – realistische Kolonie-Kommunikation

Stand: 2026-11-30 · Quelle: `<projekt>\UpdateAres1_0002.md`  
Geändert: `ares1_labor_hy5.js`, `tests/check_labdev.py` · hy4 bleibt byte-identische Baseline.

## 1. Problem

Die alten Sätze aus `askFallback()` / `answerFallback()` waren zu flach:

- generischer Smalltalk ohne Bezug zu eigenem Zustand oder Trend
- Adressaten vermischt (Kontrollzentrum, Kollege, Baumeister/Werkzeugmeister)
- keine Konsequenz aus PIANO-Ziel, Knappheit, Verschleiß oder Rollenwechsel

## 2. Umsetzung in `ares1_labor_hy5.js`

### Adressaten (`TARGET`)

|TARGET|Empfänger|Beispiel|
|---|---|---|
|`CONTROL`|`gov` / Kontrollzentrum Erde|Telemetrie, Freigaben, Prioritäten|
|`BUILDER_SMITH`|`smith`, `fab`|Werkzeug (6 kg Material, ca. 2 h), Modulumbau|
|`PEER`|alle anderen Rollen|Tausch, Schichtübergabe, Hilfe, Normen|

### Rollenmetadaten (`ROLE_META`)

Für alle 9 Rollen `badge`, `title`, `module`, `tool`:  
`gh`, `isru`, `sol`, `fab`, `lab`, `med`, `gov`, `pad`, `smith`.

### Neue QK-Kategorien

`supply_critical`, `tool_wear`, `builder_upgrade`, `module_fault`, `role_shift`, `ration_norm`, `research_prio`, `help_solidarity`, `shift_status`.  
Das alte `QK`-Regex-Set existiert als `QK_PATTERN` weiter, damit exportierte `kind`-Werte kompatibel bleiben (`legacyQk()`).

### Zustandsermittlung

- `worldSnapshot()` → `supply` (O₂/H₂O/Nahrung/Strom/Material), `moduleFaults`, `scarceRole`, `norms`, `builderHints`, `peerNeedsHelp`, `tick`.
- `agentCtx(a)` → `hasTool`, `toolWear`, `flexible`, `fatigue`, `blocked`.
- `getLowestResourceLabel()` → bestimmt den knappsten Wert (Material / 20).
- `getBuilderProposalByRole()` → 9 rollenspezifische Ausbauvorschläge.
- `selectQuestionContext()` → feste Trigger-Reihenfolge:
  Werkzeugverschleiß → Modulfehler → kritische Versorgung → Rollenwechsel → Forschungspriorität → Baumeister-Hinweis → Hilfe/Erschöpfung → Rationen → Schichtstatus.

### Fragen und Antworten

- `QUESTION_POOL`: 9 Kategorien × 3 Adressaten, 88 Einträge.
- `ROLE_QUESTIONS`: 9 Rollen × 3 fachliche Fragen.
- `askFallback(agent,target,qk,world)` wählt kontextbezogen und rotiert ab dem dritten Auftrag durch Pool/Rollenfragen (`askCount + tick`).
- `answerFallback(responder,ctx,world)` antwortet mit **Zustand + Konsequenz + nächster Aktion**, z. B.:
  - „Bestätigt: O₂ liegt unter Soll. Rationen werden gestrafft und Erzeuger-Rollen priorisiert.“
  - „6 kg Material sind verfügbar. Werkzeugauftrag wird über smith in der Fabrik (ca. 2 h) freigegeben.“
  - „Ich bin kein Werkzeugbauer, halte aber den Fabrikplatz frei und leite den Bedarf an smith weiter.“
- Drei rotierende Standard-Statusvarianten verhindern, dass alle Schichtmeldungen identisch klingen.
- `say()` speichert `qk` im Gesprächsverlauf (`c.last`), damit Antworten die Kategorie der Frage aufgreifen.

### LLM-Schnittstelle

`commSchema(a,o,q)` ergänzt den Prompt in `talk()` um:

`target`, `qk`, `role`, `badge`, `module`, `tool`, `supply`, `norms`, `scarceRole`.

Damit bekommen extern generierte Sätze dieselben Strukturmerkmale wie die Fallback-Texte.

### Debug-API

`window.__comm={TARGET,QK,ROLE_META,QUESTION_POOL,ROLE_QUESTIONS,world,ctx,target,select,ask,answer}`.

## 3. Verifikation

| Prüfung | Ergebnis |
|---|---|
| `node --check ares1_labor_hy5.js` | OK |
| `python -m unittest tests.check_labdev -v` | 9/9 OK (neue Anker ergänzt) |
| Browser Port 8090, Start + `advance(3)` | `SOL 4 // 05:50`, 0 Konsolenfehler |
| `window.__comm` | vorhanden |
| 243 Testfragen (9 Rollen × 9 QK × 3 Targets) | 63_unique bei festem `askCount`; Rotation greift bei steigendem Zähler |
| Pool / Rollenfragen | 88 / 27 Einträge |
| Kommunikations-Panel | 120 Einträge, u. a. Kontrollzentrum-, Material-, Werkzeug- und Schichtmeldungen; Duplikate weiter `×N` |
| hy4 SHA256 | unverändert `943B7FE2…47D41` |

Server und Browser-Tab wurden geschlossen. Der Codex-Asset-Generator wurde nicht angefasst.

## 4. Abgrenzung

Diese Änderung betrifft nur die **sprachliche und kausale Qualität** der Kommunikation. Die Rollenlogik, Postkasten-Brücke, LABDEV-Aktivierung und Forschung bleiben unverändert. Materielle Knappheit (6 kg / 2 h für Werkzeug, 30 kg für Reparatur) bleibt bestehen – das Kontrollzentrum sendet Pläne, keine kostenlose Materie.
