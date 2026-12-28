# Ares1 Gegenprüfung 89
## Prüfpunkte
- **Formelvalidierung**: Die Formel sf=(P+R)/4.0 + P/4.0 ist physikalisch falsch, da sie negative Produktionswerte (P) additiv zur Auslastung beiträgt. In einer geschlossenen Kolonie reduziert ein Mangel an Produktion (negatives P) die verfügbaren Ressourcen, es erhöht sie nicht.
- **Ressourcenbilanz**: Bei P=-5.0 und R=6.0 führt die korrekte Logik zu sf=(6.0 - 5.0)/4.0 = 0.25 (Unterlastung), nicht zu Überlastung. Die Annahme einer Krise bei sf=1.25 basiert auf einem falschen Verständnis der Variablen.
- **Schnittstellenrealität**: start_ares1.ps1 definiert sf als Verhältnis von verfügbaren zu benötigten Ressourcen; eine Reduktion durch P kann keine Krise (>1.0) erzeugen, es sei denn, R ist extrem hoch und P positiv.
- **Normen & Krisen**: Der Mechanismus für Arbeitsteilung bei sf>1.0 setzt voraus, dass Überlastung vorliegt. Die korrigierte Formel zeigt Unterlastung, was einen anderen Handlungsalgorithmus (Rekrutierung statt Reduktion) erfordert.
## Urteil
GEGENHYPOTHESE: Die Hypothese ignoriert die strikte Schnittstellenrealität und führt zu physikalisch unmöglichen Szenarien. Die Formel muss so korrigiert werden, dass P als Subtrahend in der Ressourcenberechnung behandelt wird.