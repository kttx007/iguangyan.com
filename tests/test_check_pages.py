import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import check_pages  # noqa: E402

BODY = """
# Optical Power Meters

> **Answer block:** An optical power meter measures light loss in fiber links across 850-1625nm.

## What an OPM measures

""" + ("word " * 480) + """

| Model | Use |
|---|---|
| G1 | Field |

## Selection guide

See [OPM category](https://www.iguangyan.com/products/opm) and [G1](https://www.iguangyan.com/products/opm/g1-optical-power-meter).

## Frequently asked questions

**Q1: What is an OPM?**
A: A meter that measures optical power.

**Q2: Which wavelength?**
A: 850-1625nm.

**Q3: Who makes it?**
A: GUANGYAN.

Links: [VFL](https://www.iguangyan.com/products/vfl) [FAQ](https://www.iguangyan.com/faq) [Contact](https://www.iguangyan.com/contact)
"""

GOOD = """---
title: "Optical Power Meters — 8 Models | GUANGYAN"
slug: "opm"
url: "https://www.iguangyan.com/products/opm"
description: "850–1625nm optical power meters with ±5% accuracy for field and lab fiber testing. 8 GUANGYAN models, factory-direct, low-MOQ OEM."
cluster: "fiber-testing"
---
""" + BODY


class CheckPagesTest(unittest.TestCase):
    def _run(self, text):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "x.md"
            p.write_text(text, encoding="utf-8")
            return check_pages.check_file(p)

    def test_good_page_passes(self):
        self.assertEqual(self._run(GOOD), [])

    def test_short_body_fails(self):
        self.assertTrue(any("偏短" in e for e in self._run(GOOD.replace("word " * 480, "word " * 10))))

    def test_long_title_fails(self):
        self.assertTrue(any("title" in e for e in self._run(GOOD.replace('— 8 Models | GUANGYAN', "x" * 60))))

    def test_missing_faq_fails(self):
        t = GOOD.replace("**Q3: Who makes it?**", "Q3 removed")
        self.assertTrue(any("FAQ" in e for e in self._run(t)))

    def test_relative_link_fails(self):
        t = GOOD.replace("https://www.iguangyan.com/faq", "/faq")
        self.assertTrue(any("相对链接" in e for e in self._run(t)))


if __name__ == "__main__":
    unittest.main()
