# Ares1 Entwurf 10
## Ziel & Bereich
Integration der thermodynamischen Realität und Arbeitsteilungsrate (ATR) in die Ares1-Sandbox für autonome Agenten in einer geschlossenen Mars-Kolonie. Fokus auf Ressourcenmanagement, Krisendetektion und Ursachenanalyse gemäß Projekt-Normen.

## Regel & Mechanik
Kollaps-Trigger: Aktiviert sich bei R<=0 ODER (R>0 UND ATR>=Threshold). KI berechnet sich nur wenn CSI>0 UND kein Kollaps droht. Krisenursache definiert als ATR nur wenn CSI>0, um künstliche Werte zu vermeiden.

## Test
Testfall 1: Bei R=5, ATR=4 (>=3) muss Kollaps=True sein. Testfall 2: Bei R=10, ATR=2 (<3) und CSI=5 muss KI=10.0 berechnet werden.