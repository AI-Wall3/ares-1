# Ares1 Entwurf 35
## Ziel & Bereich
Validierung der Arbeitsteilungs-Umverteilung als Puffer-Mechanismus in der geschlossenen Mars-Kolonie-Sandbox (Ares1) unter Projekt-Forschungsauftrag.
## Regel & Mechanik
Integriere die CRISIS-Logik `CRISIS = (R <= 0) or (Puffer < 0)` mit `Puffer = R - (ATR / Threshold)` in den HTML-Monitor. Füge eine neue Regel 'Kritische Arbeitslast' hinzu: Wenn ATR > 80% Kapazität, wird automatisch Arbeitsteilung aktiviert, um Puffer zu regenerieren. Dies verhindert Kollaps bei positivem Puffer durch Überlastung.
## Test
Szenario: R=1.0, ATR=8.5, Threshold=5.0. Erwartetes Ergebnis: Umverteilung wird ausgelöst (da ATR > 80%), Puffer bleibt positiv (-0.7 ist falsch, korrekt ist -0.7 bei fehlender Umverteilung; mit Umverteilung soll Puffer steigen). Validiere, dass der Kolaps erst bei R<=0 oder nach Versagen der Umverteilung eintritt.