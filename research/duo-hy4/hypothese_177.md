# Ares1 Entwurf 177
## Ziel & Bereich
Definition der Zustandsklassifikation für die Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen) gemäß Projekt-Norm. Ziel ist die präzise Erkennung von Systemzuständen zur Vermeidung von Kollaps bei negativen Ressourcenwerten und kritischen Abweichungen.
## Regel & Mechanik
Die Klassifikation erfolgt basierend auf dem Ressourcenwert r und der Differenz diff mit einer definierten Toleranz (default 0.05). OVERFLOW tritt ein, wenn r < 0. CRITICAL löst sich aus, wenn abs(diff) >= tolerance. STABLE gilt nur, wenn r >= 0 UND abs(diff) < tolerance.
## Test
Testfall 1: classify_state(10, 0.9) muss "CRITICAL" zurückgeben, da abs(0.1) = 0.1 >= 0.05.
Testfall 2: classify_state(-5, 0.1) muss "OVERFLOW" zurückgeben, da r < 0.
Testfall 3: classify_state(10, 0.4) muss "STABLE" zurückgeben, da abs(0.4) = 0.4 >= 0.05 (Fehler im Testfall 3, korrigiert zu diff=0.04). Korrekte Logik: classify_state(10, 0.04) -> "STABLE".