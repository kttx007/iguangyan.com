# Brand V3.0 官网装修、四大体裁内容与 GEO 蓝图

> **更新日期**：2026-12-25  
> **状态**：草案（随 `draft/j14-flagship-content-and-visuals` PR #5 推进，未合入 `main`，待负责人审阅后上线）  
> **替代口径说明**：本文正式统一并接替 `docs/16-benchmark-and-visual-audit.md` 与 `docs/16-visual-brand-audit.md` 中的旧版 V2.2 `#1B5AA8` 配色口径。

---

## 1. 商业北极星（North Star）

一切官网装修、GEO、长文、交互与多媒体，**只服务于同一个商业目标：在 3 秒内向海外 B2B 买家建立深圳源头工厂信任，捕获高价值询盘与 OEM 定制大单**。

- **当前线上基线**（据 `docs/02-geo-playbook.md`、`docs/13-capability-leverage.md`）：
  - 全站 GEO 均分 `85.8`（14 篇博客 `95–100`）；
  - `/llms.txt` 已上线，但 **`/llms-full.txt` 仍缺失**；
  - 线上博客正文当前几乎无配图（视觉项封顶偏低），首页缺乏内联 RFQ 询盘表单与快速沟通入口。
- **本轮目标**：用 Brand V3.0 统一视觉与无变形产品资产补齐信任短板，按内容体裁差异化排版，把流量转化为可落单询盘。

---

## 2. 多仓与 Google Drive 冷库分层（各司其职、不混仓）

| 层级 | 载体 | 职责边界 |
|---|---|---|
| **方法论大脑** | `kttx007/skills-hub`（私有，PR #9 / #10） | 只存轻量化 Markdown 规则、工艺模块与案例索引（跨 Codex / Claude Code / Gemini Antigravity 复用），不存大体积媒体。 |
| **重资产冷库** | Google Drive：`GUANGYAN Design System｜品牌视觉·UI·资产主库｜2026`（`1D9pw5pspSKHtINSahkGOnCO8PTXtrjEY`） | 存放 V3.0 PDF 手册（`1XE1x17oOcSOpRWhuv0dMxyfdB9PdKxeo`）、官方宽缝 SVG 母版、高清无字 0 变形母图、单文件离线 HTML 样板。 |
| **本仓：官网战场** | `kttx007/iguangyan.com`（公开，PR #5） | 官网 V3.0 装修、产品落地页、GEO/功能/卖点博客、生产级 WebP 视觉与轻量原型代码（禁入密钥、客户隐私或大体积 base64）。 |
| **垂直工具仓** | 视频 / 社媒 / 生图独立仓库（如 `agnes-mcp` 等） | 各自独立提分支开发，不混入官网仓库；通过 `skills-hub` 方法论与云盘母图联动。 |

### 本次归档至 Drive `J14_多模态博客_实验草稿_20261225`（`1REtuEks62eKYnjAwceCs1jyRL0UnG0SJ`）的离线预览与参考件

| 文件名 | Drive File ID | 用途 |
|---|---|---|
| `j14_brand_v3_flagship.html` | `1-BlTPjurRY_KsS-u9qFApv9CFZ62HW5_` | J14 Brand V3.0 产品旗舰页离线单文件预览（四视口已验收） |
| `j14_integrated_multimodal_masterpiece.html` | `1cV25Yyd5ymlhIK04r-8unCeyGoOV5f2m` | 综合多模态交互博客离线原型 |
| `guangyan_eli5_blueprint.html` | `14cx7a35nw34lsSJZ4gKEeDglkJZaJi8S` | 多仓与三层架构 ELI5 交互图解 |
| `01-涌现-多模态文章模板.html` | `1i1Q_2LzRrOHK_9-dTGiRq-bGqq8E91ys` | 科学互动科普参考样板（不锁死为官网通用版式） |
| `02-深时-多模态文章模板.html` | `1pFvPahPS_DBQ5OxCyblCd3lSPe-z2Drz` | 尺度对比叙事参考样板（不锁死为官网通用版式） |
| `03-多模态内容制作与工具协作手册.md` | `1tR7u2p1IK9iz6JUE4AGxSlS7HN1ve8e7` | 外部工具协作与验收参考手册 |

---

## 3. Brand V3.0 设计令牌与产品事实基线

### 3.1 视觉令牌（接替旧版 `#1B5AA8`）
- **核心 6 色**：`#2260AB` 光衍蓝（主 CTA 一屏最多 1 个）、`#FF840C` 工程橙（点缀 `≤5%`，绝不做主按钮或报错红）、`#F7F7F5` 纸白石材、`#FFFFFF` 展台纯白、`#14181D` 深空石墨（`~20%` 暗调微距与页脚）、`#1E1E1E` 石墨正文。
- **造型与标志**：全局 `0px` 建筑直角（圆角仅归 Logo B 徽标）；官方宽缝 SVG 母版已落库于 `design/web-visuals/brand-v3/`（`guangyan-stacked-primary.svg`、`guangyan-stacked-reverse.svg`、`guangyan-badge.svg`）。
- **唯一口号**：中文 `创享通讯，为光衍生。` / 英文 `Made for light.`（停用旧词 `Deriving For Fiber`）。
- **光影比例与语言**：`45%` S2 高调洞石/石灰石展台 + `35%` S3 明亮一线工况 + `20%` S4 深空光学微距；官网默认英文优先并配可用 `EN / 中文` 切换。

### 3.2 企业与单型号合规边界
- **源头工厂实证**：深圳市开腾通讯有限公司（始于 2013 年、2,600 m² 厂房、3 条产线、49 生产 + 6 研发、标准现货 **1 台起订** / OEM **10 台起订**、**3 年质保**、工厂 `ISO 9001:2015`）。
- **工厂资质与单机安规严格分列**：
  - `K6`：整机 CE / FCC / LVD / RoHS；
  - `J14`：`0.05–120 m`，`±(2 mm + 5×10⁻⁵D)`，635 nm Class II 可见红光，IP54，≈150 g，**仅电芯 UN38.3 + MSDS**；
  - `C03-20`：无单机安规，**905 nm Class 1 不可见近红外（严禁绘制可见红色激光束）**；
  - `Y12`：以当期受控规格书为准。

---

## 4. “同品牌基因、异赚钱骨架”四大页面 / 文章体裁矩阵

共用上述 Brand V3.0 色彩、直角与字体，但**严禁全站套用同一版式**，按转化任务分型：

| 体裁 | 目标 | 独立骨架与核心组件 | 当前进展 |
|---|---|---|---|
| **① 产品旗舰落地页** | 3 秒建厂信、收 B2B RFQ | `1280px` 12 栏建筑展台 + 六屏信任动线（首屏展台 → 能力矩阵 → 20% 深空微距 → 一线工况 → 参数与认证分列 → 询盘页脚） | 轻量样板已落库：[j14-brand-v3-product-prototype.html](../design/web-visuals/j14/j14-brand-v3-product-prototype.html)（52 KB，四视口已验收） |
| **② 技术科普 / GEO 诊断长文** | 拿 Google 与 AI 引擎权威引用 | `68–72ch` 阅读主栏 + 侧栏浮动目录 + 首屏 40–60 词 Answer Block + 实时容差/余弦曲线 SVG + 6 误差诊断台 + `FAQPage` | **专版已落库并通过四视口验收**：[blog-j14-accuracy-geo-editorial.html](../design/web-visuals/j14/blog-j14-accuracy-geo-editorial.html)（对应稿件：[laser-distance-meter-accuracy-field-guide.md](../content/blog/laser-distance-meter-accuracy-field-guide.md)） |
| **③ 功能讲解 / 实操上手指南** | 1 分钟上手、降售后 | 左粘性 J14 真机四键 + LCD 联动模拟器，右 8 模式几何联动图 + `b00k-CAL.0` 步进 + `ERROR201–211` 排障 + `HowTo` | **专版已落库并通过四视口验收**：[blog-j14-how-to-interactive-guide.html](../design/web-visuals/j14/blog-j14-how-to-interactive-guide.html)（对应稿件：[how-to-use-a-laser-distance-meter.md](../content/blog/how-to-use-a-laser-distance-meter.md)） |
| **④ 卖点强推 / 转化推文** | 快速拿样、OEM 小批成交 | 痛点 vs 爽点强对比 + 满出血工况视觉 + 核心差异钩子（单人 120 m 直连 Wi-Fi、10 台激光雕标 OEM）+ 快速询盘 | 下一阶段展开 |

---

## 5. 开源工具与四视口视觉审计门禁

- **前端与图解**：原生语义 HTML + CSS + 原创 SVG + 轻量 JS（仅在有真实 CAD 模型时才评估 Three.js，拒绝伪 3D）。
- **视觉审计闭环**：`Playwright` 实渲 **`1440 / 1024 / 768 / 390`** 四视口及无 JS 状态，确认 0 破图、0 水平溢出、0 单位折行（`&nbsp;` + `nowrap`）、0 亮底方盒漂浮深色块、无缝明暗底色融图后方可交付。
- **GEO 与质量自动化**：`scripts/check_content.py` + `geo_radar.py` + `/llms.txt` 与待补 `/llms-full.txt` + `Lighthouse CI` / `pa11y-ci`。
- **视频按需分级**：几秒轻量短视频用 4–5 张精致分镜直出；多段连续长视频用前段视频 + 4 分镜 + 1 多角度锁型四宫格接续；成品经 `FFmpeg` / `ffprobe` 校验及抽帧审片。

---

## 6. 回家续接路线图（Next Steps）

1. **已完成（PR #5 & `skills-hub` PR #9 / #10）**：
   - 精炼正向创作规则与三条核心底线、Brand V3.0 四大体裁与四视口审计门禁；
   - J14 15 张 0 变形 WebP 视觉集（`design/web-visuals/j14/`）+ 3 枚官方宽缝 SVG Logo（`design/web-visuals/brand-v3/`）；
   - J14 Brand V3.0 产品旗舰页轻量原型（`j14-brand-v3-product-prototype.html`）+ 离线单文件 Drive 备份；
   - 2 篇 J14 博客 + 1 篇 J14 产品页 `status: "draft"` Markdown 事实底座。
2. **下一步（回到初心：发好博客）**：
   - 按体裁 ②（GEO 技术诊断）和体裁 ③（真机四键交互操作），打造两篇独立于产品页版式的高质感 J14 多模态博客专版并过四视口验收。
3. **后续全站推进**：
   - 全站 V3.0 令牌升级（`#2260AB` + `0px` + 首页/详情页内联 RFQ 表单 + `/llms-full.txt`）；
   - 向 `C03` / `K6` / `Y12` 主力产品线复用同一套轻量化框架与四视口门禁。
