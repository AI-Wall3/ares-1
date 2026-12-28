import math

def calculate_state_v2(sf):
    # KORREKTUR: CRITICAL_LIMIT nutzt Toleranz für numerische Stabilität
    critical_limit = abs(sf - (-2.5)) < 1e-9
    # ALARM_ROT bleibt strikt, um den exakten Grenzwert nicht als Alarm zu klassifizieren
    alarm_rot = sf < -2.5 
    return critical_limit, alarm_rot

# Testfall 1: Exakter Grenzwert (Kollaps) 
crit1, alarm1 = calculate_state_v2(-2.5)
assert crit1 == True and alarm1 == False, "Exakter Kollaps muss ohne Alarm sein"
print(f"Test 1 (sf=-2.5): CRITICAL={crit1}, ALARM={alarm1}")

# Testfall 2: Über Grenzwert (Warnung) 
crit2, alarm2 = calculate_state_v2(-2.6)
assert crit2 == False and alarm2 == True, "Über Grenzwert muss Alarm auslösen"
print(f"Test 2 (sf=-2.6): CRITICAL={crit2}, ALARM={alarm2}")

# Testfall 3: Unter Grenzwert (Normal) 
crit3, alarm3 = calculate_state_v2(-1.0)
assert crit3 == False and alarm3 == False, "Unter Grenzwert ist alles normal"
print(f"Test 3 (sf=-1.0): CRITICAL={crit3}, ALARM={alarm3}")

# Testfall 4: Numerische Stabilität bei Float-Roundoff 
sf_float = -2.5 + 1e-16
crit4, alarm4 = calculate_state_v2(sf_float)
assert crit4 == True and alarm4 == False, "Roundoff-Fehler darf Kollaps nicht auslösen"
print(f"Test 4 (sf={sf_float}): CRITICAL={crit4}, ALARM={alarm4}")