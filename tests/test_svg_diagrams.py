import re
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

SVG_DIR = Path(__file__).resolve().parent.parent / "design/ux-audit/svg"


class SvgDiagramsTest(unittest.TestCase):
    def test_svg_diagrams_valid_accessible_and_clean(self):
        svgs = sorted(SVG_DIR.glob("*.svg"))
        self.assertGreaterEqual(len(svgs), 9)
        ns = "{http://www.w3.org/2000/svg}"
        for p in svgs:
            raw = p.read_text(encoding="utf-8")
            self.assertNotIn("&amp;amp;", raw, f"{p.name} double-escaped entity")
            root = ET.fromstring(raw)
            self.assertIsNotNone(root.find(f"{ns}title"), p.name)
            self.assertIsNotNone(root.find(f"{ns}desc"), p.name)
            for t in root.iter(ns + "text"):
                txt = t.text or ""
                self.assertNotIn("amp;", txt, f"{p.name} literal entity text: {txt}")
                size = float(t.get("font-size", 18))
                self.assertGreaterEqual(size, 18.0, f"{p.name} font too small: {txt}")
                self.assertIn("system-ui", t.get("font-family", ""), f"{p.name} non-portable font")


if __name__ == "__main__":
    unittest.main()
