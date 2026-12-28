# ARES-1 HY6 · Isometrische Experimentelle-Forschungsumgebung

## Start und Bedienung

`start_ares1.ps1` startet die lokalen Dienste und öffnet `ares1_labor_hy6.html`. Die Karte startet in der Isometrie und passt sich an die Fenstergröße an. Ziehen verschiebt die Karte. Mausrad und `−`/`+` zoomen. **Einpassen** zeigt das gesamte Gelände, **1:1** setzt den Zoom auf 100 Prozent. Ein Klick auf einen Bewohner wählt ihn aus.

HY5-Spielstände lassen sich über den JSON-Import laden. HY6 speichert zusätzlich die Kameraposition und den Zoom. Die Laborsteuerung **Pause** hält die Simulation und die Bewegungsanimation an.

## Kartenraster und Bewohner

- `x` und `y` sind die logischen Koordinaten der Simulation. Für eine Bildschirmbreite `T` pro Kachel verschiebt sich eine Position relativ zum Kamerazentrum horizontal um `(x − y) × T/2` und vertikal um `(x + y) × T/4 − z × T/2`. Boden, Wege und Module verwenden diese Projektion gemeinsam.
- Die Gebäudesprites werden mit 64 Quellpixeln pro Rasterkachel erzeugt. Der Renderer verwendet den Anker aus dem Generator und skaliert das Sprite entsprechend dem Zoom.
- Der Bewohneratlas ist 640 × 576 Pixel groß. Ein Frame misst 128 × 144 Pixel, sein Bodenanker liegt bei (64, 132). Die Frame-Koordinaten in `mars_citizen_sprites.json` sind Pixelkoordinaten auf dem Atlas. Bewegungsrichtung und Animation folgen der tatsächlichen Verschiebung des Bewohners.

## Bauen mit Duo und LABDEV

`type` bezeichnet die Simulationskategorie und `generatorType` den registrierten Grafik-Archetyp. Ein Kupferwerk kann zum Beispiel `type: "IND"`, `generatorType: "copper-production"`, `width: 5`, `height: 5` und `tier: 3` verwenden.

- Duo prüft Vorschläge und Routen über `/duo/expansion/patch` und `/duo/expansion/route`. Der Commit spielt die Warteschlange in Reihenfolge ab und überträgt die freigegebenen Änderungen auf die Karte. Ein geänderter Ausgangszustand erfordert einen neuen Vorschlag.
- LABDEV-Worker lesen die registrierten Rezepte aus `ctx.generatorTypes`. Sie geben `addModule`, `applyModuleSpec`, `routeNetwork` und bei Bedarf `commitSolExpansion` als Operationen zurück. Eine grafische Aufwertung eines vorhandenen Gebäudes kann als eigener Nachtentwurf aktiviert und zurückgerollt werden.

## Verifikation

Im lokalen Browser geprüft wurden Bewohnerbewegung und Atlasgrenzen, Pause, Kamera, Bewohnerwahl, HY5-Import, HY6-Export und -Import, PNG-Export sowie Duo-Bau und LABDEV-Nachtaktivierung mit lokalen Testdaten.
