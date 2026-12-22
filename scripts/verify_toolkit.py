#!/usr/bin/env python3
"""Contract verifier for the GUANGYAN Fiber Toolkit.

Zero third-party dependencies (stdlib only) so it can run in the existing
audit / content-check CI. It checks the things that break silently in a
static app: an element id that app.js reads but index.html does not define,
a translation key that exists in English but not in Chinese, a calculation
helper that was renamed, a product link that points at a page that no longer
exists, and a meta tag that drifted past the repo length limits.

Usage:
    python3 scripts/verify_toolkit.py            # offline contract checks
    python3 scripts/verify_toolkit.py --live     # also re-check product URLs over HTTP
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOLKIT = ROOT / "tools" / "fiber-toolkit"

TITLE_MAX = 60
DESC_MAX = 155

problems = []
notes = []


def fail(msg: str) -> None:
    problems.append(msg)


def ok(msg: str) -> None:
    notes.append(msg)


def read(name: str) -> str:
    path = TOOLKIT / name
    if not path.exists():
        fail("missing file: %s" % path.relative_to(ROOT))
        return ""
    return path.read_text(encoding="utf-8")


def check_ids(html: str, js: str) -> None:
    defined = set(re.findall(r'id="([^"]+)"', html))
    defined |= set(re.findall(r'id="([^"]+)"', js))
    used = set(re.findall(r"byId\('([^']+)'\)", js))
    missing = sorted(used - defined)
    if missing:
        fail("app.js reads element ids that index.html does not define: %s" % ", ".join(missing))
    else:
        ok("element id contract: %d ids defined, %d referenced, no orphans" % (len(defined), len(used)))


def dict_keys(js: str) -> dict:
    start = js.find("var DICT = {")
    if start < 0:
        fail("app.js has no DICT block")
        return {"en": set(), "zh": set()}
    zh_at = js.find("zh: {", start)
    en_block = js[start: zh_at if zh_at > 0 else len(js)]
    zh_block = js[zh_at:] if zh_at > 0 else ""
    key_re = re.compile(r"'([A-Za-z0-9_.]+)':")
    return {"en": set(key_re.findall(en_block)), "zh": set(key_re.findall(zh_block))}


def check_i18n(html: str, js: str) -> None:
    keys = dict_keys(js)
    used_en = set(re.findall(r'data-i18n="([^"]+)"', html))
    used_ph = set(re.findall(r'data-i18n-ph="([^"]+)"', html))
    used = used_en | used_ph
    missing_en = sorted(k for k in used if k not in keys["en"])
    missing_zh = sorted(k for k in used if k not in keys["zh"])
    if missing_en:
        fail("translation keys used in index.html but missing from the English dictionary: %s" % ", ".join(missing_en))
    if missing_zh:
        fail("translation keys used in index.html but missing from the Chinese dictionary: %s" % ", ".join(missing_zh))
    if not missing_en and not missing_zh:
        ok("i18n contract: %d keys used, present in EN and ZH" % len(used))
    for lang in ("en", "zh"):
        unused = sorted(keys[lang] - used)
        if unused:
            notes.append("note: %d dictionary keys not referenced by index.html (%s)" % (len(unused), lang))


def check_calc_api(html: str, js: str, calc: str) -> None:
    used = set(re.findall(r"(?<!window\.)G\.([A-Za-z_][A-Za-z0-9_]*)", js))
    exported = set(re.findall(r"^\s{4}([A-Za-z_][A-Za-z0-9_]*):", calc, re.M))
    missing = sorted(used - exported)
    if missing:
        fail("app.js calls calc helpers that calc.js does not export: %s" % ", ".join(missing))
    else:
        ok("calculation API contract: %d helpers used, all exported" % len(used))


def product_paths(js: str) -> list:
    paths = {}
    block = re.search(r"var paths = \{(.*?)\};", js, re.S)
    if block:
        for key, value in re.findall(r"(\w+):\s*'([\w-]+)'", block.group(1)):
            paths[key] = value
    out = []
    for match in re.finditer(
        r"(\w+): \{\s*\n\s*url: SITE \+ '/products/([\w-]+)',(.*?)\n\s*\},?", js, re.S
    ):
        key, cat, body = match.group(1), match.group(2), match.group(3)
        for slug in re.findall(r"slug: '([^']+)'", body):
            out.append("%s/%s" % (paths.get(key, cat), slug))
        out.append(cat)
    seen = []
    for item in out:
        if item not in seen:
            seen.append(item)
    return seen


def check_product_links(js: str, live: bool) -> None:
    paths = product_paths(js)
    if not paths:
        fail("could not parse any product paths out of app.js")
        return
    if not live:
        ok("product link inventory: %d paths parsed (use --live to re-check HTTP status)" % len(paths))
        notes.append("parsed: %s" % ", ".join(paths))
        return
    bad = []
    flaky = []
    for path in paths:
        url = "https://www.iguangyan.com/products/%s" % path
        status = None
        last_error = ""
        for attempt in range(3):
            try:
                request = urllib.request.Request(url, method="GET", headers={"User-Agent": "guangyan-verify/1.0"})
                with urllib.request.urlopen(request, timeout=30) as response:
                    status = response.status
                    break
            except urllib.error.HTTPError as exc:
                status = exc.code
                last_error = str(exc)
                break
            except Exception as exc:  # noqa: BLE001
                last_error = str(exc)
        if status == 200:
            continue
        if status is None:
            flaky.append("%s -> %s" % (url, last_error))
        else:
            bad.append("%s -> HTTP %s" % (url, status))
    if bad:
        fail("product links that did not return 200: %s" % "; ".join(bad))
    else:
        ok("product links: %d paths returned HTTP 200" % (len(paths) - len(flaky)))
    for item in flaky:
        notes.append("note: %s did not answer after 3 attempts (site timeouts seen in other checks too)" % item)


def check_meta(html: str) -> None:
    title = re.search(r"<title>(.*?)</title>", html, re.S)
    desc = re.search(r'name="description" content="([^"]*)"', html)
    if not title:
        fail("index.html has no <title>")
    elif len(title.group(1).strip()) > TITLE_MAX:
        fail("title is %d characters, limit is %d" % (len(title.group(1).strip()), TITLE_MAX))
    else:
        ok("title length %d <= %d" % (len(title.group(1).strip()), TITLE_MAX))
    if not desc:
        fail("index.html has no meta description")
    elif len(desc.group(1).strip()) > DESC_MAX:
        fail("meta description is %d characters, limit is %d" % (len(desc.group(1).strip()), DESC_MAX))
    else:
        ok("meta description length %d <= %d" % (len(desc.group(1).strip()), DESC_MAX))


def check_jsonld(html: str) -> None:
    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
    if not blocks:
        fail("index.html has no JSON-LD block")
        return
    for index, block in enumerate(blocks):
        try:
            data = json.loads(block)
        except json.JSONDecodeError as exc:
            fail("JSON-LD block %d does not parse: %s" % (index + 1, exc))
            return
        types = []
        graph = data.get("@graph") if isinstance(data, dict) else None
        if graph:
            types = [item.get("@type") for item in graph]
        elif isinstance(data, dict):
            types = [data.get("@type")]
        ok("JSON-LD block %d parses, types: %s" % (index + 1, ", ".join(str(t) for t in types)))


def run_unit_test() -> None:
    script = TOOLKIT / "test-calc.js"
    if not script.exists():
        fail("test-calc.js is missing")
        return
    try:
        result = subprocess.run(
            ["node", str(script)], capture_output=True, text=True, timeout=120, cwd=str(ROOT)
        )
    except FileNotFoundError:
        notes.append("note: node is not installed, skipped the calculation self-test")
        return
    if result.returncode != 0:
        fail("calculation self-test failed:\n%s" % result.stdout.strip()[-1500:])
    else:
        last = [line for line in result.stdout.strip().splitlines() if line.strip()][-1]
        ok("calculation self-test: %s" % last)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--live", action="store_true", help="re-check product URLs over HTTP")
    args = parser.parse_args()

    html = read("index.html")
    js = read("app.js")
    calc = read("calc.js")
    if not (html and js and calc):
        print("FAIL  missing toolkit files")
        return 1

    check_ids(html, js)
    check_i18n(html, js)
    check_calc_api(html, js, calc)
    check_meta(html)
    check_jsonld(html)
    check_product_links(js, args.live)
    run_unit_test()

    for note in notes:
        print("ok    %s" % note)
    for problem in problems:
        print("FAIL  %s" % problem)
    print("")
    if problems:
        print("FAIL  %d problem(s) found" % len(problems))
        return 1
    print("PASS  fiber toolkit contract verified")
    return 0


if __name__ == "__main__":
    sys.exit(main())
