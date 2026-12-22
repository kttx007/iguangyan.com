#!/usr/bin/env python3
"""IndexNow 批量提交 URL。

用法:
    INDEXNOW_KEY=<key> python3 scripts/indexnow.py --dry-run
    INDEXNOW_KEY=<key> python3 scripts/indexnow.py                  # 提交 sitemap 全部 URL
    INDEXNOW_KEY=<key> python3 scripts/indexnow.py --urls u1 u2
    INDEXNOW_KEY=<key> python3 scripts/indexnow.py --changed-since 2026-12-22

前提: 站点根目录已放置 https://www.iguangyan.com/<key>.txt，内容为 key 字符串。
"""
from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

SITE = "https://www.iguangyan.com"
ENDPOINT = "https://api.indexnow.org/indexnow"
KEY_LOCATION_TEMPLATE = SITE + "/{key}.txt"


def fetch(url: str) -> str:
    p = subprocess.run(["curl", "-sS", "-m", "25", url], capture_output=True)
    if p.returncode != 0:
        raise RuntimeError(p.stderr.decode("utf-8", "replace").strip())
    return p.stdout.decode("utf-8", "replace")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--urls", nargs="+", default=None)
    ap.add_argument("--changed-since", default=None, help="只提交 audit 报告中 lastmod >= 该日期的 URL")
    ap.add_argument("--key", default=None)
    args = ap.parse_args()

    key = args.key or os.environ.get("INDEXNOW_KEY", "")
    urls = args.urls
    if not urls:
        xml = fetch(SITE + "/sitemap.xml")
        entries = re.findall(r"<url>\s*<loc>\s*([^<\s]+)\s*</loc>\s*(?:<lastmod>\s*([^<\s]+)\s*</lastmod>)?", xml)
        urls = [u for u, lm in entries if not args.changed_since or (lm and lm >= args.changed_since)]
    if not urls:
        print("没有可提交的 URL")
        return 0

    if args.dry_run:
        print("DRY RUN — 将提交以下 URL:")
        for u in urls:
            print(" ", u)
        print(f"Key: {key[:4]}*** (需与站点根目录 {KEY_LOCATION_TEMPLATE.format(key='<key>')} 一致)")
        return 0

    if not key:
        print("缺少 INDEXNOW_KEY 环境变量或 --key 参数")
        return 2

    payload = {
        "host": urlparse_host(SITE),
        "key": key,
        "keyLocation": KEY_LOCATION_TEMPLATE.format(key=key),
        "urlList": urls,
    }
    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            print(f"IndexNow 提交成功: HTTP {resp.status}, {len(urls)} URLs, {datetime.now(timezone.utc).isoformat(timespec='seconds')}")
    except urllib.error.HTTPError as e:  # noqa: E722
        print(f"IndexNow 提交失败: HTTP {e.code} {e.read().decode('utf-8', 'replace')[:300]}")
        return 1
    except Exception as e:  # noqa: BLE001
        print(f"IndexNow 请求异常: {e}")
        return 1
    return 0


def urlparse_host(u: str) -> str:
    from urllib.parse import urlparse
    return urlparse(u).hostname or ""


if __name__ == "__main__":
    sys.exit(main())
