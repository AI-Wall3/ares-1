# Ares1 Gegenprüfung 154
## Prüfpunkte
1. **Schnittstelle start_ares1.ps1**: Die Dynamik basierend auf diff wird ignoriert, was zu falschen Klassifikationen bei r=0 und diff>0 führt.
2. **Ressourcen & Krisen**: Negative Werte (r<0) werden korrekt als OVERFLOW erkannt, aber positive Abweichungen bei Nullressourcen (r=0, diff>0) werden fälschlich als CRITICAL statt COLLAPSE klassifiziert.
3. **Normen**: Verstoß gegen Projekt-Norm 'nur exakte Werte', da Abweichungen bei r=0 nicht strikt geprüft werden.
4. **Testfall**: classify_state(0, 1) wird fälschlich als CRITICAL statt COLLAPSE klassifiziert.
## Urteil
GEGENHYPOTHESE: Die Logik ignoriert die kritische Rolle der Differenz bei Nullressourcen und verletzt die Projekt-Norm für exakte Werte.