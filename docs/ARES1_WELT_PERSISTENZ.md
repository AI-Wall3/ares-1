# ARES-1 Experimentelle-Forschungsumgebung² · Welt-Persistenz (Export / Import / Auto-Snapshot)

Stand: 2026-11-30 · Geändert: `ares1_labor_hy5.html`, `ares1_labor_hy5.css`,
`ares1_labor_hy5.js`, `tests/check_labdev.py`.

## 1. Ziel

Beim Schließen der HTML soll keine Kolonie verloren gehen. Es gibt jetzt drei
Wege, eine Welt zu sichern und wiederherzustellen:

| Weg | Auslöser | Ziel |
|---|---|---|
| **JSON-Export** | Button `JSON-Export` | Datei `ares1_seed<seed>_sol<sol>.json` |
| **JSON-Import** | Button `Welt laden` → Datei auswählen | laufende Experimentelle-Forschungsumgebung |
| **Auto-Snapshot** | `beforeunload`, Tab-Wechsel in den Hintergrund, alle 60 s | `localStorage` |

Der Auto-Snapshot erscheint beim nächsten Start als Banner im Startbildschirm
(„Gespeicherte Welt: SOL … · Seed … · Kolonisten · Datum · KB“) mit
`Gespeicherte Welt laden` / `Verwerfen`.

## 2. Format

`worldExport()` schreibt `format:"ares1-world"`, `version:2`. Enthalten sind:

- Zeit und Identität: `seed`, `sol`, `simMin`, `clock`, `exportedAt`
- Steuerung: `directive`, `policy`, `counters`, `ids`, `modulesDown`
- Kolonie: `resources`, `treasury`, `deceased`, `extinct`, `power`, `dust`,
  `scar`, `rr`, `intAcc`, `layout`
- Agenten inkl. laufender Gespräche (`cv` mit Partner-IDs), Normen, PIANO,
  Gedächtnis, Ressourcenbestand
- Subsysteme: `builder`, `commissioner`, `toolmaster`, `duo`, `god`,
  `android`, `camera`
- Forschung: `research` (Samples, Findings, Experiment, RQ), `expansion`
- Experimentelle-Forschungsumgebung²: `labdev` mit vollständigen `draftsFull`, `modulesFull`, `activeFull`
- Rohdaten: `events`, `series`, `tokens`, `world` (Zonen, Terrain, Styleguide),
  `pbBridged`

`worldValidate()` prüft Format, Version (1 oder 2), Agentenzahl (1–2000),
Ressourcen und Seed, bevor irgendetwas überschrieben wird. Alte Exporte ohne
`format` werden als v1 akzeptiert; `simMin` wird aus `simClock` und `sol`
zurückgerechnet. Diese Exporte enthalten keine kompletten Labor-Module – die
kommen weiterhin vom Server.

## 3. Import-Verhalten

- Die Simulation wird **pausiert** (`#pz` zeigt „Weiter“), damit der geladene
  Zustand in Ruhe geprüft werden kann.
- `resetGlobals()` und `duoReset()` verhindern Reste der alten Welt; danach
  werden alle Globals, Sets (`INO.known`, `PB_BRIDGED`) und Gesprächspaare
  wiederhergestellt.
- `labdevInit(true)` bindet die UI, lädt aber **keine** Server-Module, die den
  importierten Zustand überschreiben würden.
- Canvas, Kamera, Tokens, HUD, Kartenlog, Kommunikations- und Ereignis-Panels
  werden neu aufgebaut (`worldRenderLogs()` schreibt nur ins DOM, nicht in
  `evl`).
- Beim Import aus dem Startbildschirm wird dieser ausgeblendet und `run=1`
  gesetzt.

Debug-API: `window.__world={export,import,save,load,clear,info}`.

## 4. Auto-Snapshot

`worldSaveLocal()` speichert denselben Export, gekürzt auf 600 Events,
600 Serienpunkte und 120 Forschungssamples, damit das `localStorage`-Limit
nicht sprengt. Bei Speicherfehlern erscheint ein Toast statt eines
Stillstands. `worldClearLocal()` löscht den Snapshot; `worldSetupRestore()`
zeigt ihn beim Boot.

## 5. Verifikation

| Prüfung | Ergebnis |
|---|---|
| `node --check ares1_labor_hy5.js` | OK |
| `python -m unittest tests.check_labdev -v` | 9/9 OK (neue Anker) |
| Browser: Start → `advance(2)` → `save()` → Reload → `restoreLoad` | SOL 3, 100 Agenten, 2 Gespräche, Ressourcen identisch |
| Snapshot | 431.336 Bytes (~422 KB), Banner korrekt |
| Events nach Import | 600 aus Snapshot + 1 IMPORT-Eintrag |
| Direkt-Import `__world.import(__world.export())` | `{ok:true}`, 0 Konsolenfehler |
| `#pz` nach Import | „Weiter“ (pausiert) |

Testserver und Browser-Tab wurden geschlossen. Der Asset-Generator bleibt
unangetastet.
