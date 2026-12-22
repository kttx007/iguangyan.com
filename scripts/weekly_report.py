#!/usr/bin/env python3
"""生成周报骨架 data/weekly/YYYY-Www.md（不覆盖已存在文件）。

用法: python3 scripts/weekly_report.py [--date YYYY-MM-DD]
"""
from __future__ import annotations

import argparse
import glob
import sys
from datetime import date
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--date", default=None)
    args = ap.parse_args()
    d = date.fromisoformat(args.date) if args.date else date.today()
    iso = d.isocalendar()
    stamp = f"{iso.year}-W{iso.week:02d}"
    audits = sorted(glob.glob("data/site-crawl/audit-*.md"))
    audit_line = audits[-1] if audits else "未找到（先运行 scripts/audit_site.py）"

    out = Path("data/weekly")
    out.mkdir(parents=True, exist_ok=True)
    path = out / f"{stamp}.md"
    if path.exists():
        print(f"周报已存在: {path}")
        return 0

    content = f"""# 周报 — {stamp}（{d.isoformat()}）

## 1. 技术健康（自动审计）
- 审计快照: `{audit_line}`
- 页面数 / HTTP 200 / 断链 / 薄页(<300词) / title超长 / description超长: 待填
- 本周修复: 待填

## 2. 收录与索引（GSC / Bing）
- sitemap URL: 64 | 已编入索引: 待接入 | 未收录: 待接入
- 本周请求收录 URL: 待填
- IndexNow 推送: 待填

## 3. 内容与关键词
- 本周发布文章: 待填（参考 `data/content-calendar.csv`）
- 新增/更新页面: 待填
- GSC 查询词亮点（位置 4–20）: 待接入

## 4. 内链与外链
- 内链低入链页变化: 待填（运行 `python3 scripts/linkgraph.py`）
- 本周外链推进: 待填（参考 `data/link-prospects.csv`）

## 5. 流量与转化（GA4）
- 自然会话: 待接入 | 询盘事件: 待接入
- 国家/设备观察: 待接入

## 6. 下周计划（P0 / P1）
1. 待填
2. 待填
"""
    path.write_text(content, encoding="utf-8")
    print(f"已生成周报骨架: {path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
