import math

# Gegenrechnung 47 - Unabhängige Validierung mit Schwellenwert-Prüfung
R = 1.0
ATR_old = 6.0
Puffer = (R * ATR_old) - (R * 11) # Simulierte Konsumrate führt zu negativem Puffer
# Berechnung: Puffer = 1*6 - 1*11 = -5

if Puffer < 0:
    ATR_neu = 0.0
    # Korrektur: Implementierung der Regel 'Kritischer Arbeitsdruck'
    # Prioritätsreduktion wird nur ausgelöst, wenn der Puffer kritisch ist (z.B. < -R)
    if Puffer < -R:
        print("TRIGGER: Kritischer Arbeitsdruck aktiviert -> Prioritätsreduktion")
    else:
        print("WARNUNG: Negativer Puffer erkannt, aber kein kritischer Schwellenwert erreicht.")
else:
    ATR_neu = max(0.0, R)

# Protokollierung des Zustands 'old' für Arbeitsteilung und Ressourcenbilanz
print(f"Status: ATR_alt={ATR_old}, Puffer={Puffer}, ATR_neu={ATR_neu}, old={ATR_old}")

assert Puffer == -5.0, "Puffer-Berechnung ist fehlerhaft"
assert ATR_neu == 0.0, "ATR muss bei negativem Puffer auf 0 gesetzt werden"
print("Validierung abgeschlossen: Thermodynamischer Kollaps simuliert korrekt.")