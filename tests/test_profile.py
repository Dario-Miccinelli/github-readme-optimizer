import json
import re
import tempfile
import unittest
from pathlib import Path
from xml.etree import ElementTree

from scripts.check_profile import archive, collect, compare

ROOT = Path(__file__).resolve().parents[1]


class ProfileTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.md = self.root / "README.md"
        self.md.write_text('# Ada\n<img src="./art.svg" alt="">', encoding="utf8")
        self.art = self.root / "art.svg"
        self.art.write_text("<svg/>")
        self.target = self.root / "draft.zip"

    def test_roundtrip(self):
        (self.root / "private.txt").write_text("notes")
        self.md.write_text('![Art](art.svg) ![Remote](https://example.org/a.png)')
        data, skipped = collect(self.root)
        self.assertEqual(skipped, 1)
        self.assertEqual(set(data), {"README.md", "art.svg"})
        archive(data, self.target)
        compare(data, self.target)
        with self.assertRaises(FileExistsError):
            archive(data, self.target)

    def test_explicit_notice(self):
        (self.root / "LICENSE.txt").write_text("Example notice")
        (self.root / "notes.txt").write_text("Draft")
        archive(collect(self.root, ["LICENSE.txt"])[0], self.target)
        compare(collect(self.root, ["LICENSE.txt"])[0], self.target)
        with self.assertRaises(ValueError):
            compare(collect(self.root)[0], self.target)
        with self.assertRaises(ValueError):
            collect(self.root, ["notes.txt"])

    def test_revisions(self):
        original = self.md.read_bytes()
        archive(collect(self.root)[0], self.target)
        self.md.write_bytes(original + b"!")
        with self.assertRaises(ValueError):
            compare(collect(self.root)[0], self.target)
        self.md.write_bytes(original)
        self.art.write_text("<svg><path/></svg>")
        with self.assertRaises(ValueError):
            compare(collect(self.root)[0], self.target)

    def test_invalid_images(self):
        for src in ["Art.svg", "missing.gif", "%2e%2e/art.svg", "/art.svg",
                    "file:///art.svg", "README.md", "https://user:pass@example.com/x"]:
            with self.subTest(src=src), self.assertRaises(ValueError):
                self.md.write_text(f"![art]({src})")
                collect(self.root)

    def test_missing_alt(self):
        self.md.write_text('<img src="art.svg">')
        with self.assertRaises(ValueError):
            collect(self.root)

    def test_malformed_svg(self):
        self.art.write_text("<svg>")
        with self.assertRaises(ElementTree.ParseError):
            collect(self.root)

    def test_examples_are_not_assets(self):
        self.md.write_text('~~~md\n![test](missing.png)\n~~~\n<!-- ![](missing.png) -->')
        self.assertEqual(list(collect(self.root)[0]), ["README.md"])

    def test_bundled_art(self):
        for svg in (ROOT / "assets").glob("*.svg"):
            self.art.write_bytes(svg.read_bytes())
            self.assertEqual(collect(self.root)[0]["art.svg"], svg.read_bytes())

    def test_local_links(self):
        for doc in ROOT.rglob("*.md"):
            for ref in re.findall(r"\]\(([^)]+)\)", doc.read_text(encoding="utf8")):
                if not ref.startswith(("https://", "#")):
                    self.assertTrue((doc.parent / ref).is_file(), ref)

    def test_cases(self):
        cases = json.loads((ROOT / "tests/routing_cases.json").read_text(encoding="utf8"))
        self.assertEqual({c["mode"] for c in cases}, {"review", "draft", "publish", "exclude"})
        self.assertTrue(all(c["prompt"] and c["expect"] for c in cases))
