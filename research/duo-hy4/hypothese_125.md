# Ares1 Entwurf 125
## Ziel & Bereich
Definition des kritischen Arbeitslast-Grenzwerts für die Mars-Kolonie-Sandbox, um physikalische Rundungsfehler als Systemkollaps zu interpretieren und numerische Stabilität bei exakten Werten zu garantieren.
## Regel & Mechanik
Priorität 1: `workload == CRITICAL_LIMIT` (exakt) -> STABLE; Priorität 2: `abs(workload - CRITICAL_LIMIT) < TOLERANCE` (Abweichung) -> COLLAPSE; sonst OPERATIONAL.
## Test
Testfall: Agent mit Last 1.0 muss 'STABLE' zurückgeben, Agent mit Last 1.0+1e-10 muss 'COLLAPSE' auslösen.