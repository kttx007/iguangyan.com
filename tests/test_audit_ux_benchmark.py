import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))

from audit_ux_benchmark import analyze  # noqa: E402


RICH = """<!doctype html><html><head>
<title>Fiber Optic Fusion Splicer Guide for FTTH Contractors</title>
<meta name="description" content="Compare fiber optic fusion splicers for FTTH and backbone jobs. Factory-direct since 2013 with ISO9001, CE and 3 years warranty from GUANGYAN.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="https://www.iguangyan.com/blog/guide">
<script type="application/ld+json">{"@type":"BlogPosting"} {"@type":"FAQPage"} {"@type":"Organization"}</script>
</head><body>
<h1>How to Choose a Fusion Splicer</h1>
<nav><a href="#s1">Section 1</a><a href="#s2">Section 2</a><a href="#s3">Section 3</a></nav>
<h2 id="s1">Core Alignment</h2><p>Factory direct OEM MOQ and warranty details for CE FCC RoHS buyers.</p>
<h2 id="s2">Loss Budget</h2><h3>Typical Values</h3><div style="overflow-x:auto"><table><tr><td>0.1 dB</td></tr></table></div>
<img src="a.jpg" width="800" alt="Technician splicing fiber in field"><img src="b.jpg" width="800" alt="Core alignment screen">
<h2 id="s3">FAQ</h2><details><summary>MOQ?</summary>10 units</details>
<a href="https://wa.me/86189">WhatsApp</a><a href="mailto:sales@example.com">Mail</a><a href="tel:+86189">Call</a>
<a href="#quote-form">Get a Quote</a><form id="quote-form"><input name="email"></form>
</body></html>"""


class AuditUxBenchmarkTest(unittest.TestCase):
    def test_rich_page_scores_high_and_bounded(self):
        r = analyze(RICH)
        for v in r["scores"].values():
            self.assertTrue(0 <= v <= 100, v)
        bad = analyze("<html><head><title>x</title></head><body><h1>A</h1><h1>B</h1><p>short</p></body></html>")
        self.assertGreater(r["overall"], 65)
        self.assertGreater(r["overall"] - bad["overall"], 40)
        self.assertEqual(r["metrics"]["content_imgs"], 2)

    def test_broken_page_penalized(self):
        bad = "<html><head><title>x</title></head><body><h1>A</h1><h1>B</h1><p>short</p></body></html>"
        r = analyze(bad)
        self.assertLess(r["overall"], 25)
        self.assertEqual(r["metrics"]["h1_count"], 2)
        self.assertEqual(r["metrics"]["content_imgs"], 0)


if __name__ == "__main__":
    unittest.main()
