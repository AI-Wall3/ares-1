(function (root) {
"use strict";

const labels = {
  laufbelegt: "Im Sandbox-Lauf belegt",
  teilbelegt: "Im Sandbox-Lauf teilweise belegt",
  nachweis_erforderlich: "Prüfpfad spezifiziert, Laufnachweis erforderlich"
};
const number = (value, digits = 2) => Number.isFinite(value)
  ? value.toLocaleString("de-DE", {maximumFractionDigits: digits}) : "—";
const sum = values => values.reduce((total, value) => total + value, 0);
const noShortage = values => Object.values(values).every(value => value < 1e-8);

function powerTrace(minute) {
  return {startMinute: minute, days: [], byReactorCount: {}};
}

function recordPower(trace, start, minutes, result, solMinutes) {
  const end = start + minutes;
  const totals = trace.byReactorCount[result.grid] ??= {
    minutes: 0, criticalShortKWh: 0, civicShortKWh: 0, loadKWh: {},
    unmetKg: {wa: 0, o2: 0, fo: 0}
  };
  totals.minutes += minutes;
  totals.criticalShortKWh += result.criticalShortKWh;
  totals.civicShortKWh += result.civicShortKWh;
  for (const [key, value] of Object.entries(result.loadKWh)) {
    totals.loadKWh[key] = (totals.loadKWh[key] ?? 0) + value;
  }
  for (const [key, value] of Object.entries(result.unmet)) totals.unmetKg[key] += value;

  for (let cursor = start; cursor < end - 1e-8;) {
    const solIndex = Math.floor(cursor / solMinutes);
    const localMinute = cursor - solIndex * solMinutes;
    const slotIndex = Math.floor(localMinute / 60);
    const from = slotIndex * 60;
    const to = Math.min(from + 60, solMinutes);
    const next = Math.min(end, solIndex * solMinutes + to);
    const span = next - cursor;
    const share = span / minutes;
    let day = trace.days.at(-1);
    if (day?.sol !== solIndex + 1) {
      day = {sol: solIndex + 1, minutes: 0, slots: []};
      trace.days.push(day);
      if (trace.days.length > 3) trace.days.shift();
    }
    let slot = day.slots.at(-1);
    if (slot?.from !== from) {
      slot = {from, to, minutes: 0, reactorKWh: 0, solarKWh: 0, loadKWh: {},
        criticalShortKWh: 0, civicShortKWh: 0};
      day.slots.push(slot);
    }
    day.minutes += span;
    slot.minutes += span;
    slot.reactorKWh += result.reactorKW * span / 60;
    slot.solarKWh += result.solarKW * span / 60;
    slot.criticalShortKWh += result.criticalShortKWh * share;
    slot.civicShortKWh += result.civicShortKWh * share;
    for (const [key, value] of Object.entries(result.loadKWh)) {
      slot.loadKWh[key] = (slot.loadKWh[key] ?? 0) + value * share;
    }
    cursor = next;
  }
}

function check(snapshot) {
  const s = structuredClone(snapshot);
  const {mission: m, logistics: l, power: p, solMinutes, inputs} = s;
  const t = m.totals;
  const events = (type, accept = () => true) => m.events.filter(event => event.type === type && accept(event));
  const logged = (type, accept = () => true) => l.filter(event => event.type === type && accept(event));
  const refs = (entries) => entries.map(event => "Missionslog #" + event.seq).join(", ");
  const field = (status, specification, evidence, risk) => ({status, specification, evidence, risk});
  const partial = (spec, evidence, risk) => field("teilbelegt", spec, evidence, risk);
  const proven = (spec, evidence, risk) => field("laufbelegt", spec, evidence, risk);
  const residual = (value) => value.toExponential(2);
  const answers = {};

  answers.A6 = partial(
    s.radiation.map(g => g.geometry.id + ": " + number(g.geometry.coverM) + " m · " +
      number(g.geometry.densityKgM3) + " kg/m³ · " + number(g.geometry.columnGcm2) + " g/cm² · " +
      (g.allow ? "Belegung freigegeben" : "Belegung gesperrt")).join(" / ") + ".",
    "radiation · modellierte Geometrie, Berechnung aus angenommener Dicke und Dichte.",
    "Standortspezifischer Nachweis für effektive Dosis und Sekundärneutronen erforderlich.");
  answers.A9 = partial(
    s.radiation.filter(g => !g.allow).length + " von " + s.radiation.length + " Geometrien für Belegung gesperrt.",
    "radiation[].allow · Freigabestatus der Habitatkonfigurationen.",
    "Standortspezifischer Transport und externe Freigabe müssen dieselbe Geometrie referenzieren.");

  const zone = m.events.filter(event => ["access_denied", "access_allowed"].includes(event.type));
  if (zone.length) {
    const matrix = [...new Map(zone.map(e => [[e.actor, e.zone, e.task, e.allowed].join("|"), e])).values()];
    answers.B16 = partial(
      matrix.map(e => e.actor + " / " + e.zone + " / " + e.task + ": " +
        (e.allowed ? "zugelassen" : "gesperrt")).join(". ") + ".",
      refs(matrix) + " · Entscheidungen im Zutrittstest.",
      "Routentrennung ist eine Modellbedingung. Die vollständige Matrix und physische Rein-Kette sind zu prüfen.");
  }
  const special = zone.filter(e => e.zone === "special_region");
  if (special.length) answers.G54 = partial(
    "Besuch einer Special Region im Test: " + special.filter(e => e.allowed).length +
      " Freigaben bei " + special.length + " protokollierten Anträgen.",
    "Missionslog, Typen access_allowed und access_denied. " + refs(special),
    "Die Standortklassifikation und eine formale Planetenschutzfreigabe erfordern externe Nachweise.");
  answers.C18 = partial(
    s.layout.length + " Kartenmodule: " + s.layout.map(m => m.id + " (" + m.x + "," + m.y + " · " + m.w + "×" + m.h + " Rasterzellen)").join(", ") + ".",
    "layout · ganzzahlige Rasterkoordinaten der aktiven Welt.",
    "Lageplan im Kartenraster ohne physische Leitungs-, Kühlungs- und Vermessungsdaten.");

  const scaled = m.scale;
  answers.D22 = partial(
    "4 × " + number(10 * scaled) + " kWe Reaktorleistung und " + number(18 * scaled) +
      " kW PV-Nennleistung auslegungsseitig. Zusatz-PV: " + number(s.solarExtraKW) + " kW. Bilanz seit Missionsstart: " +
      number(t.reactorKWh) + " kWh Reaktor, " + number(t.solarKWh) + " kWh PV.",
    "mission.scale und mission.totals · Nennwerte sind Modellannahmen, gerundet auf 0,01 kW bzw. kWh.",
    "Start, Alterung und Verfügbarkeit realer Energiequellen erfordern Hardwaredaten.");
  answers.D23 = partial(
    number(48 * scaled) + " kWh Speicher (Modellannahme), " + number(m.reserves.batteryKWh) + " kWh aktuelle Speicherladung. " +
      number(t.civicShortKWh) + " kWh zivile Last nicht bedient, inklusive angeordneter Abschaltungen.",
    "mission.reserves.batteryKWh und mission.totals.civicShortKWh · Rundung 0,01 kWh.",
    "Ein standortspezifisches Winterprofil und ein thermisches Batteriemodell fehlen.");

  const day = p.days.findLast(d => Math.abs(d.minutes - solMinutes) < 1e-6);
  if (day) {
    const loads = key => sum(day.slots.map(slot => slot.loadKWh[key]));
    answers.D24 = proven(
      "Sol " + day.sol + " · " + solMinutes + " min · " + day.slots.length + " Zeitfenster. Habitat " + number(loads("habitat")) +
        " kWh, Elektrolyse " + number(loads("oxygen")) + " kWh, Bagger " + number(loads("excavation")) +
        " kWh und Drucker " + number(loads("printing")) + " kWh. Die Stundenmittel stehen in der Lastkurve.",
      "power.days, Sol " + day.sol + " · integrierte Modellenergie je Zeitfenster. Rundung 0,01 kWh oder kW.",
      "Fenstermittel bilden Spitzen innerhalb eines Zeitschritts nicht ab. Der letzte Abschnitt hat 39 min.");
  }
  const loss = p.byReactorCount[3];
  if (loss?.minutes > 0) {
    const fault = events("fault_injected", e => e.kind === "power" && e.value === 3);
    const habitatServed = loss.criticalShortKWh < 1e-8 && noShortage(loss.unmetKg);
    const observation = habitatServed && loss.loadKWh.ice > 0 ? proven : partial;
    answers.D25 = observation(
      "Das Lastmanagement versorgt das Habitat vor der Wasserextraktion. " +
        number(loss.minutes) + " min mit drei aktiven Blöcken. " +
        number(loss.criticalShortKWh) + " kWh elektrische Habitat-Unterdeckung, " +
        number(loss.loadKWh.ice / inputs.energy.ice) + " kg Wasser aus dem Eisvorrat und " +
        number(loss.civicShortKWh) + " kWh zivile Nichtversorgung. Fehlmengen H₂O/O₂/Nahrung: " +
        ["wa", "o2", "fo"].map(key => number(loss.unmetKg[key]) + " kg").join(" / ") + ".",
      "power.byReactorCount[3] · aggregierte Ist-Werte, Rundung 0,01 im jeweiligen Maß. " + refs(fault),
      "Ergebnis gilt für die beobachteten Intervalle und Vorräte. Gleichzeitiger Ausfall von Prozesszügen verändert die Rangfolge der Engpässe.");
  }
  if (t.hours > 0) {
    answers.D26 = partial(
      "Verbrauch H₂O/O₂/Nahrung: " + [t.waterConsumed, t.o2Consumed, t.foodConsumed].map(value => number(value) + " kg").join(" / ") +
        ". Maximale numerische Restfehler je Schritt: " + [t.maxWaterResidualKg, t.maxOxygenResidualKg, t.maxFoodResidualKg].map(value => residual(value) + " kg").join(" / ") + ".",
      "mission.totals, stocks und mission.reserves · Restfehler bilden numerische Konsistenz des Teilmodells ab.",
      "Vorratspools und Nahrungsproduktion bilden einen begrenzten Modellkreislauf. Nährstoff- und Abfallpfade fehlen.");
    answers.D27 = partial(
      number(t.waterRecovered) + " kg zurückgeführtes Grauwasser und " + number(t.greyDiscarded) +
        " kg Abfluss aus erfasstem Grauwasserüberlauf und 5 % des Habitatverbrauchs. Der übrige Habitatverbrauch fließt dem Grauwasservorrat zu.",
      "mission.totals.waterRecovered und greyDiscarded · 95 % sind Modellannahme. Massenrundung 0,01 kg.",
      "Spezifische Abfallklassen, Kontamination und weitere Recyclingpfade fehlen.");
    const ratios = [["ice", t.ice, "Wasser aus Eisvorrat"], ["oxygen", t.o2, "O₂ aus Elektrolyse"]]
      .filter(([, mass]) => mass > 0)
      .map(([key, mass, name]) => number(t.loadKWh[key] / mass) + " kWh/kg " + name);
    if (ratios.length) answers.D28 = partial(
      ratios.join(" · ") + ".",
      "mission.totals.loadKWh geteilt durch zugehörige Produktmasse · Rundung 0,01 kWh/kg.",
      "Die Grenzen umfassen den modellierten Prozessschritt. Gewinnung, Aufbereitung, Speicherung und CH₄-Energiepfad brauchen eigene Messgrößen.");
    answers.D29 = partial(
      number(t.waterToElectrolysis) + " kg H₂O zur Elektrolyse, " + number(t.o2) + " kg O₂ und " +
        number(t.h2) + " kg rechnerisches H₂-Nebenprodukt.",
      "mission.totals.waterToElectrolysis, o2 und h2 · Massenrundung 0,01 kg.",
      "Der weitere Wasserstoffpfad, Kohlenstoffinventar und CH₄-Abzug sind außerhalb dieser Teilbilanz.");
  }
  answers.D31 = partial(
    "Vorpositionierte Ressourcen im aktuellen Lauf: " + number(m.reserves.ice) + " kg Eis und " +
      number(m.reserves.feed) + " kg Nährvorrat verfügbar. " + m.days.length + " Sol-Aufzeichnungen vorhanden.",
    "mission.origin, mission.reserves und mission.days · Modellbestände, auf 0,01 kg gerundet.",
    "Herkunft ist eine Szenarioannahme. Geologische Erschließung und tatsächliche Tageskapazität fehlen.");

  const crack = m.crack;
  if (crack) {
    const found = events("segment_isolated", e => e.id === crack.id).at(-1);
    const phobos = events("phobos_verified", e => e.id === crack.id).at(-1);
    const earth = events("repair_authorized", e => e.id === crack.id).at(-1);
    const opened = events("section_reopened", e => e.id === crack.id).at(-1);
    const timeline = [found, phobos, earth, opened].filter(Boolean);
    const delta = e => number(e.minute - crack.openedAt);
    const time = s.minute - crack.openedAt;
    const verified48 = found?.minute === crack.openedAt && phobos?.minute === crack.openedAt + 6 &&
      time >= 48 && crack.delayMin === 24 && (!earth || earth.elapsedMin > 48) &&
      (m.isolation || opened?.minute > crack.openedAt + 48);
    answers.E35 = (verified48 ? proven : partial)(
      "Rissfall #" + crack.id + " · " + crack.delayMin + " min je Richtung. " +
        (found ? "Deimos stoppt Rover und isoliert bei t+" + delta(found) + " min. " : "") +
        (phobos ? "Phobos prüft bei t+" + delta(phobos) + " min. " : "") +
        (verified48 ? "Bis t+48 min bleibt das Segment gesperrt. " : "") +
        (earth ? "Erd-Freigabe empfangen bei t+" + delta(earth) + " min. " : "Empfang ausstehend. ") +
        (opened ? "Wiederöffnung bei t+" + delta(opened) + " min." : "Aktueller Zustand: " + crack.phase + "."),
      refs(timeline) + " · Simulationszeit, Rundung 0,01 min.",
      "Der Vorfall ist eine injizierte Zustandsänderung. Sensorerkennung und Reparaturmechanik brauchen eigene Prüfungen.");
    answers.E32 = partial(
      "Bearbeitung durch " + timeline.map(e => e.actor || (e === phobos ? "Phobos" : "Erd-Freigabe")).join(" / ") + ".",
      refs(timeline) + " · Rolle aus dem protokollierten Zustandsübergang.",
      "Weitere Rollenaufgaben benötigen eigene Fallnachweise.");
    answers.E39 = partial(
      "Erd-Freigabe für Rissfall: " + (earth ? "empfangen bei t+" + delta(earth) + " min." : crack.phase + "."),
      refs(timeline) + " · Phase und Empfängerzeit des Modellprotokolls.",
      "Die Oberfläche simuliert eine Erd-Freigabe. Authentisierte Einsatzaufsicht erfordert ihren eigenen Kanal.");
  }
  const rejections = events("earth_reply_rejected");
  if (rejections.length) answers.E42 = partial(
    rejections.length + " Ablehnungen im gehaltenen Logfenster. Geprüft werden Zustandsphase, Fall-ID, Revision und frühester Versand.",
    refs(rejections) + " · Fehlergruppe case_revision_or_time.",
    "Neue lokale Sicherheitslagen und ablaufende oder widerrufene Freigaben brauchen zusätzliche Prüfung bei Empfang und Aktion.");

  const denied = events("bio_write_denied", e => ["Deimos", "Phobos"].includes(e.actor) && e.action === "hold_isolate");
  const isolated = events("bio_isolated", e => e.actor === m.bio.authority);
  if (denied.length || isolated.length) answers.E43 = (denied.length && isolated.length ? proven : partial)(
    "Autorität " + m.bio.authority + ". Im Log " + denied.length + " abgewiesene Duo-Aktion(en), " + isolated.length +
      " Controller-Isolation(en). Anrechnung auf die Sicherheitsbilanz: " + m.bio.safetyCredit + " kg O₂.",
    refs([...denied, ...isolated]) + " · Aktion hold_isolate.",
    "Diese Prüfung betrifft die simulierte Autoritätsgrenze. Reale Algendichteregler und Sensorik fehlen.");
  if (m.bio.lastSample !== null) {
    const alarm = events("bio_drift_detected").at(-1);
    const trial = events("bio_trial_started").at(-1);
    const when = alarm && trial ? " nach " + number((alarm.minute - trial.minute) / solMinutes) + " Sols" : "";
    answers.G57 = partial(
      "Aktueller Ertragsindex " + number(m.bio.production / m.bio.baseline * 100) + " %. " +
        (alarm ? "Phobos alarmiert" + when + " bei " + number(alarm.relativeOutput * 100) + " %." :
          m.bio.alertAt === null ? "Alarmgrenze noch nicht ausgelöst." : "Alarmzeit im Zustand gespeichert.") +
        " Alarm nach drei aufeinanderfolgenden Proben unter 95 % der Basislinie.",
      "mission.bio · Annahme: 0,1 % relativer Verlust je Sol, ein synthetischer Messwert je Sol. " + refs([trial, alarm].filter(Boolean)),
      "Dieser Versuch modelliert Produktivität mit einem Skalar. Genetische Drift, Sensoralterung und Fünfjahresstabilität sind separat zu prüfen.");
  }

  const requests = logged("resident_question");
  const workshop = logged("local_tool");
  const freight = logged("shuttle_launch");
  if (requests.length || workshop.length || freight.length || s.policy) {
    const kinds = [...new Set(requests.map(e => e.kind))];
    const roles = [...new Set(workshop.map(e => e.workerRole).filter(Boolean))];
    answers.F50 = partial(
      requests.length + " Bewohneranfragen" + (kinds.length ? " (" + kinds.join(", ") + ")" : "") + ", " +
        workshop.length + " lokale Werkzeugfertigungen" + (roles.length ? " (" + roles.join(", ") + ")" : "") +
        " mit " + number(sum(workshop.map(e => e.materialKg))) +
        " kg Material und " + freight.length + " Frachtstarts im gehaltenen Logfenster." +
        (freight.length ? " Frachtgründe: " + [...new Set(freight.map(e => e.reason))].join(", ") + "." : "") +
        (s.policy ? " Duo-Solarprojekte: " + s.policy.solarDuoCount + " von 3. " +
          (s.policy.solarBlock ? "Bausperre: " + s.policy.solarBlock + "." : "Ein Solarprojekt ist momentan zulässig.") : ""),
      "logistics und policy · resident_question, local_tool, shuttle_launch und aktuelle Solarbauregel.",
      "Logfenster kann ältere Ereignisse abschneiden. Wartungszyklen und Ersatzteilverfügbarkeit erfordern separate Nachweise.");
  }
  const faults = events("fault_injected");
  if (faults.length) answers.F51 = partial(
    "Störszenarien im Lauf: " + faults.map(e => e.kind + " (" + number((e.until - e.minute) / solMinutes) + " Sols)").join(", ") +
      ". Aktueller Netzmodus: " + m.gridState + ".",
    refs(faults) + " · injizierte Szenarien und mission.gridState.",
    "Duo-Entkopplung und Hardware-Ausfälle sind getrennte Nachweise.");
  answers.F52 = partial(
    s.remainingCrew + " Bewohner, " + s.deaths + " Todesfälle. Fehlmengen H₂O/O₂/Nahrung " +
      ["wa", "o2", "fo"].map(key => number(t.unmetKg[key]) + " kg").join(" / ") + ".",
    "remainingCrew, deaths und mission.totals.unmetKg · Rundung 0,01 kg. Zählwerte des Simulators sind ganzzahlig.",
    "Autonomiegrad und Kosten pro gelandetem kg brauchen eigene Telemetrie.");
  const turns = logged("duo_phase");
  if (turns.length) answers.H61 = partial(
    turns.length + " protokollierte Duo-Turns für " + new Set(turns.map(e => e.id)).size + " Aufträge. Modelle: " +
      [...new Set(turns.map(e => e.model))].join(", ") + ". Protokollierte Phasen (nullbasiert): " +
      [...new Set(turns.map(e => e.stage))].sort().join(", ") + ".",
    "logistics · duo_phase, gruppiert nach Auftrags-ID.",
    "Turn-Anzahlen messen Aktivität. Semantische Divergenz und Widerspruchsraten erfordern kalibrierte Auswertung.");

  const counts = Object.fromEntries(Object.keys(labels).map(key => [key, 0]));
  const rows = root.AresHy10Catalogue.map(question => {
    const result = answers[question.id] ?? field("nachweis_erforderlich", question.verification,
      "HY10-Prüfkatalog · technische Prüfvorgabe. Für diesen Stand liegt kein passender Laufnachweis vor.",
      "Die spezifizierte Prüfvorgabe braucht eigene Telemetrie oder eine externe Referenz.");
    counts[result.status]++;
    return {...question, ...result, answer: labels[result.status]};
  });
  return {
    product: "ARES-1 HY10",
    schemaVersion: 1,
    counts,
    answers: rows,
    loadCurve: day ?? null,
    evidence: s
  };
}

function markdown(report) {
  const {evidence: s, counts} = report;
  const lines = [
    "# ARES-1 HY10 · Antworten der Sandbox",
    "",
    "Lauf " + s.runId + " · Seed " + s.seed + " · Sol " + s.sol + " · Laufminute " + number(s.minute) +
      " · Weltursprung " + s.origin + " · " + s.capturedAt,
    "",
    report.answers.length + " ausgewertete Katalogeinträge, davon " + report.answers.filter(row => row.derived).length +
      " abgeleitete Ergänzungen. " + counts.laufbelegt + " laufbelegt, " + counts.teilbelegt + " teilbelegt, " +
      counts.nachweis_erforderlich + " mit weiterem Nachweisbedarf.",
    "",
    "Alle Messwerte stammen aus der Simulation. Exporte enthalten die verfügbaren Logfenster und Modellannahmen.",
    ""
  ];
  for (const row of report.answers) {
    lines.push("## " + row.id + " · " + row.title, "", "- **Antwort:** " + row.answer,
      "- **Spezifikation:** " + row.specification, "- **Quelle/Evidenz:** " + row.evidence,
      "- **Restrisiko:** " + row.risk, "");
  }
  if (report.loadCurve) {
    lines.push("## Lastkurve zu D24 · Sol " + report.loadCurve.sol, "",
      "Fenstermittel in kW. Zahlen auf 0,01 kW gerundet. Spalten zeigen bediente Leistung.", "",
      "| Solminute | Reaktor | PV | Habitat | Grauwasser | Eis | Elektrolyse | Farm | Wartung | Bagger | Drucker |",
      "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|");
    for (const slot of report.loadCurve.slots) {
      const {loadKWh: l} = slot;
      const energy = [slot.reactorKWh, slot.solarKWh, l.habitat, l.recovery, l.ice, l.oxygen,
        l.farm, l.civic, l.excavation, l.printing];
      lines.push("| " + slot.from + "–" + slot.to + " | " +
        energy.map(value => number(60 * value / slot.minutes)).join(" | ") + " |");
    }
  }
  return lines.join("\n") + "\n";
}

root.AresHy10Questions = {powerTrace, recordPower, check, markdown};
})(globalThis);
