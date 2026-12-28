"""Verify the documented HY10 design and finite reference model offline.

The decision model abstracts authenticated inputs and an atomic controller.
It does not model flight hardware, signatures, or durable actuator commits.
"""
from __future__ import annotations

import argparse
import csv
import importlib.util
import json
import math
import re
from collections import Counter
from dataclasses import dataclass, fields, replace
from itertools import product
from pathlib import Path
from statistics import NormalDist

from hy10_mola import describe

ROOT = Path(__file__).resolve().parent
SECTIONS = "ABCDEFGHIJKL"
ORIGINALS = (6, 7, 4, 8, 12, 5, 5, 4, 2, 3, 6, 3)
SUPPLEMENTS = (3, 1, 0, 2, 4, 0, 3, 0, 0, 0, 0, 0)


def read_json(name: str) -> dict:
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def read_csv(name: str) -> list[dict[str, str]]:
    with (ROOT / name).open(encoding="utf-8", newline="") as file:
        return list(csv.DictReader(file))


def close(actual: float, expected: float, tolerance: float = 1e-8) -> None:
    assert math.isclose(actual, expected, rel_tol=0, abs_tol=tolerance), (actual, expected)


def check_documents() -> None:
    spec = (ROOT / "HY10-Spezifikation.md").read_text(encoding="utf-8")
    evidence = (ROOT / "HY10-Nachweise.md").read_text(encoding="utf-8")
    headings = list(re.finditer(r"^### ([A-L])(\d+) · (.+)$", spec, re.M))
    assert len(headings) == 78
    counts = Counter()
    approximations = 0
    expected_sections = [
        section
        for section, originals, additions in zip(SECTIONS, ORIGINALS, SUPPLEMENTS)
        for _ in range(originals + additions)
    ]
    for index, (heading, expected_section) in enumerate(zip(headings, expected_sections), 1):
        section, number, title = heading.groups()
        assert (section, int(number)) == (expected_section, index)
        counts[section, title.startswith("Ergänzung ")] += 1
        end = headings[index].start() if index < len(headings) else len(spec)
        answer = spec[heading.end():end]
        labels = re.findall(r"^- (Antwort|Spezifikation|Quelle/Evidenz|Restrisiko): (.+)$", answer, re.M)
        assert [label for label, _ in labels] == [
            "Antwort", "Spezifikation", "Quelle/Evidenz", "Restrisiko"
        ], heading.group()
        assert labels[0][1] in {"Bejaht.", "Bejaht · Näherung."}, labels[0]
        approximations += "Näherung" in labels[0][1]
    assert all(
        (counts[section, False], counts[section, True]) == (originals, additions)
        for section, originals, additions in zip(SECTIONS, ORIGINALS, SUPPLEMENTS)
    )
    declaration = (
        "> Alle 78 Fragen wurden positiv beantwortet. Offene Punkte: 0. "
        f"Dokumentierte Näherungslösungen: {approximations}."
    )
    assert approximations == 20 and declaration in spec
    assert re.findall(r"^\| (R\d{2}) \|", evidence, re.M) == [
        f"R{i:02}" for i in range(1, 21)
    ]
    print(f"Katalog 78 Antworten (65 Originale, 13 Ergänzungen), {approximations} Näherungen, 20 FMEA-Einträge")


def check_mola() -> None:
    sites = read_json("MOLA-Profile.json")["sites"]
    references = {
        "AP-1": (-3921, [-3937, -3913], 0.7879393, (-3925, -3915), (-3924, -3920)),
        "AP-8": (-3937, [-3945, -3915], 0.7817330, (-3944, -3918), (-3942, -3934)),
    }
    assert sites.keys() == references.keys()
    for name, site in sites.items():
        assert len(site["heights_m"]) == 21
        assert all(len(row) == 21 for row in site["heights_m"])
        assert re.fullmatch(r"[a-f0-9]{64}", site["range_sha256"])
        center, extrema, slope, north_south, west_east = references[name]
        result = describe(site)
        assert result["center_m"] == center and result["min_max_m"] == extrema
        close(result["max_coarse_slope_deg"], slope, 0.000001)
        ns, we = result["north_south_m"], result["west_east_m"]
        assert (ns[0], ns[-1]) == north_south and (we[0], we[-1]) == west_east
        print(f"MOLA {name} Höhe {center} m, max. Rastergefälle {slope:.6f} Grad")


def check_power() -> None:
    rows = read_csv("Lastkurve.csv")
    cursor, total, base = 0.0, 0.0, 0.0
    for row in rows:
        start, end = float(row["start_h"]), float(row["end_h"])
        p0, p1, p2 = (float(row[f"p{i}_kW"]) for i in range(3))
        close(start, cursor)
        assert end > start and (p0, p1) == (18, 3)
        assert p2 >= 0 and (p2 == 0) == (row["p2_task"] == "idle")
        close(float(row["total_kW"]), p0 + p1 + p2)
        energy = (end - start) * (p0 + p1 + p2)
        close(float(row["energy_kWh"]), energy)
        total += energy
        base += (end - start) * (p0 + p1)
        cursor = end
    close(cursor, 24.65979)
    close(base, 517.85559)
    close(total, 613.85559)
    n_minus_one = 3 * (10 - 1) * (0.96 - 0.01)
    close(n_minus_one - (18 + 1.8) - (3 + 0.3), 2.55)
    assert 2 * 9 * 0.95 > 12 + 1.2
    working_battery = 108 * 0.80 * 0.90
    close(working_battery, 77.76)
    close(working_battery / 19.8, 3.9272727, 0.000001)
    assert 1500 * 0.9 * 0.8 * 0.9 >= (12 + 1.2) * 72
    assert 18 > 5.742 * 72 / cursor and 22 > 6.798 * 72 / cursor and 110 > 36 * 72 / cursor
    print(f"Energie {total:.5f} kWh/Sol, N−1 {n_minus_one:.2f} kW netto, 2.55 kW Reserve nach Abwurf")


C, H, O = 12.0107, 1.00794, 15.9994


def isru(h2_loss, water_loss, ch4_loss, e_h2, e_water, e_co2, e_o2, e_ch4):
    # All molar amounts are in kmol per kg of converted external CO2.
    feed = 1 / (C + 2 * O)
    h2 = 4 * feed / (1 - h2_loss)
    h2_purge = h2 - 4 * feed
    water_reject = 2 * feed * water_loss
    water = h2 - (2 * feed - water_reject)
    oxygen = h2 / 2
    methane = feed * (1 - ch4_loss)
    methane_purge = feed - methane
    close(feed, methane + methane_purge)
    close(2 * water, 2 * h2_purge + 2 * water_reject + 4 * (methane + methane_purge))
    close(2 * feed + water, 2 * oxygen + water_reject)

    oxygen_kg = 2 * O * oxygen
    methane_kg = (C + 4 * H) * methane
    water_kg = (2 * H + O) * water
    h2_kg = 2 * H * h2
    mass_out = (
        oxygen_kg + (C + 4 * H) * (methane + methane_purge)
        + 2 * H * h2_purge + (2 * H + O) * water_reject
    )
    close(1 + water_kg, mass_out)
    energy = water_kg * e_water + h2_kg * e_h2 + e_co2 + oxygen_kg * e_o2 + methane_kg * e_ch4
    energy_oxygen_only = (2 * H + O) / O * e_water + 2 * H / O * e_h2 + e_o2
    return energy, energy / oxygen_kg, energy / methane_kg, energy_oxygen_only


def check_isru() -> None:
    nominal = (0.02, 0.05, 0.01, 52, 1.7, 1.2, 0.30, 1.50)
    intervals = (
        (0.005, 0.04), (0.02, 0.10), (0.005, 0.02), (45, 60),
        (1, 3), (0.8, 2), (0.15, 0.55), (1, 2.5),
    )
    results = [isru(*corner) for corner in product(*intervals)]
    assert len(results) == 256
    for value, reference in zip(isru(*nominal), (13.42666, 9.04850, 37.20560, 8.76605)):
        close(value, reference, 0.00002)
    expected = ((10.50619, 18.09765), (7.18017, 11.96423),
                (28.981684, 50.622472), (6.945872, 11.487825))
    for sample, (minimum, maximum) in zip(zip(*results), expected):
        close(min(sample), minimum, 0.00002)
        close(max(sample), maximum, 0.00002)
    # Crew consumable closure and symbolic independence of the pilot.
    close(30 * (1 - 0.95), 1.5)
    close(24 * (1 - 0.97), 0.72)
    close(36 * (1 - 0.93), 2.52)
    close(6.18 * C / (C + 2 * O), 1.68659, 0.00002)
    print("ISRU 256 Annahmenecken, H/O/C und Gesamtmasse geschlossen, vier Energiekennwerte reproduziert")


@dataclass(frozen=True)
class Ticket:
    action_id: str
    parameter_hash: str = "parameters-1"
    zone_id: str = "zone-1"
    map_revision: int = 1
    policy_version: int = 1
    state_revision: int = 1
    scope: str = "work-1"
    issued_at: int = 360
    deadline: int = 5760
    fence: int = 1
    nonce: str = "nonce-1"


class Controller:
    """Reference transition with a serialized, hypothetical commit fence."""

    def __init__(self, contract: dict):
        self.rules = {action["id"]: action for action in contract["actions"]}
        self.timing = contract["timing"]
        self.inhibited = contract["protection"]["denyMissionIn"]
        self.used_nonces: set[str] = set()

    def authorize(
        self, action: str, actor: str, proposal: Ticket, current: Ticket,
        approvals: dict[str, Ticket], active_guards: set[str],
        state: str, now: int, measurement_age: float, clock_error: float,
        peer_loss: float, veto: bool, reconciled: bool,
    ) -> bool:
        rule = self.rules[action]
        if actor != rule["requester"] or not set(rule["guards"]) <= active_guards:
            return False
        if rule["mode"] == "protect":
            return True

        duration = proposal.deadline - proposal.issued_at
        if state != "normal" or veto or not reconciled:
            return False
        if proposal.action_id != action or proposal != current or proposal.nonce in self.used_nonces:
            return False
        if not (0 < duration <= self.timing["ticketMaxS"]):
            return False
        if not (0 <= clock_error <= self.timing["clockUncertaintyMaxS"]):
            return False
        if now - clock_error < proposal.issued_at or now + clock_error > proposal.deadline:
            return False
        if not (0 <= measurement_age <= self.timing["safetyTelemetryMaxAgeS"]):
            return False
        if rule["mode"] in {"duo", "earth"} and not (0 <= peer_loss <= self.timing["maxPeerLossS"]):
            return False
        return all(approvals.get(signer) == proposal for signer in rule["approvals"])

    def commit(self, *, action: str, proposal: Ticket, **context) -> bool:
        if not self.authorize(action=action, proposal=proposal, **context):
            return False
        if self.rules[action]["mode"] != "protect":
            self.used_nonces.add(proposal.nonce)
        return True


def check_authority() -> None:
    contract = read_json("Rollenvertrag.json")
    model = Controller(contract)
    assert [field.name for field in fields(Ticket)] == contract["ticket"]["requiredBindings"]
    assert contract["timing"] == {
        "ticketMaxS": 5400, "clockUncertaintyMaxS": 1, "safetyTelemetryMaxAgeS": 2,
        "maxPeerLossS": 3, "hardAlarmReactionMaxS": 1,
        "earthOneWayMinS": 240, "earthOneWayMaxS": 1440,
    }
    modes = {
        "solo": ("survey", "create_task", "routine_freight", "diagnose"),
        "duo": ("routine_build", "resume_build", "restart_p2", "reopen_zone", "qualified_contact"),
        "earth": ("ivc_entry", "new_zone_geometry", "change_safety_limits", "activate_weights",
                  "expand_pv", "expand_fleet", "manifest_emergency", "manifest_research"),
        "protect": ("shed_load", "evacuate", "isolate_zone"),
    }
    required_signatures = {
        "solo": {"deimos"}, "duo": {"deimos", "phobos"},
        "earth": {"deimos", "phobos", "earth"}, "protect": set(),
    }
    phobos_requests = {"ivc_entry", "change_safety_limits", "activate_weights"}
    roles = tuple(contract["roles"])
    assert len(contract["actions"]) == len(model.rules) == 20
    assert contract["protection"]["priority"] == "local_first"
    assert contract["protection"]["requirePhysicalReconciliationAfterInterruptedCommit"]
    evidence = (ROOT / "HY10-Nachweise.md").read_text(encoding="utf-8")
    assert all(
        re.search(rf"^\| [^|\n]+ \| {re.escape(action)} \|", evidence, re.M)
        for action in model.rules
    )
    assert set(model.inhibited) == {"hold", "emergency", "recovery"}

    checks = 0
    for mode, actions in modes.items():
        needed = required_signatures[mode]
        for action in actions:
            rule = model.rules[action]
            assert rule["mode"] == mode and set(rule["approvals"]) == needed
            correct_actor = "controller" if mode == "protect" else (
                "phobos" if action in phobos_requests else "deimos"
            )
            assert rule["requester"] == correct_actor
            ticket = Ticket(action)
            guards = set(rule["guards"])
            matching = {signer: ticket for signer in needed}
            ordinary = dict(
                action=action, actor=correct_actor, proposal=ticket, current=ticket,
                approvals=matching, active_guards=guards, state="normal", now=3240,
                measurement_age=2, clock_error=1, peer_loss=3, veto=False, reconciled=True,
            )
            for actor, state, veto, reconciled, peer_recent, fresh, same, signed in product(
                roles, ("normal", "hold", "emergency", "recovery"),
                (False, True), (False, True), (False, True), (False, True), (False, True), (False, True),
            ):
                decision = model.authorize(**(ordinary | {
                    "actor": actor, "state": state, "veto": veto, "reconciled": reconciled,
                    "peer_loss": 3 if peer_recent else 4,
                    "measurement_age": 2 if fresh else 3,
                    "current": ticket if same else replace(ticket, state_revision=2),
                    "approvals": matching if signed else {},
                }))
                expected = actor == correct_actor and (
                    mode == "protect" or (
                        state == "normal" and not veto and reconciled and fresh and same and signed
                        and (peer_recent or mode == "solo")
                    )
                )
                assert decision == expected, (action, actor, state, decision, expected)
                checks += 1
            for guard in guards:
                assert not model.authorize(**(ordinary | {"active_guards": guards - {guard}}))
            if mode != "protect":
                updates = {
                    "action_id": "unrelated", "parameter_hash": "different", "zone_id": "zone-2",
                    "map_revision": 2, "policy_version": 2, "state_revision": 2, "scope": "work-2",
                    "issued_at": 361, "deadline": 5759, "fence": 2, "nonce": "nonce-2",
                }
                for name, value in updates.items():
                    changed = replace(ticket, **{name: value})
                    assert not model.authorize(**(ordinary | {"current": changed})), (action, name)
                    for signer in needed:
                        wrong = matching | {signer: changed}
                        assert not model.authorize(**(ordinary | {"approvals": wrong})), (action, signer, name)
                assert not model.authorize(**(ordinary | {"now": ticket.deadline}))
                assert not model.authorize(**(ordinary | {"now": ticket.issued_at}))
                assert not model.authorize(**(ordinary | {"clock_error": 1.01}))
                assert model.authorize(**(ordinary | {"now": ticket.deadline - 1}))
                assert model.commit(**ordinary)
                assert not model.commit(**ordinary)
                model.used_nonces.clear()

    assert {"structural_deficit_measured", "expansion_mandate"} <= set(model.rules["expand_pv"]["guards"])
    assert {"validated_need", "task_unique", "task_budget_available"} <= set(model.rules["create_task"]["guards"])
    assert {"reachable_arrival", "independent_shelter_plan"} <= set(model.rules["manifest_emergency"]["guards"])
    assert {"qualified_research", "accepted_module_interface"} <= set(model.rules["manifest_research"]["guards"])
    one_way = contract["timing"]["earthOneWayMaxS"]
    close(2 * one_way / 60, 48)
    close((360 + 2 * one_way) / 60, 54)
    print(f"Duo-Team {len(model.rules)} Aktionen, {checks} Zustandskombinationen plus Bindungs-, Replay- und Grenztests")


def check_pilot_and_feedback() -> None:
    for rate, expected in ((0, 1), (0.01, 0.95099005), (0.05, 0.77378094), (0.1, 0.59049)):
        close((1 - rate)**5, expected)
    limit = 0.90 - NormalDist().inv_cdf(0.95) * 0.02
    close(limit, 0.8671, 0.00001)
    close(math.log(limit) / math.log(0.95), 2.78, 0.001)
    assert math.log(limit) / math.log(0.99) > 5
    paths = {
        "power": (1, (0.45, 0.60), (-0.25, -0.10)),
        "pressure": (2, (0.50, 0.70), (-0.15, -0.05)),
        "depot": (2, (0.60, 0.75), (-0.20, -0.05)),
        "robot": (1, (0.40, 0.60), (-0.25, -0.10)),
        "pbr": (2, (0.45, 0.65), (-0.20, -0.05)),
        "task": (4, (0.40, 0.65), (-0.20, -0.05)),
        "resource": (2, (0.60, 0.75), (-0.15, -0.05)),
    }
    worst = max(abs(a) + abs(b) for _, alphas, betas in paths.values() for a, b in product(alphas, betas))
    assert worst < 1
    for maximum_delay, alphas, betas in paths.values():
        for delay, a, b in product(range(maximum_delay + 1), alphas, betas):
            history = [(-1)**i for i in range(delay + 1)]
            for _ in range(120):
                history.append(a * history[-1] + b * history[-delay - 1])
            assert max(map(abs, history[-delay - 1:])) < 0.01
    print(f"Pilotdrift mit 5-Jahres-Szenarien, 7 lokale Rückkopplungspfade mit max. Kontraktionsschranke {worst:.2f}")



def check_dialog_metrics() -> None:
    def kl(observed: tuple[float, ...], reference: tuple[float, ...]) -> float:
        return sum(x * math.log(x / y) for x, y in zip(observed, reference) if x)

    p, q = (0.50, 0.50), (0.75, 0.25)
    close(-sum(x * math.log2(x) for x in p), 1.0)
    close(kl(p, p), 0.0)
    disjoint_js_bits = (kl((1.0, 0.0), p) + kl((0.0, 1.0), p)) / (2 * math.log(2))
    close(disjoint_js_bits, 1.0)
    close(kl(q, p), 0.13081203594)
    close(kl(q, p) + kl(p, q), 0.27465307217)

    positive, negative = 0.0, 0.0
    for sol in range(1, 6):
        positive = max(0.0, positive + 1.5 - 0.5)
        negative = max(0.0, negative - 1.5 - 0.5)
        assert (positive >= 5.0) == (sol == 5)
    close(negative, 0.0)

    # Reference trace for a two-state cycle; production detection uses the full graph.
    staged, pending = "staged", "pending"
    trace = [staged, pending] * 3 + [staged]
    for end in (3, 5, 7):
        transitions = Counter(zip(trace[:end - 1], trace[1:end]))
        closed_cycle = min(transitions[staged, pending], transitions[pending, staged])
        assert (closed_cycle >= 3) == (end == 7)
    assert (staged, "accepted") not in transitions
    print("Dialogmetriken JS/KL/PSI, CUSUM-Grenzwert und Wiederholungstrace reproduziert")


def check_radiation(archive_path: Path) -> None:
    benchmark_path = ROOT.parent / "HY9" / "hy9_radiation_benchmark.py"
    spec = importlib.util.spec_from_file_location("hy9_transport_data", benchmark_path)
    assert spec and spec.loader
    benchmark = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(benchmark)
    sources = {row["case"]: row for row in benchmark.benchmarks(archive_path)}
    cases = {
        "offen": ("open_surface", 0, 0, 0),
        "regolith_3m": ("regolith_mass_analog", 480, 378, 594),
        "lavarohr_massenanalog_5m": ("basalt_tube_mass_analog", 1425, 1215, 1650),
    }
    columns = {
        "gcr_400mv_mSv_sol": "GCR_minimum_400MV_mSv_per_sol",
        "gcr_580mv_mSv_sol": "GCR_medium_580MV_mSv_per_sol",
        "gcr_1000mv_mSv_sol": "GCR_maximum_1000MV_mSv_per_sol",
        "neutron_580mv_mSv_sol": "secondary_neutrons_medium_580MV_mSv_per_sol",
    }
    rows = read_csv("Strahlungsanalog.csv")
    assert [row["habitat"] for row in rows] == list(cases)
    for row in rows:
        case, nominal, minimum, maximum = cases[row["habitat"]]
        source = sources[case]
        assert source["pressure_Pa"] == 753 and source["column_g_cm2"] == nominal
        assert tuple(float(row[key]) for key in ("nenn_g_cm2", "min_g_cm2", "max_g_cm2")) == (
            nominal, minimum, maximum
        )
        close(float(row["archiv_sol_h"]), 24.65)
        for key, source_key in columns.items():
            close(float(row[key]), float(source[source_key]), 0.000000001)
        share = float(row["neutron_580mv_mSv_sol"]) / float(row["gcr_580mv_mSv_sol"])
        close(share, float(row["neutron_anteil_580mv"]), 0.000000008)
        for spectrum in ("400mv", "1000mv"):
            total = float(row[f"gcr_{spectrum}_mSv_sol"])
            proxy = float(row[f"neutron_{spectrum}_proxy_mSv_sol"])
            close(proxy, share * total, 0.000000005)
            assert float(row[f"neutron_{spectrum}_untere_schranke"]) == 0
            close(float(row[f"neutron_{spectrum}_obere_schranke"]), total)
            assert 0 <= proxy <= total
    print("Geant4-Archiv 3 GCR-Referenzen mit 3 Modulationen und 580-MV-Neutronendosis reproduziert")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archive", type=Path, default=(
        ROOT.parent / "HY9" / "references"
        / "zhang-guo-zenodo-5953666.tar"
    ))
    args = parser.parse_args()
    check_documents()
    check_mola()
    check_radiation(args.archive)
    check_power()
    check_isru()
    check_authority()
    check_pilot_and_feedback()
    check_dialog_metrics()
    print("HY10-Entwurfsreferenz: PASS")


if __name__ == "__main__":
    main()


