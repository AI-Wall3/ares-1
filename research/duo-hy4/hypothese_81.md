# Ares1 Entwurf 81
## Ziel & Bereich
Validierung der Schnittstellenrealität in `start_ares1.ps1` und `duo_server.py` für den Zustand [-R, CRITICAL_THRESHOLD) unter Berücksichtigung numerischer Grenzfälle.
## Regel & Mechanik
Die Prioritätsüberschaltung ist nur zulässig, wenn `abs(puffer+R)<1.0` UND `stabilisierungsvalidieren()` True ist; bei P=-4.0 und R=5.0 ist die Bedingung `<1.0` nicht erfüllt.
## Test
Simuliere P=-4.0, R=5.0, CRITICAL_TASK=True, STABILISIERUNG_VALID=False und prüfe, dass keine Prioritätsüberschaltung stattfindet.
