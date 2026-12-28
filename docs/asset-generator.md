# Mars-Asset-Generator

`mars_asset_generator.js` zeichnet isometrische Gebäude und Wege als Canvas-Sprites. Er braucht keine weiteren Dateien, kein Framework und keinen Build-Schritt. Gleiche Angaben und gleicher Seed ergeben im selben Browser dasselbe Bild.

## Ausprobieren

`asset_preview.html` im Browser öffnen. Dort Typ, Seed, Rastergröße und Ausbaustufe wählen und das Ergebnis als PNG laden.

## Im eigenen Spiel

```html
<canvas id="map" width="800" height="600"></canvas>
<script src="mars_asset_generator.js"></script>
<script>
const api = globalThis.MarsAssetGenerator;
const sprite = api.generateModuleSprite({
  type: "research-lab",
  seed: "mein-spiel:lab-1",
  width: 5,
  height: 5,
  tier: 3,
  pixelsPerTile: 128,
  palette: "mars"
});

// Der Anker ist die Mitte der Grundfläche auf Bodenhöhe.
const ctx = document.getElementById("map").getContext("2d");
ctx.drawImage(sprite.canvas, 400 - sprite.anchorX, 380 - sprite.anchorY);
</script>
```

Sprites aufheben und nur neu erzeugen, wenn sich die Angaben ändern.

| Angabe | Werte |
|---|---|
| `type` | 31 eingebaute Typen, siehe `api.listArchetypes()` oder `archetypen.json` |
| `seed` | Text oder Zahl |
| `width`, `height` | 1 bis 24 Rasterfelder |
| `tier` | 1 bis 3 |
| `pixelsPerTile` | 64 bis 384, Breite einer Bodenraute |
| `palette` | `mars`, `frost`, `basalt` oder eigene Farben, zum Beispiel `{ accent: "#488d88" }` |
| `hull_style` | `auto`, `ceramic`, `metal`, `industrial` |
| `roof_detail` | `auto`, `minimal`, `utility`, `solar` |

Die Ausgabe ist auf 8.192 Pixel pro Seite und 24 Millionen Pixel begrenzt.

## Rasterposition auf dem Bildschirm

Für die Rautenbreite `T`:

```js
const screenX = originX + (x - y) * T / 2;
const screenY = originY + (x + y) * T / 4;
```

Für ein Gebäude die Mitte der Grundfläche einsetzen, also `x + width / 2` und `y + height / 2`. Zuerst den Boden zeichnen, danach Gebäude von hinten nach vorn.

## Eigene Gebäude

```js
const recipe = await (await fetch("blueprints/kupferaufbereitung.json")).json();
api.registerBlueprint(recipe);
const copper = api.generateModuleSprite({ type: recipe.id, width: 5, height: 5, tier: 3 });
const png = await api.toPNG(copper);   // Blob, transparentes PNG
```

`fetch` braucht einen lokalen Webserver, zum Beispiel `python -m http.server`. `api.getBlueprint(id)` liefert ein vorhandenes Rezept als Vorlage. Die Felder sind am Anfang von `mars_asset_generator.js` beschrieben.

## Bewohner

`mars_citizen_sprites.png` enthält Figuren in vier Richtungen mit Stand-, Roll- und Schub-Animation, je Bild 128 × 144 Pixel. Der Bodenpunkt liegt bei (64, 132). Alle Rechtecke stehen in `mars_citizen_sprites.json`.

## Lizenz

Der Generator steht unter Apache-2.0. Erzeugte Bilder darfst du frei verwenden, auch kommerziell und ohne Namensnennung. Die Bewohner-Sprites stehen unter CC BY 4.0, dort ist die Nennung „ARES-1, AI-Wall3“ nötig.
