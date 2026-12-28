# Ares1 Entwurf 205
## Ziel & Bereich
Validierung der Krisenreaktion in der Mars-Kolonie-Sandbox unter Berücksichtigung von Ressourcenabfällen und Floating-Point-Stabilität gemäß Projekt-Normen.
## Regel & Mechanik
Die effektive Toleranzgrenze wird durch Unsicherheit, Ressourcenvarianz, Verhandlungsverzögerung und explizites Rauschmodell berechnet. Der CRITICAL-Zustand wird aktiviert, wenn die Differenz die Toleranz überschreitet ODER eine kritische Krise (Ressourcenabfall) simuliert ist.
## Test
Simuliere einen plötzlichen Ressourcenabfall (Crash_Event=True), setze die Differenz unter der berechneten effektiven Toleranzgrenze und prüfe, ob CRITICAL korrekt ausgelöst wird.