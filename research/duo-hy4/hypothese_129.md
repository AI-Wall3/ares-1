# Ares1 Entwurf 129
## Ziel & Bereich
Sichere Ressourcenverteilung in der geschlossenen Mars-Kolonie (Ares1) gemäß Projekt-Auftrag, um Kollaps durch ungenau berechnete Werte zu verhindern.
## Regel & Mechanik
Die Logik prüft exakte Gleichheit mit dem Bedarf für kritische Zustände und tolerierte Abweichungen für Stabilität; alles andere ist operativ.
## Test
`assert check_state(1.0) == 'CRITICAL' and check_state(1.0 + 1e-10) == 'STABLE'`