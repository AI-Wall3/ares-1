import math
R = 0.0
P = -10.0
sf = (R + P) / 4.0
assert abs(sf - (-2.5)) < 1e-9, "Numerischer Fehler bei sf=-2.5"
if sf < -2.0:
    print("ALARM_ROT: Work=0%", file=__import__('sys').stderr)
else:
    print(f"Work={sf*4:.1f}%")
