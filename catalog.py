"""Validate the desktop catalog and search it offline with Python 3.10+."""
import argparse
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

BADGES = dict(zip("🍎 🪟 🐧 🌐 📱 🔓 🇪🇺".split(),
                  "macos windows linux web mobile open-source eu-hosted".split()))
ENTRY = re.compile(r"- \*\*\[([^\]]+)\]\((https://[^\s)]+)\)\*\* (.+?) — (.+)")


def parse(text):
    rows, errors, seen = [], [], set()
    category = None
    for number, line in enumerate(text.splitlines(), 1):
        if line == "## Tools by use case":
            break
        if line.startswith("## ") and (category or line == "## Floating bar / hotkey assistants"):
            category = line[3:]
            continue
        if not category or not line.strip().startswith(("-", "* ", "+ ")):
            continue
        match = ENTRY.fullmatch(line)
        if not match or line.count("](https://") != 1:
            errors.append(f"{number}: expected - **[Name](https://example.org)** 🍎 — Description.")
            continue
        name, url, badges, description = match.groups()
        try:
            link = urlsplit(url)
            if not link.hostname or link.username is not None or link.port == 0:
                raise ValueError
        except ValueError:
            errors.append(f"{number}: invalid homepage for {name}")
        tags = badges.split()
        if set(tags) - BADGES.keys() or not set(tags).intersection("🍎 🪟 🐧 🌐 📱".split()):
            errors.append(f"{number}: unknown badge or missing platform for {name}")
            continue
        key = (category, name.strip().casefold())
        if key in seen:
            errors.append(f"{number}: duplicate {name} in {category}")
        seen.add(key)
        rows.append(dict(name=name, category=category, url=url, description=description,
                         tags=[BADGES[t] for t in tags]))
    else:
        errors.append("Missing end heading 'Tools by use case'")
    if not rows:
        errors.append("No entries found. Check the first category heading and entry format.")
    if errors:
        raise ValueError("\n".join(errors))
    return rows


def search(rows, query, tags):
    return [row for row in rows if set(tags).issubset(row["tags"]) and
            query.casefold() in " ".join(row[k] for k in ("name", "category", "description")).casefold()]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("query", nargs="?", default="")
    parser.add_argument("--tag", action="append", choices=list(BADGES.values()), default=[])
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--file", type=Path, default=Path(__file__).with_name("README.md"))
    args = parser.parse_args()
    try:
        rows = parse(args.file.read_text(encoding="utf-8"))
    except (OSError, ValueError) as error:
        print(error, file=sys.stderr)
        return 1
    if args.check:
        print(f"{len(rows)} entries across {len(set(r['category'] for r in rows))} categories")
        return 0
    matches = search(rows, args.query, args.tag)
    if args.json:
        print(json.dumps(matches, ensure_ascii=False, indent=2))
    else:
        for row in matches:
            print("{name} · {category}\n  {description}\n  {url}".format(**row))
        print(f"{len(matches)} matching entries")
    return 0


if __name__ == "__main__":
    sys.exit(main())
