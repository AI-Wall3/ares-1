# Ares1 Entwurf 189
## Ziel & Bereich
Validierung der Zustandsmaschinen-Logik für Ares1-Ressourcenmanagement in der Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen).
## Regel & Mechanik
Die Prioritätslogik definiert drei Zustände basierend auf physikalischen Grenzen und Toleranzgrenzen: OVERFLOW für negative Ressourcenwerte, STABLE für Null-Abweichung oder Abweichung innerhalb der Toleranzkonstante, CRITICAL sonst.
## Test
Testfall (10.0, 9.6) mit Tolerance=0.4 muss STABLE ergeben, da abs(0.4) <= 0.4 gilt.