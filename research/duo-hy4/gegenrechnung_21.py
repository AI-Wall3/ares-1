import math

def check_ares1_freeze_corrected(R, ATR):
    """
    Korrigierte Prüflogik: Nur exakter Nullzustand führt zu FROZEN.
    Alle anderen Zustände sind STABLE oder COLLAPSE basierend auf den ursprünglichen Kriterien,
    aber NICHT als FROZEN markiert.
    Regel: Freeze = (R == 0) and (ATR == 0)
    """
    if R == 0 and ATR == 0:
        return 'FROZEN'
    elif R <= 0 or ATR >= 2:
        return 'COLLAPSE'
    else:
        return 'STABLE'

# Testfall 1: Exakter Nullzustand (Freeze)
R = 0
ATR = 0
result = check_ares1_freeze_corrected(R, ATR)
assert result == 'FROZEN', f"Test 1 versagt: Erwartete FROZEN, erhielt {result}"
print(f"Status bei R={R}, ATR={ATR}: {result}")

# Testfall 2: Positiver Zustand (Sollte STABLE sein, nicht FROZEN)
R = 5
ATR = 1
result = check_ares1_freeze_corrected(R, ATR)
assert result == 'STABLE', f"Test 2 versagt: Erwartete STABLE, erhielt {result}"
print(f"Status bei R={R}, ATR={ATR}: {result}")
