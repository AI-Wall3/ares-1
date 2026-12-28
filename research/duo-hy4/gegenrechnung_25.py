import math

# Szenario A: Kritische Ressourcennotwendigkeit (Kollaps bei R=0)
R_A = 0
ATR_A = 5
Threshold_A = 10
CRISIS_A = (R_A <= 0) or (ATR_A >= Threshold_A)
assert CRISIS_A == True, "Fehler: Bei R=0 muss Kollaxis eintritt"
print(f"Szenario A: Status={'KRITISCH' if CRISIS_A else 'STABIL'} | R={R_A}, ATR={ATR_A}")

# Szenario B: Hohe Arbeitsteilung (Kollaps bei ATR>=Threshold)
R_B = 15
ATR_B = 10
Threshold_B = 10
CRISIS_B = (R_B <= 0) or (ATR_B >= Threshold_B)
assert CRISIS_B == True, "Fehler: Bei ATR=10 muss Kollaxis eintritt"
print(f"Szenario B: Status={'KRITISCH' if CRISIS_B else 'STABIL'} | R={R_B}, ATR={ATR_B}")

# Szenario C: Stabile Kolonie (Kein Kollaps)
R_C = 10
ATR_C = 8
Threshold_C = 10
CRISIS_C = (R_C <= 0) or (ATR_C >= Threshold_C)
assert CRISIS_C == False, "Fehler: Bei R=10/ATR=8 muss System stabil sein"
print(f"Szenario C: Status={'KRITISCH' if CRISIS_C else 'STABIL'} | R={R_C}, ATR={ATR_C}")
