import math
R = 1.0
Puffer = -5.0
is_external_shock = False
if Puffer < 0 and not is_external_shock:
    Trigger = 'Kritischer_Arbeitsdruck'
    # Korrektur: Assert muss den Kollapszustand bestätigen, nicht widersprechen
    assert Puffer <= -R, f"Physikalische Inkonsistenz: {Puffer} ist im Kollapsbereich (<= {-R})"
    print(f"Status: {Trigger}, Fehler erkannt bei Puffer={Puffer}")