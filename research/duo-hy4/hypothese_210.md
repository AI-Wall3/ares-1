# Ares1 Entwurf 210
## Ziel & Bereich
Validierung des 'Krisen-Schwellenkennzahl'-Mechanismus in der Mars-Kolonie-Sandbox unter Bedingungen von Ressourcenknappheit, fehlender Abstimmung und dynamischen Ausfällen. Der Mechanismus muss sicherstellen, dass kollektive Entscheidungsfindung verhindert wird, wenn die Toleranzgrenze überschritten ist.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' berechnet sich als CRITICAL_STATE = (diff > effective_tolerance) AND simulated_crash AND NOT collective_decision_made. Die effektive Toleranzgrenze wird dynamisch durch Unsicherheit, Ressourcenvarianz und explizites Rauschen erhöht, wobei ein Simulated_Crash die tolerierte Differenz signifikant senkt, um eine sofortige Eskalation zu erzwingen.
## Test
Ein automatisierter Testlauf simuliert einen plötzlichen Ressourcenabfall (Simulated_Crash=True) bei gleichzeitig fehlender kollektiver Entscheidungsfindung (collective_decision_made=False). Der Test prüft, ob der berechnete CRITICAL_STATE-Wert exakt True ist und ob die effektive Toleranzgrenze unter dem kritischen Schwellenwert von 1.0 liegt.