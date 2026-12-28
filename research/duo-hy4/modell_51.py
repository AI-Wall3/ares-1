import math
R = 1.0
Puffer = -5.0
is_external_shock = False
if Puffer < 0 and not is_external_shock:
    Trigger = 'Kritischer_Arbeitsdruck'
    assert Puffer >= -R, f"Physikalische Inkonsistenz: {Puffer} sollte nicht kleiner als {-R} sein"
    print(f"Status: {Trigger}, Fehler erkannt bei Puffer={Puffer}")