import math
R = 6.0
P = -5.0
sf = (R + P) / 4.0
if sf < -1.0:
    status = 'ALARM_ROT'
    work = 0
# Prüfung der numerischen Stabilität und der physikalischen Bedingung
assert abs(sf - (-2.5)) < 1e-6, f"Numerische Abweichung bei sf={sf}"
assert status == 'ALARM_ROT' and work == 0, f"Kollapslogik fehlgeschlagen: status={status}, work={work}"
print(f"sf={sf:.10f}, status={status}, work={work}")