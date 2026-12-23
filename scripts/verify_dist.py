#!/usr/bin/env python3
"""校验 dist/ 资产包一致性；--live 时探测线上 URL 是否已上线。

用法:
    python3 scripts/verify_dist.py [--dist dist] [--audit PATH] [--live]
退出码: 0 通过, 1 有问题
"""
from __future__ import annotations

import argparse
import csv
import glob
import json
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

BASE = "https://www.iguangyan.com"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}


def _latest_audit(root: Path) -> Path | None:
    files = sorted(glob.glob(str(root / "data/site-crawl/audit-*.json")))
    return Path(files[-1]) if files else None


def verify(dist_dir: Path, audit_path: Path | None = None) -> list[str]:
    errs: list[str] = []
    required = ["llms-full.txt", "feed.xml", "meta-rewrite.csv", "sitemap.xml", "routes.txt"]
    for n in required:
        if not (dist_dir / n).is_file():
            errs.append(f"缺少文件: dist/{n}")
    if errs:
        return errs

    audit = json.loads(Path(audit_path).read_text(encoding="utf-8")) if audit_path else {"pages": []}
    page_urls = [p["url"] for p in audit.get("pages", [])]

    # routes
    routes = [r.strip() for r in (dist_dir / "routes.txt").read_text(encoding="utf-8").splitlines() if r.strip()]
    if "/blog" not in routes:
        errs.append("routes.txt 缺少 /blog")
    blog_routes = [r for r in routes if r.startswith("/blog/") and r.count("/") == 2]
    blog_urls = {BASE + r for r in blog_routes}
    for r in blog_routes:
        if not r.strip():
            errs.append("routes.txt 存在空路由")

    # meta
    with (dist_dir / "meta-rewrite.csv").open(encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    if audit.get("pages") and len(rows) != len(page_urls):
        errs.append(f"meta-rewrite.csv 行数 {len(rows)} != 审计页数 {len(page_urls)}")
    seen = set()
    for r in rows:
        u = r.get("url", "")
        seen.add(u)
        nt, nd = r.get("new_title", ""), r.get("new_desc", "")
        if not nt or len(nt) > 60:
            errs.append(f"meta new_title 超限或为空 ({len(nt)}): {u}")
        if not nd or len(nd) > 155:
            errs.append(f"meta new_desc 超限或为空 ({len(nd)}): {u}")
    for u in page_urls:
        if u not in seen:
            errs.append(f"meta-rewrite.csv 缺少页面: {u}")

    # llms-full
    llms = (dist_dir / "llms-full.txt").read_text(encoding="utf-8")
    for u in page_urls + sorted(blog_urls) + [f"{BASE}/blog"]:
        if u not in llms:
            errs.append(f"llms-full.txt 未覆盖: {u}")

    # jsonld
    jdir = dist_dir / "jsonld"
    jfiles = sorted(jdir.glob("*.json")) if jdir.is_dir() else []
    if len(jfiles) != len(blog_routes):
        errs.append(f"jsonld 文件数 {len(jfiles)} != 文章数 {len(blog_routes)}")
    for jf in jfiles:
        try:
            data = json.loads(jf.read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            errs.append(f"jsonld 无法解析: {jf.name}: {e}")
            continue
        blob = json.dumps(data)
        for t in ("BlogPosting", "FAQPage", "BreadcrumbList"):
            if t not in blob:
                errs.append(f"jsonld 缺少 {t}: {jf.name}")
        if "Question" not in blob:
            errs.append(f"jsonld FAQPage 无 Question: {jf.name}")

    # feed
    try:
        root = ET.parse(dist_dir / "feed.xml").getroot()
        items = root.findall("./channel/item")
        if len(items) != len(blog_routes):
            errs.append(f"feed.xml 条目数 {len(items)} != 文章数 {len(blog_routes)}")
        for it in items:
            if not it.findtext("title") or not it.findtext("link"):
                errs.append("feed.xml 条目缺少 title/link")
    except ET.ParseError as e:
        errs.append(f"feed.xml 无法解析: {e}")

    # sitemap
    try:
        sroot = ET.parse(dist_dir / "sitemap.xml").getroot()
        locs = {e.text for e in sroot.findall("s:url/s:loc", NS)}
        for u in page_urls + sorted(blog_urls) + [f"{BASE}/blog"]:
            if u not in locs:
                errs.append(f"sitemap.xml 缺少: {u}")
    except ET.ParseError as e:
        errs.append(f"sitemap.xml 无法解析: {e}")

    return errs


def live_check(urls: list[str]) -> list[str]:
    errs = []
    for u in urls:
        p = subprocess.run(["curl", "-sS", "-o", "/dev/null", "-w", "%{http_code}", "-L", "-m", "20", u],
                           capture_output=True, text=True)
        code = p.stdout.strip()
        if code != "200":
            errs.append(f"live {u} -> HTTP {code or p.stderr.strip()}")
    return errs


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist", default=str(root / "dist"))
    ap.add_argument("--audit", default=None)
    ap.add_argument("--live", action="store_true")
    a = ap.parse_args()
    audit = Path(a.audit) if a.audit else _latest_audit(root)
    errs = verify(Path(a.dist), audit)
    if a.live:
        errs += live_check([f"{BASE}/blog", f"{BASE}/llms-full.txt", f"{BASE}/feed.xml", f"{BASE}/llms.txt", f"{BASE}/sitemap.xml"])
    if errs:
        print(f"FAIL: {len(errs)} 个问题")
        for e in errs:
            print("  -", e)
        return 1
    print("OK: dist 资产包校验通过" + ("（含 live 探测）" if a.live else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
