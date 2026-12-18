"""Build the public WorkBuddy ZIP from the shared Codex skill. Run before publishing changes."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from scaffold_site import TEMPLATE_FILES


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "downloads" / "trip-guide-studio.zip"
WORKBUDDY = """display_name: 旅行攻略工作台
display_name_en: Trip Guide Studio
description_zh: 按日期、预算和偏好生成带地图、餐饮、预约与行前清单的交互式旅行攻略。
description_en: Build interactive travel guides with maps, meals, reservations and packing lists.
version: "0.1.0"
author: xierunzhi
"""

# Include only skill resources. Never package local settings or a traveler's working directory.
FILES = [
    "SKILL.md",
    "README.md",
    ".gitignore",
    "scripts/scaffold_site.py",
    "scripts/validate_trip_data.mjs",
    "scripts/export_html.mjs",
    "references/planning-framework.md",
    "references/weather-packing.md",
    "references/checklist-reservations.md",
    "references/dining-research.md",
    "references/xhs-scenic-research.md",
    "references/data-model.md",
    "references/publication-safety.md",
    "references/example-qinggan.md",
    "assets/editorial-map/.gitignore",
    *(f"assets/editorial-map/{name}" for name in TEMPLATE_FILES),
]


if __name__ == "__main__":
    OUTPUT.parent.mkdir(exist_ok=True)
    with ZipFile(OUTPUT, "w") as package:
        for name in FILES:
            text = (ROOT / name).read_text(encoding="utf-8")
            if name == "SKILL.md":
                header, body = text.split("\n---\n", 1)
                text = header + "\n" + WORKBUDDY + "---\n" + body
            # Fix timestamps and platform attributes so unchanged inputs produce the same archive.
            entry = ZipInfo(name)
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            package.writestr(entry, text, compress_type=ZIP_DEFLATED)
    print(OUTPUT)
