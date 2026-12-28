# Ares1 Gegenprüfung 90
## Prüfpunkte
- **Formelvalidierung**: sf=(R+abs(P))/4.0 ist physikalisch falsch: P=-5.0 (Verlust) sollte R reduzieren, nicht abs(P) addieren.
- **Krisenlogik**: sf=2.75 impliziert Überlastung, aber P=-5.0 und R=6.0 bedeuten Netto-Ressourcen von 1.0, was keine Überlastung ist.
- **Normen**: Negative P-Werte repräsentieren Defizit, nicht Verlust der Kapazität; die Formel verzerrt die Bilanz.
- **Schnittstellen**: start_ares1.ps1 erwartet sf < 1.0 für Unterversorgung und sf > 1.0 für Überlastung; Ihre Logik invertiert diese Bedingung.
## Urteil
GEGENHYPOTHESE: Die Formel und Krisenbedingung sind mathematisch und physikalisch inkorrekt; sie simuliert falsche Überlastungsszenarien bei Defizit.