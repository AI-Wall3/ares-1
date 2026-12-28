# Ares1 Entwurf 14
## Ziel & Bereich
Simulation der thermodynamischen Stabilität in der geschlossenen Mars-Kolonie Ares1 unter Berücksichtigung von Ressourcenverbrauchsrate (R), Arbeitsteilungsrat (ATR) und kritischer Schwellenwerte. Ziel ist die Validierung des Kollaps-Trigger-Mechanismus und der Berechnungsbedingungen für autonome KI-Agenten in Abhängigkeit vom Systemzustand.

## Regel & Mechanik
Kollaps tritt ein, wenn Ressourcenleerstand vorliegt (R<=0) ODER wenn der Arbeitsteilungsrat den kritischen Schwellenwert überschreitet (ATR>=Threshold). Autonome KI-Agents werden nur aktiviert, wenn CSI>0 ist und gleichzeitig kein Kollaps droht. Die 'Krisenursache' wird strikt als Überschreitung von ATR definiert, um falsche Stabilitätswerte zu vermeiden.

## Test
Testfall: R=5, ATR=6, Threshold=2, CSI=2.0. Erwartetes Ergebnis: Collapse=True (da 6>=2), KI=None (da Kollaps aktiviert). Asserts prüfen exakte Übereinstimmung der Logik mit thermodynamischen Gesetzen.

formula="Collapse if R<=0 or ATR>=Threshold; KI only if CSI>0 and not Collapse"