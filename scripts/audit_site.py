#!/usr/bin/env python3
"""GUANGYAN 官网 SEO / GEO 技术审计脚本（仅依赖 Python 标准库 + curl）。

用法:
    python3 scripts/audit_site.py                        # 抓取线上站点并输出基线
    python3 scripts/audit_site.py --resolve 47.82.146.173 # 本机 fake-ip DNS 时强制解析 IP
    python3 scripts/audit_site.py --base https://staging.example.com --out data/site-crawl

输出:
    data/site-crawl/audit-<YYYY-MM-DD>.json  完整逐页数据
    data/site-crawl/audit-<YYYY-MM-DD>.md    Markdown 汇总报告
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse, urljoin

UA = "Mozilla/5.0 (compatible; GuangyanSEOAudit/1.0; +https://www.iguangyan.com)"
MARKER = "\n__CURL_META__"


def curl(url: str, resolve_ip: str | None, timeout: int = 25) -> tuple[int, str, float, int]:
    cmd = ["curl", "-sS", "-L", "--compressed", "-m", str(timeout), "-A", UA,
           "-w", MARKER + "%{http_code} %{time_total} %{size_download}"]
    if resolve_ip:
        host = urlparse(url).hostname or ""
        cmd += ["--resolve", f"{host}:443:{resolve_ip}", "--resolve", f"{host}:80:{resolve_ip}"]
    cmd.append(url)
    try:
        p = subprocess.run(cmd, capture_output=True, timeout=timeout + 10)
        out = p.stdout.decode("utf-8", "replace")
        if MARKER in out:
            body, meta = out.rsplit(MARKER, 1)
            parts = meta.strip().split()
            code = int(parts[0]) if parts and parts[0].isdigit() else 0
            tt = float(parts[1]) if len(parts) > 1 else 0.0
            size = int(parts[2]) if len(parts) > 2 else len(body)
            return code, body, tt, size
        return 0, out, 0.0, 0
    except Exception as exc:  # noqa: BLE001
        return 0, f"ERROR: {exc}", 0.0, 0


def strip_tags(html: str) -> str:
    html = re.sub(r"<(script|style|noscript)[^>]*>.*?</\1>", " ", html, flags=re.S | re.I)
    text = re.sub(r"<[^>]+>", " ", html)
    text = re.sub(r"&[a-zA-Z#0-9]+;", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def jsonld_types(html: str) -> list[str]:
    types: list[str] = []
    for block in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S | re.I):
        try:
            data = json.loads(block)
        except Exception:  # noqa: BLE001
            data = None
        if data is None:
            types += re.findall(r'"@type"\s*:\s*"([^"]+)"', block)
            continue
        stack = [data]
        while stack:
            node = stack.pop()
            if isinstance(node, dict):
                t = node.get("@type")
                if isinstance(t, str):
                    types.append(t)
                elif isinstance(t, list):
                    types += [x for x in t if isinstance(x, str)]
                for v in node.values():
                    if isinstance(v, (dict, list)):
                        stack.append(v)
            elif isinstance(node, list):
                stack += node
    seen, ordered = set(), []
    for t in types:
        if t not in seen:
            seen.add(t)
            ordered.append(t)
    return ordered


def parse_page(url: str, code: int, html: str, tt: float, size: int) -> dict:
    title = ""
    m = re.search(r"<title[^>]*>(.*?)</title>", html, re.S | re.I)
    if m:
        title = re.sub(r"\s+", " ", m.group(1)).strip()

    def meta(name: str, attr: str = "name") -> str:
        mm = re.search(rf'<meta[^>]*{attr}=["\']{re.escape(name)}["\'][^>]*>', html, re.I)
        if not mm:
            return ""
        cm = re.search(r'content=["\'](.*?)["\']', mm.group(0), re.S | re.I)
        return re.sub(r"\s+", " ", cm.group(1)).strip() if cm else ""

    canonical_m = re.search(r'<link[^>]*rel=["\']canonical["\'][^>]*href=["\']([^"\']+)', html, re.I)
    if not canonical_m:
        canonical_m = re.search(r'<link[^>]*href=["\']([^"\']+)["\'][^>]*rel=["\']canonical["\']', html, re.I)
    canonical = canonical_m.group(1) if canonical_m else ""

    h1 = [re.sub(r"<[^>]+>", "", x).strip() for x in re.findall(r"<h1[^>]*>(.*?)</h1>", html, re.S | re.I)]
    h2 = [re.sub(r"<[^>]+>", "", x).strip() for x in re.findall(r"<h2[^>]*>(.*?)</h2>", html, re.S | re.I)]
    h3 = re.findall(r"<h3[^>]*>", html, re.I)
    imgs = re.findall(r"<img[^>]*>", html, re.I)
    no_alt = sum(1 for i in imgs if not re.search(r'alt=["\']', i))
    links = re.findall(r'<a[^>]*href=["\']([^"\']+)["\']', html, re.I)
    host = urlparse(url).hostname or ""
    internal, external = set(), set()
    for href in links:
        if href.startswith(("#", "mailto:", "tel:", "javascript:")):
            continue
        full = urljoin(url, href)
        h = urlparse(full).hostname or ""
        if h == host or h == host.removeprefix("www."):
            internal.add(urlparse(full).path or "/")
        else:
            external.add(full)
    words = len(strip_tags(html).split())
    schema = jsonld_types(html)
    lang_m = re.search(r"<html[^>]*lang=[\"']([^\"']+)", html, re.I)
    return {
        "url": url,
        "status": code,
        "time_s": round(tt, 3),
        "bytes": size,
        "title": title,
        "title_len": len(title),
        "description": meta("description"),
        "desc_len": len(meta("description")),
        "robots": meta("robots"),
        "canonical": canonical,
        "h1_count": len(h1),
        "h1": h1[:3],
        "h2_count": len(h2),
        "h2": h2[:8],
        "word_count": words,
        "schema": schema,
        "hreflang": re.findall(r'hreflang=["\']([^"\']+)', html, re.I),
        "images": len(imgs),
        "images_missing_alt": no_alt,
        "internal_links": sorted(internal),
        "external_links": len(external),
        "lang": lang_m.group(1) if lang_m else "",
    }


def detect_issues(p: dict) -> list[str]:
    issues = []
    if p["status"] != 200:
        issues.append(f"HTTP {p['status']}")
    if not p["title"]:
        issues.append("缺少 title")
    elif p["title_len"] > 60:
        issues.append(f"title 过长({p['title_len']})")
    if not p["description"]:
        issues.append("缺少 meta description")
    elif p["desc_len"] > 160:
        issues.append(f"description 过长({p['desc_len']})")
    if not p["canonical"]:
        issues.append("缺少 canonical")
    elif p["canonical"].rstrip("/") != p["url"].rstrip("/"):
        issues.append("canonical 与 URL 不一致")
    if p["h1_count"] == 0:
        issues.append("缺少 H1")
    elif p["h1_count"] > 1:
        issues.append(f"多个 H1({p['h1_count']})")
    if "noindex" in p["robots"].lower():
        issues.append("noindex")
    if not p["schema"]:
        issues.append("无 JSON-LD Schema")
    if p["word_count"] < 300:
        issues.append(f"内容偏薄({p['word_count']}词)")
    if p["images_missing_alt"]:
        issues.append(f"图片缺 alt({p['images_missing_alt']})")
    if not p["hreflang"]:
        issues.append("无 hreflang(单语言)")
    if p["lang"] != "en":
        issues.append(f"html lang={p['lang'] or '空'}")
    return issues


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="https://www.iguangyan.com")
    ap.add_argument("--resolve", default=None, help="强制解析到的 IPv4（绕过 fake-ip DNS）")
    ap.add_argument("--out", default="data/site-crawl")
    ap.add_argument("--workers", type=int, default=6)
    args = ap.parse_args()

    base = args.base.rstrip("/")
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    # 基础文件
    files = {}
    for name in ("robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt", "blog", "feed.xml"):
        code, body, tt, size = curl(f"{base}/{name}", args.resolve)
        files[name] = {"status": code, "size": size}

    code, sitemap, _, _ = curl(f"{base}/sitemap.xml", args.resolve)
    urls = re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", sitemap)
    urls = [u.replace("&amp;", "&") for u in urls]
    if not urls:
        urls = [base + "/"]

    started = time.time()
    results = []
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        def job(u: str):
            c, h, tt, sz = curl(u, args.resolve)
            return parse_page(u, c, h, tt, sz)
        results = list(pool.map(job, urls))

    # 内链可访问性抽查（站点内所有内链）
    linked = sorted({lk for r in results for lk in r["internal_links"]})
    sitemap_paths = {urlparse(u).path.rstrip("/") or "/" for u in urls}
    extra = [lk for lk in linked if (lk.rstrip("/") or "/") not in sitemap_paths]
    broken = []
    if extra:
        test_urls = [base + p for p in extra[:200]]
        with ThreadPoolExecutor(max_workers=args.workers) as pool:
            for u, (c, h, tt, sz) in zip(test_urls, pool.map(lambda x: curl(x, args.resolve), test_urls)):
                if c >= 400 or c == 0:
                    broken.append({"url": u, "status": c})

    for r in results:
        r["lastmod"] = ""
        r["issues"] = detect_issues(r)

    issue_counter = Counter(i.split("(")[0] for r in results for i in r["issues"])
    summary = {
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "base": base,
        "page_count": len(results),
        "avg_words": round(sum(r["word_count"] for r in results) / max(len(results), 1), 1),
        "avg_time_s": round(sum(r["time_s"] for r in results) / max(len(results), 1), 3),
        "schema_pages": sum(1 for r in results if r["schema"]),
        "pages_missing_schema": [r["url"] for r in results if not r["schema"]],
        "thin_pages": [r["url"] for r in results if r["word_count"] < 300],
        "missing_hreflang": sum(1 for r in results if not r["hreflang"]),
        "internal_link_targets": len(linked),
        "broken_internal_links": broken,
        "issue_counts": dict(issue_counter.most_common()),
        "base_files": files,
        "duplicate_titles": [t for t, c in Counter(r["title"] for r in results).items() if c > 1 and t],
        "duplicate_descriptions": [t for t, c in Counter(r["description"] for r in results).items() if c > 1 and t],
        "crawl_seconds": round(time.time() - started, 1),
    }
    payload = {"summary": summary, "pages": results}
    (out_dir / f"audit-{stamp}.json").write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

    # Markdown 报告
    lines = [
        f"# GUANGYAN 官网技术审计 — {stamp}",
        "",
        f"- 抓取时间（UTC）: {summary['generated_at']}",
        f"- 站点: {base}",
        f"- 页面数（sitemap）: {summary['page_count']}",
        f"- 平均正文词数: {summary['avg_words']}",
        f"- 平均响应: {summary['avg_time_s']}s",
        f"- Schema 覆盖: {summary['schema_pages']}/{summary['page_count']}",
        f"- hreflang 覆盖: {summary['page_count'] - summary['missing_hreflang']}/{summary['page_count']}",
        f"- 内链目标数: {summary['internal_link_targets']}; 断链: {len(broken)}",
        "",
        "## 基础文件检查",
        "",
        "| 文件 | HTTP 状态 | 大小(bytes) |",
        "|---|---|---|",
    ]
    for k, v in files.items():
        lines.append(f"| /{k} | {v['status']} | {v['size']} |")
    lines += ["", "## 问题分布", "", "| 问题 | 页面数 |", "|---|---|"]
    for k, v in issue_counter.most_common():
        lines.append(f"| {k} | {v} |")
    lines += ["", "## 内容偏薄页面 (<300 词)", ""]
    lines += [f"- {u}" for u in summary["thin_pages"]] or ["- 无"]
    lines += ["", "## 逐页明细", "",
              "| URL | 状态 | 词数 | H1 | Schema | 问题 |",
              "|---|---|---|---|---|---|"]
    for r in sorted(results, key=lambda x: x["url"]):
        issue_str = "; ".join(r["issues"])[:120].replace("|", "/")
        lines.append(f"| {r['url']} | {r['status']} | {r['word_count']} | {r['h1_count']} | "
                     f"{','.join(r['schema']) or '-'} | {issue_str or '-'} |")
    (out_dir / f"audit-{stamp}.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    print(json.dumps(summary, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
