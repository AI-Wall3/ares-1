import math

def check_ares1_freeze(R, ATR):
    """
    Prüft den Freeze-Zustand der Mars-Kolonie-Sandbox.
    Regel: Freeze = (R == 0) and (ATR == 0)
    """
    if R == 0 and ATR == 0:
        return 'FROZEN'
    elif R <= 0 or ATR >= 2:
        return 'COLLAPSE'
    else:
        return 'STABLE'

# Testfall: Kritischer Nullzustand
R = 0
ATR = 0
result = check_ares1_freeze(R, ATR)
assert result == 'FROZEN', "Freeze-Logik versagt bei R=0, ATR=0"
print(f"Status bei R={R}, ATR={ATR}: {result}")