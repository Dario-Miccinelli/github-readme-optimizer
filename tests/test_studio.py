import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]


@unittest.skipUnless(shutil.which("node"), "Optional Node.js 18+ stack renderer")
class StudioTests(unittest.TestCase):
    def test_stack_variants(self):
        for motion, links in [(True, True), (False, False)]:
            with self.subTest(motion=motion), tempfile.TemporaryDirectory() as tmp:
                folder = Path(tmp)
                source = folder / "input.json"
                groups = [["Daily stack", ["C#"]], ["Familiar", ["R&D"]], ["Learning", []]]
                source.write_text(json.dumps(dict(groups=groups, motion=motion, links=links)))
                dest = folder / "draft"
                cmd = ["node", str(ROOT / "scripts/render_stack.cjs"), str(source), str(dest)]
                subprocess.run(cmd, check=True)
                md = (dest / "stack.md").read_text()
                self.assertEqual(md.count("<a "), int(links))
                self.assertNotIn("Learning", md)
                self.assertIn("R&amp;D", md)
                files = list((dest / "assets").glob("*.svg"))
                self.assertEqual(len(files), 4)
                for file in files:
                    ElementTree.parse(file)
                    if file.name.startswith("tech-"):
                        self.assertEqual("@keyframes" in file.read_text(), motion)
                again = subprocess.run(cmd, capture_output=True)
                self.assertNotEqual(again.returncode, 0)
                self.assertEqual(md, (dest / "stack.md").read_text())
