import json, shutil, sys, tempfile, unittest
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
            for n in ("reenie-beanie", "caveat", "courier-prime"):
                self.assertEqual(root.count(f'{{ rel: "preload", href: "/assets/lovable/fonts/{n}-400-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" }},'), 1)
            css = (w / "src/styles.css").read_text()
            for fam in ("Caveat", "Courier Prime", "Reenie Beanie", "Londrina Sketch"):
                self.assertIn(f"font-family: '{fam}';", css)
            self.assertEqual(css.count("/assets/lovable/fonts/caveat-400-latin.woff2"), 2)  # weights 400 and 500
            self.assertNotIn("gstatic", css)
            self.assertIn(("self-hosted fonts", patch.patch_fonts), patch.EXTRA_STEPS)

    def test_every_font_file_in_the_css_is_in_the_repo(self):
        import re
        here = Path(__file__).resolve().parent
        names = set(re.findall(r"/assets/lovable/fonts/([a-z0-9-]+\.woff2)", (here / "patches/fonts.css").read_text()))
        self.assertEqual(len(names), 8)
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
            self.assertIn(".case-ending-art { opacity: 1; }", extra)
            self.assertIn(("footer art", patch.patch_footer_art), patch.EXTRA_STEPS)


if __name__ == "__main__":
    unittest.main()
