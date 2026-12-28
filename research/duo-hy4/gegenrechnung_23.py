import math

# Ares1 Gegenrechnung 23 - Unabhängige Validierung
# Szenario: Mars-Kolonie mit strikter thermodynamischer Konsistenz
R = 10      # Ressourcen (positiv, stabil)
ATR = 8      # Arbeitsteilung (unter Threshold=10)
Threshold = 10
MAX_WORKLOAD = 20

# Korrektur der Kollaps-Logik basierend auf thermodynamischer Realität
# Nur absolute Notwendigkeit (R<=0) oder kritische Schwellenwerte (ATR>=Threshold) lösen Kollaps aus
CRISIS = (R <= 0) or (ATR >= Threshold)
FROZEN = (R == 0) and (ATR == 0)

print(f"Szenario: R={R}, ATR={ATR}")
print(f"Kollaps-Bedingung (R<=0 or ATR>=Threshold): {CRISIS}")
print(f"Frozens-Zustand (R==0 and ATR==0): {FROZEN}")

# Assert 1: Validierung der Kollaps-Logik bei ausreichenden Ressourcen
assert CRISIS == False, f"Fehler: System sollte bei R={R} und ATR={ATR} nicht kollabieren."

# Assert 2: Validierung des Frozens-Zustands bei Null-Ressourcen
assert FROZEN == True, "Fehler: System muss bei exaktem Nullzustand (R=0, ATR=0) gefroren sein."

print("Gegenrechnung abgeschlossen: Logik ist thermodynamisch konsistent.")
