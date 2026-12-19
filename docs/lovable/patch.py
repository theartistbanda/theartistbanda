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


# Build output ---------------------------------------------------------------

def patch_vite_config(work: Path) -> None:
    """App scripts and styles go to /_lovable/, so they never mix with the site's /assets/ images."""
    _edit(work / "vite.config.ts", lambda t: replace_once(
        t, "export default defineConfig({\n",
        'export default defineConfig({\n  vite: { build: { assetsDir: "_lovable" } },\n', "vite.config.ts"))


# Later tasks register more steps here.
EXTRA_STEPS: list = [
    ("vite assets dir", patch_vite_config),
    ("taskgpt product links", patch_taskgpt_links),
    ("motion pause", patch_motion_toggle),
    ("contact anchor", patch_contact_anchor),
    ("label in name", patch_label_in_name),
]


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    work = Path(sys.argv[1]).resolve()
    if work == (HERE / "app").resolve():
        sys.exit("refusing to patch docs/lovable/app itself: patch a copy")
    for line in apply_all(work):
        print("patched:", line)
