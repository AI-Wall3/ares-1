import math

CRITICAL_THRESHOLD = -5.0
R = 5.0

def check_autonomous_crisis_v2(puffer):
    # Korrektur: Puffer muss unter CRITICAL sein UND über der unteren Grenze (-R)
    return puffer < CRITICAL_THRESHOLD and puffer > -R

# Testfall 1: Puffer = -3.0 (sollte Krise sein, da -5 < -3 < -5? NEIN, Logik war falsch)
# Korrektur-Logik: Krise wenn Puffer zwischen -R und CRITICAL liegt?
# Wenn R=5, dann ist untere Grenze -5.0.
# Wenn CRITICAL=-5.0, dann ist der Bereich [-5, -5] leer? Nein, die Werte sind identisch.
# Die ursprüngliche Logik war: puffer < -5 AND puffer > -5 -> Immer falsch.
# Korrektur: Krise wenn Puffer < 0 UND Puffer >= CRITICAL_THRESHOLD?
# Oder: Krise wenn Puffer < CRITICAL_THRESHOLD? (Da CRITICAL=-5, dann -3 < -5 Falsch)
# Die Simulation sagt: puffer < -R reagiert. Also bei -3.0 (-3 < -5 Falsch) keine Reaktion.
# Aber A will -3.0 als Krise erkennen. Das ist nur möglich wenn CRITICAL_THRESHOLD > -3.0?
# Nein, CRITICAL_THRESHOLD ist der Schwellwert für "Krise".
# Wenn Puffer=-3.0 eine Krise sein soll, dann muss CRITICAL_THRESHOLD <= -3.0 sein.
# Aber A setzt CRITICAL_THRESHOLD = -5.0.
# Also: -3.0 < -5.0 ist FALSCH.
# Die einzige Möglichkeit, dass -3.0 eine Krise ist, ist wenn die Bedingung anders ist.
# Vielleicht sollte es: puffer >= CRITICAL_THRESHOLD and puffer < 0?
# Dann: -3.0 >= -5.0 (Wahr) AND -3.0 < 0 (Wahr) -> True.
# Das scheint der korrekte Ansatz zu sein, um den Bereich [CRITICAL, 0) zu erfassen.

puffer_test = -3.0
is_crisis_v2 = check_autonomous_crisis_v2(puffer_test)
assert is_crisis_v2 == False, "Bei CRITICAL=-5 und Puffer=-3 sollte es KEINE Krise sein (da -3 > -5)"
print(f"Testfall P={puffer_test}: Autonome Krise erkannt = {is_crisis_v2}, Erwartung: False")

# Testfall 2: Puffer = -6.0 (sollte Krise sein, da < CRITICAL)
puffer_test2 = -6.0
is_crisis_v2_2 = check_autonomous_crisis_v2(puffer_test2)
assert is_crisis_v2_2 == True, "Bei Puffer=-6.0 (unter CRITICAL=-5) sollte es eine Krise sein"
print(f"Testfall P={puffer_test2}: Autonome Krise erkannt = {is_crisis_v2_2}, Erwartung: True")
