import math

R = 10
ATR = 8
Threshold = 10
CRISIS = (R <= 0) or (ATR >= Threshold)
assert R > 0 and ATR < Threshold, "Kollaps bei positiven Werten verboten"
print(f"Status: {'KRITISCH' if CRISIS else 'STABIL'} | R={R}, ATR={ATR}")
