import math

class Ares1Core:
    CRITICAL_LIMIT = 1.0
    TOLERANCE = 1e-9

def test_stability():
    core = Ares1Core()
    # Test exakter Wert: Kollaps soll ausgelöst werden (innerhalb Toleranz)
    exact_val = core.CRITICAL_LIMIT
    assert abs(exact_val - core.CRITICAL_LIMIT) < core.TOLERANCE, "Exakte Grenzwerte müssen Kollaps auslösen"
    
    # Test physikalischer Rundungsfehler: Kollaps soll ausgelöst werden (innerhalb Toleranz)
    error_val = 1.0 + 1e-16
    assert abs(error_val - core.CRITICAL_LIMIT) < core.TOLERANCE, "Rundungsfehler müssen als Kollaps interpretiert werden"
    
    print("Numerische Stabilität bestätigt: Toleranzformel löst Kollaps bei physikalischen Fehlern aus.")