import math

# Parameter
R = 1.0
ATR = 6.0
Threshold = 5.0

# Berechnung
Puffer = R - (ATR / Threshold)

# Logik
CRISIS = (R <= 0) or (Puffer < 0)

# Assertions
assert Puffer == -0.2, "Puffer-Berechnung ist falsch"
assert CRISIS == True, "Kollaps-Logik ignoriert negativen Puffer"

# Ausgabe
print(f"R={R}, ATR={ATR}, Threshold={Threshold}")
print(f"Puffer={Puffer}")
print(f"CRISIS={CRISIS}")