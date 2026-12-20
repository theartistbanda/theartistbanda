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


# Tables ------------------------------------------------------------------------

def _table_from(items: list) -> dict | None:
    """A list is a flattened table when every item splits on " — " into the same number of cells (2+)."""
    sep = " " + EM + " "
    cells = [i.split(sep) for i in items]
    if len(cells) < 2 or len({len(c) for c in cells}) != 1 or len(cells[0]) < 2:
        return None
    return {"kind": "table", "head": cells[0], "rows": cells[1:]}


def tables_from_lists(work: Path) -> None:
    """Lovable flattened the case-study tables into lists with " — " between cells (Dipesh asked for
    real tables back, 19 Dec 2026). Runs before table_rows_dots, which handles anything left."""
    for f in sorted((work / "src/lib").glob("case-*.ts")):
        t = f.read_text()
        if _STUDY_MARK not in t:
            continue
        i = t.index(_STUDY_MARK) + len(_STUDY_MARK)
        study = json.loads(t[i:].strip().rstrip(";"))
        changed = False
        for section in study["sections"]:
            for n, b in enumerate(section["blocks"]):
                if b["kind"] == "list":
                    table = _table_from(b["items"])
                    if table:
                        section["blocks"][n] = table
                        changed = True
        if changed:
            original = json.loads(t[i:].strip().rstrip(";"))
            if json.dumps(original, indent=2, ensure_ascii=False) + ";\n" != t[i:]:
                raise PatchError(f"{f.name}: study data is not in the expected layout, so it cannot be rewritten safely")
            f.write_text(t[:i] + json.dumps(study, indent=2, ensure_ascii=False) + ";\n")
    types = "src/lib/maestro.ts"
    _edit(work / types, lambda t: replace_once(t, '  | { kind: "list"; ordered: boolean; items: string[] }\n',
        '  | { kind: "list"; ordered: boolean; items: string[] }\n  | { kind: "table"; head: string[]; rows: string[][] }\n', types))
    cs = "src/components/CaseStudy.tsx"
    anchor = '        : <ul key={index}>{item.items.map((text) => <li key={text}>{text}</li>)}</ul>;\n'
    table = ('      case "table": return (\n'
             '        <div className="case-table-wrap" key={index} tabIndex={0} role="region" aria-label={`Table: ${item.head.join(", ")}`}>\n'
             '          <table className={`case-table cols-${item.head.length}`}>\n'
             '            <thead><tr>{item.head.map((cell) => <th scope="col" key={cell}>{cell}</th>)}</tr></thead>\n'
             '            <tbody>{item.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => c === 0 ? <th scope="row" key={c}>{cell}</th> : <td key={c}>{cell}</td>)}</tr>)}</tbody>\n'
             '          </table>\n'
             '        </div>\n'
             '      );\n')
    _edit(work / cs, lambda t: replace_once(t, anchor, anchor + table, cs))
    css = work / "src/styles.css"
    extra = (HERE / "patches/tables.css").read_text()
    _edit(css, lambda t: t if extra in t else t + "\n" + extra)


# Everything -----------------------------------------------------------------

def apply_all(work: Path) -> list[str]:
    log = []
    steps = [
        ("asset urls", rewrite_asset_urls),
        ("relative site links", relative_site_links),
        ("spacing", fix_spacing),
        ("year ranges", fix_year_ranges),
        ("tables", tables_from_lists),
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
    (work / "src/components/glide.ts").write_text((HERE / "patches/glide.ts").read_text())
    (work / "src/components/step-scroll.ts").write_text((HERE / "patches/step-scroll.ts").read_text())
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
    _edit(work / "src/components/PageFooter.tsx", lambda t: t if SITE_FOOTER in t else replace_once(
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

PRELOAD_FONTS = ("patrick-hand", "courier-prime")  # Reenie Beanie: the homepage hero line only (patch_story)


def patch_fonts(work: Path) -> None:
    """The four Lovable fonts come from /assets/lovable/fonts/ instead of Google Fonts.

    Google's stylesheet blocked the first paint by about 0.85 s on a phone. The @font-face rules
    now ride in the app's own stylesheet, and the Latin files of the two fonts every page
    uses are preloaded (Patrick Hand and Courier Prime). Londrina Sketch loads only when
    something uses it, as before.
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


# Site favicon (Dipesh's portrait since 20 Dec 2026) -------------------------------

def patch_favicon(work: Path) -> None:
    """Every page shows the site favicon (assets/favicon.svg, Dipesh's portrait since 20 Dec 2026), as the TaskGPT product pages do."""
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


# Water sound -----------------------------------------------------------------

def patch_water(work: Path) -> None:
    """The water sound runs from 15% (top of a page) to 30% (at the river), and a babbling stream
    plays over the river bed (Dipesh, 19 Dec 2026). The stream is generated in the browser, like
    the river bed: patches/water-stream.ts."""
    rel = "src/components/water-volume.ts"
    _edit(work / rel, lambda t: t if "const FAR = 0.15;" in t else replace_once(replace_once(replace_once(
        t, "const FAR = 0.25;", "const FAR = 0.15;", rel), "const NEAR = 0.4;", "const NEAR = 0.3;", rel),
        "from 25% to the 40% maximum.", "from 15% to the 30% maximum.", rel))
    test = "src/test/water-volume.test.ts"
    if (work / test).exists():
        _edit(work / test, lambda t: t.replace("0.25", "0.15").replace("0.4)", "0.3)").replace("Math.pow(1.6, 0.1)", "Math.pow(2, 0.1)"))
    (work / "src/components/water-stream.ts").write_text((HERE / "patches/water-stream.ts").read_text())
    ws = "src/components/WaterSound.tsx"

    def fix(t: str) -> str:
        if "./water-stream" in t:
            return t
        # Above the water-volume import: the motion step's anchor is that line plus the line after it.
        t = replace_once(t, 'import { waterBrightness, waterVolume } from "./water-volume";',
                         'import { fillStream } from "./water-stream";\nimport { waterBrightness, waterVolume } from "./water-volume";', ws)
        return replace_once(t, "  flow.start();\n",
                            "  flow.start();\n\n"
                            "  // A babbling stream over the river bed, added once the page is idle so it never delays loading.\n"
                            "  // One 12 s loop; the right channel is the same loop half a turn on, so the two sides differ.\n"
                            "  const addStream = () => {\n"
                            "    if (ctx.state === \"closed\") return;\n"
                            "    const frames = ctx.sampleRate * 12;\n"
                            "    const mono = new Float32Array(frames);\n"
                            "    fillStream(mono, ctx.sampleRate);\n"
                            "    const streamBuffer = ctx.createBuffer(2, frames, ctx.sampleRate);\n"
                            "    streamBuffer.getChannelData(0).set(mono);\n"
                            "    const half = frames >> 1;\n"
                            "    streamBuffer.getChannelData(1).set(mono.subarray(half));\n"
                            "    streamBuffer.getChannelData(1).set(mono.subarray(0, half), frames - half);\n"
                            "    const stream = ctx.createBufferSource();\n"
                            "    stream.buffer = streamBuffer;\n"
                            "    stream.loop = true;\n"
                            "    stream.connect(master);\n"
                            "    stream.start();\n"
                            "  };\n"
                            "  if (\"requestIdleCallback\" in window) window.requestIdleCallback(addStream, { timeout: 4000 });\n"
                            "  else window.setTimeout(addStream, 1500);\n", ws)

    _edit(work / ws, fix)


# Copy fixes ------------------------------------------------------------------------

COPY_FIXES = [
    # Rule 2: the 17% is agents' accuracy in client campaign knowledge, not more accurate assessments.
    ("src/lib/about.ts", "17% more accurate assessments", "17% more accurate campaign knowledge"),
    # The phone number spaced as on the CV (Dipesh, 19 Dec 2026).
    ("src/components/PageFooter.tsx", ">+44 7352673152<", ">+44 7352 673152<"),
    ("src/components/Vista.tsx", ">+44 7352673152<", ">+44 7352 673152<"),
    # About, as a founding designer, shorter (Dipesh, 19 Dec 2026).
    ("src/lib/about.ts",
     "For most of my career I have been an individual contributor on projects with no clear brief. There was always an idea, a problem or a gap, and how and where to start was mine to decide. I preferred it that way.",
     "For most of my career I have been a founding designer, often the only designer on the team. Each project began as an idea, a problem or a gap, and where to start was mine to decide."),
    # How a product feels: the person's environment and state of mind too; no Aatmnirbhar on About (Dipesh, 19 Dec 2026).
    ("src/lib/about.ts",
     "How a product feels comes from the person's experience, and the screen comes later. Understanding people and their behaviour comes first, whether I am designing an AI tool for operators on live calls, a wellbeing app, or a logo that ended up on Indian-made goods across the country.",
     "How a product feels comes from the person: their experience, the environment they are in and their state of mind. The screen comes later. Understanding people and their behaviour comes first, whether I am designing an AI tool for operators on live calls or a wellbeing app."),
]


def patch_copy(work: Path) -> None:
    for rel, old, new in COPY_FIXES:
        _edit(work / rel, lambda t, rel=rel, old=old, new=new: replace_once(t, old, new, rel))


# Reveal speed (Dipesh, 19 Dec 2026: "the output did load slow") ---------------

def _append_css(work: Path, name: str) -> None:
    css = work / "src/styles.css"
    extra = (HERE / "patches" / name).read_text()
    _edit(css, lambda t: t if extra in t else t + "\n" + extra)


def patch_reveal(work: Path) -> None:
    """Words already on screen when the page wakes stay as they are; the rest arrive faster.

    The prerendered page already shows the story title and the underlined product names.
    Lovable hid them again when React started (about 1.8 s on a phone) and replayed them.
    The case title only moves now (it never starts hidden), and the footer painting
    loads with the page instead of when the visitor reaches it.
    """
    vista = "src/components/Vista.tsx"
    _edit(work / vista, lambda t: replace_once(
        t,
        'el.querySelectorAll(".reveal").forEach((item) => observer.observe(item));',
        'el.querySelectorAll(".reveal").forEach((item) => {\n'
        '      const box = item.getBoundingClientRect();\n'
        '      if (box.top < window.innerHeight && box.bottom > 0) { item.classList.add("is-in", "is-seen"); return; }\n'
        '      observer.observe(item);\n'
        '    });',
        vista))
    case = "src/components/CaseStudy.tsx"
    _edit(work / case, lambda t: replace_once(
        t,
        'width={1536} height={2752} loading="lazy" aria-hidden="true"',
        'width={1536} height={2752} loading="eager" fetchPriority="low" decoding="async" aria-hidden="true"',
        case))
    _append_css(work, "reveal.css")


# Footer layout (Dipesh, 19 Dec 2026) -----------------------------------------

def _swap(text: str, old: str, new: str, done: str, where: str) -> str:
    """Like replace_once, for edits where the new text is part of the old (a removal)."""
    if old in text:
        return text.replace(old, new, 1)
    if done(text):
        return text
    raise PatchError(f"{where}: anchor not found: {old[:60]}")


BEHANCE = '<a href="https://www.behance.net/dipesh_gurav" target="_blank" rel="noreferrer">Behance <ArrowUpRight size={12} aria-hidden="true" /></a>'


def patch_footer_layout(work: Path) -> None:
    """No line or eyebrow over "Let's make it human"; "Back to top" ends the Menu column."""
    rel = "src/components/PageFooter.tsx"

    def case(t: str) -> str:
        t = _swap(t, '<span className="case-label">GOOD THINGS START WITH A CONVERSATION</span>', "",
                  lambda s: "GOOD THINGS" not in s, rel)
        t = _swap(t, '<a href={backToTop}>Back to top ↑</a></div>', "</div>",
                  lambda s: s.count("Back to top ↑") == 1 and "Back to top ↑</a>\n          </nav>" in s, rel)
        if "Back to top ↑</a>\n          </nav>" in t:
            return t
        # "Back to top" goes to the header (id="top", patch_back_to_top), so the name and menu are in view.
        return replace_once(t, BEHANCE + "\n          </nav>",
                            BEHANCE + '\n            <a href="#top">Back to top ↑</a>\n          </nav>', rel)
    _edit(work / rel, case)

    rel2 = "src/components/Vista.tsx"

    def home(t: str) -> str:
        t = _swap(t, '            <span className="eyebrow">GOOD THINGS START WITH A CONVERSATION</span>\n', "",
                  lambda s: "GOOD THINGS" not in s, rel2)
        t = _swap(t, '\n          <a href="#main">Back to top ↑</a>\n        </div>', "\n        </div>",
                  lambda s: s.count("Back to top ↑") == 1 and "Back to top ↑</a>\n          </nav>" in s, rel2)
        if "Back to top ↑</a>\n          </nav>" in t:
            return t
        return replace_once(t, BEHANCE + "\n          </nav>",
                            BEHANCE + '\n            <a href="#top">Back to top ↑</a>\n          </nav>', rel2)
    _edit(work / rel2, home)
    _append_css(work, "footer-layout.css")


# Type scale (Dipesh, 19 Dec 2026: 14 to 16px reading text, growing with the screen)

_PX = re.compile(r"(?<![\w.-])(\d+(?:\.\d+)?)px\b")
_FONT_DECL = re.compile(r"((?<![-\w])font(?:-size)?\s*:\s*)([^;}]+)")


def _rem(match: "re.Match") -> str:
    value = float(match.group(1)) / 16
    return f"{value:.4f}".rstrip("0").rstrip(".") + "rem"


def px_to_rem(value: str) -> str:
    """Every px length in a font or font-size value, as rem (16px = 1rem)."""
    return _PX.sub(_rem, value)


def patch_type(work: Path) -> None:
    """Font sizes in rem, so they follow the reader's browser setting and the screen.

    Runs after every step that appends CSS, so Lovable's rules and ours are converted alike;
    type.css then lifts reading text to at least 14px and labels to at least 12px.
    """
    css = work / "src/styles.css"
    _edit(css, lambda t: _FONT_DECL.sub(lambda m: m.group(1) + px_to_rem(m.group(2)), t))
    _append_css(work, "type.css")


# About footer, email links, copy buttons, story wash (Dipesh, 19 Dec 2026) ----

def patch_about_footer(work: Path) -> None:
    """About ends like a case study: the river painting behind the footer, "Back to the story" above it."""
    rel = "src/routes/about.tsx"

    def fix(t: str) -> str:
        t = replace_once(t, 'import { createFileRoute } from "@tanstack/react-router";',
                         'import { createFileRoute, Link } from "@tanstack/react-router";', rel)
        t = replace_once(t, 'import { ArrowUpRight } from "lucide-react";',
                         'import { ArrowLeft, ArrowUpRight } from "lucide-react";', rel)
        return replace_once(
            t,
            '    <PageFooter id="about-footer" currentPath="/about" backToTop="#about-main" />\n',
            '    <div className="case-ending about-ending">\n'
            '      <div className="case-ending-stage" aria-hidden="true"><img className="case-ending-art" src={painting.url} alt="" width={1536} height={2752} loading="eager" fetchPriority="low" decoding="async" /></div>\n'
            '      <section className="case-next" aria-label="Continue exploring"><Link to="/"><ArrowLeft size={18} aria-hidden="true" /> Back to the story</Link></section>\n'
            '      <PageFooter id="about-footer" currentPath="/about" backToTop="#about-main" />\n'
            '    </div>\n', rel)
    _edit(work / rel, fix)
    _append_css(work, "about-footer.css")


MAILTO = 'href="mailto:contact@dipeshgurav.com"'


def patch_mail_tabs(work: Path) -> None:
    """Every email link ("Let's talk", "Say hi", the address) opens the draft in a new tab (Dipesh: the button did nothing).

    Runs after the copy buttons, whose anchors are the plain links."""
    for rel, start in (("src/components/SiteHeader.tsx", "<a "),
                       ("src/components/PageFooter.tsx", '<a className="case-hello" '),
                       ("src/components/PageFooter.tsx", '<a className="case-email" '),
                       ("src/components/Vista.tsx", '<a className="contact-cta" '),
                       ("src/components/Vista.tsx", '<a className="contact-email" ')):
        _edit(work / rel, lambda t, rel=rel, start=start: t if rel.endswith("PageFooter.tsx") and SITE_FOOTER in t else replace_once(
            t, f"{start}{MAILTO}>", f'{start}{MAILTO} target="_blank" rel="noreferrer">', rel))


COPY_IMPORT = 'import { CopyButton } from "./CopyButton";'


def patch_copy_buttons(work: Path) -> None:
    """A copy button in front of the email and the phone number; it says "Copied" when pressed."""
    (work / "src/components/CopyButton.tsx").write_text((HERE / "patches/CopyButton.tsx").read_text())
    for rel, cls in (("src/components/PageFooter.tsx", "case-email"), ("src/components/Vista.tsx", "contact-email")):
        def fix(t: str, rel=rel, cls=cls) -> str:
            t = replace_once(t, 'import { ProjectLink } from "./ProjectLink";',
                             'import { ProjectLink } from "./ProjectLink";\n' + COPY_IMPORT, rel)
            for value, label, href in (("contact@dipeshgurav.com", "email address", "mailto:contact@dipeshgurav.com"),
                                       ("+44 7352 673152", "phone number", "tel:+447352673152")):
                if f'<CopyButton value="{value}"' in t:  # already added (the link may have changed since)
                    continue
                link = f'<a className="{cls}" href="{href}">{value}</a>'
                t = replace_once(t, link, f'<span className="contact-line"><CopyButton value="{value}" label="{label}" />{link}</span>', rel)
            return t
        _edit(work / rel, fix)
    _append_css(work, "copy.css")


def patch_story(work: Path) -> None:
    """A light green layer over the painting in the story section; the story upright and evenly spaced.

    Reenie Beanie is left only on the homepage hero line ("hey, you doing alright?"), so only
    the homepage preloads it. Patrick Hand, everywhere else, is preloaded on every page.
    """
    rel = "src/routes/index.tsx"
    _edit(work / rel, lambda t: replace_once(
        t,
        '      { name: "twitter:card", content: "summary_large_image" },\n    ],\n  }),',
        '      { name: "twitter:card", content: "summary_large_image" },\n    ],\n'
        '    links: [{ rel: "preload", href: "/assets/lovable/fonts/reenie-beanie-400-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" }],\n  }),',
        rel))
    _append_css(work, "story.css")


# Shared footer, phone header, Patrick Hand (Dipesh, 19 Dec 2026) -------------

SITE_FOOTER = '<footer className="vista-footer">'
_CONTACT = re.compile(r'\n[ \t]*<div className="case-footer-contact" id="contact">(.*?)</div>(?=\n)')


def patch_site_footer(work: Path) -> None:
    """Case studies and About end with the homepage footer: its markup, so its wash, ink, columns
    and breakpoints are the homepage's own; patches/footer-art.css places the painting the same way.

    Runs after the steps that add the contact anchor, the copy buttons and the new-tab email links;
    those steps leave a footer that already has this markup alone.
    """
    rel = "src/components/PageFooter.tsx"

    def fix(t: str) -> str:
        if SITE_FOOTER in t:
            return t
        found = _CONTACT.search(t)
        if not found:
            raise PatchError(f"{rel}: contact block not found")
        inner = found.group(1)
        title = re.search(r"<h2>(.*?)</h2>", inner)
        hello = re.search(r'<a className="case-hello" (.*?)</a>', inner)
        lines = re.findall(r'<span className="contact-line">.*?</a></span>', inner)
        if not title or not hello or len(lines) != 2:
            raise PatchError(f"{rel}: contact block changed: {inner[:80]}")
        cta = hello.group(1).replace("<ArrowUpRight size={24}", "<ArrowUpRight size={26}")
        section = (
            '\n          <section id="contact" className="vista-contact" aria-labelledby={`${id}-contact-title`}>\n'
            f'            <h2 id={{`${{id}}-contact-title`}}>{title.group(1)}</h2>\n'
            f'            <div className="contact-hello"><a className="contact-cta" {cta}</a></div>\n'
            + "".join(f'            {line.replace("case-email", "contact-email")}\n' for line in lines)
            + "          </section>")
        t = t[:found.start()] + t[found.end():]
        t = replace_once(t, '<footer className="case-footer">', SITE_FOOTER, rel)
        t = replace_once(t, '<div className="case-footer-columns">', '<div className="vista-shore">' + section, rel)
        t = replace_once(t, '<nav className="footer-column" aria-labelledby={`${id}-menu-title`}>',
                         '<nav className="footer-column footer-menu" aria-labelledby={`${id}-menu-title`}>', rel)
        t = replace_once(t, 'className="footer-column case-footer-cases"', 'className="footer-column footer-cases"', rel)
        return replace_once(t, '<div className="case-legals">', '<div className="footer-legals">', rel)
    _edit(work / rel, fix)


def patch_phone_header(work: Path) -> None:
    """Phones: "DG" in place of the name and no arrows in the menu, so it keeps to one line.
    Below 400px the four links don't fit one line at a readable size, so a Menu button opens them.
    """
    rel = "src/components/SiteHeader.tsx"

    def fix(t: str) -> str:
        if 'className="menu-toggle"' in t:
            return t
        t = replace_once(t, 'import { Link } from "@tanstack/react-router";\n',
                         'import { Link } from "@tanstack/react-router";\nimport { useEffect, useRef, useState } from "react";\n', rel)
        t = replace_once(
            t,
            'export function SiteHeader() {\n  return <header className="site-header page-width shared-header">\n',
            'export function SiteHeader() {\n'
            '  const [open, setOpen] = useState(false);\n'
            '  const header = useRef<HTMLElement>(null);\n'
            '  const toggle = useRef<HTMLButtonElement>(null);\n'
            '  useEffect(() => {\n'
            '    if (!open) return;\n'
            '    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); } };\n'
            '    const onPointer = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setOpen(false); };\n'
            '    document.addEventListener("keydown", onKey);\n'
            '    document.addEventListener("pointerdown", onPointer);\n'
            '    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onPointer); };\n'
            '  }, [open]);\n'
            '  return <header ref={header} className="site-header page-width shared-header" data-menu={open ? "open" : undefined}>\n',
            rel)
        t = replace_once(t, '<span className="identity-dot" aria-hidden="true" />Dipesh Gurav</Link>',
                         '<span className="identity-dot" aria-hidden="true" /><span className="wordmark-short">DG</span><span className="wordmark-full">Dipesh Gurav</span></Link>\n'
                         '    <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((value) => !value)}>Menu</button>', rel)
        return replace_once(t, '<nav aria-label="Main navigation">',
                            '<nav id="site-nav" aria-label="Main navigation" onClick={() => setOpen(false)}>', rel)
    _edit(work / rel, fix)
    test = "src/test/site-header.test.tsx"
    if (work / test).exists():  # the link's name is "DG Dipesh Gurav" where no stylesheet hides the initials
        _edit(work / test, lambda t: t.replace('{ name: "Dipesh Gurav" }', "{ name: /Dipesh Gurav/ }"))
    _append_css(work, "header.css")


def patch_hand_font(work: Path) -> None:
    """Patrick Hand in place of Caveat and Reenie Beanie everywhere, except the homepage hero line.

    Two size-matched faces of the same file (patches/fonts.css): "Patrick Hand Body" at 80% stands
    in for Caveat (the size Dipesh approved for the story) and "Patrick Hand Display" at 90% for
    Reenie Beanie, so Lovable's font sizes and line breaks carry over.
    """
    _append_css(work, "hand.css")


# About, story and image viewer (Dipesh, 19 Dec 2026) --------------------------

ABOUT_DESCRIPTION = "Dipesh Gurav, Lead Product Designer in London: 12 years in design, enterprise AI tools for around 35,000 people a day and YourHour (1M+ downloads)."
# Notable lines in Dipesh's words and order (19 Dec 2026). He chose "TaskGPT Suite" for the 35k line.
NOTABLE_KEPT = ("YourHour · 4.6★ · 1M+ downloads", "300+ research sessions on YourHour", "LevelUp at AWS Summit London 2025")
NOTABLE = (NOTABLE_KEPT[0], NOTABLE_KEPT[1], NOTABLE_KEPT[2],
           "TaskGPT Suite with around 35k active users across 14 countries",
           "Built and scaled design systems",
           "EarlyFoods problem discovery survey of 394 customers")
# Skills Dipesh took out (19 Dec 2026), and the ten always shown, most relevant first.
SKILLS_REMOVED = {"Experimentation", "Multi-audience Platforms", "Motion", "Motion Design", "Cross-cultural", "Product Strategy"}
SKILLS_FIRST = ("AI Interfaces", "Design Systems", "Behavioural UX", "User Research", "Data-dense Enterprise UX",
                "Interaction Design", "Rapid Prototyping", "Accessibility · WCAG 2.2 AA", "Figma", "Claude Code")
NEW_SKILLS = [
    "User Experience Design", "User Interface Design", "Wireframing", "Prototyping", "Rapid Prototyping", "MCPs",
    "Claude Code", "Design in Code", "Design Engineering", "AI Augmentation", "Empathy Maps", "Behaviour Maps",
    "User Stories", "User Personas", "Demographic Studies", "User and Product Flows", "MoSCoW and STAR Techniques",
    "PRD Writing", "BRD Writing", "User Research", "Stakeholder Research", "Stakeholder Interviews", "Product Demos",
    "Multi-tenant Product Design", "SaaS", "Android", "iOS", "tvOS", "Lovable", "Weavy", "Cursor", "Framer", "Webflow",
    "Rive", "Adobe Creative Cloud (Illustrator, Photoshop, After Effects, Premiere Pro)", "Usability Testing",
    "User Testing", "Interaction Design", "Micro-interaction Design", "Animation", "Illustration", "Iconography",
    "Typography", "Design System Scaling", "Market Research", "Competitor Research", "Macro and Micro Research",
    "Business Model Research", "Subscription Models", "Heuristic Research", "HTML/CSS", "JavaScript", "Gamification",
    "Agile Methodologies", "Autodesk Maya", "Autodesk 3ds Max", "Blender", "Video Editing", "Information Architecture",
    "Mobile Interface Design", "Brand Design", "Logo and Identity Design", "Graphic Design",
]


def _skills_row(t: str, rel: str) -> str:
    """Lovable's skills list becomes a full-width row: his list joined to Lovable's, the removed ones out,
    SKILLS_FIRST shown and the rest behind a button (patches/SkillsList.tsx)."""
    m = re.search(r'<section><h2>Skills · Tools</h2><ul className="about-skills">\{\[(.*?)\]\.map\(s=><li key=\{s\}>\{s\}</li>\)\}</ul></section>', t)
    if not m:
        if "<SkillsList shown={" in t:
            return t
        raise PatchError(f"{rel}: skills list not found")
    skills = []
    for s in json.loads("[" + m.group(1) + "]") + NEW_SKILLS:
        if s not in SKILLS_REMOVED and s not in skills:
            skills.append(s)
    missing = [s for s in SKILLS_FIRST if s not in skills]
    if missing:
        raise PatchError(f"{rel}: skills to show first are not in the list: {missing}")
    ordered = list(SKILLS_FIRST) + [s for s in skills if s not in SKILLS_FIRST]
    row = ('<section className="about-skills-row" aria-labelledby="skills-title"><h2 id="skills-title">Skills · Tools</h2>'
           f'<SkillsList shown={{{len(SKILLS_FIRST)}}} skills={{{json.dumps(ordered, ensure_ascii=False)}}} /></section>')
    return t[:m.start()] + row + t[m.end():]


def patch_back_to_top(work: Path) -> None:
    """"Back to top" goes to the header (Dipesh, 19 Dec 2026): it went to the main content, which starts
    below the header, so the name and menu stayed off screen. The footer layout step writes the links."""
    head = "src/components/SiteHeader.tsx"
    _edit(work / head, lambda t: replace_once(t, "<header ref={header} className=", '<header id="top" ref={header} className=', head))


_NAV = r'\n[ \t]*<nav [^>]*className="footer-column footer-{}"[^>]*>.*?</nav>'


def patch_footer_order(work: Path) -> None:
    """Case Studies come before Menu in the footer markup (Dipesh, 20 Dec 2026), so screen readers and
    the Tab key meet them in the order shown; patches/footer-order.css places them at every width."""
    for rel in ("src/components/Vista.tsx", "src/components/PageFooter.tsx"):
        def fix(t: str, rel: str = rel) -> str:
            menu = re.search(_NAV.format("menu"), t, re.S)
            cases = re.search(_NAV.format("cases"), t, re.S)
            if not menu or not cases:
                raise PatchError(f"{rel}: footer columns not found")
            if cases.start() < menu.start():
                return t
            if menu.end() != cases.start():
                raise PatchError(f"{rel}: Menu and Case Studies are no longer side by side")
            return t[:menu.start()] + cases.group(0) + menu.group(0) + t[cases.end():]
        _edit(work / rel, fix)
    _append_css(work, "footer-order.css")


FOOTER_HOME = '<Link to="/" activeOptions={{ exact: true }}>Home</Link>\n            '


def patch_footer_home(work: Path) -> None:
    """Home is the first link in the footer's Menu column (Dipesh, 19 Dec 2026)."""
    for rel in ("src/components/Vista.tsx", "src/components/PageFooter.tsx"):
        _edit(work / rel, lambda t, rel=rel: replace_once(t, '<Link to="/about">About</Link>',
                                                          FOOTER_HOME + '<Link to="/about">About</Link>', rel))


def patch_about_edits(work: Path) -> None:
    """About without the six beliefs or the Aatmnirbhar section and Notable line; more skills.
    (The words are in COPY_FIXES.)"""
    rel = "src/routes/about.tsx"

    def fix(t: str) -> str:
        t = re.sub(r'\n[ \t]*<section aria-labelledby="principles-title">.*?</section>(?=\n)', "", t, count=1)
        t = re.sub(r'\n[ \t]*<section className="about-proud".*?</section>(?=\n)', "", t, count=1)
        t = t.replace('import { ArrowUpRight } from "lucide-react";\n', "")
        t = t.replace('import { ProjectLink } from "@/components/ProjectLink";\n', "")
        # Notable in Dipesh's words and order (19 Dec 2026). The three lines kept from Lovable must still be there.
        m = re.search(r"<h2>Notable</h2><ul>(.*?)</ul>", t)
        if not m:
            raise PatchError(f"{rel}: Notable list not found")
        missing = [s for s in NOTABLE_KEPT if f"<li>{s}</li>" not in m.group(1)]
        if missing:
            raise PatchError(f"{rel}: Notable lines changed in Lovable: {missing}")
        t = t[:m.start(1)] + "".join(f"<li>{s}</li>" for s in NOTABLE) + t[m.end(1):]
        t = _skills_row(t, rel)
        t = replace_once(t, 'import { SiteHeader } from "@/components/SiteHeader";\n',
                         'import { SiteHeader } from "@/components/SiteHeader";\nimport { SkillsList } from "@/components/SkillsList";\n', rel)
        old = 'const description = "The person behind the work: twelve years in design, six operating principles and a mark India picked up.";'
        return replace_once(t, old, f"const description = {json.dumps(ABOUT_DESCRIPTION)};", rel)
    (work / "src/components/SkillsList.tsx").write_text((HERE / "patches/SkillsList.tsx").read_text())
    _edit(work / rel, fix)
    # The proud paragraph is no longer shown: keep it out of the page's script too.
    _edit(work / "src/lib/about.ts",
          lambda t: re.sub(r',\n  "proud": "[^"\n]*"(?=\n\};)', "", t, count=1))
    for gone in ("principles-title", "about-proud", "Aatmnirbhar"):
        if gone in (work / rel).read_text():
            raise PatchError(f"{rel}: {gone} still on the page")
    _append_css(work, "about-facts.css")


PREVIEW_BODY = (
    '            <img src={shown.image} alt="" width={320} height={200} />\n'
    '            <strong>{shown.name}</strong>\n'
    '            <span>{shown.description}</span>\n'
    '            {pinned && open && <ProjectLink className="vista-preview-open" href={shown.href} target="_blank" rel="noreferrer">'
    'Open case study <ArrowUpRight size={15} aria-hidden="true" /></ProjectLink>}\n')
PREVIEW_CARD = (
    '            <ProjectLink className="vista-preview-card" href={shown.href} tabIndex={pinned && open ? undefined : -1} target="_blank" rel="noreferrer">\n'
    '              <img src={shown.image} alt="" width={320} height={200} />\n'
    '              <strong>{shown.name}</strong>\n'
    '              <span>{shown.description}</span>\n'
    '            </ProjectLink>\n')


def patch_story_tweaks(work: Path) -> None:
    """Only links to case studies are underlined in the story (Dipesh: "a call centre" opened nothing,
    and would teach people that the underlined words do nothing); no football by "Say hi"; the phone
    card fades where it is (patches/story-tweaks.css)."""
    rel = "src/components/Vista.tsx"

    def fix(t: str) -> str:
        t = _swap(t, '<span className="vista-link">a call centre</span>', "a call centre",
                  lambda s: "It started in a call centre, where" in s, rel)
        t = _swap(t, "</a><Football /></div>", "</a></div>", lambda s: "<Football />" not in s, rel)
        t = _swap(t, 'import { Football, SketchFilter } from "./Doodles";', 'import { SketchFilter } from "./Doodles";',
                  lambda s: "Football" not in s, rel)
        # Phones (Dipesh, 20 Dec 2026): the whole card opens the case study, no separate button. It is
        # only reachable once a tap has pinned it open; on hover and keyboard focus it stays a preview.
        return replace_once(t, PREVIEW_BODY, PREVIEW_CARD, rel)
    _edit(work / rel, fix)
    _append_css(work, "story-tweaks.css")


STORY_CARDS = """
// Added by docs/lovable/patch.py (try-out, Dipesh, 20 Dec 2026): the case studies a paragraph names,
// shown as cards right under it, so the work is seen without hovering.
function StoryCards({ names }: { names: string[] }) {
  return (
    <ul className="story-cards">
      {names.map((name, i) => {
        const card = cards.find((item) => item.name === name);
        if (!card) return null;
        return (
          <li key={name} style={{ "--n": i } as CSSProperties}>
            <ProjectLink className="story-card" href={card.href}>
              <img src={card.image} alt="" width={320} height={200} loading="lazy" />
              <strong>{card.name}</strong>
              <span>{card.description}</span>
            </ProjectLink>
          </li>
        );
      })}
    </ul>
  );
}
"""
STORY_HOVER = (' data-testid="vista-project" onPointerEnter={hover} onPointerMove={hover} onPointerLeave={leave}'
               ' onFocus={focus} onBlur={() => { if (!pinned) setOpen(false); }} onClick={tap}>')


def patch_story_cards(work: Path) -> None:
    """Try-out (Dipesh, 20 Dec 2026): "show visual work as soon as possible while keeping a character".
    Each paragraph that names case studies is followed, in the same entry, by their cards (image, name,
    line), tilted like the old hover popup; the names in the text still open the study, but without the
    popup, which showed the same card. The story lines sit closer together (patches/story-cards.css)."""
    rel = "src/components/Vista.tsx"
    mindefy = '<StoryCards names={["YourHour", "JEGO", "EarlyFoods", "Repos Pay", "Aatmnirbhar"]} />'
    taskus = '<StoryCards names={["TaskGPT", "Maestro", "EvaluateUs", "LevelUp"]} />'

    def fix(t: str) -> str:
        t = replace_once(t, "const footerCases = cards.filter((card) => !HIDDEN_FROM_FOOTER.has(card.name));\n",
                         "const footerCases = cards.filter((card) => !HIDDEN_FROM_FOOTER.has(card.name));\n" + STORY_CARDS, rel)
        t = replace_once(t, "that ended up on Indian-made goods.</p>\n",
                         "that ended up on Indian-made goods.</p>\n              " + mindefy + "\n", rel)
        t = replace_once(t, "each fell by 20%.</p>\n",
                         "each fell by 20%.</p>\n              " + taskus + "\n", rel)
        return _swap(t, STORY_HOVER, ' data-testid="vista-project">', lambda s: "onClick={tap}" not in s, rel)
    _edit(work / rel, fix)
    _append_css(work, "story-cards.css")


def patch_lightbox(work: Path) -> None:
    """Phones: a case study image opens full screen, with pinch and double-tap zoom, drag to pan
    and a close button at the top right (patches/ZoomImage.tsx, patches/lightbox.css)."""
    (work / "src/components/ZoomImage.tsx").write_text((HERE / "patches/ZoomImage.tsx").read_text())
    rel = "src/components/CaseStudy.tsx"

    def fix(t: str) -> str:
        t = replace_once(t, 'import { SiteHeader } from "./SiteHeader";\n',
                         'import { SiteHeader } from "./SiteHeader";\nimport { ZoomImage } from "./ZoomImage";\n', rel)
        t = replace_once(
            t,
            '{image && <div className="case-lightbox-scroll"><img src={image.src} alt={image.alt} width={image.width} height={image.height} /></div>}',
            '{image && <ZoomImage key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height} />}', rel)
        # Closing hands focus back to the button that opened the image (Radix had nothing to return to).
        t = replace_once(t, "const [image, setImage] = useState<Figure | null>(null);\n",
                         "const [image, setImage] = useState<Figure | null>(null);\n  const opener = useRef<HTMLElement | null>(null);\n", rel)
        t = replace_once(t, "onClick={() => setImage(item)}",
                         "onClick={(event) => { opener.current = event.currentTarget; setImage(item); }}", rel)
        return replace_once(t, '<DialogContent className="case-lightbox">',
                            '<DialogContent className="case-lightbox" onCloseAutoFocus={(event) => { event.preventDefault(); opener.current?.focus(); }}>', rel)
    _edit(work / rel, fix)
    _append_css(work, "lightbox.css")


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
    ("water sound", patch_water),
    ("copy fixes", patch_copy),
    ("reveal speed", patch_reveal),
    ("footer layout", patch_footer_layout),
    ("about footer", patch_about_footer),
    ("copy buttons", patch_copy_buttons),
    ("mail in a new tab", patch_mail_tabs),
    ("story wash", patch_story),
    ("site footer", patch_site_footer),
    ("phone header", patch_phone_header),
    ("hand font", patch_hand_font),
    ("about edits", patch_about_edits),
    ("story tweaks", patch_story_tweaks),
    ("story cards", patch_story_cards),
    ("lightbox", patch_lightbox),
    ("back to top", patch_back_to_top),
    ("footer home", patch_footer_home),
    ("footer order", patch_footer_order),
    ("type scale", patch_type),
]


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    work = Path(sys.argv[1]).resolve()
    if work == (HERE / "app").resolve():
        sys.exit("refusing to patch docs/lovable/app itself: patch a copy")
    for line in apply_all(work):
        print("patched:", line)
