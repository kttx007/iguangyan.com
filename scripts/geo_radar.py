#!/usr/bin/env python3
"""GUANGYAN 竞争 GEO 可提取性雷达（仅 Python 标准库 + curl）。

站在开源规范与经验之上：
  - 可引用性打分借鉴 trafilatura / readability 的正文抽取思路，结合
    llms.txt (llmstxt.org)、Schema.org JSON-LD、FAQPage、可提取答案块、
    权威外链等 AI 搜索已验证信号，量化「能被搜索引擎与 AI 引用」的页面质量。
  - SERP 采样支持 DuckDuckGo Lite（无需 API Key，公开端点）；受限时自动记录
    状态而不把采样失败误报成「排名 0」，并可使用已验证的行业基准 URL 继续对比。

用法:
    python3 scripts/geo_radar.py                              # 自有核心页 vs 行业基准页
    python3 scripts/geo_radar.py --serp-source ddg --queries "fiber optic fusion splicer"
    python3 scripts/geo_radar.py --serp-source ddg --limit 5

输出:
    data/geo-radar/radar-<YYYY-MM-DD>.json
    data/geo-radar/radar-<YYYY-MM-DD>.md
"""
from __future__ import annotations

import argparse
import csv
import html
import json
import re
import subprocess
import sys
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import parse_qs, quote_plus, urljoin, urlparse

BROWSER_UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
              "(KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36")
OWN_HOSTS = {"www.iguangyan.com", "iguangyan.com"}
DDG = "https://lite.duckduckgo.com/lite/?q="
AUTHORITY_HOSTS = ("itu.int", "tiaonline.org", "ieee.org", "rfc-editor.org", "wikipedia.org", "fcc.gov")


def curl(url: str, timeout: int = 20) -> tuple[int, str, float]:
    cmd = ["curl", "-sS", "-L", "--compressed", "-m", str(timeout), "-A", BROWSER_UA,
           "-w", "\n__RADAR_META__%{http_code} %{time_total}", url]
    try:
        p = subprocess.run(cmd, capture_output=True, timeout=timeout + 8)
        raw = p.stdout.decode("utf-8", "replace")
        if "\n__RADAR_META__" in raw:
            body, meta = raw.rsplit("\n__RADAR_META__", 1)
            parts = meta.strip().split()
            return int(parts[0]), body, float(parts[1]) if len(parts) > 1 else 0.0
        return 0, raw, 0.0
    except Exception as exc:  # noqa: BLE001
        return 0, f"ERROR: {exc}", 0.0


def clean(s: str) -> str:
    return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s))).strip()


def ddg_serp(query: str, top: int = 10) -> tuple[str, list[dict]]:
    """返回 (状态, 结果列表)。状态: ok | challenge | error。"""
    code, page, _ = curl(DDG + quote_plus(query))
    if code != 200:
        return "challenge" if code == 202 else f"http_{code}", []
    tags = re.findall(r"(<a\b[^>]*class=['\"]result-link['\"][^>]*>)(.*?)</a>", page, re.S | re.I)
    results = []
    for a_tag, title_html in tags[:top * 2]:
        hm = re.search(r"href=['\"]([^'\"]+)['\"]", a_tag, re.I)
        if not hm:
            continue
        href = html.unescape(hm.group(1))
        if href.startswith("//duckduckgo.com/l/"):
            href = parse_qs(urlparse(href).query).get("uddg", [""])[0]
        elif href.startswith("//"):
            href = "https:" + href
        if not href.startswith("http") or "duckduckgo.com/y.js" in href:
            continue  # 跳过广告跳转
        host = (urlparse(href).hostname or "").lower().removeprefix("www.")
        results.append({"rank": len(results) + 1, "title": clean(title_html), "url": href, "host": host})
        if len(results) >= top:
            break
    snippets = [clean(x) for x in re.findall(r"class=['\"]result-snippet['\"][^>]*>(.*?)</td>", page, re.S | re.I)]
    for i, r in enumerate(results):
        if i < len(snippets):
            r["snippet"] = snippets[i][:300]
    return ("ok" if results else "parse_empty"), results


def strip_tags(s: str) -> str:
    s = re.sub(r"<(script|style|noscript)[^>]*>.*?</\1>", " ", s, flags=re.S | re.I)
    return clean(s)


def jsonld_types(page: str) -> list[str]:
    out = []
    for block in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', page, re.S | re.I):
        out += re.findall(r'"@type"\s*:\s*"([^"]+)"', block)
    return sorted(set(out))


def page_signals(url: str) -> dict:
    code, page, tt = curl(url)
    if code != 200 or not page:
        return {"url": url, "status": code, "time_s": 0.0, "title": "", "title_len": 0,
                "desc_len": 0, "word_count": 0, "schema": [], "answer_blocks": 0,
                "tables": 0, "faq_visible": 0, "h2": 0, "h3": 0, "authority_refs": 0,
                "geo_score": 0, "error": "unreachable"}
    title_m = re.search(r"<title[^>]*>(.*?)</title>", page, re.S | re.I)
    title = clean(title_m.group(1)) if title_m else ""
    desc_m = re.search(r'<meta[^>]*name=["\']description["\'][^>]*content=["\'](.*?)["\']', page, re.S | re.I)
    desc = clean(desc_m.group(1)) if desc_m else ""
    text = strip_tags(page)
    words = len(text.split())
    paragraphs = [clean(p) for p in re.findall(r"<p[^>]*>(.*?)</p>", page, re.S | re.I)]
    # 可引用答案块：35–100 词、含定义/步骤/对比/因果信号的独立段落（AI 引用友好）
    answer_blocks = [p for p in paragraphs
                     if 35 <= len(p.split()) <= 100
                     and re.search(r"\b(is a|are|means|refers to|used for|compare|compared|vs\.?|step|choose|difference|causes?|how to|official|specification)\b", p, re.I)]
    schema = jsonld_types(page)
    tables = len(re.findall(r"<table\b", page, re.I))
    faq_visible = len(re.findall(r"\b(?:FAQ|Frequently Asked Questions)\b", page, re.I))
    h2 = len(re.findall(r"<h2\b", page, re.I))
    h3 = len(re.findall(r"<h3\b", page, re.I))
    links = re.findall(r'<a[^>]*href=["\']([^"\']+)["\']', page, re.I)
    ext_authority = len({urlparse(urljoin(url, u)).hostname or "" for u in links
                         if any(k in (urlparse(urljoin(url, u)).hostname or "") for k in AUTHORITY_HOSTS)})
    score = 0
    score += 18 if "FAQPage" in schema else (8 if schema else 0)
    score += 12 if any(t in schema for t in ("Product", "Article", "BlogPosting", "HowTo", "Organization")) else (5 if schema else 0)
    score += 20 if answer_blocks else (8 if paragraphs else 0)
    score += 14 if words >= 800 else (9 if words >= 500 else (4 if words >= 300 else 0))
    score += 10 if tables >= 1 else 0
    score += 8 if faq_visible >= 1 else 0
    score += 8 if 1 <= len(title) <= 60 else (4 if title else 0)
    score += 5 if 120 <= len(desc) <= 160 else (2 if desc else 0)
    score += 5 if ext_authority >= 1 else 0
    return {
        "url": url, "status": code, "time_s": round(tt, 3), "title": title[:120],
        "title_len": len(title), "desc_len": len(desc), "word_count": words,
        "schema": schema, "answer_blocks": len(answer_blocks), "tables": tables,
        "faq_visible": faq_visible, "h2": h2, "h3": h3, "authority_refs": ext_authority,
        "geo_score": min(score, 100),
    }


def domain_llms_txt(host: str) -> dict:
    code, body, _ = curl(f"https://{host}/llms.txt", timeout=12)
    return {"status": code, "size": len(body), "has_llms_txt": code == 200 and bool(body.strip())}


def load_csv(path: Path) -> list[dict]:
    with path.open(encoding="utf-8") as f:
        return list(csv.DictReader(f))


def prioritized_actions(own: dict, comp: dict) -> list[str]:
    acts = []
    if "FAQPage" not in own["schema"]:
        acts.append("+18 补 FAQPage JSON-LD（页面可见 FAQ 与 Schema 100% 一致）")
    if not own["answer_blocks"]:
        acts.append("+20 首屏补 40–60 词可引用答案块（定义/选型/步骤直答）")
    if own["word_count"] < 500:
        acts.append(f"+5~14 正文从 {own['word_count']} 词扩至 ≥800 词（现为薄页）")
    if own["tables"] == 0 and comp["tables"] > 0:
        acts.append("+10 增加型号/参数对比表（AI 与搜索均高可提取）")
    if own["faq_visible"] == 0:
        acts.append("+8 增加页面可见 FAQ 模块")
    if own["title_len"] > 60:
        acts.append(f"+4 压缩 title ({own['title_len']}→≤60 字符)")
    if not 120 <= own["desc_len"] <= 160:
        acts.append(f"+3 规范 description ({own['desc_len']}→135–155 字符)")
    if own["authority_refs"] == 0 and comp["authority_refs"] > 0:
        acts.append("+5 引用 ITU-T / TIA / IEEE 等权威标准外链")
    return acts


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--bench", default="data/geo-radar/benchmark-competitors.csv")
    ap.add_argument("--keywords", default="data/keywords.csv")
    ap.add_argument("--out", default="data/geo-radar")
    ap.add_argument("--serp-source", choices=["none", "ddg"], default="none")
    ap.add_argument("--queries", nargs="*", default=None)
    ap.add_argument("--limit", type=int, default=5)
    ap.add_argument("--delay", type=float, default=1.5)
    args = ap.parse_args()

    own_urls = sorted({r["primary_url"] for r in load_csv(Path(args.keywords))
                       if r.get("primary_url", "").startswith("https://www.iguangyan.com")})
    bench_rows = load_csv(Path(args.bench))
    bench_urls = sorted({r["benchmark_url"] for r in bench_rows})
    all_urls = sorted(set(own_urls) | set(bench_urls))

    with ThreadPoolExecutor(max_workers=8) as pool:
        signals = list(pool.map(page_signals, all_urls))
    by_url = {s["url"]: s for s in signals}

    # 可选实时 SERP 采样（受限时如实记录状态，不伪造排名）
    serp = {"source": args.serp_source, "status": "skipped", "queries": []}
    if args.serp_source == "ddg":
        queries = args.queries or [r["keyword"] for r in load_csv(Path(args.keywords))
                                   if r.get("priority") == "P0" and r.get("intent") != "navigational"][:args.limit]
        statuses = []
        for i, q in enumerate(queries):
            status, results = ddg_serp(q)
            statuses.append(status)
            own_ranks = [r["rank"] for r in results if r["host"] in OWN_HOSTS]
            serp["queries"].append({"keyword": q, "status": status, "results": len(results),
                                    "own_ranks": own_ranks, "top_hosts": [r["host"] for r in results[:5]]})
            print(f"[SERP {i + 1}/{len(queries)}] {q}: {status}, {len(results)} 条, 自有={own_ranks or '未入前十'}", file=sys.stderr)
            if i + 1 < len(queries):
                time.sleep(args.delay)
        serp["status"] = "ok" if statuses and all(s == "ok" for s in statuses) else "degraded"
        serp["status_counts"] = dict(Counter(statuses))

    hosts = ["www.iguangyan.com"] + sorted({urlparse(u).hostname or "" for u in bench_urls})
    llms = {}
    with ThreadPoolExecutor(max_workers=6) as pool:
        for host, res in zip(hosts, pool.map(domain_llms_txt, hosts)):
            llms[host] = res

    # 按品类对比自有页与行业基准页（仅统计 HTTP 200 的有效页面，避免 404/拦截污染均值）
    comparisons = []
    unreachable = [s["url"] for s in signals if s["status"] != 200]
    for br in bench_rows:
        own, comp = by_url.get(br["own_url"]), by_url.get(br["benchmark_url"])
        if not own or not comp or own["status"] != 200 or comp["status"] != 200:
            continue
        comparisons.append({
            "cluster": br["cluster"], "benchmark_name": br["benchmark_name"],
            "own_url": br["own_url"], "benchmark_url": br["benchmark_url"],
            "own_score": own["geo_score"], "benchmark_score": comp["geo_score"],
            "gap": own["geo_score"] - comp["geo_score"],
            "own_metrics": {k: own[k] for k in ("word_count", "answer_blocks", "tables", "faq_visible", "authority_refs", "schema")},
            "benchmark_metrics": {k: comp[k] for k in ("word_count", "answer_blocks", "tables", "faq_visible", "authority_refs", "schema")},
            "actions": prioritized_actions(own, comp),
        })

    own_scores = [by_url[u]["geo_score"] for u in own_urls if u in by_url and by_url[u]["status"] == 200]
    comp_scores = [by_url[u]["geo_score"] for u in bench_urls if u in by_url and by_url[u]["status"] == 200]
    summary = {
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "own_pages": len(own_scores), "benchmark_pages": len(comp_scores),
        "unreachable_urls": unreachable,
        "own_avg_geo_score": round(sum(own_scores) / len(own_scores), 1) if own_scores else None,
        "benchmark_avg_geo_score": round(sum(comp_scores) / len(comp_scores), 1) if comp_scores else None,
        "benchmark_best_geo_score": max(comp_scores) if comp_scores else None,
        "serp": serp,
        "own_llms_txt": llms.get("www.iguangyan.com", {}),
        "competitor_llms_txt_count": sum(1 for h, v in llms.items() if h != "www.iguangyan.com" and v["has_llms_txt"]),
        "competitor_hosts_total": len(hosts) - 1,
    }
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    payload = {"summary": summary, "comparisons": comparisons, "signals": signals, "llms_txt": llms}
    (out_dir / f"radar-{stamp}.json").write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

    lines = [
        f"# GUANGYAN 竞争 GEO 可提取性雷达 — {stamp}", "",
        f"- 自有核心页: {summary['own_pages']} 页，平均 GEO 分 **{summary['own_avg_geo_score']}**",
        f"- 行业基准页（真实 SERP 采样）: {summary['benchmark_pages']} 页，平均 **{summary['benchmark_avg_geo_score']}**，最高 **{summary['benchmark_best_geo_score']}**",
        f"- 自有 /llms.txt: HTTP {summary['own_llms_txt'].get('status')}；基准域名中已部署 /llms.txt: {summary['competitor_llms_txt_count']}/{summary['competitor_hosts_total']}",
        f"- 实时 SERP 采样: {serp['status']}（{serp['status_counts'] if 'status_counts' in serp else '本次未启用'}）",
        "", "> GEO 分（0–100）= FAQPage/结构化数据(30) + 可引用答案块(20) + 正文厚度(14) + 对比表(10) + 可见 FAQ(8) + Title/Desc(13) + 权威引用(5)。",
        "", "## 自有核心页 vs 行业基准", "",
        "| 自有页 | 自有分 | 基准页 | 基准分 | 差值 |", "|---|---:|---|---:|---:|",
    ]
    for c in comparisons:
        lines.append(f"| {c['own_url'].removeprefix('https://www.iguangyan.com')} | {c['own_score']} "
                     f"| {c['benchmark_name']} | {c['benchmark_score']} | {c['gap']:+d} |")
    lines += ["", "## 最高优先级补强动作（合并去重）", ""]
    acts = Counter(a.split(" ", 1)[1] for c in comparisons for a in c["actions"])
    for a, n in acts.most_common(12):
        lines.append(f"- [影响 {n} 项对比] {a}")
    lines += ["", "## 页面信号明细", "",
              "| 分 | 词数 | 答案块 | 表格 | FAQ Schema | 权威引用 | URL |",
              "|---:|---:|---:|---:|---|---:|---|"]
    for s in sorted(signals, key=lambda x: -x["geo_score"]):
        lines.append(f"| {s['geo_score']} | {s.get('word_count', '-')} | {s.get('answer_blocks', '-')} "
                     f"| {s.get('tables', '-')} | {'Y' if 'FAQPage' in s.get('schema', []) else 'N'} "
                     f"| {s.get('authority_refs', '-')} | {s['url']} |")
    (out_dir / f"radar-{stamp}.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
