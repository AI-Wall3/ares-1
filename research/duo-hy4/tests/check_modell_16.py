from modell_16 import *
assert (R <= 0 or ATR >= Threshold) or (CSI > 0 and not (R <= 0 or ATR >= Threshold))
print("ACCEPTANCE OK")
