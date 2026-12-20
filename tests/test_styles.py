import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
try:
    from PIL import Image, ImageChops
except ImportError:
    Image = None


class StyleTests(unittest.TestCase):
    def test_artwork(self):
        for style in ["minimal","editorial","blueprint","pixel","horizon"]:
            for extension in ("svg","gif"):
                self.assertTrue((ROOT / "assets" / (style+"."+extension)).is_file())

    def test_city_art_is_distinct(self):
        scenes = [json.loads(p.read_text()) for p in (ROOT / "assets/cities").glob("*.json")]
        self.assertGreaterEqual(len(scenes), 3)
        self.assertEqual(len({str(s["skyline"]) for s in scenes}), len(scenes))

    @unittest.skipIf(Image is None, "Install Pillow for optional motion checks")
    def test_animations(self):
        for gif in [*ROOT.glob("assets/*.gif"), *ROOT.glob("examples/*.gif")]:
            with self.subTest(path=gif.name), Image.open(gif) as animation:
                self.assertGreater(animation.n_frames, 1)
                self.assertEqual(animation.info["loop"], 0)
                first = animation.convert("RGB")
                animation.seek(animation.n_frames // 3)
                self.assertIsNotNone(ImageChops.difference(first,animation.convert("RGB")).getbbox())

    @unittest.skipIf(Image is None, "Install Pillow for optional motion checks")
    def test_new_city_and_overwrite_guard(self):
        with tempfile.TemporaryDirectory() as tmp:
            scene = Path(tmp) / "custom.json"
            scene.write_text(json.dumps(dict(city="example", skyline=[
                ["polygon","#000000",700,199,800,55,900,199]])))
            out = Path(tmp) / "out.png"
            args = [sys.executable, str(ROOT / "scripts/city_banner.py"), str(scene), str(out),
                    "--name","Sky","--handle","sky","--role","Developer",
                    "--command","build","--motion","still"]
            result = subprocess.run(args,capture_output=True)
            if b"Provide a monospace font" in result.stderr:
                self.skipTest("No suitable local font")
            self.assertEqual(result.returncode,0,result.stderr)
            before = out.read_bytes()
            self.assertNotEqual(subprocess.run(args,capture_output=True).returncode,0)
            self.assertEqual(before,out.read_bytes())
