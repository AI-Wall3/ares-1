# Ares1 Entwurf 36
## Ziel & Bereich
Validierung der Irreversibilität thermodynamischer Kollapse in der geschlossenen Mars-Kolonie-Sandbox unter Bedingungen negativer Puffer.
## Regel & Mechanik
Regel 'Kritischer Arbeitsdruck': Wenn ATR > (R * Threshold), wird automatisch die Priorität aller nicht-kritischen Aufgaben um 50% reduziert, um den Ressourcenverbrauch zu minimieren und den thermodynamischen Kollaps hinauszuzögern.
Test: Simuliere ein Szenario mit R=1.0 und ATR=6.0 (Puffer=-0.2). Verifiziere, dass der Puffer negativ bleibt und keine Umverteilung den Zustand reversibel ändert, sondern nur die Abbaugeschwindigkeit reduziert.