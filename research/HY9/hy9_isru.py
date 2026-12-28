"""Closed elemental balance for the optional HY9 Sabatier sizing case."""

import json
from pathlib import Path
import sys


ATOMIC_MASS = (1.008, 12.011, 15.999)
ELEMENTS = ("H", "C", "O")
COMPOSITION = {
    "H2O": (2, 0, 1), "H2": (2, 0, 0), "O2": (0, 0, 2),
    "CO2": (0, 1, 2), "CH4": (4, 1, 0),
}


def molar_mass(species):
    return sum(a * n for a, n in zip(ATOMIC_MASS, COMPOSITION[species]))


def elemental_mass(streams):
    return {
        element: sum(
            kg / molar_mass(species) * COMPOSITION[species][index] * ATOMIC_MASS[index]
            for species, kg in streams
        )
        for index, element in enumerate(ELEMENTS)
    }


def size_batch(extraction_kwh_per_kg_water):
    co2_kmol = 1.0 / molar_mass("CO2")
    hydrogen_consumed = 4 * co2_kmol * molar_mass("H2")
    hydrogen_generated = hydrogen_consumed / 0.98
    water_electrolysis = hydrogen_generated / molar_mass("H2") * molar_mass("H2O")
    water_sabatier = 2 * co2_kmol * molar_mass("H2O")
    water_returned = 0.95 * water_sabatier
    water_fresh = water_electrolysis - water_returned
    methane_gross = co2_kmol * molar_mass("CH4")
    outputs = {
        "wastewater": ("H2O", water_sabatier - water_returned),
        "unrecovered_hydrogen": ("H2", hydrogen_generated - hydrogen_consumed),
        "oxygen_product": ("O2", hydrogen_generated / molar_mass("H2") / 2 * molar_mass("O2")),
        "methane_product": ("CH4", 0.99 * methane_gross),
        "methane_offgas": ("CH4", 0.01 * methane_gross),
    }
    inputs = elemental_mass([("CO2", 1.0), ("H2O", water_fresh)])
    exports = elemental_mass(outputs.values())
    residual = {element: inputs[element] - exports[element] for element in ELEMENTS}
    if max(map(abs, residual.values())) > 1e-12:
        raise ArithmeticError(residual)
    power = {
        "water_extraction_and_purification": extraction_kwh_per_kg_water * water_fresh,
        "electrolysis": 52.0 * hydrogen_generated,
        "co2_capture_compression_and_reactor_auxiliaries": 1.2,
    }
    energy = sum(power.values())
    return {
        "basis_kg_atmospheric_co2": 1.0,
        "input_fresh_water_kg": water_fresh,
        "internal_flows_kg": {
            "water_to_electrolysis": water_electrolysis,
            "sabatier_water": water_sabatier,
            "water_recaptured": water_returned,
            "hydrogen_generated": hydrogen_generated,
            "hydrogen_consumed_in_reactor": hydrogen_consumed,
        },
        "outputs_kg": {key: kg for key, (_, kg) in outputs.items()},
        "element_residual_kg": residual,
        "carbon_from_and_returned_to_habitat_kg": 0.0,
        "carbon_to_fuel_kg": elemental_mass([outputs["methane_product"]])["C"],
        "carbon_to_offgas_kg": elemental_mass([outputs["methane_offgas"]])["C"],
        "electricity_kwh": power,
        "direct_water_kwh_per_kg": extraction_kwh_per_kg_water,
        "total_kwh_per_batch": energy,
        "total_kwh_quotient_per_kg_o2": energy / outputs["oxygen_product"][1],
        "total_kwh_quotient_per_kg_ch4": energy / outputs["methane_product"][1],
    }


report = {
    "status": "sizing assumptions, not flight hardware or simulation telemetry",
    "loss_fractions": {"hydrogen": 0.02, "condensate": 0.05, "methane": 0.01},
    "electrolyzer_kwh_per_kg_h2": 52.0,
    "cases": {"prepared_ice": size_batch(1.7), "extraction_sensitivity": size_batch(4.0)},
}

if __name__ == "__main__":
    data = json.dumps(report, indent=2, allow_nan=False) + "\n"
    if len(sys.argv) > 1:
        Path(sys.argv[1]).write_text(data, encoding="utf-8")
    else:
        sys.stdout.write(data)
