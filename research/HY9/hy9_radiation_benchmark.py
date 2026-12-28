"""Interpolate the published, CC BY 4.0 AtRIS reference chapters for HY9 cover masses."""

import argparse
from bisect import bisect_left
import csv
import hashlib
from pathlib import Path
import tarfile


ARCHIVE_MD5 = "f65945053d690414dbbbb9481073333d"
DATA_DOI = "https://doi.org/10.5281/zenodo.5953666"
FIGURE_FILES = ("figure10.txt", "figure11_eff_depth.txt")
ANALOG_DENSITY_GCM3 = 1.79
SOL_PER_EARTH_YEAR = 365.25 * 24 / 24.65
REFERENCE_CASES = {"open_surface": 0.0, "regolith_mass_analog": 480.0, "basalt_tube_mass_analog": 1425.0}


def read_figure(archive, file_name):
    with archive.extractfile(f"PAPER1/{file_name}") as member:
        content = member.read().decode("ascii")
    return sorted(
        [tuple(map(float, line.split())) for line in content.splitlines()
         if line.strip() and not line.lstrip().startswith("#")]
    )


def interpolate(table, height_km, column):
    heights = [row[0] for row in table]
    index = bisect_left(heights, height_km)
    if index < len(table) and abs(heights[index] - height_km) < 1e-12:
        return table[index][column]
    if not 0 < index < len(table):
        raise ValueError(f"Outside the published profile: {height_km} km")
    lower, upper = table[index - 1], table[index]
    share = (height_km - lower[0]) / (upper[0] - lower[0])
    return lower[column] + share * (upper[column] - lower[column])


def benchmarks(path):
    if hashlib.md5(path.read_bytes(), usedforsecurity=False).hexdigest() != ARCHIVE_MD5:
        raise ValueError("File differs from the published Zenodo archive")
    with tarfile.open(path) as archive:
        neutron, total = [read_figure(archive, name) for name in FIGURE_FILES]
    rows = []
    for case, column_mass in REFERENCE_CASES.items():
        equivalent_depth_m = column_mass / ANALOG_DENSITY_GCM3 / 100
        height_km = -equivalent_depth_m / 1000
        # Fig. 10 columns 3 and 6; Fig. 11 columns 5 and 17. All refer to 753 Pa.
        values = (
            interpolate(total, height_km, 4), interpolate(total, height_km, 16),
            interpolate(neutron, height_km, 5), interpolate(neutron, height_km, 2),
        )
        minimum, maximum, medium, secondary = (value / SOL_PER_EARTH_YEAR for value in values)
        if not minimum >= medium >= maximum >= 0 or not 0 <= secondary <= medium:
            raise ValueError("Inconsistent neutron/total evidence")
        rows.append({
            "case": case, "pressure_Pa": 753, "column_g_cm2": column_mass,
            "dry_analog_depth_m": f"{equivalent_depth_m:.5f}",
            "GCR_minimum_400MV_mSv_per_sol": f"{minimum:.9f}",
            "GCR_maximum_1000MV_mSv_per_sol": f"{maximum:.9f}",
            "GCR_medium_580MV_mSv_per_sol": f"{medium:.9f}",
            "secondary_neutrons_medium_580MV_mSv_per_sol": f"{secondary:.9f}",
            "neutron_fraction_medium": f"{secondary / medium:.5f}",
            "site_specific": "false", "source": DATA_DOI,
        })
    return rows


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("published_figure_tar", type=Path)
    parser.add_argument("output_csv", type=Path)
    args = parser.parse_args()
    rows = benchmarks(args.published_figure_tar)
    with args.output_csv.open("w", newline="", encoding="utf-8") as output:
        writer = csv.DictWriter(output, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
