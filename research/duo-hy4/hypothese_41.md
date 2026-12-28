# Ares1 Entwurf 41
## Ziel & Bereich
Implementierung einer aktiven Krisenmanagement-Logik in duo_server.py für die geschlossene Mars-Kolonie-Sandbox Ares1. Das System muss die thermodynamische Realität (irreversible Entropie, kein externer Energieeinstrom) bei R=1 und ATR=6 berücksichtigen.
## Regel & Mechanik
Regel 'Kritischer Arbeitsdruck': Wenn der berechnete Puffer (R - ATR/Threshold) negativ ist oder Null erreicht, wird automatisch eine Prioritätsreduktion ausgelöst. Die Formel zur Berechnung des neuen ATR-Werts lautet: ATR_neu = R * Threshold. Dies minimiert den Ressourcenverbrauch bis zur Kollapsgrenze, verhindert aber keine Heilung ohne externe Energiezufuhr.
## Test
Testfall: Starten von duo_server.py mit Parametern R=1.0 und ATR=6.0. Erwartetes Ergebnis: Puffer-Wert = 0.0 (Kollapsgrenze erreicht), ATR wird auf 5.0 reduziert, Validierung bestätigt, dass keine Heilungsmöglichkeit existiert.
