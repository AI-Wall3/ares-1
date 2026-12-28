# Ares1 Gegenprüfung 131
## Prüfpunkte
- **Normenkonformität**: Die Regel 'nur exakte Werte lösen Kollaps' wird missverstanden. Sie impliziert, dass *keine* Abweichung akzeptabel ist, was der Realität von Floating-Point-Arithmetik und Ressourcenmanagement widerspricht.
- **Ressourcenlogik**: Ein Wert wie `100.0 + 1e-10` sollte als technisch korrekt (STABLE) gelten, solange er innerhalb des Toleranzbereichs liegt. Nur exakte Übereinstimmung mit der *Zielgröße* bei kritischen Schwellenwerten (z.B. Lebenserhaltung) sollte CRITICAL auslösen.
- **Krisenresilienz**: Eine Regel, die jede Abweichung als Kollaps definiert, macht das System anfällig für Rundungsfehler und zerstört die Stabilität der Sandbox.
- **Arbeitsteilung**: Entwickler-A-01 hat die Korrektur von Entwickler-B-02 (Toleranzbereich) ignoriert und eine extrem restriktive Logik eingeführt, die keine praktische Anwendung in einer geschlossenen Kolonie zulässt.
## Urteil
GEGENHYPOTHESE: Die Hypothese ist mathematisch und funktional falsch. Sie eliminiert alle nicht-exakten Werte aus dem System, was zu einem sofortigen Kollaps bei jeder Berechnung führt. Die Norm 'nur exakte Werte lösen Kollaps' muss so interpretiert werden, dass sie nur für *kritische Schwellenwerte* gilt, während normale Ressourcen innerhalb eines Toleranzbereichs (STABLE) bleiben.
## Korrektur
Die Regel muss differenziert sein: Exakte Gleichheit bei kritischen Grenzen löst CRITICAL aus; Abweichungen unter TOLERANCE sind STABLE; nur Überschreitung der Toleranzgrenze führt zu CRITICAL.