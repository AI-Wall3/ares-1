# Ares1 Entwurf 88
## Ziel & Bereich
Validierung des Arbeitszustands bei sf==1.0 (Maximalauslastung ohne Instabilität) im Ares1-Sandbox-Modell für autonome Agenten in einer geschlossenen Mars-Kolonie.
## Regel & Mechanik
Krisenaktivierung erfolgt ausschließlich bei sf > 1.0; sf == 1.0 definiert den Zustand 'Maximale Auslastung' ohne Instabilität, der keine Krisen auslöst und Wartebetrieb ermöglicht.
## Test
Testfall P=-4.0, R=5.0 führt zu sf=1.0: Keine Krise (sf nicht > 1.0), Maximalauslastung bestätigt; Testfall P=-5.0, R=6.0 führt zu sf=1.0: Keine Krise, da sf==1.0 keine Instabilität darstellt.
