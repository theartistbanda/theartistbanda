import sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import check_output as co

FONTS = ''.join(f'<link rel="preload" href="/assets/lovable/fonts/{n}-400-latin.woff2" as="font" type="font/woff2" crossorigin="anonymous"/>' for n in ("reenie-beanie", "caveat", "courier-prime"))
GOOD = f"""<!DOCTYPE html><html lang="en"><head><title>LevelUp case study | Dipesh Gurav</title>
<meta name="description" content="A game that runs on business logic."/>
<link rel="canonical" href="https://dipeshgurav.com/case-levelup"/>
<meta property="og:image" content="https://dipeshgurav.com/assets/levelup-dashboard-1.jpg"/>
{FONTS}<link rel="stylesheet" href="/_lovable/styles-x.css"/><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"/></head>
<body><main><h1>LevelUp</h1><p>Work that plays like a game, launched in January 2024.</p>
<img src="/assets/lovable/levelup-cover.webp" alt="Cover"/></main>
<script type="module" async="" src="/_lovable/index-x.js"></script></body></html>"""
EXISTS = {"/assets/lovable/levelup-cover.webp", "/_lovable/styles-x.css", "/_lovable/index-x.js",
          "/assets/levelup-dashboard-1.jpg", "/assets/lovable/fonts/reenie-beanie-400-latin.woff2",
          "/assets/lovable/fonts/caveat-400-latin.woff2", "/assets/lovable/fonts/courier-prime-400-latin.woff2",
          "/assets/favicon.svg"}


def check(html, path="/case-levelup"):
    return co.check_page(html, path, lambda p: p in EXISTS)


class CheckPageTest(unittest.TestCase):
    def test_good_page_passes(self):
        self.assertEqual(check(GOOD), [])

    def test_missing_title(self):
        self.assertIn("no <title>", check(GOOD.replace("<title>LevelUp case study | Dipesh Gurav</title>", "")))

    def test_missing_description(self):
        self.assertIn("no meta description", check(GOOD.replace('<meta name="description" content="A game that runs on business logic."/>', "")))

    def test_missing_canonical(self):
        self.assertIn("no canonical", check(GOOD.replace('rel="canonical"', 'rel="x"')))

    def test_missing_og_image(self):
        self.assertIn("no og:image", check(GOOD.replace('property="og:image"', 'property="og:x"')))

    def test_em_dash_found_in_text_and_attributes(self):
        self.assertIn("em dash", " ".join(check(GOOD.replace("Work that", "Work — that"))))
        self.assertIn("em dash", " ".join(check(GOOD.replace('alt="Cover"', 'alt="A — B"'))))

    def test_each_font_preloaded(self):
        for name in ("reenie-beanie", "caveat", "courier-prime"):
            self.assertIn(f"font not preloaded: {name}-400-latin.woff2", check(GOOD.replace(f"{name}-400-latin", "nope")))

    def test_google_fonts_rejected(self):
        page = GOOD.replace("</head>", '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat"/></head>')
        self.assertIn("Google Fonts link (fonts are self-hosted)", check(page))

    def test_dg_favicon_required(self):
        self.assertIn("favicon is not the DG one (/assets/favicon.svg)", check(GOOD.replace('href="/assets/favicon.svg"', 'href="/favicon.svg"')))
        self.assertIn("favicon is not the DG one (/assets/favicon.svg)", check(GOOD.replace('<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"/>', '')))

    def test_no_hydration_script(self):
        self.assertIn("no app script in /_lovable/", check(GOOD.replace("/_lovable/index-x.js", "/other.js")))

    def test_lovable_host_paths_rejected(self):
        self.assertIn("Lovable server path: /__l5e/assets-v1/a/b.webp", check(GOOD.replace("/assets/lovable/levelup-cover.webp", "/__l5e/assets-v1/a/b.webp")))

    def test_missing_local_file(self):
        self.assertIn("missing file: /assets/lovable/gone.webp", check(GOOD.replace("levelup-cover.webp", "gone.webp")))

    def test_vercel_runtime_paths_not_missing(self):
        page = GOOD.replace("</head>", '<script defer src="/_vercel/insights/script.js"></script></head>')
        self.assertNotIn("missing file: /_vercel/insights/script.js", check(page))

    def test_link_to_parked_case_rejected(self):
        page = GOOD.replace("</body>", '<a href="/case-job-desk">Job Desk</a></body>')
        self.assertIn("link to parked page: /case-job-desk", check(page))

    def test_retired_claims(self):
        cases = {"Nottingham": "Nottingham", "9 years": "9 years", "11 years": "11 years", "12+ years": "12+",
                 "WCAG 2.1": "WCAG 2.1", "used by millions": "millions", "Full right to work": "Full right to work",
                 "Pandeya": "Pandeya", "17% more accurate assessments": "more accurate assessments"}
        for text, term in cases.items():
            self.assertIn(f"retired claim: {term}", check(GOOD.replace("Work that", text + " Work that")))

    def test_page_specific_rules(self):
        self.assertIn("retired claim: 40%", " ".join(check(GOOD.replace("Work that", "40% more Work that"))))
        self.assertEqual(check(GOOD.replace("Work that", "odds of 40% Work that"), "/case-pattern-desk"), [])
        self.assertIn("retired claim: overnight", " ".join(check(GOOD.replace("Work that", "overnight Work that"))))
        self.assertEqual(check(GOOD.replace("Work that", "could change overnight Work that"), "/case-taskgpt-full"), [])


if __name__ == "__main__":
    unittest.main()
