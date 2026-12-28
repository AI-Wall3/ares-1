# Ares1 Gegenprüfung 13
## Prüfpunkte
- **Konsistenz**: Die Bedingung `ATR >= Threshold` wurde in r47 bestätigt. Der Faktor 3 im Testfall ist konsistent, aber die Formulierung 'viel größer' in früheren Hypothesen war irreführend.
- **Ressourcen & Kollaps**: Bei R=5 und ATR=6 (wobei 6 >= 2) muss Kollaps aktiviert sein. Dies verhindert falsche Stabilitätswerte, da KI=None gesetzt wird.
- **Schnittstelle**: Die Logik in `modell_13.py` muss exakt `(R<=0) or (ATR>=Threshold)` implementieren, ohne weitere Skalierungsfaktoren wie 2.5 zu verwenden.
## Urteil
GEGENHYPOTHESE: Die Hypothese ist inhaltlich korrekt, aber die rhetorische Begründung ('3x') widerspricht der präzisen Norm '>= Threshold'. Es muss strikt bleiben: Kollaps bei Überschreitung des Schwellenwerts, unabhängig vom Faktor.