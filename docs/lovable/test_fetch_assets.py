import json, sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_assets as fa


def make_app(tmp: Path) -> Path:
    app = tmp / "app"
    (app / "src/assets").mkdir(parents=True)
    for name, size in (("scene-river-still.webp", 5), ("story-frog.webp", 3)):
        (app / f"src/assets/{name}.asset.json").write_text(json.dumps({
            "url": f"/__l5e/assets-v1/id-{name}/{name}", "original_filename": name, "size": size}))
    return app


class FetchAssetsTest(unittest.TestCase):
    def test_asset_targets_reads_every_json(self):
        with tempfile.TemporaryDirectory() as t:
            got = sorted(fa.asset_targets(make_app(Path(t))))
            self.assertEqual(got, [
                ("/__l5e/assets-v1/id-scene-river-still.webp/scene-river-still.webp", "scene-river-still.webp", 5),
                ("/__l5e/assets-v1/id-story-frog.webp/story-frog.webp", "story-frog.webp", 3)])

    def test_missing_files_listed(self):
        with tempfile.TemporaryDirectory() as t:
            app = make_app(Path(t))
            out = Path(t) / "assets"
            out.mkdir()
            (out / "scene-river-still.webp").write_bytes(b"12345")  # right size
            (out / "story-frog.webp").write_bytes(b"1")              # wrong size
            self.assertEqual(fa.missing(app, out), ["story-frog.webp"])

    def test_local_asset_path(self):
        self.assertEqual(fa.local_asset_path("a.webp"), "/assets/lovable/a.webp")


if __name__ == "__main__":
    unittest.main()
