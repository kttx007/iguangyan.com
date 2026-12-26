# GUANGYAN J14 Official Product Page (Brand V3.0 Reusable Master)

Target canonical route: `https://www.iguangyan.com/products/laser-rangefinder/j14-laser-rangefinder`  
Authoritative fact baseline: [`content/pages/j14-laser-rangefinder.md`](../../../content/pages/j14-laser-rangefinder.md) (J14 User Manual V1.1) & [`docs/10-site-facts.md`](../../../docs/10-site-facts.md)  
Reusable methodology in `skills-hub`: `skills/multimodal-content-architect/references/b2b-product-page-master-sop.md`

## Production File Architecture (Zero `.mp4`, Zero Mega-Base64 in Git)

- `index.html` — 7-screen Brand V3.0 semantic layout + synchronized `BreadcrumbList` / `Product` / `FAQPage` JSON-LD + embedded Fusion V3 workbench mount.
- `product.css` — Brand V3.0 tokens (`#2260AB`, `#FF840C <=5%`, `#F7F7F5`, `#FFFFFF`, `#14181D`, `#1E1E1E`), 0px architectural corners, full-bleed negative-space editorial typography for S1 Limestone Hero & S4 OEM CNC Fixture, responsive breakpoints (`1440 / 1024 / 768 / 390`), `overflow-x: clip`, `scroll-margin-top: 76px`.
- `fusion-widget.css` & `fusion-widget.js` — Cleanly scoped extraction of verified `../fusion/` V3 interactive experience (2D occluded interior + 1:1 ice-blue 7-segment LCD + lazy `../fusion/scene3d.js` + centered on-demand video modal).
- `product.js` — Unified `EN / 中文` switcher + 12-SKU configurator (`J14-D / J14-Y / J14-YS × 60/80/100/120 m`) bidirectionally synced across S1 Hero CTA, S6 SKU table, and S7 inline RFQ package generator.

## 7-Screen Master Blueprint (Reusable for K6, Y12, C03)

1. **S1 · Limestone Architectural Hero** — Negative-space editorial typography + 40–60 word GEO Answer Block + 12-SKU configurator + single `#2260AB` primary CTA.
2. **S2 · Core Capabilities** — 2:3 vertical handheld scale anchor + 2×2 buyer pain-point grid.
3. **S3 · Product-Native Interactive Verification** — Embedded lightweight 2D + lazy 3D + on-demand real footage modal.
4. **S4 · 20% Deep Space Craft & OEM Macro (`#14181D`)** — Text-free CNC laser-marking fixture (negative-space OEM copy) + twin 3:2 IP54 & keypad macros.
5. **S5 · Bright Field Scenarios & Honest Selection Boundary** — 2×2 daylight scenes + explicit "when to choose a rangefinder telescope instead" routing.
6. **S6 · 12-SKU Matrix, Verified Specs & Compliance Split** — Clickable SKU rows, Manual V1.1 spec table, strict separation of Factory ISO 9001:2015 vs J14 Li-ion UN38.3/MSDS & in-box scope.
7. **S7 · SKU-Synced Factory RFQ, FAQ & Related Guides** — Pre-filled RFQ generator (Copy / `mailto:` / WhatsApp), 5-item FAQ matching `FAQPage` JSON-LD, cross-links to J14 deep-dive blogs, official Brand V3.0 `#14181D` footer.

## Verification Gate Summary (2026-12-26)

- `python3 scripts/check_pages.py content/pages/j14-laser-rangefinder.md` → **PASS** (`1121 words`, 0 issues).
- Playwright 4-viewport (`1440 / 1024 / 768 / 390`) + `No-JS` + E2E physics/SKU/bilingual/3D audit → **0** HTTP 4xx/5xx, **0** console/page errors, **0** broken images (`12/12`), **0px** horizontal overflow, **0** rounded HTML corners, **16%** dark quota, Rear `4.800 m` / Front `4.685 m` / Area `17.280 m²` / Volume `46.656 m³` / Lazy 3D `242` SVG nodes verified.
- Visual screenshot inspection caught and resolved 3 real styling defects before release (`--gy-white` token inheritance on `.btn-primary` / `.seg-btn.active`, `href="./floor-alpha.png"` 404, and default `<button>` background on `.btn-cinema-clip` / `.modal-tab`).
