import sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import prerender as pr

PAGE = ('<html><head><title>T</title><meta name="description" content="Lovable words"/>'
        '<meta property="og:description" content="Lovable preview words"/><meta name="twitter:description" content="Lovable card words"/>'
        '<meta property="og:image" content="/assets/levelup-hero-poster.webp"/>'
        '<meta name="twitter:image" content="/assets/levelup-hero-poster.webp"/></head><body></body></html>')
ENTRY = {"canonical": "https://dipeshgurav.com/case-levelup", "description": "Today's words & more",
         "og_image": "https://dipeshgurav.com/assets/levelup-dashboard-1.jpg",
         "jsonld": ['{"@context": "https://schema.org", "@type": "CreativeWork"}']}


class InjectSeoTest(unittest.TestCase):
    def test_routes_cover_the_11_live_pages(self):
        self.assertEqual(len(pr.ROUTES), 11)
        for parked in ["/case-job-desk", "/case-pattern-desk", "/case-job-app-assistant"]:
            self.assertNotIn(parked, pr.ROUTES)
        self.assertEqual(pr.ROUTES["/"], "index.html")
        self.assertEqual(pr.ROUTES["/about"], "about.html")
        self.assertEqual(pr.ROUTES["/case-taskgpt-full"], "case-taskgpt-full.html")

    def test_inject_seo(self):
        out = pr.inject_seo(PAGE, ENTRY)
        self.assertIn('<link rel="canonical" href="https://dipeshgurav.com/case-levelup"/>', out)
        self.assertIn('<meta property="og:url" content="https://dipeshgurav.com/case-levelup"/>', out)
        self.assertEqual(out.count('property="og:image"'), 1)
        self.assertIn('<meta property="og:image" content="https://dipeshgurav.com/assets/levelup-dashboard-1.jpg"/>', out)
        self.assertEqual(out.count('name="twitter:image"'), 1)
        self.assertIn('<meta name="description" content="Today&#x27;s words &amp; more"/>', out)
        self.assertNotIn("Lovable words", out)
        # link previews (LinkedIn, WhatsApp, X) carry the same words as the description
        self.assertEqual(out.count('<meta property="og:description" content="Today&#x27;s words &amp; more"/>'), 1)
        self.assertEqual(out.count('<meta name="twitter:description" content="Today&#x27;s words &amp; more"/>'), 1)
        self.assertNotIn("Lovable preview words", out)
        self.assertNotIn("Lovable card words", out)
        self.assertIn('<script type="application/ld+json">{"@context": "https://schema.org", "@type": "CreativeWork"}</script><script defer src="/_vercel/insights/script.js"></script></head>', out)

    def test_inject_seo_twice_is_stable(self):
        once = pr.inject_seo(PAGE, ENTRY)
        self.assertEqual(pr.inject_seo(once, ENTRY), once)

    def test_inject_seo_adds_vercel_analytics_once(self):
        out = pr.inject_seo(pr.inject_seo(PAGE, ENTRY), ENTRY)
        self.assertEqual(out.count('<script defer src="/_vercel/insights/script.js"></script>'), 1)


if __name__ == "__main__":
    unittest.main()
