# Ares1 Gegenprüfung 4
## Prüfpunkte
1. **Grenzfall R=0**: Die Bedingung `if R <= 0` ist korrekt, aber sie reicht nicht aus. Es fehlt die Logik für den 'Kollaps-Protokoll', der bei Ressourcenzerstörung automatisch alle aktiven Agenten stoppen muss.
2. **Arbeitsteilung**: Bei R=0 kann keine Arbeit mehr verteilt werden; das aktuelle Modell erlaubt jedoch theoretisch weiterhin Berechnungen ohne echten Systemabbruch.
3. **Normen & Krisen**: Die Projekt-Norm verlangt einen sofortigen Notfallmodus, nicht nur eine mathematische Nullsetzung. Ein Infinitum bei Division durch Null wäre physikalisch korrekt, aber systemtödlich; daher ist `max(0.0, ...)` unzureichend.
4. **Schnittstellen**: `duo_server.py` muss bei R=0 einen Signalcode senden, nicht nur den CSI-Wert zurückgeben.
## Urteil
KORREKTUR: Die mathematische Formel ist stabil, aber die Systemlogik ignoriert die kritische Krisenreaktion. Es wird zwischen 'Physikalischer Konsistenz' und 'Operativer Stabilität' unterschieden.
