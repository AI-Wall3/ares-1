import math
from enum import Enum
class Status(Enum): CRITICAL=0; WARNING=1; OK=2
CRASH_THRESHOLD = 0.3
def calculate_crisis_level(res_diff, is_crash):
    if is_crash:
        return CRITICAL if res_diff > CRASH_THRESHOLD else WARNING
    return OK

def run_validation():
    diff = 0.4
    crash = True
    level = calculate_crisis_level(diff, crash)
    assert level == Status.CRITICAL, "Krisen-Schwellenkennzahl muss CRITICAL sein"
    print(f"Status: {level.name}, Diff: {diff}, Crash: {crash}")