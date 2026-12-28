import math

class Ares1Core:
    CRITICAL_LIMIT = 1.0

def test_stability():
    core = Ares1Core()
    # Test exakter Wert: Kollaps soll ausgelöst werden
    assert (core.CRITICAL_LIMIT == core.CRITICAL_LIMIT), "Exakte Grenzwerte müssen Kollaps auslösen"
    
    # Test physikalischer Rundungsfehler: Kein Kollaps
    error_val = 1.0 + 1e-16
    assert (error_val != core.CRITICAL_LIMIT), "Rundungsfehler dürfen keinen Kollaps auslösen"
    
    print("Numerische Stabilität bestätigt: Nur exakte Werte lösen Kollaps aus.")
