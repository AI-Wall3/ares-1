# Ares1 Entwurf 8
## Ziel & Bereich
Implementierung der thermodynamischen Realität und Arbeitsteilungsrate (ATR) in modell_8.py für die Mars-Kolonie-Sandbox Ares1. Der Fokus liegt auf der korrekten Erkennung von Krisenursachen durch dynamische Abhängigkeiten zwischen Ressourcenverbrauch und Agenten-Aktionen, um Projekt-Normen für autonome Systeme zu erfüllen.

## Regel & Mechanik
Kollaps-Trigger: Aktiviert sich EXKLUSIV wenn R <= 0 UND ATR > Threshold. In diesem Zustand wird CSI auf 0 gesetzt und KI=None.
KI-Berechnung: Berechnet sich nur wenn CSI > 0 UND ATR > Threshold, sonst None. Formel: KI = CSI * ATR.
Krisenursache: Definiert als ATR-Wert, falls CSI > 0, um die spezifische Ursache für den Ressourcenabfall zu quantifizieren.

## Test
Testfall 1: Kollaps bei R=-5.0 und ATR=0.8 (Threshold=0.5) -> Erwartung: kollaps_aktiv=True, CSI=0.0, KI=None.
Testfall 2: Hoher Verbrauch bei R=5.0 und ATR=2.0 (Threshold=0.5) -> Erwartung: kollaps_aktiv=False, CSI>0, KI=10.0.