#!/usr/bin/env python3
"""多维度视觉/UX/转化/品牌/GEO 页面审计打分（纯标准库，无外部依赖）。

用途：对标自家页面与竞对官网/博客，把「审美是否在线」拆成可复算的客观指标。
5 个维度（各 0–100）：
  - visual       视觉层次与内容图像丰富度（权重 25%）
  - ux           交互与阅读体验（权重 20%）
  - conversion   询盘转化与客户体验（权重 25%）
  - brand_trust  信任背书与品牌一致性（权重 15%）
  - seo_geo      语义结构与内容深度（权重 15%）

用法:
    python3 scripts/audit_ux_benchmark.py --snapshot DIR   # 读本地 *.html 快照
    python3 scripts/audit_ux_benchmark.py --url NAME=https://... [--out report.json]
"""
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

WEIGHTS = {
    "visual": 0.25,
    "ux": 0.20,
    "conversion": 0.25,
    "brand_trust": 0.15,
    "seo_geo": 0.15,
}


def clamp(v: float, lo: float = 0.0, hi: float = 100.0) -> float:
    return round(max(lo, min(hi, v)), 1)


def strip_text(html: str) -> str:
    t = re.sub(r"<script\b.*?</script>|<style\b.*?</style>", " ", html, flags=re.S | re.I)
    return re.sub(r"<[^>]+>", " ", t)


def content_images(html: str) -> list[str]:
    """排除 logo / 小尺寸角标后的正文/场景图片标签。"""
    imgs = re.findall(r"<img\b[^>]*>", html, flags=re.I)
    out = []
    for tag in imgs:
        alt = (re.search(r'alt="([^"]*)"', tag, re.I) or [None, ""])[1]
        if alt.strip().upper() == "GUANGYAN":
            continue
        m_w = re.search(r'width="(\d+)"', tag, re.I)
        if m_w and int(m_w.group(1)) <= 60:
            continue
        out.append(tag)
    return out


def analyze(html: str) -> dict:
    text = strip_text(html)
    words = len(text.split())
    h1s = re.findall(r"<h1\b[^>]*>(.*?)</h1>", html, re.S | re.I)
    h2_count = len(re.findall(r"<h2\b", html, re.I))
    h3_count = len(re.findall(r"<h3\b", html, re.I))
    imgs = re.findall(r"<img\b[^>]*>", html, re.I)
    cimgs = content_images(html)
    alt_ok = sum(1 for i in cimgs if (re.search(r'alt="([^"]+)"', i) or [None, ""])[1].strip())
    tables = len(re.findall(r"<table\b", html, re.I))
    forms = len(re.findall(r"<form\b", html, re.I))
    links = re.findall(r'href="([^"]+)"', html, re.I)
    wa = sum(1 for l in links if "wa.me" in l or "whatsapp" in l.lower())
    mailto = sum(1 for l in links if l.startswith("mailto:"))
    tel = sum(1 for l in links if l.startswith("tel:"))
    anchors = sum(1 for l in links if l.startswith("#") and len(l) > 1)
    ld_types = set(re.findall(r'"@type"\s*:\s*"(\w+)"', html))
    title_m = re.search(r"<title>(.*?)</title>", html, re.S | re.I)
    title = (title_m.group(1).strip() if title_m else "")
    desc_m = re.search(r'<meta[^>]+name="description"[^>]+content="([^"]*)"', html, re.I)
    if not desc_m:
        desc_m = re.search(r'<meta[^>]+content="([^"]*)"[^>]+name="description"', html, re.I)
    desc = desc_m.group(1) if desc_m else ""

    # 1. visual（注：衡量“结构与视觉资产就绪度”，非浏览器截图审美盲评分）
    vis = 25.0
    vis += min(len(cimgs), 8) * 5.0                      # 最多 +40：正文/场景图 ≥8 张拿满
    vis += min(h2_count, 6) * 3.0                        # 最多 +18：分区层次
    vis += min(tables, 2) * 6.0                          # 最多 +12：参数/对比表视觉锚点
    vis += 5.0 if "<video" in html.lower() else 0.0      # 视频加分
    vis -= 10.0 if len(h1s) != 1 else 0.0                # 单 H1 版式纪律
    if cimgs:
        # 河鼓复核：缺 alt 与缺 width/height（CLS 风险）按比例扣分
        vis -= 15.0 * (1.0 - alt_ok / len(cimgs))
        no_dim = sum(1 for i in cimgs if not (re.search(r'width="\d+"', i) and re.search(r'height="\d+"', i)))
        vis -= min(15.0, no_dim * 3.0)
        visual = clamp(vis)
    else:
        # 正文/列表 0 张内容图：视觉就绪度硬封顶 40
        visual = min(clamp(vis), 40.0)

    # 2. ux
    ux = 30.0 if 'name="viewport"' in html else 0.0
    ux += 15.0 if anchors >= 3 else (8.0 if anchors >= 1 else 0.0)  # 页内锚点/目录跳转
    ux += 10.0 if tables == 0 or re.search(r'overflow-x[^"\']*"|overflow-x-auto', html) else 0.0
    ux += 10.0 if h2_count >= 3 else 0.0
    ux += 5.0 if h3_count >= 2 else 0.0
    ux += 10.0 if re.search(r'aria-expanded|<details\b', html, re.I) else 0.0
    ux += 10.0 if 600 <= words <= 4500 else (4.0 if words >= 300 else 0.0)
    ux = clamp(ux)

    # 3. conversion（B2B 通用：兼容中国工厂 OEM/WhatsApp 与欧美品牌分销/distributor 双模式）
    dealer_links = sum(1 for l in links if re.search(r"distributor|dealer|where-to-buy|where_to_buy|reseller", l, re.I))
    conv = 0.0
    conv += 20.0 if (forms >= 1 or dealer_links >= 1) else 0.0
    conv += min(wa, 2) * 7.5 if wa else (15.0 if dealer_links >= 1 else 0.0)
    conv += 10.0 if mailto else 0.0
    conv += 10.0 if tel else 0.0
    quote_hits = len(set(re.findall(r"(?:Get a (?:Free )?Quote|Request a Quote|Request Factory Quote|Contact Us|Contact Sales|Request Demo|Get Quote|Buy Now|Shop Now|WhatsApp)", html, re.I)))
    conv += min(quote_hits, 4) * 7.5
    conv += 10.0 if re.search(r'id="quote-form"|href="#quote-form"|btn-primary|button-primary', html, re.I) else 0.0
    # 上下文预填能力（表单 products 带默认值，或 WhatsApp 带 ?text= 预填文案）
    prefill = bool(re.search(r'<input[^>]+name="products"[^>]+value="[^"]+"', html) or any("?text=" in l for l in links if "wa.me" in l))
    conv += 5.0 if prefill else 0.0
    conversion = clamp(conv)

    # 4. brand_trust（品牌中立信任信号：不绑定 GUANGYAN 专属色值/OEM 口径）
    trust = 0.0
    trust += 15.0 if "Organization" in ld_types else 0.0
    cert_hits = sum(1 for kw in ("ISO9001", "ISO 9001", "CE", "FCC", "RoHS", "TÜV", "UL ") if re.search(re.escape(kw), text, re.I))
    trust += min(cert_hits, 3) * 5.0
    trust += 15.0 if re.search(r"warranty|guarantee|technical support", text, re.I) else 0.0
    trust += 15.0 if re.search(r"factory|manufacturer|since (?:19|20)\d\d|established in (?:19|20)\d\d", text, re.I) else 0.0
    trust += 15.0 if re.search(r"\bOEM\b|\bMOQ\b|\bbulk\b|distributor|dealer", text, re.I) else 0.0
    trust += 10.0 if "BreadcrumbList" in ld_types else 0.0
    trust += 15.0 if ("PostalAddress" in ld_types or "ContactPoint" in ld_types or tel or mailto) else 0.0
    brand_trust = clamp(trust)

    # 5. seo_geo
    seo = 0.0
    seo += 15.0 if 30 <= len(title) <= 60 else (7.0 if title else 0.0)
    seo += 15.0 if 120 <= len(desc) <= 160 else (7.0 if desc else 0.0)
    seo += 10.0 if re.search(r'rel="canonical"', html) else 0.0
    seo += 10.0 if len(h1s) == 1 else 0.0
    seo += 10.0 if words >= 800 else (5.0 if words >= 400 else 0.0)
    art_types = {"Article", "BlogPosting", "Product", "ItemList"}
    seo += 15.0 if art_types & ld_types else 0.0
    seo += 15.0 if "FAQPage" in ld_types else 0.0
    if cimgs:
        seo += 10.0 * (alt_ok / len(cimgs))
    else:
        seo += 5.0  # 无内容图：中性扣分而非满分（已在 visual 扣重分）
    seo_geo = clamp(seo)

    scores = {
        "visual": visual,
        "ux": ux,
        "conversion": conversion,
        "brand_trust": brand_trust,
        "seo_geo": seo_geo,
    }
    overall = clamp(sum(scores[k] * WEIGHTS[k] for k in WEIGHTS))
    return {
        "scores": scores,
        "overall": overall,
        "metrics": {
            "words": words, "h1_count": len(h1s), "h2_count": h2_count, "h3_count": h3_count,
            "content_imgs": len(cimgs), "content_imgs_with_alt": alt_ok,
            "tables": tables, "forms": forms, "whatsapp_links": wa, "anchor_links": anchors,
        },
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--snapshot", help="包含 <name>.html 快照的目录（同级 summary.json 提供 URL 映射）")
    ap.add_argument("--url", action="append", default=[], help="NAME=URL，可多次")
    ap.add_argument("--out", help="输出 JSON 路径")
    a = ap.parse_args()

    results = {}
    if a.snapshot:
        d = Path(a.snapshot)
        urls = {}
        if (d / "summary.json").is_file():
            urls = {k: v.get("url", "") for k, v in json.loads((d / "summary.json").read_text()).items()}
        for f in sorted(d.glob("*.html")):
            results[f.stem] = {"url": urls.get(f.stem, ""), **analyze(f.read_text(encoding="utf-8", errors="ignore"))}
    for item in a.url:
        name, u = item.split("=", 1)
        from urllib.request import Request, urlopen
        html = urlopen(Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=20).read().decode("utf-8", "ignore")
        results[name] = {"url": u, **analyze(html)}

    out = json.dumps(results, ensure_ascii=False, indent=2)
    if a.out:
        Path(a.out).write_text(out + "\n", encoding="utf-8")
    for name, r in sorted(results.items(), key=lambda kv: -kv[1]["overall"]):
        s = r["scores"]
        print(f"{name:24s} overall={r['overall']:5.1f} | vis={s['visual']:5.1f} ux={s['ux']:5.1f} conv={s['conversion']:5.1f} brand={s['brand_trust']:5.1f} seo={s['seo_geo']:5.1f} | imgs={r['metrics']['content_imgs']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
