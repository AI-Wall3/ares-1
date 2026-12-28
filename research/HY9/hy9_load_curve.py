"""Export the measured six-person reference-sol trace as a CSV and optional PNG."""

import argparse
import csv
import json
from pathlib import Path


LOADS = ("habitat", "recovery", "ice", "oxygen", "farm", "civic", "excavation", "printing")
FIELDS = (
    "sol_minute", "interval_min", "reactor_available_kW", "pv_available_kW",
    *(f"{load}_kW" for load in LOADS), "total_load_kW"
)


def trace_rows(trace):
    for sample in trace:
        loads = [sample[load] for load in LOADS]
        yield dict(zip(FIELDS, [
            sample["minute"], sample["hours"] * 60, sample["reactorKW"],
            sample["solarKW"], *loads, sum(loads),
        ], strict=True))


def plot(rows, output):
    from PIL import Image, ImageDraw, ImageFont

    ink, muted, grid = "#172a35", "#4e646d", "#dae4e6"
    colors = {"core": "#a7bdc8", "dig": "#b95d41", "print": "#d69d4b", "pv": "#176a75"}
    image = Image.new("RGB", (1320, 770), "#f6f7f5")
    draw = ImageDraw.Draw(image)
    regular = Path("C:/Windows/Fonts/segoeui.ttf")
    bold = Path("C:/Windows/Fonts/segoeuib.ttf")

    def font(size, strong=False):
        face = bold if strong else regular
        return ImageFont.truetype(str(face), size) if face.is_file() else ImageFont.load_default(size=size)

    draw.text((70, 39), "ARES-1 HY9  /  POWER SYSTEM", fill=colors["pv"], font=font(19, True))
    draw.text((70, 68), "One sol at the six-person outpost", fill=ink, font=font(43, True))
    draw.text((70, 128), "Nominal dispatch trace  ·  296 intervals  ·  clear-sky PV", fill=muted, font=font(22))

    left, top, right, bottom = 105, 212, 1255, 561
    sol = sum(row["interval_min"] for row in rows)

    def xy(minute, watts):
        return left + (right-left)*minute/sol, bottom - (bottom-top)*watts/45

    draw.text((left, top-37), "Power (kW)", fill=muted, font=font(19, True))
    for value in (0, 10, 20, 30, 40):
        _, y = xy(0, value)
        draw.line((left, y, right, y), fill=grid, width=1)
        draw.text((left-13, y), str(value), fill=muted, font=font(18), anchor="rm")

    def step(column):
        points = []
        for row in rows:
            start = row["sol_minute"]
            end = start + row["interval_min"]
            power = column(row)
            points += [xy(start, power), xy(end, power)]
        return points

    core = lambda row: sum(row[f"{load}_kW"] for load in LOADS[:-2])
    draw.polygon([xy(0, 0), *step(core), xy(sol, 0)], fill=colors["core"])
    for series, color in (("excavation_kW", "dig"), ("printing_kW", "print")):
        edge = step(lambda row: core(row) + row[series])
        draw.polygon([*edge, *reversed(step(core))], fill=colors[color])
    draw.line(step(lambda row: row["total_load_kW"]), fill=ink, width=3)
    draw.line(step(lambda row: row["pv_available_kW"]), fill=colors["pv"], width=3)
    for capacity, color, label in ((40, ink, "4 units · 40 kW"), (30, "#8b4137", "N−1 · 30 kW")):
        _, y = xy(0, capacity)
        for x in range(left, right, 16):
            draw.line((x, y, min(right, x+9), y), fill=color, width=2)
        draw.rounded_rectangle((right-174, y-32, right, y-4), radius=5, fill="#f6f7f5")
        draw.text((right-10, y-19), label, fill=color, font=font(17, True), anchor="rm")

    for minute, label in ((0, "00:00"), (360, "06:00"), (720, "12:00"), (1080, "18:00"), (1479, "24:39")):
        x, _ = xy(minute, 0)
        draw.line((x, bottom, x, bottom+6), fill=muted)
        draw.text((x, bottom+11), label, fill=muted, font=font(18), anchor="mt")
    draw.text((right, bottom+45), "Time within the simulated sol", fill=muted, font=font(17), anchor="ra")
    legend = ((105, "Core demand and maintenance", "core"), (465, "Excavation", "dig"),
              (665, "Additive construction", "print"), (965, "Available PV", "pv"))
    for x, name, shade in legend:
        draw.rounded_rectangle((x, 640, x+23, 654), radius=3, fill=colors[shade])
        draw.text((x+33, 632), name, fill=ink, font=font(19, True))
    draw.text((105, 701), "Source: HY9 audit.json. The 30 kW line shows the reactor-only limit after one unit trips.",
              fill=muted, font=font(18))
    image.save(output, optimize=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("audit", type=Path)
    parser.add_argument("csv", type=Path)
    parser.add_argument("--png", type=Path)
    args = parser.parse_args()
    evidence = json.loads(args.audit.read_text(encoding="utf-8"))
    rows = list(trace_rows(evidence["power"]["curve"]))
    if not rows or abs(sum(row["interval_min"] for row in rows) - 1479) > 1e-8:
        parser.error("The trace must cover one complete 1,479-minute sol.")
    with args.csv.open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, FIELDS)
        writer.writeheader()
        writer.writerows(rows)
    if args.png:
        plot(rows, args.png)
    print(f"{len(rows)} intervals exported")


if __name__ == "__main__":
    main()
