# Ares1 Entwurf 161
## Ziel & Bereich
Validierung des Ressourcen-Management-Modells für die geschlossene Mars-Kolonie Ares1 unter Projekt-Normbedingungen. Fokus auf korrekte Klassifizierung von Zuständen (OVERFLOW, COLLAPSE, CRITICAL, STABLE) basierend auf Ressourcenniveau (r) und Differenzberechnung (diff).
## Regel & Mechanik
Die Logik muss vier Zustände strikt trennen: OVERFLOW bei r<0; COLLAPSE nur wenn r=0 UND diff<0; CRITICAL bei Toleranzüberschreitung (abs(diff)>=tolerance) für r>=0 oder r=0 mit diff>0; STABLE sonst. Der Testfall (10, 0.9) muss als STABLE gelten, da abs(-0.1) < tolerance.