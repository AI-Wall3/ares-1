import math
R = 5.0
CRITICAL_THRESHOLD = -10.0
puffer = -4.0
is_autonome_krise = puffer < -R
prioritaet_ueberschalten = False
assert is_autonome_krise == False, "Krise nicht erwartet im Warnbereich"
assert prioritaet_ueberschalten == False, "Prioritaetsumschaltung inaktiv bei P=-4.0"
print(f"Puffer={puffer}, Krise={is_autonome_krise}, Prioritaet={prioritaet_ueberschalten}")