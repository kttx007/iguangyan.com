import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import export_site_payload as esp  # noqa: E402


class TestExportSitePayload(unittest.TestCase):
    def test_markdown_to_html_converts_core_elements(self):
        md = (
            "# Title\n\n"
            "> **Answer** summary.\n\n"
            "## 1. Specs\n\n"
            "| A | B |\n|---|---|\n| 1 | [K5](https://www.iguangyan.com/products/fusion-splicer) |\n\n"
            "- Item **one**\n- Item *two* with `code`\n\n"
            "## Frequently asked questions\n\n"
            "**Q1: Test?**\nA: Yes.\n"
        )
        out = esp.markdown_to_html(md, strip_h1=True, strip_faq_section=True)
        self.assertNotIn("<h1", out)
        self.assertIn("<blockquote><p><strong>Answer</strong> summary.</p></blockquote>", out)
        self.assertIn("<table><thead><tr><th>A</th><th>B</th></tr></thead>", out)
        self.assertIn('href="/products/fusion-splicer"', out)
        self.assertIn("<li>Item <strong>one</strong></li>", out)
        self.assertIn("<code>code</code>", out)
        self.assertNotIn("Q1: Test?", out)

    def test_export_all_on_repo_assets(self):
        with tempfile.TemporaryDirectory() as td:
            out_dir = Path(td)
            manifest = esp.export_all(
                ROOT / "content/blog",
                ROOT / "content/pages",
                ROOT / "dist/meta-rewrite.csv",
                ROOT / "dist/jsonld",
                out_dir,
            )
            self.assertEqual(manifest["counts"]["blogs"], 14)
            self.assertEqual(manifest["counts"]["categories"], 13)
            self.assertGreaterEqual(manifest["counts"]["seoMeta"], 64)

            blogs = json.loads((out_dir / "blog-posts.json").read_text(encoding="utf-8"))
            for post in blogs:
                self.assertNotIn("<h1", post["html"])
                self.assertTrue(post["faq"], f"{post['slug']} missing faq")
                self.assertIsNotNone(post["jsonLd"], f"{post['slug']} missing jsonLd")
                self.assertGreaterEqual(len(post["relatedSlugs"]), 3)
                self.assertTrue(post["diagrams"], f"{post['slug']} missing diagrams")
                self.assertTrue(post["coverImage"], f"{post['slug']} missing coverImage")
                self.assertGreaterEqual(len(post["toc"]), 3, f"{post['slug']} missing toc")

            cats = json.loads((out_dir / "category-content.json").read_text(encoding="utf-8"))
            self.assertIn("fusion-splicer", cats)
            for slug, cat in cats.items():
                self.assertNotIn("<h1", cat["html"])
                self.assertTrue(cat["faq"], f"{slug} missing faq")
                self.assertEqual(cat["faqJsonLd"]["@type"], "FAQPage")
                self.assertIsNotNone(cat["diagram"], f"{slug} missing diagram")

            seo = json.loads((out_dir / "seo-meta.json").read_text(encoding="utf-8"))
            self.assertIn("/", seo)
            self.assertIn("/products/fusion-splicer", seo)
            for path, meta in seo.items():
                self.assertLessEqual(len(meta["title"]), 60, f"{path} title too long")
                self.assertLessEqual(len(meta["description"]), 155, f"{path} desc too long")
                self.assertNotIn("&amp;", meta["title"])
                self.assertNotIn("&amp;", meta["description"])


if __name__ == "__main__":
    unittest.main()
