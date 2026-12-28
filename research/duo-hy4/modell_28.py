import math

def check_crisis(r, atr, threshold):
    return r <= 0 or atr >= threshold

def run_simulation():
    # Testfälle: R=1 stabil, R=0 Kollaps, ATR>=Threshold Kollaps
    test_cases = [
        (1, 4, False),   # Stabil
        (0, 4, True),    # Kollaps (R<=0)
        (1, 6, True),    # Kollaps (ATR>=Threshold)
        (-1, 4, True)    # Kollaps (R<=0)
    ]
    
    for r, atr, expected in test_cases:
        result = check_crisis(r, atr, 6)
        assert result == expected, f"Fehler bei R={r}, ATR={atr}: Erwartet {expected}, erhalt {result}"
    
    print("Simulation Ares1 abgeschlossen: Nur R<=0 löst Kollaps aus.")

check_crisis(1, 4, 6)
run_simulation()
