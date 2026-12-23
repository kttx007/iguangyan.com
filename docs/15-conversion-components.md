# 15 · B2B 高转化模板元件清单（供 Next.js 博客页 / 品类页 / 工具页落地）

> 目标：把自然流量与 AI 推荐流量在页内直接接成询盘（WhatsApp / Email / RFQ 表单），优先承接海外 ISP、FTTH 工程商、代理商与 OEM 品牌方的"大单"意图。
> 事实口径：全部文案只引用 `docs/10-site-facts.md`；不写价格、不写交期、不写未核实的认证适用范围。
> 本文是交给建站侧（Next.js 源码）的实现规格；不含任何新 npm 依赖。

## 0. 公共常量（单一文件，如 `src/lib/site-contact.ts`）

| 常量 | 值（来自 `docs/10`） |
|---|---|
| `SITE` | `https://www.iguangyan.com` |
| `MAIL` | `liaoanping8@gmail.com` |
| `WA_NUMBER` | `8618922841050`（页面显示 `+86-18922841050`） |
| `WA_LINK(text)` | `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}` |
| `MAIL_LINK(subject, body)` | `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` |
| 信任事实 | Shenzhen manufacturer since 2013 · 2,600 m² factory · 3 production lines · OEM from 10 units (logo / boot screen / housing color) · 3-year warranty + remote technical support · T/T · Alibaba Trade Assurance · PayPal · Response within 24 hours |

约束：WhatsApp 链接 `target="_blank" rel="noopener noreferrer"`；所有预填文本用 `encodeURIComponent`；CTA 不得插进文章开头的 Answer block（保持答案块干净，便于 AI 提取）。

## 1. 元件总览

| ID | 元件 | 放置位置 | 服务端/客户端 | 优先级 |
|---|---|---|---|---|
| C1 | `InquiryBar` 一键预填询盘条 | 文章 Answer block 之后 + 文末；品类页标题下；移动端吸底 | 服务端纯链接 | P0 |
| C2 | `TrustStrip` 工厂信任锚点条 | 品类页标题下；文章 CTA 上方；工具页页脚 | 服务端 | P0 |
| C3 | `OemConfigurator` 规格勾选询盘构建器 | OEM 文章底部；每个品类页 "OEM & private label" 区块 | 客户端 | P1 |
| C4 | `QuoteCart` 跨页询价篮 | 全站浮动角标 + 产品卡/相关产品 "Add to quote" | 客户端（仅此一个） | P1 |
| C5 | 工具结果一键询盘（扩展现有 `quoteBlock()`） | `tools/fiber-toolkit` 计算结果区 | 静态 JS 扩展 | P0 |
| C6 | `AskEngineer` 选型兜底块 | 文章 FAQ 之后；品类页 "Related categories" 之后 | 服务端纯链接 | P0 |

## 2. 元件规格

### C1 · InquiryBar（一键预填询盘条）

**文案（EN）**
- 标题：`Need a quote for this?`
- 副标题：`Factory-direct from Shenzhen since 2013 · OEM from 10 units · Reply within 24 hours`
- 按钮：`WhatsApp us`（主）/ `Email us` / `Request a quote`（跳 `/contact?product=<slug>&src=<placement>`）

**预填文本模板**
```
Hi GUANGYAN, I'd like a quote for: {PRODUCT_NAME} ({CANONICAL_URL}).
Country: {COUNTRY}. Quantity: {QTY}.
Please send price, lead time and shipping options.
```
- 文章页：`PRODUCT_NAME` 取文章关联品类名（如 `Fiber Optic Fusion Splicers`），`CANONICAL_URL` 取该文章 canonical；`src=blog`。
- 品类页：`PRODUCT_NAME` 取品类名，`CANONICAL_URL` 取品类页 URL；`src=category`。
- 产品型号卡：`PRODUCT_NAME` 取型号名（如 `K5 Fiber Optic Fusion Splicer`）；`src=product`。
- `subject`（邮件）：`Quote request - {PRODUCT_NAME}`。

**埋点（仅当 `window.gtag` 存在时触发，无 gtag 时静默跳过）**
`gtag('event', 'inquiry_click', { channel: 'whatsapp' | 'email' | 'form', placement: 'article_top' | 'article_bottom' | 'category_top' | 'mobile_sticky', page_slug: '<slug>' })`

**验收**：`curl -s <文章 URL> | grep 'wa.me/8618922841050?text='` 命中且含编码后的产品名与 canonical；`mailto:` 的 subject 含产品名；`/contact?product=` 参数正确；移动端吸底条不遮挡文末 CTA 与 QuoteCart 角标（留出安全区 padding）。

### C2 · TrustStrip（工厂信任锚点条）

**条目（最多 6 个，图标 + 短语）**
1. `Shenzhen factory since 2013`
2. `2,600 m² · 3 production lines`
3. `OEM from 10 units`
4. `3-year warranty · remote support`
5. `T/T · Alibaba Trade Assurance · PayPal`
6. `Response within 24 hours`

**验收**：全部条目可在 `docs/10-site-facts.md` 找到原文；不出现 "ISO certified" 之类会暗示单型号认证的写法。

### C3 · OemConfigurator（规格勾选询盘构建器）

**区块标题**：`OEM & private label — from 10 units`
**输入**
- 品类下拉：13 个品类（取自 `docs/10` 第 3 节）
- 勾选项：`Custom logo` / `Custom boot screen` / `Custom housing color`
- 数量档：`10–99` / `100–499` / `500+`
- 目的国（文本，可选）
- 采购方类型（可选）：`ISP` / `FTTH contractor` / `Distributor` / `Brand owner`

**输出文本**
```
Hi GUANGYAN, I'm interested in OEM for {CATEGORY}.
Options: {OPTIONS}. Quantity: {QTY_TIER}. Country: {COUNTRY}. Buyer type: {BUYER_TYPE}.
Please send the OEM process, unit price and lead time.
```
按钮：`Send on WhatsApp` / `Send by email` / `Send via form`（`/contact?product=<category-slug>&oem=1&src=oem_builder`）。
页面上不显示任何价格、MOQ 以外的数量承诺或交期。

**验收**：勾选/切换后生成的链接文本实时更新；未勾选任何选项时 OPTIONS 输出 `standard model (no customization)`。

### C4 · QuoteCart（跨页询价篮）

**用途**：FTTH 工程商/代理商一次采购整套工具（熔接机 + 切割刀 + OPM + VFL + OTDR + 光源），跨页收集后一键发一条询盘。

- 存储：`localStorage['gy_quote_v1']`，结构 `[{slug, name, url, qty}]`，按 slug 去重，上限 20 条。
- 触发点：品类页产品卡、文章"Related categories"、工具页推荐结果，各加一个 `Add to quote` 按钮（无依赖，`aria-label="Add {name} to quote list"`）。
- UI：右下角浮动角标（显示件数）→ 抽屉列表（数量 +/-、删除、清空、国家输入）→ 按钮：`Send on WhatsApp` / `Send by email` / `Copy list` / `Open RFQ form`（`/contact?src=quote_cart`）。
- 输出文本：
```
Hi GUANGYAN, please quote the following items:
1) {NAME} x {QTY} - {URL}
2) ...
Country: {COUNTRY}. Total items: {N}.
```
- 埋点：`add_to_quote`、`quote_cart_open`、`inquiry_click`（`placement: 'quote_cart'`）。
- 实现要求：单个客户端组件挂在官网 layout（`(site)/site` 路由组内，**不得**进 CRM 分支）；首屏渲染空壳，`useEffect` 里读 localStorage，避免水合不一致与 CLS；不阻塞首屏。

**验收**：在品类页加 2 件 → 刷新仍在 → 切到另一页再读 → 生成的 WhatsApp 文本含两件 URL；清空后角标归零；禁用 JS 时页面其余 CTA 仍可用（C1/C2/C6 是纯 `<a>`）。

### C5 · 工具结果一键询盘（扩展 `tools/fiber-toolkit` 的 `quoteBlock()`）

- 现有 `quoteBlock()` 已生成 mailto / WhatsApp / `/contact` 三个入口，保持。
- 增量：把当前计算结果摘要拼进预填正文，例如 `Loss budget: {x} dB, link loss: {y} dB, margin: {z} dB`（仅输出已计算字段，不新增结论）；新增 `Copy summary` 按钮（`navigator.clipboard`，失败时回退为选中文本）。
- 可选：派发 `window.dispatchEvent(new CustomEvent('gy:add-to-quote', {detail:{slug,name,url}}))`，若页面存在 QuoteCart 则监听并加入（不存在时无副作用）。
- 验收：计算后点击 WhatsApp，预填文本含产品列表 + 结果摘要；复制按钮在无 clipboard 权限时不报错。

### C6 · AskEngineer（选型兜底块）

**文案（EN）**
- 标题：`Still not sure which model fits?`
- 正文：`Tell us your fiber type (SM/MM), span length, splice count and budget — we'll recommend one.`
- 按钮：`Ask on WhatsApp` / `Ask by email` / `Open contact form`

**预填文本**
```
Hi GUANGYAN, I need help choosing. Fiber type: __, span length: __, splice count: __, budget: __.
```

**验收**：位于 FAQ 之后，不插进 Answer block；`/contact?src=advisor` 可访问。

## 3. 路由与数据接入

- 放置目录：`src/app/(site)/site/` 下的组件目录（具体路径按 codex-2 源码深勘结果定），只被官网路由引用；`src/app/(crm)/` 零改动。
- 数据由页面传入：`{ slug, productName, canonicalUrl, placement }`；不做任何数据库读取。
- middleware 改动只在 P0 放行 `/blog`、`/tools/fiber-toolkit/`、`/feed.xml`、`/llms-full.txt` 等，与本清单无耦合。
- GA4 尚未接入：埋点函数统一走 `track(event, params)`，内部 `if (typeof window !== 'undefined' && typeof window.gtag === 'function')` 守卫；GA4 上线后自动生效。

## 4. 上线前验收清单

1. 文章页 HTML 含 `wa.me/8618922841050?text=`（含产品名 + canonical）、`mailto:liaoanping8@gmail.com?subject=Quote%20request`、`/contact?product=<slug>&src=blog`。
2. 品类页含 TrustStrip 6 条事实、C1、C3 区块；OEM 文章含 C3。
3. QuoteCart 跨页持久化、清空、上限 20 生效；无 JS 时 C1/C2/C6 正常。
4. 无 `window.gtag` 时控制台 0 报错。
5. 移动端 375px：吸底条不遮挡文末 CTA / 角标；无横向滚动。
6. CRM 零回归：`/crm` 登录页 200、PM2 无重启循环。
7. 页面文案无价格/交期/未核实认证；所有事实与 `docs/10-site-facts.md` 一致。
8. `verify_dist.py` 仍通过（CTA 不改变 canonical、sitemap、feed、JSON-LD）。
