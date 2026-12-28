"""Extract MOLA MEGDR raster patches with verified HTTP byte ranges."""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import struct
from pathlib import Path
from urllib.request import Request, urlopen

BASE = (
    "https://pds-geosciences.wustl.edu/mgs/mgs-m-mola-5-megdr-l3-v1/"
    "mgsl_300x/meg128/megt44n180hb"
)
SITES = {"AP-1": (39.80, 202.10), "AP-8": (40.75, 201.30)}
COLS, ROWS, PPD = 11520, 5632, 128
TILE_BYTES = ROWS * COLS * 2
RADIUS_M, PAD = 3_396_000, 10


def fetch_rows(url: str, first_row: int, last_row: int) -> tuple[bytes, int, int]:
    start = first_row * COLS * 2
    stop = (last_row + 1) * COLS * 2 - 1
    request = Request(url, headers={"Range": f"bytes={start}-{stop}"})
    with urlopen(request, timeout=25) as response:
        returned_range = response.headers.get("Content-Range")
        if response.status != 206 or returned_range != f"bytes {start}-{stop}/{TILE_BYTES}":
            raise ValueError(f"Unexpected MOLA response {response.status}, {returned_range}")
        data = response.read()
    if len(data) != stop - start + 1:
        raise ValueError("MOLA range length mismatch")
    return data, start, stop


def patch(latitude: float, longitude: float) -> dict:
    row, col = math.floor((44 - latitude) * PPD), math.floor((longitude - 180) * PPD)
    top, bottom = row - PAD, row + PAD
    left, right = col - PAD, col + PAD
    data, start, stop = fetch_rows(BASE + ".img", top, bottom)
    return {
        "requested_deg": [latitude, longitude],
        "first_row_col": [top, left],
        "center_row_col": [row, col],
        "byte_range": [start, stop],
        "range_sha256": hashlib.sha256(data).hexdigest(),
        "heights_m": [
            list(struct.unpack_from(f">{2 * PAD + 1}h", data, 2 * (r * COLS + left)))
            for r in range(bottom - top + 1)
        ],
    }


def describe(site: dict) -> dict:
    grid = site["heights_m"]
    lat, _ = site["requested_deg"]
    delta_y = math.radians(1 / PPD) * RADIUS_M
    delta_x = delta_y * math.cos(math.radians(lat))
    gradients = [
        math.degrees(math.atan(math.hypot(
            (row[c + 1] - row[c - 1]) / (2 * delta_x),
            (grid[r + 1][c] - grid[r - 1][c]) / (2 * delta_y),
        )))
        for r, row in enumerate(grid[1:-1], 1)
        for c in range(1, len(row) - 1)
    ]
    first = site["center_row_col"]
    return {
        "center_pixel_deg": [44 - (first[0] + 0.5) / PPD, 180 + (first[1] + 0.5) / PPD],
        "pixel_size_xy_m": [delta_x, delta_y],
        "north_south_m": [row[PAD] for row in grid],
        "west_east_m": grid[PAD],
        "center_m": grid[PAD][PAD],
        "min_max_m": [min(map(min, grid)), max(map(max, grid))],
        "max_coarse_slope_deg": max(gradients),
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--refresh", action="store_true", help="Download the source raster ranges")
    parser.add_argument("--file", type=Path, default=Path(__file__).with_name("MOLA-Profile.json"))
    args = parser.parse_args()
    if args.refresh:
        result = {
            "label": BASE + ".lbl",
            "image": BASE + ".img",
            "units": "m above MOLA areoid",
            "sites": {name: patch(*position) for name, position in SITES.items()},
        }
        args.file.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    result = json.loads(args.file.read_text(encoding="utf-8"))
    print(json.dumps({name: describe(site) for name, site in result["sites"].items()}, indent=2))


if __name__ == "__main__":
    main()

