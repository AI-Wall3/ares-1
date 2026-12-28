import math
from enum import Enum
class Status(Enum): CRITICAL=0; WARNING=1; OK=2
CRASH_THRESHOLD = 0.3
COMPENSATION_FACTOR = 0.8 # Faktor für aktive Kompensation

def calculate_crisis_level(res_diff, is_crash, active_compensation):
    if is_crash:
        effective_tolerance = CRASH_THRESHOLD * COMPENSATION_FACTOR
        return CRITICAL if res_diff > effective_tolerance else WARNING
    return OK

def run_validation():
    diff = 0.4
    crash = True
    compensation = False # Simuliert fehlende Kompensation
    level = calculate_crisis_level(diff, crash, compensation)
    assert level == Status.CRITICAL, "Krisen-Schwellenkennzahl muss CRITICAL sein"
    print(f"Status: {level.name}, Diff: {diff}, Crash: {crash}")
