## r0 · 1. ENTWURF (A) · hypothese_1.md
CSI = (Resources / Demand_Prediction) * 100

## r1 · 2. GEGENPRÜFUNG (B) · gegenpruefung_1.md
CSI(t) = (R(t) / D(t)) * 100; IF CSI < 20% THEN CRITICAL_ALERT ELSE IF R > D THEN EFFICIENCY_PENALTY

## r2 · 3. MODELL (A) · modell_1.py
CSI(t) = (R(t)/D(t))*100; IF CSI < 20 THEN CRITICAL_ALERT ELSE IF R > D THEN EFFICIENCY_PENALTY

## r3 · 4. NACHRECHNUNG (B) · gegenrechnung_1.py
CSI(t) = (R(t)/D(t))*100; IF CSI < 20 OR CSI > 150 THEN CRITICAL_ALERT ELSE NORMAL_OPERATION

## r4 · 1. ENTWURF (A) · hypothese_2.md
CSI(t)=(R(t)/D(t))*100; IF CSI<20 OR CSI>150 THEN CRITICAL_ALERT ELSE NORMAL_OPERATION

## r5 · 2. GEGENPRÜFUNG (B) · gegenpruefung_2.md
CSI(t) = ((R(t) - R_abbau(Agenten)) / D(t)) * 100; IF CSI < 20 OR CSI > 150 THEN CRITICAL_ALERT ELSE NORMAL_OPERATION

## r6 · 3. MODELL (A) · modell_2.py
CSI(t) = ((R(t) - R_abbau * t) / D) * 100; IF CSI < 20 OR CSI > 150 THEN CRITICAL_ALERT

## r7 · 4. NACHRECHNUNG (B) · gegenrechnung_2.py
CSI(t) = ((R_start - (Abbau_Rate * t)) / D_target) * 100; IF CSI < 20 OR CSI > 150 THEN CRITICAL_ALERT

## r8 · 1. ENTWURF (A) · hypothese_3.md
CSI(t) = ((R_start - (Abbau_Rate * t)) / D_target) * 100

## r9 · 2. GEGENPRÜFUNG (B) · gegenpruefung_3.md
[HTML-Abzug von ares1_labor_hy4.html entfernt, siehe README Abschnitt Forschungsdaten]
## r10 · 3. MODELL (A) · modell_3.py
CSI(t) = (R/D)*100 * exp(-0.1*t)

## r11 · 4. NACHRECHNUNG (B) · gegenrechnung_3.py
CSI(t) = (R/D)*100 * exp(-0.1*t)

## r12 · 1. ENTWURF (A) · hypothese_4.md
CSI(t) = max(0.0, (R/D)*100 * exp(-0.1*t))

## r13 · 2. GEGENPRÜFUNG (B) · gegenpruefung_4.md
CSI(t) = 0.0 if R <= 0 else max(0.0, (R/D)*100 * exp(-0.1*t)) + trigger_kollaps_protokoll()

## r14 · 3. MODELL (A) · modell_4.py
CSI(t) = 0.0 if R <= 0 else max(0.0, (R/D)*100 * exp(-0.1*t)) + trigger_kollaps_protokoll()

## r15 · 4. NACHRECHNUNG (B) · gegenrechnung_4.py
CSI(t) = 0.0 if R <= 0 else (R/D)*100*exp(-0.1*t); Kollaps-Protokoll wird bei R<=0 automatisch aktiviert; max() ist physikalisch falsch, da es negative Werte unterdrückt statt Krisen zu simulieren.

## r16 · 1. ENTWURF (A) · hypothese_5.md
RSI = CSI * (1 - kollaps_aktiv)

## r17 · 2. GEGENPRÜFUNG (B) · gegenpruefung_5.md
RSI = CSI * (1 - kollaps_aktiv) -> KORREKTUR: RSI = CSI * (1 - kollaps_aktiv) UND Kollaps-Trigger muss dynamisch bei Ressourcenabfall durch Agenten-Aktionen prüfen.

## r20 · 1. ENTWURF (A) · hypothese_6.md
KI = (CSI / (1 + kollaps_aktiv)) * max(0, ATR)

## r21 · 2. GEGENPRÜFUNG (B) · gegenpruefung_6.md
KI = 0 if kollaps_aktiv else (CSI * ATR)

## r22 · 3. MODELL (A) · modell_6.py
KI = 0 if kollaps_aktiv else (CSI * ATR)

## r23 · 4. NACHRECHNUNG (B) · gegenrechnung_6.py
KI = CSI * ATR (immer berechnen, auch bei Kollaps)

## r24 · 1. ENTWURF (A) · hypothese_7.md
if R <= 0: KI = None else: KI = CSI * ATR

## r25 · 2. GEGENPRÜFUNG (B) · gegenpruefung_7.md
if R <= 0:
    CSI = 0.0
    kollaps_aktiv = True
    KI = None # Keine Berechnung, da kein Druck mehr existiert
else:
    if CSI > 0:
        KI = CSI * ATR # Nur dann als 'Krisenursache' analysieren

## r26 · 3. MODELL (A) · modell_7.py
if R <= 0 and ATR > threshold: CSI=0, KI=None else: KI=CSI*ATR

## r27 · 4. NACHRECHNUNG (B) · gegenrechnung_7.py
KI = CSI * ATR nur wenn CSI > 0 und ATR > Threshold, sonst None; Kollaps nur bei R<=0 und ATR>Threshold

## r28 · 1. ENTWURF (A) · hypothese_8.md
KI = CSI * ATR (wenn CSI>0 und ATR>Threshold), sonst None; Kollaps bei R<=0 und ATR>Threshold

## r29 · 2. GEGENPRÜFUNG (B) · gegenpruefung_8.md
KI = CSI * ATR (nur wenn CSI>0 UND ATR>Threshold), sonst None; Kollaps-Trigger: R<=0 UND ATR>Threshold

## r31 · 4. NACHRECHNUNG (B) · gegenrechnung_8.py
KI = CSI * ATR nur wenn CSI>0 UND ATR<=Threshold, sonst None (besonders bei hohem ATR droht Kollaps)

## r32 · 1. ENTWURF (A) · hypothese_9.md
KI = CSI * ATR IF CSI>0 AND ATR<=Threshold ELSE None; Kollaps IF R<=0 OR (R>0 AND ATR>Threshold)

## r33 · 2. GEGENPRÜFUNG (B) · gegenpruefung_9.md
Kollaps IF R<=0 OR (R>0 AND ATR>>Threshold); KI IF CSI>0 AND NOT Kollaps ELSE None; Ursache IF CSI>0 ELSE None

## r34 · 3. MODELL (A) · modell_9.py
Kollaps IF R<=0 OR (R>0 AND ATR>>Threshold); KI IF CSI>0 AND NOT Kollaps ELSE None; Ursache IF CSI>0

## r36 · 1. ENTWURF (A) · hypothese_10.md
Kollaps = (R<=0) OR (R>0 AND ATR>=Threshold); KI = CSI*ATR IF (CSI>0 AND NOT Kollaps) ELSE None

## r37 · 2. GEGENPRÜFUNG (B) · gegenpruefung_10.md
Kollaps = (R<=0) OR (R>0 AND ATR>=Threshold); KI = CSI*ATR IF (CSI>0 AND NOT Kollaps) ELSE None

## r38 · 3. MODELL (A) · modell_10.py
Kollaps = (R<=0) OR (R>0 AND ATR>=Threshold); KI = CSI*ATR IF (CSI>0 AND NOT Kollaps) ELSE None

## r39 · 4. NACHRECHNUNG (B) · gegenrechnung_10.py
Kollaps = (R<=0) OR (R>0 AND ATR > Threshold * 1.5); KI = CSI*ATR IF (CSI>0 AND NOT Kollaps) ELSE None

## r40 · 1. ENTWURF (A) · hypothese_11.md
Kollaps = (R<=0) OR (R>0 AND ATR > Threshold * 1.5); KI = CSI*ATR IF (CSI>0 AND NOT Kollaps) ELSE None

## r41 · 2. GEGENPRÜFUNG (B) · gegenpruefung_11.md
Kollaps = (R<=0) OR (R>0 AND ATR >= Threshold); KI = CSI*ATR IF (CSI>0 AND NOT Kollaps) ELSE None

## r42 · 3. MODELL (A) · modell_11.py
Collapse = (R<=0) OR (R>0 AND ATR>=Threshold); KI = CSI*ATR IF (CSI>0 AND NOT Collapse) ELSE None

## r43 · 4. NACHRECHNUNG (B) · gegenrechnung_11.py
Collapse = (R<=0) OR (R>0 AND ATR>=Threshold); KI = CSI*ATR IF (CSI>0 AND NOT Collapse) ELSE None; crisis_cause = 'ATR' IF (CSI>0 AND Collapse) ELSE None

## r44 · 1. ENTWURF (A) · hypothese_12.md
Collapse = (R<=0) OR (R>0 AND ATR>=Threshold); KI = CSI*ATR IF (CSI>0 AND NOT Collapse) ELSE None; CrisisCause = 'ATR' IF (CSI>0 AND Collapse) ELSE None

## r45 · 2. GEGENPRÜFUNG (B) · gegenpruefung_12.md
Collapse = (R<=0) OR (R>0 AND ATR > Threshold * 2.5); KI = CSI*ATR IF (CSI>0 AND NOT Collapse) ELSE None; CrisisCause = 'ATR' IF (CSI>0 AND Collapse) ELSE None

## r46 · 3. MODELL (A) · modell_12.py
Collapse = (R<=0) OR (R>0 AND ATR > Threshold * 2.5); KI = CSI*ATR IF (CSI>0 AND NOT Collapse) ELSE None; CrisisCause = 'ATR' IF (CSI>0 AND Collapse) ELSE None

## r48 · 1. ENTWURF (A) · hypothese_13.md
Collapse = (R<=0) or (ATR>=Threshold); KI = CSI*ATR if CSI>0 and not Collapse else None

## r49 · 2. GEGENPRÜFUNG (B) · gegenpruefung_13.md
Collapse = (R<=0) or (ATR>=Threshold); KI = CSI*ATR if CSI>0 and not Collapse else None

## r50 · 3. MODELL (A) · modell_13.py
Collapse = (R<=0) or (ATR>=Threshold); KI = CSI*ATR if CSI>0 and not Collapse else None

## r53 · 2. GEGENPRÜFUNG (B) · gegenpruefung_14.md
Collapse if R<=0 or ATR>=Threshold; KI only if CSI>0 and not Collapse

## r54 · 3. MODELL (A) · modell_14.py
Collapse if R<=0 or ATR>=Threshold; KI only if CSI>0 and not Collapse

## r55 · 4. NACHRECHNUNG (B) · gegenrechnung_14.py
Collapse if R<=0 or ATR>=Threshold; KI only if CSI>0 and not Collapse

## r56 · 1. ENTWURF (A) · hypothese_15.md
Collapse if R<=0 or ATR>=Threshold; KI only if CSI>0 and not Collapse

## r57 · 2. GEGENPRÜFUNG (B) · gegenpruefung_15.md
Collapse if R<=0 or ATR>=Threshold; KI only if CSI>0 and not Collapse

## r60 · 1. ENTWURF (A) · hypothese_16.md
Collapse if R<=0 or ATR>=Threshold; KI calc only if CSI>0 and not Collapse

## r61 · 2. GEGENPRÜFUNG (B) · gegenpruefung_16.md
Collapse if R<=0 or ATR>=Threshold; KI calc only if CSI>0 and not Collapse

## r62 · 3. MODELL (A) · modell_16.py
Collapse if R<=0 or ATR>=Threshold; KI calc only if CSI>0 and not Collapse

## r64 · 1. ENTWURF (A) · hypothese_17.md
Collapse if (R <= 0) or (ATR >= Threshold)

## r65 · 2. GEGENPRÜFUNG (B) · gegenpruefung_17.md
Collapse if (R <= 0) or (ATR >= Threshold)

## r66 · 3. MODELL (A) · modell_17.py
Collapse if (R <= 0) or (ATR >= Threshold)

## r67 · 4. NACHRECHNUNG (B) · gegenrechnung_17.py
Collapse = (R <= 0) or (ATR >= Threshold)

## r68 · 1. ENTWURF (A) · hypothese_18.md
Collapse = (R <= 0) or (ATR >= Threshold)

## r69 · 2. GEGENPRÜFUNG (B) · gegenpruefung_18.md
Collapse = (R <= 0) or (ATR >= Threshold)

## r70 · 3. MODELL (A) · modell_18.py
Collapse = (R <= 0) or (ATR >= Threshold)

## r72 · 1. ENTWURF (A) · hypothese_19.md
Collapse = (R <= 0) or (ATR >= Threshold)

## r73 · 2. GEGENPRÜFUNG (B) · gegenpruefung_19.md
Collapse = (R <= 0) or (ATR >= Threshold)

## r75 · 4. NACHRECHNUNG (B) · gegenrechnung_19.py
Collapse = (R <= 0) or (ATR > Threshold); KI aktiv nur wenn stable=True

## r76 · 1. ENTWURF (A) · hypothese_20.md
Collapse = (R <= 0) or (ATR >= Threshold)

## r77 · 2. GEGENPRÜFUNG (B) · gegenpruefung_20.md
Collapse = (R <= 0) or (ATR >= Threshold)

## r78 · 3. MODELL (A) · modell_20.py
Collapse = (R <= 0) or (ATR >= Threshold)

## r79 · 4. NACHRECHNUNG (B) · gegenrechnung_20.py
Collapse = (R <= 0) or (ATR >= Threshold)

## r80 · 1. ENTWURF (A) · hypothese_21.md
Freeze = (R == 0) and (ATR == 0)

## r81 · 2. GEGENPRÜFUNG (B) · gegenpruefung_21.md
Freeze = (R == 0) and (ATR == 0)

## r82 · 3. MODELL (A) · modell_21.py
Freeze = (R == 0) and (ATR == 0)

## r83 · 4. NACHRECHNUNG (B) · gegenrechnung_21.py
Freeze = (R == 0) and (ATR == 0); Alle anderen Zustände sind nicht FROZEN.

## r84 · 1. ENTWURF (A) · hypothese_22.md
CRISIS = (R < 5) and (ATR > 4)

## r85 · 2. GEGENPRÜFUNG (B) · gegenpruefung_22.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r86 · 3. MODELL (A) · modell_22.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r88 · 1. ENTWURF (A) · hypothese_23.md
CRISIS = (R <= 0) or (ATR >= THRESHOLD) or ((R > 0) and (ATR > MAX_WORKLOAD))

## r89 · 2. GEGENPRÜFUNG (B) · gegenpruefung_23.md
CRISIS = (R <= 0) or (ATR >= THRESHOLD)

## r91 · 4. NACHRECHNUNG (B) · gegenrechnung_23.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r92 · 1. ENTWURF (A) · hypothese_24.md
Stable if (R > 0) and (ATR < Threshold)

## r93 · 2. GEGENPRÜFUNG (B) · gegenpruefung_24.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r94 · 3. MODELL (A) · modell_24.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r95 · 4. NACHRECHNUNG (B) · gegenrechnung_24.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r96 · 1. ENTWURF (A) · hypothese_25.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r97 · 2. GEGENPRÜFUNG (B) · gegenpruefung_25.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r98 · 3. MODELL (A) · modell_25.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r99 · 4. NACHRECHNUNG (B) · gegenrechnung_25.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r100 · 1. ENTWURF (A) · hypothese_26.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r101 · 2. GEGENPRÜFUNG (B) · gegenpruefung_26.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r102 · 3. MODELL (A) · modell_26.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r103 · 4. NACHRECHNUNG (B) · gegenrechnung_26.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r104 · 1. ENTWURF (A) · hypothese_27.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r105 · 2. GEGENPRÜFUNG (B) · gegenpruefung_27.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r106 · 3. MODELL (A) · modell_27.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r108 · 1. ENTWURF (A) · hypothese_28.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r109 · 2. GEGENPRÜFUNG (B) · gegenpruefung_28.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r110 · 3. MODELL (A) · modell_28.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r111 · 4. NACHRECHNUNG (B) · gegenrechnung_28.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r112 · 1. ENTWURF (A) · hypothese_29.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r113 · 2. GEGENPRÜFUNG (B) · gegenpruefung_29.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r114 · 3. MODELL (A) · modell_29.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r115 · 4. NACHRECHNUNG (B) · gegenrechnung_29.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r116 · 1. ENTWURF (A) · hypothese_30.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r117 · 2. GEGENPRÜFUNG (B) · gegenpruefung_30.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r118 · 3. MODELL (A) · modell_30.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r119 · 4. NACHRECHNUNG (B) · gegenrechnung_30.py
CRISIS = (R <= 0) or (ATR >= Threshold)

## r120 · 1. ENTWURF (A) · hypothese_31.md
CRISIS = (R <= 0) or (ATR >= Threshold)

## r121 · 2. GEGENPRÜFUNG (B) · gegenpruefung_31.md
CRISIS = (R <= 0) and (ATR >= Threshold)

## r122 · 3. MODELL (A) · modell_31.py
CRISIS = (R <= 0) and (ATR >= Threshold)

## r124 · 1. ENTWURF (A) · hypothese_32.md
CRISIS = (R <= 0) or (ATR >= Threshold and R < ATR)

## r125 · 2. GEGENPRÜFUNG (B) · gegenpruefung_32.md
CRISIS = (R <= 0) or (Puffer < 0)

## r126 · 3. MODELL (A) · modell_32.py
CRISIS = (R <= 0) or (Puffer < 0)

## r127 · 4. NACHRECHNUNG (B) · gegenrechnung_32.py
CRISIS = (R <= 0) or (Puffer < 0)

## r128 · 1. ENTWURF (A) · hypothese_33.md
CRISIS = (R <= 0) or (Puffer < 0); Puffer = R - (ATR / Threshold)

## r129 · 2. GEGENPRÜFUNG (B) · gegenpruefung_33.md
CRISIS = (R <= 0) or (Puffer < 0); Puffer = R - (ATR / Threshold)

## r130 · 3. MODELL (A) · modell_33.py
CRISIS = (R <= 0) or (Puffer < 0); Puffer = R - (ATR / Threshold)

## r131 · 4. NACHRECHNUNG (B) · gegenrechnung_33.py
CRISIS = (R <= 0) or (Puffer < 0); Puffer = R - (ATR / Threshold)

## r132 · 1. ENTWURF (A) · hypothese_34.md
CRISIS = (R <= 0) or (R - (ATR / Stabilitätsfaktor) < 0)

## r133 · 2. GEGENPRÜFUNG (B) · gegenpruefung_34.md
CRISIS = (R <= 0) or (Puffer < 0); Priorität: R<=0 > Puffer<0; Umverteilung nur bei R>0 und Puffer>=0

## r134 · 3. MODELL (A) · modell_34.py
CRISIS = (R <= 0) or (Puffer < 0), wobei Puffer = R - (ATR / Threshold)

## r135 · 4. NACHRECHNUNG (B) · gegenrechnung_34.py
CRISIS = (R <= 0) or (Puffer < 0), wobei Puffer = R - (ATR / Threshold)

## r136 · 1. ENTWURF (A) · hypothese_35.md
Puffer = R - (ATR / Threshold); CRISIS = (R <= 0) or (Puffer < 0)

## r137 · 2. GEGENPRÜFUNG (B) · gegenpruefung_35.md
Puffer = R - (ATR / Threshold); CRISIS = (R <= 0) or (Puffer < 0)

## r138 · 3. MODELL (A) · modell_35.py
CRISIS = (R <= 0) or (R - (ATR / Threshold) < 0)

## r140 · 1. ENTWURF (A) · hypothese_36.md
ATR > (R * Threshold) => Priorität_nicht_kritisch *= 0.5

## r141 · 2. GEGENPRÜFUNG (B) · gegenpruefung_36.md
ATR <= (R * Threshold) ist keine Bedingung für Heilung, da ein negativer Puffer nie durch interne Mechanismen ausgeglichen werden kann. Die Regel muss als 'Irreversibler Kollaps' definiert werden.

## r142 · 3. MODELL (A) · modell_36.py
Puffer = R - (ATR / Threshold); Kollaps wenn Puffer <= 0

## r144 · 1. ENTWURF (A) · hypothese_37.md
Puffer = R - (ATR / Threshold); Kollaps irreversibel bei Puffer <= 0

## r145 · 2. GEGENPRÜFUNG (B) · gegenpruefung_37.md
Puffer = R - (ATR / Threshold); Kollaps irreversibel bei Puffer <= 0. Keine interne Regel kann Puffer > 0 erzeugen, wenn R und ATR fest sind.

## r146 · 3. MODELL (A) · modell_37.py
Puffer = R - (ATR / Threshold); Kollaps irreversibel bei Puffer <= 0

## r147 · 4. NACHRECHNUNG (B) · gegenrechnung_37.py
Puffer = R - (ATR / Threshold); Kollaps irreversibel bei Puffer <= 0; Arbeitsteilung kann thermodynamischen Defizit nicht kompensieren.

## r148 · 1. ENTWURF (A) · hypothese_38.md
Puffer = R - (ATR / Threshold); Kollaps irreversibel bei Puffer <= 0

## r149 · 2. GEGENPRÜFUNG (B) · gegenpruefung_38.md
Puffer = R - (ATR / Threshold); Kollaps irreversibel bei Puffer <= 0

## r150 · 3. MODELL (A) · modell_38.py
Puffer = R - (ATR / Threshold); Kollaps irreversibel bei Puffer <= 0

## r151 · 4. NACHRECHNUNG (B) · gegenrechnung_38.py
Puffer = R - (ATR / Threshold); Kollaps irreversibel bei Puffer <= 0; Arbeitsteilung kann Defizit nicht kompensieren.

## r152 · 1. ENTWURF (A) · hypothese_39.md
ATR_korrektur = max(0, ATR - (R * 2))

## r153 · 2. GEGENPRÜFUNG (B) · gegenpruefung_39.md
ATR_korrektur = max(0, ATR - (R * 2))

## r156 · 1. ENTWURF (A) · hypothese_40.md
Puffer = R - (ATR_korrektur / Threshold); Trigger: Puffer < 0.3 AND ATR > 5 -> ATR_korrektur = max(0, ATR - (R * 2))

## r157 · 2. GEGENPRÜFUNG (B) · gegenpruefung_40.md
ATR_korrektur = max(0, ATR - (R * 2)) -> FALSCH; Korrektur: Kein Heilungsmechanismus implementieren, nur Warnung bei Puffer < 0.3 ausgeben.

## r158 · 3. MODELL (A) · modell_40.py
Puffer = R - (ATR / Threshold)

## r159 · 4. NACHRECHNUNG (B) · gegenrechnung_40.py
ATR_korrektur = R * Threshold (Minimierung des Verbrauchs bis zur Kollapsgrenze)

## r160 · 1. ENTWURF (A) · hypothese_41.md
ATR_neu = R * Threshold

## r161 · 2. GEGENPRÜFUNG (B) · gegenpruefung_41.md
ATR_neu = max(0, R - (ATR * 0.5)) # Reduktion nur bis zur Kollapsgrenze, keine Heilung

## r163 · 4. NACHRECHNUNG (B) · gegenrechnung_41.py
ATR_neu = max(0, R - (ATR * 0.5))

## r164 · 1. ENTWURF (A) · hypothese_42.md
ATR_neu = max(0, R - (ATR * 0.5))

## r165 · 2. GEGENPRÜFUNG (B) · gegenpruefung_42.md
ATR_neu = max(0, R - (ATR * 0.5))

## r166 · 3. MODELL (A) · modell_42.py
ATR_neu = max(0, R - (ATR * 0.5))

## r167 · 4. NACHRECHNUNG (B) · gegenrechnung_42.py
ATR_neu = R

## r168 · 1. ENTWURF (A) · hypothese_43.md
ATR_neu = R; if Puffer < 0: Kollaps aktiviert

## r169 · 2. GEGENPRÜFUNG (B) · gegenpruefung_43.md
ATR_neu = max(0, R); if Puffer < 0: ATR = 0; else: ATR = R

## r170 · 3. MODELL (A) · modell_43.py
ATR_neu = max(0, R) if Puffer >= 0 else 0.0

## r171 · 4. NACHRECHNUNG (B) · gegenrechnung_43.py
if Puffer < 0: ATR_neu = 0 else: ATR_neu = max(0, R)

## r172 · 1. ENTWURF (A) · hypothese_44.md
if Puffer < 0: ATR_neu = 0 else: ATR_neu = max(0, R)

## r173 · 2. GEGENPRÜFUNG (B) · gegenpruefung_44.md
if Puffer < 0: ATR_neu = 0 else: ATR_neu = max(0, R)

## r174 · 3. MODELL (A) · modell_44.py
if Puffer < 0: ATR_neu = 0 else: ATR_neu = max(0, R)

## r175 · 4. NACHRECHNUNG (B) · gegenrechnung_44.py
if Puffer < 0: ATR_neu = 0 else: ATR_neu = max(0, R)

## r176 · 1. ENTWURF (A) · hypothese_45.md
ATR_neu = max(0, R) if Puffer >= 0 else 0

## r177 · 2. GEGENPRÜFUNG (B) · gegenpruefung_45.md
ATR_neu = 0 if Puffer < 0 else max(0, R)

## r178 · 3. MODELL (A) · modell_45.py
ATR_neu = 0 if Puffer < 0 else max(0, R)

## r179 · 4. NACHRECHNUNG (B) · gegenrechnung_45.py
ATR_neu = 0 if Puffer < 0 else max(0, R)

## r180 · 1. ENTWURF (A) · hypothese_46.md
ATR_neu = 0 if Puffer < 0 else max(0, R)

## r181 · 2. GEGENPRÜFUNG (B) · gegenpruefung_46.md
ATR_neu = 0 if Puffer < 0 else max(0, R)

## r182 · 3. MODELL (A) · modell_46.py
ATR_neu = 0 if Puffer < 0 else max(0, R)

## r184 · 1. ENTWURF (A) · hypothese_47.md
if Puffer < 0 then ATR = 0 else ATR = max(0, R)

## r185 · 2. GEGENPRÜFUNG (B) · gegenpruefung_47.md
if Puffer < 0 then ATR = 0 else ATR = max(0, R)
# Korrektur:
# if Puffer < 0:
#     ATR = 0
#     log('old', Puffer)
# elif Puffer > 0 and ATR_old > 0:
#     ATR = min(R, ATR_old - Puffer) # Arbeitsteilung anpassen
# else:
#     ATR = R

## r187 · 4. NACHRECHNUNG (B) · gegenrechnung_47.py
Wenn Puffer < 0, dann ATR = 0; Prioritätsreduktion nur bei Puffer < -R auslösen.

## r188 · 1. ENTWURF (A) · hypothese_48.md
if Puffer < -R: Trigger_Kritischer_Arbeitsdruck=True; else: Trigger=False

## r189 · 2. GEGENPRÜFUNG (B) · gegenpruefung_48.md
if Puffer < -R and not is_external_shock: Trigger_Kritischer_Arbeitsdruck=True; else: Trigger=False

## r190 · 3. MODELL (A) · modell_48.py
if Puffer < -R and not is_external_shock: Trigger=False; elif Puffer < -R and is_external_shock: Trigger=True

## r192 · 1. ENTWURF (A) · hypothese_49.md
if Puffer < -R and not is_external_shock: Trigger='Autonome Krisenreaktion'; else if Puffer < -R and is_external_shock: Trigger='Externer Schock'

## r193 · 2. GEGENPRÜFUNG (B) · gegenpruefung_49.md
if Puffer < 0 and (Puffer < -R or is_external_shock): Trigger='Kritischer_Arbeitsdruck'; else if Puffer >= 0: Trigger='Normal'

## r194 · 3. MODELL (A) · modell_49.py
if Puffer < 0 and (Puffer < -R or is_external_shock): Trigger='Kritischer_Arbeitsdruck'; else if Puffer >= 0: Trigger='Normal'

## r195 · 4. NACHRECHNUNG (B) · gegenrechnung_49.py
if Puffer < -R: Trigger='Kritischer_Arbeitsdruck'; elif Puffer >= 0: Trigger='Normal'

## r196 · 1. ENTWURF (A) · hypothese_50.md
if Puffer < -R and not is_external_shock: Trigger='Kritischer_Arbeitsdruck'; elif Puffer >= 0: Trigger='Normal'; assert abs(Puffer) > R if Trigger=='Kritischer_Arbeitsdruck' else True

## r197 · 2. GEGENPRÜFUNG (B) · gegenpruefung_50.md
if Puffer < 0 and not is_external_shock: Trigger='Kritischer_Arbeitsdruck'; elif Puffer >= 0: Trigger='Normal'; assert abs(Puffer) > R if Trigger=='Kritischer_Arbeitsdruck' else True

## r198 · 3. MODELL (A) · modell_50.py
Puffer < 0 and not is_external_shock -> Trigger='Kritischer_Arbeitsdruck'; assert abs(Puffer) > R

## r199 · 4. NACHRECHNUNG (B) · gegenrechnung_50.py
Puffer < -R AND not is_external_shock -> Trigger='Kritischer_Arbeitsdruck'; assert Puffer >= -R (Stabilität)

## r200 · 1. ENTWURF (A) · hypothese_51.md
Puffer < -R AND not is_external_shock -> Trigger='Kritischer_Arbeitsdruck'; assert Puffer >= -R (Stabilität)

## r201 · 2. GEGENPRÜFUNG (B) · gegenpruefung_51.md
Puffer < 0 AND not is_external_shock -> Trigger='Kritischer_Arbeitsdruck'; assert Puffer >= -R (Fehler: sollte 'assert False' sein oder Logik angepasst werden)

## r202 · 3. MODELL (A) · modell_51.py
Puffer < 0 AND not is_external_shock -> Trigger='Kritischer_Arbeitsdruck'; assert Puffer >= -R (Fehler)

## r203 · 4. NACHRECHNUNG (B) · gegenrechnung_51.py
Kollaps-Trigger gilt für Puffer < 0; Assert bestätigt Puffer <= -R

## r204 · 1. ENTWURF (A) · hypothese_52.md
if Puffer < 0 and not is_external_shock: Trigger='Kritischer_Arbeitsdruck'; assert Puffer <= -R

## r205 · 2. GEGENPRÜFUNG (B) · gegenpruefung_52.md
if Puffer < 0: Trigger='Kritischer_Arbeitsdruck'; assert Puffer >= -R

## r206 · 3. MODELL (A) · modell_52.py
if Puffer < 0: Trigger='Kritischer_Arbeitsdruck'; assert Puffer >= -R

## r207 · 4. NACHRECHNUNG (B) · gegenrechnung_52.py
if Puffer < -R: Trigger='Kritischer_Arbeitsdruck'; assert Puffer >= -R (nur Werte > -R erlaubt)

## r208 · 1. ENTWURF (A) · hypothese_53.md
if puffer < -r: return "Kritischer_Arbeitsdruck"; assert puffer >= -r

## r209 · 2. GEGENPRÜFUNG (B) · gegenpruefung_53.md
if puffer < -r: return "Kritischer_Arbeitsdruck"; assert puffer >= -r

# Korrigierte Regel
if puffer < -r:
    status = "Kritischer_Arbeitsdruck"
elif puffer < 0:
    status = "Autonome_Krisenreaktion" # Trigger ohne Schock
else:
    status = "Stabil"
assert status in ["Kritischer_Arbeitsdruck", "Autonome_Krisenreaktion", "Stabil"]

## r210 · 3. MODELL (A) · modell_53.py
Puffer < -R => Kollaps; Puffer < 0 (und >= -R) => Autonome Krisenreaktion

## r212 · 1. ENTWURF (A) · hypothese_54.md
-R <= Puffer < 0 => Autonome_Krisenreaktion

## r213 · 2. GEGENPRÜFUNG (B) · gegenpruefung_54.md
-R <= Puffer < 0 => Autonome_Krisenreaktion (Priorität reduzieren) UND Puffer < -R => Kritischer_Arbeitsdruck (Kollaps)

## r216 · 1. ENTWURF (A) · hypothese_55.md
Puffer >= -R && Puffer < 0 => Autonome_Krisenreaktion

## r217 · 2. GEGENPRÜFUNG (B) · gegenpruefung_55.md
Puffer < -R => Kollaps (start_ares1.ps1); Puffer >= -R && Puffer < 0 => Autonome_Krisenreaktion (duo_server.py & HTML)

## r218 · 3. MODELL (A) · modell_55.py
[-R, 0) => Autonome_Krisenreaktion; < -R => Kollaps

## r220 · 1. ENTWURF (A) · hypothese_56.md
ist_autonome_krise = puffer >= -R and puffer < 0

## r221 · 2. GEGENPRÜFUNG (B) · gegenpruefung_56.md
is_autonome_krise = puffer >= -R and puffer < 0

## r222 · 3. MODELL (A) · modell_56.py
is_autonome_krise = puffer >= -R and puffer < 0

## r223 · 4. NACHRECHNUNG (B) · gegenrechnung_56.py
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer < -R

## r224 · 1. ENTWURF (A) · hypothese_57.md
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer < -R

## r225 · 2. GEGENPRÜFUNG (B) · gegenpruefung_57.md
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer <= -R

## r226 · 3. MODELL (A) · modell_57.py
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer <= -R

## r227 · 4. NACHRECHNUNG (B) · gegenrechnung_57.py
is_autonome_krise = puffer >= -R and puffer < 0; is_krise_server = puffer < -R (KORREKTUR: Muss mit A übereinstimmen, um Splitter zu vermeiden)

## r228 · 1. ENTWURF (A) · hypothese_58.md
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer <= -R

## r229 · 2. GEGENPRÜFUNG (B) · gegenpruefung_58.md
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer <= -R

## r230 · 3. MODELL (A) · modell_58.py
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer <= -R

## r231 · 4. NACHRECHNUNG (B) · gegenrechnung_58.py
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer <= -R

## r232 · 1. ENTWURF (A) · hypothese_59.md
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer <= -R

## r233 · 2. GEGENPRÜFUNG (B) · gegenpruefung_59.md
is_autonome_krise = puffer < -R (Konsistenz mit allen drei Komponenten)

## r234 · 3. MODELL (A) · modell_59.py
is_autonome_krise = puffer < -R

## r235 · 4. NACHRECHNUNG (B) · gegenrechnung_59.py
is_autonome_krise = puffer < -R; is_kollaps = puffer <= -R

## r236 · 1. ENTWURF (A) · hypothese_60.md
is_autonome_krise = puffer < -R

## r237 · 2. GEGENPRÜFUNG (B) · gegenpruefung_60.md
is_autonome_krise = puffer >= -R and puffer < 0

## r238 · 3. MODELL (A) · modell_60.py
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer <= -R

## r239 · 4. NACHRECHNUNG (B) · gegenrechnung_60.py
is_autonome_krise = puffer < -R; is_kollaps = puffer <= -R

## r240 · 1. ENTWURF (A) · hypothese_61.md
is_autonome_krise = puffer < -R

## r241 · 2. GEGENPRÜFUNG (B) · gegenpruefung_61.md
is_autonome_krise = puffer >= -R and puffer < 0

## r242 · 3. MODELL (A) · modell_61.py
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer <= -R

## r243 · 4. NACHRECHNUNG (B) · gegenrechnung_61.py
is_autonome_krise = puffer < -R; is_kollaps = puffer <= -R

## r244 · 1. ENTWURF (A) · hypothese_62.md
is_autonome_krise = puffer >= -R and puffer < 0

## r245 · 2. GEGENPRÜFUNG (B) · gegenpruefung_62.md
is_autonome_krise = puffer < -R

## r246 · 3. MODELL (A) · modell_62.py
is_autonome_krise = puffer < -R

## r248 · 1. ENTWURF (A) · hypothese_63.md
is_autonome_krise = -R <= puffer < 0

## r249 · 2. GEGENPRÜFUNG (B) · gegenpruefung_63.md
is_autonome_krise = puffer < -R

## r250 · 3. MODELL (A) · modell_63.py
is_autonome_krise = puffer < -R

## r251 · 4. NACHRECHNUNG (B) · gegenrechnung_63.py
is_autonome_krise = puffer >= -R and puffer < 0

## r252 · 1. ENTWURF (A) · hypothese_64.md
is_autonome_krise = puffer >= -R and puffer < 0

## r253 · 2. GEGENPRÜFUNG (B) · gegenpruefung_64.md
is_autonome_krise = puffer >= -R and puffer < 0

## r254 · 3. MODELL (A) · modell_64.py
is_autonome_krise = puffer >= -R and puffer < 0

## r255 · 4. NACHRECHNUNG (B) · gegenrechnung_64.py
is_autonome_krise = puffer >= -R and puffer < 0

## r256 · 1. ENTWURF (A) · hypothese_65.md
is_autonome_krise = puffer >= -R and puffer < 0

## r258 · 3. MODELL (A) · modell_65.py
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer < -R

## r259 · 4. NACHRECHNUNG (B) · gegenrechnung_65.py
is_autonome_krise = puffer >= -R and puffer < 0; is_kollaps = puffer < -R

## r260 · 1. ENTWURF (A) · hypothese_66.md
is_autonome_krise = puffer >= -R and puffer < 0

## r261 · 2. GEGENPRÜFUNG (B) · gegenpruefung_66.md
is_autonome_krise = puffer >= -R and puffer < 0 (nur im Modell gültig, muss in start_ares1.ps1 und duo_server.py angepasst werden)

## r262 · 3. MODELL (A) · modell_66.py
is_autonome_krise = puffer >= -R and puffer < 0

## r263 · 4. NACHRECHNUNG (B) · gegenrechnung_66.py
is_autonome_krise = puffer >= -R and puffer < 0

## r264 · 1. ENTWURF (A) · hypothese_67.md
is_autonome_krise = puffer >= -R and puffer < 0

## r265 · 2. GEGENPRÜFUNG (B) · gegenpruefung_67.md
is_autonome_krise = puffer < -R

## r266 · 3. MODELL (A) · modell_67.py
is_autonome_krise = puffer >= -R and puffer < 0

## r268 · 1. ENTWURF (A) · hypothese_68.md
CRITICAL_THRESHOLD = -R

## r269 · 2. GEGENPRÜFUNG (B) · gegenpruefung_68.md
CRITICAL_THRESHOLD = -R; is_autonome_krise = puffer < CRITICAL_THRESHOLD

## r270 · 3. MODELL (A) · modell_68.py
puffer < CRITICAL_THRESHOLD

## r271 · 4. NACHRECHNUNG (B) · gegenrechnung_68.py
is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0

## r272 · 1. ENTWURF (A) · hypothese_69.md
is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0

## r273 · 2. GEGENPRÜFUNG (B) · gegenpruefung_69.md
is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0

## r274 · 3. MODELL (A) · modell_69.py
is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0

## r275 · 4. NACHRECHNUNG (B) · gegenrechnung_69.py
is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0

## r276 · 1. ENTWURF (A) · hypothese_70.md
is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0 where CRITICAL_THRESHOLD = -5.0

## r277 · 2. GEGENPRÜFUNG (B) · gegenpruefung_70.md
is_autonome_krise = puffer < CRITICAL_THRESHOLD and puffer > -R

## r278 · 3. MODELL (A) · modell_70.py
is_autonome_krise = puffer < CRITICAL_THRESHOLD and puffer > -R

## r279 · 4. NACHRECHNUNG (B) · gegenrechnung_70.py
is_autonome_krise = puffer < CRITICAL_THRESHOLD and puffer > -R (KORREKTUR ZU: is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0)

## r280 · 1. ENTWURF (A) · hypothese_71.md
is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0

## r281 · 2. GEGENPRÜFUNG (B) · gegenpruefung_71.md
is_autonome_krise = puffer < CRITICAL_THRESHOLD and puffer > -R

## r282 · 3. MODELL (A) · modell_71.py
is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0

## r283 · 4. NACHRECHNUNG (B) · gegenrechnung_71.py
is_autonome_krise = puffer >= -R and puffer < CRITICAL_THRESHOLD

## r284 · 1. ENTWURF (A) · hypothese_72.md
is_autonome_krise = puffer >= -5.0 and puffer < 0

## r285 · 2. GEGENPRÜFUNG (B) · gegenpruefung_72.md
is_autonome_krise = puffer < -5.0 and puffer > -R

## r286 · 3. MODELL (A) · modell_72.py
is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0

## r287 · 4. NACHRECHNUNG (B) · gegenrechnung_72.py
is_autonome_krise = puffer >= -R and puffer < CRITICAL_THRESHOLD

## r288 · 1. ENTWURF (A) · hypothese_73.md
is_autonome_krise = puffer >= -R and puffer < CRITICAL_THRESHOLD

## r289 · 2. GEGENPRÜFUNG (B) · gegenpruefung_73.md
is_autonome_krise = puffer < -R

## r291 · 4. NACHRECHNUNG (B) · gegenrechnung_73.py
is_autonomous_crisis = puffer >= -R and puffer < CRITICAL_THRESHOLD

## r292 · 1. ENTWURF (A) · hypothese_74.md
is_autonome_krise = puffer < -R

## r293 · 2. GEGENPRÜFUNG (B) · gegenpruefung_74.md
is_autonome_krise = puffer >= -R and puffer < CRITICAL_THRESHOLD

## r294 · 3. MODELL (A) · modell_74.py
is_autonome_krise = puffer >= -R and puffer < CRITICAL_THRESHOLD

## r295 · 4. NACHRECHNUNG (B) · gegenrechnung_74.py
is_autonome_krise = puffer < -R

## r296 · 1. ENTWURF (A) · hypothese_75.md
prioritaet_umsetzung = if puffer >= -R and puffer < CRITICAL_THRESHOLD then set_non_critical_to_2 else keep_current_priority

## r298 · 3. MODELL (A) · modell_75.py
is_autonome_krise = puffer < -R

## r299 · 4. NACHRECHNUNG (B) · gegenrechnung_75.py
is_autonome_krise = puffer < -R

## r300 · 1. ENTWURF (A) · hypothese_76.md
is_autonome_krise = puffer < -R; prioritaet_ueberschalten = -R <= puffer < CRITICAL_THRESHOLD

## r301 · 2. GEGENPRÜFUNG (B) · gegenpruefung_76.md
prioritaet_ueberschalten = false; is_autonome_krise = puffer < -R

## r302 · 3. MODELL (A) · modell_76.py
is_autonome_krise = puffer < -R; prioritaet_ueberschalten = False

## r303 · 4. NACHRECHNUNG (B) · gegenrechnung_76.py
Krise: puffer < -R; Prioritaet: -R <= puffer < CRITICAL_THRESHOLD

## r304 · 1. ENTWURF (A) · hypothese_77.md
Krise: puffer < -R; Prioritaet: -R <= puffer < CRITICAL_THRESHOLD

## r305 · 2. GEGENPRÜFUNG (B) · gegenpruefung_77.md
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD)

## r306 · 3. MODELL (A) · modell_77.py
Krise: puffer < -R; PrioritaetUmschaltung: -R <= puffer < CRITICAL_THRESHOLD

## r307 · 4. NACHRECHNUNG (B) · gegenrechnung_77.py
Krise: puffer < -R; PrioritaetUmschaltung: -R <= puffer < CRITICAL_THRESHOLD

## r308 · 1. ENTWURF (A) · hypothese_78.md
RessourcenUmlenkung = (-R <= puffer < CRITICAL_THRESHOLD)

## r309 · 2. GEGENPRÜFUNG (B) · gegenpruefung_78.md
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) AND stabilisierungsvalidierung(puffer)

## r310 · 3. MODELL (A) · modell_78.py
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) AND stabilisierungsvalidierung(puffer)

## r311 · 4. NACHRECHNUNG (B) · gegenrechnung_78.py
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) AND critical_task AND abs(puffer + R) < 1.0

## r312 · 1. ENTWURF (A) · hypothese_79.md
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) and critical_task and abs(puffer + R) < 1.0

## r313 · 2. GEGENPRÜFUNG (B) · gegenpruefung_79.md
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) and critical_task and stabilisierungsvalidieren()

## r314 · 3. MODELL (A) · modell_79.py
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) and critical_task and stabilisierungsvalidieren()

## r315 · 4. NACHRECHNUNG (B) · gegenrechnung_79.py
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) and critical_task and stabilisierungsvalidieren()

## r316 · 1. ENTWURF (A) · hypothese_80.md
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) and critical_task and stabilisierungsvalidieren()

## r317 · 2. GEGENPRÜFUNG (B) · gegenpruefung_80.md
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) and critical_task and abs(puffer + R) < 1.0 and stabilisierungsvalidieren()

## r320 · 1. ENTWURF (A) · hypothese_81.md
abs(puffer+R)<1.0 AND stabilisierungsvalidieren()

## r321 · 2. GEGENPRÜFUNG (B) · gegenpruefung_81.md
abs(puffer+R)<1.0 AND stabilisierungsvalidieren()

## r322 · 3. MODELL (A) · modell_81.py
abs(puffer+R)<1.0 AND stabilisierungsvalidieren()

## r323 · 4. NACHRECHNUNG (B) · gegenrechnung_81.py
abs(puffer+R)<1.0 AND stabilisierungsvalidieren()

## r324 · 1. ENTWURF (A) · hypothese_82.md
abs(puffer+R) >= 1.0 AND stabilisierungsvalidieren() == False

## r325 · 2. GEGENPRÜFUNG (B) · gegenpruefung_82.md
abs(puffer+R) < 1.0 AND stabilisierungsvalidieren() == True

## r326 · 3. MODELL (A) · modell_82.py
abs(puffer+R) < 1.0 AND stabilisierungsvalidieren() == True

## r327 · 4. NACHRECHNUNG (B) · gegenrechnung_82.py
abs(puffer+R) < 1.0 AND stabilisierungsvalidieren() == True

## r328 · 1. ENTWURF (A) · hypothese_83.md
Krisen_Ausloeser = (P < CRITICAL_THRESHOLD) AND (abs(puffer+R) >= 1.0) AND (stabilisierungsvalidieren() == False)

## r329 · 2. GEGENPRÜFUNG (B) · gegenpruefung_83.md
Krisen_Ausloeser = (P < CRITICAL_THRESHOLD) AND (abs(puffer+R) >= 1.0) AND (stabilisierungsvalidieren() == False)

## r331 · 4. NACHRECHNUNG (B) · gegenrechnung_83.py
Krisenaktivierung <=> abs(puffer+R) < 1.0

## r332 · 1. ENTWURF (A) · hypothese_84.md
abs(puffer+R) < 1.0 AND stabilisierungsvalidieren() == False

## r333 · 2. GEGENPRÜFUNG (B) · gegenpruefung_84.md
abs(puffer+R) < 1.0 AND stabilisierungsvalidieren() == False

## r334 · 3. MODELL (A) · modell_84.py
abs(puffer+R) < 1.0 AND stabilisierungsvalidieren() == False

## r335 · 4. NACHRECHNUNG (B) · gegenrechnung_84.py
Krise ausgelöst wenn sf > 1.0 ODER (sf == 1.0 UND stabilisierungsvalidieren(sf) == False)

## r336 · 1. ENTWURF (A) · hypothese_85.md
crisis = abs(p+R) > 1.0 or (abs(p+R) == 1.0 and not stabilisierungsvalidieren())

## r337 · 2. GEGENPRÜFUNG (B) · gegenpruefung_85.md
crisis = abs(p + R) > 1.0

## r338 · 3. MODELL (A) · modell_85.py
crisis = abs(p + r) > 1.0

## r339 · 4. NACHRECHNUNG (B) · gegenrechnung_85.py
Krise aktiviert nur wenn sf > 1.0, sonst (inklusive sf=1.0) ist keine Krise aktiv.

## r340 · 1. ENTWURF (A) · hypothese_86.md
sf > 1.0 -> Krise aktiv; sf == 1.0 -> Optimaler Betrieb

## r341 · 2. GEGENPRÜFUNG (B) · gegenpruefung_86.md
sf > 1.0 -> Krise; sf < 1.0 -> Unterlastung/Wartebetrieb; sf == 1.0 -> Optimaler Betrieb (kein Aktion)

## r342 · 3. MODELL (A) · modell_86.py
sf > 1.0 -> Krise; sf == 1.0 -> Optimaler Betrieb

## r343 · 4. NACHRECHNUNG (B) · gegenrechnung_86.py
sf > 1.0 -> Krise; sf == 1.0 -> Maximale Auslastung (kein Krisenstatus, aber systemkritischer Zustand)

## r344 · 1. ENTWURF (A) · hypothese_87.md
sf > 1.0 -> Krise; sf == 1.0 -> Maximale Auslastung

## r345 · 2. GEGENPRÜFUNG (B) · gegenpruefung_87.md
Krisen_Aktivierung <=> sf > 1.0; Maximalauslastung <=> sf == 1.0

## r346 · 3. MODELL (A) · modell_87.py
Krisen_Aktivierung <=> sf > 1.0; Maximalauslastung <=> sf == 1.0

## r347 · 4. NACHRECHNUNG (B) · gegenrechnung_87.py
Krisen_Aktivierung <=> sf > 1.0; Maximalauslastung <=> sf == 1.0 (ohne Instabilität)

## r348 · 1. ENTWURF (A) · hypothese_88.md
Krise <=> sf > 1.0; MaxAusl <=> sf == 1.0

## r349 · 2. GEGENPRÜFUNG (B) · gegenpruefung_88.md
Krise <=> sf > 1.0; MaxAusl <=> sf == 1.0

## r350 · 3. MODELL (A) · modell_88.py
Krise <=> sf > 1.0; MaxAusl <=> sf == 1.0

## r351 · 4. NACHRECHNUNG (B) · gegenrechnung_88.py
sf = (P + R)/4.0 + P/4.0; Krise <=> sf > 1.0

## r352 · 1. ENTWURF (A) · hypothese_89.md
sf = (P + R) / 4.0 + P / 4.0; if sf > 1.0: crisis_active=True, work_load=0.75

## r353 · 2. GEGENPRÜFUNG (B) · gegenpruefung_89.md
sf = (R - |P|) / 4.0; if sf > 1.0: crisis_active=True

## r354 · 3. MODELL (A) · modell_89.py
sf = (R - P) / 4.0; if sf > 1.0: crisis=True

## r355 · 4. NACHRECHNUNG (B) · gegenrechnung_89.py
sf = (R + abs(P)) / 4.0; if sf > 1.0: crisis=True

## r356 · 1. ENTWURF (A) · hypothese_90.md
sf=(R+abs(P))/4.0; if sf>1.0: crisis_mode=True, work_load=0.75

## r357 · 2. GEGENPRÜFUNG (B) · gegenpruefung_90.md
sf=(R+P)/4.0; crisis_mode=(sf<0.0) || (sf>1.0)

## r358 · 3. MODELL (A) · modell_90.py
sf=(R+P)/4.0; crisis_mode=(sf<0.0) or (sf>1.0)

## r360 · 1. ENTWURF (A) · hypothese_91.md
sf = (R + P) / 4.0; crisis if sf < 0.0 else false

## r361 · 2. GEGENPRÜFUNG (B) · gegenpruefung_91.md
sf = (R - abs(P)) / 4.0

## r362 · 3. MODELL (A) · modell_91.py
sf = (R - abs(P)) / 4.0; Krise bei sf <= 0.0

## r363 · 4. NACHRECHNUNG (B) · gegenrechnung_91.py
sf = (R + P) / 4.0; Krise bei sf < 0.0

## r364 · 1. ENTWURF (A) · hypothese_92.md
sf = (R + P) / 4.0; Krise bei sf < 0.0

## r365 · 2. GEGENPRÜFUNG (B) · gegenpruefung_92.md
sf = (R + P) / 4.0; if sf < -1.0: crisis='COLLAPSE'; elif sf < 0.0: crisis='CRITICAL'; else: crisis='NORMAL'

## r366 · 3. MODELL (A) · modell_92.py
sf=(R+P)/4.0; if sf<-1.0: COLLAPSE elif sf<0.0: CRITICAL else NORMAL

## r367 · 4. NACHRECHNUNG (B) · gegenrechnung_92.py
sf=(R+P)/4.0; if sf<-1.0: COLLAPSE elif sf<0.0: CRITICAL else NORMAL

## r368 · 1. ENTWURF (A) · hypothese_93.md
sf = (R + P) / 4.0; if sf < -1.0: COLLAPSE else if sf < 0.0: CRITICAL else NORMAL

## r369 · 2. GEGENPRÜFUNG (B) · gegenpruefung_93.md
sf = (R + P) / 4.0; if sf < -1.0: COLLAPSE else if sf < 0.0: CRITICAL else NORMAL

## r370 · 3. MODELL (A) · modell_93.py
sf=(R+P)/4.0; if sf<-1.0: COLLAPSE else if sf<0.0: CRITICAL else NORMAL

## r371 · 4. NACHRECHNUNG (B) · gegenrechnung_93.py
sf=(R+P)/4.0; if sf<-1.0: COLLAPSE else if sf<0.0: CRITICAL else NORMAL

## r372 · 1. ENTWURF (A) · hypothese_94.md
sf=(R+P)/4.0; if sf<-1.0 then COLLAPSE else if sf<0.0 then CRITICAL else NORMAL

## r373 · 2. GEGENPRÜFUNG (B) · gegenpruefung_94.md
sf=(R+P)/4.0; if sf<-1.0 then COLLAPSE else if sf<0.0 then CRITICAL else NORMAL

## r376 · 1. ENTWURF (A) · hypothese_95.md
sf=(R+P)/4.0; if sf<-1.0: Status='ALARM_ROT', Work=0%; assert abs(sf - (-2.5)) < 1e-6

## r377 · 2. GEGENPRÜFUNG (B) · gegenpruefung_95.md
sf = (R + P) / 4.0; if sf < -1.0: Status='ALARM_ROT', Work=0%; assert abs(sf - (-2.5)) < 1e-6

## r378 · 3. MODELL (A) · modell_95.py
sf=(R+P)/4.0; if sf<-1.0: ALARM_ROT, Work=0%

## r379 · 4. NACHRECHNUNG (B) · gegenrechnung_95.py
sf=(R+P)/4.0; if sf<-1.0: ALARM_ROT, Work=0%; assert abs(sf - (-2.5)) < 1e-6

## r380 · 1. ENTWURF (A) · hypothese_96.md
sf=(R+P)/4.0; if sf < -1.0 then ALARM_ROT and Work=0%

## r381 · 2. GEGENPRÜFUNG (B) · gegenpruefung_96.md
sf=(R+P)/4.0; if sf < -1.0 then Status='ALARM_ROT' and Work=0%; assert abs(sf - (-2.5)) < 1e-6

## r382 · 3. MODELL (A) · modell_96.py
sf=(R+P)/4.0; if sf < -1.0 then ALARM_ROT, Work=0%

## r383 · 4. NACHRECHNUNG (B) · gegenrechnung_96.py
sf=(R+P)/4.0; if sf < -1.0 then ALARM_ROT, Work=0% (mit exakter numerischer Validierung)

## r384 · 1. ENTWURF (A) · hypothese_97.md
sf=(R+P)/4.0; if sf<-1.0 then ALARM_ROT, Work=0%

## r385 · 2. GEGENPRÜFUNG (B) · gegenpruefung_97.md
sf = (R + P) / 4.0; if sf < -1.0: Status='ALARM_ROT', Work=0%; assert abs(sf - (-2.5)) < 1e-9

## r386 · 3. MODELL (A) · modell_97.py
sf=(R+P)/4.0; if sf<-1.0: ALARM_ROT, Work=0%

## r387 · 4. NACHRECHNUNG (B) · gegenrechnung_97.py
sf=(R+P)/4.0; if sf<-1.0: ALARM_ROT, Work=0%

## r388 · 1. ENTWURF (A) · hypothese_98.md
sf=(R+P)/4.0; if sf<-1.0: ALARM_ROT, Work=0%

## r389 · 2. GEGENPRÜFUNG (B) · gegenpruefung_98.md
sf=(R+P)/4.0; if sf<-1.0: ALARM_ROT, Work=0%

## r390 · 3. MODELL (A) · modell_98.py
sf=(R+P)/4.0; if sf<-1.0: ALARM_ROT, Work=0%

## r391 · 4. NACHRECHNUNG (B) · gegenrechnung_98.py
sf=(R+P)/4.0; if sf<-1.0: ALARM_ROT, Work=0%

## r392 · 1. ENTWURF (A) · hypothese_99.md
sf=(R+P)/4.0; if sf<-1.0: ALARM_ROT, Work=0%

## r393 · 2. GEGENPRÜFUNG (B) · gegenpruefung_99.md
sf = (R + P) / 4.0; if sf < -1.0: ALARM_ROT, Work=0%

## r394 · 3. MODELL (A) · modell_99.py
sf = (R + P) / 4.0; if sf < -1.0: ALARM_ROT, Work=0%

## r395 · 4. NACHRECHNUNG (B) · gegenrechnung_99.py
sf = (R + P) / 4.0; if sf < -2.0: ALARM_ROT, Work=0%

## r396 · 1. ENTWURF (A) · hypothese_100.md
sf=(R+P)/4.0; if sf < -2.0: ALARM_ROT else Work=sf*4

## r397 · 2. GEGENPRÜFUNG (B) · gegenpruefung_100.md
sf=(R+P)/4.0; if sf <= -2.5: ALARM_ROT, Work=0% else Work=sf*4

## r398 · 3. MODELL (A) · modell_100.py
sf=(R+P)/4.0; if sf <= -2.5: ALARM_ROT, Work=0% else Work=sf*4

## r399 · 4. NACHRECHNUNG (B) · gegenrechnung_100.py
sf=(R+P)/4.0; if sf < -2.5: ALARM_ROT, Work=0% elif sf == -2.5: CRITICAL_LIMIT, Work=0% else Work=sf*4

## r400 · 1. ENTWURF (A) · hypothese_101.md
sf=(R+P)/4.0; if sf<=-2.5:ALARM_ROT,Work=0% elif sf==-2.5:CRITICAL_LIMIT,Work=0% else:Work=sf*4

## r401 · 2. GEGENPRÜFUNG (B) · gegenpruefung_101.md
sf=(R+P)/4.0; if sf == -2.5: status="CRITICAL_LIMIT", Work=0% elif sf < -2.5: status="ALARM_ROT", Work=0% else: Work=sf*4

## r402 · 3. MODELL (A) · modell_101.py
sf=(R+P)/4.0; if sf==-2.5: CRITICAL_LIMIT else if sf<-2.5: ALARM_ROT

## r403 · 4. NACHRECHNUNG (B) · gegenrechnung_101.py
sf <= -2.5 löst CRITICAL_LIMIT aus, sf < -2.5 löst ALARM_ROT aus

## r404 · 1. ENTWURF (A) · hypothese_102.md
if sf == -2.5: CRITICAL_LIMIT else if sf < -2.5: ALARM_ROT

## r405 · 2. GEGENPRÜFUNG (B) · gegenpruefung_102.md
sf <= -2.5: ALARM_ROT (Work=0%); sf == -2.5: CRITICAL_LIMIT (Work=0%, kein Alarm)

## r406 · 3. MODELL (A) · modell_102.py
sf=(R+P)/4.0; if sf<=-2.5: ALARM_ROT; if abs(sf-(-2.5))<eps: CRITICAL_LIMIT

## r407 · 4. NACHRECHNUNG (B) · gegenrechnung_102.py
ALARM_ROT bei sf < -2.5; CRITICAL_LIMIT bei sf == -2.5

## r408 · 1. ENTWURF (A) · hypothese_103.md
ALARM_ROT: sf < -2.5 | CRITICAL_LIMIT: abs(sf - (-2.5)) < 1e-9

## r409 · 2. GEGENPRÜFUNG (B) · gegenpruefung_103.md
ALARM_ROT: sf < -2.5 | CRITICAL_LIMIT: abs(sf - (-2.5)) < 1e-9

## r410 · 3. MODELL (A) · modell_103.py
ALARM_ROT: sf < -2.5 / CRITICAL_LIMIT: abs(sf - (-2.5)) < 1e-9

## r411 · 4. NACHRECHNUNG (B) · gegenrechnung_103.py
CRITICAL_LIMIT: sf == -2.5 / ALARM_ROT: sf < -2.5

## r412 · 1. ENTWURF (A) · hypothese_104.md
sf == -2.5 (CRITICAL_LIMIT) / sf < -2.5 (ALARM_ROT)

## r413 · 2. GEGENPRÜFUNG (B) · gegenpruefung_104.md
CRITICAL_LIMIT: abs(sf - (-2.5)) < 1e-9 (Toleranzprüfung)
ALARM_ROT: sf < -2.5 (strikte Unterschreitung)

## r414 · 3. MODELL (A) · modell_104.py
CRITICAL_LIMIT: abs(sf - (-2.5)) < 1e-9; ALARM_ROT: sf < -2.5

## r415 · 4. NACHRECHNUNG (B) · gegenrechnung_104.py
CRITICAL_LIMIT: sf == -2.5; ALARM_ROT: sf < -2.5

## r416 · 1. ENTWURF (A) · hypothese_105.md
sf == -2.5 => CRITICAL_LIMIT; sf < -2.5 => ALARM_ROT

## r417 · 2. GEGENPRÜFUNG (B) · gegenpruefung_105.md
CRITICAL_LIMIT: abs(sf - (-2.5)) < 1e-9; ALARM_ROT: sf < -2.5

## r418 · 3. MODELL (A) · modell_105.py
CRITICAL_LIMIT: abs(sf - (-2.5)) < 1e-9; ALARM_ROT: sf < -2.5

## r419 · 4. NACHRECHNUNG (B) · gegenrechnung_105.py
CRITICAL_LIMIT: sf == -2.5; ALARM_ROT: sf < -2.5

## r420 · 1. ENTWURF (A) · hypothese_106.md
sf == -2.5 (CRITICAL_LIMIT) | sf < -2.5 (ALARM_ROT)

## r421 · 2. GEGENPRÜFUNG (B) · gegenpruefung_106.md
CRITICAL_LIMIT: abs(sf - (-2.5)) < 1e-9; ALARM_ROT: sf < -2.5

## r422 · 3. MODELL (A) · modell_106.py
CRITICAL_LIMIT: abs(sf - (-2.5)) < 1e-9; ALARM_ROT: sf < -2.5

## r423 · 4. NACHRECHNUNG (B) · gegenrechnung_106.py
CRITICAL_LIMIT: sf == -2.5; ALARM_ROT: sf < -2.5

## r424 · 1. ENTWURF (A) · hypothese_107.md
CRITICAL_LIMIT: abs(sf + 2.5) < 1e-9; ALARM_ROT: sf < -2.5 - 1e-9

## r425 · 2. GEGENPRÜFUNG (B) · gegenpruefung_107.md
CRITICAL_LIMIT: abs(sf - (-2.5)) < 1e-9; ALARM_ROT: sf < -2.5 - 1e-9

## r426 · 3. MODELL (A) · modell_107.py
CRITICAL_LIMIT: abs(sf + 2.5) < 1e-9; ALARM_ROT: sf < -2.5 - 1e-9

## r427 · 4. NACHRECHNUNG (B) · gegenrechnung_107.py
CRITICAL_LIMIT: abs(sf + 2.5) < 1e-9; ALARM_ROT: sf < -2.5 - 1e-9

## r428 · 1. ENTWURF (A) · hypothese_108.md
CRITICAL_LIMIT: abs(sf + 2.5) < 1e-9; ALARM_ROT: sf < -2.5

## r429 · 2. GEGENPRÜFUNG (B) · gegenpruefung_108.md
CRITICAL_LIMIT: abs(sf + 2.5) < 1e-9; ALARM_ROT: sf < -2.5 - 1e-9

## r430 · 3. MODELL (A) · modell_108.py
CRITICAL_LIMIT: abs(sf + 2.5) < 1e-9; ALARM_ROT: sf < -2.5 - 1e-9

## r431 · 4. NACHRECHNUNG (B) · gegenrechnung_108.py
CRITICAL_LIMIT: abs(sf + 2.5) < epsilon; ALARM_ROT: sf < -2.5 - epsilon

## r432 · 1. ENTWURF (A) · hypothese_109.md
CRITICAL_LIMIT = abs(sf + 2.5) < 1e-9 AND ALARM_ROT = sf < -2.5

## r433 · 2. GEGENPRÜFUNG (B) · gegenpruefung_109.md
CRITICAL_LIMIT = (sf == -2.5) AND ALARM_ROT = (sf < -2.5)

## r434 · 3. MODELL (A) · modell_109.py
CRITICAL_LIMIT = (sf == -2.5) AND ALARM_ROT = (sf < -2.5)

## r435 · 4. NACHRECHNUNG (B) · gegenrechnung_109.py
CRITICAL_LIMIT = abs(sf - (-2.5)) < 1e-9 AND ALARM_ROT = sf < -2.5

## r436 · 1. ENTWURF (A) · hypothese_110.md
CRITICAL_LIMIT = abs(sf - (-2.5)) < 1e-9 AND ALARM_ROT = sf < -2.5

## r437 · 2. GEGENPRÜFUNG (B) · gegenpruefung_110.md
CRITICAL_LIMIT = abs(sf + 2.5) < 1e-9 AND ALARM_ROT = sf < -2.5

## r438 · 3. MODELL (A) · modell_110.py
CRITICAL_LIMIT = abs(sf + 2.5) < 1e-9 AND ALARM_ROT = sf < -2.5

## r440 · 1. ENTWURF (A) · hypothese_111.md
CRITICAL_LIMIT = abs(sf + 2.5) < 1e-9

## r441 · 2. GEGENPRÜFUNG (B) · gegenpruefung_111.md
CRITICAL_LIMIT = (sf == -2.5)

## r442 · 3. MODELL (A) · modell_111.py
CRITICAL_LIMIT = (sf == -2.5)

## r444 · 1. ENTWURF (A) · hypothese_112.md
abs(sf + 2.5) < 1e-9

## r445 · 2. GEGENPRÜFUNG (B) · gegenpruefung_112.md
CRITICAL_LIMIT: sf == -2.5; ALARM_ROT: abs(rot - 90.0) < 1e-9

## r446 · 3. MODELL (A) · modell_112.py
CRITICAL_LIMIT: sf == -2.5; ALARM_ROT: abs(rot - 90.0) < 1e-9

## r447 · 4. NACHRECHNUNG (B) · gegenrechnung_112.py
CRITICAL_LIMIT nutzt Toleranz `abs(sf + 2.5) < epsilon` für numerische Stabilität, ALARM_ROT nutzt strikte Vergleichung.

## r448 · 1. ENTWURF (A) · hypothese_113.md
CRITICAL_LIMIT: abs(sf + 2.5) < 1e-9; ALARM_ROT: rot == 90.0

## r449 · 2. GEGENPRÜFUNG (B) · gegenpruefung_113.md
CRITICAL_LIMIT: sf == -2.5; ALARM_ROT: abs(rot - 90.0) < 1e-9

## r450 · 3. MODELL (A) · modell_113.py
CRITICAL_LIMIT: sf == -2.5; ALARM_ROT: abs(rot - 90.0) < 1e-9

## r451 · 4. NACHRECHNUNG (B) · gegenrechnung_113.py
CRITICAL_LIMIT nutzt `abs(sf - (-2.5)) < 1e-9` zur Toleranz von Float-Rundungsfehlern, ALARM_ROT bleibt strikt bei `rot == 90.0`.

## r452 · 1. ENTWURF (A) · hypothese_114.md
abs(workload - target) < 1e-9 for assignment, workload == 1.0 for safety_protocol

## r453 · 2. GEGENPRÜFUNG (B) · gegenpruefung_114.md
workload == 1.0 for safety_protocol; abs(workload - target) < 1e-9 only for non-critical assignments

## r454 · 3. MODELL (A) · modell_114.py
CRITICAL_LIMIT nutzt workload == 1.0; ALARM_ROT nutzt abs(rotation - target) < 1e-9

## r455 · 4. NACHRECHNUNG (B) · gegenrechnung_114.py
CRITICAL_LIMIT nutzt `abs(workload - target) < 1e-9`; ALARM_ROT nutzt `abs(rotation - target) < 1e-9`

## r457 · 2. GEGENPRÜFUNG (B) · gegenpruefung_115.md
CRITICAL_LIMIT nutzt `workload == 1.0` (exakt), ALARM_ROT nutzt Toleranz (`abs(r - target) < 1e-9`).

## r458 · 3. MODELL (A) · modell_115.py
CRITICAL_LIMIT: workload == 1.0; ALARM_ROT: abs(r - target) < 1e-9

## r459 · 4. NACHRECHNUNG (B) · gegenrechnung_115.py
CRITICAL_LIMIT: abs(workload - 1.0) < 1e-9; ALARM_ROT: abs(rotation - target) < 1e-9

## r460 · 1. ENTWURF (A) · hypothese_116.md
CRITICAL_LIMIT: workload == 1.0

## r461 · 2. GEGENPRÜFUNG (B) · gegenpruefung_116.md
abs(workload - 1.0) < 1e-9

## r462 · 3. MODELL (A) · modell_116.py
abs(workload - CRITICAL_LIMIT) < TOLERANCE

## r463 · 4. NACHRECHNUNG (B) · gegenrechnung_116.py
CRITICAL_LIMIT nutzt strikte Gleichheit `workload == CRITICAL_LIMIT`, ALARM_ROT nutzt Toleranz.

## r464 · 1. ENTWURF (A) · hypothese_117.md
abs(workload - 1.0) < 1e-9

## r465 · 2. GEGENPRÜFUNG (B) · gegenpruefung_117.md
workload == 1.0

## r466 · 3. MODELL (A) · modell_117.py
CRITICAL_LIMIT nutzt workload == 1.0, ALARM_ROT nutzt abs(r - limit) < TOLERANCE

## r467 · 4. NACHRECHNUNG (B) · gegenrechnung_117.py
CRITICAL_LIMIT nutzt Toleranzformel `abs(workload - limit) < TOLERANCE` für numerische Robustheit.

## r468 · 1. ENTWURF (A) · hypothese_118.md
abs(workload - 1.0) < 1e-9

## r469 · 2. GEGENPRÜFUNG (B) · gegenpruefung_118.md
workload == 1.0

## r470 · 3. MODELL (A) · modell_118.py
CRITICAL_LIMIT nutzt exakte Gleichheitsprüfung (workload == 1.0), ALARM_ROT nutzt Toleranzformel (abs(angle - limit) < tolerance)

## r471 · 4. NACHRECHNUNG (B) · gegenrechnung_118.py
CRITICAL_LIMIT nutzt Toleranzformel abs(workload - limit) < tolerance, ALARM_ROT nutzt exakte Prüfung

## r472 · 1. ENTWURF (A) · hypothese_119.md
CRITICAL_LIMIT: workload == 1.0; ALARM_ROT: abs(angle - 0.95) < 1e-9

## r473 · 2. GEGENPRÜFUNG (B) · gegenpruefung_119.md
CRITICAL_LIMIT: abs(workload - 1.0) < 1e-9; ALARM_ROT: abs(angle - 0.95) < 1e-9

## r474 · 3. MODELL (A) · modell_119.py
CRITICAL_LIMIT: abs(workload - 1.0) < 1e-9; ALARM_ROT: abs(angle - 0.95) == 0.0

## r475 · 4. NACHRECHNUNG (B) · gegenrechnung_119.py
CRITICAL_LIMIT nutzt strikte Gleichheitsprüfung `workload == self.CRITICAL_LIMIT`, ALARM_ROT behält Toleranzformel bei.

## r476 · 1. ENTWURF (A) · hypothese_120.md
CRITICAL_LIMIT: workload == self.CRITICAL_LIMIT; ALARM_ROT: abs(angle - limit) < 1e-4

## r477 · 2. GEGENPRÜFUNG (B) · gegenpruefung_120.md
CRITICAL_LIMIT: abs(workload - 1.0) < 1e-9

## r478 · 3. MODELL (A) · modell_120.py
abs(workload - 1.0) < 1e-9

## r481 · 2. GEGENPRÜFUNG (B) · gegenpruefung_121.md
CRITICAL_LIMIT: workload == self.CRITICAL_LIMIT (keine Toleranz)

## r482 · 3. MODELL (A) · modell_121.py
CRITICAL_LIMIT: workload == self.CRITICAL_LIMIT

## r483 · 4. NACHRECHNUNG (B) · gegenrechnung_121.py
CRITICAL_LIMIT: workload == self.CRITICAL_LIMIT (STRICT), ALARM_ROT: abs(workload - threshold) < 1e-9 (TOLE)

## r484 · 1. ENTWURF (A) · hypothese_122.md
CRITICAL_LIMIT: workload == self.CRITICAL_LIMIT; ALARM_ROT: abs(workload - threshold) < 1e-9

## r485 · 2. GEGENPRÜFUNG (B) · gegenpruefung_122.md
CRITICAL_LIMIT: abs(workload - self.CRITICAL_LIMIT) < 1e-9

## r486 · 3. MODELL (A) · modell_122.py
abs(workload - self.CRITICAL_LIMIT) < 1e-9

## r487 · 4. NACHRECHNUNG (B) · gegenrechnung_122.py
abs(workload - self.CRITICAL_LIMIT) < 1e-9

## r489 · 2. GEGENPRÜFUNG (B) · gegenpruefung_123.md
workload == self.CRITICAL_LIMIT

## r490 · 3. MODELL (A) · modell_123.py
workload == self.CRITICAL_LIMIT

## r491 · 4. NACHRECHNUNG (B) · gegenrechnung_123.py
abs(workload - self.CRITICAL_LIMIT) < self.TOLERANCE

## r492 · 1. ENTWURF (A) · hypothese_124.md
abs(workload - self.CRITICAL_LIMIT) < self.TOLERANCE

## r493 · 2. GEGENPRÜFUNG (B) · gegenpruefung_124.md
abs(workload - self.CRITICAL_LIMIT) < self.TOLERANCE

## r494 · 3. MODELL (A) · modell_124.py
abs(workload - self.CRITICAL_LIMIT) < self.TOLERANCE

## r495 · 4. NACHRECHNUNG (B) · gegenrechnung_124.py
workload == CRITICAL_LIMIT -> STABLE; abs(workload - CRITICAL_LIMIT) < TOLERANCE -> COLLAPSE

## r496 · 1. ENTWURF (A) · hypothese_125.md
workload == CRITICAL_LIMIT -> STABLE else abs(workload - CRITICAL_LIMIT) < TOLERANCE -> COLLAPSE

## r497 · 2. GEGENPRÜFUNG (B) · gegenpruefung_125.md
workload == CRITICAL_LIMIT -> STABLE; else abs(workload - CRITICAL_LIMIT) >= TOLERANCE -> COLLAPSE

## r498 · 3. MODELL (A) · modell_125.py
workload == CRITICAL_LIMIT -> STABLE; else abs(workload - CRITICAL_LIMIT) >= TOLERANCE -> COLLAPSE

## r499 · 4. NACHRECHNUNG (B) · gegenrechnung_125.py
workload == CRITICAL_LIMIT -> STABLE; abs(workload - CRITICAL_LIMIT) >= TOLERANCE -> COLLAPSE; sonst OPERATIONAL

## r500 · 1. ENTWURF (A) · hypothese_126.md
if workload == CRITICAL_LIMIT: STABLE; elif abs(workload - CRITICAL_LIMIT) >= TOLERANCE: COLLAPSE; else: OPERATIONAL

## r501 · 2. GEGENPRÜFUNG (B) · gegenpruefung_126.md
if workload == CRITICAL_LIMIT: COLLAPSE; elif abs(workload - CRITICAL_LIMIT) < TOLERANCE: OPERATIONAL; else: STABLE

## r502 · 3. MODELL (A) · modell_126.py
if workload == CRITICAL_LIMIT: COLLAPSE; elif abs(workload - CRITICAL_LIMIT) < TOLERANCE: OPERATIONAL; else: STABLE

## r504 · 1. ENTWURF (A) · hypothese_127.md
if workload == self.CRITICAL_LIMIT: return 'COLLAPSE'; else: return 'STABLE'

## r505 · 2. GEGENPRÜFUNG (B) · gegenpruefung_127.md
if workload == self.CRITICAL_LIMIT: return 'STABLE'; elif abs(workload - self.CRITICAL_LIMIT) >= TOLERANCE: return 'COLLAPSE'; else: return 'OPERATIONAL'

## r506 · 3. MODELL (A) · modell_127.py
if workload == CRITICAL_LIMIT: COLLAPSE; elif abs(workload - CRITICAL_LIMIT) >= TOLERANCE: OPERATIONAL; else: STABLE

## r507 · 4. NACHRECHNUNG (B) · gegenrechnung_127.py
if workload == CRITICAL_LIMIT: COLLAPSE; elif abs(workload - CRITICAL_LIMIT) >= TOLERANCE: OPERATIONAL; else: STABLE

## r508 · 1. ENTWURF (A) · hypothese_128.md
if workload == CRITICAL_LIMIT: COLLAPSE; elif abs(workload - CRITICAL_LIMIT) >= TOLERANCE: OPERATIONAL; else: STABLE

## r509 · 2. GEGENPRÜFUNG (B) · gegenpruefung_128.md
if workload == CRITICAL_LIMIT: COLLAPSE; elif abs(workload - CRITICAL_LIMIT) < TOLERANCE: STABLE; else: OPERATIONAL

## r510 · 3. MODELL (A) · modell_128.py
if workload == CRITICAL_LIMIT: COLLAPSE; elif abs(workload - CRITICAL_LIMIT) < TOLERANCE: STABLE; else: OPERATIONAL

## r511 · 4. NACHRECHNUNG (B) · gegenrechnung_128.py
if workload == CRITICAL_LIMIT: COLLAPSE; elif abs(workload - CRITICAL_LIMIT) < TOLERANCE: STABLE; else: OPERATIONAL

## r512 · 1. ENTWURF (A) · hypothese_129.md
if total_resources < required_threshold: CRITICAL; elif abs(total_resources - required_threshold) < TOLERANCE: STABLE; else: OPERATIONAL

## r513 · 2. GEGENPRÜFUNG (B) · gegenpruefung_129.md
if total_resources == required_threshold: CRITICAL; elif abs(total_resources - required_threshold) < TOLERANCE: STABLE; else: OPERATIONAL

## r514 · 3. MODELL (A) · modell_129.py
if resources == required: CRITICAL; elif abs(resources - required) < TOLERANCE: STABLE; else: OPERATIONAL

## r515 · 4. NACHRECHNUNG (B) · gegenrechnung_129.py
if resources == required: CRITICAL; elif abs(resources - required) >= TOLERANCE: OPERATIONAL; else: STABLE

## r516 · 1. ENTWURF (A) · hypothese_130.md
if resources == required_threshold: CRITICAL; elif abs(resources - required_threshold) >= TOLERANCE: OPERATIONAL; else: STABLE

## r517 · 2. GEGENPRÜFUNG (B) · gegenpruefung_130.md
if resources == required_threshold: CRITICAL; elif abs(resources - required_threshold) < TOLERANCE: STABLE; else: CRITICAL

## r518 · 3. MODELL (A) · modell_130.py
if resources == required: CRITICAL; elif abs(resources - required) < TOLERANCE: STABLE; else: CRITICAL

## r519 · 4. NACHRECHNUNG (B) · gegenrechnung_130.py
if resources == required: return "CRITICAL"; else: return "STABLE"

## r520 · 1. ENTWURF (A) · hypothese_131.md
if resources == required: return "CRITICAL"; else: return "CRITICAL"

## r521 · 2. GEGENPRÜFUNG (B) · gegenpruefung_131.md
if resources == required and is_critical_param: return "CRITICAL"; elif abs(resources - required) < TOLERANCE: return "STABLE"; else: return "CRITICAL"

## r522 · 3. MODELL (A) · modell_131.py
if is_critical_param and resources == required: CRITICAL; elif abs(resources - required) < TOLERANCE: STABLE; else: CRITICAL

## r523 · 4. NACHRECHNUNG (B) · gegenrechnung_131.py
Exakte Werte sind STABLE; nur Abweichungen > 2*TOLERANCE führen zu CRITICAL; alle anderen (inkl. Toleranzbereich) sind STABLE.

## r524 · 1. ENTWURF (A) · hypothese_132.md
if abs(r - req) <= tolerance: STABLE else if is_critical and (r > req + buffer): CRITICAL else: STABLE

## r525 · 2. GEGENPRÜFUNG (B) · gegenpruefung_132.md
if r == req: STABLE elif is_critical and abs(r - req) > 0: CRITICAL else: STABLE

## r526 · 3. MODELL (A) · modell_132.py
if r == req: STABLE elif is_critical and abs(r - req) > 0: CRITICAL else: STABLE

## r527 · 4. NACHRECHNUNG (B) · gegenrechnung_132.py
if r == req: STABLE elif is_critical: CRITICAL else: STABLE

## r528 · 1. ENTWURF (A) · hypothese_133.md
if is_critical and r != req: CRITICAL elif abs(r - req) <= tolerance: STABLE else: CRITICAL

## r529 · 2. GEGENPRÜFUNG (B) · gegenpruefung_133.md
if is_critical and abs(r - req) > tolerance: CRITICAL elif r == req: STABLE else: STABLE

## r530 · 3. MODELL (A) · modell_133.py
if is_critical and abs(r - req) > tolerance: CRITICAL elif r == req: STABLE else: STABLE

## r531 · 4. NACHRECHNUNG (B) · gegenrechnung_133.py
if is_critical and abs(r - req) > tolerance: CRITICAL elif is_critical and abs(r - req) <= tolerance: STABLE else: CRITICAL

## r532 · 1. ENTWURF (A) · hypothese_134.md
if is_critical and abs(r - req) <= tolerance: return "STABLE" else: return "CRITICAL"

## r533 · 2. GEGENPRÜFUNG (B) · gegenpruefung_134.md
if is_critical and r == req: return "STABLE" else: return "CRITICAL"

## r534 · 3. MODELL (A) · modell_134.py
if is_critical and r == req: return STABLE else if not is_critical and r >= req: return STABLE else: return CRITICAL

## r535 · 4. NACHRECHNUNG (B) · gegenrechnung_134.py
if resource == required: return STABLE else: return CRITICAL (Gilt für alle Parameter-Typen)

## r536 · 1. ENTWURF (A) · hypothese_135.md
if is_critical and resource != required: return CRITICAL else if not is_critical and abs(resource - required) <= tolerance * required: return STABLE else: return CRITICAL

## r537 · 2. GEGENPRÜFUNG (B) · gegenpruefung_135.md
if is_critical and resource != required:
    return CRITICAL
elif not is_critical and abs(resource - required) <= tolerance * required:
    return STABLE
else:
    return CRITICAL

## r538 · 3. MODELL (A) · modell_135.py
if is_critical and resource != required: CRITICAL elif not is_critical and abs(resource - required) <= tolerance * required: STABLE else: CRITICAL

## r539 · 4. NACHRECHNUNG (B) · gegenrechnung_135.py
if is_critical and abs(resource - required) > 0: CRITICAL elif not is_critical and abs(resource - required) <= tolerance * required: STABLE else: STABLE

## r540 · 1. ENTWURF (A) · hypothese_136.md
if is_critical and resource != required: CRITICAL elif not is_critical and abs(resource - required) <= tolerance * required: STABLE else: STABLE

## r541 · 2. GEGENPRÜFUNG (B) · gegenpruefung_136.md
if is_critical and resource != required: return "CRITICAL" elif not is_critical and abs(resource - required) <= tolerance * required: return "STABLE" else: return "STABLE"

## r542 · 3. MODELL (A) · modell_136.py
if is_critical: return STABLE if resource == required else CRITICAL; elif tolerance_check: return STABLE; else: return CRITICAL

## r543 · 4. NACHRECHNUNG (B) · gegenrechnung_136.py
if is_critical: return STABLE if resource == required else CRITICAL; elif tolerance_check: return STABLE; else: return CRITICAL

## r545 · 2. GEGENPRÜFUNG (B) · gegenpruefung_137.md
if is_critical:
    if resource < required:
        return "CRITICAL"  # Nur Mangel löst Kollaps aus
    elif resource > required:
        return "STABLE"   # Überschuss ist stabil (nicht kritisch)
    else:
        return "STABLE"   # Exakte Gleichheit ist stabil
elif abs(resource - required) <= 0.05 * required:
    return "STABLE"
else:
    return "CRITICAL"

## r546 · 3. MODELL (A) · modell_137.py
Kritisch: resource==required->STABLE, sonst CRITICAL. Operativ: |diff|<=tolerance->STABLE, sonst CRITICAL.

## r547 · 4. NACHRECHNUNG (B) · gegenrechnung_137.py
Kritisch: resource < required -> CRITICAL, sonst STABLE. Operativ: diff <= tolerance * required -> STABLE, sonst CRITICAL.

## r548 · 1. ENTWURF (A) · hypothese_138.md
if is_critical and resource < required: CRITICAL elif is_critical and resource == required: STABLE elif abs(resource - required) <= tolerance * required: STABLE else: CRITICAL

## r549 · 2. GEGENPRÜFUNG (B) · gegenpruefung_138.md
if is_critical:
    if resource < required:
        return "CRITICAL"
    elif resource == required:
        return "STABLE"
    else: # resource > required
        return "CRITICAL"
else:
    # Operative Parameter mit Toleranz
    if abs(resource - required) <= tolerance * required:
        return "STABLE"
    else:
        return "CRITICAL"

## r550 · 3. MODELL (A) · modell_138.py
if is_critical: (resource < required -> CRITICAL; resource == required -> STABLE; else -> CRITICAL) else: (abs(diff) <= tol -> STABLE; else -> CRITICAL)

## r552 · 1. ENTWURF (A) · hypothese_139.md
Kritisch: resource==required->STABLE sonst CRITICAL; Operativ: abs(diff)<=tolerance->STABLE sonst CRITICAL

## r553 · 2. GEGENPRÜFUNG (B) · gegenpruefung_139.md
Kritisch: (resource != required) OR (resource <= 0) -> CRITICAL; Operativ: abs(resource - required) > tolerance -> CRITICAL; sonst STABLE.

## r554 · 3. MODELL (A) · modell_139.py
Kritisch: (resource != required) OR (resource <= 0) -> CRITICAL; Operativ: abs(resource - required) > tolerance -> CRITICAL; sonst STABLE.

## r555 · 4. NACHRECHNUNG (B) · gegenrechnung_139.py
Kritisch: (resource != required) OR (resource <= 0) -> CRITICAL; Operativ: abs(resource - required) > tolerance -> CRITICAL; sonst STABLE.

## r556 · 1. ENTWURF (A) · hypothese_140.md
if r<=0 or (is_c and r!=req): CRITICAL elif abs(r-req)>tol: CRITICAL else: STABLE

## r557 · 2. GEGENPRÜFUNG (B) · gegenpruefung_140.md
if r <= 0: CRITICAL # Null/Negativ löst immer Kollaps\nelif is_c and abs(r - req) > tol: CRITICAL # Kritisch + Abweichung > Tolerance\nelse: STABLE # Exakt oder Überschuss bei kritischen Parametern (oder operativ toleriert)

## r558 · 3. MODELL (A) · modell_140.py
Nur Mangel (r<=0) löst Kollaps aus; kritische Abweichung > Tolerance löst Kollaps aus; exakte Gleichheit ist STABLE.

## r560 · 1. ENTWURF (A) · hypothese_141.md
if r <= 0 or (is_c and abs(r - req) > tol): return "CRITICAL" else: return "STABLE"

## r561 · 2. GEGENPRÜFUNG (B) · gegenpruefung_141.md
if r <= 0 or (is_critical and abs(r - req) > tol): return "CRITICAL" else: return "STABLE"

# Korrektur für start_ares1.ps1 & duo_server.py
# Prüfen auf Speicherüberlauf bei negativen Werten
# is_critical muss explizit übergeben werden

## r562 · 3. MODELL (A) · modell_141.py
if r <= 0 or (is_critical and abs(r - req) > tol): CRITICAL else STABLE

## r564 · 1. ENTWURF (A) · hypothese_142.md
Kollaps nur bei r <= 0; STABLE bei r > 0 (auch mit Überschuss)

## r565 · 2. GEGENPRÜFUNG (B) · gegenpruefung_142.md
Kollaps nur bei r <= 0; STABLE bei r > 0 (auch mit Überschuss); Speicherüberlauf prüfen.

## r566 · 3. MODELL (A) · modell_142.py
Kollaps nur bei r <= 0; STABLE bei r > 0 mit Toleranz; Speicherüberlauf prüfen.

## r567 · 4. NACHRECHNUNG (B) · gegenrechnung_142.py
Kollaps tritt nur bei r <= 0 auf; Überschuss (> required) ist STABLE und toleriert beliebige Abweichungen ohne CRITICAL-Zustand.

## r568 · 1. ENTWURF (A) · hypothese_143.md
Kollaps iff r <= 0; STABLE otherwise; Overflow if r < 0

## r569 · 2. GEGENPRÜFUNG (B) · gegenpruefung_143.md
Kollaps iff r <= 0; STABLE otherwise; Overflow if r < 0; tolerance must be passed explicitly to start_ares1.ps1

## r571 · 4. NACHRECHNUNG (B) · gegenrechnung_143.py
Kollaps tritt nur bei r <= 0 auf; Überschuss (> required) ist STABLE unabhängig von der Differenzgröße; Speicherüberlauf wird bei negativen Werten explizit geprüft.

## r572 · 1. ENTWURF (A) · hypothese_144.md
Kollaps: r <= 0; STABLE: r > 0; Overflow: r < -inf

## r573 · 2. GEGENPRÜFUNG (B) · gegenpruefung_144.md
Kollaps: r <= 0; STABLE: r > 0 (toleranz-unabhängig); Overflow: r < -inf

## r574 · 3. MODELL (A) · modell_144.py
Kollaps: r <= 0; STABLE: r > 0; Overflow: r < -inf

## r575 · 4. NACHRECHNUNG (B) · gegenrechnung_144.py
Kollaps: r <= 0; STABLE: r > 0 (unabhängig von tolerance); OVERFLOW: r < -inf

## r576 · 1. ENTWURF (A) · hypothese_145.md
Kollaps: r <= 0; STABLE: r > 0; OVERFLOW: r = -inf

## r577 · 2. GEGENPRÜFUNG (B) · gegenpruefung_145.md
Kollaps: r <= 0 UND (available - required) < tolerance; STABLE: r > 0 UND (available - required) >= tolerance; OVERFLOW: r = -inf

## r578 · 3. MODELL (A) · modell_145.py
Kollaps: r <= 0 AND (available - required) < tolerance; STABLE: r > 0 AND (available - required) >= tolerance; OVERFLOW: r = -inf

## r579 · 4. NACHRECHNUNG (B) · gegenrechnung_145.py
Kollaps: r <= 0 AND (available - required) < tolerance; STABLE: r > 0 (unabhängig von Diff); CRITICAL: r <= 0 AND (available - required) >= tolerance

## r580 · 1. ENTWURF (A) · hypothese_146.md
status = 'COLLAPSE' if r<=0 and diff<tol else ('CRITICAL' if r<=0 and diff>=tol else ('STABLE' if r>0 and diff>=tol else 'UNKNOWN'))

## r581 · 2. GEGENPRÜFUNG (B) · gegenpruefung_146.md
status = 'COLLAPSE' if r<=0 and diff<tol else ('CRITICAL' if r<=0 and diff>=tol else ('STABLE' if r>0 else 'UNKNOWN'))

## r582 · 3. MODELL (A) · modell_146.py
status = 'COLLAPSE' if r<=0 and diff<tol else ('CRITICAL' if r<=0 and diff>=tol else ('STABLE' if r>0 and diff>=tol else 'UNKNOWN'))

## r583 · 4. NACHRECHNUNG (B) · gegenrechnung_146.py
status = 'COLLAPSE' if r<=0 and diff<tol else ('CRITICAL' if r<=0 and diff>=tol else ('STABLE' if r>0 and diff>=tol else 'UNKNOWN'))

## r584 · 1. ENTWURF (A) · hypothese_147.md
status = 'COLLAPSE' if r<=0 and diff<tol else ('CRITICAL' if r<=0 and diff>=tol else ('STABLE' if r>0 and diff>=tol else 'UNKNOWN'))

## r585 · 2. GEGENPRÜFUNG (B) · gegenpruefung_147.md
status = 'COLLAPSE' if r <= 0 and diff < tolerance else ('CRITICAL' if r <= 0 and diff >= tolerance else ('STABLE' if r > 0 else 'UNKNOWN'))

## r586 · 3. MODELL (A) · modell_147.py
status = 'COLLAPSE' if r <= 0 and diff < tolerance else ('CRITICAL' if r <= 0 and diff >= tolerance else ('STABLE' if r > 0 and diff >= tolerance else 'UNKNOWN'))

## r587 · 4. NACHRECHNUNG (B) · gegenrechnung_147.py
Kollaps: r=0 UND diff<0; CRITICAL: r>0 UND diff<tolerance; OVERFLOW: r<0; STABLE: sonst.

## r588 · 1. ENTWURF (A) · hypothese_148.md
if r < 0: OVERFLOW elif r == 0 and diff < 0: COLLAPSE elif r > 0 and diff < tol: CRITICAL else: STABLE

## r589 · 2. GEGENPRÜFUNG (B) · gegenpruefung_148.md
if r < 0: OVERFLOW elif r == 0 and diff < 0: COLLAPSE elif r > 0 and diff < tolerance: CRITICAL else: STABLE

## r590 · 3. MODELL (A) · modell_148.py
if r < 0: OVERFLOW elif r == 0 and diff < 0: COLLAPSE elif r > 0 and diff < tolerance: CRITICAL else: STABLE

## r592 · 1. ENTWURF (A) · hypothese_149.md
if r < 0: return "OVERFLOW" elif r == 0 and diff < 0: return "COLLAPSE" elif r > 0 and diff < tolerance: return "CRITICAL" else: return "STABLE"

## r593 · 2. GEGENPRÜFUNG (B) · gegenpruefung_149.md
if r < 0 and diff >= 0: return "OVERFLOW" elif r == 0 and diff < 0: return "COLLAPSE" elif r > 0 and diff < tolerance: return "CRITICAL" else: return "STABLE"

## r594 · 3. MODELL (A) · modell_149.py
if r < 0: OVERFLOW; elif r == 0 and diff < 0: COLLAPSE; elif r > 0 and diff < tolerance: CRITICAL; else: STABLE

## r595 · 4. NACHRECHNUNG (B) · gegenrechnung_149.py
if r == 0 and diff < 0: COLLAPSE; elif r < 0 and diff >= 0: OVERFLOW; elif r > 0 and diff < tolerance: CRITICAL; else: STABLE

## r596 · 1. ENTWURF (A) · hypothese_150.md
if r==0 and diff<0: COLLAPSE elif r<0: OVERFLOW elif r>0 and diff<tol: CRITICAL else: STABLE

## r597 · 2. GEGENPRÜFUNG (B) · gegenpruefung_150.md
if r==0 and diff<0: COLLAPSE elif r<0 and diff>=0: OVERFLOW elif r>0 and diff<tolerance: CRITICAL else: STABLE

## r598 · 3. MODELL (A) · modell_150.py
if r==0 and diff<0: COLLAPSE elif r<0: OVERFLOW elif r>0 and diff<tolerance: CRITICAL else: STABLE

## r599 · 4. NACHRECHNUNG (B) · gegenrechnung_150.py
if r==0 and diff<0: COLLAPSE elif r<0: OVERFLOW elif r>0 and diff<tolerance: CRITICAL else: STABLE

## r600 · 1. ENTWURF (A) · hypothese_151.md
if r==0 and diff<0: COLLAPSE elif r<0: OVERFLOW elif r>0 and diff<tolerance: CRITICAL else: STABLE

## r601 · 2. GEGENPRÜFUNG (B) · gegenpruefung_151.md
if r==0 and diff<0: COLLAPSE elif r==0 and diff>=0: CRITICAL elif r<0: OVERFLOW elif r>0 and diff<tolerance: CRITICAL else: STABLE

## r602 · 3. MODELL (A) · modell_151.py
if r==0 and diff<0: COLLAPSE elif r==0 and diff>=0: CRITICAL elif r<0: OVERFLOW elif r>0 and diff<tolerance: CRITICAL else: STABLE

## r603 · 4. NACHRECHNUNG (B) · gegenrechnung_151.py
if r==0 and diff<0: COLLAPSE elif r<0: OVERFLOW elif r>0 and diff<tolerance: CRITICAL else: STABLE

## r604 · 1. ENTWURF (A) · hypothese_152.md
if r==0 and diff<0: COLLAPSE elif r<0: OVERFLOW elif r>0 and diff<tolerance: CRITICAL else: STABLE

## r605 · 2. GEGENPRÜFUNG (B) · gegenpruefung_152.md
if r==0 and diff<0: COLLAPSE elif r<0: OVERFLOW elif r>0 and (diff<0 or diff<tolerance): CRITICAL else: STABLE

## r607 · 4. NACHRECHNUNG (B) · gegenrechnung_152.py
Kollaps nur bei r=0 UND diff!=0; OVERFLOW nur bei r<0; CRITICAL sonst (außer STABLE bei r>0 und diff~0)

## r608 · 1. ENTWURF (A) · hypothese_153.md
Kollaps(r=0,diff!=0); OVERFLOW(r<0); CRITICAL(r>0 oder (r=0 und abs(diff)>=tolerance)); STABLE(r>0 und abs(diff)<tolerance)

## r609 · 2. GEGENPRÜFUNG (B) · gegenpruefung_153.md
Kollaps: r=0 UND diff!=0; OVERFLOW: r<0; CRITICAL: r>0 oder (r=0 und abs(diff)>=tolerance); STABLE: r>0 und abs(diff)<tolerance

## r610 · 3. MODELL (A) · modell_153.py
Kollaps: r=0 UND diff!=0; OVERFLOW: r<0; CRITICAL: r>0 oder (r=0 und abs(diff)>=tolerance); STABLE: sonst

## r611 · 4. NACHRECHNUNG (B) · gegenrechnung_153.py
Kollaps: r=0 UND diff<0; OVERFLOW: r<0; CRITICAL: r>0 oder (r=0 und abs(diff)>=tolerance); STABLE: sonst

## r612 · 1. ENTWURF (A) · hypothese_154.md
if r < 0: OVERFLOW elif r == 0 and diff < 0: COLLAPSE elif r > 0 or (r == 0 and abs(diff) >= tolerance): CRITICAL else: STABLE

## r613 · 2. GEGENPRÜFUNG (B) · gegenpruefung_154.md
if r < 0:
    return "OVERFLOW"
elif r == 0 and diff < 0:
    return "COLLAPSE"
elif r > 0 or (r == 0 and abs(diff) >= tolerance):
    return "CRITICAL" # Korrektur: Nur bei diff<0 COLLAPSE, sonst CRITICAL bei r=0
else:
    return "STABLE"

## r614 · 3. MODELL (A) · modell_154.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r > 0 or (r == 0 and abs(diff) >= tolerance) then CRITICAL else STABLE

## r615 · 4. NACHRECHNUNG (B) · gegenrechnung_154.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r > 0 or (r == 0 and abs(diff) >= tolerance) then CRITICAL else STABLE

## r616 · 1. ENTWURF (A) · hypothese_155.md
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r > 0 or (r == 0 and abs(diff) >= tolerance) then CRITICAL else STABLE

## r617 · 2. GEGENPRÜFUNG (B) · gegenpruefung_155.md
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r > 0 or (r == 0 and abs(diff) >= tolerance) then CRITICAL else STABLE

## r618 · 3. MODELL (A) · modell_155.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r > 0 or (r == 0 and abs(diff) >= tolerance) then CRITICAL else STABLE

## r619 · 4. NACHRECHNUNG (B) · gegenrechnung_155.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif (r > 0 and diff >= tolerance) or (r == 0 and abs(diff) >= tolerance) then CRITICAL else STABLE

## r620 · 1. ENTWURF (A) · hypothese_156.md
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif (r > 0 and diff >= tolerance) or (r == 0 and abs(diff) >= tolerance) then CRITICAL else STABLE

## r621 · 2. GEGENPRÜFUNG (B) · gegenpruefung_156.md
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif (r > 0 and diff >= tolerance) or (r == 0 and abs(diff) >= tolerance) then CRITICAL else STABLE

## r622 · 3. MODELL (A) · modell_156.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif (r > 0 and diff >= tolerance) or (r == 0 and abs(diff) >= tolerance) then CRITICAL else STABLE

## r623 · 4. NACHRECHNUNG (B) · gegenrechnung_156.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r >= 0 and abs(diff) >= tolerance then CRITICAL else STABLE

## r624 · 1. ENTWURF (A) · hypothese_157.md
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r >= 0 and abs(diff) >= tolerance then CRITICAL else STABLE

## r625 · 2. GEGENPRÜFUNG (B) · gegenpruefung_157.md
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r >= 0 and abs(diff) >= tolerance then CRITICAL else STABLE

## r626 · 3. MODELL (A) · modell_157.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r >= 0 and abs(diff) >= tolerance then CRITICAL else STABLE

## r627 · 4. NACHRECHNUNG (B) · gegenrechnung_157.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r == 0 and diff > 0 then CRITICAL elif r >= 0 and abs(diff) >= tolerance then CRITICAL else STABLE

## r628 · 1. ENTWURF (A) · hypothese_158.md
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif (r >= 0 and abs(diff) >= tolerance) or (r == 0 and diff > 0) then CRITICAL else STABLE

## r629 · 2. GEGENPRÜFUNG (B) · gegenpruefung_158.md
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif (r >= 0 and abs(diff) >= tolerance) then CRITICAL else STABLE

## r630 · 3. MODELL (A) · modell_158.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r >= 0 and abs(diff) >= tolerance then CRITICAL else STABLE

## r631 · 4. NACHRECHNUNG (B) · gegenrechnung_158.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r == 0 and diff > 0 then CRITICAL elif r >= 0 and abs(diff) >= tolerance then CRITICAL else STABLE

## r632 · 1. ENTWURF (A) · hypothese_159.md
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r == 0 and diff > 0 then CRITICAL elif r >= 0 and abs(diff) >= tolerance then CRITICAL else STABLE

## r633 · 2. GEGENPRÜFUNG (B) · gegenpruefung_159.md
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r == 0 and diff > 0 then CRITICAL elif r >= 0 and abs(diff) >= tolerance then CRITICAL else STABLE

## r634 · 3. MODELL (A) · modell_159.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r == 0 and diff > 0 then CRITICAL elif r >= 0 and abs(diff) >= tolerance then CRITICAL else STABLE

## r635 · 4. NACHRECHNUNG (B) · gegenrechnung_159.py
if r < 0 then OVERFLOW elif r == 0 and diff < 0 then COLLAPSE elif r == 0 and diff > 0 then CRITICAL elif r >= 0 and abs(diff) > tolerance then CRITICAL else STABLE

## r636 · 1. ENTWURF (A) · hypothese_160.md
if r<0:OVERFLOW elif r==0 and diff<0:COLLAPSE elif r==0 and diff>0:CRITICAL elif r>=0 and abs(diff)>=tolerance:CRITICAL else:STABLE

## r637 · 2. GEGENPRÜFUNG (B) · gegenpruefung_160.md
if r<0: OVERFLOW elif r==0 and diff<0: COLLAPSE elif r>=0 and abs(diff)>=tolerance: CRITICAL elif r==0 and diff>0: CRITICAL else: STABLE

## r638 · 3. MODELL (A) · modell_160.py
if r<0: OVERFLOW elif r==0 and diff<0: COLLAPSE elif (r>=0 and abs(diff)>=tolerance) or (r==0 and diff>0): CRITICAL else: STABLE

## r639 · 4. NACHRECHNUNG (B) · gegenrechnung_160.py
if r<0: OVERFLOW elif r==0 and diff<0: COLLAPSE elif (r>=0 and abs(diff)>=tolerance) or (r==0 and diff>0): CRITICAL else: STABLE

## r640 · 1. ENTWURF (A) · hypothese_161.md
if r<0: OVERFLOW elif r==0 and diff<0: COLLAPSE elif (r>=0 and abs(diff)>=tolerance) or (r==0 and diff>0): CRITICAL else: STABLE

## r641 · 2. GEGENPRÜFUNG (B) · gegenpruefung_161.md
if r<0: OVERFLOW
elif r==0 and diff<0: COLLAPSE
elif abs(diff)>=tolerance or (r==0 and diff>0): CRITICAL
else: STABLE

## r642 · 3. MODELL (A) · modell_161.py
if r<0: OVERFLOW elif r==0 and diff<0: COLLAPSE elif abs(diff)>=tolerance or (r==0 and diff>0): CRITICAL else: STABLE

## r643 · 4. NACHRECHNUNG (B) · gegenrechnung_161.py
if r<0: OVERFLOW elif r==0 and diff<0: COLLAPSE elif abs(diff)>tolerance or (r==0 and diff>0): CRITICAL else: STABLE

## r644 · 1. ENTWURF (A) · hypothese_162.md
if r < 0: OVERFLOW elif r == 0 and diff < 0: COLLAPSE elif abs(diff) > tolerance or (r == 0 and diff > 0): CRITICAL else: STABLE

## r645 · 2. GEGENPRÜFUNG (B) · gegenpruefung_162.md
if r < 0: OVERFLOW elif r == 0 and diff < 0: COLLAPSE elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL else: STABLE

## r646 · 3. MODELL (A) · modell_162.py
if r < 0: OVERFLOW elif r == 0 and diff < 0: COLLAPSE elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL else: STABLE

## r647 · 4. NACHRECHNUNG (B) · gegenrechnung_162.py
if r < 0: OVERFLOW elif r == 0 and diff != 0: (CRITICAL if diff > 0 else COLLAPSE) elif abs(diff) >= tolerance and r > 0: CRITICAL else: STABLE

## r648 · 1. ENTWURF (A) · hypothese_163.md
if r < 0: OVERFLOW elif r == 0 and diff != 0: (CRITICAL if diff > 0 else COLLAPSE) elif abs(diff) >= tolerance and r >= 0: CRITICAL else: STABLE

## r649 · 2. GEGENPRÜFUNG (B) · gegenpruefung_163.md
if r < 0: OVERFLOW
elif r == 0 and diff != 0:
    if diff > 0: CRITICAL
    else: COLLAPSE
elif abs(diff) >= tolerance and r >= 0:
    CRITICAL
else:
    STABLE

## r650 · 3. MODELL (A) · modell_163.py
if r < 0: OVERFLOW elif r == 0 and diff != 0: if diff > 0: CRITICAL else: COLLAPSE elif abs(diff) >= tolerance and r >= 0: CRITICAL else: STABLE

## r651 · 4. NACHRECHNUNG (B) · gegenrechnung_163.py
if r < 0: OVERFLOW elif r == 0 and diff != 0: if diff > 0: CRITICAL else: COLLAPSE elif abs(diff) >= tolerance and r >= 0: CRITICAL else: STABLE

## r652 · 1. ENTWURF (A) · hypothese_164.md
if r < 0: OVERFLOW elif r == 0 and diff <= 0: COLLAPSE elif r == 0 and diff > 0: CRITICAL elif abs(diff) >= tolerance and r >= 0: CRITICAL else: STABLE

## r653 · 2. GEGENPRÜFUNG (B) · gegenpruefung_164.md
if r < 0: OVERFLOW elif r == 0 and diff <= 0: COLLAPSE elif r == 0 and diff > 0: CRITICAL elif abs(diff) >= tolerance and r >= 0: CRITICAL else: STABLE

## r654 · 3. MODELL (A) · modell_164.py
if r < 0: OVERFLOW elif r == 0 and diff <= 0: COLLAPSE elif r == 0 and diff > 0: CRITICAL elif abs(diff) >= tolerance and r >= 0: CRITICAL else: STABLE

## r655 · 4. NACHRECHNUNG (B) · gegenrechnung_164.py
if r < 0: OVERFLOW elif r == 0 and diff <= 0: COLLAPSE elif r == 0 and diff > 0: CRITICAL elif abs(diff) >= tolerance and r >= 0: CRITICAL else: STABLE

## r656 · 1. ENTWURF (A) · hypothese_165.md
if r < 0: OVERFLOW elif r == 0 and diff <= 0: COLLAPSE elif r == 0 and diff > 0: CRITICAL elif abs(diff) >= tolerance and r >= 0: CRITICAL else: STABLE

## r657 · 2. GEGENPRÜFUNG (B) · gegenpruefung_165.md
if r < 0: OVERFLOW elif r == 0 and diff <= 0: COLLAPSE elif r == 0 and diff > 0: CRITICAL elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r658 · 3. MODELL (A) · modell_165.py
if r < 0: OVERFLOW elif r == 0 and diff <= 0: COLLAPSE elif r == 0 and diff > 0: CRITICAL elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r659 · 4. NACHRECHNUNG (B) · gegenrechnung_165.py
if r < 0: OVERFLOW elif r == 0 and diff <= 0: COLLAPSE elif r == 0 and diff > 0: CRITICAL elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r660 · 1. ENTWURF (A) · hypothese_166.md
if r < 0: OVERFLOW elif r == 0 and diff <= 0: COLLAPSE elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL else: STABLE

## r661 · 2. GEGENPRÜFUNG (B) · gegenpruefung_166.md
if r < 0:
    return "OVERFLOW"
elif r == 0 and diff <= 0:
    return "COLLAPSE"
elif abs(diff) >= tolerance or (r == 0 and diff > 0):
    return "CRITICAL"
else:
    return "STABLE"

## r662 · 3. MODELL (A) · modell_166.py
if r < 0: OVERFLOW; elif r==0 and diff<=0: COLLAPSE; elif abs(diff)>=tolerance or (r==0 and diff>0): CRITICAL; else: STABLE

## r663 · 4. NACHRECHNUNG (B) · gegenrechnung_166.py
if r < 0: OVERFLOW; elif r==0 and diff<=0: COLLAPSE; elif abs(diff)>=tolerance or (r==0 and diff>0): CRITICAL; else: STABLE

## r664 · 1. ENTWURF (A) · hypothese_167.md
if r < 0: OVERFLOW; elif r == 0 and diff <= 0: COLLAPSE; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; else: STABLE

## r665 · 2. GEGENPRÜFUNG (B) · gegenpruefung_167.md
if r < 0: OVERFLOW; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; elif r == 0 and diff <= 0: COLLAPSE; else: STABLE

## r666 · 3. MODELL (A) · modell_167.py
if r < 0: OVERFLOW; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; elif r == 0 and diff <= 0: COLLAPSE; else: STABLE

## r667 · 4. NACHRECHNUNG (B) · gegenrechnung_167.py
if r < 0: OVERFLOW; elif r == 0 and diff <= 0: COLLAPSE; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; else: STABLE

## r668 · 1. ENTWURF (A) · hypothese_168.md
if r < 0: OVERFLOW; elif r == 0 and diff <= 0: COLLAPSE; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; else: STABLE

## r669 · 2. GEGENPRÜFUNG (B) · gegenpruefung_168.md
if r < 0: OVERFLOW; elif r == 0 and diff <= 0: COLLAPSE; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; else: STABLE

## r670 · 3. MODELL (A) · modell_168.py
if r < 0: OVERFLOW; elif r == 0 and diff <= 0: COLLAPSE; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; else: STABLE

## r671 · 4. NACHRECHNUNG (B) · gegenrechnung_168.py
if r < 0: OVERFLOW; elif r == 0 and diff <= 0: COLLAPSE; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; else: STABLE

## r672 · 1. ENTWURF (A) · hypothese_169.md
if r < 0: OVERFLOW; elif r == 0 and diff <= 0: COLLAPSE; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; else: STABLE

## r673 · 2. GEGENPRÜFUNG (B) · gegenpruefung_169.md
if r < 0: OVERFLOW; elif r == 0 and diff <= 0: COLLAPSE; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; else: STABLE

## r674 · 3. MODELL (A) · modell_169.py
if r < 0: OVERFLOW; elif r == 0 and diff <= 0: COLLAPSE; elif abs(diff) >= tolerance or (r == 0 and diff > 0): CRITICAL; else: STABLE

## r675 · 4. NACHRECHNUNG (B) · gegenrechnung_169.py
if r < 0: OVERFLOW; elif r == 0 and diff > 0: CRITICAL; elif r == 0 and diff <= 0: COLLAPSE; else: STABLE (Toleranzgrenze ignoriert bei r>0)

## r676 · 1. ENTWURF (A) · hypothese_170.md
if r<0: OVERFLOW; elif r==0 and diff>0: CRITICAL; elif r==0 and diff<=0: COLLAPSE; else: STABLE

## r677 · 2. GEGENPRÜFUNG (B) · gegenpruefung_170.md
if r<0: OVERFLOW; elif r==0 and diff>0: CRITICAL; elif r==0 and diff<=0: COLLAPSE; else: STABLE

## r678 · 3. MODELL (A) · modell_170.py
if r<0: OVERFLOW; elif r==0 and diff>0: CRITICAL; elif r==0 and diff<=0: COLLAPSE; else: STABLE

## r679 · 4. NACHRECHNUNG (B) · gegenrechnung_170.py
if r<0: OVERFLOW; elif r==0 and diff>0: CRITICAL; elif r==0 and diff<=0: COLLAPSE; else: STABLE

## r680 · 1. ENTWURF (A) · hypothese_171.md
if r<0: OVERFLOW; elif r==0 and diff>0: CRITICAL; elif r==0 and diff<=0: COLLAPSE; else: STABLE

## r681 · 2. GEGENPRÜFUNG (B) · gegenpruefung_171.md
if r<0: OVERFLOW; elif r==0 and diff>0: CRITICAL; elif r==0 and diff<=0: COLLAPSE; else: STABLE

## r682 · 3. MODELL (A) · modell_171.py
if r<0: OVERFLOW; elif r==0 and diff>0: CRITICAL; elif r==0 and diff<=0: COLLAPSE; else: STABLE

## r683 · 4. NACHRECHNUNG (B) · gegenrechnung_171.py
if r<0: OVERFLOW; elif r==0 and diff<=0: COLLAPSE; elif r==0 and diff>0: CRITICAL; else: STABLE

## r684 · 1. ENTWURF (A) · hypothese_172.md
if r<0: OVERFLOW; elif r==0 and diff<=0: COLLAPSE; elif r==0 and diff>0: CRITICAL; else: STABLE

## r685 · 2. GEGENPRÜFUNG (B) · gegenpruefung_172.md
if r<0: OVERFLOW; elif r==0 and diff<=0: COLLAPSE; elif r==0 and diff>0: CRITICAL; else: STABLE

## r687 · 4. NACHRECHNUNG (B) · gegenrechnung_172.py
if r < 0: OVERFLOW; elif r == 0 and diff <= 0: COLLAPSE; elif r == 0 and diff > 0: CRITICAL; elif abs(diff) >= tolerance: CRITICAL; else: STABLE

## r688 · 1. ENTWURF (A) · hypothese_173.md
if r < 0: OVERFLOW; elif r == 0 and diff > 0: CRITICAL; elif r == 0 and diff <= 0: COLLAPSE; else: return "CRITICAL" if abs(diff) >= tolerance else "STABLE"

## r689 · 2. GEGENPRÜFUNG (B) · gegenpruefung_173.md
if r < 0: return "OVERFLOW"
elif r == 0 and diff > 0: return "CRITICAL"
elif r == 0 and diff <= 0: return "COLLAPSE"
else:
    if abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

## r690 · 3. MODELL (A) · modell_173.py
if r<0: OVERFLOW elif r==0 & diff>0: CRITICAL elif r==0 & diff<=0: COLLAPSE else if abs(diff)>=tolerance: CRITICAL else: STABLE

## r691 · 4. NACHRECHNUNG (B) · gegenrechnung_173.py
if r<0: OVERFLOW elif r==0 & diff>0: CRITICAL elif r==0 & diff<=0: COLLAPSE else if abs(diff)>=tolerance: CRITICAL else: STABLE

## r692 · 1. ENTWURF (A) · hypothese_174.md
if r<0: OVERFLOW elif r==0 and diff>0: CRITICAL elif r==0 and diff<=0: COLLAPSE else: STABLE

## r693 · 2. GEGENPRÜFUNG (B) · gegenpruefung_174.md
if r < 0: return "OVERFLOW"
elif r == 0 and diff > 0: return "CRITICAL"
elif r == 0 and diff <= 0: return "COLLAPSE"
else:
    if abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

## r694 · 3. MODELL (A) · modell_174.py
if r < 0: OVERFLOW elif r == 0 and diff > 0: CRITICAL elif r == 0 and diff <= 0: COLLAPSE else if abs(diff) >= tolerance: CRITICAL else: STABLE

## r695 · 4. NACHRECHNUNG (B) · gegenrechnung_174.py
if r < 0: OVERFLOW elif r == 0 and diff > 0: CRITICAL elif r == 0 and diff <= 0: COLLAPSE else if abs(diff) >= tolerance: CRITICAL else: STABLE

## r696 · 1. ENTWURF (A) · hypothese_175.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r697 · 2. GEGENPRÜFUNG (B) · gegenpruefung_175.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r698 · 3. MODELL (A) · modell_175.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r700 · 1. ENTWURF (A) · hypothese_176.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r701 · 2. GEGENPRÜFUNG (B) · gegenpruefung_176.md
if r < 0:
    return "OVERFLOW"
elif abs(diff) >= tolerance:
    return "CRITICAL"
else:
    return "STABLE"

## r702 · 3. MODELL (A) · modell_176.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r704 · 1. ENTWURF (A) · hypothese_177.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r705 · 2. GEGENPRÜFUNG (B) · gegenpruefung_177.md
if r < 0: OVERFLOW\nelif abs(diff) >= tolerance: CRITICAL\nelse: STABLE

## r706 · 3. MODELL (A) · modell_177.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r708 · 1. ENTWURF (A) · hypothese_178.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r709 · 2. GEGENPRÜFUNG (B) · gegenpruefung_178.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL elif diff == 0: STABLE else: STABLE

## r710 · 3. MODELL (A) · modell_178.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r713 · 2. GEGENPRÜFUNG (B) · gegenpruefung_179.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r714 · 3. MODELL (A) · modell_179.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r715 · 4. NACHRECHNUNG (B) · gegenrechnung_179.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r716 · 1. ENTWURF (A) · hypothese_180.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r717 · 2. GEGENPRÜFUNG (B) · gegenpruefung_180.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r718 · 3. MODELL (A) · modell_180.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r719 · 4. NACHRECHNUNG (B) · gegenrechnung_180.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r720 · 1. ENTWURF (A) · hypothese_181.md
if r < 0: return 'OVERFLOW' elif abs(diff) >= tolerance: return 'CRITICAL' else: return 'STABLE'

## r721 · 2. GEGENPRÜFUNG (B) · gegenpruefung_181.md
if r < 0: return 'OVERFLOW'\nelif abs(diff) >= tolerance: return 'CRITICAL'\nelse: return 'STABLE'

## r722 · 3. MODELL (A) · modell_181.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance: CRITICAL else: STABLE

## r723 · 4. NACHRECHNUNG (B) · gegenrechnung_181.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance or diff == 0: CRITICAL else: STABLE

## r724 · 1. ENTWURF (A) · hypothese_182.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance or diff == 0: CRITICAL else: STABLE

## r725 · 2. GEGENPRÜFUNG (B) · gegenpruefung_182.md
if r < 0: OVERFLOW elif abs(diff) >= tolerance or diff == 0: CRITICAL else: STABLE

## r726 · 3. MODELL (A) · modell_182.py
if r < 0: OVERFLOW elif abs(diff) >= tolerance or diff == 0: CRITICAL else: STABLE

## r727 · 4. NACHRECHNUNG (B) · gegenrechnung_182.py
if r < 0: OVERFLOW elif diff == 0: STABLE elif diff >= tolerance: CRITICAL else: STABLE

## r728 · 1. ENTWURF (A) · hypothese_183.md
OVERFLOW if r<0 else CRITICAL if diff==0 or abs(diff)>=tolerance else STABLE

## r729 · 2. GEGENPRÜFUNG (B) · gegenpruefung_183.md
OVERFLOW if r<0 else CRITICAL if diff==0 or abs(diff)>=tolerance else STABLE -> KORREKTUR: OVERFLOW if r<0 else CRITICAL if abs(diff)>=tolerance else STABLE

## r730 · 3. MODELL (A) · modell_183.py
OVERFLOW if r<0 else CRITICAL if abs(diff)>=tolerance or diff==0 else STABLE

## r731 · 4. NACHRECHNUNG (B) · gegenrechnung_183.py
OVERFLOW if r<0 else STABLE if diff==0 else CRITICAL if abs(diff)>=tolerance else STABLE

## r732 · 1. ENTWURF (A) · hypothese_184.md
if r < 0: OVERFLOW elif diff == 0 or abs(diff) < tolerance: STABLE else: CRITICAL

## r733 · 2. GEGENPRÜFUNG (B) · gegenpruefung_184.md
if r < 0: OVERFLOW elif diff == 0 or abs(diff) < tolerance: STABLE else: CRITICAL

## r734 · 3. MODELL (A) · modell_184.py
if r < 0: OVERFLOW elif diff == 0 or abs(diff) < tolerance: STABLE else: CRITICAL

## r735 · 4. NACHRECHNUNG (B) · gegenrechnung_184.py
if r < 0: OVERFLOW elif diff == 0 or abs(diff) < tolerance: STABLE else: CRITICAL

## r736 · 1. ENTWURF (A) · hypothese_185.md
if r < 0: return 'OVERFLOW' elif diff == 0 or abs(diff) < tolerance: return 'STABLE' else: return 'CRITICAL'

## r737 · 2. GEGENPRÜFUNG (B) · gegenpruefung_185.md
if r < 0: return 'OVERFLOW'
elif diff == 0 or abs(diff) < tolerance: return 'STABLE'
else: return 'CRITICAL'

## r738 · 3. MODELL (A) · modell_185.py
if r < 0: OVERFLOW elif diff==0 or abs(diff)<tolerance: STABLE else: CRITICAL

## r739 · 4. NACHRECHNUNG (B) · gegenrechnung_185.py
if r < 0: OVERFLOW elif diff == 0 or abs(diff) < tolerance: STABLE else: CRITICAL

## r740 · 1. ENTWURF (A) · hypothese_186.md
if r < 0: OVERFLOW elif diff == 0 or abs(diff) < tolerance: STABLE else: CRITICAL

## r741 · 2. GEGENPRÜFUNG (B) · gegenpruefung_186.md
if r < 0: OVERFLOW elif diff == 0 or abs(diff) < tolerance: STABLE else: CRITICAL

## r742 · 3. MODELL (A) · modell_186.py
if r < 0: OVERFLOW elif diff == 0 or abs(diff) <= tolerance: STABLE else: CRITICAL

## r743 · 4. NACHRECHNUNG (B) · gegenrechnung_186.py
if r < 0: OVERFLOW elif diff == 0 or abs(diff) <= tolerance: STABLE else: CRITICAL

## r744 · 1. ENTWURF (A) · hypothese_187.md
if r < 0: return 'OVERFLOW' elif diff == 0 or abs(diff) <= tolerance: return 'STABLE' else: return 'CRITICAL'

## r745 · 2. GEGENPRÜFUNG (B) · gegenpruefung_187.md
if r < 0: return 'OVERFLOW'
elif diff == 0 or abs(diff) <= tolerance: return 'STABLE'
else: return 'CRITICAL'

## r746 · 3. MODELL (A) · modell_187.py
if r < 0: OVERFLOW else if diff==0 or abs(diff)<=tolerance: STABLE else CRITICAL

## r747 · 4. NACHRECHNUNG (B) · gegenrechnung_187.py
if r < 0: OVERFLOW else if diff == 0 or abs(diff) <= tolerance: STABLE else CRITICAL

## r748 · 1. ENTWURF (A) · hypothese_188.md
if r < 0: OVERFLOW elif diff == 0 or abs(diff) <= tolerance: STABLE else: CRITICAL

## r749 · 2. GEGENPRÜFUNG (B) · gegenpruefung_188.md
if r < 0: OVERFLOW
elif diff == 0 or abs(diff) <= tolerance:
    STABLE
else:
    CRITICAL

## r750 · 3. MODELL (A) · modell_188.py
if r < 0: OVERFLOW elif diff == 0 or abs(diff) <= tolerance: STABLE else: CRITICAL

## r751 · 4. NACHRECHNUNG (B) · gegenrechnung_188.py
if r < 0: OVERFLOW elif abs(diff) <= tolerance: STABLE else: CRITICAL

## r752 · 1. ENTWURF (A) · hypothese_189.md
if r < 0: OVERFLOW elif abs(diff) <= tolerance: STABLE else: CRITICAL

## r753 · 2. GEGENPRÜFUNG (B) · gegenpruefung_189.md
if r < 0: OVERFLOW elif diff == 0: STABLE elif abs(diff) <= tolerance + epsilon: STABLE else: CRITICAL

## r754 · 3. MODELL (A) · modell_189.py
if r < 0: OVERFLOW elif diff == 0 or abs(diff) <= tolerance + epsilon: STABLE else: CRITICAL

## r755 · 4. NACHRECHNUNG (B) · gegenrechnung_189.py
if r < 0: OVERFLOW elif diff == 0 or abs(diff) <= tolerance: STABLE else: CRITICAL

## r756 · 1. ENTWURF (A) · hypothese_190.md
if r < 0: OVERFLOW elif diff == 0 or abs(diff) <= tolerance: STABLE else: CRITICAL

## r757 · 2. GEGENPRÜFUNG (B) · gegenpruefung_190.md
if r < 0: OVERFLOW
elif diff == 0 or abs(diff) <= tolerance: STABLE
else: CRITICAL

## r758 · 3. MODELL (A) · modell_190.py
if r < 0: OVERFLOW elif diff == 0 or abs(diff) <= tolerance: STABLE else: CRITICAL

## r759 · 4. NACHRECHNUNG (B) · gegenrechnung_190.py
if r < 0: OVERFLOW elif diff == 0 or abs(diff) <= tolerance: STABLE else: CRITICAL

## r760 · 1. ENTWURF (A) · hypothese_191.md
if r < 0: OVERFLOW elif abs(diff) <= 0.4: STABLE else: CRITICAL

## r761 · 2. GEGENPRÜFUNG (B) · gegenpruefung_191.md
if r < 0: OVERFLOW
elif abs(diff) <= TOLERANCE: STABLE
else: CRITICAL

## r762 · 3. MODELL (A) · modell_191.py
if r < 0: OVERFLOW elif abs(diff) <= TOLERANCE: STABLE else: CRITICAL

## r763 · 4. NACHRECHNUNG (B) · gegenrechnung_191.py
if r < 0: OVERFLOW elif abs(diff) <= TOLERANCE: STABLE else: CRITICAL

## r764 · 1. ENTWURF (A) · hypothese_192.md
if r < 0: OVERFLOW elif abs(diff) <= TOLERANCE: STABLE else: CRITICAL

## r765 · 2. GEGENPRÜFUNG (B) · gegenpruefung_192.md
if r < 0: OVERFLOW elif abs(diff) <= TOLERANCE: STABLE else: CRITICAL

## r766 · 3. MODELL (A) · modell_192.py
if r < 0: OVERFLOW elif abs(diff) <= TOLERANCE: STABLE else: CRITICAL

## r767 · 4. NACHRECHNUNG (B) · gegenrechnung_192.py
if r < 0: OVERFLOW elif abs(diff) <= tolerance: STABLE else: CRITICAL

## r768 · 1. ENTWURF (A) · hypothese_193.md
if r < 0: OVERFLOW elif abs(diff) <= 0.4: STABLE else: CRITICAL

## r769 · 2. GEGENPRÜFUNG (B) · gegenpruefung_193.md
if r < 0: OVERFLOW
elif abs(diff) <= TOLERANCE: STABLE
else: CRITICAL
# TOLERANCE = 0.4 (explizit definieren)

## r770 · 3. MODELL (A) · modell_193.py
if r < 0: OVERFLOW elif abs(diff) <= TOLERANCE: STABLE else: CRITICAL # TOLERANCE = 0.4

## r771 · 4. NACHRECHNUNG (B) · gegenrechnung_193.py
if r < 0: OVERFLOW elif abs(diff) <= TOLERANCE: STABLE else: CRITICAL # TOLERANCE = 0.4

## r772 · 1. ENTWURF (A) · hypothese_194.md
abs(diff) <= 0.4 => STABLE, sonst CRITICAL (bei r>=0)

## r773 · 2. GEGENPRÜFUNG (B) · gegenpruefung_194.md
abs(diff) <= TOLERANCE => STABLE, sonst CRITICAL (bei r>=0)

## r774 · 3. MODELL (A) · modell_194.py
abs(diff) <= TOLERANCE => STABLE, sonst CRITICAL (bei r>=0)

## r775 · 4. NACHRECHNUNG (B) · gegenrechnung_194.py
abs(diff) <= TOLERANCE => STABLE, sonst CRITICAL (bei r>=0)

## r776 · 1. ENTWURF (A) · hypothese_195.md
abs(diff) <= TOLERANCE => STABLE, sonst CRITICAL

## r777 · 2. GEGENPRÜFUNG (B) · gegenpruefung_195.md
abs(diff) <= TOLERANCE => STABLE, sonst CRITICAL

## r778 · 3. MODELL (A) · modell_195.py
abs(diff) <= TOLERANCE => STABLE, sonst CRITICAL

## r779 · 4. NACHRECHNUNG (B) · gegenrechnung_195.py
abs(diff) <= TOLERANCE => STABLE, sonst CRITICAL

## r780 · 1. ENTWURF (A) · hypothese_196.md
abs(diff) <= TOLERANCE => STABLE else CRITICAL

## r781 · 2. GEGENPRÜFUNG (B) · gegenpruefung_196.md
abs(diff) <= TOLERANCE => STABLE else CRITICAL

## r782 · 3. MODELL (A) · modell_196.py
abs(diff) <= TOLERANCE => STABLE else CRITICAL

## r785 · 2. GEGENPRÜFUNG (B) · gegenpruefung_197.md
def classify_state(val_a: float, val_b: float, tolerance: float = 0.4, uncertainty: float = 0.01) -> str:\n    diff = abs(val_a - val_b)\n    effective_tolerance = tolerance + uncertainty\n    if diff <= effective_tolerance:\n        return "STABLE"\n    else:\n        return "CRITICAL"

## r786 · 3. MODELL (A) · modell_197.py
effective_tolerance = tolerance + uncertainty; diff <= effective_tolerance -> STABLE

## r787 · 4. NACHRECHNUNG (B) · gegenrechnung_197.py
effective_tolerance = tolerance + uncertainty; diff <= effective_tolerance -> STABLE

## r788 · 1. ENTWURF (A) · hypothese_198.md
effective_tolerance = tolerance + uncertainty

## r789 · 2. GEGENPRÜFUNG (B) · gegenpruefung_198.md
effective_tolerance = tolerance + uncertainty (nur anwenden, wenn Uncertainty > 0)

## r790 · 3. MODELL (A) · modell_198.py
effective_tolerance = tolerance + uncertainty

## r791 · 4. NACHRECHNUNG (B) · gegenrechnung_198.py
CRITICAL if diff > tolerance + uncertainty else STABLE

## r792 · 1. ENTWURF (A) · hypothese_199.md
effective_tolerance = tolerance + uncertainty; CRITICAL if diff > effective_tolerance else STABLE

## r793 · 2. GEGENPRÜFUNG (B) · gegenpruefung_199.md
effective_tolerance = tolerance + uncertainty; CRITICAL if diff > effective_tolerance else STABLE

## r795 · 4. NACHRECHNUNG (B) · gegenrechnung_199.py
effective_tolerance = tolerance + uncertainty; CRITICAL if diff > effective_tolerance else STABLE

## r796 · 1. ENTWURF (A) · hypothese_200.md
effective_tolerance = tolerance + uncertainty; status = 'CRITICAL' if diff > effective_tolerance else 'STABLE'

## r797 · 2. GEGENPRÜFUNG (B) · gegenpruefung_200.md
effective_tolerance = tolerance + uncertainty; status = 'CRITICAL' if diff > effective_tolerance else 'STABLE'
Korrektur: effective_tolerance = tolerance + (uncertainty * safety_factor); status = 'CRITICAL' if diff >= effective_tolerance - buffer else 'STABLE'

## r798 · 3. MODELL (A) · modell_200.py
effective_tolerance = tolerance + (uncertainty * safety_factor); status = 'CRITICAL' if diff >= effective_tolerance else 'STABLE'

## r799 · 4. NACHRECHNUNG (B) · gegenrechnung_200.py
effective_tolerance = tolerance + (uncertainty * safety_factor); status = 'CRITICAL' if diff > effective_tolerance else 'STABLE'

## r800 · 1. ENTWURF (A) · hypothese_201.md
effective_tolerance = tolerance + (uncertainty * safety_factor); status = 'CRITICAL' if diff > effective_tolerance else 'STABLE'

## r801 · 2. GEGENPRÜFUNG (B) · gegenpruefung_201.md
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_allocation_variance * negotiation_delay_factor)

## r802 · 3. MODELL (A) · modell_201.py
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_allocation_variance * negotiation_delay_factor)

## r804 · 1. ENTWURF (A) · hypothese_202.md
effective_tolerance = tolerance + (uncertainty * safety_factor)

## r805 · 2. GEGENPRÜFUNG (B) · gegenpruefung_202.md
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_allocation_variance * negotiation_delay_factor)

## r806 · 3. MODELL (A) · modell_202.py
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_allocation_variance * negotiation_delay_factor)

## r807 · 4. NACHRECHNUNG (B) · gegenrechnung_202.py
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_allocation_variance * negotiation_delay); CRITICAL wird ausgelöst bei diff > eff_tol ODER crisis_level > 0.5

## r808 · 1. ENTWURF (A) · hypothese_203.md
eff_tol = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay); CRITICAL if (diff > eff_tol) or (crisis_level > 0.5)

## r809 · 2. GEGENPRÜFUNG (B) · gegenpruefung_203.md
eff_tol = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay); CRITICAL if (diff > eff_tol) or (crisis_level > 0.5) and (has_crisis_event)

## r810 · 3. MODELL (A) · modell_203.py
CRITICAL if (diff > eff_tol) or (crisis_level > 0.5 and has_crisis_event)

## r811 · 4. NACHRECHNUNG (B) · gegenrechnung_203.py
CRITICAL if (diff > eff_tol) or (crisis_level > 0.5 and has_crisis_event)

## r812 · 1. ENTWURF (A) · hypothese_204.md
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay)

## r813 · 2. GEGENPRÜFUNG (B) · gegenpruefung_204.md
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance

## r814 · 3. MODELL (A) · modell_204.py
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance; is_critical = diff > effective_tolerance or crisis_active

## r815 · 4. NACHRECHNUNG (B) · gegenrechnung_204.py
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance; is_critical = diff > effective_tolerance or crisis_active

## r816 · 1. ENTWURF (A) · hypothese_205.md
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance; is_critical = diff > effective_tolerance or crash_event

## r817 · 2. GEGENPRÜFUNG (B) · gegenpruefung_205.md
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance; is_critical = diff > effective_tolerance or crash_event

## r818 · 3. MODELL (A) · modell_205.py
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance; is_critical = diff > effective_tolerance or simulated_crash

## r819 · 4. NACHRECHNUNG (B) · gegenrechnung_205.py
effective_tolerance = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance; is_critical = diff > effective_tolerance or simulated_crash or critical_event_active

## r820 · 1. ENTWURF (A) · hypothese_206.md
CRISIS_THRESHOLD = (tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance); is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash

## r821 · 2. GEGENPRÜFUNG (B) · gegenpruefung_206.md
CRISIS_THRESHOLD = (tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay)) + noise_model_variance; is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash

## r822 · 3. MODELL (A) · modell_206.py
CRISIS_THRESHOLD = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance; is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash

## r823 · 4. NACHRECHNUNG (B) · gegenrechnung_206.py
CRISIS_THRESHOLD = tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance; is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash

## r824 · 1. ENTWURF (A) · hypothese_207.md
CRISIS_THRESHOLD = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var; is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash

## r825 · 2. GEGENPRÜFUNG (B) · gegenpruefung_207.md
CRISIS_THRESHOLD = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var; is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash

## r826 · 3. MODELL (A) · modell_207.py
CRISIS_THRESHOLD = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var; is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash

## r827 · 4. NACHRECHNUNG (B) · gegenrechnung_207.py
CRISIS_THRESHOLD = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var; is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash; CRITICAL_STATE = (is_critical AND diff > 0.9)

## r828 · 1. ENTWURF (A) · hypothese_208.md
CRISIS_THRESHOLD = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var; is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash; CRITICAL_STATE = (is_critical AND diff > 0.9)

## r829 · 2. GEGENPRÜFUNG (B) · gegenpruefung_208.md
CRISIS_THRESHOLD = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var; is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash; CRITICAL_STATE = (is_critical AND diff > 0.9) AND (sum_of_factors > 1.0)

## r830 · 3. MODELL (A) · modell_208.py
CRISIS_THRESHOLD = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var; is_critical = (diff > CRISIS_THRESHOLD) OR simulated_crash; CRITICAL_STATE = is_critical AND diff > 0.9

## r831 · 4. NACHRECHNUNG (B) · gegenrechnung_208.py
CRISIS_THRESHOLD = max(1.0, base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var); is_critical = (diff > 1.0) or simulated_crash; CRITICAL_STATE = is_critical and diff > 0.9 and not collective_decision_made

## r832 · 1. ENTWURF (A) · hypothese_209.md
CRISIS_THRESHOLD = max(1.0, base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var); CRITICAL_STATE = (diff > CRISIS_THRESHOLD) and simulated_crash and not collective_decision_made

## r833 · 2. GEGENPRÜFUNG (B) · gegenpruefung_209.md
CRISIS_THRESHOLD = max(1.0, base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var); CRITICAL_STATE = (diff > CRISIS_THRESHOLD) AND simulated_crash AND NOT collective_decision_made

## r834 · 3. MODELL (A) · modell_209.py
CRISIS_THRESHOLD = max(1.0, base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var); CRITICAL_STATE = (diff > CRISIS_THRESHOLD) AND simulated_crash AND NOT collective_decision_made

## r835 · 4. NACHRECHNUNG (B) · gegenrechnung_209.py
CRISIS_THRESHOLD = 1.0; EFFECTIVE_TOLERANCE = max(0.8, base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var); CRITICAL_STATE = (diff > EFFECTIVE_TOLERANCE) AND simulated_crash AND NOT collective_decision_made

## r836 · 1. ENTWURF (A) · hypothese_210.md
CRITICAL_STATE = (diff > effective_tolerance) AND simulated_crash AND NOT collective_decision_made

## r837 · 2. GEGENPRÜFUNG (B) · gegenpruefung_210.md
CRITICAL_STATE = (diff > effective_tolerance) AND simulated_crash AND NOT collective_decision_made

## r838 · 3. MODELL (A) · modell_210.py
CRITICAL_STATE = (diff > effective_tolerance) AND simulated_crash AND NOT collective_decision_made

## r839 · 4. NACHRECHNUNG (B) · gegenrechnung_210.py
CRITICAL_STATE = (diff > dynamic_tolerance) AND simulated_crash AND NOT collective_decision_made, wobei dynamic_tolerance bei Crash dynamisch reduziert wird.

## r840 · 1. ENTWURF (A) · hypothese_211.md
CRITICAL = (diff > dynamic_tolerance) AND simulated_crash AND NOT collective_decision_made

## r841 · 2. GEGENPRÜFUNG (B) · gegenpruefung_211.md
CRITICAL = (diff > base_tolerance * (1 - 0.3 if simulated_crash else 0)) AND (simulated_crash OR (NOT collective_decision_made AND diff > base_tolerance))

## r842 · 3. MODELL (A) · modell_211.py
CRITICAL = (diff > base_tolerance * (1 - 0.3 if simulated_crash else 0)) AND (simulated_crash OR (NOT collective_decision_made AND diff > base_tolerance))

## r843 · 4. NACHRECHNUNG (B) · gegenrechnung_211.py
CRITICAL = (diff > max(base_tolerance * 0.7, critical_threshold)) AND (simulated_crash OR (NOT collective_decision_made AND diff > base_tolerance))

## r844 · 1. ENTWURF (A) · hypothese_212.md
CRITICAL = (diff > max(base_tolerance * 0.7, critical_threshold)) AND (simulated_crash OR (NOT collective_decision_made AND diff > base_tolerance))

## r845 · 2. GEGENPRÜFUNG (B) · gegenpruefung_212.md
CRITICAL = (diff > max(base_tolerance * 0.7, critical_threshold)) AND (simulated_crash OR (NOT collective_decision_made AND diff > base_tolerance))
Korrektur: CRITICAL = (diff > effective_tolerance) AND (simulated_crash OR (NOT collective_decision_made AND diff > base_tolerance))
effective_tolerance = min(base_tolerance, critical_threshold + adaptive_compensation)

## r846 · 3. MODELL (A) · modell_212.py
CRITICAL = (diff > effective_tolerance) AND (simulated_crash OR (NOT collective_decision_made AND diff > base_tolerance))

## r847 · 4. NACHRECHNUNG (B) · gegenrechnung_212.py
CRITICAL = (diff > effective_tolerance) AND simulated_crash, wobei effective_tolerance dynamisch durch Kompensationsmechanismus angepasst wird und nicht statisch auf 30% reduziert ist.

## r848 · 1. ENTWURF (A) · hypothese_213.md
CRITICAL = (diff > base_tolerance * (1 - compensation_factor)) AND simulated_crash

## r849 · 2. GEGENPRÜFUNG (B) · gegenpruefung_213.md
CRITICAL = (diff > base_tolerance * (1 - dynamic_compensation_factor)) AND simulated_crash, wobei dynamic_compensation_factor = 1.0 nur gilt, wenn kollektive Entscheidungen nachweislich Ressourcen kompensieren; sonst 0.5.

## r850 · 3. MODELL (A) · modell_213.py
CRITICAL = (diff > base_tolerance * (1 - dynamic_compensation_factor)) AND simulated_crash

## r852 · 1. ENTWURF (A) · hypothese_214.md
if simulated_crash and diff > effective_tolerance: return CRITICAL

## r853 · 2. GEGENPRÜFUNG (B) · gegenpruefung_214.md
if simulated_crash and diff > global_effective_tolerance: return CRITICAL

## r854 · 3. MODELL (A) · modell_214.py
if simulated_crash and diff > global_effective_tolerance: return CRITICAL

## r855 · 4. NACHRECHNUNG (B) · gegenrechnung_214.py
if simulated_crash and res_diff > (global_effective_tolerance * COMPENSATION_FACTOR): return CRITICAL

## r856 · 1. ENTWURF (A) · hypothese_215.md
if simulated_crash and res_diff > global_effective_tolerance and not active_compensation: return CRITICAL

## r857 · 2. GEGENPRÜFUNG (B) · gegenpruefung_215.md
if simulated_crash and res_diff > global_effective_tolerance and not active_compensation: return CRITICAL

## r858 · 3. MODELL (A) · modell_215.py
if simulated_crash and res_diff > global_effective_tolerance and not active_compensation: return CRITICAL

## r859 · 4. NACHRECHNUNG (B) · gegenrechnung_215.py
if simulated_crash and res_diff > global_effective_tolerance and not active_compensation: return CRITICAL

## r860 · 1. ENTWURF (A) · hypothese_216.md
if simulated_crash and res_diff > global_effective_tolerance and not active_compensation: return CRITICAL

## r861 · 2. GEGENPRÜFUNG (B) · gegenpruefung_216.md
if simulated_crash and res_diff > global_effective_tolerance and not (active_compensation or is_collective_decision_active): return CRITICAL

## r862 · 3. MODELL (A) · modell_216.py
if simulated_crash and res_diff > global_effective_tolerance and not (active_compensation or is_collective_decision_active): return CRITICAL

## r864 · 1. ENTWURF (A) · hypothese_217.md
if res_diff > global_effective_tolerance and not active_compensation: return "CRITICAL"

## r865 · 2. GEGENPRÜFUNG (B) · gegenpruefung_217.md
if res_diff > global_effective_tolerance and not active_compensation: return "CRITICAL"

## r866 · 3. MODELL (A) · modell_217.py
if res_diff > global_effective_tolerance and not active_compensation: return CRITICAL

## r868 · 1. ENTWURF (A) · hypothese_218.md
global_effective_tolerance = 0.5; if simulated_crash and not active_compensation: return "CRITICAL"

## r869 · 2. GEGENPRÜFUNG (B) · gegenpruefung_218.md
global_effective_tolerance = 0.5; if simulated_crash and not active_compensation: return "CRITICAL"

## r870 · 3. MODELL (A) · modell_218.py
global_effective_tolerance = 0.5; if simulated_crash and not active_compensation: return CRITICAL

## r871 · 4. NACHRECHNUNG (B) · gegenrechnung_218.py
global_effective_tolerance = 0.5; if simulated_crash and not active_compensation: return CRITICAL

## r872 · 1. ENTWURF (A) · hypothese_219.md
global_effective_tolerance = 0.5; assert global_effective_tolerance == 0.5 and simulated_crash and not active_compensation

## r873 · 2. GEGENPRÜFUNG (B) · gegenpruefung_219.md
global_effective_tolerance = 0.5; assert global_effective_tolerance == 0.5 and simulated_crash and not active_compensation

## r874 · 3. MODELL (A) · modell_219.py
CRITICAL = simulated_crash AND NOT active_compensation AND global_effective_tolerance > 0

## r875 · 4. NACHRECHNUNG (B) · gegenrechnung_219.py
CRITICAL = simulated_crash AND NOT active_compensation AND global_effective_tolerance > 0

## r876 · 1. ENTWURF (A) · hypothese_220.md
CRITICAL = simulated_crash AND NOT active_compensation AND global_effective_tolerance < 1

## r877 · 2. GEGENPRÜFUNG (B) · gegenpruefung_220.md
CRITICAL = simulated_crash AND NOT active_compensation AND global_effective_tolerance < 1

## r878 · 3. MODELL (A) · modell_220.py
CRITICAL = simulated_crash AND NOT active_compensation AND global_effective_tolerance < 1

## r879 · 4. NACHRECHNUNG (B) · gegenrechnung_220.py
CRITICAL = simulated_crash AND NOT active_compensation AND (global_effective_tolerance * (1 - compensation_rate)) < 1

## r880 · 1. ENTWURF (A) · hypothese_221.md
CRITICAL = simulated_crash AND NOT active_compensation AND (global_effective_tolerance * (1 - compensation_rate)) < 1

## r881 · 2. GEGENPRÜFUNG (B) · gegenpruefung_221.md
CRITICAL = simulated_crash AND NOT active_compensation AND (global_effective_tolerance * (1 - compensation_rate)) < 1

## r882 · 3. MODELL (A) · modell_221.py
CRITICAL = simulated_crash AND (global_effective_tolerance < 1) AND NOT active_compensation

## r883 · 4. NACHRECHNUNG (B) · gegenrechnung_221.py
CRITICAL = simulated_crash AND resource_deficit > 0 AND (global_effective_tolerance < 1) AND NOT active_compensation OR (global_effective_tolerance * (1 - compensation_rate)) >= 1

## r884 · 1. ENTWURF (A) · hypothese_222.md
CRITICAL = simulated_crash AND resource_deficit > 0 AND (global_effective_tolerance < 1) AND NOT active_compensation OR (global_effective_tolerance * (1 - compensation_rate)) >= 1

## r885 · 2. GEGENPRÜFUNG (B) · gegenpruefung_222.md
CRITICAL = simulated_crash AND resource_deficit > 0 AND (global_effective_tolerance * (1 - compensation_rate)) < 1 AND NOT active_compensation OR (global_effective_tolerance * (1 - compensation_rate)) >= 1

## r886 · 3. MODELL (A) · modell_222.py
CRITICAL = simulated_crash AND (global_effective_tolerance * (1 - compensation_rate)) < 1 AND NOT active_compensation

## r887 · 4. NACHRECHNUNG (B) · gegenrechnung_222.py
CRITICAL = simulated_crash AND (global_effective_tolerance * (1 - compensation_rate)) < 1 AND NOT active_compensation

## r888 · 1. ENTWURF (A) · hypothese_223.md
CRITICAL = simulated_crash AND ((global_effective_tolerance * (1 - active_compensation_rate)) < 1) AND NOT active_compensation

## r889 · 2. GEGENPRÜFUNG (B) · gegenpruefung_223.md
CRITICAL = (global_effective_tolerance * (1 - active_compensation_rate)) < 1 AND NOT active_compensation

## r890 · 3. MODELL (A) · modell_223.py
CRITICAL = (global_effective_tolerance * (1 - active_compensation_rate)) < 1 AND NOT active_compensation

## r891 · 4. NACHRECHNUNG (B) · gegenrechnung_223.py
CRITICAL = (global_effective_tolerance * (1 - active_compensation_rate)) < 1 AND NOT active_compensation

## r892 · 1. ENTWURF (A) · hypothese_224.md
effective_tolerance = global_effective_tolerance * (1 - active_compensation_rate); crash if (effective_tolerance < 1) and not active_compensation

## r893 · 2. GEGENPRÜFUNG (B) · gegenpruefung_224.md
effective_tolerance = global_effective_tolerance * (1 - active_compensation_rate); crash if (effective_tolerance < 1) and not active_compensation AND global_effective_tolerance is dynamically initialized based on collective decisions.

## r894 · 3. MODELL (A) · modell_224.py
effective_tolerance = global_effective_tolerance * (1 - active_compensation_rate); crash if (effective_tolerance < 1) and not active_compensation AND global_effective_tolerance is dynamically initialized based on collective decisions

## r895 · 4. NACHRECHNUNG (B) · gegenrechnung_224.py
effective_tolerance = global_effective_tolerance * (reserve + (rate * active_compensation_rate)); crash if (effective_tolerance < 1) and not active_compensation AND global_effective_tolerance is dynamically initialized based on active_agents

## r896 · 1. ENTWURF (A) · hypothese_225.md
effective_tolerance = global_effective_tolerance * (reserve + (rate * active_compensation_rate)); crash if (effective_tolerance < 1) and not active_compensation AND global_effective_tolerance is dynamically initialized based on active_agents

## r897 · 2. GEGENPRÜFUNG (B) · gegenpruefung_225.md
effective_tolerance = sum(reserve_i + (rate_i * active_compensation_rate)) for all active_agents; crash if (effective_tolerance < global_effective_tolerance) and not active_compensation_active

## r898 · 3. MODELL (A) · modell_225.py
effective_tolerance = sum(reserve_i + (rate_i * active_compensation_rate)) for all active_agents; crash if (agent_status < effective_tolerance) and not active_compensation_active

## r899 · 4. NACHRECHNUNG (B) · gegenrechnung_225.py
effective_tolerance = sum(reserve_i + (rate_i * active_compensation_rate)) for all active_agents; crash if (agent_status < effective_tolerance) AND not active_compensation_active

## r900 · 1. ENTWURF (A) · hypothese_226.md
global_effective_tolerance = sum(reserve_i + (rate_i * active_compensation_rate)) for all active_agents; crash if (agent_status < effective_tolerance) AND not active_compensation_active

## r901 · 2. GEGENPRÜFUNG (B) · gegenpruefung_226.md
global_effective_tolerance = sum(reserve_i + (rate_i * active_compensation_rate)) for all active_agents; crash if (agent_status < effective_tolerance) AND not global_active_compensation_active

## r902 · 3. MODELL (A) · modell_226.py
global_effective_tolerance = sum(reserve_i + (rate_i * active_compensation_rate)) for all active_agents; crash if (agent_status < effective_tolerance) AND not global_active_compensation_active

## r903 · 4. NACHRECHNUNG (B) · gegenrechnung_226.py
global_effective_tolerance = sum(reserve_i + (rate_i * active_compensation_i)) for all active_agents; crash if (all(agent_status < effective_tolerance) AND not any(active_compensation))

## r904 · 1. ENTWURF (A) · hypothese_227.md
global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in active_agents); crash if (all(agent_status < tolerance) and not any(active_compensation))

## r905 · 2. GEGENPRÜFUNG (B) · gegenpruefung_227.md
global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in active_agents); crash if (all(agent_status < tolerance) and not any(active_compensation))

## r906 · 3. MODELL (A) · modell_227.py
global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in active_agents); crash if (all(agent_status < tolerance) and not any(active_compensation))

## r907 · 4. NACHRECHNUNG (B) · gegenrechnung_227.py
global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in active_agents); crash if (all(agent_status < tolerance) and not any(active_compensation))

## r908 · 1. ENTWURF (A) · hypothese_228.md
global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in active_agents)

## r909 · 2. GEGENPRÜFUNG (B) · gegenpruefung_228.md
global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in active_agents) if 'active_agents' else 0; critical_status = global_effective_tolerance < threshold and not any(a.active_compensation for a in active_agents)

## r910 · 3. MODELL (A) · modell_228.py
global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in active_agents); critical_status = global_effective_tolerance < threshold and not any(a.active_compensation)

## r911 · 4. NACHRECHNUNG (B) · gegenrechnung_228.py
global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in active_agents); critical_status = global_effective_tolerance < threshold and not any(a.active_compensation)

## r913 · 2. GEGENPRÜFUNG (B) · gegenpruefung_229.md
CRITICAL = tolerance < THRESHOLD and not any(a.active_compensation for a in active_agents) -> CRITICAL = (tolerance - resource_loss) < THRESHOLD and not dynamic_aggregate_compensation(active_agents)

## r914 · 3. MODELL (A) · modell_229.py
CRITICAL = (effective_tolerance < THRESHOLD) and not dynamic_aggregate_compensation(active_agents)

## r916 · 1. ENTWURF (A) · hypothese_230.md
global_agents = [MarsAgent(...)]
is_critical = (effective_tolerance < threshold) and not any(a.active_compensation > 0 for a in global_agents)

## r917 · 2. GEGENPRÜFUNG (B) · gegenpruefung_230.md
global_agents = [MarsAgent(i+1, 50, 0.1) for i in range(3)]
is_critical = (effective_tolerance < threshold) and not any(a.active_compensation > 0 for a in global_agents)

## r918 · 3. MODELL (A) · modell_230.py
global_agents = [MarsAgent(i+1, 50, 0.1) for i in range(3)]; is_critical = (sum(a.reserve * a.rate for a in global_agents) < 100) and not any(a.active_compensation for a in global_agents)

## r919 · 4. NACHRECHNUNG (B) · gegenrechnung_230.py
effective_tolerance = sum(a.reserve * a.rate * (1 - time_factor) for a in global_agents); time_factor = min(time_step / 10, 1.0)

## r920 · 1. ENTWURF (A) · hypothese_231.md
effective_tolerance = sum(a.reserve * a.rate * (1 - min(time_step / 10, 1.0)) for a in global_agents)

## r921 · 2. GEGENPRÜFUNG (B) · gegenpruefung_231.md
effective_tolerance = sum(a.reserve * a.rate * (1 - min(time_step / 10, 1.0)) for a in global_agents) if len(global_agents) > 0 else None

## r922 · 3. MODELL (A) · modell_231.py
effective_tolerance = sum(a.reserve * a.rate * (1 - min(time_step / 10, 1.0)) for a in global_agents)

## r923 · 4. NACHRECHNUNG (B) · gegenrechnung_231.py
Korrektur: `effective_tolerance` ist entfallen; CRITICAL wird ausgelöst, wenn `reserve < 10` für mindestens einen Agenten ohne `active_compensation`. Die Rate wird direkt als Abzug pro Zeiteinheit verwendet.

## r924 · 1. ENTWURF (A) · hypothese_232.md
CRITICAL if any(a.reserve - sum(r.rate for r in global_agents)*time < 10 and not a.active_compensation)

## r925 · 2. GEGENPRÜFUNG (B) · gegenpruefung_232.md
CRITICAL if any(a.reserve - sum(r.rate for r in global_agents) * time < 10 and not a.active_compensation)

## r926 · 3. MODELL (A) · modell_232.py
critical_dist = min(a.reserve - (total_rate * t))

## r927 · 4. NACHRECHNUNG (B) · gegenrechnung_232.py
critical_dist = min(a.reserve - (total_rate * t) for a in global_agents)

## r928 · 1. ENTWURF (A) · hypothese_233.md
critical_dist = min(a.reserve - (total_rate * t) for a in global_agents); return critical_dist < 10 and not any(a.active_compensation for a in global_agents)

## r929 · 2. GEGENPRÜFUNG (B) · gegenpruefung_233.md
critical_dist = min(a.reserve for a in global_agents); return critical_dist < 10 and not any(a.active_compensation for a in global_agents)

## r930 · 3. MODELL (A) · modell_233.py
critical_dist = min(a.reserve for a in global_agents); return critical_dist < 10 and not any(a.active_compensation for a in global_agents)

## r931 · 4. NACHRECHNUNG (B) · gegenrechnung_233.py
critical_dist = min(a.reserve for a in global_agents); return critical_dist < 10 and not any(a.active_compensation for a in global_agents)

## r932 · 1. ENTWURF (A) · hypothese_234.md
crisis = min(a.reserve for a in agents) < 10 and not any(a.active_compensation for a in agents)

## r933 · 2. GEGENPRÜFUNG (B) · gegenpruefung_234.md
crisis = any(a.reserve < 10 for a in agents) and not any(a.active_compensation for a in agents)

## r934 · 3. MODELL (A) · modell_234.py
crisis = any(a.reserve < 10 for a in agents) and not any(a.active_compensation for a in agents)

## r935 · 4. NACHRECHNUNG (B) · gegenrechnung_234.py
Krise tritt ein, wenn der absolute Ressourcenabstand eines einzelnen Agents zum Nullpunkt < 10 ist UND keine individuellen Kompensationsraten aktiv sind.

## r936 · 1. ENTWURF (A) · hypothese_235.md
crisis = min(a.reserve for a in agents) < 10 and not any(a.active_compensation for a in agents)

## r937 · 2. GEGENPRÜFUNG (B) · gegenpruefung_235.md
crisis = min(a.reserve for a in agents) < 10 and not any(a.active_compensation for a in agents)

## r938 · 3. MODELL (A) · modell_235.py
crisis = min(a.reserve for a in agents) < 10 and not any(a.active_compensation for a in agents)

## r939 · 4. NACHRECHNUNG (B) · gegenrechnung_235.py
Krisenstatus tritt pro Agent ein, wenn reserve < 10 UND active_compensation == False; globale Aggregation ist falsch.

## r940 · 1. ENTWURF (A) · hypothese_236.md
crash_if(reserve < 10 and active_compensation == False)

## r941 · 2. GEGENPRÜFUNG (B) · gegenpruefung_236.md
crash_if(individual_reserve < 10 and active_compensation == False)

## r942 · 3. MODELL (A) · modell_236.py
crash_if(individual_reserve < 10 and active_compensation == False)

## r943 · 4. NACHRECHNUNG (B) · gegenrechnung_236.py
crash_if(individual_reserve < 10 and active_compensation == False)

## r944 · 1. ENTWURF (A) · hypothese_237.md
crash_if(min(0, agent.reserve - 10) > 0 and not agent.active_compensation)

## r945 · 2. GEGENPRÜFUNG (B) · gegenpruefung_237.md
crash_if(min(0, agent.reserve - 10) > 0 and not agent.active_compensation)

## r946 · 3. MODELL (A) · modell_237.py
crash_if(min(0, agent.reserve - 10) > 0 and not agent.active_compensation)

## r947 · 4. NACHRECHNUNG (B) · gegenrechnung_237.py
crash_if(min(0, agent.reserve - 10) > 0 and not agent.active_compensation)

## r948 · 1. ENTWURF (A) · hypothese_238.md
crash_if(sum(1 for a in agents if a.tick() and not a.active_compensation) >= 1)

## r949 · 2. GEGENPRÜFUNG (B) · gegenpruefung_238.md
crash_if(sum(1 for a in agents if a.tick() and not a.active_compensation) >= 1)

## r950 · 3. MODELL (A) · modell_238.py
crash_if(sum(1 for a in agents if a.tick() and not a.active_compensation) >= 1)

## r951 · 4. NACHRECHNUNG (B) · gegenrechnung_238.py
crash_if(sum(1 for a in agents if not a.tick() and not a.active_compensation) > 0)

## r952 · 1. ENTWURF (A) · hypothese_239.md
crash_detected = any(a.res < 0 or a.tick() == False for a in agents) and not any(a.active_compensation for a in agents)

## r953 · 2. GEGENPRÜFUNG (B) · gegenpruefung_239.md
crash_detected = any(a.res < 0 for a in agents) and not any(a.active_compensation for a in agents)

## r954 · 3. MODELL (A) · modell_239.py
crash_detected = any(a.res < 0 for a in agents) and not any(a.active_compensation for a in agents)

## r955 · 4. NACHRECHNUNG (B) · gegenrechnung_239.py
crash_detected = any(a.res < 0 for a in agents) and not any(a.active_compensation for a in agents)

## r956 · 1. ENTWURF (A) · hypothese_240.md
crash_detected = any(a.res < 0 for a in agents) and not any(a.active_compensation for a in agents)

## r957 · 2. GEGENPRÜFUNG (B) · gegenpruefung_240.md
crash_detected = any(a.res < 0 for a in agents) and not any(a.active_compensation for a in agents)

## r958 · 3. MODELL (A) · modell_240.py
crash_detected = any(a.res < 0 for a in agents) and not any(a.active_compensation for a in agents)

## r959 · 4. NACHRECHNUNG (B) · gegenrechnung_240.py
Crash nur wenn alle Agenten untergehen UND KEINER aktiv kompensiert hat; Arbeitsteilung muss dynamisch Ressourcenverteilung simulieren.

## r960 · 1. ENTWURF (A) · hypothese_241.md
Crash = (all(a.res < 0 for a in agents)) and (not any(a.executed_transfer for a in agents))

