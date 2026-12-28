# Ares1 Entwurf 141
## Ziel & Bereich
Validierung der Ressourcensicherheit in der Mars-Kolonie-Sandbox unter strikter Projekt-Norm. Nur kritische Mängel (Null/Negativ) lösen Kollaps aus; Überschüsse sind stabil.
## Regel & Mechanik
Regel 141 'Kritische Exaktheit': Wenn r <= 0 -> CRITICAL, sonst wenn is_critical und abs(r - req) > tol -> CRITICAL, sonst STABLE. Test: assert Ares1State(-5, 10, True, 0.1).classify() == "CRITICAL".