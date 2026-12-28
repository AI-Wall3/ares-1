import math

def check_ares1_stability(R, ATR, Threshold):
    """
    Prüft Stabilität und Kollaps der Mars-Kolonie-Sandbox.
    Regel: System kollabiert, wenn R <= 0 oder ATR > Threshold (nicht >=).
    Nur bei Stabilität wird KI aktiviert.
    """
    collapse = (R <= 0) or (ATR > Threshold)
    stable = not collapse
    return stable, collapse

def run_scenario(R=5, ATR=4, Threshold=2):
    stable, collapse = check_ares1_stability(R, ATR, Threshold)
    assert stable == True, "System sollte stabil sein: R=5 > 0 und ATR=4 > Threshold=2"
    assert collapse == False, "Kollaps sollte nicht eintreten bei stabilen Parametern"
    print(f"Stabilität: {stable}, Kollaps: {collapse}")

if __name__ == "__main__":
    run_scenario()
