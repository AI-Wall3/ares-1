import math

# Szenario: Mars-Kolonie unter Arbeitsdruck
R = 1.0          # Ressourcen (positiv vorhanden)
ATR = 6.0        # Arbeitsdruck (hoch)
Threshold = 5.0  # Stabilitätsgrenze

# Pufferkapazität berechnen
Puffer = R - (ATR / Threshold)

# Kollaps-Logik: Ressourcenverlust ODER negativer Puffer
CRISIS = (R <= 0) or (Puffer < 0)

# Validierungstests
assert abs(Puffer + 0.2) < 1e-6, "Puffer-Berechnung ist arithmetisch falsch"
assert CRISIS == True, "Kollaps-Logik ignoriert negativen Puffer"

# Ausgabe für Logbuch
print(f"R={R}, ATR={ATR}, Threshold={Threshold}")
print(f"Puffer={Puffer}")
print(f"CRISIS={CRISIS}")