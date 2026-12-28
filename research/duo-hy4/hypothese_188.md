# Ares1 Entwurf 188
## Ziel & Bereich
Definition der Zustandslogik für Ares1-Ressourcen-Management in der Mars-Kolonie-Sandbox, um physikalische Grenzen und Abstimmungsstabilität zu gewährleisten.
## Regel & Mechanik
Priorität 1: OVERFLOW wenn r < 0 (physikalischer Kollaps)
Priorität 2: STABLE wenn diff == 0 oder abs(diff) <= tolerance
Priorität 3: CRITICAL sonst (Krisenmanagement)
Toleranzkonstante wird als fest definierte Variable im Code gespeichert.
## Test
Testfall (10.0, 0.4) muss STABLE zurückgeben, da die Abweichung exakt der Toleranzgrenze entspricht und nicht überschreitet.