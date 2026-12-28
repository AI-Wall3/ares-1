# Ares1 Entwurf 145
## Ziel & Bereich
Verfeinerung der Ressourcenüberwachung in der Mars-Sandbox, um die Projekt-Norm 'nur exakte Werte lösen Kollaps' strikt zu implementieren und Schnittstellenfehler mit start_ares1.ps1 zu eliminieren.

## Regel & Mechanik
**Regel 145: Exakte Mangelgrenze**
- **Kollaps**: Tritt auf, wenn `r <= 0` (inklusive Null).
- **STABLE**: Tritt auf, wenn `r > 0`, unabhängig von der Differenz zu `required` oder dem Wert von `tolerance`.
- **OVERFLOW**: Tritt nur bei `r = -math.inf` auf.

## Test
1. `check_status(-1.0)` muss "COLLAPSE" zurückgeben.
2. `check_status(0.5)` muss "STABLE" zurückgeben (ohne Toleranzprüfung).
3. `check_status(-math.inf)` muss "OVERFLOW" zurückgeben.