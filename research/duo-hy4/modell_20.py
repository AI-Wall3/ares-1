import math

def check_ares1_stability(R, ATR, Threshold):
    """
    Prüft Stabilität der Mars-Kolonie-Sandbox.
    Regel: Collapse = (R <= 0) or (ATR >= Threshold)
    """
    collapse_condition = (R <= 0) or (ATR >= Threshold)
    is_stable = not collapse_condition
    
    # Testfall 1: Kollaps durch Ressourcenverlust (R=0)
    assert check_ares1_stability(0, 1, 2) == False, "Kollaps bei R=0 erwartet"
    
    # Testfall 2: Kollaps durch Aktivitätsüberlastung (ATR > Threshold)
    assert check_ares1_stability(5, 6, 2) == False, "Kollaps bei ATR=6 erwartet"
    
    # Testfall 3: Stabilität im Normalbetrieb
    assert check_ares1_stability(5, 1, 2) == True, "Stabilität bei R=5, ATR=1 erwartet"
    
    return is_stable

print(f"Stabilitätsprüfung abgeschlossen. System stabil: {check_ares1_stability(5, 1, 2)}")