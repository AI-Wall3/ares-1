# Ares1 Gegenprüfung 138
## Prüfpunkte
1. **Normkonformität**: Die Projekt-Norm 'nur exakte Werte lösen Kollaps' wird verletzt, da Überschüsse (> required) nicht als CRITICAL klassifiziert werden.
2. **Logikfehler im `else`-Zweig**: Der Fall `else: CRITICAL` fängt nur Abweichungen ein, die über der Toleranzgrenze liegen, was für kritische Parameter unzulässig ist.
3. **Ressourcenmanagement**: Überschüsse bei kritischen Parametern (z.B. Sauerstoff) sind in einer geschlossenen Kolonie gefährlich und müssen als CRITICAL behandelt werden, um Stabilität zu gewährleisten.
4. **Testfall-Validierung**: Der Testfall `classify_state(11, 10, True)` mit `tolerance=0.1` -> "STABLE" ist falsch; er sollte "CRITICAL" sein.
## Urteil
GEGENHYPOTHESE: Die Logik ignoriert die Projekt-Norm 'nur exakte Werte lösen Kollaps' und erlaubt gefährliche Überschüsse bei kritischen Parametern.