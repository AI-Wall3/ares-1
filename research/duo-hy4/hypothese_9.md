# Ares1 Entwurf 9
## Ziel & Bereich
Integrierte thermodynamische Realität und Arbeitsteilungsrate (ATR) in die Ares1-Sandbox für autonome Agenten in der Mars-Kolonie. Die Simulation muss Ressourcenabfall, Krisenursachen und Stabilitätskennzahlen korrekt abbilden, um Projekt-Normen für autonome Systeme zu erfüllen.

## Regel & Mechanik
**Kollaps-Trigger:** Aktiviert sich bei R<=0 ODER (R>0 UND ATR>Threshold).
**KI-Berechnung:** Nur erlaubt wenn CSI>0 UND ATR<=Threshold, sonst None.
**Krisenursache:** Definiert als ATR nur wenn CSI>0.

## Test
Testfall: R=5.0, ATR=2.0 (hoher Verbrauch), CSI=3.0, Threshold=1.5.
Erwartung: Kollaps aktiv=True, KI=None, Krisenursache=ATR.