# ARES-1 hy5 · Neuer Sandbox-Test bis Sol 10 (nach Fehlerbehebung)

**Datum:** 2026-11-30  
**Stand:** aktuelles `ares1_labor_hy5.html/.css/.js` mit den korrigierten Postkasten-/S1-/Duplikat-Fehlern  
**Besonderheit:** frischer Lauf, **ohne manuelle Nachrichteninjektion** – der LABDEV-Entwurf entstand aus einem natürlichen Postkastenvorschlag der Agenten.  
**Isolation:** Server lief aus `<temp>\sandbox_sol10_v2`; `ares1_labor_hy4.html` blieb unverändert.

---

## 1. Aufbau

| Parameter | Wert |
|---|---|
| Server | `python duo_server.py --port 8089 --dir <temp> --lab-modules --node C:\Program Files\nodejs\node.exe` |
| URL | `http://127.0.0.1:8089/ares1_labor_hy5.html` |
| Seed | 2026 |
| Population | 100 |
| Start | UI `start`, danach `window.__sim.stop()` |
| Vorschub | `window.__sim.advance(9)` in 5-Minuten-Schritten |
| Enduhr | `SOL 10 // 05:50` |
| Konsolenfehler | **0** |

---

## 2. Ergebnis Überblick

| Kennzahl | Wert |
|---|---|
| Kolonisten | 100 |
| Tote | 0 |
| Staatskasse | 1553,75 Cr |
| Policy | Ration 100 % · Forschung 42 % · Steuer 15 % |
| O₂ / Wasser / Nahrung / Material | 48 % / 48 % / 53 % / 44 % |
| Strom | 76 % (Staubsturm f = 0,3974 bis S12) |
| Wissen | 191 |
| Werkzeugabdeckung | 90 % |
| Module / Straßen | 9 / 8 |
| Areale | 1 (`PB1` · Grünbezirk) |
| Welt-Hash | `cc8326f5` (Start `9c4ec3e5`) |
| Karte | 80×45 → **84×45** Felder |
| Canvas | 800×450 → **840×450** (CSS 855 px bei Fit-Zoom) |

---

## 3. LABDEV / Sandbox²

Die Postkasten-Brücke hat im normalen Tageszyklus funktioniert:

- **S2 00:02:** Entwurf `postbox1` aus Anfrage S1  
  _„Mehr Grün im Gewächshaus wäre gut.“_
- **S10:** Aktivierung `postbox1 v1`, Hash `9c4ec3e5 → cc8326f5`
- Zone: `PB1` vom Typ `district`, Name `Grünbezirk`
- Karte wuchs von 80×45 auf 84×45; World-Hash verändert sich damit messbar
- LABDEV am Ende: 0 Entwürfe, 1 aktives Modul, 1 History-Eintrag, kein Fehler
- Digest geladen: 894 Runden, Stagnationsbefund weiterhin hinterlegt

Damit ist der zentrale Zweck „Sandbox entwickelt sich nachts selbst weiter“ in diesem Lauf erstmals ohne manuellen Eingriff sichtbar.

---

## 4. Forschung

| Kennzahl | Wert |
|---|---|
| Research-Samples | 10 (S1–S10) |
| Findings | 10 |
| Fragen | 5 (RQ1–RQ5) |
| Aktive Frage | RQ1 · Umweltbedingungen |
| Baseline | S1 (neu durch `init()`-Sample) |

Beispiel-Finding S10 vs S1:  
`Staub 0.40 · Moral 89 % · Gesundheit 100 % · 100 Kolonisten`  
`Delta Moral +0,05 · Delta Gesundheit 0,00`

**Hinweis:** Die Simulationexports `ares1_seed2026_sol10.csv` enthalten weiterhin S2–S10, weil `series` erst beim Sol-Wechsel schreibt. Die Forschung itself startet jetzt korrekt bei S1.

---

## 5. Logs

`ares1_log_seed2026_sol10.csv`: 3898 Zeilen.

| Kategorie | Anzahl | Anteil |
|---|---:|---:|
| Kommunikation | 3838 | 98,5 % |
| Ereignis | 60 | 1,5 % |

Letzte Ereignisse:
- `S10 00:02 BAUMEISTER → ALLE: Postkasten geleert: 56 Vorschlag/Vorschläge.`
- `S10 00:02 RAT → ALLE: Abstimmung: Rationen normal (3/100), Forschungspriorität 42 %.`

Im Kommunikations-Panel waren 7 Einträge mit `×N` gruppiert; das Roh-Log blieb vollständig (40 Einträge im `#log`, 3898 Zeilen im CSV).

---

## 6. Bekannte offene Punkte

- DUO weiterhin `solved = 0`, `deliveries = 0`, Report leer – kein Ollama/opencode-Backend im Test. Die Endpunkte sind erreichbar.
- `scar.k = fab`, v ≈ 0,44; Material bleibt der relative Engpass.
- Das Panel gruppiert Standardfloskeln, der CSV-Export enthält aber weiterhin jede einzelne Äußerung.

---

## 7. Beilagen

| Datei | Inhalt |
|---|---|
| `ares1_seed2026_sol10.json` | vollständiger Zustandsexport |
| `ares1_log_seed2026_sol10.csv` | 3898 Log-Zeilen |
| `ares1_seed2026_sol10.csv` | Simulations-Zeitreihe S2–S10 |
| `ares1_forschung_S10.json` | 10 Samples S1–S10, 10 Findings, Digest |
| `ares1_sandbox_sol10.png` | Full-Page-Screenshot (985×1261) |
