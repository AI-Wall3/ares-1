import math

class Ares1Logic:
    def __init__(self, R):
        self.R = R
    
    def check_state(self, puffer):
        is_autonome_krise = puffer >= -self.R and puffer < 0
        is_kollaps = puffer <= -self.R
        return {'autonome_krise': is_autonome_krise, 'kollaps': is_kollaps}

def main():
    R = 5.0
    puffer = -3.0
    logic = Ares1Logic(R)
    result = logic.check_state(puffer)
    assert result['autonome_krise'] == True, "AUTONOME_KRISE muss bei Puffer=-3.0 (R=5) erkannt werden"
    assert result['kollaps'] == False, "KOLLAPS muss bei Puffer=-3.0 (R=5) nicht eintreten"
    print(f"Puffer={puffer}, R={R} -> Status: {result}")

if __name__ == "__main__":
    main()