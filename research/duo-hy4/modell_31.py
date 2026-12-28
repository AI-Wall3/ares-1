import math

# Ares1 Sandbox: Kritische Massenerhaltung & Arbeitslast-Grenze
# Regel: Kollaps nur bei R<=0 UND ATR>=Threshold
R = 1.0
ATR = 6.0
Threshold = 5.0

CRISIS = (R <= 0) and (ATR >= Threshold)

assert R > 0, "Ressourcenverlust ist Voraussetzung für Kollaps"
assert CRISIS == False, "Testfall (R=1, ATR=6) muss stabil sein"

print(f"Status: {'KOLLAPS' if CRISIS else 'STABIL'} | R={R} | ATR={ATR}")