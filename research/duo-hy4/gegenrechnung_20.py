import math

def calculate_collapse_state(R, ATR, Threshold):
    """
    Berechnet den Kollapszustand basierend auf thermodynamischen Grenzen.
    Regel: System kollabiert, wenn Ressourcen <= 0 ODER Aktivität >= Schwellenwert.
    """
    collapse_condition = (R <= 0) or (ATR >= Threshold)
    return bool(collapse_condition)

def verify_ares1_stability(R, ATR, Threshold):
    """
    Validiert die Stabilität der Mars-Kolonie-Sandbox.
    """
    # Szenario 1: Kritischer Ressourcenverlust (R=0) -> Erwarteter Kollaps
    result_1 = calculate_collapse_state(0, 1, 2)
    assert result_1 == True, f"Fehler: Bei R=0 sollte Kollaps eintreten, aber Ergebnis ist {result_1}"
    
    # Szenario 2: Aktivitätsüberlastung (ATR=6, Threshold=2) -> Erwarteter Kollaps
    result_2 = calculate_collapse_state(5, 6, 2)
    assert result_2 == True, f"Fehler: Bei ATR=6 sollte Kollaps eintreten, aber Ergebnis ist {result_2}"
    
    # Szenario 3: Normalbetrieb (R=5, ATR=1) -> Erwartete Stabilität
    result_3 = calculate_collapse_state(5, 1, 2)
    assert result_3 == False, f"Fehler: Im Normalbetrieb sollte kein Kollaps eintreten, aber Ergebnis ist {result_3}"
    
    print("Gegenrechnung abgeschlossen. Alle Stabilitätsbedingungen validiert.")

if __name__ == "__main__":
    verify_ares1_stability(0, 1, 2)
    verify_ares1_stability(5, 6, 2)
    verify_ares1_stability(5, 1, 2)
