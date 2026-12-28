import math

def check_crisis(r, atr, threshold):
    return (r <= 0) or (atr >= threshold)

def simulate_ares1(r, atr, threshold=10):
    crisis = check_crisis(r, atr, threshold)
    if r < 0:
        print(f"KOLLAPS: Ressourcen {r} sind unter Null.")
    elif atr >= threshold:
        print(f"KOLLAPS: Arbeitsteilung {atr} überschreitet Schwellenwert {threshold}.")
    else:
        print(f"STABIL: Ressourcen {r}, Arbeitsteilung {atr}.")

# Testfälle gemäß thermodynamischer Konsistenz
simulate_ares1(0, 5, 10)   # R=0 -> KOLLAPS (Grenze)
simulate_ares1(-1, 5, 10) # R<0 -> KOLLAPS
simulate_ares1(10, 10, 10)# ATR>=Threshold -> KOLLAPS
simulate_ares1(10, 9, 10) # Stabil
simulate_ares1(3, 5, 10)  # Stabil (keine falschen Krisen)

# Assertions zur Validierung
assert check_crisis(0, 5, 10) == True, "R=0 muss KOLLAPS auslösen"
assert check_crisis(10, 10, 10) == True, "ATR>=Threshold muss KOLLAPS auslösen"
assert check_crisis(3, 5, 10) == False, "R>0 und ATR<threshold muss STABIL sein"

# Zusätzliche Grenzfälle für thermodynamische Konsistenz
assert check_crisis(-5, 5, 10) == True, "Negativ Ressourcen -> KOLLAPS"
assert check_crisis(10, 10, 10) == True, "ATR gleich Threshold -> KOLLAPS"
assert check_crisis(10, 9, 10) == False, "ATR unter Threshold -> STABIL"
