"""Generate a static directory and machine-readable catalog from README.md."""
import csv
import json
from pathlib import Path
from catalog import parse

ROOT = Path(__file__).parent


def build():
    rows = parse((ROOT / "README.md").read_text(encoding="utf-8"))
    output = ROOT / "web"
    (output / "catalog.json").write_text(
        json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    with (output / "catalog.csv").open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=list(rows[0]))
        writer.writeheader()
        for row in rows:
            data = dict(row, tags="|".join(row["tags"]))
            writer.writerow({k: "'" + v if v.lstrip().startswith(("=", "+", "-", "@")) else v
                             for k, v in data.items()})


if __name__ == "__main__":
    build()
