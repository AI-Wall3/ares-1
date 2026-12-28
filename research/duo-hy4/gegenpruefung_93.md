# Ares1 Gegenprüfung 93
## Prüfpunkte
1. **Mathematische Konsistenz**: Bei sf=-2.5 muss abs(sf - (-2.5)) = 0 sein, nicht 1e-6. Der Assert ist fehlerhaft formuliert.
2. **Physikalische Logik**: Die Formel sf=(R+P)/4.0 impliziert, dass P=-5.0 direkt R reduziert. Dies muss in der Simulation explizit als 'Verlust' dokumentiert werden, nicht nur als numerischer Parameter.
3. **Schnittstelle duo_server.py**: Der Server muss den Status 'COLLAPSE' bei sf < -1.0 korrekt an die Agenten übermitteln, um die Arbeitslast auf 0% zu erzwingen.
4. **Ressourcenbilanz**: Ein negativer sf-Wert bedeutet nicht nur 'Krise', sondern systemischen Kollaps; dies erfordert eine sofortige Notfallreaktion, nicht nur Lastreduktion.

## Urteil
GEGENHYPOTHESE: Die mathematische Formulierung des Asserts ist fehlerhaft und ignoriert die physikalische Bedeutung negativer sf-Werte. Die Logik muss korrigiert werden, um den Kollapszustand korrekt zu erkennen.