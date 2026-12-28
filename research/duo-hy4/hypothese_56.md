# Ares1 Entwurf 56
## Ziel & Bereich
Einheitliche Definition der Zustände für die geschlossene Mars-Kolonie-Sandbox Ares1, um den Zustandssplitter zwischen Server, Skript und UI zu eliminieren.
## Regel & Mechanik
Der Bereich [-R, 0) definiert 'AUTONOME_KRISE' (Prioritätsreduktion, Status-Setzung, Warnung), während Puffer < -R 'KOLLAPS' auslöst. Die Logik muss in allen drei Komponenten identisch sein.
## Test
Puffer = -3.0 bei R=5: Alle Systeme müssen 'AUTONOME_KRISE' melden, keine Komponente darf 'KOLLAPS' oder 'STABIL' anzeigen.