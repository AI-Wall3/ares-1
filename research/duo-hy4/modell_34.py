import math

# Ares1-Sandbox: Thermodynamischer Kollaps-Monitor
CONSTANTS = {
    "R": 1.0,           # Ressourcenverhältnis
    "ATR": 8.5,         # Arbeitsdruck (Workload)
    "Threshold": 5.0,   # Stabilitätsfaktor
}

def calculate_stability():
    R = CONSTANTS["R"]
    ATR = CONSTANTS["ATR"]
    Threshold = CONSTANTS["Threshold"]
    
    Puffer = R - (ATR / Threshold)
    
    # Kollaps-Logik nach Korrektur B: Priorität R<=0 > Puffer<0
    if R <= 0:
        crisis_state = "ABSOLUTER KOLLAPS"
    elif Puffer < 0:
        crisis_state = "THERMODYNAMISCHER KOLLAPS"
    else:
        crisis_state = "STABIL"
        
    return crisis_state, Puffer

def main():
    state, puffer = calculate_stability()
    
    # Prüfung: Ist der Zustand korrekt als Kollaps erkannt?
    assert state == "THERMODYNAMISCHER KOLLAPS", f"Erwartet Kollaps bei Puffer={puffer}, got {state}"
    assert puffer < 0, f"Puffer sollte negativ sein, ist aber {puffer}"
    
    print(f"Ares1-Stabilitätsstatus: {state}")
    print(f"Berechneter Puffer: {puffer:.2f}")
    print("System-HALT: Keine Umverteilung möglich (R>0, aber Puffer<0)")

if __name__ == "__main__":
    main()