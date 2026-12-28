"""Verdichtet das ARES-1-Forschungserbe zu einem kleinen Duo-Kontext.

Liest forschung_log.md (append-only, 961 Runden), formeln.md und die
 Gegenprüfungen/Nachrechnungen. Es wird bewusst KEIN Volltext importiert:
 nur Zykluszahlen, wiederkehrende Themen und Invarianten als Hypothesen.
Ausgabe: duo_context_digest.json (~2-4 KB, deterministisch).
"""
from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from pathlib import Path

LOG_RE = re.compile(
    r"^-\s*\[r(\d+)\]\s*\[([^\]]+)\]\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*(.*)$"
)
FORMEL_RE = re.compile(r"^##\s+r(\d+)\s*·.*?·\s*([^`\n]+)$")

THEMEN = {
    "Krisen-Schwelle CSI": r"\bCSI\b|Schwellen?wert|CRITICAL|\b20\s*%|\b150\s*%",
    "Ressourcenabbau": r"R_abbau|Abbau_Rate|abbau|Verbrauch|Erschöpfung|Ressourcen",
    "Arbeitsteilung": r"Arbeitsteilung|Rollenteilung|Spezialisierung|Schichtbetrieb",
    "individuelle Kompensation": r"Kompensation|ausgleich|individuell|Ungleichheit|Gini|Solidarität",
    "geschlossenes System": r"geschlossen|Kreislauf|thermodynam|Sauerstoff|\bO2\b|Energie",
    "Konflikt und Kooperation": r"Konflikt|Kooperation|Teilen|Disziplin|Normen",
    "Validierung": r"test|validier|überprüf|widerleg|gegenrechnung|nachrechnung",
    "Umwelt und Wetter": r"Staubsturm|Wetter|\bSol\b|Strahlung|Temperatur",
}

URTEILE = {
    "akzeptiert": r"akzeptiert|bestätigt|stimmt|einverstanden",
    "widerlegt": r"falsch|inkonsistent|widerlegt|abgelehnt|unzulässig|fehlerhaft",
    "präzisiert": r"präzis|ergänz|erweitert|korrigiert",
}

INVARIANTEN = [
    ("CSI-Krisenband", r"\b20\b|\b150\b|CSI", "CSI unter 20 oder über 150 gilt als kritisch; Schwellen sind hypothetisch und am Weltzustand zu prüfen."),
    ("Zeitabhängiger Abbau", r"abbau|R_abbau|Abbau_Rate", "Ressourcenabbau ist zeit- und populabhängig; statische Quoten greifen zu kurz."),
    ("Arbeitsteilung", r"Arbeitsteilung|Schicht", "Arbeitsteilung und Schichtbetrieb tragen die Versorgung; ohne Rollenwechsel entsteht Engpass."),
    ("Individuelle Kompensation", r"Kompensation|Gini|Ungleichheit|Solidarität", "Individuelle Kompensation dämpft Ungleichheit; Wirkung ist Hypothese, kein gemessener Fakt."),
    ("Geschlossene Bilanz", r"geschlossen|Kreislauf|O2|Sauerstoff", "Die Kolonie ist ein geschlossenes System: O2, Wasser, Nahrung und Material gemeinsam bilanzieren."),
]

MAX_ZEILE = 2000  # formeln.md enthält eine vollständige HTML-Kopie – überspringen


def sichere_zeilen(pfad: Path):
    try:
        with pfad.open("r", encoding="utf-8", errors="replace") as fh:
            for zeile in fh:
                if len(zeile) <= MAX_ZEILE:
                    yield zeile.rstrip("\n")
    except OSError:
        return


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dir", default=".", help="Verzeichnis mit forschung_log.md / formeln.md")
    ap.add_argument("--out", default="duo_context_digest.json")
    a = ap.parse_args()
    root = Path(a.dir)

    rounds: list[int] = []
    tags: Counter[str] = Counter()
    dateien: Counter[str] = Counter()
    texts: list[str] = []
    for zeile in sichere_zeilen(root / "forschung_log.md"):
        m = LOG_RE.match(zeile)
        if not m:
            continue
        rounds.append(int(m.group(1)))
        tags[m.group(2)] += 1
        dateien[m.group(4).strip()] += 1
        texts.append(m.group(5))

    themen: Counter[str] = Counter()
    for name, pat in THEMEN.items():
        for text in texts:
            if re.search(pat, text, re.I):
                themen[name] += 1
    formeln = []
    for zeile in sichere_zeilen(root / "formeln.md"):
        formeln.append(zeile)
        m = FORMEL_RE.match(zeile)
        if m:
            for name, pat in THEMEN.items():
                if re.search(pat, zeile, re.I):
                    themen[name] += 1

    urteile: Counter[str] = Counter()
    for zeile in sichere_zeilen(root / "forschung_log.md"):
        if not LOG_RE.match(zeile):
            continue
        for key, pat in URTEILE.items():
            if re.search(pat, zeile, re.I):
                urteile[key] += 1

    invariants = []
    for name, pat, satz in INVARIANTEN:
        treffer = sum(1 for t in texts + formeln if re.search(pat, t, re.I))
        if treffer:
            invariants.append({"name": name, "treffer": treffer, "hypothese": satz})

    top_themen = [{"thema": k, "treffer": v} for k, v in themen.most_common(5)]
    lessons = [inv["hypothese"] for inv in invariants[:5]]
    if not lessons:
        lessons = ["Forschungserbe nicht auswertbar – Hypothesen am Weltzustand prüfen."]

    digest = {
        "zweck": "Forschungserbe als Hypothesen für LABDEV/DUO – keine Fakten, am Weltzustand prüfen",
        "stand": {"runden": len(rounds), "letzte_runde": max(rounds) if rounds else 0},
        "phasen": dict(tags.most_common()),
        "artefakte": {
            "hypothesen": sum(v for k, v in dateien.items() if k.startswith("hypothese")),
            "gegenpruefungen": sum(v for k, v in dateien.items() if k.startswith("gegenpruefung")),
            "modelle": sum(v for k, v in dateien.items() if k.startswith("modell")),
            "gegenrechnungen": sum(v for k, v in dateien.items() if k.startswith("gegenrechnung")),
        },
        "urteile": dict(urteile.most_common()),
        "top_themen": top_themen,
        "invarianten": invariants[:5],
        "lessons": lessons,
        "stagnation": {
            "befund": "Forschung produziert Formeln, aber seit runde 9 keine neue Labor-Version",
            "lab_versionen": 9,
            "hinweis": "LABDEV soll echten Fortschritt (Areal/Asset/Hash) liefern, nicht nur neue Formeln",
        },
        "fakten": False,
        "hypothesen": True,
    }
    out = root / a.out
    out.write_text(json.dumps(digest, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{out}: {out.stat().st_size} B, {len(rounds)} Runden, {len(lessons)} Lessons")


if __name__ == "__main__":
    main()
