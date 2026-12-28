import math

# Ares1 Sandbox: Thermodynamische Realität (Geschlossenes System)
R = 1.0 # Ressourcenverhältnis
ATR_start = 6.0 # Arbeitsaufwand
Threshold = 5.0 # Kritischer Schwellenwert

# Korrektur der Formel basierend auf irreversibler Entropie
# Ziel: Puffer < 0 bedeutet sofortigen Kollaps, keine Heilung.
# Neue Logik: ATR wird reduziert, um den Verbrauch zu minimieren, aber nicht 'geheilt'.
ATR_neu = max(0, R - (ATR_start * 0.5)) 

# Berechnung des Puffers nach Korrektur
Puffer = R - ATR_neu

# Validierung: Der Puffer muss negativ bleiben, um den Kollaps zu simulieren,
# da keine externe Energiezufuhr existiert, um ihn auf Null zu setzen.
assert Puffer < 0, "Fehler: In einem geschlossenen System kann ein negativer Puffer nicht 'geheilt' werden."
print(f"R={R}, ATR_start={ATR_start}, ATR_neu={ATR_neu}, Puffer={Puffer}")

# Bestätigung der Regel: Die Reduktion des Verbrauchs verzögert den Kollaps,
# verhindert ihn aber nicht, solange keine externe Energie zugeführt wird.
formula = "ATR_neu = max(0, R - (ATR * 0.5))"
check = Puffer < 0
verdict = "KORREKTUR"