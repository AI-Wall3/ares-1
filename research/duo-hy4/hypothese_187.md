# Ares1 Entwurf 187
## Ziel & Bereich
Definition des Zustandsklassifikators für die Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen) zur Vermeidung von Division durch Null und physikalischen Kollapsen.

## Regel & Mechanik
Die Klassifizierung folgt einer strikten Prioritätsfolge:
1. **OVERFLOW**: Wenn Ressourcenwert (r) negativ ist (physikalisch unmöglich).
2. **STABLE**: Wenn Differenz (diff) exakt null oder innerhalb der Toleranzgrenze liegt (Verhindert Division durch Null).
3. **CRITICAL**: Alle anderen Fälle mit signifikanter Abweichung.

## Test
- Input (-5.0, 1.0) -> Erwartung: OVERFLOW
- Input (10.0, 0.0) -> Erwartung: STABLE
- Input (10.0, 0.5) -> Erwartung: CRITICAL