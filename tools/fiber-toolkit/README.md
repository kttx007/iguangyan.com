# GUANGYAN Fiber Toolkit

Free, ad-free, browser-based fiber optic calculators that turn a planning question
into a purchase decision. Built as a standalone static app: no build step, no runtime
dependency, no network request, no tracking.

This is the GUANGYAN differentiator: the competitor calculators
(opticalpathcalculator.com, fiberproacademy.com, johnstonetechs.com) are vendor-neutral
field utilities. This one maps every result to a specific, buyable GUANGYAN model with a
direct link, then hands the visitor a quote request. That is the path from "a tool page
gets a backlink" to "the tool page sends RFQs".

## What is inside

    tools/fiber-toolkit/
    ├── index.html        markup, meta, JSON-LD (WebApplication + FAQPage)
    ├── styles.css        dark technical theme, print stylesheet, mobile first
    ├── calc.js           pure calculation core, UMD (browser + Node)
    ├── app.js            UI, i18n (EN / 中文), product routing, report export
    ├── test-calc.js      self-test of the engineering defaults
    ├── embed-example.html iframe embed kit for product pages
    └── README.md

## Calculators

1. **Link loss budget** - fiber attenuation + mated connectors + splices + patch panels +
   splitter insertion loss + engineering margin, against an optional system budget.
   Returns the verdict, the margin left, the maximum fiber length the budget supports and
   the difference against a measured loss.
2. **PON power budget** - GPON class (B+ / C+ / C++) or a manual XGS-PON budget, single
   stage or cascaded splitting, split ratio, reach, and the largest split ratio that still
   fits the class budget.
3. **OTDR dead zone** - event dead zone from pulse width and group index, resolvable event
   spacing, minimum launch fibre length, and the maximum pulse width for a target dead zone.
4. **Which instrument** - pick the job, get the GUANGYAN models that cover it.

## Run it locally

    cd tools/fiber-toolkit
    python3 -m http.server 8080
    # open http://127.0.0.1:8080/

Run the self-test (no dependencies):

    node tools/fiber-toolkit/test-calc.js

The test locks the attenuation, splitter, class budget and dead zone constants so that a
later edit cannot silently change a number a customer relies on.

## Deploy

The directory is already a static site (index.html at the root), so it deploys as-is.

    path:         tools/fiber-toolkit
    source_path:  tools/fiber-toolkit

Target page (suggested): https://www.iguangyan.com/tools/fiber-toolkit/
Copy index.html + styles.css + calc.js + app.js into the Next.js public folder, or serve
the directory as a static route. The app works from any path because every link is
absolute.

## Embed in a product page

The app supports an embed mode that drops the page chrome and shows a single calculator.
See embed-example.html for the snippet and the responsive wrapper.

    <iframe src="/tools/fiber-toolkit/?embed=1" title="Fiber link loss calculator"
            style="width:100%;max-width:760px;height:1040px;border:0;border-radius:12px"
            loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>

Suggested placement: below the spec table on /products/opm, /products/pon-opm,
/products/otdr and /products/fusion-splicer, and on /solutions.

## Where the numbers come from

Every default is a planning value, and the app says so on screen.

| Constant | Value used | Source |
| --- | --- | --- |
| SMF attenuation | 0.35 dB/km @1310, 0.22 @1550, 0.24 @1625 | ITU-T G.652 / G.657.A1 typical |
| MMF attenuation | 3.5 dB/km @850 | OM3 / OM4 / OM5 typical |
| Mated connector | 0.5 dB each (editable) | industry planning default |
| Fusion splice | 0.10 dB each | industry planning default |
| Mechanical splice | 0.30 dB each | industry planning default |
| Patch panel | 0.30 dB each | industry planning default |
| PLC splitter | 1x2 3.5, 1x4 7.0, 1x8 10.0, 1x16 13.5, 1x32 16.5, 1x64 19.5, 1x128 22.5 dB | typical connectorised insertion loss |
| GPON class B+ | 13-28 dB | commonly published ODN class range |
| GPON class C+ | 17-32 dB | commonly published ODN class range |
| GPON class C++ | 17-33 dB | commonly published ODN class range |
| OTDR dead zone | pulse width x (c / n) / 2, n = 1.4677 | group index for G.652 @1310 |

Compliance rules that are enforced in the code:

- No GUANGYAN product specification is invented. Model names and category descriptions
  come from docs/10-site-facts.md, and every product link was verified to return HTTP 200
  on 2026-12-23.
- The class budget for XGS-PON is left as a manual field, because XGS-PON class values
  differ by vendor and were not verifiable from a primary source here.
- The tool never claims a ranking, a customer or a price. It quotes the public contact
  routes: the published email, WhatsApp number and the contact page.

## Why it beats the incumbents

| Capability | opticalpathcalculator.com | fiberproacademy.com | johnstonetechs.com | This toolkit |
| --- | --- | --- | --- | --- |
| Link loss budget | yes | yes | yes | yes |
| PON budget / split ratio | yes | no | no | yes, incl. largest fitting ratio |
| OTDR dead zone | yes | no | yes | yes, plus launch fibre length |
| Maps result to a buyable model | no | no | no | yes, 45 model pages |
| Bilingual EN / 中文 | no | no | no | yes |
| Embeddable in a product page | no | no | no | yes, iframe mode |
| Ads / signup | free, no signup | free, paid offline workbook | free | none, self-hosted |
| Offline capable | yes | yes | yes | yes |

## Open items for the site owner

- Publish under iguangyan.com so the calculator ranks on the brand domain rather than a
  tool subdomain. That needs the Next.js repository or the static export path.
- Decide whether /solutions and the 13 category pages get the embedded calculator. The
  calculator is the strongest internal-link target the site currently lacks: it can point
  at every category and at the model that a given budget implies.
- The JSON-LD on the page targets https://www.iguangyan.com/tools/fiber-toolkit/. Update
  the canonical and the schema id if the final URL differs.
