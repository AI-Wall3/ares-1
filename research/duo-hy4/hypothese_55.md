# Ares1 Entwurf 55
## Ziel & Bereich
Einheitliche Definition des Zustandsbereichs [-R, 0) für autonome Krisenreaktionen in der Mars-Kolonie-Sandbox, um die Diskrepanz zwischen visueller Darstellung und logischer Prioritätsreduktion zu eliminieren.

## Regel & Mechanik
- **Bereich**: Puffer >= -R UND Puffer < 0 definiert 'Autonome_Krisenreaktion'.
- **Implementierung**: duo_server.py reduziert Priorität für diesen Bereich, start_ares1.ps1 setzt Status auf 'Krise', ares1_labor_hy4.html zeigt Warnung.
- **Grenze**: Puffer < -R definiert 'Thermodynamischer_Kollaps'.

## Test
Simulieren Sie Puffer = -3.0 (bei R=5): Alle drei Systeme müssen 'Autonome_Krisenreaktion' auslösen, ohne Kollaps zu melden.