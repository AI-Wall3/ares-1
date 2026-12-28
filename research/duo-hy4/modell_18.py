import math

# Ares1-Kollaps-Simulation v1.8
PARAMS = {'R': 5, 'ATR': 6, 'Threshold': 2, 'CSI': 0.5}
COLLAPSE = (PARAMS['R'] <= 0) or (PARAMS['ATR'] >= PARAMS['Threshold'])
KI_STATE = None if COLLAPSE else "ACTIVE"

assert COLLAPSE == True and KI_STATE is None, "Kollaps bei ATR>=Threshold muss erkannt werden"
print(f"Status: {'KOLLAPSE' if COLLAPSE else 'STABIL'} | KI={KI_STATE}")