# Ares1 Gegenprüfung 135
## Prüfpunkte
- **Syntaxfehler**: Die Bedingung `else if not is_critical ...` führt dazu, dass alle nicht-kritischen Fälle mit Überschuss oder exaktem Wert als CRITICAL klassifiziert werden, da die Toleranzlogik nur im `if`-Zweig aktiv ist. Dies verletzt die Norm.
- **Normverletzung**: Für kritische Parameter (`is_critical=True`) wird bei `resource > required` der erste Zweig (`if is_critical and resource != required`) ausgeführt und CRITICAL zurückgegeben. Das ist korrekt, aber die Formulierung impliziert fälschlicherweise, dass Mangel auch nicht-kritisch sein kann (was in der Logik durch den ersten Zweig abgedeckt wird), während Überschüsse bei kritischen Parametern ebenfalls CRITICAL sind. Der Hauptfehler liegt in der falschen Struktur der `if/else`-Kette.
- **Ressourcen & Arbeitsteilung**: Die Trennung von 'kritisch' und 'operativ' ist konzeptionell richtig, aber die Implementierung verhindert eine korrekte Zuordnung bei Überschüssen. Eine Toleranzgrenze sollte nur für operative Parameter gelten; kritische Parameter erfordern strikte Gleichheit.
- **Krisen & Schnittstellen**: Die Logik muss sicherstellen, dass `resource > required` bei kritischen Parametern CRITICAL ist (wie in der Hypothese gefordert), aber die aktuelle Formulierung könnte zu Inkonsistenzen führen, wenn nicht alle Fälle explizit abgedeckt sind.

## Urteil
Die Hypothese ist **GEGENHYPOTHESE**, da die Implementierungslogik syntaktisch fehlerhaft ist und die Projekt-Norm 'nur exakte Werte lösen Kollaps' für kritische Parameter nicht korrekt widerspiegelt. Die Toleranzgrenze wird fälschlicherweise auf alle nicht-kritischen Fälle angewendet, anstatt nur auf operative Parameter mit Überschuss oder Mangel zu prüfen.

## Korrektur
Die Logik muss strikt zwischen 'kritisch' und 'operativ' unterscheiden und für kritische Parameter strikte Gleichheit (`==`) erzwingen. Für operative Parameter gilt eine Toleranzgrenze. Die korrekte Struktur ist:
1. Wenn `is_critical` und `resource != required`: CRITICAL (Mangel oder Überschuss).
2. Wenn `not is_critical` und `abs(resource - required) <= tolerance * required`: STABLE.
3. Sonst: CRITICAL (für operative Parameter außerhalb der Toleranz).