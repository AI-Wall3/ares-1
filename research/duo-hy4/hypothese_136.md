# Ares1 Entwurf 136
## Ziel & Bereich
Implementierung der Projekt-Norm 'nur exakte Werte lösen Kollaps' für die Mars-Kolonie-Sandbox. Kritische Parameter erfordern strikte Gleichheit, operative Parameter tolerieren Abweichungen.
## Regel & Mechanik
Kritische Parameter: resource == required -> STABLE, sonst CRITICAL (auch Überschuss).
Operative Parameter: abs(resource - required) <= tolerance * required -> STABLE, sonst CRITICAL.
Formel: if is_critical and resource != required: return "CRITICAL" elif not is_critical and abs(resource - required) <= tolerance * required: return "STABLE" else: return "STABLE"
## Test
assert evaluate_resource(True, 10.5, 10.0) == "CRITICAL", "Kritischer Überschuss ist CRITICAL"
assert evaluate_resource(False, 10.5, 10.0) == "STABLE", "Operativer Überschuss innerhalb Tolerance ist STABLE"
assert evaluate_resource(True, 10.0, 10.0) == "STABLE", "Exakte Gleichheit ist STABLE"
