"""Checks a built Lovable page before it replaces a page on the site.

check_page(html, path, exists) returns a list of problems; an empty list means the page passes.
`exists(url_path)` says whether a root-relative file (e.g. /assets/x.webp) will be on the site.
"""
import html as htmllib
import re

EM = "—"
FONT_PRELOADS = ("reenie-beanie-400-latin.woff2", "caveat-400-latin.woff2", "courier-prime-400-latin.woff2")

# CLAUDE.md section 4. Each: (pattern, message term, paths where it is allowed).
RETIRED = [
    (r"Nottingham", "Nottingham", ()),
    (r"\b9 years\b", "9 years", ()),
    (r"\bnine years\b", "nine years", ()),
    (r"\b11 years\b", "11 years", ()),
    (r"\b12\+", "12+", ()),
    (r"\b11\+", "11+", ()),
    (r"WCAG 2\.1", "WCAG 2.1", ()),
    (r"\bmillions\b", "millions", ()),
    (r"Full right to work", "Full right to work", ()),
    (r"more accurate assessments", "more accurate assessments", ()),  # rule 2: the 17% is campaign knowledge
    (r"Pandeya", "Pandeya", ()),
    (r"PCAF", "PCAF", ()),
    (r"accuracy (and|&) speed", "accuracy and speed", ()),
    (r"20% faster", "20% faster", ()),
    (r"\b400\+", "400+", ()),
    (r"80,000", "80,000", ()),
    (r"Team Leadership", "Team Leadership", ()),
    (r"Remote, UK", "Remote, UK", ()),
    (r"officially adopted", "officially adopted", ()),
    (r"\b[Nn]o brief\b", "no brief", ()),
    (r"\b40%", "40%", ("/case-pattern-desk",)),  # Pattern Desk alt text gives path odds of 40%
    (r"\bovernight\b", "overnight", ("/case-taskgpt-full",)),  # "Requirements could change overnight"
    (r"Artist Banda", "Artist Banda", ("/case-yourhour", "/case-jego", "/case-earlyfoods")),
]

SCRIPT = re.compile(r"<script\b[^>]*>.*?</script>", re.S | re.I)
STYLE = re.compile(r"<style\b[^>]*>.*?</style>", re.S | re.I)
PARKED_HREFS = {"/case-job-desk", "/case-pattern-desk", "/case-job-app-assistant"}
REF = re.compile(r'\s(?:src|href|poster)="(/[^"#?]*)')


def _visible(html: str) -> str:
    """Text plus attribute values, without scripts (JSON-LD and app data) or styles."""
    body = STYLE.sub(" ", SCRIPT.sub(" ", html))
    attrs = " ".join(re.findall(r'\s(?:alt|title|content|aria-label)="([^"]*)"', body))
    text = re.sub(r"<[^>]+>", " ", body)
    return htmllib.unescape(text + " " + attrs)


def check_page(html: str, path: str, exists) -> list[str]:
    problems = []
    if not re.search(r"<title>[^<]+</title>", html):
        problems.append("no <title>")
    if not re.search(r'<meta name="description" content="[^"]+"', html):
        problems.append("no meta description")
    if not re.search(r'<link rel="canonical" href="https://dipeshgurav\.com[^"]*"', html):
        problems.append("no canonical")
    if not re.search(r'<meta property="og:image" content="https://[^"]+"', html):
        problems.append("no og:image")
    visible = _visible(html)
    if EM in visible:
        i = visible.index(EM)
        problems.append("em dash: ..." + " ".join(visible[max(0, i - 40):i + 40].split()) + "...")
    for s in SCRIPT.findall(html):
        if "application/ld+json" in s and EM in s:
            problems.append("em dash in JSON-LD")
    if "fonts.googleapis.com" in html or "fonts.gstatic.com" in html:
        problems.append("Google Fonts link (fonts are self-hosted)")
    for name in FONT_PRELOADS:
        if not re.search(r'<link rel="preload" href="/assets/lovable/fonts/' + re.escape(name) + r'" as="font"', html):
            problems.append(f"font not preloaded: {name}")
    icons = re.findall(r'<link rel="icon"[^>]*>', html)
    if not icons or any('href="/assets/favicon.svg"' not in i for i in icons):
        problems.append("favicon is not the DG one (/assets/favicon.svg)")
    if not re.search(r'<script[^>]+src="/_lovable/[^"]+\.js"', html):
        problems.append("no app script in /_lovable/")
    for ref in sorted(set(REF.findall(html))):
        if ref.startswith("/__l5e/"):
            problems.append(f"Lovable server path: {ref}")
        elif ref in PARKED_HREFS:
            problems.append(f"link to parked page: {ref}")
        elif ref.startswith("/_vercel/"):
            pass  # served by Vercel at runtime (Web Analytics), never a file in the repo
        elif re.search(r"\.[a-z0-9]{2,5}$", ref) and not exists(ref):
            problems.append(f"missing file: {ref}")
    for pattern, term, allowed in RETIRED:
        if path not in allowed and re.search(pattern, visible):
            problems.append(f"retired claim: {term}")
    return problems


def main(out_dir, public_dir, repo) -> int:
    from pathlib import Path
    out_dir, public_dir, repo = Path(out_dir), Path(public_dir), Path(repo)
    sys_path = __import__("sys").path
    sys_path.insert(0, str(Path(__file__).resolve().parent))
    from prerender import ROUTES

    def exists(ref: str) -> bool:
        rel = ref.lstrip("/")
        return (repo / rel).is_file() or (public_dir / rel).is_file()

    failed = 0
    for path, name in ROUTES.items():
        problems = check_page((out_dir / name).read_text(), path, exists)
        for p in problems:
            print(f"{name}: {p}")
        failed += bool(problems)
    if failed:
        print(f"{failed} of {len(ROUTES)} pages failed the checks")
        return 1
    print(f"{len(ROUTES)} pages OK")
    return 0


if __name__ == "__main__":
    import sys
    if len(sys.argv) != 4:
        sys.exit("usage: check_output.py <out dir> <public dir> <repo>")
    sys.exit(main(*sys.argv[1:]))
