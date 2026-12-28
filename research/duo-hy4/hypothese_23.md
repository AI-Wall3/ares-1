# Ares1 Entwurf 23
## Ziel & Bereich
Simulation von Arbeitslast-Krisen in der Mars-Kolonie, wenn die verfügbare Arbeitsteilung (ATR) trotz ausreichender Ressourcen (R>0) den maximalen Kapazitätsfaktor überschreitet.
## Regel & Mechanik
Kollaps tritt ein, wenn `ATR > MAX_WORKLOAD` und `R > 0`. Dies simuliert eine Überlastungssituation ohne Ressourcenmangel. Die Logik muss die Bedingung `(R > 0) and (ATR > MAX_WORKLOAD)` prüfen.
## Test
Testfall: R=10, ATR=8, MAX_WORKLOAD=5. Erwartetes Ergebnis: CRISIS. Der Zustand darf nicht STABLE sein, da die Arbeitslast den Kapazitätsfaktor überschreitet.