#!/usr/bin/env python3
"""校验 content/pages 下品类页扩写稿（frontmatter、长度、FAQ、内链）。

用法: python3 scripts/check_pages.py [file|dir]
退出码: 0 全部通过, 1 存在错误
"""
from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.parse import urlparse

sys.path.insert(0, str(Path(__file__).resolve().parent))
from check_content import parse_frontmatter, word_count, BASE  # noqa: E402

REQUIRED = ["title", "slug", "url", "description", "cluster"]
MIN_WORDS = 500


def check_file(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    fm = parse_frontmatter(text)
    errs: list[str] = []
    for k in REQUIRED:
        if not fm.get(k):
            errs.append(f"缺少 frontmatter 字段: {k}")
    if len(fm.get("title", "")) > 60:
        errs.append(f"title 过长 ({len(fm['title'])} > 60)")
    d = fm.get("description", "")
    if not (120 <= len(d) <= 165):
        errs.append(f"description 长度异常 ({len(d)}, 建议 140–155)")
    u = fm.get("url", "")
    if u and not u.startswith(BASE + "/products/"):
        errs.append(f"url 不规范: {u}")
    m = re.match(r"^---\s*\n.*?\n---\s*\n", text, re.S)
    body = text[m.end():] if m else text
    if word_count(body) < MIN_WORDS:
        errs.append(f"正文偏短 ({word_count(body)} 词, 目标 ≥{MIN_WORDS})")
    if len(re.findall(r"^# (.+)$", body, re.M)) != 1:
        errs.append("H1 数量 != 1")
    if len(re.findall(r"^## (.+)$", body, re.M)) < 3:
        errs.append("H2 分节少于 3 个")
    if len(re.findall(r"^\*\*Q\d+:", body, re.M)) < 3:
        errs.append("FAQ 少于 3 条")
    if "|" not in body:
        errs.append("缺少对比/选型表格")
    links = re.findall(r"\]\((https?://[^)]+)\)", body)
    internal = [x for x in links if urlparse(x).hostname in ("www.iguangyan.com", "iguangyan.com")]
    if len(set(internal)) < 4:
        errs.append(f"内链不足 ({len(set(internal))} 条, 目标 4–6)")
    if re.findall(r"\]\((?!https?://|#)([^)]+)\)", body):
        errs.append("存在相对链接")
    if "TODO" in body or "TBD" in body:
        errs.append("含未完成的 TODO/TBD 占位")
    return errs


def main() -> int:
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("content/pages")
    files = sorted(target.glob("*.md")) if target.is_dir() else [target]
    if not files:
        print("未找到品类页文件")
        return 1
    total = 0
    for f in files:
        errs = check_file(f)
        print(f"[{'OK' if not errs else f'FAIL ({len(errs)})'}] {f.name} — {word_count(f.read_text(encoding='utf-8'))} 词")
        for e in errs:
            print("    -", e)
        total += len(errs)
    print(f"\n共检查 {len(files)} 页, 问题 {total} 个")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main())
