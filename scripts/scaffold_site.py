#!/usr/bin/env python3
"""Copy the bundled editorial map template into a new directory."""

from __future__ import annotations

import argparse
import shutil
from pathlib import Path

TEMPLATE_FILES = ("index.html", "styles.css", "app.js", "plans.js", "config.local.example.js")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument(
        "--force",
        action="store_true",
        help="Allow copying into an existing non-empty directory without deleting unrelated files.",
    )
    args = parser.parse_args()

    source = Path(__file__).resolve().parent.parent / "assets" / "editorial-map"
    output = args.output.expanduser().resolve()
    if not source.is_dir():
        raise SystemExit(f"Template not found: {source}")
    if output.exists() and any(output.iterdir()) and not args.force:
        raise SystemExit(
            f"Output is not empty: {output}\n"
            "Choose an empty directory or pass --force to overwrite matching template files."
        )

    output.mkdir(parents=True, exist_ok=True)
    # Do not copy private map settings or previous exports into a new trip.
    for name in TEMPLATE_FILES:
        shutil.copy2(source / name, output / name)
    if (source / ".gitignore").exists():
        shutil.copy2(source / ".gitignore", output / ".gitignore")

    print(f"Created trip site at {output}")
    print("Next: edit plans.js, run validate_trip_data.mjs, then inspect index.html.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
