#!/usr/bin/env python3
"""内链图谱分析：从最近的全站审计 JSON 计算入度、低入链页与孤岛页。

用法: python3 scripts/linkgraph.py [audit-json]
"""
from __future__ import annotations

import glob
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlparse

BASE = "https://www.iguangyan.com"


def path_of(url: str) -> str:
    p = urlparse(url).path.rstrip("/")
    return p or "/"


def main() -> int:
    if len(sys.argv) > 1:
        audit = Path(sys.argv[1])
    else:
        candidates = sorted(glob.glob("data/site-crawl/audit-*.json"))
        if not candidates:
            print("未找到审计快照，请先运行 python3 scripts/audit_site.py")
            return 1
        audit = Path(candidates[-1])

    data = json.loads(audit.read_text(encoding="utf-8"))
    pages = data["pages"]
    pages_by_path = {path_of(p["url"]): p for p in pages}
    incoming: dict[str, list[str]] = defaultdict(list)
    outgoing: dict[str, list[str]] = defaultdict(list)
    broken: list[tuple[str, str]] = []

    for p in pages:
        src = path_of(p["url"])
        for link in p["internal_links"]:
            dst = path_of(link)
            if dst not in pages_by_path:
                broken.append((src, dst))
                continue
            if dst != src:
                incoming[dst].append(src)
                outgoing[src].append(dst)

    deg = Counter({k: len(incoming.get(k, [])) for k in pages_by_path})
    orphans = [k for k in pages_by_path if deg[k] == 0]

    print(f"# 内链图谱 — {audit.name}")
    print(f"页面数: {len(pages_by_path)} | 内链边(去重): {sum(deg.values())} | 孤岛页: {len(orphans)} | 指向 sitemap 外的链接: {len(broken)}")
    print("\n## 入度分布")
    dist = Counter(deg.values())
    for k in sorted(dist):
        print(f"  {k} 条入链: {dist[k]} 页")
    print(f"  平均入链: {sum(deg.values()) / max(len(deg), 1):.2f}")

    print("\n## 低入链页面 (≤2)")
    for k, v in sorted(deg.items(), key=lambda x: (x[1], x[0])):
        if v <= 2:
            print(f"  {v:>2}  {k}")

    if orphans:
        print("\n## 孤岛页 (0 入链)")
        for k in orphans:
            print(f"  - {k}")

    if broken:
        print("\n## 指向 sitemap 外/异常的内链")
        for s, d in broken[:50]:
            print(f"  - {s} -> {d}")

    print("\n## 高入链页面 (Top 10)")
    for k, v in deg.most_common(10):
        print(f"  {v:>3}  {k}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
