import json, re, shutil, sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import patch

EM = "—"


def work_copy(tmp: Path, files: dict[str, str]) -> Path:
    for rel, text in files.items():
        p = tmp / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)
    return tmp


class PathsTest(unittest.TestCase):
    def test_asset_urls_rewritten(self):
        with tempfile.TemporaryDirectory() as t:
            w = work_copy(Path(t), {
                "src/assets/scene-river-still.webp.asset.json": json.dumps({"url": "/__l5e/assets-v1/abc/scene-river-still.webp", "original_filename": "scene-river-still.webp", "size": 1}),
                "src/lib/portfolio.ts": '"image": "/__l5e/assets-v1/a3/maestro-brief-1.webp",'})
            patch.rewrite_asset_urls(w)
            self.assertEqual(json.loads((w / "src/assets/scene-river-still.webp.asset.json").read_text())["url"], "/assets/lovable/scene-river-still.webp")
            self.assertEqual((w / "src/lib/portfolio.ts").read_text(), '"image": "/assets/lovable/maestro-brief-1.webp",')

    def test_absolute_site_links_relative(self):
        with tempfile.TemporaryDirectory() as t:
            w = work_copy(Path(t), {
                "src/lib/case-levelup.ts": '"src": "https://dipeshgurav.com/assets/levelup-dashboard-1.jpg", "href": "https://dipeshgurav.com/case-jego"',
                "src/components/SiteHeader.tsx": '<a href="https://dipeshgurav.com/dipesh-gurav-cv.pdf">',
                "src/routes/case-maestro.tsx": '{ property: "og:image", content: "https://dipeshgurav.com/assets/maestro-hero-poster.webp" },'})
            patch.relative_site_links(w)
            self.assertEqual((w / "src/lib/case-levelup.ts").read_text(), '"src": "/assets/levelup-dashboard-1.jpg", "href": "/case-jego"')
            self.assertEqual((w / "src/components/SiteHeader.tsx").read_text(), '<a href="/dipesh-gurav-cv.pdf">')
            self.assertIn("https://dipeshgurav.com/assets/maestro-hero-poster.webp", (w / "src/routes/case-maestro.tsx").read_text())


class TextTest(unittest.TestCase):
    def test_spacing_glitches(self):
        with tempfile.TemporaryDirectory() as t:
            w = work_copy(Path(t), {"src/lib/case-x.ts": '"a timed challenge . Agents", "on Behance , under", "04 AuthorAI ( TaskScribe )", "09 BCP (Business Continuity Plan )", "wins something ."'})
            patch.fix_spacing(w)
            self.assertEqual((w / "src/lib/case-x.ts").read_text(), '"a timed challenge. Agents", "on Behance, under", "04 AuthorAI (TaskScribe)", "09 BCP (Business Continuity Plan)", "wins something."')

    def test_year_range_dash(self):
        with tempfile.TemporaryDirectory() as t:
            w = work_copy(Path(t), {"src/lib/portfolio.ts": f'"dates": "2021 {EM} 2026",'})
            patch.fix_year_ranges(w)
            self.assertEqual((w / "src/lib/portfolio.ts").read_text(), '"dates": "2021–2026",')

    def test_emdash_table_applied_and_none_left(self):
        with tempfile.TemporaryDirectory() as t:
            w = work_copy(Path(t), {
                "src/routes/a.tsx": f'title: "Dipesh Gurav {EM} Lead Product Designer"',
                "src/lib/b.ts": f'"caption": "The brief {EM} all inside Chat."'})
            table = [{"file": "src/routes/a.tsx", "old": f"Dipesh Gurav {EM} Lead", "new": "Dipesh Gurav, Lead"},
                     {"file": "src/lib/b.ts", "old": f"brief {EM} all", "new": "brief, all"}]
            patch.apply_emdash_table(w, table)
            patch.assert_no_emdash(w)
            self.assertEqual((w / "src/routes/a.tsx").read_text(), 'title: "Dipesh Gurav, Lead Product Designer"')

    def test_leftover_emdash_reported_with_file_and_line(self):
        with tempfile.TemporaryDirectory() as t:
            w = work_copy(Path(t), {"src/lib/b.ts": f'ok\n"x {EM} y"\n', "src/lib/c.ts": f"// a comment {EM} is fine\n",
                                    "src/components/ui/d.tsx": f"{EM}", "src/routes/README.md": f"{EM}"})
            with self.assertRaises(patch.PatchError) as e:
                patch.assert_no_emdash(w)
            self.assertIn("src/lib/b.ts:2", str(e.exception))
            self.assertNotIn("c.ts", str(e.exception))

    def test_missing_anchor_raises(self):
        with self.assertRaises(patch.PatchError) as e:
            patch.replace_once("abc", "zzz", "y", "f.ts")
        self.assertIn("f.ts", str(e.exception))

    def test_replace_once_already_applied_is_noop(self):
        self.assertEqual(patch.replace_once("say y", "zzz", "y", "f.ts"), "say y")


class AllTest(unittest.TestCase):
    def test_idempotent_on_real_app(self):
        app = Path(__file__).resolve().parent / "app"
        with tempfile.TemporaryDirectory() as t:
            w = Path(t) / "w"
            shutil.copytree(app, w)
            patch.apply_all(w)
            first = {p: p.read_bytes() for p in w.rglob("*") if p.is_file()}
            patch.apply_all(w)
            second = {p: p.read_bytes() for p in w.rglob("*") if p.is_file()}
            self.assertEqual(first, second)


class TaskgptAndMotionTest(unittest.TestCase):
    def patched_copy(self, tmp):
        w = Path(tmp) / "w"
        shutil.copytree(Path(__file__).resolve().parent / "app", w)
        patch.patch_taskgpt_links(w)
        patch.patch_motion_toggle(w)
        return w

    def test_taskgpt_link_block(self):
        with tempfile.TemporaryDirectory() as t:
            w = self.patched_copy(t)
            self.assertIn('| { kind: "link"; text: string; href: string }', (w / "src/lib/maestro.ts").read_text())
            cs = (w / "src/components/CaseStudy.tsx").read_text()
            self.assertIn('case "link": return <p className="case-own-page" key={index}><a href={item.href}>', cs)
            src = (w / "src/lib/case-taskgpt-full.ts").read_text()
            self.assertEqual(src.count('"text": "Read this as its own case study"'), 17)
            for href in ["document-search", "home", "reports", "authorai", "observability", "assistai", "agentic-ai",
                         "chatbotify", "bcp", "knowledgebase", "dashboard", "translatebuddy", "shield", "shield-copilot",
                         "deepfake-detection", "productivity-tracker"]:
                self.assertIn(f'"href": "/case-taskgpt-{href}"', src)
            self.assertEqual(src.count('"href": "/case-taskgpt-authorai"'), 2)
            # first block of the Document Search section, right after the TranslateBuddy heading
            self.assertRegex(src, r'"id": "document-search",\s*"title": "[^"]*",\s*"blocks": \[\s*\{ "kind": "link", "text": "Read this as its own case study", "href": "/case-taskgpt-document-search" \}')
            self.assertRegex(src, r'"id": "translatebuddy"\s*\},\s*\{ "kind": "link", "text": "Read this as its own case study", "href": "/case-taskgpt-translatebuddy" \}')

    def test_motion_toggle_patch(self):
        with tempfile.TemporaryDirectory() as t:
            w = self.patched_copy(t)
            ws = (w / "src/components/WaterSound.tsx").read_text()
            self.assertIn('import { MotionToggle } from "./MotionToggle";', ws)
            self.assertIn("<><MotionToggle />", ws)
            mt = (w / "src/components/MotionToggle.tsx").read_text()
            self.assertIn('sessionStorage.getItem("motion")', mt)
            self.assertIn("document.documentElement.dataset.motion", mt)
            self.assertIn("aria-pressed", mt)
            # Gentle wheel glide (Dipesh, 20 Dec 2026), started with the Motion button on every page.
            self.assertIn('import { startGlide } from "./glide";', mt)
            self.assertIn("startGlide();", mt)
            glide = (w / "src/components/glide.ts").read_text()
            self.assertIn('dataset.motion === "off"', glide)  # the Motion button turns it off
            self.assertIn("(prefers-reduced-motion: reduce)", glide)
            self.assertIn("passive: false", glide)
            # Step scrolling try-out (Dipesh, 20 Dec 2026): homepage only, one section per gesture.
            self.assertIn('import { startStepScroll } from "./step-scroll";', mt)
            self.assertIn("startStepScroll();", mt)
            step = (w / "src/components/step-scroll.ts").read_text()
            self.assertIn('dataset.motion === "off"', step)
            self.assertIn("(prefers-reduced-motion: reduce)", step)
            self.assertIn(".vista-story", step)
            self.assertIn("capture: true", step)
            css = (w / "src/styles.css").read_text()
            self.assertIn('html[data-motion="off"]', css)
            self.assertIn("animation-play-state: paused", css)
            self.assertIn(".case-own-page", css)

    def test_task3_idempotent(self):
        with tempfile.TemporaryDirectory() as t:
            w = self.patched_copy(t)
            before = {q: q.read_bytes() for q in w.rglob("*") if q.is_file()}
            patch.patch_taskgpt_links(w)
            patch.patch_motion_toggle(w)
            self.assertEqual(before, {q: q.read_bytes() for q in w.rglob("*") if q.is_file()})


class ViteConfigTest(unittest.TestCase):
    def test_assets_dir_is_lovable(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = Path(tmp)
            shutil.copy(Path(__file__).resolve().parent / "app/vite.config.ts", w / "vite.config.ts")
            patch.patch_vite_config(w)
            patch.patch_vite_config(w)
            text = (w / "vite.config.ts").read_text()
            self.assertEqual(text.count('vite: { build: { assetsDir: "_lovable" } },'), 1)
            self.assertIn('export default defineConfig({\n  vite: { build: { assetsDir: "_lovable" } },', text)


class ContactAnchorTest(unittest.TestCase):
    def test_contact_anchor_on_footer_and_home(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = Path(tmp) / "w"
            shutil.copytree(Path(__file__).resolve().parent / "app/src", w / "src")
            patch.patch_contact_anchor(w)
            patch.patch_contact_anchor(w)
            foot = (w / "src/components/PageFooter.tsx").read_text()
            self.assertEqual(foot.count('<div className="case-footer-contact" id="contact">'), 1)
            vista = (w / "src/components/Vista.tsx").read_text()
            self.assertEqual(vista.count('<section id="contact" className="vista-contact reveal"'), 1)
            self.assertIn(("contact anchor", patch.patch_contact_anchor), patch.EXTRA_STEPS)


class LabelInNameTest(unittest.TestCase):
    def test_button_names_start_with_visible_text(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = Path(tmp) / "w"
            shutil.copytree(Path(__file__).resolve().parent / "app/src", w / "src")
            patch.patch_label_in_name(w)
            patch.patch_label_in_name(w)
            cs = (w / "src/components/CaseStudy.tsx").read_text()
            self.assertEqual(cs.count('aria-label={`View full size: ${item.caption || item.alt}`}'), 1)
            self.assertEqual(cs.count('aria-label={`Watch the walkthrough: ${name}`}'), 1)
            self.assertNotIn("Expand image:", cs)
            self.assertIn(("label in name", patch.patch_label_in_name), patch.EXTRA_STEPS)


class ParkedTest(unittest.TestCase):
    def test_parked_cases_left_out_of_next_links_and_preload(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = Path(tmp) / "w"
            shutil.copytree(Path(__file__).resolve().parent / "app/src", w / "src")
            patch.patch_parked(w)
            patch.patch_parked(w)
            parked = (w / "src/lib/parked.ts").read_text()
            for href in ["/case-job-desk", "/case-pattern-desk", "/case-job-app-assistant"]:
                self.assertIn(f'"{href}"', parked)
            cs = (w / "src/components/CaseStudy.tsx").read_text()
            self.assertEqual(cs.count('const cards = experience.flatMap((group) => group.cards).filter((card) => !PARKED.has(card.href));'), 1)
            self.assertEqual(cs.count('import { PARKED } from "@/lib/parked";'), 1)
            vista = (w / "src/components/Vista.tsx").read_text()
            self.assertEqual(vista.count('const cards: readonly Card[] = experience.flatMap((group) => group.cards).filter((card) => !PARKED.has(card.href));'), 1)
            self.assertEqual(vista.count('import { PARKED } from "@/lib/parked";'), 1)
            self.assertIn(("parked cases", patch.patch_parked), patch.EXTRA_STEPS)
            for slug in ["job-desk", "pattern-desk", "job-app-assistant"]:
                self.assertFalse((w / f"src/routes/case-{slug}.tsx").exists(), slug)
                self.assertFalse((w / f"src/lib/case-{slug}.ts").exists(), slug)
            port = (w / "src/lib/portfolio.ts").read_text()
            for slug in ["job-desk", "pattern-desk", "job-app-assistant"]:
                self.assertNotIn(f'"href": "/case-{slug}"', port, slug)
            self.assertIn('"href": "/case-repos-pay"', port)
            # the router plugin regenerates the route tree without them
            self.assertFalse((w / "src/routeTree.gen.ts").exists())


class FontsTest(unittest.TestCase):
    def test_fonts_self_hosted(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = Path(tmp) / "w"
            shutil.copytree(Path(__file__).resolve().parent / "app/src", w / "src")
            patch.patch_fonts(w)
            patch.patch_fonts(w)
            root = (w / "src/routes/__root.tsx").read_text()
            self.assertNotIn("fonts.googleapis.com", root)
            self.assertNotIn("fonts.gstatic.com", root)
            for n in ("patrick-hand", "courier-prime"):
                self.assertEqual(root.count(f'{{ rel: "preload", href: "/assets/lovable/fonts/{n}-400-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" }},'), 1)
            css = (w / "src/styles.css").read_text()
            for fam in ("Caveat", "Courier Prime", "Reenie Beanie", "Londrina Sketch"):
                self.assertIn(f"font-family: '{fam}';", css)
            self.assertEqual(css.count("/assets/lovable/fonts/caveat-400-latin.woff2"), 2)  # weights 400 and 500
            self.assertNotIn("gstatic", css)
            for n in ("reenie-beanie", "caveat"):  # Reenie Beanie only on the homepage (patch_story); Caveat retired
                self.assertNotIn(f'fonts/{n}-400-latin.woff2", as: "font"', root)
            self.assertIn(("self-hosted fonts", patch.patch_fonts), patch.EXTRA_STEPS)

    def test_every_font_file_in_the_css_is_in_the_repo(self):
        import re
        here = Path(__file__).resolve().parent
        names = set(re.findall(r"/assets/lovable/fonts/([a-z0-9-]+\.woff2)", (here / "patches/fonts.css").read_text()))
        self.assertEqual(len(names), 10)  # 8 Lovable files + 2 Patrick Hand (the homepage story)
        for n in names:
            self.assertEqual((here.parent.parent / "assets/lovable/fonts" / n).read_bytes()[:4], b"wOF2", n)


class RouteHeadsTest(unittest.TestCase):
    SLUGS = "levelup evaluateus taskgpt-full yourhour jego earlyfoods repos-pay aatmnirbhar".split()

    def test_case_heads_are_literal_so_text_leaves_the_main_script(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = Path(tmp) / "w"
            shutil.copytree(Path(__file__).resolve().parent / "app", w, ignore=shutil.ignore_patterns("node_modules"))
            patch.apply_all(w)
            for slug in self.SLUGS:
                route = (w / f"src/routes/case-{slug}.tsx").read_text()
                head = route[route.index("head:"):route.index("component:")]
                self.assertNotRegex(head, r"\bstudy\.", slug)
                study = patch._study_json(w / f"src/lib/case-{slug}.ts")
                self.assertIn("{ title: " + json.dumps(study["name"] + " case study | Dipesh Gurav") + " }", head, slug)
                self.assertIn('{ name: "description", content: ' + json.dumps(study["subtitle"] if study.get("subtitle") is not None else study["intro"]) + " }", head, slug)
                self.assertIn("component: () => <CaseStudy content={study} />", route, slug)
            self.assertIn(("literal case heads", patch.patch_route_heads), patch.EXTRA_STEPS)

    def test_unknown_head_template_stops_the_build(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = Path(tmp) / "w"
            shutil.copytree(Path(__file__).resolve().parent / "app/src", w / "src")
            r = w / "src/routes/case-jego.tsx"
            r.write_text(r.read_text().replace("study.subtitle ?? study.intro", "study.tagline", 1))
            with self.assertRaises(patch.PatchError):
                patch.patch_route_heads(w)


class FaviconTest(unittest.TestCase):
    def test_every_page_uses_the_dg_favicon(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = Path(tmp) / "w"
            shutil.copytree(Path(__file__).resolve().parent / "app/src", w / "src")
            patch.patch_favicon(w)
            patch.patch_favicon(w)
            root = (w / "src/routes/__root.tsx").read_text()
            self.assertEqual(root.count('{ rel: "icon", href: "/assets/favicon.svg", type: "image/svg+xml" },'), 1)
            self.assertNotIn('href: "/favicon.svg"', root)
            self.assertIn(("dg favicon", patch.patch_favicon), patch.EXTRA_STEPS)


class FooterArtTest(unittest.TestCase):
    def test_case_footer_painting_shows(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = Path(tmp) / "w"
            shutil.copytree(Path(__file__).resolve().parent / "app/src", w / "src")
            patch.patch_footer_art(w)
            patch.patch_footer_art(w)
            css = (w / "src/styles.css").read_text()
            extra = (Path(__file__).resolve().parent / "patches/footer-art.css").read_text()
            self.assertEqual(css.count(extra), 1)
            # the override comes after Lovable's own rules, so it wins
            self.assertGreater(css.index(extra), css.index(".case-ending-art {"))
            self.assertIn(".case-ending-art { opacity: 1;", extra)
            self.assertIn(("footer art", patch.patch_footer_art), patch.EXTRA_STEPS)


def _src_copy(tmp):
    w = Path(tmp) / "w"
    shutil.copytree(Path(__file__).resolve().parent / "app/src", w / "src")
    return w


class MotionOffEntranceTest(unittest.TestCase):
    """With Motion off, one-time entrance animations show their end state instead of freezing on frame one."""
    ENTRANCES = {"letter-in", "underline-draw", "case-arrive"}

    def test_lovable_one_time_animations_are_the_known_three(self):
        import re
        css = (Path(__file__).resolve().parent / "app/src/styles.css").read_text()
        names = set()
        for decl in re.findall(r"animation:\s*([^;}]+)", css):
            if "infinite" in decl or decl.strip().startswith("none"):
                continue
            names.add(decl.split()[0])
        # A new entrance animation from Lovable must be added to motion.css too.
        self.assertEqual(names, self.ENTRANCES)

    def test_entrances_skip_to_the_end_when_motion_is_off(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_motion_toggle(w)
            css = (w / "src/styles.css").read_text()
            for sel in ('html[data-motion="off"] .case-intro h1', 'html[data-motion="off"] .vista-letter', 'html[data-motion="off"] .vista-link'):
                self.assertIn(sel, css)
            self.assertIn("{ animation: none !important; }", css)


class WaterSoundTest(unittest.TestCase):
    def test_volume_runs_from_15_to_30_percent(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_water(w)
            patch.patch_water(w)
            vol = (w / "src/components/water-volume.ts").read_text()
            self.assertIn("const FAR = 0.15;", vol)
            self.assertIn("const NEAR = 0.3;", vol)
            test = (w / "src/test/water-volume.test.ts").read_text()
            self.assertNotIn("0.25", test)
            self.assertNotIn("0.4)", test)
            self.assertIn(("water sound", patch.patch_water), patch.EXTRA_STEPS)

    def test_stream_layer_added(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_water(w)
            patch.patch_water(w)
            ws = (w / "src/components/WaterSound.tsx").read_text()
            self.assertEqual(ws.count('import { fillStream } from "./water-stream";'), 1)
            self.assertEqual(ws.count("stream.start();"), 1)
            self.assertIn("window.requestIdleCallback(addStream", ws)  # never in the page-load path
            self.assertTrue((w / "src/components/water-stream.ts").exists())

    def test_stream_sound_is_a_seamless_wandering_gurgle(self):
        import subprocess
        here = Path(__file__).resolve().parent
        tmp = tempfile.mkdtemp()
        mts = Path(tmp) / "water-stream.mts"  # .mts: node reads it as an ES module wherever it sits
        mts.write_text((here / "patches/water-stream.ts").read_text())
        script = (
            f'import {{ fillStream }} from "{mts}";'
            "const sr = 48000, n = sr * 6; const s = new Float32Array(n); fillStream(s, sr);"
            "let e = 0, peak = 0; for (const v of s) { e += v * v; peak = Math.max(peak, Math.abs(v)); }"
            "const f = []; for (let o = 0; o + 2400 < n; o += 2400) { let z = 0; for (let i = o + 1; i < o + 2400; i++) if ((s[i-1] < 0) !== (s[i] < 0)) z++; f.push(z * 10); }"
            "f.sort((a, b) => a - b);"
            "let worstJoin = 0; for (let run = 0; run < 5; run++) { const t = new Float32Array(n); fillStream(t, sr);"
            " let step = 0; for (let i = 1; i < n; i++) step = Math.max(step, Math.abs(t[i] - t[i-1]));"
            " worstJoin = Math.max(worstJoin, Math.abs(t[n-1] - t[0]) / step); }"
            "console.log(JSON.stringify({ finite: s.every(Number.isFinite), rms: Math.sqrt(e / n), peak, seam: worstJoin, lo: f[Math.floor(f.length * .1)], hi: f[Math.floor(f.length * .9)] }));"
        )
        out = subprocess.run(["node", "--input-type=module", "-e", script], capture_output=True, text=True, check=True).stdout
        shutil.rmtree(tmp)
        r = json.loads(out.strip().splitlines()[-1])
        self.assertTrue(r["finite"])
        self.assertAlmostEqual(r["rms"], 0.05, delta=0.002)  # random noise: the seam blend moves it about 1%
        self.assertLess(r["peak"], 0.9)
        self.assertLessEqual(r["seam"], 1.0)     # the loop joins without a click: no bigger a step than any inside the sound
        self.assertGreater(r["hi"] - r["lo"], 300)  # the pitch wanders: a gurgle, not a hiss


class TablesTest(unittest.TestCase):
    """Lovable flattened tables into lists with " — " between cells; they become real tables again."""

    def _study(self, w, name):
        return patch._study_json(w / "src/lib" / name)

    def test_flattened_lists_become_tables(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.tables_from_lists(w)
            patch.tables_from_lists(w)
            lu = self._study(w, "case-levelup.ts")
            tables = [b for s in lu["sections"] for b in s["blocks"] if b["kind"] == "table"]
            self.assertEqual(len(tables), 1)
            self.assertEqual(tables[0]["head"], ["Version", "What it was", "What changed"])
            self.assertEqual([r[0] for r in tables[0]["rows"]], ["1.1", "1.2", "1.3"])
            tg = self._study(w, "case-taskgpt-full.ts")
            shapes = [(len(b["head"]), len(b["rows"])) for s in tg["sections"] for b in s["blocks"] if b["kind"] == "table"]
            self.assertEqual(shapes, [(3, 8), (3, 3), (4, 3), (3, 8), (2, 4), (5, 7)])
            for s in tg["sections"]:
                for b in s["blocks"]:
                    if b["kind"] == "list":
                        self.assertFalse(any(" — " in i for i in b["items"]), b["items"][0])

    def test_prose_lists_stay_lists(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            f = w / "src/lib/case-levelup.ts"
            t = f.read_text()
            m = patch._STUDY_MARK
            study = json.loads(t[t.index(m) + len(m):].strip().rstrip(";"))
            study["sections"][0]["blocks"].append({"kind": "list", "ordered": False, "items": ["One — two", "Three — four — five"]})
            f.write_text(t[:t.index(m) + len(m)] + json.dumps(study, indent=2, ensure_ascii=False) + ";\n")
            patch.tables_from_lists(w)
            blocks = self._study(w, "case-levelup.ts")["sections"][0]["blocks"]
            self.assertEqual(blocks[-1]["kind"], "list")  # uneven cells: not a table

    def test_renderer_draws_tables(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.tables_from_lists(w)
            patch.tables_from_lists(w)
            types = (w / "src/lib/maestro.ts").read_text()
            self.assertEqual(types.count('| { kind: "table"; head: string[]; rows: string[][] }'), 1)
            cs = (w / "src/components/CaseStudy.tsx").read_text()
            self.assertEqual(cs.count('case "table":'), 1)
            self.assertIn('<th scope="col"', cs)
            self.assertIn('<th scope="row"', cs)
            self.assertIn("tabIndex={0}", cs)  # a table that scrolls sideways can be reached by keyboard
            css = (w / "src/styles.css").read_text()
            self.assertEqual(css.count((Path(__file__).resolve().parent / "patches/tables.css").read_text()), 1)


class CopyFixesTest(unittest.TestCase):
    def test_copy_fixes(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_copy(w)
            patch.patch_copy(w)
            about = (w / "src/lib/about.ts").read_text()
            self.assertNotIn("more accurate assessments", about)  # rule 2: the 17% is campaign knowledge
            self.assertIn("17% more accurate campaign knowledge", about)
            for rel in ("src/components/PageFooter.tsx", "src/components/Vista.tsx"):
                text = (w / rel).read_text()
                self.assertNotIn(">+44 7352673152<", text, rel)
                self.assertIn(">+44 7352 673152<", text, rel)  # spaced as on the CV
                self.assertIn('href="tel:+447352673152"', text, rel)
            self.assertIn(("copy fixes", patch.patch_copy), patch.EXTRA_STEPS)


class RevealSpeedTest(unittest.TestCase):
    """Titles and underlines appear at once; the footer painting is ready before the visitor gets there."""
    def test_reveal_speed(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_reveal(w)
            patch.patch_reveal(w)
            vista = (w / "src/components/Vista.tsx").read_text()
            self.assertEqual(vista.count('item.classList.add("is-in", "is-seen")'), 1)  # already on screen: left as it is
            cs = (w / "src/components/CaseStudy.tsx").read_text()
            self.assertIn('className="case-ending-art" src={river.url} alt="" width={1536} height={2752} loading="eager" fetchPriority="low" decoding="async"', cs)
            css = (w / "src/styles.css").read_text()
            extra = (Path(__file__).resolve().parent / "patches/reveal.css").read_text()
            self.assertEqual(css.count(extra), 1)
            self.assertIn("@keyframes case-rise", extra)
            self.assertNotIn("opacity", extra[extra.index("@keyframes case-rise"):].split("}")[0] + "}")  # the title never starts hidden
            self.assertIn(("reveal speed", patch.patch_reveal), patch.EXTRA_STEPS)


class FooterLayoutTest(unittest.TestCase):
    def _menu(self, text):
        start = text.index("Menu</h2>")
        return text[start:text.index("</nav>", start)]

    def test_footer_layout(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_contact_anchor(w)
            patch.patch_footer_layout(w)
            patch.patch_footer_layout(w)
            for rel in ("src/components/PageFooter.tsx", "src/components/Vista.tsx"):
                text = (w / rel).read_text()
                self.assertNotIn("GOOD THINGS START WITH A CONVERSATION", text, rel)
                self.assertEqual(text.count("Back to top ↑"), 1, rel)
                self.assertIn("Back to top ↑", self._menu(text), rel)  # the last link in the Menu column
            css = (w / "src/styles.css").read_text()
            extra = (Path(__file__).resolve().parent / "patches/footer-layout.css").read_text()
            self.assertEqual(css.count(extra), 1)
            self.assertRegex(extra, r"\.vista-footer::before \{[^}]*backdrop-filter: blur")  # the painting's streaks soften behind the footer
            self.assertIn(("footer layout", patch.patch_footer_layout), patch.EXTRA_STEPS)


class TypeScaleTest(unittest.TestCase):
    def test_font_sizes_in_rem(self):
        import re
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_type(w)
            patch.patch_type(w)
            css = (w / "src/styles.css").read_text()
            for decl in re.findall(r"(?<![-\w])font(?:-size)?:\s*([^;}]+)", css):
                self.assertNotRegex(decl, r"\d(?:\.\d+)?px", decl)
            extra = (Path(__file__).resolve().parent / "patches/type.css").read_text()
            self.assertEqual(css.count(extra), 1)
            self.assertIn("html { font-size: clamp(100%, 0.8393rem + 0.1786vw, 112.5%); }", extra)
            self.assertIn(("type scale", patch.patch_type), patch.EXTRA_STEPS)

    def test_px_to_rem(self):
        self.assertEqual(patch.px_to_rem("12px/1.6 var(--font-label)"), "0.75rem/1.6 var(--font-label)")
        self.assertEqual(patch.px_to_rem("clamp(38px, 4cqw, 50px)/1 var(--font-hand)"), "clamp(2.375rem, 4cqw, 3.125rem)/1 var(--font-hand)")
        self.assertEqual(patch.px_to_rem("600 13px/1.4 x"), "600 0.8125rem/1.4 x")

    def test_patch_css_already_in_rem(self):
        """Our own CSS is written in rem, so a second build recognises it after the type step."""
        import re
        for f in (Path(__file__).resolve().parent / "patches").glob("*.css"):
            text = f.read_text()
            self.assertEqual(patch._FONT_DECL.sub(lambda m: m.group(1) + patch.px_to_rem(m.group(2)), text), text, f.name)


class AboutFooterTest(unittest.TestCase):
    def test_about_footer_like_case_studies(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_about_footer(w)
            patch.patch_about_footer(w)
            about = (w / "src/routes/about.tsx").read_text()
            self.assertEqual(about.count('<div className="case-ending about-ending">'), 1)
            self.assertEqual(about.count('className="case-ending-art"'), 1)
            # the painting fades in over About's own full-page painting, with no seam (Dipesh, 19 Dec 2026)
            self.assertIn('<div className="case-ending-stage" aria-hidden="true"><img className="case-ending-art"', about)
            extra = (Path(__file__).resolve().parent / "patches/about-footer.css").read_text()
            self.assertIn("mask-image: linear-gradient(to bottom, transparent", extra)
            self.assertIn(".about-ending { background: transparent; }", extra)
            # "Back to the story" kept 4.5:1 over About's painting at every width (it fell to 4.33 near 1024px).
            self.assertIn(".about-ending .case-next > a:first-child::before {", extra)
            self.assertIn("Back to the story", about)
            end = about.index('<div className="case-ending about-ending">')
            self.assertLess(end, about.index("<PageFooter"))  # the footer sits inside the painted ending
            css = (w / "src/styles.css").read_text()
            self.assertEqual(css.count((Path(__file__).resolve().parent / "patches/about-footer.css").read_text()), 1)
            self.assertIn(("about footer", patch.patch_about_footer), patch.EXTRA_STEPS)


class MailNewTabTest(unittest.TestCase):
    def test_mail_links_open_a_new_tab(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_copy(w)
            patch.patch_copy_buttons(w)
            patch.patch_mail_tabs(w)
            patch.patch_mail_tabs(w)
            for rel, cls in (("src/components/PageFooter.tsx", "case-email"), ("src/components/Vista.tsx", "contact-email")):
                text = (w / rel).read_text()
                self.assertIn(f'<a className="{cls}" href="mailto:contact@dipeshgurav.com" target="_blank" rel="noreferrer">contact@dipeshgurav.com</a>', text, rel)
            header = (w / "src/components/SiteHeader.tsx").read_text()
            self.assertIn('<a href="mailto:contact@dipeshgurav.com" target="_blank" rel="noreferrer">Let’s talk', header)
            self.assertEqual(header.count('target="_blank" rel="noreferrer">Let’s talk'), 1)
            for rel, cls in (("src/components/PageFooter.tsx", "case-hello"), ("src/components/Vista.tsx", "contact-cta")):
                text = (w / rel).read_text()
                self.assertIn(f'<a className="{cls}" href="mailto:contact@dipeshgurav.com" target="_blank" rel="noreferrer">', text, rel)
            self.assertIn(("mail in a new tab", patch.patch_mail_tabs), patch.EXTRA_STEPS)


class CopyButtonTest(unittest.TestCase):
    def test_copy_buttons_before_email_and_phone(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_copy(w)  # the phone is spaced first
            patch.patch_copy_buttons(w)
            patch.patch_copy_buttons(w)
            self.assertTrue((w / "src/components/CopyButton.tsx").exists())
            for rel in ("src/components/PageFooter.tsx", "src/components/Vista.tsx"):
                text = (w / rel).read_text()
                self.assertEqual(text.count('import { CopyButton } from "./CopyButton";'), 1, rel)
                self.assertEqual(text.count('<CopyButton value="contact@dipeshgurav.com" label="email address" />'), 1, rel)
                self.assertEqual(text.count('<CopyButton value="+44 7352 673152" label="phone number" />'), 1, rel)
                # the button comes before its link
                self.assertLess(text.index('<CopyButton value="contact@dipeshgurav.com"'), text.index('>contact@dipeshgurav.com</a>'), rel)
            comp = (w / "src/components/CopyButton.tsx").read_text()
            self.assertIn("navigator.clipboard", comp)
            self.assertIn('role="status"', comp)  # "Copied" is announced
            self.assertIn("Copied", comp)
            css = (Path(__file__).resolve().parent / "patches/copy.css").read_text()
            self.assertRegex(css, r"\.copy-button \{[^}]*border: 0;")  # no border (Dipesh, 19 Dec 2026)
            self.assertIn(("copy buttons", patch.patch_copy_buttons), patch.EXTRA_STEPS)


class StoryWashTest(unittest.TestCase):
    def test_story_wash_css(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_story(w)
            patch.patch_story(w)
            css = (w / "src/styles.css").read_text()
            extra = (Path(__file__).resolve().parent / "patches/story.css").read_text()
            self.assertEqual(css.count(extra), 1)
            self.assertIn(".vista-story::before", extra)
            self.assertIn("font-style: normal", extra)  # no slant faked on a font without an italic
            self.assertNotIn("font-family", extra)  # Patrick Hand comes from --font-hand-body now (hand.css)
            self.assertNotIn("* 0.8", extra)  # the size match is the font's size-adjust
            index = (w / "src/routes/index.tsx").read_text()
            self.assertEqual(index.count('href: "/assets/lovable/fonts/reenie-beanie-400-latin.woff2", as: "font"'), 1)  # the hero line, homepage only
            fonts = (Path(__file__).resolve().parent / "patches/fonts.css").read_text()
            self.assertIn("url(/assets/lovable/fonts/patrick-hand-400-latin.woff2)", fonts)
            self.assertTrue((Path(__file__).resolve().parents[2] / "assets/lovable/fonts/patrick-hand-400-latin.woff2").exists())
            self.assertIn(("story wash", patch.patch_story), patch.EXTRA_STEPS)


APP = Path(__file__).resolve().parent / "app"
PATCHES = Path(__file__).resolve().parent / "patches"


def _app_copy(tmp):
    w = Path(tmp) / "w"
    shutil.copytree(APP, w, ignore=shutil.ignore_patterns("node_modules"))
    return w


class SiteFooterTest(unittest.TestCase):
    """Case studies and About end with the homepage footer (Dipesh, 19 Dec 2026)."""

    def test_page_footer_is_the_homepage_footer(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _app_copy(tmp)
            patch.apply_all(w)
            foot = (w / "src/components/PageFooter.tsx").read_text()
            self.assertIn('<footer className="vista-footer">', foot)
            self.assertIn('<div className="vista-shore">', foot)
            for gone in ("case-footer", "case-hello", "case-email", "case-legals"):
                self.assertNotIn(gone, foot)
            contact = foot.index('<section id="contact" className="vista-contact"')
            cases = foot.index('className="footer-column footer-cases"')
            self.assertLess(contact, cases)  # contact first, as on the homepage (it leads on phones)
            self.assertLess(cases, foot.index('className="footer-column footer-menu"'))  # Case Studies, then Menu (20 Dec 2026)
            self.assertIn('<a className="contact-cta" href="mailto:contact@dipeshgurav.com" target="_blank" rel="noreferrer">', foot)
            self.assertEqual(foot.count("<CopyButton value="), 2)
            self.assertEqual(foot.count('className="contact-email"'), 2)
            self.assertNotIn("Football", foot)  # no football by "Say hi" (Dipesh, 19 Dec 2026)
            self.assertIn('<div className="footer-legals">', foot)
            self.assertIn("aria-current=", foot)
            self.assertEqual(foot.count("Back to top ↑"), 1)
            steps = [n for n, _ in patch.EXTRA_STEPS]
            self.assertIn(("site footer", patch.patch_site_footer), patch.EXTRA_STEPS)
            self.assertLess(steps.index("mail in a new tab"), steps.index("site footer"))

    def test_painting_sits_as_on_the_homepage(self):
        css = (PATCHES / "footer-art.css").read_text()
        self.assertIn(".case-ending-art { opacity: 1;", css)
        self.assertIn("container-type: inline-size", css)
        self.assertIn("--art-w: max(100cqw, 1100px)", css)
        self.assertIn("bottom: calc(var(--footer-h) - var(--art-w) * .4)", css)
        self.assertIn("left: calc((100cqw - var(--art-w)) * var(--art-shift, .2))", css)
        self.assertIn("--art-w: max(100cqw, 900px); --art-shift: .74;", css)
        self.assertNotIn("--pond", css)  # the light homepage wash, not the old dark tint


class PhoneHeaderTest(unittest.TestCase):
    """Phones: "DG" instead of the name, no arrows, one line or a Menu button (Dipesh, 19 Dec 2026)."""

    def test_initials_and_menu(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_phone_header(w)
            patch.patch_phone_header(w)
            hdr = (w / "src/components/SiteHeader.tsx").read_text()
            self.assertIn('<span className="wordmark-short">DG</span><span className="wordmark-full">Dipesh Gurav</span>', hdr)
            self.assertEqual(hdr.count('className="menu-toggle"'), 1)
            self.assertIn("aria-expanded={open}", hdr)
            self.assertIn('aria-controls="site-nav"', hdr)
            self.assertIn('<nav id="site-nav" aria-label="Main navigation"', hdr)
            css = (w / "src/styles.css").read_text()
            extra = (PATCHES / "header.css").read_text()
            self.assertEqual(css.count(extra), 1)
            self.assertIn(".shared-header nav svg { display: none; }", extra)
            # Phones show only About and Case Studies (Dipesh, 20 Dec 2026), so they fit one line at 320px
            # and the Menu button is no longer shown.
            phone = extra[extra.index("@media (max-width: 760px)"):]
            self.assertIn('.shared-header nav a[href$="dipesh-gurav-cv.pdf"], .shared-header nav a[href^="mailto:"] { display: none; }', phone)
            self.assertNotIn("@media (max-width: 399px)", extra)
            steps = [n for n, _ in patch.EXTRA_STEPS]
            self.assertIn(("phone header", patch.patch_phone_header), patch.EXTRA_STEPS)
            self.assertLess(steps.index("mail in a new tab"), steps.index("phone header"))
            self.assertLess(steps.index("phone header"), steps.index("type scale"))


class HandFontTest(unittest.TestCase):
    """Patrick Hand everywhere, except the homepage hero line (Dipesh, 19 Dec 2026)."""

    def test_both_hand_tokens_are_patrick_hand(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_hand_font(w)
            patch.patch_hand_font(w)
            css = (w / "src/styles.css").read_text()
            extra = (PATCHES / "hand.css").read_text()
            self.assertEqual(css.count(extra), 1)
            self.assertGreater(css.index(extra), css.index("--font-hand-body: "))
            self.assertIn('--font-hand: "Patrick Hand Display"', extra)
            self.assertIn('--font-hand-body: "Patrick Hand Body"', extra)
            self.assertIn('.balcony-line { font-family: "Reenie Beanie"', extra)
            self.assertIn(("hand font", patch.patch_hand_font), patch.EXTRA_STEPS)

    def test_size_matched_faces(self):
        import re
        fonts = (PATCHES / "fonts.css").read_text()
        for fam, adjust in (("Patrick Hand Display", "90%"), ("Patrick Hand Body", "80%")):
            faces = [f for f in re.findall(r"@font-face \{[^}]+\}", fonts) if f"font-family: '{fam}';" in f]
            self.assertEqual(len(faces), 2, fam)  # latin and latin-ext
            for f in faces:
                self.assertIn(f"size-adjust: {adjust};", f)
                self.assertIn("/assets/lovable/fonts/patrick-hand-400-latin", f)

    def test_output_check_wants_the_new_preloads(self):
        import check_output
        self.assertEqual(check_output.FONT_PRELOADS, ("patrick-hand-400-latin.woff2", "courier-prime-400-latin.woff2"))


class AboutEditsTest(unittest.TestCase):
    """About: no six beliefs, no Aatmnirbhar, founding designer, more skills (Dipesh, 19 Dec 2026)."""

    def test_about_sections_and_words(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            for _ in range(2):
                patch.patch_copy(w)
                patch.patch_about_edits(w)
            page = (w / "src/routes/about.tsx").read_text()
            text = (w / "src/lib/about.ts").read_text()
            self.assertNotIn("principles-title", page)
            self.assertNotIn("about-proud", page)
            self.assertNotIn("Aatmnirbhar", page)
            self.assertNotIn("ProjectLink", page)  # only the proud section used these
            self.assertNotIn("ArrowUpRight", page)
            self.assertNotIn("Indian-made goods", text)
            self.assertIn("For most of my career I have been a founding designer", text)
            self.assertNotIn("individual contributor", text)
            self.assertIn("their experience, the environment they are in and their state of mind", text)
            for skill in ("Claude Code", "Rapid Prototyping", "MoSCoW and STAR Techniques", "tvOS", "Autodesk 3ds Max",
                          "Adobe Creative Cloud (Illustrator, Photoshop, After Effects, Premiere Pro)", "Animation"):
                self.assertIn(f'"{skill}"', page, skill)
            # Taken out (Dipesh, 19 Dec 2026).
            for skill in ("Experimentation", "Multi-audience Platforms", "Motion", "Motion Design", "Cross-cultural", "Product Strategy"):
                self.assertNotIn(f'"{skill}"', page, skill)
            # Notable, in his words and his order (Dipesh, 19 Dec 2026); no Repos Pay line.
            notable = ("<ul><li>YourHour · 4.6★ · 1M+ downloads</li><li>300+ research sessions on YourHour</li>"
                       "<li>LevelUp at AWS Summit London 2025</li>"
                       "<li>TaskGPT Suite with around 35k active users across 14 countries</li>"
                       "<li>Built and scaled design systems</li>"
                       "<li>EarlyFoods problem discovery survey of 394 customers</li></ul>")
            self.assertEqual(page.count("<h2>Notable</h2>" + notable), 1)
            for gone in ("Repos Pay for Repos Energy", "AI enterprise suite", "of 400 customers"):
                self.assertNotIn(gone, page)
            # Skills: a full-width row, the ten most relevant always shown, the rest behind a button.
            self.assertEqual(page.count('<section className="about-skills-row" aria-labelledby="skills-title">'), 1)
            self.assertNotIn("<details", page)
            m = re.search(r"<SkillsList shown=\{10\} skills=\{(\[.*?\])\} />", page)
            self.assertIsNotNone(m)
            skills = json.loads(m.group(1))
            self.assertEqual(skills[:10], list(patch.SKILLS_FIRST))
            self.assertEqual(len(skills), 74)
            self.assertEqual(len(set(skills)), 74)
            self.assertEqual(page.count('import { SkillsList } from "@/components/SkillsList";'), 1)
            self.assertTrue((w / "src/components/SkillsList.tsx").exists())
            css = (w / "src/styles.css").read_text()
            facts = (Path(patch.__file__).resolve().parent / "patches/about-facts.css").read_text()
            self.assertEqual(css.count(facts), 1)
            self.assertIn("grid-column: 1 / -1", facts)
            self.assertIn("repeat(3, minmax(0, 1fr))", facts)
            self.assertIn(("about edits", patch.patch_about_edits), patch.EXTRA_STEPS)


class BackToTopTest(unittest.TestCase):
    """"Back to top" goes to the very top, header and menu in view (Dipesh, 19 Dec 2026)."""

    def test_back_to_top_links_go_to_the_header(self):
        app = Path(__file__).resolve().parent / "app"
        with tempfile.TemporaryDirectory() as tmp:
            w = Path(tmp) / "w"
            shutil.copytree(app, w, ignore=shutil.ignore_patterns("node_modules"))
            patch.apply_all(w)
            header = (w / "src/components/SiteHeader.tsx").read_text()
            self.assertEqual(header.count('<header id="top" '), 1)  # after the phone header step
            for rel in ("src/components/Vista.tsx", "src/components/PageFooter.tsx"):
                hrefs = re.findall(r'href=(\S+?)>Back to top', (w / rel).read_text())
                self.assertTrue(hrefs, rel)
                self.assertEqual(set(hrefs), {'"#top"'}, rel)
            self.assertIn(("back to top", patch.patch_back_to_top), patch.EXTRA_STEPS)
            # Home first in the Menu column (Dipesh, 19 Dec 2026), only marked current on the homepage.
            home = '<Link to="/" activeOptions={{ exact: true }}>Home</Link>\n            <Link to="/about">About</Link>'
            for rel in ("src/components/Vista.tsx", "src/components/PageFooter.tsx"):
                self.assertEqual((w / rel).read_text().count(home), 1, rel)
            self.assertIn(("footer home", patch.patch_footer_home), patch.EXTRA_STEPS)
            # Case Studies before Menu at every width, in the markup too (Dipesh, 20 Dec 2026).
            for rel in ("src/components/Vista.tsx", "src/components/PageFooter.tsx"):
                text = (w / rel).read_text()
                self.assertLess(text.index("footer-column footer-cases"), text.index("footer-column footer-menu"), rel)
            self.assertIn(("footer order", patch.patch_footer_order), patch.EXTRA_STEPS)
            order = (PATCHES / "footer-order.css").read_text()
            self.assertEqual((w / "src/styles.css").read_text().count(order), 1)
            self.assertIn("@media (min-width: 1001px)", order)
            self.assertIn("@media (min-width: 761px) and (max-width: 1000px)", order)
            layout = (Path(patch.__file__).resolve().parent / "patches/footer-layout.css").read_text()
            phone = layout[layout.index("@media (max-width: 760px)"):]
            self.assertIn(".footer-menu { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));", phone)
            self.assertIn(".footer-menu h2 { grid-column: 1 / -1; }", phone)


class StoryTweaksTest(unittest.TestCase):
    """Only case study links are underlined in the story; no football; the phone popup fades where it is."""

    def test_story(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_story_tweaks(w)
            patch.patch_story_tweaks(w)
            vista = (w / "src/components/Vista.tsx").read_text()
            self.assertIn("It started in a call centre, where", vista)
            self.assertNotIn('<span className="vista-link">a call centre</span>', vista)
            self.assertNotIn("<Football />", vista)
            extra = (PATCHES / "story-tweaks.css").read_text()
            self.assertEqual((w / "src/styles.css").read_text().count(extra), 1)
            self.assertIn("@media (hover: none)", extra)
            # Phones: the whole card opens the case study; no separate button (Dipesh, 20 Dec 2026).
            self.assertNotIn("vista-preview-open", vista)
            self.assertNotIn("Open case study", vista)
            self.assertEqual(vista.count('<ProjectLink className="vista-preview-card" href={shown.href} tabIndex={pinned && open ? undefined : -1}'), 1)
            self.assertIn(".vista-preview-card {", extra)
            self.assertIn(("story tweaks", patch.patch_story_tweaks), patch.EXTRA_STEPS)

    def test_phone_footer_lists_case_studies_first(self):
        css = (PATCHES / "footer-layout.css").read_text()
        phone = css[css.index("@media (max-width: 760px)"):]
        self.assertIn(".footer-cases { order: 1; }", phone)
        self.assertIn(".footer-menu { order: 2; }", phone)


class StoryCardsTest(unittest.TestCase):
    """Try-out (Dipesh, 20 Dec 2026): the case studies show as cards under the paragraph that names
    them, so the work is seen without hovering; the story lines sit closer together."""

    def test_cards_under_their_paragraphs(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_story_tweaks(w)
            patch.patch_story_cards(w)
            patch.patch_story_cards(w)
            vista = (w / "src/components/Vista.tsx").read_text()
            self.assertEqual(vista.count("function StoryCards("), 1)
            mindefy = '<StoryCards names={["YourHour", "JEGO", "EarlyFoods", "Repos Pay", "Aatmnirbhar"]} />'
            taskus = '<StoryCards names={["TaskGPT", "Maestro", "EvaluateUs", "LevelUp"]} />'
            self.assertEqual(vista.count(mindefy), 1)
            self.assertEqual(vista.count(taskus), 1)
            # each set sits right after the paragraph that names them, inside the same entry
            self.assertIn("that ended up on Indian-made goods.</p>\n              " + mindefy, vista)
            self.assertIn("each fell by 20%.</p>\n              " + taskus, vista)
            # the name links open the study; the hover popup is gone (the cards show the same thing)
            self.assertNotIn("onPointerEnter={hover}", vista)
            self.assertNotIn("onClick={tap}", vista)
            extra = (PATCHES / "story-cards.css").read_text()
            self.assertEqual((w / "src/styles.css").read_text().count(extra), 1)
            self.assertIn(".story-cards {", extra)
            self.assertIn("prefers-reduced-motion: reduce", extra)
            heights = [float(x) for x in re.findall(r"line-height:\s*([\d.]+)", extra)]
            self.assertTrue(heights and max(heights) < 1.55, heights)
            self.assertNotRegex(extra, r"font-size:[^;]*\dpx")  # rem only
            names = [name for name, _ in patch.EXTRA_STEPS]
            self.assertLess(names.index("story tweaks"), names.index("story cards"))


class LightboxTest(unittest.TestCase):
    """Phones: images open full screen, pinch to zoom, drag to pan, close at the top right."""

    def test_zoomable_lightbox(self):
        with tempfile.TemporaryDirectory() as tmp:
            w = _src_copy(tmp)
            patch.patch_lightbox(w)
            patch.patch_lightbox(w)
            case = (w / "src/components/CaseStudy.tsx").read_text()
            self.assertIn('import { ZoomImage } from "./ZoomImage";', case)
            self.assertEqual(case.count("<ZoomImage key={image.src}"), 1)
            # Closing hands focus back to the image button that opened it (it went to the page body before).
            self.assertEqual(case.count("opener.current = event.currentTarget"), 1)
            self.assertIn('onCloseAutoFocus={(event) => { event.preventDefault(); opener.current?.focus(); }}', case)
            self.assertNotIn('<div className="case-lightbox-scroll"><img', case)
            self.assertTrue((w / "src/components/ZoomImage.tsx").exists())
            extra = (PATCHES / "lightbox.css").read_text()
            self.assertEqual((w / "src/styles.css").read_text().count(extra), 1)
            self.assertIn("height: 100dvh", extra)
            self.assertIn("touch-action: none", extra)
            self.assertIn("--tw-translate-x: 0", extra)  # the build drops "translate: none"; zero the dialog's centring offset instead
            self.assertIn(("lightbox", patch.patch_lightbox), patch.EXTRA_STEPS)


if __name__ == "__main__":
    unittest.main()
