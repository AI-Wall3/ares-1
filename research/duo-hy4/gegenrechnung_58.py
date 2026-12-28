import math

class Ares1Logic:
    def __init__(self, R):
        self.R = R
    
    def check_state(self, puffer):
        # Korrektur: Einheitliche Definition für alle Komponenten
        is_autonome_krise = puffer >= -self.R and puffer < 0
        is_kollaps = puffer <= -self.R
        return {'autonome_krise': is_autonome_krise, 'kollaps': is_kollaps}

def main():
    R = 5.0
    puffer = -3.0
    logic = Ares1Logic(R)
    result = logic.check_state(puffer)
    
    # Test 1: Autonome Krise bei [-R, 0)
    assert result['autonome_krise'] == True, "AUTONOME_KRISE muss bei Puffer=-3.0 (R=5) erkannt werden"
    assert result['kollaps'] == False, "KOLLAPS muss bei Puffer=-3.0 (R=5) nicht eintreten"
    
    # Test 2: Kollaps bei < -R
    puffer_kollaps = -6.0
    result_kollaps = logic.check_state(puffer_kollaps)
    assert result_kollaps['autonome_krise'] == False, "AUTONOME_KRISE muss bei Puffer=-6.0 (R=5) nicht eintreten"
    assert result_kollaps['kollaps'] == True, "KOLLAPS muss bei Puffer=-6.0 (R=5) eintreten"

if __name__ == "__main__":
    main()
