"""Apply our changes to a fresh copy of the Lovable app.

  python3 -I docs/lovable/patch.py <work dir>

Never run it on docs/lovable/app itself: that folder stays exactly as Lovable gave it.
Every patch is idempotent, and a patch whose anchor is gone raises PatchError, so a
fresh Lovable download that moved something stops the build instead of skipping it.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from fetch_assets import local_asset_path  # noqa: E402

EM = "—"
EN = "–"
# Content modules (words on the pages), as opposed to code helpers in src/lib.
CONTENT = ("case-*.ts", "maestro.ts", "about.ts", "portfolio.ts")


class PatchError(Exception):
    pass


def replace_once(text: str, old: str, new: str, where: str) -> str:
    if new in text:  # already applied (new often contains old, so check it first)
        return text
    if old in text:
        return text.replace(old, new, 1)
    raise PatchError(f"{where}: anchor not found: {old[:60]}")


def _edit(path: Path, fn) -> None:
    before = path.read_text()
    after = fn(before)
    if after != before:
        path.write_text(after)


def _content_files(work: Path):
    lib = work / "src/lib"
    for pattern in CONTENT:
        yield from sorted(lib.glob(pattern))


def _source_files(work: Path):
    for d in ("src/routes", "src/lib", "src/components"):
        for p in sorted((work / d).rglob("*")):
            if p.suffix in (".ts", ".tsx") and "components/ui" not in p.as_posix():
                yield p


# Paths ----------------------------------------------------------------------

L5E = re.compile(r"/__l5e/assets-v1/[0-9a-f-]+/([A-Za-z0-9._-]+)")


def rewrite_asset_urls(work: Path) -> None:
    for f in sorted((work / "src/assets").glob("*.asset.json")):
        d = json.loads(f.read_text())
        want = local_asset_path(d["original_filename"])
        if d["url"] != want:
            d["url"] = want
            f.write_text(json.dumps(d, indent=2) + "\n")
    for f in _source_files(work):
        _edit(f, lambda t: L5E.sub(lambda m: local_asset_path(m.group(1)), t))


def relative_site_links(work: Path) -> None:
    def fix(text: str) -> str:
        out = []
        for line in text.splitlines(keepends=True):
            if "og:image" not in line and "twitter:image" not in line:
                line = (line.replace("https://dipeshgurav.com/assets/", "/assets/")
                            .replace("https://dipeshgurav.com/case-", "/case-")
                            .replace("https://dipeshgurav.com/dipesh-gurav-cv.pdf", "/dipesh-gurav-cv.pdf"))
            out.append(line)
        return "".join(out)
    for f in _source_files(work):
        _edit(f, fix)


# Text -----------------------------------------------------------------------

# A stray space before . , ; : left where Lovable dropped inline markup, e.g. "a timed challenge ."
# Not before " →" ("git add . → git commit" is a command).
GAP = re.compile(r"(?<=[A-Za-z0-9)\]]) ([.,;:])(?=[ \"'\\]|$)(?! →)")


def fix_spacing(work: Path) -> None:
    def fix(text: str) -> str:
        text = GAP.sub(r"\1", text)
        return text.replace("( ", "(").replace(" )", ")")
    for f in _content_files(work):
        _edit(f, fix)


YEARS = re.compile(r"(\d{4}) " + EM + r" (\d{4})")


def fix_year_ranges(work: Path) -> None:
    for f in _source_files(work):
        _edit(f, lambda t: YEARS.sub(r"\1" + EN + r"\2", t))


def table_rows_dots(work: Path) -> None:
    """Lovable flattened the case-study tables into list items with " — " between cells.
    Keep the look, without em dashes: cells are split by a middle dot."""
    for f in _content_files(work):
        _edit(f, lambda t: t.replace(" " + EM + " ", " · "))


def apply_emdash_table(work: Path, table: list[dict]) -> None:
    for e in table:
        p = work / e["file"]
        if not p.exists() and any(f"/case-{s}." in e["file"] for s in PARKED_SLUGS):
            continue  # removed by patch_parked on an earlier run
        if e["old"].startswith("study.") and p.exists() and _head_is_literal(p.read_text()):
            continue  # this title became plain text in patch_route_heads on an earlier run
        _edit(p, lambda t, e=e: t.replace(e["old"], e["new"]) if e["old"] in t else replace_once(t, e["old"], e["new"], e["file"]))


def _is_comment(line: str) -> bool:
    s = line.strip()
    return s.startswith(("//", "*", "/*", "{/*"))


def assert_no_emdash(work: Path) -> None:
    left = []
    for f in _source_files(work):
        for n, line in enumerate(f.read_text().splitlines(), 1):
            if EM in line and not _is_comment(line):
                left.append(f"{f.relative_to(work).as_posix()}:{n}")
    if left:
        raise PatchError("em dashes left: " + ", ".join(left))


# Everything -----------------------------------------------------------------

def apply_all(work: Path) -> list[str]:
    log = []
    steps = [
        ("asset urls", rewrite_asset_urls),
        ("relative site links", relative_site_links),
        ("spacing", fix_spacing),
        ("year ranges", fix_year_ranges),
        ("table rows", table_rows_dots),
        ("em dash table", lambda w: apply_emdash_table(w, json.loads((HERE / "emdash.json").read_text()))),
    ]
    for name, fn in steps:
        fn(work)
        log.append(name)
    for name, fn in EXTRA_STEPS:
        fn(work)
        log.append(name)
    assert_no_emdash(work)
    log.append("no em dashes")
    return log


# TaskGPT product pages ------------------------------------------------------

OWN_PAGE = "Read this as its own case study"
# Product sections of the full TaskGPT case study, and headings inside "12 Chrome extensions",
# mapped to the standalone pages (same links as today's case-taskgpt-full.html).
TASKGPT_SECTIONS = {
    "document-search": "document-search", "home-page": "home", "reports": "reports",
    "authorai": "authorai", "observability": "observability", "assistai": "assistai",
    "agentic-ai": "agentic-ai", "chatbotify": "chatbotify", "bcp": "bcp",
    "knowledgebase-utility": "knowledgebase", "taskgpt-dashboard": "dashboard",
}
TASKGPT_HEADINGS = {
    "translatebuddy": "translatebuddy", "taskscribe-and-authorai": "authorai", "shield": "shield",
    "shield-co-pilot": "shield-copilot", "deepfake-detection": "deepfake-detection",
    "productivity-tracker": "productivity-tracker",
}


def _link_block(slug: str) -> str:
    return f'{{ "kind": "link", "text": "{OWN_PAGE}", "href": "/case-taskgpt-{slug}" }}'


def patch_taskgpt_links(work: Path) -> None:
    types = work / "src/lib/maestro.ts"
    _edit(types, lambda t: replace_once(
        t, '| { kind: "figure"; src: string; alt: string; width: number; height: number; caption: string };',
        '| { kind: "figure"; src: string; alt: string; width: number; height: number; caption: string }\n  | { kind: "link"; text: string; href: string };',
        "src/lib/maestro.ts"))
    cs = work / "src/components/CaseStudy.tsx"
    _edit(cs, lambda t: replace_once(
        t, '      case "figure": return (',
        '      case "link": return <p className="case-own-page" key={index}><a href={item.href}>{item.text} <ArrowUpRight size={14} aria-hidden="true" /></a></p>;\n      case "figure": return (',
        "src/components/CaseStudy.tsx"))

    f = work / "src/lib/case-taskgpt-full.ts"
    text = f.read_text()
    for sid, slug in TASKGPT_SECTIONS.items():
        pat = re.compile(r'("id": "' + re.escape(sid) + r'",\s*"title": "[^"]*",\s*"blocks": \[)(?!\s*\{ "kind": "link")')
        if not re.search(r'"id": "' + re.escape(sid) + r'",', text):
            raise PatchError(f"src/lib/case-taskgpt-full.ts: section not found: {sid}")
        text = pat.sub(lambda m: m.group(1) + "\n        " + _link_block(slug) + ",", text, count=1)
    for hid, slug in TASKGPT_HEADINGS.items():
        pat = re.compile(r'("kind": "heading",\s*"text": "[^"]*",\s*"id": "' + re.escape(hid) + r'"\s*\},)(?!\s*\{ "kind": "link")')
        if not re.search(r'"id": "' + re.escape(hid) + r'"\s*\}', text):
            raise PatchError(f"src/lib/case-taskgpt-full.ts: heading not found: {hid}")
        text = pat.sub(lambda m: m.group(1) + "\n        " + _link_block(slug) + ",", text, count=1)
    f.write_text(text)


# Motion pause ---------------------------------------------------------------

def patch_motion_toggle(work: Path) -> None:
    (work / "src/components/MotionToggle.tsx").write_text((HERE / "patches/MotionToggle.tsx").read_text())
    ws = work / "src/components/WaterSound.tsx"

    def fix(t: str) -> str:
        t = replace_once(t, 'import { waterBrightness, waterVolume } from "./water-volume";',
                         'import { waterBrightness, waterVolume } from "./water-volume";\nimport { MotionToggle } from "./MotionToggle";',
                         "src/components/WaterSound.tsx")
        t = replace_once(t, '    <button type="button" className="water-toggle" onClick={toggle} aria-pressed={on}>',
                         '    <><MotionToggle /><button type="button" className="water-toggle" onClick={toggle} aria-pressed={on}>',
                         "src/components/WaterSound.tsx")
        return replace_once(t, '      <span>Water sound: {on ? "on" : "off"}</span>\n    </button>\n',
                            '      <span>Water sound: {on ? "on" : "off"}</span>\n    </button></>\n',
                            "src/components/WaterSound.tsx")
    _edit(ws, fix)
    css = work / "src/styles.css"
    extra = (HERE / "patches/motion.css").read_text()
    _edit(css, lambda t: t if extra in t else t + extra)


# Contact anchor -------------------------------------------------------------

def patch_contact_anchor(work: Path) -> None:
    """/about#contact (the 16 TaskGPT product pages) and /#contact land on a contact block again."""
    _edit(work / "src/components/PageFooter.tsx", lambda t: replace_once(
        t, '<div className="case-footer-contact">', '<div className="case-footer-contact" id="contact">',
        "src/components/PageFooter.tsx"))
    _edit(work / "src/components/Vista.tsx", lambda t: replace_once(
        t, '<section className="vista-contact reveal"', '<section id="contact" className="vista-contact reveal"',
        "src/components/Vista.tsx"))


# Label in name (WCAG 2.5.3) -------------------------------------------------

def patch_label_in_name(work: Path) -> None:
    """Image and video buttons: the spoken name starts with the words shown on the button."""
    rel = "src/components/CaseStudy.tsx"

    def fix(t: str) -> str:
        t = replace_once(t, 'aria-label={`Expand image: ${item.caption || item.alt}`}',
                         'aria-label={`View full size: ${item.caption || item.alt}`}', rel)
        return replace_once(t, 'aria-label={`Play ${name} walkthrough`}',
                            'aria-label={`Watch the walkthrough: ${name}`}', rel)
    _edit(work / rel, fix)


# Parked case studies ---------------------------------------------------------

PARKED_SLUGS = ("job-desk", "pattern-desk", "job-app-assistant")


def patch_parked(work: Path) -> None:
    """Parked case studies drop out of "Next case study" and the homepage's picture preload."""
    (work / "src/lib/parked.ts").write_text((HERE / "patches/parked.ts").read_text())
    # Their routes and words leave the build, so the main script no longer carries them.
    # The router plugin writes a fresh routeTree.gen.ts at build time.
    for slug in PARKED_SLUGS:
        (work / f"src/routes/case-{slug}.tsx").unlink(missing_ok=True)
        (work / f"src/lib/case-{slug}.ts").unlink(missing_ok=True)
    (work / "src/routeTree.gen.ts").unlink(missing_ok=True)
    # Their cards leave the homepage data too, so their names and pictures are not shipped.
    rel = "src/lib/portfolio.ts"

    def drop_cards(t: str) -> str:
        for slug in PARKED_SLUGS:
            card = r'\{\s*"name": "[^"]*",\s*"description": "[^"]*",\s*"image": "[^"]*",\s*"href": "/case-' + re.escape(slug) + r'"\s*\}'
            t, n = re.subn(card + r',\s*', "", t, count=1)
            if not n:
                t, n = re.subn(r',\s*' + card + r'(?=\s*\])', "", t, count=1)
            if not n and f'"href": "/case-{slug}"' in t:
                raise PatchError(f"{rel}: card for /case-{slug} not in the expected shape")
        return t
    _edit(work / rel, drop_cards)
    imp = 'import { PARKED } from "@/lib/parked";\n'
    for rel, old, new in [
        ("src/components/CaseStudy.tsx",
         "  const cards = experience.flatMap((group) => group.cards);\n",
         "  const cards = experience.flatMap((group) => group.cards).filter((card) => !PARKED.has(card.href));\n"),
        ("src/components/Vista.tsx",
         "const cards: readonly Card[] = experience.flatMap((group) => group.cards);\n",
         "const cards: readonly Card[] = experience.flatMap((group) => group.cards).filter((card) => !PARKED.has(card.href));\n"),
    ]:
        def fix(t: str, rel=rel, old=old, new=new) -> str:
            t = replace_once(t, old, new, rel)
            return t if imp in t else replace_once(t, 'import { experience } from "@/lib/portfolio";\n',
                                                   'import { experience } from "@/lib/portfolio";\n' + imp, rel)
        _edit(work / rel, fix)


# Self-hosted fonts -----------------------------------------------------------

PRELOAD_FONTS = ("reenie-beanie", "caveat", "courier-prime")


def patch_fonts(work: Path) -> None:
    """The four Lovable fonts come from /assets/lovable/fonts/ instead of Google Fonts.

    Google's stylesheet blocked the first paint by about 0.85 s on a phone. The @font-face rules
    now ride in the app's own stylesheet, and the Latin files of the three fonts every page
    uses are preloaded. Londrina Sketch loads only when something uses it, as before.
    """
    rel = "src/routes/__root.tsx"
    google = ('      { rel: "preconnect", href: "https://fonts.googleapis.com" },\n'
              '      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },\n'
              '      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Londrina+Sketch&family=Reenie+Beanie&family=Caveat:wght@400;500&family=Courier+Prime&display=swap" },\n')
    local = "".join(f'      {{ rel: "preload", href: "/assets/lovable/fonts/{n}-400-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" }},\n'
                    for n in PRELOAD_FONTS)
    _edit(work / rel, lambda t: replace_once(t, google, local, rel))
    css = work / "src/styles.css"
    faces = (HERE / "patches/fonts.css").read_text()
    _edit(css, lambda t: t if faces in t else t + "\n" + faces)


# Literal case heads ----------------------------------------------------------

HEAD_CASES = "levelup evaluateus taskgpt-full yourhour jego earlyfoods repos-pay aatmnirbhar".split()
_STUDY_MARK = "export const study: StudyContent = "


def _study_json(path: Path) -> dict:
    t = path.read_text()
    if _STUDY_MARK not in t:
        raise PatchError(f"{path.name}: no '{_STUDY_MARK.strip()}'")
    return json.loads(t[t.index(_STUDY_MARK) + len(_STUDY_MARK):].strip().rstrip(";"))


def _head_is_literal(route_text: str) -> bool:
    if "head:" not in route_text or "component:" not in route_text:
        return False
    head = route_text[route_text.index("head:"):route_text.index("component:")]
    return not re.search(r"\bstudy\.", head)


def _nullish(d: dict, a: str, b: str):
    return d[a] if d.get(a) is not None else d.get(b)


# The head() expressions Lovable's case routes use, evaluated the way JavaScript would.
HEAD_EXPRS = {
    'study.name + " case study | Dipesh Gurav"': lambda d: d["name"] + " case study | Dipesh Gurav",
    "study.subtitle ?? study.intro": lambda d: _nullish(d, "subtitle", "intro"),
    "study.title ?? study.name": lambda d: _nullish(d, "title", "name"),
    "study.cover?.src": lambda d: (d.get("cover") or {}).get("src"),
}


def patch_route_heads(work: Path) -> None:
    """Case routes get their title and description as plain text, like Maestro's already do.

    While head() read from the study object, the router had to keep every case study's full
    text in the main script that every page loads. With literal strings the text moves into
    each page's own chunk. Values are computed from the same fields; an expression we don't
    know stops the build.
    """
    for slug in HEAD_CASES:
        rel = f"src/routes/case-{slug}.tsx"
        route = work / rel
        text = route.read_text()
        if "head:" not in text or "component:" not in text:
            raise PatchError(f"{rel}: head or component not found")
        start, end = text.index("head:"), text.index("component:")
        head = text[start:end]
        if not re.search(r"\bstudy\.", head):
            continue  # already literal
        data = _study_json(work / f"src/lib/case-{slug}.ts")

        def lit(m: re.Match) -> str:
            expr = m.group(2).strip()
            if expr not in HEAD_EXPRS:
                raise PatchError(f"{rel}: unknown head expression: {expr}")
            value = HEAD_EXPRS[expr](data)
            return m.group(1) + ("undefined" if value is None else json.dumps(value, ensure_ascii=False)) + m.group(3)

        new_head = re.sub(r'((?:title|content): )(study[^}]*?)( \})', lit, head)
        if re.search(r"\bstudy\.", new_head):
            raise PatchError(f"{rel}: head still reads the study object")
        route.write_text(text[:start] + new_head + text[end:])


# Build output ---------------------------------------------------------------

def patch_vite_config(work: Path) -> None:
    """App scripts and styles go to /_lovable/, so they never mix with the site's /assets/ images."""
    _edit(work / "vite.config.ts", lambda t: replace_once(
        t, "export default defineConfig({\n",
        'export default defineConfig({\n  vite: { build: { assetsDir: "_lovable" } },\n', "vite.config.ts"))


# DG favicon -----------------------------------------------------------------

def patch_favicon(work: Path) -> None:
    """Every page shows Dipesh's DG favicon (assets/favicon.svg), as the TaskGPT product pages do."""
    rel = "src/routes/__root.tsx"
    _edit(work / rel, lambda t: t if 'href: "/assets/favicon.svg"' in t else replace_once(
        t, '{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },',
        '{ rel: "icon", href: "/assets/favicon.svg", type: "image/svg+xml" },', rel))


# Case footer painting -------------------------------------------------------

def patch_footer_art(work: Path) -> None:
    """The river painting behind the case study footer shows through (Dipesh, 19 Dec 2026).

    Lovable's own layers left about 1% of it visible. The override is appended after
    Lovable's rules, so it wins; the values keep the footer text at 4.5:1 or better.
    """
    css = work / "src/styles.css"
    extra = (HERE / "patches/footer-art.css").read_text()
    _edit(css, lambda t: t if extra in t else t + "\n" + extra)


# Later tasks register more steps here.
EXTRA_STEPS: list = [
    ("vite assets dir", patch_vite_config),
    ("taskgpt product links", patch_taskgpt_links),
    ("motion pause", patch_motion_toggle),
    ("contact anchor", patch_contact_anchor),
    ("label in name", patch_label_in_name),
    ("parked cases", patch_parked),
    ("self-hosted fonts", patch_fonts),
    ("literal case heads", patch_route_heads),
    ("dg favicon", patch_favicon),
    ("footer art", patch_footer_art),
]


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    work = Path(sys.argv[1]).resolve()
    if work == (HERE / "app").resolve():
        sys.exit("refusing to patch docs/lovable/app itself: patch a copy")
    for line in apply_all(work):
        print("patched:", line)
