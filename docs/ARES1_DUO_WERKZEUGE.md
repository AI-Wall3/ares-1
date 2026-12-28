# ARES-1 hy5 · Werkzeuge und Ops des Duo-Teams

Stand: 2026-11-30 · Entwicklung in `ares1_labor_hy5.html/.css/.js` · `ares1_labor_hy4.html` bleibt byte-identische Baseline.

Das Duo-Team hat drei Ebenen, um die Experimentelle-Forschungsumgebung der Bewohner zu bauen, zu verändern und wachsen zu lassen:

## 1. Weltbau-Katalog im Duo-Prompt (`godToolCatalog()`)

- `expand_map` – Karte vergrößern
- `upsert_module` / `continue_build` – Gebäude setzen oder ändern
- `clone_module` – Modul duplizieren
- `move_module` – Modul verschieben / skalieren
- `remove_module` – Modul entfernen
- `recolor_module` – Farbe, Name oder Sprite ändern
- `set_roads` – Wege hinzufügen/entfernen
- `connect_all` – alle Module an einen Hub anbinden
- `set_theme` / `style_preset` – Farben und Stil-Presets
- `add_decor` / `scatter_decor` / `clear_decor` – Dekoration setzen, streuen, löschen
- `paint_terrain` – Terrain-Patches malen
- `define_zone` – Zonen/Areale anlegen
- `build_farm_plot` – Feld mit Beeten und Zaun bauen
- `register_asset` – prozedurale Assets erzeugen
- `restyle_all_god` – Gott-Module mit Sprites versehen

Ausgabeformat: **`worldbuilder`-Block mit JSON-Aktionen**. Diese Aktionen laufen nicht sofort, sondern werden über `godQueue()` / `godDrainQueue()` asynchron eingebaut.

## 2. LABDEV-Experimentelle-Forschungsumgebung² – die eigentliche Selbstentwicklung

Das Duo muss ein **`labmod_*.js`** als geschlossenen Markdown-Codeblock liefern. Erste Zeile im Block: `# FILE: labmod_xyz.js`.

Modulvertrag:

```js
register({
  id: "xyz",
  version: "1",
  hooks: { nightly: nightly, daily: daily },
  panels: []
});
function nightly(ctx) { return { ops: [], directives: [], notes: [], draw: [] }; }
```

Erlaubte **20 Ops**:

- `addModule`, `moveModule`, `resizeModule`, `styleModule`, `removeModule`
- `addRoad`, `removeRoad`
- `addDecor`, `clearDecor`
- `setTheme`, `paintTerrain`, `setNightMood`
- `defineZone`, `createDistrict`, `removeZone`
- `registerAsset`, `setModuleAsset`
- `applyModuleSpec`, `routeNetwork`, `commitSolExpansion`

Erlaubte **Draw-Kommandos**:

- `rect`, `circle`, `line`, `poly`, `text`, `gradient`, `glow`

Besondere Ops:

- `createDistrict` erzeugt neue Bezirke mit verschachtelten Modulen und Straßen.
- `fitWorldToLayout()` vergrößert die Experimentelle-Forschungsumgebung automatisch bis `160×100`.
- `registerAsset` nutzt prozedurale Generatoren: `house`, `tree`, `fence`, `crop`, `path`, `rock`, `beacon`.
- `setModuleAsset` klebt Assets auf Gebäude.
- `applyModuleSpec` setzt `ModuleSpec`-Felder: `type`, `tier`, `elevation`, `hull_style`, `roof_detail`, `palette_id`, `ports`, `build_progress`, `wear`, `status_flag`.
- `routeNetwork` verbindet Module über `road`, `pipe` oder `power`.
- `commitSolExpansion` schreibt einen Sol-Expansions-Commit.

Sicherheits- und Qualitäts-Gatter:

- Ausführung nur im abgesicherten Worker
- kein `fetch`, `DOM`, `importScripts`, `WebSocket`, `indexedDB`
- Farben nur aus dem Token-System
- Ops-Whitelist und Zahlenlimits
- Dry-Run auf geklonter Welt
- World-Hash-Vergleich
- Anti-Stagnation prüft echten Fortschritt
- Aktivierung nur nachts
- Rollback und Persistenzversionen möglich

## 3. Duo-Bauwerkzeuge über den Server (`duo_server.py`)

- `/duo/expansion/needs`
  - liefert Bedarfslücken: `housing`, `food`, `water`, `power`, `tools`, `maintenance`, `social_space`
- `/duo/expansion/patch`
  - `propose_module_patch(action, module_spec, rationale)`
  - Aktionen: `create`, `upgrade`, `reconfigure`
  - prüft Kollisionen und schlägt freie Slots vor
- `/duo/expansion/route`
  - `route_network(from_id, to_id, kind)`
  - BFS-Routing für `road`, `pipe`, `power`
- `/duo/expansion/commit`
  - `commit_sol_expansion(sol, summary)`

Antworten enthalten `dirty_module_ids`; der Browser invalidiert damit `MODULE_SPRITES`.

Zugehörige Browser-Funktionen: `expansionRefresh`, `expansionPropose`, `expansionRoute`, `expansionCommit`, `expansionToolsText()`, `window.__expansion`.

## 4. Kontext- und Analysewerkzeuge

- `godContextForDuo()` liefert aktuelle Welt plus Bewohner-Werte.
- `labdevCtx()` liefert `world`, `resources`, `tokens`, `lessons`, `needs`.
- `expansionToolsText()` erklärt dem Duo die neuen Ops.
- `labdevContext()` injiziert Forschungserbe als Hypothesen.
- Forschungsfragen RQ1–RQ5:
  - RQ1 Umweltbedingungen
  - RQ2 Ressourcen und Bauen
  - RQ3 Infrastruktur
  - RQ4 Normen/Arbeitsteilung
  - RQ5 Selbstentwicklung

## 5. Postkasten-Brücke

`postboxBridge()` macht Vorschläge des Baumeisters zu LABDEV-Entwürfen:

- „Solarmodule“ → Solarbezirk
- „Grün/Gewächshaus“ → Grünbezirk
- „Licht/Wege“ → Lichtbezirk mit Beacons

## Kurzfassung

Das Duo kann mit dem `worldbuilder`-Katalog direkt bauen, mit `labmod_*.js` die Experimentelle-Forschungsumgebung selbst weiterentwickeln, über `/duo/expansion/*` Bedarf prüfen, Module vorschlagen, Netze routen und Commits setzen – und über die Postkasten-Brücke sogar Wünsche der Bewohner in neue Areale übersetzen.
