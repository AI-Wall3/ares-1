# Ares1 Entwurf 7
## Ziel & Bereich
Validierung der thermodynamischen Konsistenz bei Ressourcenzerstörung in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
Bei R<=0: Setze CSI=0, kollaps_aktiv=True, KI=null. Nur wenn CSI>0 berechne KI=CSI*ATR als 'Krisenursache'.
## Test
assert Ares1Model(0, 100, 10).KI is None and Ares1Model(50, 100, 10).KI > 0.0