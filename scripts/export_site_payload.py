#!/usr/bin/env python3
"""导出零依赖的 Next.js 官网集成资产包 dist/site-payload/（仅标准库）。

输入:
    content/blog/*.md        14 篇已发布博客
    content/pages/*.md       13 个品类页扩写稿
    dist/meta-rewrite.csv    64 页 SEO meta（纯文本、无 HTML 实体转义）
    dist/jsonld/*.json       博客结构化数据（BlogPosting + BreadcrumbList + FAQPage）

输出 (dist/site-payload/):
    blog-posts.json          14 篇博客（结构化元数据 + 语义 HTML + FAQ + JSON-LD + CTA 上下文）
    category-content.json    13 个品类页扩写（answerBlock + 语义 HTML + FAQ + FAQPage JSON-LD）
    seo-meta.json            64 页 pathname -> {title, description, url}
    manifest.json            版本号、计数与 sha256 校验摘要

用法:
    python3 scripts/export_site_payload.py [--out dist/site-payload]
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import html
import json
import math
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_assets import BASE, answer_block, body_of, faq_of  # noqa: E402
from check_content import parse_frontmatter, word_count  # noqa: E402

SCHEMA_VERSION = 1

CLUSTER_CATEGORY_MAP = {
    "fusion-splicer": "fusion-splicer",
    "fusion-splicing": "fusion-splicer",
    "ftth": "fusion-splicer",
    "fiber-testing": "opm",
    "pon-maintenance": "pon-opm",
    "laser-measurement": "laser-rangefinder",
    "commercial": "fusion-splicer",
}

TOOLKIT_CATEGORIES = {"fusion-splicer", "opm", "pon-opm", "otdr", "light-source", "vfl", "multimeter"}

DIAGRAM_CATALOG = {
    "loss-budget-worked-example": {
        "src": "/images/diagrams/loss-budget-worked-example.svg",
        "width": 1200,
        "height": 774,
        "alt": "Worked 1310 nm fiber optic link loss budget example totaling 19.0 dB vs 28 dB GPON Class B+ budget",
        "caption": "Worked 1310 nm loss budget breakdown: 10 km SMF + 8 splices + 4 connector pairs + 1:8 splitter + 3 dB reserve = 19.0 dB.",
    },
    "otdr-trace-anatomy": {
        "src": "/images/diagrams/otdr-trace-anatomy.svg",
        "width": 1200,
        "height": 790,
        "alt": "OTDR trace anatomy showing launch dead zone, connector spike, fusion splice step, fiber end drop and ghost reflection",
        "caption": "OTDR trace event shapes: reflective connector spike, non-reflective splice step, end-of-fiber drop and ghost reflection.",
    },
    "fusion-splicing-6-steps": {
        "src": "/images/diagrams/fusion-splicing-6-steps.svg",
        "width": 1200,
        "height": 740,
        "alt": "Six-step fiber optic fusion splicing workflow from stripping and cleaving to arc fusion and verification",
        "caption": "Six-step fusion splicing field workflow: Strip, Clean, Cleave (≤0.5°), Core-Align & Fuse, Protect, and Verify.",
    },
    "pon-test-points": {
        "src": "/images/diagrams/pon-test-points.svg",
        "width": 1200,
        "height": 774,
        "alt": "GPON and XGS-PON wavelengths (1490, 1310, 1577, 1270 nm) and live inline test points T1, T2, T3",
        "caption": "GPON & XGS-PON ODN test points: use a pass-through PON meter inline on live links and OPM + source on dark fiber.",
    },
    "fault-locator-decision-tree": {
        "src": "/images/diagrams/fault-locator-decision-tree.svg",
        "width": 1200,
        "height": 780,
        "alt": "Fiber fault locator decision tree matching symptoms to VFL, OPM + light source, PON power meter or OTDR",
        "caption": "Field fault-location decision matrix: match the link symptom to VFL, OPM + light source, PON meter, or OTDR.",
    },
    "fusion-vs-mechanical-splice": {
        "src": "/images/diagrams/fusion-vs-mechanical-splice.svg",
        "width": 1200,
        "height": 760,
        "alt": "Cross-section and FTTH comparison of core-alignment arc fusion splicing vs mechanical splicing",
        "caption": "Core-alignment arc fusion (0.02–0.10 dB, permanent glass bond) vs mechanical splice (0.20–0.50 dB, index-matching gel).",
    },
    "opm-vs-pon-connection": {
        "src": "/images/diagrams/opm-vs-pon-connection.svg",
        "width": 1200,
        "height": 760,
        "alt": "Connection comparison between standard offline OPM and pass-through inline PON power meter",
        "caption": "Standard OPM terminates dark fiber for single-port testing; a pass-through PON meter sits inline between OLT and ONT.",
    },
    "cleaver-blade-rotation": {
        "src": "/images/diagrams/cleaver-blade-rotation.svg",
        "width": 1200,
        "height": 760,
        "alt": "16-position tungsten-steel cleaver blade rotation wheel and good ≤0.5 degree vs bad angled cleave end-face",
        "caption": "16-position circular tungsten-steel blade indexing and square ≤0.5° cleave geometry vs chipped or angled end-faces.",
    },
    "oem-customization-flow": {
        "src": "/images/diagrams/oem-customization-flow.svg",
        "width": 1200,
        "height": 740,
        "alt": "GUANGYAN 6-step factory-direct OEM workflow from 10 units in Shenzhen",
        "caption": "GUANGYAN factory-direct OEM workflow (from 10 units): model selection, branding, sample sign-off, 3-line production, QC & 3-year warranty.",
    },
}

BLOG_DIAGRAM_MAP = {
    "how-to-choose-fiber-optic-fusion-splicer": ["fusion-splicing-6-steps", "fusion-vs-mechanical-splice"],
    "fusion-splicer-vs-mechanical-splice": ["fusion-vs-mechanical-splice", "fusion-splicing-6-steps"],
    "causes-of-high-splice-loss": ["fusion-splicing-6-steps", "cleaver-blade-rotation"],
    "fiber-cleaver-blade-replacement": ["cleaver-blade-rotation", "fusion-splicing-6-steps"],
    "fusion-splicer-electrode-maintenance": ["fusion-splicing-6-steps", "cleaver-blade-rotation"],
    "fiber-optic-loss-budget-basics": ["loss-budget-worked-example", "opm-vs-pon-connection"],
    "how-to-read-otdr-trace": ["otdr-trace-anatomy", "fault-locator-decision-tree"],
    "gpon-vs-xgs-pon-testing": ["pon-test-points", "opm-vs-pon-connection"],
    "opm-vs-pon-power-meter": ["opm-vs-pon-connection", "pon-test-points"],
    "otdr-vs-vfl-fiber-testing": ["fault-locator-decision-tree", "otdr-trace-anatomy"],
    "how-to-use-visual-fault-locator": ["fault-locator-decision-tree"],
    "ftth-installation-tools-checklist": ["fusion-splicing-6-steps", "pon-test-points"],
    "oem-custom-fiber-optic-instruments": ["oem-customization-flow"],
    "laser-rangefinder-vs-rangefinder-telescope": ["oem-customization-flow"],
}

CATEGORY_DIAGRAM_MAP = {
    "fusion-splicer": "fusion-splicing-6-steps",
    "cleaver": "cleaver-blade-rotation",
    "otdr": "otdr-trace-anatomy",
    "pon-opm": "pon-test-points",
    "opm": "opm-vs-pon-connection",
    "light-source": "loss-budget-worked-example",
    "vfl": "fault-locator-decision-tree",
    "multimeter": "fault-locator-decision-tree",
    "fiber-identifier": "pon-test-points",
    "network-tester": "oem-customization-flow",
    "transceiver": "loss-budget-worked-example",
    "laser-rangefinder": "oem-customization-flow",
    "rangefinder-telescope": "oem-customization-flow",
}


def extract_toc(html_str: str) -> list[dict]:
    items = []
    for hid, inner in re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', html_str):
        plain = html.unescape(re.sub(r"<[^>]+>", "", inner)).strip()
        if plain:
            items.append({"id": hid, "text": plain})
    return items


def _slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s or "section"


def _render_inline(text: str) -> str:
    tokens: list[str] = []

    def stash(raw_html: str) -> str:
        idx = len(tokens)
        tokens.append(raw_html)
        return f"\x00T{idx}\x00"

    # Inline code
    text = re.sub(
        r"`([^`]+)`",
        lambda m: stash(f"<code>{html.escape(m.group(1))}</code>"),
        text,
    )

    # Markdown links [label](url)
    def repl_link(m: re.Match[str]) -> str:
        label = _render_inline_basic(m.group(1))
        href = m.group(2).strip()
        # Keep internal iguangyan.com links relative for fast Next.js navigation & staging compatibility
        is_internal = href.startswith(BASE)
        if is_internal:
            rel = href[len(BASE):] or "/"
            return stash(f'<a href="{html.escape(rel, quote=True)}">{label}</a>')
        return stash(
            f'<a href="{html.escape(href, quote=True)}" target="_blank" rel="noopener noreferrer">{label}</a>'
        )

    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", repl_link, text)
    out = _render_inline_basic(text)
    for idx, tok in enumerate(tokens):
        out = out.replace(f"\x00T{idx}\x00", tok)
    return out


def _render_inline_basic(text: str) -> str:
    escaped = html.escape(text, quote=False)
    escaped = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", escaped)
    escaped = re.sub(r"(?<!\*)\*([^*]+?)\*(?!\*)", r"<em>\1</em>", escaped)
    return escaped


def _is_table_sep(line: str) -> bool:
    s = line.strip()
    if "|" not in s:
        return False
    cells = [c.strip() for c in s.strip("|").split("|")]
    return bool(cells) and all(re.match(r"^:?-{2,}:?$", c) for c in cells)


def _split_table_row(line: str) -> list[str]:
    return [c.strip() for c in line.strip().strip("|").split("|")]


def markdown_to_html(md: str, *, strip_h1: bool = True, strip_faq_section: bool = False) -> str:
    """Convert our clean GFM subset (headings, blockquotes, lists, tables, hr, paragraphs) to semantic HTML."""
    lines = md.replace("\r\n", "\n").split("\n")
    out: list[str] = []
    i = 0
    n = len(lines)
    skipping_faq = False

    while i < n:
        raw = lines[i]
        stripped = raw.strip()

        if not stripped:
            i += 1
            continue

        # Headings
        hm = re.match(r"^(#{1,3})\s+(.+)$", stripped)
        if hm:
            level = len(hm.group(1))
            heading_text = hm.group(2).strip()
            if level == 1 and strip_h1:
                i += 1
                continue
            if level == 2 and strip_faq_section:
                if heading_text.lower().startswith("frequently asked question"):
                    skipping_faq = True
                    i += 1
                    continue
                else:
                    skipping_faq = False
            if skipping_faq:
                i += 1
                continue
            hid = _slugify(heading_text)
            out.append(f'<h{level} id="{hid}">{_render_inline(heading_text)}</h{level}>')
            i += 1
            continue

        if skipping_faq:
            if stripped == "---":
                skipping_faq = False
            else:
                i += 1
                continue

        # Horizontal rule
        if re.match(r"^-{3,}$", stripped):
            out.append("<hr />")
            i += 1
            continue

        # Blockquote
        if stripped.startswith(">"):
            bq_lines: list[str] = []
            while i < n and lines[i].strip().startswith(">"):
                bq_lines.append(re.sub(r"^>\s?", "", lines[i].strip()))
                i += 1
            bq_text = " ".join(x for x in bq_lines if x)
            out.append(f"<blockquote><p>{_render_inline(bq_text)}</p></blockquote>")
            continue

        # GFM Table
        if "|" in stripped and i + 1 < n and _is_table_sep(lines[i + 1]):
            headers = _split_table_row(lines[i])
            i += 2
            body_rows: list[list[str]] = []
            while i < n and lines[i].strip() and "|" in lines[i]:
                body_rows.append(_split_table_row(lines[i]))
                i += 1
            thead = "".join(f"<th>{_render_inline(h)}</th>" for h in headers)
            tbody_parts = []
            for row in body_rows:
                # Pad/trim to header column count
                cells = (row + [""] * len(headers))[: len(headers)]
                tbody_parts.append("<tr>" + "".join(f"<td>{_render_inline(c)}</td>" for c in cells) + "</tr>")
            out.append(
                '<div class="table-wrap"><table>'
                f"<thead><tr>{thead}</tr></thead>"
                f"<tbody>{''.join(tbody_parts)}</tbody>"
                "</table></div>"
            )
            continue

        # Unordered list
        if re.match(r"^[-*]\s+", stripped):
            items: list[str] = []
            while i < n and re.match(r"^[-*]\s+", lines[i].strip()):
                items.append(re.sub(r"^[-*]\s+", "", lines[i].strip()))
                i += 1
            lis = "".join(f"<li>{_render_inline(it)}</li>" for it in items)
            out.append(f"<ul>{lis}</ul>")
            continue

        # Ordered list
        if re.match(r"^\d+\.\s+", stripped):
            items = []
            while i < n and re.match(r"^\d+\.\s+", lines[i].strip()):
                items.append(re.sub(r"^\d+\.\s+", "", lines[i].strip()))
                i += 1
            lis = "".join(f"<li>{_render_inline(it)}</li>" for it in items)
            out.append(f"<ol>{lis}</ol>")
            continue

        # Paragraph
        para_lines: list[str] = []
        while i < n:
            cur = lines[i].strip()
            if (
                not cur
                or re.match(r"^#{1,3}\s+", cur)
                or cur.startswith(">")
                or re.match(r"^[-*]\s+", cur)
                or re.match(r"^\d+\.\s+", cur)
                or re.match(r"^-{3,}$", cur)
                or ("|" in cur and i + 1 < n and _is_table_sep(lines[i + 1]))
            ):
                break
            para_lines.append(cur)
            i += 1
        out.append(f"<p>{_render_inline(' '.join(para_lines))}</p>")

    return "\n".join(out)


def _strip_trailing_cta_block(md: str) -> str:
    """Remove the trailing '---\\n\\nNeed ... [Contact GUANGYAN]...' line when Next.js renders a dedicated CTA box."""
    return re.sub(
        r"\n+---\n+[^\n]*\[Contact GUANGYAN\]\([^)]+\)[^\n]*\s*$",
        "\n",
        md.strip(),
        flags=re.S,
    )


def _infer_cta_category(cluster: str, body: str) -> str:
    m = re.search(r"https://www\.iguangyan\.com/products/([a-z0-9-]+)", body)
    if m:
        return m.group(1)
    return CLUSTER_CATEGORY_MAP.get(cluster, "fusion-splicer")


def build_blog_payload(blog_dir: Path, jsonld_dir: Path, visuals_dir: Path | None = None) -> list[dict]:
    raw_posts: list[dict] = []
    covers_dir = (visuals_dir / "covers") if visuals_dir else None
    for f in sorted(blog_dir.glob("*.md")):
        text = f.read_text(encoding="utf-8")
        fm = parse_frontmatter(text)
        slug = fm.get("slug") or f.stem
        if fm.get("status", "draft") != "published":
            continue
        body = body_of(text)
        words = word_count(text)
        faq_pairs = [{"q": q, "a": a} for q, a in faq_of(body)]
        jsonld_path = jsonld_dir / f"{slug}.json"
        jsonld_obj = json.loads(jsonld_path.read_text(encoding="utf-8")) if jsonld_path.is_file() else None
        cleaned_body = _strip_trailing_cta_block(body)
        body_html = markdown_to_html(cleaned_body, strip_h1=True, strip_faq_section=True)
        linked_blog_slugs = sorted(
            set(re.findall(r"https://www\.iguangyan\.com/blog/([a-z0-9-]+)", body)) - {slug}
        )
        cta_category = _infer_cta_category(fm.get("cluster", ""), body)
        sec_kw = fm.get("secondary_keywords", [])
        if isinstance(sec_kw, str):
            sec_kw = [s.strip() for s in sec_kw.split(",") if s.strip()]
        diag_keys = BLOG_DIAGRAM_MAP.get(slug, ["oem-customization-flow"])
        diagrams = [DIAGRAM_CATALOG[k] for k in diag_keys if k in DIAGRAM_CATALOG]
        toc = extract_toc(body_html)
        custom_cover = f"/images/covers/{slug}.webp" if (covers_dir and (covers_dir / f"{slug}.webp").is_file()) else None
        custom_thumb = (
            f"/images/covers/{slug}-640x360.webp"
            if (covers_dir and (covers_dir / f"{slug}-640x360.webp").is_file())
            else custom_cover
        )
        title_text = html.unescape(fm.get("title", slug))
        raw_posts.append({
            "slug": slug,
            "title": title_text,
            "description": html.unescape(fm.get("description", "")),
            "date": fm.get("date", ""),
            "updated": fm.get("updated") or fm.get("date", ""),
            "author": fm.get("author", "GUANGYAN Technical Team"),
            "cluster": fm.get("cluster", ""),
            "primaryKeyword": fm.get("primary_keyword", ""),
            "secondaryKeywords": sec_kw,
            "canonical": fm.get("canonical") or f"{BASE}/blog/{slug}",
            "words": words,
            "readingMinutes": max(3, math.ceil(words / 220)),
            "answerBlock": answer_block(body),
            "coverImage": custom_cover or (diagrams[0]["src"] if diagrams else None),
            "coverThumb": custom_thumb or (diagrams[0]["src"] if diagrams else None),
            "hasPhotoCover": bool(custom_cover),
            "coverAlt": f"{title_text} — GUANGYAN technical guide" if custom_cover else (diagrams[0]["alt"] if diagrams else title_text),
            "diagrams": diagrams,
            "toc": toc,
            "html": body_html,
            "faq": faq_pairs,
            "jsonLd": jsonld_obj,
            "ctaCategory": cta_category,
            "showToolkitCta": cta_category in TOOLKIT_CATEGORIES,
            "relatedSlugs": linked_blog_slugs,
        })

    raw_posts.sort(key=lambda p: (p["date"], p["slug"]), reverse=True)

    # Backfill up to 3 related slugs from same cluster or latest posts
    all_slugs = [p["slug"] for p in raw_posts]
    for post in raw_posts:
        rel = list(post["relatedSlugs"])
        same_cluster = [p["slug"] for p in raw_posts if p["cluster"] == post["cluster"] and p["slug"] != post["slug"]]
        for cand in same_cluster + all_slugs:
            if cand != post["slug"] and cand not in rel:
                rel.append(cand)
            if len(rel) >= 3:
                break
        post["relatedSlugs"] = rel[:3]

    return raw_posts


def build_category_payload(pages_dir: Path, visuals_dir: Path | None = None) -> dict[str, dict]:
    out: dict[str, dict] = {}
    banners_dir = (visuals_dir / "banners") if visuals_dir else None
    for f in sorted(pages_dir.glob("*.md")):
        text = f.read_text(encoding="utf-8")
        fm = parse_frontmatter(text)
        slug = fm.get("slug") or f.stem
        url = fm.get("url") or f"{BASE}/products/{slug}"
        body = body_of(text)
        faq_pairs = [{"q": q, "a": a} for q, a in faq_of(body)]
        cleaned_body = _strip_trailing_cta_block(body)
        body_html = markdown_to_html(cleaned_body, strip_h1=True, strip_faq_section=True)
        faq_jsonld = None
        if faq_pairs:
            faq_jsonld = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "@id": f"{url}#faq",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": item["q"],
                        "acceptedAnswer": {"@type": "Answer", "text": item["a"]},
                    }
                    for item in faq_pairs
                ],
            }
        diag_key = CATEGORY_DIAGRAM_MAP.get(slug)
        banner_name = f"category-{slug}-banner.webp"
        banner_img = f"/images/banners/{banner_name}" if (banners_dir and (banners_dir / banner_name).is_file()) else None
        out[slug] = {
            "slug": slug,
            "title": html.unescape(fm.get("title", slug)),
            "description": html.unescape(fm.get("description", "")),
            "url": url,
            "cluster": fm.get("cluster", ""),
            "answerBlock": answer_block(body),
            "bannerImage": banner_img,
            "diagram": DIAGRAM_CATALOG.get(diag_key) if diag_key else None,
            "toc": extract_toc(body_html),
            "html": body_html,
            "faq": faq_pairs,
            "faqJsonLd": faq_jsonld,
            "showToolkitCta": slug in TOOLKIT_CATEGORIES,
        }
    return out


def build_seo_meta_payload(meta_csv: Path) -> dict[str, dict]:
    out: dict[str, dict] = {}
    with meta_csv.open(encoding="utf-8") as f:
        for row in csv.DictReader(f):
            url = (row.get("url") or "").strip()
            if not url:
                continue
            path = urlparse(url).path or "/"
            if path != "/" and path.endswith("/"):
                path = path.rstrip("/")
            out[path] = {
                "url": url,
                "title": html.unescape((row.get("new_title") or "").strip()),
                "description": html.unescape((row.get("new_desc") or "").strip()),
                "type": (row.get("type") or "").strip(),
            }
    return out


def _sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def export_all(
    blog_dir: Path,
    pages_dir: Path,
    meta_csv: Path,
    jsonld_dir: Path,
    out_dir: Path,
    visuals_dir: Path | None = None,
) -> dict:
    out_dir.mkdir(parents=True, exist_ok=True)
    blogs = build_blog_payload(blog_dir, jsonld_dir, visuals_dir)
    categories = build_category_payload(pages_dir, visuals_dir)
    seo_meta = build_seo_meta_payload(meta_csv)

    files = {
        "blog-posts.json": json.dumps(blogs, ensure_ascii=False, indent=2) + "\n",
        "category-content.json": json.dumps(categories, ensure_ascii=False, indent=2) + "\n",
        "seo-meta.json": json.dumps(seo_meta, ensure_ascii=False, indent=2) + "\n",
    }
    hashes: dict[str, str] = {}
    for fname, content in files.items():
        b = content.encode("utf-8")
        (out_dir / fname).write_bytes(b)
        hashes[fname] = _sha256_bytes(b)

    manifest = {
        "schemaVersion": SCHEMA_VERSION,
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "counts": {
            "blogs": len(blogs),
            "categories": len(categories),
            "seoMeta": len(seo_meta),
        },
        "sha256": hashes,
    }
    (out_dir / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    return manifest


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    ap = argparse.ArgumentParser()
    ap.add_argument("--blog", default=str(root / "content/blog"))
    ap.add_argument("--pages", default=str(root / "content/pages"))
    ap.add_argument("--meta", default=str(root / "dist/meta-rewrite.csv"))
    ap.add_argument("--jsonld", default=str(root / "dist/jsonld"))
    ap.add_argument("--visuals", default=str(root / "design/web-visuals"))
    ap.add_argument("--out", default=str(root / "dist/site-payload"))
    a = ap.parse_args()
    manifest = export_all(Path(a.blog), Path(a.pages), Path(a.meta), Path(a.jsonld), Path(a.out), Path(a.visuals))
    print(
        f"OK: exported site payload -> {a.out} "
        f"(blogs={manifest['counts']['blogs']}, "
        f"categories={manifest['counts']['categories']}, "
        f"seoMeta={manifest['counts']['seoMeta']})"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
