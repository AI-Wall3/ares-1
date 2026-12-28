# LABDEV_SPEC · Experimentelle-Forschungsumgebung²-Modulvertrag (hy5)

Das Labor-Team (P.A EXECUTOR-01 / P.B ARCHITECT-02) darf die Kolonie-Experimentelle-Forschungsumgebung
weiterentwickeln. Dafür liefert das DUO **JavaScript-Module** als Codeblock mit
einem `FILE:`-Marker. Die Datei heißt `labmod_<name>.js`. Module werden nie
direkt in die Seite injiziert: Sie laufen in einem frischen, gesperrten Worker,
werden geprüft und erst **nachts** aktiviert.

## 1. Datei- und Serverregeln
- Name: `labmod_[a-zA-Z][a-zA-Z0-9_-]{1,31}.js`, max. 300.000 Zeichen.
- Der Server akzeptiert `.js` **nur** mit `--lab-modules` (siehe `start_ares1.ps1`).
- `node --check` prüft die Syntax ohne Ausführung.
- Statisch verboten: `fetch`, `XMLHttpRequest`, `importScripts`, `WebSocket`,
  `Worker`, `indexedDB`, `document`, `window`, `localStorage`, `sessionStorage`,
  `Function`. `eval`/`open`/`require(...)` erzeugen eine Warnung.
- Versionierung: Die erste Speicherung ist `labmod_x.js`, die nächste
  `labmod_x_v2.js` usw. Alte Versionen bleiben für Rollback erhalten.
- Ausnahme: Der Worker selbst benutzt `eval`, um das Modul zu laden – das Modul
  darf es nicht.

## 2. Modulgerüst
```js
register({
  id: "mein_modul",            // [A-Za-z][A-Za-z0-9_-]{1,31}
  version: "1",
  hooks: { nightly: nightly, daily: daily },  // nightly ist Pflicht
  panels: []                   // deklaratives UI-Schema, kein DOM!
});

function nightly(ctx) {
  return {
    ops: [],          // Welt-Änderungen, max. 12
    directives: [],   // Rat-Texte, max. 12, je <= 160 Zeichen
    notes: [],        // Log-/Report-Texte, max. 12
    draw: []          // Grafik-Kommandos, max. 80
  };
}
function daily(ctx) { return { ops: [], draw: [] }; }
```
`ctx` ist rein serialisierbar: `{sol, seed, tokens, world, resources,
population, lessons}`. `world` enthält `modules`, `roads`, `decor`, `zones`,
`terrainPatches`, `theme`, `map` – **eine Kopie**, keine Referenz.

## 3. Erlaubte Ops (Whitelist)
`addModule`, `moveModule`, `resizeModule`, `styleModule`, `removeModule`,
`addRoad`, `removeRoad`, `addDecor`, `clearDecor`, `setTheme`, `paintTerrain`,
`defineZone`, `createDistrict`, `removeZone`, `setNightMood`,
`registerAsset`, `setModuleAsset`.

Parameter werden auf dem Hauptthread **neu konstruiert**: IDs nur
`b[a-zA-Z0-9_]{0,10}`, Modulnummer `hab` und bestehende Module sind geschützt,
Zahlen werden geclampt, Farben nur aus `TOKENS`. Unbekannte Felder fallen weg.

### Areale
`createDistrict` ist der empfohlene Weg für neue Bereiche:
```js
ops: [{
  op: "createDistrict", id: "dGarten", n: "Terrassengarten",
  x: 8, y: 6, w: 14, h: 10, c: "accent",
  modules: [
    {op:"addModule", id:"bGart1", n:"Beet 1", x:9, y:7, w:4, h:3, c:"accent"},
    {op:"addModule", id:"bGart2", n:"Beet 2", x:15, y:7, w:4, h:3, c:"exe"}
  ],
  roads: [["bGart1","bGart2"]]
}]
```
Koordinaten sind **Grid-Zellen** (Welt 80×45, maximal 160×100). Zonen werden
als weiche Flächen mit gestrichelter Tuschekante und Papier-Label gerendert.

## 4. Draw-Kommandos (Grafik-Sprache)
Koordinaten in Grid-Zellen, Radius in Zellen, Farben als Token-Namen oder
exakte Token-Werte. Der Hauptthread führt die Kommandos auf einem
Offscreen-Canvas aus; der Worker hat keinen DOM-Zugriff.

| Typ | Parameter |
|---|---|
| `rect` | `x,y,w,h,c,a` |
| `circle` | `x,y,r,c,a` |
| `line` | `x1,y1,x2,y2,c,w,a` |
| `poly` | `p:[[x,y],…],c,a` |
| `text` | `x,y,s,c,a` (max. 24 Zeichen) |
| `gradient` | `x,y,r,c1,c2,a` |
| `glow` | `x,y,r,a` (warmes Lampenlicht) |

Beispiel: `{t:"glow",x:12,y:8,r:4,a:0.5}`.

## 5. Stil-Contract: warme Kolonial-Sim
Farben **ausschließlich** aus `ctx.tokens`:
`accent #e8a33d` (Bernstein), `warn #c86b3c` (Terra), `danger #c4553b` (Rost),
`exe #8fa876` (Salbei), `arc #7fa6c4` (Staubblau), `draft #c9bca8` (Pergament),
`night #1c2033`, `terrain #6b4430`, `road #b6a895`.

Grammatik: erdige Mars-Palette, handwerkliche Konturen, Schattenbasis,
Lichtkante, Mauerritzen – **kein Neon, kein Glow außer warmem Lampenlicht**.
Fokus auf Bewohner und Alltag (Werkzeug, Beete, Laternen), nicht auf Hologramme.

## 6. Prüfkette (jede Nacht)
1. Frischer Worker, 1,2 s Zeitlimit, 60 Nachrichten maximal.
2. Vertrag: `register` mit gültiger `id`, Hook `nightly`, Typ/Grenzen der
   Ausgabe, Ops und Draw gegen Whitelist.
3. Dry-Run auf einer **geklonten** Welt. Ablehnung bei 0 Änderungen oder
   unverändertem World-Hash (Anti-Stagnation).
4. Grafik-Check: vereinfachtes Probe-Rendering; leere/einfarbige Welte werden
   abgelehnt.
5. Erst dann Aktivierung, Persistenz als `labdev_state.json` und
   `labdev_report_S<sol>.md`.

Manuell: Der Rat kann über „Jetzt deployen" dieselbe Kette sofort auslösen.
Die Checkbox „Labor-Dev" und der Server-Flag sind der Kill-Switch.
Rollback stellt den Welt-Snapshot vor der letzten Aktivierung wieder her.

## 7. Forschungserbe
`duo_context_digest.json` enthält verdichtete Hypothesen aus 894 Runden
(CSI 20/150, Ressourcenabbau, Arbeitsteilung, individuelle Kompensation,
geschlossene Bilanz). Sie sind **Hypothesen, keine Fakten**: Jede Behauptung
muss am aktuellen Weltzustand geprüft werden. Kein Volltext-Import, keine
Änderung an `forschung_log.md` oder `formeln.md`.

## 8. Forschungsauftrag der Experimentelle-Forschungsumgebung
Die Experimentelle-Forschungsumgebung ist ein Experimentierapparat für **autonome Intelligenzen auf Mars**,
kein Selbstzweck. Jedes Modul muss eine der Fragen adressieren:

- **RQ1** Wie gehen die Agenten mit Umweltbedingungen um (Staub, Kälte, Strom)?
- **RQ2** Wie beschaffen sie Ressourcen zum Bauen (O2, Wasser, Nahrung, Material)?
- **RQ3** Wie verwalten sie ihre eigene Infrastruktur (Module, Straßen, Areale)?
- **RQ4** Wie entstehen Normen, Arbeitsteilung und Hilfe?
- **RQ5** Wie entwickelt die Experimentelle-Forschungsumgebung sich selbst weiter?

Die `notes[]` eines Moduls müssen eine **messbare Erwartung** enthalten, z.B.
`RQ2: nach Staubsturm steigt Materialverbrauch um >10%`. Die Karte
„Mars-Forschung" protokolliert pro Sol Telemetrie (Umwelt, Ressourcen,
Agenten, Infrastruktur, Labor-Dev) und erlaubt Szenarien (Staubsturm, Mangel,
Infrastrukturausfall). Export: `ares1_forschung_S<sol>.json`.

## 9. Experimentelle-Forschungsumgebung-Wachstum
Erweitert ein Modul das Layout über die aktuelle Karte hinaus, wächst die
Experimentelle-Forschungsumgebung automatisch mit: `fitWorldToLayout()` vergrößert `W`/`H`, den Canvas,
`WORLD.map` und das Hintergrund-Canvas. Obergrenze 160×100 Felder. Koordinaten
in Ops dürfen bis 158/98 gehen; ein Modul außerhalb der Karte ist kein Fehler,
sondern eine Erweiterung.

## 10. Persistenz
`labdev_state.json` enthält zusätzlich `map`, `draw[]` und `snapshot[]` pro
aktivem Modul. Beim Laden wird die **neueste** State-Version gewählt
(`labdev_state.json`, `labdev_state_v2.json`, …), nicht die erste. Rollback und
aktive Grafik überstehen damit einen Reload.

## 11. Worldeditor-Werkzeuge im Überblick
Es gibt drei Ebenen mit klar getrennten Rechten:

| Ebene | Wer | Werkzeuge | Zugriff |
|---|---|---|---|
| GOD / `worldApi` | Kolonie-Innenlogik | `expand_map`, `upsert_module`, `continue_build`, `clone_module`, `move_module`, `remove_module`, `recolor_module`, `set_roads`, `connect_all`, `set_theme`, `style_preset`, `add_decor`, `scatter_decor`, `clear_decor`, `paint_terrain`, `define_zone`, `build_farm_plot`, `register_asset`, `restyle_all_god` | direkter Zugriff auf `WORLD`/`LAYOUT`, kostet GOD-Energie |
| LABDEV (Experimentelle-Forschungsumgebung²) | DUO-Team | 17 Ops: die 15 aus Abschnitt 3 plus `registerAsset`, `setModuleAsset` | nur serialisierte Ops, Dry-Run, Whitelist, Nacht-Aktivierung |
| DRAW | DUO-Team | `rect`, `circle`, `line`, `poly`, `text`, `gradient`, `glow` | Offscreen-Canvas im Hauptthread, keine DOM-API |

Neu für das DUO:

```js
ops: [
  {op:"registerAsset", id:"hut_roof", proc:"house", kind:"buildings",
   w:48, h:48, colors:{wall:"accent", roof:"warn", wood:"draft"}},
  {op:"addModule", id:"bHut1", n:"Hütte", x:20, y:12, w:5, h:4,
   c:"accent", assetId:"hut_roof"}
]
```

`proc` muss einer der vorhandenen Generatoren sein:
`house`, `tree`, `fence`, `crop`, `path`, `rock`, `beacon`. Farben kommen
aus `ctx.tokens`. `setModuleAsset{id:"bHut1", assetId:"hut_roof"}` hängt ein
registriertes Asset an ein bestehendes Modul. Assets werden mit dem State
persistiert und beim Rollback wiederhergestellt.

**Nicht möglich** (bewusst): beliebiges DOM, `fetch`, Netz, Importe, direkter
`worldApi`-Aufruf aus dem Worker, beliebige Canvas-Pixel. Das ist der Preis für
eine Experimentelle-Forschungsumgebung, die sich selbst weiterentwickeln darf, ohne die Kolonie zu
gefährden.

## 12. Dateiaufbau
Seit der Entflechtung liegt die Oberfläche in drei Dateien:

- `ares1_labor_hy5.html` – schmales Gerüst (~7 KB) mit `link`/`script`
- `ares1_labor_hy5.css` – Token-Palette, Karten, Kamera-Rahmen
- `ares1_labor_hy5.js` – Simulation, WORLD, LABDEV, RESEARCH, DUO

Alle relativen Pfade funktionieren sowohl über `duo_server.py` als auch per
`file://`. `hy4` bleibt die unveränderte Referenz.

## 13. Visuelle Konventionen
- Sprechblasen werden auf 10 gleichzeitig begrenzt, kollisionsfrei plaziert,
  auf 34 Zeichen gekürzt und mit Papier-Rahmen statt Neon gezeichnet.
- Gebäude erhalten Dachfirst, Schornstein, Fenster, Tür, Markise und ein
  Holz-Schild statt einer bloßen Kartfläche (`drawFallbackBuilding`).
- Nacht = warmes Fensterlicht, kein kalter Schleier.


## 14. Layout nach Update #001/#002
Die Oberfläche hat jetzt drei klare Bereiche:

- **Hauptkarte** in der Mitte: nur kurze Rollen-Badges auf den Agenten,
  vollständige Äußerungenstehen im unteren Kommunikations-Log.
- **Rechtes System-Panel**: Forschung, Ressourcen, Direktive, Labor-Dev,
  Baumeister, Inbetriebnahme, Duo, Werkzeugmeister, Inspector. Rohdaten
  (Entwürfe, Diff, Log, Quellenbericht, Baumeister-Log) sind in
  `<details>`-Blöcken verborgen und bei Bedarf aufklappbar.
- **Unteres Log**: zwei getrennte, scrollbare Spalten
  `Kommunikation` (`#comm`) und `Ereignisse & Befehle` (`#evlog`);
  `#log` bleibt als kompakter Roh-Log im Detail-Bereich.

`lg()` schreibt parallel in das jeweilige Ziel-Log und in das Roh-Log;
die Karte wird nicht mehr mit Sprechblasen überladen.

## 15. 2.5D-Modul-Generator und Sprite-Cache
Der Renderer ist vom Duo-LLM strikt getrennt. Das Duo liefert nur
`ModuleSpec`-Felder; der Browser erzeugt daraus deterministische Sprites:

- `MODULE_PALETTES` mit warmen Materialfarben (`habitat`, `industrial`,
  `agrar`, `sol`, `isru`, `park`).
- `moduleSpecOf(m)` bereinigt `type`, `tier`, `elevation`, `hull_style`,
  `roof_detail`, `palette_id`, `ports`, `build_progress`, `wear`, `status_flag`.
- `MODULE_SPRITES` nutzt `OffscreenCanvas` bzw. ein Cache-Canvas; der Key
  enthält Modul-ID, Geometrie und Spec-Felder. Maximal 240 Einträge.
  `invalidate(id)` wird für `dirty_module_ids` des Servers aufgerufen.
- `MODULE_SPRITES.render()` zeichnet Schattenellipse, Fundament, 2.5D-Wände,
  Dach mit First, modulartige Details (Gewächsreihen, Solarzellen, ISRU-Tanks,
  Fabrikschienen, Laborschalen, Lagerkisten, Parkflecken) und Tier-Marker.
- `drawWorldModules()` sortiert nach Vorderkante (Painter's Algorithm),
  zeichnet Zustands-Overlays für unfertige/abgenutzte/alert-Module und
  berücksichtigt registrierte `assetId`-Sprites.
- `zoneStyleOf(ZONE_STYLE)` gibt Zonen eine Typfarbe und ein eigenes
  Linienmuster; Bezirke erhalten einen `B`-Label-Chip statt `Z<n>`.

Die alten `PROC_GENERATORS` bleiben für `registerAsset` erhalten; beide
Welten (prozedurale Assets und 2.5D-Spec-Sprites) teilen sich die warme
Token-Palette. Neon-Reste wurden entfernt.

## 16. Duo-Bau-Tools / ColonyExpansionController
`duo_server.py` stellt vier JSON-Endpunkte unterhalb von `Origin`-Prüfung
und `application/json` bereit:

| Endpoint | Request | Antwort |
|---|---|---|
| `/duo/expansion/needs` | `sol`, `grid{w,h}`, `world{modules,roads}`, `colony_state` | `needs_deficit`, `top_priorities`, `sectors` |
| `/duo/expansion/patch` | `action`, `module_spec`, `rationale` | `module` oder `error` + `suggested_slot` |
| `/duo/expansion/route` | `from_id`, `to_id`, `kind` | BFS-Route über freie Felder |
| `/duo/expansion/commit` | `sol`, `summary` | bestätigte Expansion |

`ModuleSpec` ist auf 32 Zeichen IDs, die Typ-Whitelist und Grid-Grenzen
(160x100) validiert. Patch-Aktionen: `create`, `upgrade`, `move`, `repair`.
Netzwerkarten: `road`, `pipe`, `power`. Antworten enthalten
`dirty_module_ids`, damit der Browser `MODULE_SPRITES.invalidate(id)` auft
und der Sprite-Cache nicht veraltet.

Im Browser werden die Tools über `window.__expansion` und über die
LABDEV-Ops `applyModuleSpec`, `routeNetwork`, `commitSolExpansion`
erreichbar. `ctx.needs` enthält den aktuellen Bedarfsbericht; das Duo soll
darin begründete, messbare Erwartungen formulieren. Das `ModuleSpec`-Objekt
wird erst nachts über den normalen LABDEV-Vertrag aktiviert – die
HTTP-Tools sind nur Vorschläge auf dem Hauptthread, keine Umgehung der
Experimentelle-Forschungsumgebung.

## 17. Architektur-Metapher: Erde als Kontrollzentrum, Mars als Forschungsfeld

Das DUO-Team ist als **Kontrollzentrum auf der Erde** zu verstehen. Es empfängt
Telemetrie und Bedarfslagen, delegiert Arbeit, prüft Ergebnisse und sendet
neue Pläne zurück. Es greift nicht direkt in Privatgespräche der Bewohner ein.

- **Baumöglichkeiten** (`worldbuilder`, `labmod_*.js`, `createDistrict`,
  `registerAsset`) entsprechen Nachschub und Blaupausen aus der Erde. Das DUO
  liefert Pläne, Software und Freigaben – keine kostenlose Materie.
- **Map-Erweiterungen** (`expand_map`, `fitWorldToLayout`, `createDistrict`)
  entsprechen der Erkundung neuer Mars-Regionen. Neue Zonen, Wege, Netze und
  Grafiken machen bisher unzugängliche Bereiche nutzbar.
- **Materielle Knappheit bleibt real**: `scar`, `minR()`, Werkzeugverschleiß,
  Reparaturen und Starship-Lieferungen alle 26 Sols verhindern, dass das DUO
  die Kolonie beliebig mit Ressourcen überhäuft.
- **Bewohner** sind autonome lokale Intelligenzen. Ihre Bedürfnisse entstehen
  vor Ort aus Umwelt, Ressourcen, Werkzeugen, Infrastruktur, Normen und
  Sozialkontakten.
- **Forschungszweck**: RQ1–RQ5 untersuchen genau diese Reaktionen – Umwelt,
  Ressourcen/Bauen, Infrastruktur, Normen/Arbeitsteilung und Selbstentwicklung.

Diese Deutung ist vom Nutzer bestätigt. Ausführliche Fassungen liegen in
`ARES1_ARCHITEKTUR_ERDE_MARS.md`, `ARES1_DUO_WERKZEUGE.md` und
`ARES1_KOMMUNIKATION_BEDUERFNISSE.md`.

## 18. Zustandsbasierte Kolonie-Kommunikation (Update 0002)

Bewohner-Dialoge werden nicht mehr als zufälliger Smalltalk erzeugt, sondern aus
Zustandsabweichungen und Adressaten abgeleitet:

- **Adressaten:** `CONTROL` (Kontrollzentrum / `gov`), `BUILDER_SMITH`
  (`smith`/`fab`), `PEER` (Kollege).
- **QK-Kategorien:** `supply_critical`, `tool_wear`, `builder_upgrade`,
  `module_fault`, `role_shift`, `ration_norm`, `research_prio`,
  `help_solidarity`, `shift_status`.
- **Auslöser:** Werkzeugverschleiß, Modulfehler, Knappheit, Rollen-Engpass,
  Forschungsnorm, Baumeister-Hinweise, Erschöpfung, Rationen, Schichtstatus.
- **Antwortform:** Zustand + Konsequenz + nächste Aktion; Werkzeugbau bleibt an
  6 kg Material und ca. 2 h in der Fabrik gebunden.
- **Vielfalt:** `QUESTION_POOL` (88 Fragen), `ROLE_QUESTIONS` (27 Fragen) und
  rotierende Statusvarianten; `×N`-Gruppierung im Panel bleibt erhalten.
- **LLM-Handover:** `commSchema()` gibt `role`, `badge`, `module`, `tool`,
  `target`, `qk`, `supply`, `norms`, `scarceRole` an die Schnittstelle.

Umsetzung und Verifikation: `ARES1_UPDATE_0002_KOMMUNIKATION.md`.

## 19. Welt-Persistenz (Export / Import / Auto-Snapshot)

Eine geschlossene Experimentelle-Forschungsumgebung verliert ihre Welt nicht: `worldExport()` schreibt
ein versioniertes Format (`ares1-world`, v2) mit Kolonie, Agenten inklusive
laufender Gespräche, Forschung, Experimentelle-Forschungsumgebung²-Modulen und Rohdaten.

- **UI:** `JSON-Export` (Datei), `Welt laden` (Datei-Import), `Snapshot`
  (Browser-Speicher). Beim nächsten Start bietet ein Banner den geladenen
  Snapshot zum Laden oder Verwerfen an.
- **Auto-Save:** `beforeunload`, `visibilitychange` (Tab inaktiv) und ein
  60-Sekunden-Intervall sichern in `localStorage` ( gekürzt auf 600 Events /
  600 Serienpunkte / 120 Samples ).
- **Validierung:** `worldValidate()` prüft Format, Version, Agentenzahl,
  Ressourcen und Seed vor jedem Überschreiben; frühere Exporte ohne
  `format` bleiben als v1 lesbar.
- **Import:** pausiert die Simulation, setzt `resetGlobals()`/`duoReset()`,
  stellt Sets und Gesprächspaare wieder her, baut Canvas/HUD/Logs neu auf und
  verhindert per `labdevInit(true)`, dass nachgeladene Server-Module den
  importierten Stand überschreiben.
- **Debug-API:** `window.__world={export,import,save,load,clear,info}`.

Details und Prüfprotokoll: `ARES1_WELT_PERSISTENZ.md`.
