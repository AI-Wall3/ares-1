## Test
```python
assert classify_state(10.5, 10, True, 0.1) == "CRITICAL" # Kritisch: Überschuss -> CRITICAL
assert classify_state(9.5, 10, True, 0.1) == "CRITICAL" # Kritisch: Mangel -> CRITICAL
assert classify_state(10.0, 10, True, 0.1) == "STABLE"   # Kritisch: Exakt -> STABLE
assert classify_state(12.0, 10, False, 0.5) == "STABLE"  # Operativ: Abweichung < Tolerance
assert classify_state(13.0, 10, False, 0.5) == "CRITICAL" # Operativ: Abweichung > Tolerance
```