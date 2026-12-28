# ARES-1 hy6 · Duo-Tool- & Persistenz-Kompatibilität

Stand: 2026-11-30 · Auftrag: *Werkzeuge/Tools des Duo-Teams an Generator und Layout anpassen; Export/Import prüfen.*

## 1. Befund

Die Duo-/LABDEV-Tools kannten nur die alten Spec-Felder (`type`, `tier`, `palette_id`, `assetId` als `proc_house`). Der neue Generator liefert zusätzlich Archetypen wie `research-lab` oder `copper-production`; der Iso-Renderer nutzte bisher nur eine feste ID-Zuordnung. Beim Welt-Import wurde `ISO` nicht wiederhergestellt, und der Export trug noch die alte App-Kennung.

## 2. Anpassungen

### `ares1_labor_hy6.js`
- `worldApi.upsert_module()` übernimmt `generatorType` / `isoType` / `assetId` und `tier`.
- `worldApi.snapshot()` und `moduleSpecOf()` reichen `generatorType`, `tier` und `assetId` an den Server weiter.
- `moduleKind()` erkennt Generator-Typen (research/lab, greenhouse/agri, isru/ore/regolith/ice/propellant/copper, solar/fission/power, workshop/production/factory/fabrication/logistics).
- `expansionPropose()` invalidiert zusätzlich `ISO.sprites`, wenn der Server `dirty_module_ids` meldet.
- `expansionToolsText()` nennt nun `assetId`/`generatorType`, die dynamische Liste `MarsAssetGenerator.types` und Beispiele (`copper-production`, `research-lab`); der LABDEV-Prompt profitiert automatisch.
- `devSanitizeOp()`/`devApplyOp()` akzeptieren und speichern `generatorType`/`isoType` und `tier` bei `addModule` und `applyModuleSpec`.
- Neues `isoSpriteTypeFor(m)`: Priorität `m.generatorType`/`isoType` → `spec` → `assetId` → `moduleKind()`-Mapping → feste Start-IDs. `isoDraw()` nutzt daraus Typ und Tier des Moduls.
- Bugfix im Bewohner-Atlas: die Atlas-Zeile kommt jetzt aus dem Frame (`f.y`), nicht aus `cfg[anim].y`; alle vier Richtungen rendern korrekt.

### `duo_server.py`
- `ModuleSpec` um `asset_id` und `generator_type` erweitert.
- `_as_module_spec()` liest beide Felder (auch die camelCase-Varianten `assetId`, `generatorType`, `isoType`).
- `propose_module_patch()` aktualisiert beide Felder bei `upgrade`/`reconfigure`.

### Persistenz
- `worldExport()` schreibt `app:"ares1_labor_hy6"` und `iso:{on,viewTileWidth,originX,originY}`.
- `worldImport()` stellt den Iso-Zustand wieder her (Toggle-Label/-Klasse, Sprite-Cache), ruft `worldPullFromLayout()` und synchronisiert damit `WORLD.modules` mit dem geladenen Layout.
- `window.__world` enthält jetzt zusätzlich `api:worldApi` für Debug-Prüfungen.

## 3. Verifikation

| Prüfung | Ergebnis |
|---|---|
| `node --check ares1_labor_hy6.js` | OK |
| `python -m py_compile duo_server.py` | OK |
| `python -m unittest tests.check_labdev -v` | **11/11 OK** (neuer Duo-Server-Test) |
| Browser SOL 3 + Iso | 9 Module, 9 Sprites, `iso:{on:true,viewTileWidth:56,originX:-90,originY:-650}` |
| `isoProject(40,22,0)` / `isoPick(414,218)` | `{414,218}` / `{40,22}` (exakt) |
| `expansionPropose("create",{id:"cu1",type:"IND",generatorType:"copper-production",tier:3})` | `{ok:true, module:{generator_type:"copper-production"}, dirty_module_ids:["cu1"]}` |
| Modul per `worldApi.upsert_module` übernommen | 10 Module, `cu1` mit `generatorType` und `tier:3`, gültiges Generator-Sprite (`anchorX:602`) |
| `__world.import(__world.export())` | `{ok:true}`, Iso weiterhin aktiv, Modul `cu1` erhalten, 10 Sprites, `#pz`=`Weiter` |
| Konsolenfehler im finalen Lauf | **0** |

Hinweis: ein Vorschlag ohne `id` wird vom Server korrekt mit `422 Modul-ID ungueltig` abgewiesen; das ist die erwartete Validierung.

Testserver (Port 8094, PID 4948) und Browser-Tab wurden nach der Prüfung geschlossen.
