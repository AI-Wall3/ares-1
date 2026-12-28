# Ares1 Gegenprüfung 92
## Prüfpunkte
- **Formelvalidierung**: sf=(R+P)/4.0 bei P=-5.0, R=6.0 ergibt sf=-2.5. Dies ist korrekt als mathematischer Ausdruck für Ressourcenbilanz mit Defizit.
- **Physikalische Interpretation**: Ein negativer sf-Wert (< 0.0) signalisiert nicht nur 'Krise', sondern den vollständigen Verlust der Pufferkapazität (Ressourcen < 0). Die aktuelle Logik ignoriert, dass bei sf=-2.5 das System bereits kollabiert ist, bevor eine Reduktion auf 0% relevant wird.
- **Schnittstellen & Krisen**: Der Mechanismus 'Arbeitslast auf 0%' ist zu passiv. In einer geschlossenen Kolonie muss ein sf < 0.0 sofort einen Notstand (Emergency Stop) auslösen und alle Ressourcen für Rettungseinsätze freischalten, nicht nur die Produktion stoppen.
- **Normen & Arbeitsteilung**: Die Annahme, dass P=-5.0 allein eine Krise definiert, ignoriert die Kontextvariablen 'Ressourcenreserve' und 'Reparaturkapazität'. Eine reine Summation ohne Gewichtung ist für ein komplexes System fehlerhaft.
## Urteil
Die Hypothese ist mathematisch korrekt, aber physikalisch unvollständig. Sie definiert eine Krise zu früh (bei sf<0) ohne Differenzierung zwischen 'kritischer Warnung' und 'systemischem Kollaps'. Die Implementierung muss den Zustand sf < 0.0 in zwei Ebenen trennen: 1) Sofortiger Alarm Rot, 2) Automatische Priorisierung von Rettung über Produktion.
## Korrektur
Die Formel bleibt sf=(R+P)/4.0, aber die Krisenlogik wird erweitert:
- Bei sf < -1.0: System-Kollaps (alle Arbeitslast auf 0%, Notstand).
- Bei -1.0 <= sf < 0.0: Kritische Warnung (Produktion auf 50%, Reparatur priorisieren).
- Bei sf >= 0.0: Normalbetrieb.

Die aktuelle Logik 'sf < 0.0 -> 0%' ist zu grob und ignoriert die Schwere des Defizits.