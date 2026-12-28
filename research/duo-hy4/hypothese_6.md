# Ares1 Entwurf 6
## Ziel & Bereich
Ergänzung der statischen Ressourcenprüfung durch eine dynamische Arbeitsteilungsanalyse zur Erkennung von Krisenursachen in der geschlossenen Mars-Kolonie-Sandbox. Dies erfüllt die Projekt-Norm für autonome Systeme, die nicht nur Exceptions verhindern, sondern reale Krisenszenarien simulieren und analysieren müssen.

## Regel & Mechanik
1. **Dynamischer Trigger**: Der 'Kollaps-Protokoll'-Auslöser wird aktiviert, wenn `R <= 0` UND `ATR > ATR_SCHWELLE`. Die Arbeitsteilungsrate (ATR) berechnet sich aus der Summe aller Ressourcenänderungen durch Agenten-Aktionen pro Zeitschritt.
2. **Kennzahl KI**: Definiere die 'Krisenintensität' (KI) als $KI = RSI \times ATR$, wobei $RSI = CSI / (1 + kollaps_aktiv)$ und $CSI = (R/D)*100 * exp(-0.1*t)$. Eine hohe KI bei niedrigem RSI deutet auf einen übermäßigen Ressourcenverbrauch durch ineffiziente Arbeitsteilung hin.
3. **Ursachenanalyse**: Bei Aktivierung des Protokolls muss das System die Agenten-Aktionen, die zur ATR-Erhöhung beigetragen haben, protokollieren und als 'Krisenursache' klassifizieren.

## Test
1. **Szenario**: Simuliere eine Arbeitsteilungssituation mit zwei Agenten, die Ressourcen übermäßig verbrauchen (z.B. durch fehlerhafte Algorithmen).
2. **Prüfbedingung**: Verifiziere, dass das 'Kollaps-Protokoll' bei $R=-10$ und $ATR=5.0$ aktiviert wird, während es bei $R=-10$ und $ATR=0.1$ nicht auslöst.
3. **Erwartetes Ergebnis**: Der Testfall `assert Ares1Model(-10, 100, 10).kollaps_aktiv == True and Ares1Model(-10, 100, 10).KI > 5.0` muss bestehen; die Protokollierung der Agenten-Aktionen muss verfügbar sein.