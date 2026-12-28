# Ares1 Entwurf 2
## Ziel & Bereich
Entwicklung einer vollständigen Sandbox-Simulation für die geschlossene Mars-Kolonie Ares1. Das System integriert Ressourcenmanagement (CSI), Arbeitsteilung (Workload_Balance) und Krisenablauf in einem zyklischen Prozess, der durch start_ares1.ps1 gesteuert wird und visuell über ares1_labor_hy4.html dargestellt wird.

## Regel & Mechanik
1. **Ressourcen-Indikator (CSI)**: CSI(t) = (R(t)/D(t))*100. Status ist 'CRITICAL_ALERT', wenn CSI < 20 ODER CSI > 150, sonst 'NORMAL_OPERATION'.
2. **Arbeitslast-Balance**: Workload_Balance = |Agent_A_Load - Agent_B_Load| / Total_Load. Wert > 0.3 löst einen automatischen Rebalancing-Call aus.
3. **Krisenlogik**: Bei CSI-Kritikalität wird der Zustand in 'EMERGENCY_MODE' gesetzt, was Prioritäten für Arbeitsteilung ändert (Priorität: Überleben > Effizienz).

## Test
1. Simuliere 5 Tage mit sinkendem R und steigendem D; prüfe, ob CSI ab Tag 3 auf CRITICAL_ALERT wechselt.
2. Setze Agent_A_Load auf 90% und Agent_B_Load auf 10%; prüfe, ob Workload_Balance > 0.3 den Rebalancing-Trigger löst.