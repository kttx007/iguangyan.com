#!/usr/bin/env python3
"""校验 content/blog 下 Markdown 文章的 frontmatter、长度、内链与 FAQ。

用法: python3 scripts/check_content.py [file|dir]
退出码: 0 全部通过, 1 存在错误
"""
from __future__ import annotations

import re
import sys
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

BASE = "https://www.iguangyan.com"
REQUIRED = ["title", "slug", "description", "date", "updated", "author", "cluster", "primary_keyword", "status"]


def parse_frontmatter(text: str) -> dict[str, str]:
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n", text, re.S)
    if not m:
        return {}
    out: dict[str, str] = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            v = v.strip().strip('"').strip("'")
            out[k.strip()] = v
    return out


def word_count(body: str) -> int:
    clean = re.sub(r"```.*?```", " ", body, flags=re.S)
    clean = re.sub(r"<[^>]+>", " ", clean)
    return len(clean.split())


def check_file(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    fm = parse_frontmatter(text)
    errs: list[str] = []
    for k in REQUIRED:
        if not fm.get(k):
            errs.append(f"缺少 frontmatter 字段: {k}")
    if fm.get("status") not in ("draft", "published"):
        errs.append(f"status 取值异常: {fm.get('status')!r} (应为 draft 或 published)")
    try:
        d = date.fromisoformat(fm.get("date", ""))
        u = date.fromisoformat(fm.get("updated", ""))
        if u < d:
            errs.append(f"updated ({u}) 早于 date ({d})")
        if d > date.today() or u > date.today():
            errs.append(f"发布/更新日期为未来日期 (date={d}, updated={u})")
    except ValueError:
        errs.append(f"日期格式须为 YYYY-MM-DD: date={fm.get('date')!r}, updated={fm.get('updated')!r}")
    body = text[re.match(r"^---\s*\n.*?\n---\s*\n", text, re.S).end():] if parse_frontmatter(text) else text
    title = fm.get("title", "")
    desc = fm.get("description", "")
    if len(title) > 60:
        errs.append(f"title 过长 ({len(title)} > 60)")
    if not (120 <= len(desc) <= 165):
        errs.append(f"description 长度异常 ({len(desc)}, 建议 140–155)")
    wc = word_count(body)
    if wc < 800:  # 草稿阶段阈值，正式发布 ≥1200
        errs.append(f"正文偏短 ({wc} 词, 发布标准 ≥1200)")
    h1 = re.findall(r"^# (.+)$", body, re.M)
    if len(h1) != 1:
        errs.append(f"H1 数量={len(h1)} (应为 1)")
    if len(re.findall(r"^## (.+)$", body, re.M)) < 3:
        errs.append("H2 分节少于 3 个")
    if "**Q1:" not in body or "**Q2:" not in body or "**Q3:" not in body:
        errs.append("FAQ 少于 3 条 (Q1/Q2/Q3)")
    if ">" not in body[:400]:
        errs.append("开头缺少答案块 (引用段)")
    links = re.findall(r"\]\((https?://[^)]+)\)", body)
    internal = [u for u in links if urlparse(u).hostname in ("www.iguangyan.com", "iguangyan.com")]
    if len(set(internal)) < 4:
        errs.append(f"内链不足 ({len(set(internal))} 条, 目标 4–6)")
    for u in internal:
        if not u.startswith(BASE):
            errs.append(f"内链域名/协议不规范: {u}")
    bad = re.findall(r"\]\((?!https?://|#)([^)]+)\)", body)
    if bad:
        errs.append(f"存在相对链接 (发布时需绝对 URL): {bad[:3]}")
    if "TODO" in body or "TBD" in body:
        errs.append("含未完成的 TODO/TBD 占位")
    return errs


def main() -> int:
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("content/blog")
    files = sorted(target.glob("*.md")) if target.is_dir() else [target]
    if not files:
        print("未找到文章文件")
        return 1
    total_errors = 0
    for f in files:
        errs = check_file(f)
        wc = word_count(f.read_text(encoding="utf-8"))
        status = "OK" if not errs else f"FAIL ({len(errs)})"
        print(f"[{status}] {f.name} — {wc} 词")
        for e in errs:
            print(f"    - {e}")
        total_errors += len(errs)
    print(f"\n共检查 {len(files)} 篇, 问题 {total_errors} 个")
    return 1 if total_errors else 0


if __name__ == "__main__":
    sys.exit(main())
