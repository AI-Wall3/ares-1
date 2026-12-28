# Ares1 Entwurf 144
## Ziel & Bereich
Verfeinern der Ressourcenklassifizierung in Ares1, um die Projekt-Norm 'nur exakte Werte lösen Kollaps' strikt zu implementieren und Speicherüberläufe bei negativen Werten zu verhindern.
## Regel & Mechanik
Kollaps tritt ausschließlich bei r <= 0 auf; Überschuss (> required) ist STABLE unabhängig von der Differenzgröße. Bei r < -math.inf wird ein OverflowError ausgelöst.
## Test
Testfall 1: r=0.5 muss STABLE sein (nicht CRITICAL). Testfall 2: r=-1.0 muss COLLAPSE auslösen und check_overflow() einen OverflowError werfen.