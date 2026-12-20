"""Build assets/favicon.svg from Dipesh's portrait (docs/favicon/portrait-source.png, 20 Dec 2026).

The portrait is flat two-colour art; no vector tracer is installed, so the SVG wraps a small PNG of it.
Every page already links /assets/favicon.svg, so nothing else changes. Run from the repo root:
    python3 -I docs/favicon/make_portrait_favicon.py
"""
import base64, io
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SIZE = 192  # sharp at 16 to 96px, small enough to load on every page

img = Image.open(ROOT / "docs/favicon/portrait-source.png").convert("RGB")
img = img.resize((SIZE, SIZE), Image.LANCZOS).quantize(colors=32, method=Image.Quantize.MEDIANCUT)
buf = io.BytesIO()
img.save(buf, format="PNG", optimize=True)
data = base64.b64encode(buf.getvalue()).decode()
svg = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">\n'
    "  <!-- Dipesh's portrait, dark green on mint (Dipesh, 20 Dec 2026); made by docs/favicon/make_portrait_favicon.py. -->\n"
    f'  <image width="32" height="32" href="data:image/png;base64,{data}"/>\n'
    "</svg>\n"
)
(ROOT / "assets/favicon.svg").write_text(svg)
print(f"assets/favicon.svg: {len(svg.encode()) / 1024:.1f} KB ({len(buf.getvalue()) / 1024:.1f} KB PNG)")
