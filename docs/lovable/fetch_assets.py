"""Painted images from the Lovable project.

Lovable keeps its images on its own server; each src/assets/*.asset.json names one.
We serve copies from /assets/lovable/. The preview host needs a Lovable sign-in, so the
files are fetched in the browser; this script lists them and checks the copies.

  python3 -I docs/lovable/fetch_assets.py          # print the URL paths to fetch
  python3 -I docs/lovable/fetch_assets.py --check  # exit 1 if any copy is missing or wrong size
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
APP = REPO / "docs/lovable/app"
OUT = REPO / "assets/lovable"


def local_asset_path(name: str) -> str:
    return "/assets/lovable/" + name


def asset_targets(app_dir: Path) -> list[tuple[str, str, int]]:
    out = []
    for f in sorted((app_dir / "src/assets").glob("*.asset.json")):
        d = json.loads(f.read_text())
        out.append((d["url"], d["original_filename"], int(d["size"])))
    return out


def missing(app_dir: Path, assets_dir: Path) -> list[str]:
    bad = []
    for _, name, size in asset_targets(app_dir):
        p = assets_dir / name
        if not p.is_file() or p.stat().st_size != size:
            bad.append(name)
    return bad


if __name__ == "__main__":
    if "--check" in sys.argv:
        bad = missing(APP, OUT)
        for name in bad:
            print("missing or wrong size:", name)
        print(f"{len(asset_targets(APP)) - len(bad)} of {len(asset_targets(APP))} painted images OK")
        sys.exit(1 if bad else 0)
    for url, name, size in asset_targets(APP):
        print(url, name, size)
