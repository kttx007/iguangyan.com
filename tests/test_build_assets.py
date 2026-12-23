import csv
import json
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import build_assets  # noqa: E402
import verify_dist  # noqa: E402


AUDIT = {
    "summary": {"generated_at": "2026-12-22T17:31:55+00:00", "base": "https://www.iguangyan.com"},
    "pages": [
        {
            "url": "https://www.iguangyan.com/",
            "title": "GUANGYAN | Fiber Optic Fusion Splicers, OTDR & Test Equipment Manufacturer",
            "title_len": 78,
            "description": "Factory-direct manufacturer of fiber optic fusion splicers, OTDR, optical power meters and VFL since 2013. ISO9001/CE/FCC, low-MOQ OEM, worldwide export.",
            "desc_len": 153,
            "word_count": 943,
            "issues": ["title 过长(78)"],
        },
        {
            "url": "https://www.iguangyan.com/products/vfl",
            "title": "Visual Fault Locators",
            "title_len": 20,
            "description": "x" * 200,
            "desc_len": 200,
            "word_count": 180,
            "issues": ["description 过长(200)"],
        },
        {
            "url": "https://www.iguangyan.com/faq",
            "title": "FAQ",
            "title_len": 3,
            "description": "Answers to common questions about GUANGYAN fiber optic equipment, ordering, OEM and shipping.",
            "desc_len": 99,
            "word_count": 800,
            "issues": [],
        },
    ],
}

ARTICLE = """---
title: "How to Use a Visual Fault Locator"
slug: "how-to-use-visual-fault-locator"
description: "Use a visual fault locator by connecting to the fiber, choosing continuous or pulse mode, and tracing breaks, bends and bad connectors from the fault glow."
date: "2026-12-25"
updated: "2026-12-25"
author: "GUANGYAN Technical Team"
cluster: "fiber-testing"
primary_keyword: "how to use a visual fault locator"
status: "draft"
canonical: "https://www.iguangyan.com/blog/how-to-use-visual-fault-locator"
---

# How to Use a Visual Fault Locator

> **Answer block:** Connect the VFL, select continuous or pulse mode, and look for the glowing red light at the break.

## Section one

Body text here with [a link](https://www.iguangyan.com/products/vfl).

## Section two

More body text.

## Frequently asked questions

**Q1: What is a visual fault locator?**
A: It is a red laser tool that injects light into fiber so breaks and bends glow.

**Q2: How far can a VFL detect a fault?**
A: Distance depends on fiber type and loss; check the model specification.

**Q3: Is a VFL safe to use?**
A: Avoid looking into the connector or fiber end while the laser is on.
"""

ARTICLE2 = ARTICLE.replace("how-to-use-visual-fault-locator", "how-to-read-otdr-trace").replace(
    "How to Use a Visual Fault Locator", "How to Read an OTDR Trace"
).replace('"2026-12-25"', '"2026-12-28"', 1)


class BuildAssetsTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        self.audit = self.root / "audit.json"
        self.audit.write_text(json.dumps(AUDIT), encoding="utf-8")
        self.blog = self.root / "blog"
        self.blog.mkdir()
        (self.blog / "a.md").write_text(ARTICLE, encoding="utf-8")
        (self.blog / "b.md").write_text(ARTICLE2, encoding="utf-8")
        self.pages = self.root / "pages"
        self.pages.mkdir()
        self.out = self.root / "dist"

    def tearDown(self):
        self.tmp.cleanup()

    def build(self, rewrites=None):
        return build_assets.build(self.audit, self.blog, self.pages, self.out, rewrites)

    def test_build_creates_all_assets(self):
        self.build()
        for name in ("llms-full.txt", "feed.xml", "meta-rewrite.csv", "sitemap.xml", "routes.txt"):
            self.assertTrue((self.out / name).is_file(), name)
        self.assertTrue(list((self.out / "jsonld").glob("*.json")))

    def test_feed_has_one_item_per_article(self):
        self.build()
        tree = ET.parse(self.out / "feed.xml")
        items = tree.getroot().findall("./channel/item")
        self.assertEqual(len(items), 2)
        links = {i.findtext("link") for i in items}
        self.assertIn("https://www.iguangyan.com/blog/how-to-use-visual-fault-locator", links)

    def test_jsonld_contains_faq(self):
        self.build()
        data = json.loads((self.out / "jsonld" / "how-to-use-visual-fault-locator.json").read_text())
        types = json.dumps(data)
        self.assertIn("BlogPosting", types)
        self.assertIn("FAQPage", types)
        self.assertEqual(types.count("Question"), 3)

    def test_meta_rewrite_within_limits(self):
        self.build()
        rows = list(csv.DictReader((self.out / "meta-rewrite.csv").open(encoding="utf-8")))
        self.assertEqual(len(rows), 3)
        for r in rows:
            self.assertLessEqual(len(r["new_title"]), 60, r)
            self.assertLessEqual(len(r["new_desc"]), 155, r)
            self.assertTrue(r["new_title"] and r["new_desc"])

    def test_manual_override_used(self):
        rw = self.root / "rw.csv"
        with rw.open("w", encoding="utf-8", newline="") as f:
            w = csv.writer(f)
            w.writerow(["url", "title", "description"])
            w.writerow(["https://www.iguangyan.com/faq", "FAQ | GUANGYAN Fiber Optic Equipment", "Custom description for the FAQ page."])
        self.build(rewrites=rw)
        rows = {r["url"]: r for r in csv.DictReader((self.out / "meta-rewrite.csv").open(encoding="utf-8"))}
        self.assertEqual(rows["https://www.iguangyan.com/faq"]["new_title"], "FAQ | GUANGYAN Fiber Optic Equipment")

    def test_llms_full_covers_pages_and_blog(self):
        self.build()
        text = (self.out / "llms-full.txt").read_text(encoding="utf-8")
        for url in ("https://www.iguangyan.com/", "https://www.iguangyan.com/products/vfl",
                    "https://www.iguangyan.com/faq",
                    "https://www.iguangyan.com/blog/how-to-use-visual-fault-locator"):
            self.assertIn(url, text)

    def test_sitemap_includes_blog(self):
        self.build()
        root = ET.parse(self.out / "sitemap.xml").getroot()
        ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
        locs = {e.text for e in root.findall("s:url/s:loc", ns)}
        self.assertIn("https://www.iguangyan.com/blog", locs)
        self.assertIn("https://www.iguangyan.com/blog/how-to-read-otdr-trace", locs)
        self.assertIn("https://www.iguangyan.com/", locs)

    def test_empty_blog_is_valid(self):
        for f in self.blog.glob("*.md"):
            f.unlink()
        self.build()
        self.assertEqual(verify_dist.verify(self.out, self.audit), [])

    def test_verify_passes_on_fresh_build(self):
        self.build()
        self.assertEqual(verify_dist.verify(self.out, self.audit), [])

    def test_verify_flags_long_meta(self):
        self.build()
        p = self.out / "meta-rewrite.csv"
        rows = list(csv.DictReader(p.open(encoding="utf-8")))
        rows[0]["new_title"] = "T" * 61
        with p.open("w", encoding="utf-8", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(rows[0]))
            w.writeheader()
            w.writerows(rows)
        errs = verify_dist.verify(self.out, self.audit)
        self.assertTrue(any("new_title" in e for e in errs), errs)

    def test_verify_flags_missing_url_in_llms_full(self):
        self.build()
        p = self.out / "llms-full.txt"
        p.write_text(p.read_text(encoding="utf-8").replace("https://www.iguangyan.com/faq", "https://example.com/x"), encoding="utf-8")
        errs = verify_dist.verify(self.out, self.audit)
        self.assertTrue(any("llms-full" in e for e in errs), errs)

    def test_verify_flags_broken_jsonld(self):
        self.build()
        f = next((self.out / "jsonld").glob("*.json"))
        f.write_text("{not json", encoding="utf-8")
        errs = verify_dist.verify(self.out, self.audit)
        self.assertTrue(any("jsonld" in e for e in errs), errs)

    def test_verify_flags_feed_count_mismatch(self):
        self.build()
        p = self.out / "feed.xml"
        t = p.read_text(encoding="utf-8")
        i = t.find("<item>")
        j = t.find("</item>") + len("</item>")
        p.write_text(t[:i] + t[j:], encoding="utf-8")
        errs = verify_dist.verify(self.out, self.audit)
        self.assertTrue(any("feed" in e for e in errs), errs)

    def test_meta_unescapes_html_entities(self):
        rw = self.root / "rw.csv"
        with rw.open("w", encoding="utf-8", newline="") as f:
            w = csv.writer(f)
            w.writerow(["url", "title", "description"])
            w.writerow(["https://www.iguangyan.com/faq", "Fiber Tools &amp; Kits", "Loss &amp; bend testing."])
        self.build(rw)
        rows = list(csv.DictReader((self.out / "meta-rewrite.csv").open(encoding="utf-8")))
        for r in rows:
            self.assertNotIn("&amp;", r["new_title"])
            self.assertNotIn("&amp;", r["new_desc"])
        self.assertEqual(rows[-1]["new_title"], "Fiber Tools & Kits")

    def test_verify_flags_missing_route(self):
        self.build()
        p = self.out / "routes.txt"
        p.write_text(p.read_text(encoding="utf-8").replace("/blog\n", ""), encoding="utf-8")
        errs = verify_dist.verify(self.out, self.audit)
        self.assertTrue(any("routes" in e for e in errs), errs)


if __name__ == "__main__":
    unittest.main()
