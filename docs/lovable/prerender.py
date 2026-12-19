"""Save each Lovable route as a finished HTML page, with our SEO tags.

  python3 -I docs/lovable/prerender.py <work dir>

Starts the built server (<work>/.output/server/index.mjs, Node preset) on a free port,
fetches every route in ROUTES, adds the tags from seo.json, writes <work>/out/<file>.
"""
import html
import json
import os
import re
import socket
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent

# Parked (Dipesh, 19 Dec 2026): not built, not linked; vercel.json sends their addresses home.
PARKED = ("job-desk", "pattern-desk", "job-app-assistant")
CASES = ("maestro evaluateus levelup taskgpt-full yourhour jego earlyfoods "
         "repos-pay aatmnirbhar").split()
ROUTES = {"/": "index.html", "/about": "about.html", **{f"/case-{s}": f"case-{s}.html" for s in CASES}}


def _attr(s: str) -> str:
    return html.escape(s, quote=True)


ANALYTICS = '<script defer src="/_vercel/insights/script.js"></script>'


def inject_seo(page: str, entry: dict) -> str:
    page = page.replace(ANALYTICS, "")
    page = re.sub(r'<meta (?:property="og:(?:image|url)"|name="twitter:image") content="[^"]*"/?>', "", page)
    page = re.sub(r'<link rel="canonical" href="[^"]*"/?>', "", page)
    page = re.sub(r'<meta (?:property="og:description"|name="twitter:description") content="[^"]*"/?>', "", page)
    page = re.sub(r'<script type="application/ld\+json">.*?</script>', "", page, flags=re.S)
    desc = f'<meta name="description" content="{_attr(entry["description"])}"/>'
    if re.search(r'<meta name="description" content="[^"]*"/?>', page):
        page = re.sub(r'<meta name="description" content="[^"]*"/?>', lambda m: desc, page, count=1)
    else:
        page = page.replace("</head>", desc + "</head>", 1)
    url = _attr(entry["canonical"])
    img = _attr(entry["og_image"])
    tags = (f'<link rel="canonical" href="{url}"/>'
            f'<meta property="og:url" content="{url}"/>'
            f'<meta property="og:image" content="{img}"/>'
            f'<meta name="twitter:image" content="{img}"/>'
            f'<meta property="og:description" content="{_attr(entry["description"])}"/>'
            f'<meta name="twitter:description" content="{_attr(entry["description"])}"/>'
            + "".join(f'<script type="application/ld+json">{block}</script>' for block in entry["jsonld"])
            + ANALYTICS)
    return page.replace("</head>", tags + "</head>", 1)


def _free_port() -> int:
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def _get(url: str) -> tuple[int, str]:
    try:
        with urllib.request.urlopen(url, timeout=20) as r:
            return r.status, r.read().decode("utf-8")
    except urllib.error.HTTPError as e:
        return e.code, ""


def main(work: Path) -> None:
    seo = json.loads((HERE / "seo.json").read_text())
    port = _free_port()
    server = subprocess.Popen(["node", ".output/server/index.mjs"], cwd=work,
                              env={**os.environ, "PORT": str(port), "HOST": "127.0.0.1"},
                              stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
    try:
        base = f"http://127.0.0.1:{port}"
        for _ in range(100):
            try:
                _get(base + "/")
                break
            except OSError:
                time.sleep(0.2)
        out = work / "out"
        out.mkdir(exist_ok=True)
        for path, name in ROUTES.items():
            status, page = _get(base + path)
            if status != 200 or "<html" not in page:
                sys.exit(f"prerender: {path} returned {status}")
            (out / name).write_text(inject_seo(page, seo[path]))
            print(f"saved {path} -> {name}")
    finally:
        server.terminate()
        server.wait(timeout=10)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(Path(sys.argv[1]).resolve())
