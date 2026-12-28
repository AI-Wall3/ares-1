# Ares1 Gegenprüfung 136
## Prüfpunkte
1. **Normkonformität**: Die Projekt-Norm 'nur exakte Werte lösen Kollaps' verlangt strikte Gleichheit (`resource == required`) für Stabilität bei kritischen Parametern. Jeder Abweichungswert (Mangel oder Überschuss) muss CRITICAL sein.
2. **Logikfehler im `else`-Zweig**: Der aktuelle Code setzt `else: STABLE`, was bedeutet, dass exakte Übereinstimmung fälschlicherweise stabilisiert wird, obwohl die Norm sagt, nur exakte Werte dürfen das System stabilisieren (implizit: alles andere führt zu Kollaps/Critical).
3. **Operative Parameter**: Die Toleranzlogik für nicht-kritische Parameter ist korrekt, aber sie darf nicht den `else`-Zweig überschreiben.
4. **Krisenmanagement**: Überschüsse bei kritischen Parametern müssen CRITICAL sein, da sie die exakte Balance stören.
## Urteil
Die Hypothese FAILT (GEGENHYPOTHESE), da sie die Kernnorm durch den `else: STABLE`-Zweig verletzt. Nur exakte Werte sind erlaubt für Stabilität; alles andere ist CRITICAL.
## Korrektur
Die Logik muss strikt sein: Wenn kritisch und nicht exakt -> CRITICAL. Wenn nicht kritisch und innerhalb Toleranz -> STABLE. Alles andere (inkl. exakte Gleichheit bei nicht-kritischen Parametern) sollte ebenfalls STABLE sein, aber die Norm verlangt explizit nur exakte Werte für Stabilität.
## Korrigierte Regel
```python
def evaluate_resource(is_critical, resource, required):
    # Kritische Parameter: Nur exakte Werte sind STABLE, alles andere CRITICAL
    if is_critical:
        return "STABLE" if resource == required else "CRITICAL"
    # Operative Parameter: Toleranz erlaubt, aber nur wenn innerhalb Limits
    elif abs(resource - required) <= tolerance * required:
        return "STABLE"
    else:
        return "CRITICAL"
```
## Test
assert evaluate_resource(True, 10.5, 10.0) == "CRITICAL", "Kritischer Überschuss ist CRITICAL"
assert evaluate_resource(False, 10.5, 10.0) == "STABLE", "Operativer Überschuss innerhalb Tolerance ist STABLE"
assert evaluate_resource(True, 10.0, 10.0) == "STABLE", "Exakte Gleichheit ist STABLE"
assert evaluate_resource(False, 9.5, 10.0) == "CRITICAL", "Operativer Mangel außerhalb Tolerance ist CRITICAL"
