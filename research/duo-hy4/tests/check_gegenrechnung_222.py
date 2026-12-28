from gegenrechnung_222 import *
assert not (Ares1IndependentCheck().evaluate_critical()) and True # Testet, dass CRITICAL NICHT ausgelöst wird, wenn Kompensation aktiv ist.
print("ACCEPTANCE OK")
