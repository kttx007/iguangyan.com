#!/usr/bin/env python3
"""生成可直接上线的 SEO/GEO 资产包 dist/（仅标准库）。

输入:
    data/site-crawl/audit-*.json   最新审计（64 页 title/description/URL）
    content/blog/*.md              博客文章（frontmatter + Markdown）
    content/pages/*.md             品类页扩写稿（可选）
    data/meta-rewrites.csv         人工重写 meta（可选，列: url,title,description）

输出 (dist/):
    llms-full.txt  feed.xml  meta-rewrite.csv  sitemap.xml  routes.txt  jsonld/*.json

用法:
    python3 scripts/build_assets.py [--audit PATH] [--blog DIR] [--pages DIR] [--out DIR]
"""
from __future__ import annotations

import argparse
import csv
import glob
import html
import json
import re
import sys
from datetime import datetime
from email.utils import format_datetime
from pathlib import Path
from xml.sax.saxutils import escape

sys.path.insert(0, str(Path(__file__).resolve().parent))
from check_content import parse_frontmatter, word_count  # noqa: E402

BASE = "https://www.iguangyan.com"
FM_RE = re.compile(r"^---\s*\n(.*?)\n---\s*\n", re.S)
TITLE_MAX = 60
DESC_MAX = 155
TRAIL = " |-–—,&/and the for a an of to with"


def body_of(text: str) -> str:
    m = FM_RE.match(text)
    return text[m.end():] if m else text


def answer_block(body: str) -> str:
    m = re.search(r"^>\s*\*\*(.+?)\*\*\s*(.*?)(?:\n\n|\Z)", body, re.S | re.M)
    if m:
        return " ".join(m.group(2).split())
    m = re.search(r"^>\s*(.+?)(?:\n\n|\Z)", body, re.S | re.M)
    return " ".join(m.group(1).split()) if m else ""


def faq_of(body: str) -> list[tuple[str, str]]:
    pairs = re.findall(
        r"^\*\*Q\d+:\s*(.+?)\*\*\s*\n+A:\s*(.+?)(?=\n\n|\n\*\*Q|\Z)",
        body, re.S | re.M,
    )
    return [(" ".join(q.split()), " ".join(a.split())) for q, a in pairs]


def load_articles(blog_dir: Path) -> list[dict]:
    arts = []
    for f in sorted(blog_dir.glob("*.md")) if blog_dir.is_dir() else []:
        text = f.read_text(encoding="utf-8")
        fm = parse_frontmatter(text)
        if not fm.get("slug"):
            continue
        body = body_of(text)
        arts.append({
            "slug": fm["slug"],
            "title": fm.get("title", fm["slug"]),
            "description": fm.get("description", ""),
            "date": fm.get("date", ""),
            "updated": fm.get("updated") or fm.get("date", ""),
            "cluster": fm.get("cluster", ""),
            "author": fm.get("author", "GUANGYAN Technical Team"),
            "status": fm.get("status", "draft"),
            "canonical": fm.get("canonical") or f"{BASE}/blog/{fm['slug']}",
            "answer": answer_block(body),
            "faq": faq_of(body),
            "words": word_count(text),
        })
    arts.sort(key=lambda a: (a["date"], a["slug"]), reverse=True)
    return arts


def load_pages(pages_dir: Path) -> list[dict]:
    out = []
    for f in sorted(pages_dir.glob("*.md")) if pages_dir.is_dir() else []:
        text = f.read_text(encoding="utf-8")
        fm = parse_frontmatter(text)
        out.append({
            "slug": fm.get("slug", f.stem),
            "url": fm.get("url", ""),
            "title": fm.get("title", f.stem),
            "description": fm.get("description", ""),
            "answer": answer_block(body_of(text)),
            "faq": faq_of(body_of(text)),
        })
    return out


def _cut_words(s: str, limit: int) -> str:
    words = s.split()
    out: list[str] = []
    for w in words:
        if len(" ".join(out + [w])) > limit:
            break
        out.append(w)
    return " ".join(out).rstrip(TRAIL + ".,;:")


def auto_title(title: str) -> str:
    if len(title) <= TITLE_MAX:
        return title
    for sep in (" | ", " - ", " – ", " — ", ": "):
        head = title.split(sep)[0].strip()
        if 20 <= len(head) <= TITLE_MAX:
            return head
    return _cut_words(title, TITLE_MAX)


def auto_desc(desc: str) -> str:
    if len(desc) <= DESC_MAX:
        return desc
    sentences = re.split(r"(?<=[.!?])\s+", desc.strip())
    acc = ""
    for s in sentences:
        cand = (acc + " " + s).strip()
        if len(cand) <= DESC_MAX:
            acc = cand
        else:
            break
    if len(acc) >= 90:
        return acc
    for sep in (". ", "; ", ", "):
        idx = desc.rfind(sep, 0, DESC_MAX)
        if idx >= 90:
            return desc[:idx].rstrip() + "."
    cut = _cut_words(desc, DESC_MAX - 1)
    return (cut + ".") if len(cut) + 1 <= DESC_MAX else cut


def page_type(url: str) -> str:
    p = url.replace(BASE, "") or "/"
    if p == "/":
        return "home"
    if p.count("/") == 2 and p.startswith("/products/"):
        return "category"
    if p.startswith("/products/"):
        return "product"
    return "static"


def build_meta(audit_pages: list[dict], overrides: dict[str, dict]) -> list[dict]:
    rows = []
    for pg in audit_pages:
        url = pg["url"]
        ot = html.unescape(pg.get("title", ""))
        od = html.unescape(pg.get("description", ""))
        ov = overrides.get(url)
        if ov and ov.get("title"):
            nt = html.unescape(ov["title"])
            nd = html.unescape(ov.get("description", "")) if ov.get("description") else auto_desc(od)
            src = "manual"
        else:
            nt = auto_title(ot)
            nd = auto_desc(od)
            src = "kept" if (nt == ot and nd == od) else "auto"
        rows.append({
            "url": url, "type": page_type(url),
            "old_title": ot, "old_title_len": len(ot), "new_title": nt, "new_title_len": len(nt),
            "old_desc": od, "old_desc_len": len(od), "new_desc": nd, "new_desc_len": len(nd),
            "source": src, "needs_review": "no" if src in ("manual", "kept") else "yes",
        })
    return rows


def write_llms_full(path: Path, audit: dict, arts: list[dict], pages: list[dict]) -> None:
    s = audit.get("summary", {})
    lines = [
        "# GUANGYAN (iguangyan.com) — Full Site Reference for LLMs",
        "",
        f"> Canonical: {BASE} | Manufacturer: Shenzhen Kaiteng Communication Co., Ltd. | Brand: GUANGYAN | Since 2013 | Shenzhen, China",
        f"> Generated: {s.get('generated_at', '')} from sitemap crawl ({len(audit.get('pages', []))} pages) + {len(arts)} guides.",
        "",
        "## Company facts",
        "- Factory-direct manufacturer (not a trading company), 2,600 m², 3 production lines.",
        "- Certifications listed on site: ISO9001, CE, FCC, RoHS, LVD, EMC, BIS, MSDS, UN38.3 (model applicability per certificate).",
        "- Low-MOQ OEM from 10 units (custom logo, boot screen, housing color); retail MOQ 1 piece; warranty 3 years.",
        "- Contact: liaoanping8@gmail.com | WhatsApp +86-18922841050 | response within 24 hours.",
        "",
        "## Core pages",
    ]
    groups = [("Core pages", ("home", "static")), ("Categories", ("category",)), ("Products", ("product",))]
    for heading, types in groups:
        lines += ["", f"## {heading}"] if heading != "Core pages" else []
        for pg in audit.get("pages", []):
            if page_type(pg["url"]) not in types:
                continue
            lines += [f"### {pg.get('title', '')}", f"URL: {pg['url']}", f"Summary: {pg.get('description', '')}", ""]
    if pages:
        lines += ["## Category page expansions", ""]
        for pg in pages:
            if pg["url"]:
                lines += [f"### {pg['title']}", f"URL: {pg['url']}", f"Summary: {pg['description']}", ""]
    lines += ["## Blog index", f"URL: {BASE}/blog", "", "## Guides", ""]
    for a in arts:
        lines += [f"### {a['title']}", f"URL: {a['canonical']}", f"Published: {a['date']} | Updated: {a['updated']}"]
        lines += [f"Summary: {a['description']}"]
        if a["answer"]:
            lines += [f"Key answer: {a['answer']}"]
        for q, ans in a["faq"]:
            lines += [f"- Q: {q} A: {ans}"]
        lines += [""]
    path.write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")


def _rfc822(d: str) -> str:
    try:
        dt = datetime.fromisoformat(d).replace(tzinfo=None)
        return format_datetime(dt)
    except ValueError:
        return format_datetime(datetime(2026, 1, 1))


def write_feed(path: Path, arts: list[dict]) -> None:
    out = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
        "<channel>",
        "<title>GUANGYAN Blog — Fiber Optic Splicing, Testing &amp; FTTH Guides</title>",
        f"<link>{BASE}/blog</link>",
        "<description>Technical guides from GUANGYAN (Shenzhen Kaiteng Communication Co., Ltd.), a factory-direct fiber optic equipment manufacturer since 2013.</description>",
        "<language>en</language>",
        f'<atom:link href="{BASE}/feed.xml" rel="self" type="application/rss+xml"/>',
    ]
    for a in arts:
        out += [
            "<item>",
            f"<title>{escape(a['title'])}</title>",
            f"<link>{escape(a['canonical'])}</link>",
            f'<guid isPermaLink="true">{escape(a["canonical"])}</guid>',
            f"<pubDate>{_rfc822(a['date'])}</pubDate>",
            f"<description>{escape(a['description'])}</description>",
            f"<category>{escape(a['cluster'])}</category>",
            "</item>",
        ]
    out += ["</channel>", "</rss>", ""]
    path.write_text("\n".join(out), encoding="utf-8")


def write_jsonld(out_dir: Path, arts: list[dict]) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    for a in arts:
        graph = [
            {
                "@type": "BlogPosting",
                "@id": a["canonical"] + "#article",
                "headline": a["title"],
                "description": a["description"],
                "datePublished": a["date"],
                "dateModified": a["updated"],
                "author": {"@type": "Organization", "name": "GUANGYAN", "url": BASE},
                "publisher": {
                    "@type": "Organization", "name": "GUANGYAN", "url": BASE,
                    "logo": {"@type": "ImageObject", "url": BASE + "/logo.png"},
                },
                "mainEntityOfPage": {"@type": "WebPage", "@id": a["canonical"]},
                "inLanguage": "en",
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Home", "item": BASE + "/"},
                    {"@type": "ListItem", "position": 2, "name": "Blog", "item": BASE + "/blog"},
                    {"@type": "ListItem", "position": 3, "name": a["title"], "item": a["canonical"]},
                ],
            },
        ]
        if a["faq"]:
            graph.append({
                "@type": "FAQPage",
                "@id": a["canonical"] + "#faq",
                "mainEntity": [
                    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": ans}}
                    for q, ans in a["faq"]
                ],
            })
        doc = {"@context": "https://schema.org", "@graph": graph}
        (out_dir / f"{a['slug']}.json").write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def write_sitemap(path: Path, audit: dict, arts: list[dict]) -> None:
    audit_date = (audit.get("summary", {}).get("generated_at") or "")[:10] or "2026-12-22"
    latest = max([a["updated"] or a["date"] for a in arts], default=audit_date)
    seen: dict[str, str] = {}
    for pg in audit.get("pages", []):
        seen[pg["url"]] = audit_date
    seen[f"{BASE}/blog"] = latest
    for a in arts:
        seen[a["canonical"]] = a["updated"] or a["date"]
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for url, lm in seen.items():
        lines += ["  <url>", f"    <loc>{escape(url)}</loc>", f"    <lastmod>{lm}</lastmod>", "  </url>"]
    lines += ["</urlset>", ""]
    path.write_text("\n".join(lines), encoding="utf-8")


def build(audit_path: Path, blog_dir: Path, pages_dir: Path, out_dir: Path, rewrites_path: Path | None = None) -> list[str]:
    audit = json.loads(Path(audit_path).read_text(encoding="utf-8"))
    overrides: dict[str, dict] = {}
    if rewrites_path and Path(rewrites_path).is_file():
        with Path(rewrites_path).open(encoding="utf-8") as f:
            for r in csv.DictReader(f):
                if r.get("url"):
                    overrides[r["url"].strip()] = {"title": (r.get("title") or "").strip(), "description": (r.get("description") or "").strip()}
    arts = load_articles(blog_dir)
    pages = load_pages(pages_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    rows = build_meta(audit.get("pages", []), overrides)
    with (out_dir / "meta-rewrite.csv").open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()) if rows else ["url"])
        w.writeheader()
        w.writerows(rows)
    write_llms_full(out_dir / "llms-full.txt", audit, arts, pages)
    write_feed(out_dir / "feed.xml", arts)
    write_jsonld(out_dir / "jsonld", arts)
    write_sitemap(out_dir / "sitemap.xml", audit, arts)
    routes = ["/blog"] + [f"/blog/{a['slug']}" for a in arts]
    (out_dir / "routes.txt").write_text("\n".join(routes) + "\n", encoding="utf-8")
    return [str(out_dir)]


def latest_audit() -> Path:
    files = sorted(glob.glob(str(Path(__file__).resolve().parent.parent / "data/site-crawl/audit-*.json")))
    if not files:
        raise SystemExit("未找到 data/site-crawl/audit-*.json，请先运行 scripts/audit_site.py")
    return Path(files[-1])


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    ap = argparse.ArgumentParser()
    ap.add_argument("--audit", default=None)
    ap.add_argument("--blog", default=str(root / "content/blog"))
    ap.add_argument("--pages", default=str(root / "content/pages"))
    ap.add_argument("--out", default=str(root / "dist"))
    ap.add_argument("--rewrites", default=str(root / "data/meta-rewrites.csv"))
    a = ap.parse_args()
    build(Path(a.audit) if a.audit else latest_audit(), Path(a.blog), Path(a.pages), Path(a.out),
          Path(a.rewrites) if a.rewrites else None)
    print(f"已生成资产包: {a.out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
