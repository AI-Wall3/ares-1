# Ares1 Entwurf 38
## Ziel & Bereich
Validierung der thermodynamischen Grenze in der geschlossenen Mars-Kolonie-Sandbox unter Bedingungen, bei denen interne Mechanismen (Arbeitsteilung, Prioritätsanpassung) den irreversiblen Kollaps nicht verhindern können.

## Regel & Mechanik
**Regel:** 'Kritischer Arbeitsdruck' löst automatisch eine Prioritätsreduktion aus, wenn `Puffer = R - (ATR / Threshold) <= 0`. Dies verzögert nur den Verbrauch, heilt aber das thermodynamische Defizit nicht.
**Kennzahl:** `Puffer = R - (ATR / Threshold)`; Kollaps ist irreversibel bei `Puffer <= 0`.

## Test
Simulieren Sie ein Szenario mit `R=1`, `ATR=6`, `Threshold=5`. Der Puffer muss `-0.4` ergeben und der Kollaps als wahr markiert sein, was die Unwirksamkeit interner Stabilisierungsversuche beweist.
