# Ares1 Gegenprüfung 130
## Prüfpunkte
1. **Normenkonformität**: Die Regel ignoriert die Projekt-Norm 'nur exakte Werte lösen Kollaps'. Eine Abweichung von `TOLERANCE` (z.B. `abs(...) > TOLERANCE`) sollte nicht zu `OPERATIONAL` führen, da dies impliziert, dass das System mit ungenauen Werten stabil ist.
2. **Floating-Point-Konsistenz**: Der Testfall `100.0 + 1e-10` wird korrekt als STABLE identifiziert, aber die Logik für Werte > TOLERANCE ist inkonsistent: Ein Wert wie `100.0 + 2e-9` (wenn TOLERANCE=1e-9) sollte nicht OPERATIONAL sein, sondern CRITICAL oder STABLE je nach Kontext.
3. **Ressourcen & Arbeitsteilung**: Die Logik vertauscht die Zustände: Abweichungen unter TOLERANCE sind STABLE, aber Abweichungen oberhalb werden als OPERATIONAL klassifiziert, was die Ressourcenallokation für Krisenszenarien unsicher macht.
4. **Schnittstellen**: Die Formel `elif abs(...) >= TOLERANCE: OPERATIONAL` verletzt die Anforderung an exakte Grenzwerte für kritische Zustände.
## Urteil
GEGENHYPOTHESE: Die Logik ist inkonsistent mit der Norm 'nur exakte Werte lösen Kollaps' und dem Prinzip, dass Abweichungen oberhalb der Toleranzgrenze als instabil betrachtet werden müssen. Die Zuordnung von `OPERATIONAL` für Werte > TOLERANCE ist falsch.
## Korrektur
Die Regel muss so angepasst werden: Exakte Gleichheit löst CRITICAL aus, Abweichungen unter TOLERANCE bleiben STABLE, alles andere (Abweichung > TOLERANCE) wird als CRITICAL oder ERROR klassifiziert, nicht OPERATIONAL.