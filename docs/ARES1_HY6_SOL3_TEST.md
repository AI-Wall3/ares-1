# ARES-1 hy6 · Testlauf bis SOL 3

Stand: 2026-11-30 · Auftrag: `Testlauf bis SOL 3`
Umgebung: frische Kopie in `<temp>\experimentelle-forschungsumgebung_hy6_sol3`,
Server `duo_server.py --port 8093 --dir experimentelle-forschungsumgebung_hy6_sol3 --lab-modules`.

## Ablauf

1. Seite `ares1_labor_hy6.html` geöffnet, `start` geklickt.
2. Simulation angehalten und mit `window.__sim.advance(2)` zwei volle Sol durchlaufen.
3. Metriken aus `window.__world.export()`, `window.__research.state`, `window.__labdev.state` gelesen.
4. Iso-Ansicht über `#isoToggle` aktiviert und Projektion/Roundtrip geprüft.

## Ergebnis

| Kennzahl | Wert bei SOL 3 // 05:50 |
|---|---|
| Sol / Simulationsminute | 3 / 3314 |
| Kolonisten / Tote | 100 / 0 (nicht ausgestorben) |
| Energie / Gesundheit (Ø) | 87,6 % / 100 % |
| Moral (Ø) | 93,7 % |
| Werkzeugabdeckung | 89 % |
| Ressourcen O₂ / H₂O / Nahrung / Material | 1607,5 / 956,9 / 4815,3 / 571,1 |
| Wissen | 21,8 |
| Strom | 100 % |
| Staatskasse | 579,83 Cr |
| Zeitreihen-Punkte | 2 |
| Forschung Samples / Findings | 3 / 3 (S1–S3) |
| Ereignisse gesamt / Kommunikation | 869 / 834 |
| LABDEV | aktiv, 1 Entwurf (aus Postkasten), 0 aktiv |
| Generator-Typen | 32 (31 eingebaut + `copper-production`) |

Auszug Kommunikation (letzte Zeilen):

- `Maya Rao → Baumeister: Ein paar Solarmodule mehr würden helfen.`
- `Vorschlag ist erfasst. Sobald die laufende Reparatur durch ist, prüfen wir Materialbedarf und Baufolge.`
- `Kontrollzentrum, bitte um kurzen Gesamtlagebericht zu Versorgung, Modulstatus und aktiven Normen.`

Damit greifen die Update-0002-Adressaten (`CONTROL`, `BUILDER_SMITH`, `PEER`) und die
Postkasten-Brücke auch im hy6-Lauf.

## Iso-Ansicht nach dem Lauf

| Prüfung | Ergebnis |
|---|---|
| `ISO.on` nach Toggle | `true` |
| `viewTileWidth` | 56 px (Startansicht) |
| Generator-Sprites im Cache | 8 |
| Bewohner-Atlas geladen | ja (`ready=true`) |
| `isoProject(40,22,0)` | `{x:414, y:218}` |
| `isoPick(414,218)` | `{x:40, y:22}` (exakter Roundtrip) |
| Button-Label | `Top-Down` |
| Canvas | 800 px breit, 800×450 Pixel |

## Bewertung

- Kolonie stabil: keine Todesfälle, Moral und Versorgung hoch, Forschung und Werkzeugbau laufen.
- Kommunikation vielfältig und adressatenbezogen; keine Flut identischer Sätze in den letzten Zeilen.
- LABDEV nahm den Postkasten-Vorschlag natürlich auf (1 Entwurf, noch nicht deployt).
- Iso-Renderer und Citizen-Atlas funktionieren nach dem Simulationslauf ohne Verlust der Projektion.
- **0 Konsolenfehler.**

Server und Browser-Tab wurden nach dem Lauf geschlossen.
